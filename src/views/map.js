(function (app) {
  "use strict";

  var dispose;
  var groupNames = {
    "philosophy-language": "Philosophy & Language",
    "religion-myth": "Religion & Myth",
    "politics-history-society": "Politics & History",
    "science-nature-tech": "Science & Nature",
    "arts-media-culture": "Arts & Media",
    "literature-mind": "Literature & Mind"
  };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(n, hi)); }

  // Use fractional coordinates so resizing and changing DPI need no new layout.
  function layout(data, filter) {
    var subjects = new Map(), byId = new Map(), groups = [], rows = [], nodes = [], links = [];
    var eras = data.eras.map(function (era) { return { era: era, count: 0 }; });
    var columns = new Map(eras.map(function (col) { return [col.era.id, col]; }));
    data.subjects.forEach(function (subject) { subjects.set(subject.id, subject); });
    data.groups.concat([{ id: "other", label: "Other", items: Array.from(subjects.keys()) }]).forEach(function (group) {
      var band = { name: groupNames[group.id] || group.label, rows: [] };
      group.items.forEach(function (id) {
        if (!subjects.has(id)) return; // Skip composite subjects and duplicates.
        var row = { subject: subjects.get(id), nodes: [], cells: new Map(), links: [] };
        subjects.delete(id);
        if (filter && filter !== group.id) return;
        band.rows.push(row);
        rows.push(row);
      });
      if (band.rows.length) groups.push(band);
    });
    var bySubject = new Map(rows.map(function (row) { return [row.subject.id, row]; }));
    data.nodes.forEach(function (book) {
      var row = bySubject.get(book.subjectId);
      if (!row) return;
      var col = columns.get(book.eraId);
      if (!col) {
        if (!columns.has(null)) {
          columns.set(null, { era: { label: "Undated", period: "Undated" }, count: 0 });
          eras.push(columns.get(null));
        }
        col = columns.get(null);
      }
      if (!row.cells.has(col)) row.cells.set(col, []);
      var node = { book: book, row: row, cell: row.cells.get(col), incoming: [], outgoing: [],
        query: (book.title + " " + book.author).toLowerCase() };
      node.cell.push(node);
      row.nodes.push(node);
      col.count++;
      byId.set(book.id, node);
      nodes.push(node);
    });
    var bridges = [];
    data.links.forEach(function (link) {
      var a = byId.get(link.from), b = byId.get(link.to);
      if (!a || !b) return;
      var edge = { a: a, b: b, bridge: link.bridge };
      a.outgoing.push(edge);
      b.incoming.push(edge);
      (link.bridge ? bridges : a.row.links).push(edge);
      links.push(edge);
    });

    // Give dense eras room while keeping the early, sparse periods legible.
    var units = 0, x = 0;
    eras.forEach(function (col) { units += col.weight = 4 + Math.sqrt(col.count); });
    eras.forEach(function (col) {
      col.left = x;
      col.width = col.weight / units;
      x += col.width;
    });
    var y = 0;
    groups.forEach(function (group) {
      group.top = y;
      group.height = group.rows.length / rows.length;
      y += group.height;
      eras.forEach(function (col, j) {
        var weight = 0;
        group.rows.forEach(function (row) {
          weight += row.weight = filter ? 1 : 1 + Math.sqrt((row.cells.get(col) || []).length);
        });
        var padding = filter ? 0 : 0.017;
        var top = group.top + padding;
        group.rows.forEach(function (row, i) {
          var height = (group.height - 2 * padding) * row.weight / weight;
          var cell = row.cells.get(col);
          if (cell) place(cell, col, top, height, (i * 0.75488 + j * 0.56984) % 1);
          top += height;
        });
      });
    });
    nodes.sort(function (a, b) { return b.outgoing.length - a.outgoing.length; });
    return { nodes: nodes, links: links, rows: rows, groups: groups, eras: eras, bridges: bridges };
  }

  function place(cell, col, top, height, phase) {
    // Order replies after their sources within each subject and era. Break
    // cycles in catalogue order. A golden-ratio sequence separates neighbours.
    cell.forEach(function (node) {
      node.pending = node.incoming.filter(function (e) { return e.a.cell === cell; }).length;
    });
    for (var k = 0; k < cell.length; k++) {
      var node = cell.find(function (n) { return n.pending === 0; }) ||
        cell.find(function (n) { return n.pending > 0; });
      node.pending = -1;
      node.outgoing.forEach(function (e) { if (e.b.cell === cell && e.b.pending > 0) e.b.pending--; });
      var shift = phase * 0.42 - 0.21;
      node.x = col.left + col.width * (k + 0.5 + shift) / cell.length;
      node.y = top + height * (0.06 + 0.88 * ((phase + k * 0.618034) % 1));
    }
  }

  function markup() {
    return [
      '<header class="im-header"><div class="im-title"><h2>Idea Map</h2><span class="im-count"></span></div>',
      '<div class="im-tools"><div class="im-search">',
      '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="8" cy="8" r="5.6"/><path d="M12 12l5.5 5.5"/></svg>',
      '<input type="search" role="combobox" aria-label="Find a work or author" placeholder="Find a work or author" autocomplete="off" aria-expanded="false" aria-autocomplete="list" aria-controls="im-results">',
      '<div id="im-results" role="listbox" aria-label="Matching works" hidden></div></div>',
      '<select aria-label="Filter by subject group"><option value="">All subject groups</option></select>',
      '<label class="im-toggle" title="Show replies between subjects"><input type="checkbox" checked> Bridges</label></div></header>',
      '<div class="im-stage"><canvas tabindex="0" aria-label="Idea Map. Time runs left to right. Drag or use arrow keys to pan. Scroll or use plus and minus to zoom. Press Home to fit. Search to select a work."></canvas>',
      '<aside class="im-card" hidden><button type="button" class="im-close" aria-label="Dismiss work">×</button>',
      '<div class="im-subject"></div><h3></h3><div class="im-byline"></div><p></p>',
      '<div class="im-relations"></div><button type="button" class="im-open">Open in tree</button></aside></div>',
      '<footer class="im-footer"><div class="im-guide"><span class="im-size">Larger dots have more replies</span>',
      '<span class="im-before">Replies to</span><span class="im-after">Replied to by</span></div>',
      '<div class="im-zoom"><button type="button" aria-label="Zoom out" title="Zoom out (−)">−</button>',
      '<output aria-label="Zoom">100%</output><button type="button" aria-label="Zoom in" title="Zoom in (+)">+</button>',
      '<button type="button" aria-label="Fit to view" title="Fit to view (Home)"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 2H2v4m8-4h4v4M2 10v4h4m8-4v4h-4"/></svg>Fit</button></div></footer>',
      '<div class="sr-only im-status" role="status"></div>'
    ].join("");
  }

  var back = function () { return false; };

  function mount(el) {
    if (dispose) dispose();
    el.classList.add("map-host");
    el.innerHTML = markup();
    function get(s) { return el.querySelector(s); }
    var canvas = get("canvas"), ctx = canvas.getContext("2d"), card = get(".im-card");
    var filter = get("select"), bridges = get(".im-toggle input"), input = get(".im-search input");
    var results = get("#im-results"), buttons = el.querySelectorAll(".im-zoom button");
    var data = app.getGraphData(), graph, palette, dark, labelCache = new Map();
    var w, h, left, pixelRatio, top = 39, pw, ph, scale = 1, dx = 0, dy = 0;
    var selected, hover, drag, hoverLabel, pinnedLabel, frame = 0, matches = [], current = 0, labels = [];
    var controller = new AbortController();
    function on(target, type, handler, options) {
      options = options || {};
      options.signal = controller.signal;
      target.addEventListener(type, handler, options);
    }
    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function readTheme() {
      var css = getComputedStyle(document.documentElement);
      dark = document.documentElement.dataset.theme === "dark";
      palette = {};
      ["bg", "ink", "ink-muted", "border", "ancestor", "descendant", "bridge", "font-sans", "font-serif"].forEach(function (key) {
        palette[key] = css.getPropertyValue("--" + key).trim();
      });
      graph.rows.forEach(function (row) {
        var color = row.subject.color;
        row.color = dark ? "color-mix(in srgb, " + color + " 57%, white)" : color;
      });
      if (selected || hover) showCard(selected || hover);
      requestDraw();
    }
    function rebuild() {
      graph = layout(data, filter.value);
      readTheme();
      updateCounts();
    }
    function updateCounts() {
      var n = graph.links.length - (bridges.checked ? 0 : graph.bridges.length);
      get(".im-count").textContent = graph.nodes.length.toLocaleString() + " works · " + n.toLocaleString() + " replies";
    }
    // A window can move between monitors without a CSS pixel resize.
    function watchDensity() {
      var media = window.matchMedia("(resolution: " + window.devicePixelRatio + "dppx)");
      on(media, "change", function () {
        resize();
        watchDensity();
      }, { once: true });
    }
    function resize() {
      pinnedLabel = null;
      pixelRatio = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * pixelRatio);
      canvas.height = Math.round(h * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      left = w >= 850 ? 122 : w >= 520 ? 99 : 84;
      pw = Math.max(w - left - (w >= 520 ? 20 : 12), 1);
      ph = Math.max(h - top - 12, 1);
      requestDraw();
    }
    function X(x) { return left + (x * scale + dx) * pw; }
    function Y(y) { return top + (y * scale + dy) * ph; }
    function pan(x, y) {
      pinnedLabel = null;
      dx = clamp(x, 1 - scale, 0);
      dy = clamp(y, 1 - scale, 0);
      requestDraw();
    }
    function zoom(factor, x, y) {
      var next = clamp(scale * factor, 1, 24);
      if (scale === next) return;
      clearHover();
      var ratio = next / scale;
      scale = next;
      pan(dx * ratio + (1 - ratio) * (x - left) / pw, dy * ratio + (1 - ratio) * (y - top) / ph);
    }
    function fit() {
      scale = 1;
      choose(null);
      pan(0, 0);
    }

    function axes() {
      ctx.textBaseline = "middle";
      ctx.font = "500 10.5px " + palette["font-sans"];
      ctx.textAlign = "center";
      var last = left - 17;
      ctx.beginPath();
      graph.eras.forEach(function (col) {
        var start = X(col.left), end = X(col.left + col.width);
        if (end < left || start > w) return;
        var period = col.era.period;
        var label = col.era.label + " · " + period;
        var space = Math.min(end, w) - Math.max(start, left);
        if (space < ctx.measureText(label).width + 22) label = period;
        if (space < ctx.measureText(label).width + 7) label = period.replace("c. ", "").replace(" AD", "").replace(" – ", "–");
        if (space < ctx.measureText(label).width + 4) label = label.split("–")[0].replace("to 100 BC", "Antiquity");
        var width = ctx.measureText(label).width;
        var cx = (Math.max(start, left) + Math.min(w, end)) / 2;
        if (cx - width / 2 > last + 5 && cx + width / 2 < w - 3) {
          ctx.fillStyle = palette["ink-muted"];
          ctx.fillText(label, cx, 17);
          last = cx + width / 2;
        }
        if (start >= left - 1) {
          ctx.moveTo(Math.round(start) + 0.5, 28);
          ctx.lineTo(Math.round(start) + 0.5, h - 5);
        }
      });
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = "left";
      ctx.beginPath();
      var bands = filter.value ? graph.rows : graph.groups;
      bands.forEach(function (band, i) {
        var y = Y(i === 0 ? 0 : filter.value ? i / bands.length : band.top);
        var end = Y(filter.value ? (i + 1) / bands.length : band.top + band.height);
        if (end < top || y > h) return;
        if (i && y >= top) {
          ctx.moveTo(17, Math.round(y) + 0.5);
          ctx.lineTo(w - 14, Math.round(y) + 0.5);
        }
        y = Math.max(y, top);
        end = Math.min(h, end);
        if (end - y < 32) return;
        var cy = (y + end) / 2;
        ctx.fillStyle = palette["ink-muted"];
        if (filter.value) {
          ctx.fillStyle = band.color;
          ctx.fillRect(16, cy - 7, 3, 14);
          ctx.fillStyle = palette["ink-muted"];
          ctx.fillText(band.subject.shortName, 25, cy, left - 32);
        } else {
          var lines = band.name.split(" & ");
          ctx.font = "600 " + (w < 850 ? 11 : 12) + "px " + palette["font-sans"];
          ctx.fillText(lines[0], 17, cy - (lines.length > 1 ? 8 : 0));
          if (lines[1]) ctx.fillText("& " + lines[1], 17, cy + 8);
        }
      });
      ctx.stroke();
    }

    function edges(list, color, width, opacity) {
      if (!list.length) return;
      ctx.beginPath();
      for (var i = 0; i < list.length; i++) {
        var edge = list[i];
        var x1 = edge.a.sx, y1 = edge.a.sy, x2 = edge.b.sx, y2 = edge.b.sy;
        if (Math.max(x1, x2) < left - 10 || Math.min(x1, x2) > w ||
            Math.max(y1, y2) < top - 10 || Math.min(y1, y2) > h) continue;
        var bend = (x2 - x1) * 0.43;
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(x1 + bend, y1, x2 - bend, y2, x2, y2);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.globalAlpha = opacity;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    function dots(nodes, color, opacity, emphasized) {
      ctx.beginPath();
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if (!node.visible) continue;
        var radius = node.r + (emphasized ? 1.6 : 0);
        ctx.moveTo(node.sx + radius, node.sy);
        ctx.arc(node.sx, node.sy, radius, 0, Math.PI * 2);
      }
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = palette.bg;
      ctx.lineWidth = emphasized ? 3 : 1.5;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    function visibleEdge(edge) { return bridges.checked || !edge.bridge; }

    function draw() {
      if (pixelRatio !== (window.devicePixelRatio || 1)) resize();
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      axes();
      ctx.save();
      ctx.beginPath();
      ctx.rect(left - 11, top - 10, pw + 29, ph + 21);
      ctx.clip();
      var active = selected || hover;
      var density = Math.sqrt(pw * ph / Math.max(1, graph.nodes.length) / 300);
      var size = clamp(0.5 + density * 0.5, 0.55, 1.65) * Math.pow(scale, 0.36);
      graph.nodes.forEach(function (node) {
        node.sx = X(node.x);
        node.sy = Y(node.y);
        node.r = Math.min(14, size * (1.12 + 0.93 * Math.sqrt(node.outgoing.length)));
        node.visible = node.sx >= left - 10 && node.sx <= w + 10 && node.sy >= top - 10 && node.sy <= h + 10;
      });
      if (bridges.checked) edges(graph.bridges, palette.bridge, 0.8, active ? 0.022 : dark ? 0.092 : 0.068);
      graph.rows.forEach(function (row) {
        edges(row.links, row.color, Math.min(1.5, size * 0.9), active ? 0.06 : dark ? 0.20 : 0.18);
      });
      graph.rows.forEach(function (row) { dots(row.nodes, row.color, active ? 0.19 : 0.9); });
      if (active) {
        var incoming = active.incoming.filter(visibleEdge), outgoing = active.outgoing.filter(visibleEdge);
        var before = incoming.map(function (e) { return e.a; });
        var after = outgoing.map(function (e) { return e.b; });
        edges(incoming, palette.ancestor, 1.8, 0.92);
        edges(outgoing, palette.descendant, 1.8, 0.92);
        dots(before, palette.ancestor, 1, true);
        dots(after, palette.descendant, 1, true);
        dots([active], active.row.color, 1, true);
        ctx.strokeStyle = palette.ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(active.sx, active.sy, active.r + 5, 0, Math.PI * 2);
        ctx.stroke();
        drawLabels([active].concat(before, after), true);
      } else {
        drawLabels(graph.nodes, false);
      }
      ctx.restore();
      var percent = Math.round(scale * 100) + "%";
      if (get("output").value !== percent) get("output").value = percent;
      buttons[0].disabled = scale === 1;
      buttons[1].disabled = scale === 24;
    }

    function drawLabels(nodes, focused) {
      var detail = scale * Math.sqrt(pw * ph / Math.max(graph.nodes.length, 1) / 300);
      var threshold = focused ? 0 : Math.max(0, Math.round(11 / (detail + 0.3) - 1));
      var long = focused || detail > 3;
      ctx.font = "600 " + (long ? 14 : 13) + "px " + palette["font-serif"];
      ctx.fillStyle = palette.ink;
      ctx.strokeStyle = palette.bg;
      ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      labels = [];
      // Index occupied dots by screen row. Labels may cross faint links,
      // but never cover a visible dot or another label.
      var strips = [], shown = new Set();
      var cardLeft = card.offsetLeft, cardTop = card.offsetTop, cardRight = cardLeft + card.offsetWidth;
      nodes.forEach(function (node) {
        if (!node.visible) return;
        var row = Math.floor(node.sy / 24);
        if (!strips[row]) strips[row] = [];
        strips[row].push(node);
      });
      function free(x, y, width) {
        if (x < left - 6 || x + width > w - 8 || y < top - 1 || y > h - 10) return false;
        if (focused && y > cardTop - 10 && x + width > cardLeft && x < cardRight) return false;
        var row = Math.floor(y / 24);
        for (var i = row - 2; i <= row + 2; i++) {
          var strip = strips[i];
          if (!strip) continue;
          for (var j = 0; j < strip.length; j++) {
            var dot = strip[j];
            if (Math.abs(y - dot.sy) < dot.r + 7 && x < dot.sx + dot.r + 2 && x + width > dot.sx - dot.r - 2) return false;
          }
        }
        return !labels.some(function (box) {
          return Math.abs(y - box.y) < (focused ? 19 : 28) && x + width + 14 > box.x && x < box.x + box.width + 14;
        });
      }
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if (node.outgoing.length < threshold) break;
        if (!node.visible) continue;
        var key = (long ? "l" : detail < 1.7 ? "s" : "m") + node.book.id;
        var text = labelCache.get(key);
        if (!text) {
          var title = node.book.title;
          var max = long ? 34 : detail < 1.7 ? 18 : 23;
          if (!long && title.length > max) title = title.split(/ \(|: /)[0];
          if (!long && title.length > max) {
            var author = (node.book.author || "").split(/ [(&/]/)[0];
            if (author && author.length <= max) title = author;
          }
          if (title.length > max) title = title.slice(0, max).replace(/\s+\S*$/, "").replace(/[,.:/& ]+$/, "") + "…";
          text = { title: title, width: ctx.measureText(title).width };
          labelCache.set(key, text);
        }
        if (!focused && shown.has(text.title)) continue;
        var space = node.r + (focused ? 9 : 5);
        var x = node.sx + space, y = node.sy + 1;
        if (!free(x, y, text.width)) x = node.sx - space - text.width;
        if (!free(x, y, text.width)) {
          x = clamp(node.sx - text.width / 2, left - 6, w - text.width - 8);
          y = node.sy - space - 7;
          if (!free(x, y, text.width)) y = node.sy + space + 8;
          if (!free(x, y, text.width)) y = node.sy - space - 13;
          if (!free(x, y, text.width)) y = node.sy + space + 13;
          if (!free(x, y, text.width)) continue;
        }
        shown.add(text.title);
        ctx.strokeText(text.title, x, y);
        ctx.fillText(text.title, x, y);
        labels.push({ x: x, y: y, width: text.width, node: node });
      }
    }

    function showCard(node) {
      card.hidden = !node;
      if (!node) return;
      var book = node.book;
      var a = node.incoming.filter(visibleEdge).length, b = node.outgoing.filter(visibleEdge).length;
      card.classList.toggle("im-left", X(node.x) > w * 0.5);
      card.style.setProperty("--subject", node.row.color);
      get(".im-subject").textContent = node.row.subject.name;
      get(".im-card h3").textContent = book.title;
      get(".im-byline").textContent = [book.author, book.year].filter(Boolean).join(" · ");
      get(".im-card p").textContent = book.tagline || "";
      get(".im-relations").textContent = "Replies to " + a + " · Replied to by " + b;
    }
    function choose(node) {
      pinnedLabel = node && hoverLabel && hoverLabel.node === node ? hoverLabel : null;
      selected = node;
      hover = hoverLabel = null;
      canvas.style.cursor = "";
      showCard(node);
      get(".im-status").textContent = node ? node.book.title + ", " + node.book.author + ", " + node.book.year : "";
      requestDraw();
    }
    function clearHover() {
      if (!hover) return;
      hover = hoverLabel = null;
      canvas.style.cursor = "";
      showCard(null);
      requestDraw();
    }
    function hit(x, y, reach) {
      var closest = null, best = Infinity;
      if (x < left - 10 || y < top - 10) return null;
      var previous = hoverLabel || pinnedLabel;
      if (previous && x >= previous.x && x <= previous.x + previous.width && Math.abs(y - previous.y) < 8) return previous.node;
      for (var j = 0; j < labels.length; j++) {
        var label = labels[j];
        if (x >= label.x && x <= label.x + label.width && Math.abs(y - label.y) < 8) return label.node;
      }
      graph.nodes.forEach(function (node) {
        if (!node.visible) return;
        var u = node.sx - x, v = node.sy - y;
        var d = u * u + v * v;
        if (d < best && d <= Math.max(reach * reach, (node.r + 2) * (node.r + 2))) {
          closest = node;
          best = d;
        }
      });
      return closest;
    }
    function openWork() {
      var node = selected || hover;
      if (node) app.openEntry(node.book.id);
    }
    // Two fingers zoom around the point between them, and move the map with it.
    var fingers = new Map(), pinch = null;
    function readPinch() {
      var p = Array.from(fingers.values());
      return { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2, gap: Math.max(20, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)) };
    }
    function liftFinger(e) {
      fingers.delete(e.pointerId);
      if (!pinch || fingers.size > 1) return;
      pinch = null;
      // The finger left behind carries on dragging from where it is.
      fingers.forEach(function (p) {
        drag = { x: p.clientX, y: p.clientY, dx: dx, dy: dy, moved: true };
      });
    }
    on(canvas, "pointerdown", function (e) {
      if (e.pointerType === "touch" && fingers.size < 2) {
        canvas.setPointerCapture(e.pointerId);
        fingers.set(e.pointerId, { x: e.offsetX, y: e.offsetY, clientX: e.clientX, clientY: e.clientY });
        if (fingers.size === 2) {
          drag = null;
          pinch = readPinch();
          return;
        }
      }
      if (e.button !== 0 || !e.isPrimary) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, dx: dx, dy: dy };
    });
    on(canvas, "pointermove", function (e) {
      if (fingers.has(e.pointerId)) {
        fingers.set(e.pointerId, { x: e.offsetX, y: e.offsetY, clientX: e.clientX, clientY: e.clientY });
      } else if (e.pointerType === "touch") {
        return;
      }
      if (pinch) {
        var now = readPinch();
        zoom(now.gap / pinch.gap, pinch.x, pinch.y);
        pan(dx + (now.x - pinch.x) / pw, dy + (now.y - pinch.y) / ph);
        pinch = now;
        return;
      }
      if (!e.isPrimary && !drag) return;
      if (drag) {
        var x = e.clientX - drag.x, y = e.clientY - drag.y;
        if (!drag.moved && Math.abs(x) + Math.abs(y) < 4) return;
        drag.moved = true;
        clearHover();
        canvas.style.cursor = "grabbing";
        pan(drag.dx + x / pw, drag.dy + y / ph);
      } else if (e.pointerType !== "touch") {
        var node = hit(e.offsetX, e.offsetY, 5);
        canvas.style.cursor = node ? "pointer" : "";
        if (!selected && hover !== node) {
          hoverLabel = labels.find(function (label) {
            return label.node === node && Math.abs(e.offsetY - label.y) < 8 && e.offsetX >= label.x && e.offsetX <= label.x + label.width;
          });
          hover = node;
          showCard(node);
          requestDraw();
        }
      }
    });
    on(canvas, "pointerup", function (e) {
      if (!drag || !e.isPrimary || drag.moved) return;
      var node = hit(e.offsetX, e.offsetY, e.pointerType === "touch" ? 20 : 5);
      choose(node);
    });
    on(canvas, "lostpointercapture", function (e) {
      drag = null;
      canvas.style.cursor = "";
      liftFinger(e);
    });
    on(canvas, "pointerleave", function (e) {
      if (!card.contains(e.relatedTarget)) clearHover();
    });
    on(card, "pointerleave", clearHover);
    on(canvas, "dblclick", openWork);
    on(canvas, "wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? ph : 1);
      zoom(Math.exp(-clamp(delta, -240, 240) * 0.002), e.offsetX, e.offsetY);
    }, { passive: false });
    on(canvas, "keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      clearHover();
      switch (e.key) {
        case "ArrowLeft": pan(dx + 72 / pw, dy); break;
        case "ArrowRight": pan(dx - 72 / pw, dy); break;
        case "ArrowUp": pan(dx, dy + 72 / ph); break;
        case "ArrowDown": pan(dx, dy - 72 / ph); break;
        case "+": case "=": buttons[1].click(); break;
        case "-": buttons[0].click(); break;
        case "Home": fit(); break;
        case "Enter": openWork(); break;
        default: return;
      }
      e.preventDefault();
    });
    on(buttons[0], "click", function () { zoom(1 / 1.4, left + pw / 2, top + ph / 2); });
    on(buttons[1], "click", function () { zoom(1.4, left + pw / 2, top + ph / 2); });
    on(buttons[2], "click", fit);
    on(get(".im-open"), "click", openWork);
    function dismiss() { choose(null); canvas.focus(); }
    back = function () {
      if (!results.hidden) {
        closeResults();
        return true;
      }
      if (!selected) return false;
      dismiss();
      return true;
    };
    on(get(".im-close"), "click", dismiss);
    on(el, "keydown", function (e) {
      if (e.key === "Escape" && (selected || hover)) dismiss();
    });
    data.groups.forEach(function (group) { filter.add(new Option(group.label, group.id)); });
    on(filter, "change", function () {
      input.value = "";
      fit();
      rebuild();
    });
    on(bridges, "change", function () {
      updateCounts();
      showCard(selected || hover);
      requestDraw();
    });

    function closeResults() {
      results.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
    }
    function markMatch(index) {
      current = clamp(index, 0, matches.length - 1);
      Array.prototype.forEach.call(results.children, function (item, i) {
        item.setAttribute("aria-selected", i === current);
      });
      if (matches.length) {
        var option = results.children[current];
        input.setAttribute("aria-activedescendant", option.id);
        option.scrollIntoView({ block: "nearest" });
      }
    }
    function findMatches() {
      var q = input.value.trim().toLowerCase();
      if (!q) return closeResults();
      matches = graph.nodes.filter(function (node) { return node.query.indexOf(q) !== -1; });
      function priority(n) {
        var title = n.book.title.toLowerCase();
        return title === q ? 0 : title.indexOf(q) === 0 ? 1 : 2;
      }
      matches.sort(function (a, b) { return priority(a) - priority(b); });
      matches = matches.slice(0, 8);
      results.textContent = matches.length ? "" : "No matching works";
      results.hidden = false;
      input.setAttribute("aria-expanded", "true");
      input.removeAttribute("aria-activedescendant");
      matches.forEach(function (node, i) {
        var item = document.createElement("div"), meta = document.createElement("small");
        item.id = "im-match-" + i;
        item.setAttribute("role", "option");
        item.textContent = node.book.title;
        meta.textContent = [node.book.author, node.book.year, node.row.subject.shortName].filter(Boolean).join(" · ");
        item.appendChild(meta);
        results.appendChild(item);
      });
      markMatch(0);
    }
    function jump(node) {
      closeResults();
      input.value = node.book.title;
      scale = filter.value ? 2 : 3.5;
      pan(0.47 - node.x * scale, 0.5 - node.y * scale);
      choose(node);
      canvas.focus();
    }
    on(input, "input", findMatches);
    on(input, "focus", findMatches);
    on(input, "blur", closeResults);
    on(input, "keydown", function (e) {
      if (e.key === "Escape" && !results.hidden) {
        e.preventDefault();
        e.stopPropagation();
        closeResults();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (results.hidden) findMatches();
        else markMatch(current + (e.key === "ArrowDown" ? 1 : -1));
      } else if (e.key === "Enter" && !results.hidden && matches.length) {
        e.preventDefault();
        jump(matches[current]);
      }
    });
    on(results, "mousedown", function (e) { e.preventDefault(); });
    on(results, "click", function (e) {
      var item = e.target.closest('[role="option"]');
      if (item) jump(matches[Array.prototype.indexOf.call(results.children, item)]);
    });

    rebuild();
    resize();
    var observer = new ResizeObserver(resize);
    observer.observe(canvas);
    var theme = new MutationObserver(readTheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    watchDensity();
    on(window, "resize", resize);
    on(document.fonts, "loadingdone", function () { labelCache.clear(); requestDraw(); });
    dispose = function () {
      controller.abort();
      observer.disconnect();
      theme.disconnect();
      cancelAnimationFrame(frame);
      el.classList.remove("map-host");
      el.innerHTML = "";
      dispose = null;
    };
  }

  app.registerView({
    id: "map", label: "Idea Map", icon: "✦", mount: mount,
    unmount: function () { if (dispose) dispose(); },
    // Android's Back button closes an open card before it leaves the map.
    back: function () { return back(); }
  });
})(window.GenealogyApp);

(function (app) {
  "use strict";

  var dispose, back, circle = 2 * Math.PI;

  function layout(data) {
    var pending = new Map(), byId = new Map(), books = new Map(), rows = [], pairs = [];
    data.subjects.forEach(function (s) { pending.set(s.id, s); });
    data.groups.concat([{ label: "Other", items: Array.from(pending.keys()) }]).forEach(function (group) {
      group.items.forEach(function (id) {
        if (!pending.has(id)) return;
        var row = { subject: pending.get(id), group: group, total: 0, peers: new Map(), index: rows.length };
        byId.set(id, row);
        rows.push(row);
        pending.delete(id);
      });
    });
    data.nodes.forEach(function (book) { books.set(book.id, book); });
    data.links.forEach(function (link) {
      if (!link.bridge) return;
      var from = books.get(link.from), to = books.get(link.to);
      var a = from && byId.get(from.subjectId), b = to && byId.get(to.subjectId);
      if (!a || !b || a === b) return;
      var pair = a.peers.get(b);
      if (!pair) {
        pair = { a: a, b: b, links: [], forward: 0 };
        pairs.push(pair);
        a.peers.set(b, pair);
        b.peers.set(a, pair);
      }
      pair.links.push({ from: from, to: to, note: link.note });
      if (pair.a === a) pair.forward++;
      a.total++;
      b.total++;
    });

    var active = rows.filter(function (row) { return row.total; }), gap = 0, total = 0;
    active.forEach(function (row, i) {
      row.gap = i && row.group === active[i - 1].group ? 0.009 : 0.052;
      gap += row.gap;
      total += row.total;
    });
    var unit = total ? (circle - gap) / total : 0, angle = -Math.PI / 2;
    active.forEach(function (row) {
      angle += row.gap;
      row.start = angle;
      // Allocate endpoints in reverse circular order to avoid local crossings.
      for (var i = 1; i < rows.length; i++) {
        var pair = row.peers.get(rows[(row.index + rows.length - i) % rows.length]);
        if (!pair) continue;
        var start = angle;
        angle += pair.links.length * unit;
        pair[pair.a === row ? "left" : "right"] = [start, angle];
      }
      row.end = angle;
    });
    return { rows: rows, active: active, pairs: pairs, total: total / 2 };
  }

  function add(parent, tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = "wheel-" + cls;
    if (text != null) el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function svg(parent, tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    parent.appendChild(el);
    return el;
  }

  function point(angle, radius) {
    return Math.cos(angle) * radius + " " + Math.sin(angle) * radius;
  }

  function arc(angle, radius, sweep) {
    return " A " + radius + " " + radius + " 0 0 " + sweep + " " + point(angle, radius);
  }

  function endPath(angles) {
    return point(angles[0], 276) + arc(angles[1], 276, 1);
  }

  function mount(el) {
    var graph = layout(app.getGraphData()), selected, partner, hover, focused;
    var page = add(el, "section", "page");
    add(page, "h2", "", "Wheel");
    add(page, "p", "intro", graph.total + " cross-subject links. Longer arcs mean more links. Wider ribbons mean more links between two subjects.");
    var grid = add(page, "div", "grid"), figure = add(grid, "div", "figure");
    var chart = svg(figure, "svg", { viewBox: "-420 -420 840 840", "aria-hidden": "true" });
    var caption = add(figure, "div", "caption");
    var panel = add(grid, "section", "panel");
    panel.setAttribute("aria-label", "Explore subjects and links");
    var head = add(panel, "div", "head"), list = add(panel, "div", "list");
    head.tabIndex = -1;

    graph.pairs.forEach(function (pair, i) {
      pair.path = svg(chart, "path", {
        d: "M " + endPath(pair.left) + " Q 0 0 " + endPath(pair.right) + " Q 0 0 " + point(pair.left[0], 276) + " Z",
        fill: pair.a.subject.color, "class": "wheel-ribbon", "data-pair": i
      });
      svg(pair.path, "title", {}).textContent = pair.a.subject.name + " ↔ " + pair.b.subject.name + " · " + pair.links.length;
    });
    var last = -Infinity;
    graph.active.forEach(function (row) {
      var mid = (row.start + row.end) / 2, flip = Math.cos(mid) < 0;
      var group = svg(chart, "g", { "data-row": row.index });
      row.mark = group;
      svg(group, "path", {
        d: "M " + point(row.start, 298) + arc(row.end, 298, 1) + " L " +
          point(row.end, 279) + arc(row.start, 279, 0) + " Z", fill: row.subject.color
      });
      svg(group, "title", {}).textContent = row.subject.name + " · " + row.total;
      row.label = svg(group, "text", {
        transform: "rotate(" + mid * 360 / circle + ") translate(306 0) rotate(" + (flip ? 180 : 0) + ")",
        "text-anchor": flip ? "end" : "start", dy: "0.35em"
      });
      var name = row.subject.shortName || row.subject.name;
      row.label.textContent = name.length > 13 ? name.slice(0, 12) + "…" : name;
      row.crowded = mid - last < 0.059;
      if (!row.crowded) last = mid;
      if (row.label.getComputedTextLength && row.label.getComputedTextLength() > 108) {
        row.label.setAttribute("lengthAdjust", "spacingAndGlyphs");
        row.label.setAttribute("textLength", 108);
      }
    });

    function highlight() {
      var a = hover || focused || selected, b = a === selected ? partner : null;
      if (a && a.links) { b = a.b; a = a.a; }
      if (!b && selected && !partner && a && selected.peers.has(a)) { b = a; a = selected; }
      graph.pairs.forEach(function (pair) {
        var hit = a && (pair.a === a || pair.b === a) && (!b || pair.a === b || pair.b === b);
        pair.path.style.opacity = !a ? 0.28 : hit ? 0.78 : 0.035;
      });
      graph.active.forEach(function (row) {
        var current = row === a || row === b;
        row.mark.style.opacity = !a || current || (!b && a.peers.has(row)) ? 1 : 0.22;
        row.label.style.display = row.crowded && !current ? "none" : "";
        row.mark.classList.toggle("wheel-current", current);
      });
      caption.textContent = !a ? "Select a subject to follow its links." :
        a.subject.name + (b ? " ↔ " + b.subject.name + " · " + a.peers.get(b).links.length : " · " + a.total);
    }

    function item(row, text, description) {
      var button = add(list, "button", "item");
      button.dataset.row = row.index;
      if (description) button.setAttribute("aria-label", description);
      add(button, "span", "dot").style.backgroundColor = row.subject.color;
      add(button, "span", "", row.subject.name);
      add(button, "span", "number", text);
    }

    function work(parent, book) {
      add(parent, "button", "work", book.title + " · " + book.author).dataset.entry = book.id;
    }

    function show(a, b, focus) {
      selected = a;
      partner = b;
      hover = focused = null;
      head.textContent = list.textContent = "";
      if (a) add(head, "button", "back", b ? "← " + a.subject.name : "← All subjects").dataset.back = "true";
      add(head, "h3", "", b ? a.subject.name + " ↔ " + b.subject.name : a ? a.subject.name : "Subjects");
      if (!a) {
        var group;
        graph.rows.forEach(function (row) {
          if (group !== row.group) add(list, "h4", "", row.group.label);
          group = row.group;
          item(row, row.total);
        });
      } else if (!b) {
        add(head, "div", "key", a.total ? "Other subject · Takes from / Gives to" : "No cross-subject links.");
        Array.from(a.peers.keys()).sort(function (x, y) {
          return a.peers.get(y).links.length - a.peers.get(x).links.length;
        }).forEach(function (row) {
          var pair = a.peers.get(row), count = pair.links.length;
          var gives = pair.a === a ? pair.forward : count - pair.forward;
          item(row, (count - gives) + " / " + gives, a.subject.name + " takes " + (count - gives) +
            " from " + row.subject.name + " and gives " + gives + " to " + row.subject.name);
        });
      } else {
        [a, b].forEach(function (source) {
          var target = source === a ? b : a;
          var links = a.peers.get(b).links.filter(function (link) { return link.from.subjectId === source.subject.id; });
          if (!links.length) return;
          add(list, "h4", "", source.subject.name + " → " + target.subject.name + " · " + links.length);
          links.forEach(function (link) {
            var article = add(list, "article", "link");
            work(article, link.from);
            add(article, "span", "", "↓");
            work(article, link.to);
            if (link.note) add(article, "p", "", link.note);
          });
        });
      }
      list.scrollTop = 0;
      highlight();
      if (focus) head.focus();
    }

    back = function () {
      if (!selected) return false;
      var previous = partner || selected;
      show(partner ? selected : null, null, false);
      list.querySelector('[data-row="' + previous.index + '"]').focus();
      return true;
    };

    function target(node) {
      var mark = node && node.closest && node.closest("[data-row], [data-pair]");
      if (mark) return mark.dataset.row != null ? graph.rows[mark.dataset.row] : graph.pairs[mark.dataset.pair];
    }
    function click(e) {
      var row = target(e.target), button = e.target.closest("button");
      if (row && row.links) show(row.a, row.b, true);
      else if (row && selected && selected.peers.has(row)) show(selected, row, true);
      else if (row) show(row, null, true);
      else if (button && button.dataset.back) back();
      else if (button && button.dataset.entry) app.openEntry(button.dataset.entry);
    }
    function preview(e) {
      if (e.type === "focusin") focused = target(e.target);
      else if (e.type === "focusout") focused = null;
      else if (e.pointerType === "touch") return;
      else hover = e.type === "pointerover" ? target(e.target) : null;
      highlight();
    }
    var events = ["focusin", "focusout", "pointerover", "pointerleave"];
    events.forEach(function (event) { page.addEventListener(event, preview); });
    page.addEventListener("click", click);
    show(null, null, false);
    dispose = function () {
      events.forEach(function (event) { page.removeEventListener(event, preview); });
      page.removeEventListener("click", click);
      page.remove();
      dispose = back = null;
    };
  }

  app.registerView({
    id: "wheel", label: "Wheel", icon: "◉", mount: mount,
    unmount: function () { if (dispose) dispose(); },
    back: function () { return back ? back() : false; }
  });
})(window.GenealogyApp);

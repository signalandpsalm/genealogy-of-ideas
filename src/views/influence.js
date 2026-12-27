(function (app) {
  "use strict";

  var dispose, back;

  // Breadth-first order keeps each distance in one contiguous slice. Reuse
  // the queue and mark visits by source so cycles never count the source.
  function measure(data) {
    var ids = new Map(), edges = [], n = data.nodes.length;
    var queue = new Uint32Array(n), seen = new Uint32Array(n);
    data.nodes.forEach(function (book, i) {
      ids.set(book.id, i);
      edges.push([]);
    });
    data.links.forEach(function (link) {
      if (ids.has(link.from) && ids.has(link.to)) edges[ids.get(link.from)].push(ids.get(link.to));
    });
    return data.nodes.map(function (book, i) {
      var head = 0, tail = 1, ends = [];
      queue[0] = i;
      seen[i] = i + 1;
      while (head < tail) {
        var stop = tail;
        while (head < stop) {
          var next = edges[queue[head++]];
          for (var j = 0; j < next.length; j++) {
            var id = next[j];
            if (seen[id] === i + 1) continue;
            seen[id] = i + 1;
            queue[tail++] = id;
          }
        }
        if (ends.length < 3) ends.push(tail - 1);
      }
      while (ends.length < 3) ends.push(tail - 1);
      ends.push(tail - 1);
      return { book: book, title: book.title, ends: ends, reached: queue.slice(1, tail) };
    });
  }

  // Weighted: a link from a work that itself shaped a lot counts for more, and each later work
  // shares its weight among everything it replies to (the idea behind PageRank). Top work = 100.
  function weigh(data, rows) {
    var at = new Map(), parents = data.nodes.map(function () { return []; });
    data.nodes.forEach(function (n, i) { at.set(n.id, i); });
    data.links.forEach(function (l) {
      var a = at.get(l.from), b = at.get(l.to);
      if (a !== undefined && b !== undefined && parents[b].indexOf(a) < 0) parents[b].push(a);
    });
    var score = parents.map(function () { return 1; });
    for (var pass = 0; pass < 60; pass++) {
      var next = parents.map(function () { return 0.15; });
      parents.forEach(function (list, i) {
        list.forEach(function (p) { next[p] += 0.85 * score[i] / list.length; });
      });
      score = next;
    }
    var top = Math.max.apply(null, score);
    rows.forEach(function (row, i) { row.weight = 100 * score[i] / top; });
  }

  function authors(rows) {
    var groups = new Map();
    rows.forEach(function (row) {
      var name = row.book.author;
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(row);
    });
    return Array.from(groups, function (entry) {
      var reached = new Set(), ends = [];
      // Merge one distance at a time so each work counts at its shortest distance.
      for (var d = 0; d < 4; d++) {
        entry[1].forEach(function (row) {
          for (var i = d ? row.ends[d - 1] : 0; i < row.ends[d]; i++) reached.add(row.reached[i]);
        });
        ends.push(reached.size);
      }
      return { title: entry[0], works: entry[1], ends: ends, weight: entry[1].reduce(function (t, row) { return t + row.weight; }, 0), reached: Array.from(reached) };
    });
  }

  function add(parent, tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = "infl-" + cls;
    if (text != null) el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function mount(el) {
    var data = app.getGraphData(), rows = measure(data), subjects = new Map();
    weigh(data, rows);
    function worth(row) { return metric < 0 ? Math.round(row.weight * 10) / 10 : row.ends[metric]; }
    data.subjects.forEach(function (s) { subjects.set(s.id, s); });
    var page = add(el, "section", "page"), open, ranked, shown, metric;
    add(page, "h2", "", "Influence");
    add(page, "p", "", "These rankings measure interpretive links in this collection. They do not measure historical importance.");
    var tools = add(page, "div", "tools");
    function filter(label, options, all) {
      var select = add(add(tools, "label", "", label), "select");
      if (all) add(select, "option", "", all).value = "";
      options.forEach(function (item) {
        add(select, "option", "", item.name || item.label || item).value = item.id || item;
      });
      return select;
    }
    var mode = filter("Rank", ["Works", "Authors"]);
    var count = filter("Measure", ["Direct", "Reach", "Weighted"]);
    var era = filter("Starting era", data.eras, "All eras");
    var subject = filter("Starting subject", data.subjects, "All subjects");
    var caption = add(page, "p", "caption");
    caption.setAttribute("role", "status");
    var list = add(page, "ol", "list"), more = add(page, "button", "more", "Show more");

    function details(parent, row) {
      var box = add(parent, "div", "details"), names = new Set();
      add(box, "strong", "", "Shortest path to each later work");
      var steps = add(box, "div", "steps");
      row.ends.forEach(function (end, d) {
        add(steps, "span", "", ["1 step", "2 steps", "3 steps", "4+ steps"][d] + " · " +
          (end - (row.ends[d - 1] || 0)));
      });
      row.reached.forEach(function (i) { names.add(subjects.get(data.nodes[i].subjectId).name); });
      add(box, "p", "", "Subjects reached · " + (Array.from(names).sort().join(", ") || "None"));
      (row.works || [row]).forEach(function (work) {
        add(box, "button", "entry", "Open " + work.title + " ↗").dataset.entry = work.book.id;
      });
      return box;
    }

    back = function () {
      if (!open) return false;
      open.button.setAttribute("aria-expanded", "false");
      if (open.box.contains(document.activeElement)) open.button.focus();
      open.box.remove();
      open = null;
      return true;
    };

    function append() {
      var start = shown, max = ranked.length && worth(ranked[0]);
      shown = Math.min(start + 50, ranked.length);
      for (var i = start; i < shown; i++) {
        var row = ranked[i], value = worth(row);
        var button = add(add(list, "li"), "button", "row");
        button.dataset.index = i;
        button.setAttribute("aria-expanded", "false");
        add(button, "span", "rank", i + 1);
        var body = add(button, "span", "body");
        add(body, "strong", "", row.title);
        var s = row.book && subjects.get(row.book.subjectId);
        add(body, "span", "meta", s ? row.book.author + " · " + s.name :
          row.works.length + (row.works.length === 1 ? " starting work" : " starting works"));
        var bar = add(add(body, "span", "track"), "span", "bar");
        bar.style.width = (max ? 100 * value / max : 0) + "%";
        if (s) bar.style.backgroundColor = s.color;
        add(button, "span", "value", value);
      }
      more.hidden = shown === ranked.length;
      if (start) list.children[start].firstChild.focus();
    }

    function render() {
      back();
      ranked = rows.filter(function (row) {
        return (!era.value || row.book.eraId === era.value) && (!subject.value || row.book.subjectId === subject.value);
      });
      if (mode.value === "Authors") ranked = authors(ranked);
      metric = count.value === "Direct" ? 0 : count.value === "Reach" ? 3 : -1;
      ranked.sort(function (a, b) { return worth(b) - worth(a) || a.title.localeCompare(b.title); });
      caption.textContent = ranked.length ? ranked.length + " " + mode.value.toLowerCase() +
        " ranked by " + (metric < 0 ? "weight: a link from an influential work counts for more. The top work scores 100. Early works gain most, having had more time to be answered." :
          "distinct later works " + (metric ? "reached in one or more steps." : "linked in one step.")) +
        " Filters apply only to starting works." : "No starting works match these filters.";
      list.textContent = "";
      shown = 0;
      append();
    }

    function click(e) {
      var button = e.target.closest("button");
      if (!button) return;
      if (button === more) return append();
      if (button.dataset.entry) return app.openEntry(button.dataset.entry);
      var close = open && open.button === button;
      back();
      if (!close) {
        button.setAttribute("aria-expanded", "true");
        open = { button: button, box: details(button.parentNode, ranked[button.dataset.index]) };
      }
    }
    tools.addEventListener("change", render);
    page.addEventListener("click", click);
    render();
    dispose = function () {
      tools.removeEventListener("change", render);
      page.removeEventListener("click", click);
      page.remove();
      dispose = back = null;
    };
  }

  app.registerView({
    id: "influence", label: "Influence", icon: "↗", mount: mount,
    unmount: function () { if (dispose) dispose(); },
    back: function () { return back ? back() : false; }
  });
})(window.GenealogyApp);

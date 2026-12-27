(function (app) {
  "use strict";
  if (!app) return;

  var NEXT_COUNT = 8;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Unread works next to what the reader knows come first; among those, the ones that
  // more later works answer. With nothing read yet, the most answered work of each group.
  function suggest(data) {
    var byId = new Map();
    data.nodes.forEach(function (n) { byId.set(n.id, { node: n, later: 0, near: [] }); });
    data.links.forEach(function (l) {
      var a = byId.get(l.from), b = byId.get(l.to);
      a.later += 1;
      if (a.node.status !== "unread") b.near.push({ node: a.node, answers: true });
      if (b.node.status !== "unread") a.near.push({ node: b.node, answers: false });
    });
    var groupOf = new Map();
    data.groups.forEach(function (g) { g.items.forEach(function (id) { groupOf.set(id, g.id); }); });
    var started = data.nodes.some(function (n) { return n.status !== "unread"; });
    var used = new Map();
    return Array.from(byId.values())
      .filter(function (x) { return x.node.status === "unread" && (!started || x.near.length); })
      .map(function (x) {
        x.score = x.near.length * 3 + Math.log2(1 + x.later);
        return x;
      })
      .sort(function (a, b) { return b.score - a.score; })
      .filter(function (x) {
        var key = started ? x.node.subjectId : groupOf.get(x.node.subjectId);
        var n = used.get(key) || 0;
        used.set(key, n + 1);
        return n < (started ? 2 : 1);
      })
      .slice(0, NEXT_COUNT);
  }

  function reason(x) {
    if (!x.near.length) return x.later + " later works here follow it";
    var known = x.near[0];
    var more = x.near.length - 1;
    return (known.answers ? "Follows " : "Leads to ") + known.node.title + " (" + known.node.author + ")" +
      (more ? ", and links to " + more + " more you know" : "");
  }

  function mount(root) {
    var data = app.getGraphData();
    var read = data.nodes.filter(function (n) { return n.status === "read"; });
    var reading = data.nodes.filter(function (n) { return n.status === "reading"; });
    var subjects = new Map(data.subjects.map(function (s) { return [s.id, s]; }));

    var page = el("div", "reading-page");
    page.appendChild(el("h2", "debates-title", "Your reading"));
    page.appendChild(el("p", "debates-intro", read.length
      ? "You have read " + read.length + " of " + data.nodes.length + " works" + (reading.length ? " and are reading " + reading.length + "." : ".")
      : "Nothing marked as read yet. Open any work and set it to Reading or Read; this page then follows its links to what comes next."));

    function cards(title, items, text) {
      if (!items.length) return;
      page.appendChild(el("h3", "debates-heading", title));
      var grid = el("div", "reading-cards");
      items.forEach(function (item) {
        var n = item.node || item;
        var btn = el("button", "debate-work");
        btn.type = "button";
        btn.style.setProperty("--subject", subjects.get(n.subjectId).color);
        btn.appendChild(el("span", "debate-work-title", n.title));
        btn.appendChild(el("span", "debate-work-meta", n.author + " · " + n.year + " · " + subjects.get(n.subjectId).shortName));
        if (text) btn.appendChild(el("span", "reading-reason", text(item)));
        btn.addEventListener("click", function () { app.openEntry(n.id); });
        grid.appendChild(btn);
      });
      page.appendChild(grid);
    }
    cards("Reading now", reading);
    cards(read.length || reading.length ? "Read next" : "Good places to start", suggest(data), reason);

    // One row per subject, one cell per era: how much of it has been read.
    page.appendChild(el("h3", "debates-heading", "What you have covered"));
    var wrap = el("div", "reading-grid-wrap");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Works read by subject and era");
    var table = el("table", "reading-grid");
    var head = el("tr");
    var corner = el("th", "", "Subject");
    corner.scope = "col";
    head.appendChild(corner);
    data.eras.forEach(function (e) {
      var th = el("th", "", e.label);
      th.scope = "col";
      th.title = e.period;
      head.appendChild(th);
    });
    var thead = el("thead");
    thead.appendChild(head);
    table.appendChild(thead);
    var counts = new Map();
    data.nodes.forEach(function (n) {
      var key = n.subjectId + "|" + n.eraId;
      var c = counts.get(key) || { all: 0, read: 0 };
      c.all += 1;
      if (n.status === "read") c.read += 1;
      counts.set(key, c);
    });
    var placed = new Set();
    data.groups.concat([{ label: "Other", items: data.subjects.map(function (s) { return s.id; }) }]).forEach(function (g) {
      var ids = g.items.filter(function (id) { return subjects.has(id) && !placed.has(id); });
      if (!ids.length) return;
      var body = el("tbody");
      var title = el("tr", "reading-group");
      var gth = el("th", "", g.label);
      gth.colSpan = data.eras.length + 1;
      gth.scope = "rowgroup";
      title.appendChild(gth);
      body.appendChild(title);
      ids.forEach(function (id) {
        placed.add(id);
        var s = subjects.get(id);
        var tr = el("tr");
        var th = el("th");
        th.scope = "row";
        var btn = el("button", "reading-subject", s.shortName);
        btn.type = "button";
        btn.addEventListener("click", function () { app.openSubject(id); });
        th.appendChild(btn);
        tr.appendChild(th);
        data.eras.forEach(function (e) {
          var c = counts.get(id + "|" + e.id);
          var td = el("td", c ? "" : "is-empty", c ? c.read + "/" + c.all : "");
          if (c && c.read) {
            td.style.setProperty("--share", Math.round(18 + 62 * c.read / c.all) + "%");
            td.classList.add("has-read");
          }
          tr.appendChild(td);
        });
        body.appendChild(tr);
      });
      table.appendChild(body);
    });
    wrap.appendChild(table);
    page.appendChild(wrap);
    root.replaceChildren(page);
  }

  app.registerView({ id: "reading", label: "Your reading", icon: "☑", mount: mount, unmount: function () {} });
})(window.GenealogyApp);

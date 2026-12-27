(function (app) {
  "use strict";
  if (!app) return;

  var root;
  var openId = null;
  var data;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Debates about hidden subjects or missing entries lose those works; a debate needs two sides.
  function usable() {
    var byId = new Map(data.nodes.map(function (n) { return [n.id, n]; }));
    return (window.GenealogyDebates || []).map(function (d) {
      return {
        id: d.id, group: d.group, topic: d.topic, question: d.question, when: d.when,
        sides: d.sides.map(function (s) {
          return { name: s.name, claim: s.claim, works: s.works.map(function (id) { return byId.get(id); }).filter(Boolean) };
        }).filter(function (s) { return s.works.length; }),
        after: d.after.map(function (id) { return byId.get(id); }).filter(Boolean),
      };
    }).filter(function (d) { return d.sides.length > 1; });
  }

  function workButton(node) {
    var subject = data.subjects.find(function (s) { return s.id === node.subjectId; });
    var btn = el("button", "debate-work");
    btn.type = "button";
    btn.style.setProperty("--subject", subject.color);
    btn.appendChild(el("span", "debate-work-title", node.title));
    btn.appendChild(el("span", "debate-work-meta", node.author + " · " + node.year + " · " + subject.shortName));
    btn.addEventListener("click", function () { app.openEntry(node.id); });
    return btn;
  }

  // Links the collection already records between works on different sides.
  function answers(debate) {
    var sideOf = new Map();
    debate.sides.forEach(function (s, i) { s.works.forEach(function (w) { sideOf.set(w.id, sideOf.has(w.id) ? -1 : i); }); });
    return data.links.filter(function (l) {
      var a = sideOf.get(l.from), b = sideOf.get(l.to);
      return a !== undefined && b !== undefined && a !== b && l.note;
    });
  }

  function renderOne(debate) {
    var page = el("div", "debates-page");
    var backBtn = el("button", "debates-back", "← All debates");
    backBtn.type = "button";
    backBtn.addEventListener("click", back);
    page.appendChild(backBtn);
    page.appendChild(el("p", "debates-when", debate.topic + " · " + debate.when));
    var h = el("h2", "debates-title", debate.question);
    h.tabIndex = -1;
    page.appendChild(h);

    var sides = el("div", "debate-sides");
    debate.sides.forEach(function (s) {
      var sec = el("section", "debate-side");
      sec.appendChild(el("h3", "", s.name));
      sec.appendChild(el("p", "debate-claim", s.claim));
      s.works.forEach(function (w) { sec.appendChild(workButton(w)); });
      sides.appendChild(sec);
    });
    page.appendChild(sides);

    var replies = answers(debate);
    if (replies.length) {
      page.appendChild(el("h3", "debates-heading", "How they answered each other"));
      var byId = new Map(data.nodes.map(function (n) { return [n.id, n]; }));
      var list = el("ul", "debate-replies");
      replies.forEach(function (l) {
        var li = el("li");
        li.appendChild(el("strong", "", byId.get(l.to).author + " on " + byId.get(l.from).author));
        li.appendChild(el("p", "", l.note));
        list.appendChild(li);
      });
      page.appendChild(list);
    }
    if (debate.after.length) {
      page.appendChild(el("h3", "debates-heading", "Where it went next"));
      var after = el("div", "debate-after");
      debate.after.forEach(function (w) { after.appendChild(workButton(w)); });
      page.appendChild(after);
    }
    root.replaceChildren(page);
    window.scrollTo({ top: 0, behavior: "auto" });
    h.focus({ preventScroll: true });
  }

  function renderList() {
    var page = el("div", "debates-page");
    page.appendChild(el("h2", "debates-title", "Debates"));
    page.appendChild(el("p", "debates-intro", "Famous disagreements, side by side. The claims are short paraphrases; open the works for more."));
    var lists = new Map();
    usable().forEach(function (d) {
      var group = d.group || "Across the centuries";
      if (!lists.has(group)) {
        page.appendChild(el("h3", "debates-group", group));
        lists.set(group, page.appendChild(el("div", "debates-list")));
      }
      var btn = el("button", "debate-card");
      btn.type = "button";
      btn.dataset.id = d.id;
      btn.appendChild(el("span", "debates-when", d.topic + " · " + d.when));
      btn.appendChild(el("span", "debate-question", d.question));
      btn.appendChild(el("span", "debate-names", d.sides.map(function (s) { return s.name; }).join("  /  ")));
      btn.addEventListener("click", function () { openId = d.id; render(); });
      lists.get(group).appendChild(btn);
    });
    root.replaceChildren(page);
  }

  function render() {
    var debate = openId && usable().find(function (d) { return d.id === openId; });
    if (debate) renderOne(debate);
    else renderList();
  }

  function back() {
    if (!openId) return false;
    var was = openId;
    openId = null;
    render();
    var card = root.querySelector('[data-id="' + was + '"]');
    if (card) card.focus();
    return true;
  }

  app.registerView({
    id: "debates",
    label: "Debates",
    icon: "⇄",
    mount: function (host) {
      root = host;
      data = app.getGraphData();
      render();
    },
    unmount: function () { root = data = null; },
    back: back,
    show: function (id) { openId = id; render(); },
  });
})(window.GenealogyApp);

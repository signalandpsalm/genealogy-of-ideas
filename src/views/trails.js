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

  // Stops in hidden subjects are left out; a trail needs at least three.
  function usable() {
    var byId = new Map(data.nodes.map(function (n) { return [n.id, n]; }));
    return (window.GenealogyTrails || []).map(function (t) {
      return {
        id: t.id, title: t.title, intro: t.intro,
        stops: t.stops.filter(function (s) { return byId.has(s[0]); }).map(function (s) {
          return { node: byId.get(s[0]), why: s[1] };
        }),
      };
    }).filter(function (t) { return t.stops.length > 2; });
  }

  function progress(trail) {
    var read = trail.stops.filter(function (s) { return s.node.status === "read"; }).length;
    return trail.stops.length + " stops" + (read ? " · " + read + " read" : "");
  }

  function renderOne(trail) {
    var page = el("div", "debates-page");
    var backBtn = el("button", "debates-back", "← All trails");
    backBtn.type = "button";
    backBtn.addEventListener("click", back);
    page.appendChild(backBtn);
    var h = el("h2", "debates-title", trail.title);
    h.tabIndex = -1;
    page.appendChild(h);
    page.appendChild(el("p", "debates-intro", trail.intro + " " + progress(trail) + "."));

    var next = trail.stops.find(function (s) { return s.node.status !== "read"; });
    var list = el("ol", "trail-stops");
    trail.stops.forEach(function (s) {
      var subject = data.subjects.find(function (x) { return x.id === s.node.subjectId; });
      var li = el("li", "trail-stop" + (s.node.status === "read" ? " is-read" : ""));
      li.style.setProperty("--subject", subject.color);
      li.appendChild(el("p", "trail-why", s.why));
      var btn = el("button", "debate-work");
      btn.type = "button";
      btn.appendChild(el("span", "debate-work-title", s.node.title));
      btn.appendChild(el("span", "debate-work-meta", s.node.author + " · " + s.node.year + " · " + subject.shortName +
        (s.node.status === "read" ? " · Read" : s.node.status === "reading" ? " · Reading" : s === next && next !== trail.stops[0] ? " · Next" : "")));
      btn.addEventListener("click", function () { app.openEntry(s.node.id); });
      li.appendChild(btn);
      list.appendChild(li);
    });
    page.appendChild(list);
    root.replaceChildren(page);
    window.scrollTo({ top: 0, behavior: "auto" });
    h.focus({ preventScroll: true });
  }

  function renderList() {
    var page = el("div", "debates-page");
    page.appendChild(el("h2", "debates-title", "Trails"));
    page.appendChild(el("p", "debates-intro", "Short guided walks. Follow one question from work to work, and mark each stop as read as you go."));
    var list = el("div", "debates-list");
    usable().forEach(function (t) {
      var btn = el("button", "debate-card");
      btn.type = "button";
      btn.dataset.id = t.id;
      btn.appendChild(el("span", "debates-when", progress(t)));
      btn.appendChild(el("span", "debate-question", t.title));
      btn.appendChild(el("span", "debate-names", t.intro));
      btn.addEventListener("click", function () { openId = t.id; render(); });
      list.appendChild(btn);
    });
    page.appendChild(list);
    root.replaceChildren(page);
  }

  function render() {
    var trail = openId && usable().find(function (t) { return t.id === openId; });
    if (trail) renderOne(trail);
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
    id: "trails",
    label: "Trails",
    icon: "⋯",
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

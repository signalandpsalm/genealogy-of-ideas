(function (app) {
  "use strict";

  if (!app || typeof app.registerView !== "function") return;

  var SVG_NS = "http://www.w3.org/2000/svg";

  // Harmonious group hues assigned dynamically by group index (never hardcoded to subjects).
  var GROUP_PALETTE = [
    "#1d4ed8", // cobalt
    "#0f766e", // teal
    "#b45309", // amber
    "#7c3aed", // violet
    "#be123c", // crimson
    "#15803d", // forest
    "#0369a1", // cerulean
    "#9a3412", // rust
    "#6d28d9", // plum
    "#4d7c0f", // olive
    "#a21caf", // magenta
    "#334155"  // slate
  ];

  var ROLE_INFO = {
    origin: { label: "Origin", cls: "origin" },
    develops: { label: "Develops", cls: "develops" },
    challenges: { label: "Challenges", cls: "challenges" },
    revives: { label: "Revives", cls: "revives" },
    applies: { label: "Applies", cls: "applies" }
  };

  var dispose = null;
  var handleBack = function () { return false; };
  var handleShow = function () {};

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(n, hi));
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function makeSvg(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  // Parse human-readable catalog years ("c. 375 BC", "5th c. BC", "1811 – 1816", "1620 / 1626")
  // into a sortable numeric year (negative for BC/BCE). Returns NaN if unparseable.
  function parseYear(raw) {
    if (typeof raw === "number" && isFinite(raw)) return raw;
    if (!raw || typeof raw !== "string") return NaN;
    var s = raw.trim();
    if (!s) return NaN;
    var lower = s.toLowerCase();
    var isBC = /\bb\.?\s*c\.?(?:e\.?)?\b/.test(lower);
    // Century forms like "5th c. BC", "14th century"
    var cent = lower.match(/(\d+)(?:st|nd|rd|th)\s*(?:c\.|cent)/);
    if (cent) {
      var cNum = parseInt(cent[1], 10);
      return isBC ? -(cNum * 100 - 50) : (cNum - 1) * 100 + 50;
    }
    // Millennium forms like "2nd millennium BC"
    var mill = lower.match(/(\d+)(?:st|nd|rd|th)\s*mill/);
    if (mill) {
      var mNum = parseInt(mill[1], 10);
      return isBC ? -(mNum * 1000 - 500) : (mNum - 1) * 1000 + 500;
    }
    // First year digits in string (earliest date in a range or pair)
    var numMatch = lower.match(/(-?\d{1,4})/);
    if (numMatch) {
      var yr = parseInt(numMatch[1], 10);
      // Guard against "1620 / 1626 BC" vs "100 BC – 50 AD": check if BC follows first number
      if (isBC && yr > 0) {
        var idx = lower.indexOf(numMatch[1]);
        var after = lower.slice(idx + numMatch[1].length);
        var adPos = after.search(/\b(?:a\.?\s*d\.?|c\.?\s*e\.?)\b/);
        var bcPos = after.search(/\bb\.?\s*c\.?(?:e\.?)?\b/);
        if (bcPos !== -1 && (adPos === -1 || bcPos < adPos)) {
          return -yr;
        }
        // Handle "BC 300"
        if (lower.slice(0, idx).search(/\bb\.?\s*c\.?(?:e\.?)?\b/) !== -1) {
          return -yr;
        }
      }
      return yr;
    }
    if (lower.indexOf("present") !== -1) return 2026;
    return NaN;
  }

  function formatEraShort(era) {
    if (!era) return "";
    var p = era.period || era.label || "";
    return p
      .replace(/^to c\.\s*/i, "≤ ")
      .replace(/\bc\.\s*/g, "")
      .replace(/\s*–\s*/g, "–")
      .replace(/\s*AD\b/g, "");
  }

  function mixWithWhite(hex, keep) {
    if (!hex || hex.charAt(0) !== "#" || (hex.length !== 7 && hex.length !== 4)) return hex;
    var r, g, b;
    if (hex.length === 4) {
      r = parseInt(hex.charAt(1) + hex.charAt(1), 16);
      g = parseInt(hex.charAt(2) + hex.charAt(2), 16);
      b = parseInt(hex.charAt(3) + hex.charAt(3), 16);
    } else {
      r = parseInt(hex.slice(1, 3), 16);
      g = parseInt(hex.slice(3, 5), 16);
      b = parseInt(hex.slice(5, 7), 16);
    }
    var mr = Math.round(r * keep + 255 * (1 - keep));
    var mg = Math.round(g * keep + 255 * (1 - keep));
    var mb = Math.round(b * keep + 255 * (1 - keep));
    return "rgb(" + mr + ", " + mg + ", " + mb + ")";
  }

  function groupAccent(index, isDark) {
    var base = GROUP_PALETTE[index % GROUP_PALETTE.length];
    return isDark ? mixWithWhite(base, 0.62) : base;
  }

  function buildModel(rawIdeas, graphData) {
    var eras = (graphData && Array.isArray(graphData.eras) ? graphData.eras : []).slice();
    var eraIndexById = new Map();
    eras.forEach(function (e, i) { eraIndexById.set(e.id, i); });

    var nodesById = new Map();
    (graphData && Array.isArray(graphData.nodes) ? graphData.nodes : []).forEach(function (n) {
      nodesById.set(n.id, n);
    });

    var subjectsById = new Map();
    (graphData && Array.isArray(graphData.subjects) ? graphData.subjects : []).forEach(function (s) {
      subjectsById.set(s.id, s);
    });

    var source = rawIdeas && typeof rawIdeas === "object" ? rawIdeas : { groups: [], ideas: [] };
    var rawGroups = Array.isArray(source.groups) ? source.groups : [];
    var rawList = Array.isArray(source.ideas) ? source.ideas : [];

    var groupsById = new Map();
    var groups = [];
    rawGroups.forEach(function (g, idx) {
      if (!g || !g.id || groupsById.has(g.id)) return;
      var entry = { id: g.id, label: g.label || g.id, index: idx, ideas: [] };
      groupsById.set(g.id, entry);
      groups.push(entry);
    });

    function ensureGroup(gid) {
      var id = gid || "other";
      if (!groupsById.has(id)) {
        var entry = {
          id: id,
          label: id === "other" ? "Other Ideas" : id,
          index: groups.length,
          ideas: []
        };
        groupsById.set(id, entry);
        groups.push(entry);
      }
      return groupsById.get(id);
    }

    var ideasById = new Map();
    var ideas = [];
    var totalSkippedWorks = 0;

    rawList.forEach(function (raw, rawIdx) {
      if (!raw || !raw.id || ideasById.has(raw.id)) return;
      var rawWorks = Array.isArray(raw.works) ? raw.works : [];
      var visibleWorks = [];
      var seenWorkIds = new Set();

      rawWorks.forEach(function (w, wi) {
        if (!w || !w.id || seenWorkIds.has(w.id)) return;
        var node = nodesById.get(w.id);
        if (!node) {
          totalSkippedWorks += 1;
          return;
        }
        seenWorkIds.add(w.id);
        var eIdx = eraIndexById.has(node.eraId) ? eraIndexById.get(node.eraId) : -1;
        var subj = subjectsById.get(node.subjectId) || null;
        visibleWorks.push({
          id: node.id,
          role: w.role && ROLE_INFO[w.role] ? w.role : "develops",
          note: typeof w.note === "string" ? w.note : "",
          node: node,
          subject: subj,
          eraIndex: eIdx,
          yearNum: parseYear(node.year),
          order: wi
        });
      });

      // If an idea had works and all of them belonged to hidden subjects, skip it.
      if (rawWorks.length > 0 && visibleWorks.length === 0) return;

      // Sort chronologically: numeric year first, then era index, then original order.
      visibleWorks.sort(function (a, b) {
        var aHasY = !isNaN(a.yearNum);
        var bHasY = !isNaN(b.yearNum);
        if (aHasY && bHasY && a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
        if (a.eraIndex !== b.eraIndex) {
          if (a.eraIndex === -1) return 1;
          if (b.eraIndex === -1) return -1;
          return a.eraIndex - b.eraIndex;
        }
        return a.order - b.order;
      });

      var eraCounts = new Array(eras.length);
      for (var k = 0; k < eras.length; k++) eraCounts[k] = 0;
      var firstEra = -1;
      var lastEra = -1;
      var subjectSet = new Set();

      visibleWorks.forEach(function (w) {
        if (w.node.subjectId) subjectSet.add(w.node.subjectId);
        if (w.eraIndex >= 0 && w.eraIndex < eras.length) {
          eraCounts[w.eraIndex] += 1;
          if (firstEra === -1 || w.eraIndex < firstEra) firstEra = w.eraIndex;
          if (w.eraIndex > lastEra) lastEra = w.eraIndex;
        }
      });

      var firstYear = visibleWorks.length ? (visibleWorks[0].node.year || "") : "";
      var lastYear = visibleWorks.length ? (visibleWorks[visibleWorks.length - 1].node.year || "") : "";
      var span = !firstYear ? "" : (firstYear === lastYear ? firstYear : firstYear + " – " + lastYear);

      var grp = ensureGroup(raw.group);
      var searchParts = [raw.label || "", raw.summary || "", grp.label];
      visibleWorks.forEach(function (w) {
        searchParts.push(w.node.title || "", w.node.author || "");
      });

      var idea = {
        id: raw.id,
        label: raw.label || raw.id,
        summary: raw.summary || "",
        groupId: grp.id,
        groupIndex: grp.index,
        works: visibleWorks,
        eraCounts: eraCounts,
        firstEra: firstEra,
        lastEra: lastEra,
        span: span,
        subjectCount: subjectSet.size,
        rawSplitsFrom: Array.isArray(raw.splitsFrom) ? raw.splitsFrom.slice() : [],
        rawRelated: Array.isArray(raw.related) ? raw.related.slice() : [],
        splitsFrom: [],
        branches: [],
        related: [],
        rawIndex: rawIdx,
        query: searchParts.join(" ").toLowerCase()
      };

      ideasById.set(idea.id, idea);
      ideas.push(idea);
      grp.ideas.push(idea);
    });

    // Resolve idea-to-idea links (splitsFrom, reverse branches, symmetric related).
    ideas.forEach(function (idea) {
      var seenParent = new Set();
      idea.rawSplitsFrom.forEach(function (pid) {
        if (pid && pid !== idea.id && ideasById.has(pid) && !seenParent.has(pid)) {
          seenParent.add(pid);
          idea.splitsFrom.push(pid);
          ideasById.get(pid).branches.push(idea.id);
        }
      });
    });

    ideas.forEach(function (idea) {
      var seenRel = new Set();
      idea.rawRelated.forEach(function (rid) {
        if (rid && rid !== idea.id && ideasById.has(rid) && !seenRel.has(rid)) {
          seenRel.add(rid);
          idea.related.push(rid);
        }
      });
    });

    // Also include symmetric reverse-related ideas so navigation is never one-way.
    ideas.forEach(function (idea) {
      idea.related.forEach(function (rid) {
        var other = ideasById.get(rid);
        if (other && other.related.indexOf(idea.id) === -1) {
          other.related.push(idea.id);
        }
      });
    });

    // Order each group's ideas so children with a same-group parent appear right after their parent.
    groups.forEach(function (grp) {
      var inGroup = new Set(grp.ideas.map(function (it) { return it.id; }));
      var childrenByParent = new Map();
      var roots = [];

      grp.ideas.forEach(function (it) {
        var localParent = null;
        for (var i = 0; i < it.splitsFrom.length; i++) {
          if (inGroup.has(it.splitsFrom[i])) {
            localParent = it.splitsFrom[i];
            break;
          }
        }
        it.localParentId = localParent;
        if (localParent) {
          if (!childrenByParent.has(localParent)) childrenByParent.set(localParent, []);
          childrenByParent.get(localParent).push(it);
        } else {
          roots.push(it);
        }
      });

      var ordered = [];
      var visited = new Set();
      function visit(item, depth) {
        if (visited.has(item.id)) return;
        visited.add(item.id);
        item.branchDepth = depth;
        ordered.push(item);
        var kids = childrenByParent.get(item.id) || [];
        kids.forEach(function (kid) { visit(kid, Math.min(depth + 1, 2)); });
      }
      roots.forEach(function (r) { visit(r, 0); });
      // Catch any cycles safely
      grp.ideas.forEach(function (it) { visit(it, 0); });
      grp.ideas = ordered;
    });

    // Keep only non-empty groups
    var activeGroups = groups.filter(function (g) { return g.ideas.length > 0; });

    return {
      eras: eras,
      groups: activeGroups,
      groupsById: groupsById,
      ideas: ideas,
      ideasById: ideasById,
      totalSkippedWorks: totalSkippedWorks
    };
  }

  // Generate SVG path string for a horizontal river across N eras.
  // Returns { d, startX, endX, points: [{x, hw, count, eraIndex}] }.
  function buildRiverPath(eraCounts, firstEra, lastEra, eraCount, yCenter, width, maxHalfH) {
    if (eraCount <= 0 || firstEra < 0 || lastEra < 0) return null;
    var colW = width / eraCount;
    function cx(e) { return (e + 0.5) * colW; }
    function halfW(count) {
      if (count <= 0) return Math.max(0.85, maxHalfH * 0.11);
      return clamp(maxHalfH * 0.24 + Math.sqrt(count) * (maxHalfH * 0.34), 1.6, maxHalfH);
    }

    var pts = [];
    if (firstEra === lastEra) {
      // Single-era idea: draw a graceful horizontal teardrop/lens inside its column.
      var c = cx(firstEra);
      var hw = halfW(eraCounts[firstEra]);
      var rx = Math.min(colW * 0.38, Math.max(colW * 0.24, hw * 2.2));
      var x0 = Math.max(2, c - rx);
      var x1 = Math.min(width - 2, c + rx);
      var dSingle =
        "M " + x0.toFixed(1) + " " + yCenter.toFixed(1) +
        " C " + (x0 + rx * 0.45).toFixed(1) + " " + (yCenter - hw).toFixed(1) + ", " +
        (c - rx * 0.35).toFixed(1) + " " + (yCenter - hw).toFixed(1) + ", " +
        c.toFixed(1) + " " + (yCenter - hw).toFixed(1) +
        " C " + (c + rx * 0.35).toFixed(1) + " " + (yCenter - hw).toFixed(1) + ", " +
        (x1 - rx * 0.45).toFixed(1) + " " + (yCenter - hw).toFixed(1) + ", " +
        x1.toFixed(1) + " " + yCenter.toFixed(1) +
        " C " + (x1 - rx * 0.45).toFixed(1) + " " + (yCenter + hw).toFixed(1) + ", " +
        (c + rx * 0.35).toFixed(1) + " " + (yCenter + hw).toFixed(1) + ", " +
        c.toFixed(1) + " " + (yCenter + hw).toFixed(1) +
        " C " + (c - rx * 0.35).toFixed(1) + " " + (yCenter + hw).toFixed(1) + ", " +
        (x0 + rx * 0.45).toFixed(1) + " " + (yCenter + hw).toFixed(1) + ", " +
        x0.toFixed(1) + " " + yCenter.toFixed(1) + " Z";
      return {
        d: dSingle,
        startX: x0,
        endX: x1,
        points: [{ x: c, hw: hw, count: eraCounts[firstEra], eraIndex: firstEra }]
      };
    }

    for (var e = firstEra; e <= lastEra; e++) {
      pts.push({
        x: cx(e),
        hw: halfW(eraCounts[e]),
        count: eraCounts[e],
        eraIndex: e
      });
    }

    var headLead = Math.min(colW * 0.28, 22);
    var tailLead = Math.min(colW * 0.28, 22);
    var startX = Math.max(2, pts[0].x - headLead);
    var endX = Math.min(width - 2, pts[pts.length - 1].x + tailLead);
    var firstHw = pts[0].hw;
    var lastHw = pts[pts.length - 1].hw;

    // Top contour: tapered source -> smooth cubic Bézier through era centers -> rounded mouth
    var segs = [];
    segs.push("M " + startX.toFixed(1) + " " + yCenter.toFixed(1));
    segs.push(
      "C " + (startX + (pts[0].x - startX) * 0.45).toFixed(1) + " " + (yCenter - firstHw * 0.85).toFixed(1) + ", " +
      (pts[0].x - (pts[0].x - startX) * 0.35).toFixed(1) + " " + (yCenter - firstHw).toFixed(1) + ", " +
      pts[0].x.toFixed(1) + " " + (yCenter - firstHw).toFixed(1)
    );

    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1];
      var mx = (a.x + b.x) / 2;
      segs.push(
        "C " + mx.toFixed(1) + " " + (yCenter - a.hw).toFixed(1) + ", " +
        mx.toFixed(1) + " " + (yCenter - b.hw).toFixed(1) + ", " +
        b.x.toFixed(1) + " " + (yCenter - b.hw).toFixed(1)
      );
    }

    // Rounded right end
    segs.push(
      "C " + (endX - (endX - pts[pts.length - 1].x) * 0.25).toFixed(1) + " " + (yCenter - lastHw).toFixed(1) + ", " +
      endX.toFixed(1) + " " + (yCenter - lastHw * 0.55).toFixed(1) + ", " +
      endX.toFixed(1) + " " + yCenter.toFixed(1)
    );
    segs.push(
      "C " + endX.toFixed(1) + " " + (yCenter + lastHw * 0.55).toFixed(1) + ", " +
      (endX - (endX - pts[pts.length - 1].x) * 0.25).toFixed(1) + " " + (yCenter + lastHw).toFixed(1) + ", " +
      pts[pts.length - 1].x.toFixed(1) + " " + (yCenter + lastHw).toFixed(1)
    );

    // Bottom contour back to source
    for (var j = pts.length - 1; j > 0; j--) {
      var r = pts[j], l = pts[j - 1];
      var mid = (r.x + l.x) / 2;
      segs.push(
        "C " + mid.toFixed(1) + " " + (yCenter + r.hw).toFixed(1) + ", " +
        mid.toFixed(1) + " " + (yCenter + l.hw).toFixed(1) + ", " +
        l.x.toFixed(1) + " " + (yCenter + l.hw).toFixed(1)
      );
    }

    segs.push(
      "C " + (pts[0].x - (pts[0].x - startX) * 0.35).toFixed(1) + " " + (yCenter + firstHw).toFixed(1) + ", " +
      (startX + (pts[0].x - startX) * 0.45).toFixed(1) + " " + (yCenter + firstHw * 0.85).toFixed(1) + ", " +
      startX.toFixed(1) + " " + yCenter.toFixed(1) + " Z"
    );

    return { d: segs.join(" "), startX: startX, endX: endX, points: pts };
  }

  function buildSparklineSvg(idea, eraCount, color) {
    var w = 240;
    var h = 24;
    var svg = makeSvg("svg", {
      class: "river-spark",
      viewBox: "0 0 " + w + " " + h,
      preserveAspectRatio: "none",
      "aria-hidden": "true"
    });
    if (eraCount > 1) {
      var colW = w / eraCount;
      for (var i = 1; i < eraCount; i++) {
        var gx = (i * colW).toFixed(1);
        svg.appendChild(makeSvg("line", {
          class: "river-spark-grid",
          x1: gx, y1: 2, x2: gx, y2: h - 2
        }));
      }
    }
    var geom = buildRiverPath(idea.eraCounts, idea.firstEra, idea.lastEra, eraCount, h / 2, w, 8.5);
    if (geom) {
      var p = makeSvg("path", { class: "river-spark-path", d: geom.d });
      p.style.fill = color;
      svg.appendChild(p);
    }
    return svg;
  }

  function mount(el) {
    if (dispose) dispose();
    el.classList.add("river-host");
    el.innerHTML = "";

    var controller = new AbortController();
    function on(target, type, fn, opts) {
      opts = opts || {};
      opts.signal = controller.signal;
      target.addEventListener(type, fn, opts);
    }

    var graphData = app.getGraphData();
    var model = buildModel(window.GenealogyIdeas, graphData);
    var isDark = document.documentElement.dataset.theme === "dark";

    var state = {
      search: "",
      groupId: "all",
      selectedIdeaId: null,
      history: [],
      scrollTop: 0
    };
    var detailRafId = 0;

    var root = makeEl("div", "river-root");
    var liveRegion = makeEl("div", "sr-only river-status");
    liveRegion.setAttribute("role", "status");
    liveRegion.setAttribute("aria-live", "polite");

    var overviewWrap = makeEl("div", "river-overview");
    var detailWrap = makeEl("div", "river-detail");
    detailWrap.hidden = true;

    root.appendChild(overviewWrap);
    root.appendChild(detailWrap);
    root.appendChild(liveRegion);
    el.appendChild(root);

    // ---- Overview Header ----
    var ovHeader = makeEl("header", "river-header");
    var titleWrap = makeEl("div", "river-title-wrap");
    titleWrap.appendChild(makeEl("h2", "river-title", "Ideas"));
    var countEl = makeEl("span", "river-count");
    titleWrap.appendChild(countEl);
    ovHeader.appendChild(titleWrap);

    var tools = makeEl("div", "river-tools");

    var searchBox = makeEl("div", "river-search");
    var searchIcon = makeSvg("svg", {
      "aria-hidden": "true",
      width: 16,
      height: 16,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.7
    });
    searchIcon.appendChild(makeSvg("circle", { cx: 8, cy: 8, r: 5.6 }));
    searchIcon.appendChild(makeSvg("path", { d: "M12 12l5.5 5.5" }));
    searchBox.appendChild(searchIcon);

    var searchInput = makeEl("input", "river-search-input");
    searchInput.type = "search";
    searchInput.placeholder = "Search ideas, summaries, or works…";
    searchInput.setAttribute("aria-label", "Search ideas, summaries, or works");
    searchInput.autocomplete = "off";
    searchBox.appendChild(searchInput);
    tools.appendChild(searchBox);

    var groupSelect = makeEl("select", "river-group-select");
    groupSelect.setAttribute("aria-label", "Filter by idea group");
    groupSelect.add(new Option("All idea groups", "all"));
    model.groups.forEach(function (g) {
      groupSelect.add(new Option(g.label + " (" + g.ideas.length + ")", g.id));
    });
    tools.appendChild(groupSelect);

    ovHeader.appendChild(tools);
    overviewWrap.appendChild(ovHeader);

    // Sticky era ruler (desktop)
    var axisBar = makeEl("div", "river-axis-bar");
    axisBar.setAttribute("aria-hidden", "true");
    var axisSpacer = makeEl("div", "river-axis-spacer", "Idea · branch");
    var axisCols = makeEl("div", "river-axis-cols");
    axisCols.style.gridTemplateColumns = "repeat(" + Math.max(1, model.eras.length) + ", minmax(0, 1fr))";
    model.eras.forEach(function (era) {
      var cell = makeEl("div", "river-axis-col");
      cell.title = era.label + " (" + era.period + ")";
      cell.appendChild(makeEl("span", "river-axis-period", formatEraShort(era)));
      axisCols.appendChild(cell);
    });
    axisBar.appendChild(axisSpacer);
    axisBar.appendChild(axisCols);
    overviewWrap.appendChild(axisBar);

    var groupsHost = makeEl("div", "river-groups");
    overviewWrap.appendChild(groupsHost);

    var tooltip = makeEl("div", "river-tooltip");
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    overviewWrap.appendChild(tooltip);

    function openIdea(ideaId, pushHistory) {
      var idea = model.ideasById.get(ideaId);
      if (!idea) return;
      if (state.selectedIdeaId && state.selectedIdeaId !== ideaId && pushHistory !== false) {
        state.history.push(state.selectedIdeaId);
      } else if (!state.selectedIdeaId) {
        state.scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      }
      state.selectedIdeaId = ideaId;
      tooltip.hidden = true;
      overviewWrap.hidden = true;
      detailWrap.hidden = false;
      renderDetail(idea);
      liveRegion.textContent = "Opened idea: " + idea.label + ", " + idea.works.length + " works.";
      var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "auto" });
      var backBtn = detailWrap.querySelector(".river-back-btn");
      if (backBtn) backBtn.focus();
    }

    function closeToOverview() {
      state.selectedIdeaId = null;
      state.history = [];
      detailWrap.hidden = true;
      detailWrap.innerHTML = "";
      overviewWrap.hidden = false;
      window.scrollTo({ top: state.scrollTop || 0, behavior: "auto" });
      liveRegion.textContent = "Returned to all ideas.";
    }

    handleBack = function () {
      if (!state.selectedIdeaId) return false;
      if (state.history.length > 0) {
        var prevId = state.history.pop();
        if (model.ideasById.has(prevId)) {
          openIdea(prevId, false);
          return true;
        }
      }
      closeToOverview();
      return true;
    };

    function getFilteredGroups() {
      var q = state.search.trim().toLowerCase();
      var out = [];
      model.groups.forEach(function (g) {
        if (state.groupId !== "all" && g.id !== state.groupId) return;
        var matched = q
          ? g.ideas.filter(function (idea) { return idea.query.indexOf(q) !== -1; })
          : g.ideas.slice();
        if (matched.length > 0) {
          out.push({ group: g, ideas: matched });
        }
      });
      return out;
    }

    function renderOverview() {
      groupsHost.innerHTML = "";
      tooltip.hidden = true;

      if (model.ideas.length === 0) {
        axisBar.hidden = true;
        countEl.textContent = "0 ideas";
        var empty = makeEl("div", "river-empty");
        empty.appendChild(makeEl("h3", "river-empty-title", "No ideas loaded yet"));
        empty.appendChild(
          makeEl("p", "river-empty-body", "Ideas will appear here as flowing rivers across the ten eras once the ideas dataset is populated.")
        );
        groupsHost.appendChild(empty);
        return;
      }

      var filtered = getFilteredGroups();
      var shownIdeas = 0;
      var shownWorks = 0;
      filtered.forEach(function (entry) {
        shownIdeas += entry.ideas.length;
        entry.ideas.forEach(function (it) { shownWorks += it.works.length; });
      });

      countEl.textContent =
        shownIdeas.toLocaleString() +
        (shownIdeas === 1 ? " idea" : " ideas") +
        " · " +
        shownWorks.toLocaleString() +
        (shownWorks === 1 ? " work" : " works");

      if (filtered.length === 0) {
        axisBar.hidden = true;
        var noMatch = makeEl("div", "river-empty");
        noMatch.appendChild(makeEl("h3", "river-empty-title", "No matching ideas"));
        noMatch.appendChild(makeEl("p", "river-empty-body", "Try a broader search term or switch back to all idea groups."));
        var resetBtn = makeEl("button", "river-reset-btn", "Reset filters");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", function () {
          state.search = "";
          state.groupId = "all";
          searchInput.value = "";
          groupSelect.value = "all";
          renderOverview();
          searchInput.focus();
        });
        noMatch.appendChild(resetBtn);
        groupsHost.appendChild(noMatch);
        return;
      }

      axisBar.hidden = false;

      var ROW_H = 44;
      var SVG_W = 1000;
      var eraCount = Math.max(1, model.eras.length);

      filtered.forEach(function (entry) {
        var grp = entry.group;
        var list = entry.ideas;
        var color = groupAccent(grp.index, isDark);

        var section = makeEl("section", "river-group");
        section.style.setProperty("--river-group-color", color);
        section.setAttribute("aria-labelledby", "river-grp-" + grp.id);

        var head = makeEl("div", "river-group-head");
        var h3 = makeEl("h3", "river-group-title", grp.label);
        h3.id = "river-grp-" + grp.id;
        head.appendChild(h3);
        head.appendChild(
          makeEl("span", "river-group-count", list.length + (list.length === 1 ? " idea" : " ideas"))
        );
        section.appendChild(head);

        // ---- Desktop flowing horizontal river matrix ----
        var chart = makeEl("div", "river-chart");
        var labelCol = makeEl("div", "river-labels");
        var svgWrap = makeEl("div", "river-svg-wrap");

        var svgH = list.length * ROW_H;
        var svg = makeSvg("svg", {
          class: "river-svg",
          viewBox: "0 0 " + SVG_W + " " + svgH,
          preserveAspectRatio: "none",
          role: "img",
          "aria-label": grp.label + " ideas flowing across " + eraCount + " eras"
        });

        // Background era gridlines
        var gridGroup = makeSvg("g", { class: "river-grid-layer" });
        var colW = SVG_W / eraCount;
        for (var e = 0; e < eraCount; e++) {
          var gx = (e * colW).toFixed(1);
          if (e > 0) {
            gridGroup.appendChild(makeSvg("line", {
              class: "river-grid-line",
              x1: gx, y1: 0, x2: gx, y2: svgH
            }));
          }
        }
        // Subtle row hairlines
        for (var r = 1; r < list.length; r++) {
          var ry = (r * ROW_H).toFixed(1);
          gridGroup.appendChild(makeSvg("line", {
            class: "river-row-line",
            x1: 0, y1: ry, x2: SVG_W, y2: ry
          }));
        }
        svg.appendChild(gridGroup);

        var branchLayer = makeSvg("g", { class: "river-branch-layer" });
        var streamLayer = makeSvg("g", { class: "river-stream-layer" });
        svg.appendChild(branchLayer);
        svg.appendChild(streamLayer);

        var rowMetaById = new Map();
        var rowElsById = new Map();
        var streamElsById = new Map();
        var branchElsByIdea = new Map();

        list.forEach(function (idea, idx) {
          var yc = idx * ROW_H + ROW_H / 2;
          var geom = buildRiverPath(idea.eraCounts, idea.firstEra, idea.lastEra, eraCount, yc, SVG_W, 14.5);
          rowMetaById.set(idea.id, { idea: idea, index: idx, yc: yc, geom: geom });

          // Left label button
          var btn = makeEl("button", "river-row-btn");
          btn.type = "button";
          btn.dataset.ideaId = idea.id;
          if (idea.branchDepth > 0 && idea.localParentId && list.some(function (x) { return x.id === idea.localParentId; })) {
            btn.classList.add("river-row-btn--branch");
          }

          var nameRow = makeEl("span", "river-row-name", idea.label);
          var countBadge = makeEl("span", "river-row-count", String(idea.works.length));
          countBadge.title = idea.works.length + (idea.works.length === 1 ? " work" : " works");
          var mainLine = makeEl("span", "river-row-main");
          mainLine.appendChild(nameRow);
          mainLine.appendChild(countBadge);
          btn.appendChild(mainLine);

          // Show parent cue when split from an idea outside this visible group
          if (idea.splitsFrom.length > 0) {
            var externalParents = idea.splitsFrom
              .map(function (pid) { return model.ideasById.get(pid); })
              .filter(function (p) { return p && !list.some(function (x) { return x.id === p.id; }); });
            if (externalParents.length > 0) {
              btn.appendChild(
                makeEl("span", "river-row-from", "↳ from " + externalParents[0].label)
              );
            }
          }

          btn.addEventListener("click", function () { openIdea(idea.id, true); });
          labelCol.appendChild(btn);
          rowElsById.set(idea.id, btn);

          // River stream group in SVG
          var gEl = makeSvg("g", { class: "river-stream", "data-idea": idea.id });
          // Full-row transparent hit band so clicking anywhere along the river row opens it
          var hitRect = makeSvg("rect", {
            class: "river-hit",
            x: 0,
            y: idx * ROW_H,
            width: SVG_W,
            height: ROW_H
          });
          gEl.appendChild(hitRect);

          if (geom) {
            var pathEl = makeSvg("path", { class: "river-stream-path", d: geom.d });
            gEl.appendChild(pathEl);

            // Subtle era swells markers where works exist
            geom.points.forEach(function (pt) {
              if (pt.count > 0) {
                gEl.appendChild(makeSvg("circle", {
                  class: "river-era-dot",
                  cx: pt.x.toFixed(1),
                  cy: yc.toFixed(1),
                  r: clamp(1.8 + Math.sqrt(pt.count) * 0.7, 2.2, 4.4).toFixed(1)
                }));
              }
            });
          }

          gEl.addEventListener("click", function () { openIdea(idea.id, true); });
          streamLayer.appendChild(gEl);
          streamElsById.set(idea.id, gEl);
        });

        // Draw splitsFrom branches connecting parent rivers to child rivers
        list.forEach(function (idea) {
          var childMeta = rowMetaById.get(idea.id);
          if (!childMeta || !childMeta.geom) return;
          var childStartX = childMeta.geom.startX;
          var childY = childMeta.yc;

          idea.splitsFrom.forEach(function (pid) {
            var parentMeta = rowMetaById.get(pid);
            var branchPath = null;
            if (parentMeta && parentMeta.geom) {
              // Pick departure x on the parent river at or just before child's start
              var px = clamp(childStartX - colW * 0.12, parentMeta.geom.startX, parentMeta.geom.endX);
              var py = parentMeta.yc;
              var dx = Math.max(18, Math.abs(childStartX - px) * 0.55);
              var d =
                "M " + px.toFixed(1) + " " + py.toFixed(1) +
                " C " + (px + dx).toFixed(1) + " " + py.toFixed(1) + ", " +
                (childStartX - dx).toFixed(1) + " " + childY.toFixed(1) + ", " +
                (childStartX + 3).toFixed(1) + " " + childY.toFixed(1);
              branchPath = makeSvg("path", {
                class: "river-branch-curve",
                d: d
              });
            } else {
              // Parent is in another group or filtered out: draw a subtle incoming tributary stub
              var sx = Math.max(4, childStartX - 24);
              var sy = Math.max(4, childY - 14);
              var dStub =
                "M " + sx.toFixed(1) + " " + sy.toFixed(1) +
                " C " + (sx + 10).toFixed(1) + " " + sy.toFixed(1) + ", " +
                (childStartX - 10).toFixed(1) + " " + childY.toFixed(1) + ", " +
                (childStartX + 2).toFixed(1) + " " + childY.toFixed(1);
              branchPath = makeSvg("path", {
                class: "river-branch-curve river-branch-curve--external",
                d: dStub
              });
            }

            if (branchPath) {
              branchLayer.appendChild(branchPath);
              if (!branchElsByIdea.has(idea.id)) branchElsByIdea.set(idea.id, []);
              branchElsByIdea.get(idea.id).push(branchPath);
              if (parentMeta) {
                if (!branchElsByIdea.has(pid)) branchElsByIdea.set(pid, []);
                branchElsByIdea.get(pid).push(branchPath);
              }
            }
          });
        });

        // Interactive hover/focus linking between row buttons, rivers, and parent/child branches
        function setHighlight(ideaId, clientEvent) {
          var active = Boolean(ideaId);
          chart.classList.toggle("has-focus", active);
          rowElsById.forEach(function (elBtn, id) {
            elBtn.classList.toggle("is-lit", id === ideaId);
            elBtn.classList.toggle("is-kin", false);
          });
          streamElsById.forEach(function (elG, id) {
            elG.classList.toggle("is-lit", id === ideaId);
            elG.classList.toggle("is-kin", false);
          });
          branchLayer.querySelectorAll(".river-branch-curve").forEach(function (b) {
            b.classList.remove("is-lit");
          });

          if (!ideaId) {
            tooltip.hidden = true;
            return;
          }

          var target = model.ideasById.get(ideaId);
          if (!target) return;

          target.splitsFrom.concat(target.branches).forEach(function (kinId) {
            var kb = rowElsById.get(kinId);
            var kg = streamElsById.get(kinId);
            if (kb) kb.classList.add("is-kin");
            if (kg) kg.classList.add("is-kin");
          });

          (branchElsByIdea.get(ideaId) || []).forEach(function (b) {
            b.classList.add("is-lit");
          });

          if (clientEvent) {
            showTooltip(target, clientEvent);
          }
        }

        function showTooltip(idea, evt) {
          tooltip.innerHTML = "";
          tooltip.appendChild(makeEl("div", "river-tooltip-title", idea.label));
          var metaText = [
            idea.works.length + (idea.works.length === 1 ? " work" : " works"),
            idea.span
          ].filter(Boolean).join(" · ");
          tooltip.appendChild(makeEl("div", "river-tooltip-meta", metaText));
          if (idea.summary) {
            tooltip.appendChild(makeEl("div", "river-tooltip-summary", idea.summary));
          }
          tooltip.hidden = false;
          var hostRect = overviewWrap.getBoundingClientRect();
          var x = evt.clientX - hostRect.left + 14;
          var y = evt.clientY - hostRect.top + 14;
          var maxX = Math.max(8, hostRect.width - tooltip.offsetWidth - 12);
          if (x > maxX) x = Math.max(8, evt.clientX - hostRect.left - tooltip.offsetWidth - 14);
          tooltip.style.left = x + "px";
          tooltip.style.top = y + "px";
        }

        list.forEach(function (idea) {
          var btn = rowElsById.get(idea.id);
          var gEl = streamElsById.get(idea.id);
          btn.addEventListener("pointerenter", function () { setHighlight(idea.id, null); });
          btn.addEventListener("pointerleave", function () { setHighlight(null, null); });
          btn.addEventListener("focus", function () { setHighlight(idea.id, null); });
          btn.addEventListener("blur", function () { setHighlight(null, null); });
          gEl.addEventListener("pointerenter", function (e) { setHighlight(idea.id, e); });
          gEl.addEventListener("pointermove", function (e) { showTooltip(idea, e); });
          gEl.addEventListener("pointerleave", function () { setHighlight(null, null); });
        });

        svgWrap.appendChild(svg);
        chart.appendChild(labelCol);
        chart.appendChild(svgWrap);
        section.appendChild(chart);

        // ---- Phone list with tiny rivers ----
        var mobileList = makeEl("div", "river-mobile-list");
        list.forEach(function (idea) {
          var card = makeEl("button", "river-mobile-item");
          card.type = "button";
          card.addEventListener("click", function () { openIdea(idea.id, true); });

          var top = makeEl("div", "river-mobile-top");
          top.appendChild(makeEl("span", "river-mobile-name", idea.label));
          top.appendChild(
            makeEl("span", "river-mobile-meta", idea.works.length + (idea.span ? " · " + idea.span : ""))
          );
          card.appendChild(top);

          if (idea.splitsFrom.length > 0) {
            var parentNames = idea.splitsFrom
              .map(function (pid) {
                var p = model.ideasById.get(pid);
                return p ? p.label : null;
              })
              .filter(Boolean);
            if (parentNames.length > 0) {
              card.appendChild(
                makeEl("div", "river-mobile-branch", "Branches from " + parentNames.join(", "))
              );
            }
          }

          card.appendChild(buildSparklineSvg(idea, eraCount, color));
          mobileList.appendChild(card);
        });
        section.appendChild(mobileList);

        groupsHost.appendChild(section);
      });
    }

    function renderDetail(idea) {
      detailWrap.innerHTML = "";
      var grp = model.groupsById.get(idea.groupId);
      var color = groupAccent(idea.groupIndex, isDark);
      detailWrap.style.setProperty("--river-group-color", color);

      // Top navigation bar
      var nav = makeEl("div", "river-detail-nav");
      var backBtn = makeEl("button", "river-back-btn");
      backBtn.type = "button";
      backBtn.textContent = state.history.length > 0 ? "← Back" : "← All Ideas";
      backBtn.addEventListener("click", function () { handleBack(); });
      nav.appendChild(backBtn);

      if (state.history.length > 0) {
        var allBtn = makeEl("button", "river-all-btn", "All Ideas");
        allBtn.type = "button";
        allBtn.addEventListener("click", closeToOverview);
        nav.appendChild(allBtn);
      }
      detailWrap.appendChild(nav);

      // Hero header
      var hero = makeEl("header", "river-detail-head");
      if (grp) {
        var kicker = makeEl("div", "river-detail-group");
        kicker.appendChild(makeEl("span", "river-detail-dot"));
        kicker.appendChild(document.createTextNode(grp.label));
        hero.appendChild(kicker);
      }
      hero.appendChild(makeEl("h2", "river-detail-title", idea.label));
      if (idea.summary) {
        hero.appendChild(makeEl("p", "river-detail-summary", idea.summary));
      }
      var stats = [
        idea.works.length + (idea.works.length === 1 ? " work" : " works"),
        idea.span,
        idea.subjectCount > 0 ? idea.subjectCount + (idea.subjectCount === 1 ? " subject" : " subjects") : ""
      ].filter(Boolean).join(" · ");
      hero.appendChild(makeEl("div", "river-detail-stats", stats));
      detailWrap.appendChild(hero);

      // Branched from / Branches / Related ideas links
      var hasConnections = idea.splitsFrom.length > 0 || idea.branches.length > 0 || idea.related.length > 0;
      if (hasConnections) {
        var connWrap = makeEl("section", "river-connections");
        connWrap.setAttribute("aria-label", "Connected ideas");

        function addConnGroup(heading, ids) {
          if (!ids.length) return;
          var block = makeEl("div", "river-conn-block");
          block.appendChild(makeEl("span", "river-conn-label", heading));
          var chips = makeEl("div", "river-conn-chips");
          ids.forEach(function (cid) {
            var target = model.ideasById.get(cid);
            if (!target) return;
            var chip = makeEl("button", "river-conn-chip", target.label);
            chip.type = "button";
            chip.style.setProperty("--chip-color", groupAccent(target.groupIndex, isDark));
            chip.addEventListener("click", function () { openIdea(target.id, true); });
            chips.appendChild(chip);
          });
          block.appendChild(chips);
          connWrap.appendChild(block);
        }

        addConnGroup("Branched from", idea.splitsFrom);
        addConnGroup("Branches", idea.branches);
        addConnGroup("Related ideas", idea.related);
        detailWrap.appendChild(connWrap);
      }

      // Role legend
      var legend = makeEl("div", "river-role-legend");
      legend.setAttribute("aria-label", "Role key");
      ["origin", "develops", "challenges", "revives", "applies"].forEach(function (roleKey) {
        var info = ROLE_INFO[roleKey];
        legend.appendChild(makeEl("span", "river-role-badge river-role--" + info.cls, info.label));
      });
      detailWrap.appendChild(legend);

      if (idea.works.length === 0) {
        var emptyWorks = makeEl("div", "river-empty");
        emptyWorks.appendChild(makeEl("p", "river-empty-body", "No visible works for this idea in the current subject catalog."));
        detailWrap.appendChild(emptyWorks);
        return;
      }

      // ---- Desktop horizontal river with stops ----
      var streamSection = makeEl("section", "river-stream-section");
      streamSection.setAttribute("aria-label", "Works along the river in chronological order");

      var scrollControls = makeEl("div", "river-stream-controls");
      var scrollHint = makeEl("span", "river-stream-hint", "Click any stop to open the work in the tree");
      var scrollBtns = makeEl("div", "river-stream-nav");
      var prevBtn = makeEl("button", "river-scroll-btn", "‹ Earlier");
      prevBtn.type = "button";
      prevBtn.setAttribute("aria-label", "Scroll river earlier");
      var nextBtn = makeEl("button", "river-scroll-btn", "Later ›");
      nextBtn.type = "button";
      nextBtn.setAttribute("aria-label", "Scroll river later");
      scrollBtns.appendChild(prevBtn);
      scrollBtns.appendChild(nextBtn);
      scrollControls.appendChild(scrollHint);
      scrollControls.appendChild(scrollBtns);
      streamSection.appendChild(scrollControls);

      var scroller = makeEl("div", "river-scroller");
      var STOP_STEP = 236;
      var PAD_X = 110;
      var totalW = Math.max(680, PAD_X * 2 + Math.max(0, idea.works.length - 1) * STOP_STEP);
      var STAGE_H = 520;
      var MID_Y = STAGE_H / 2;

      var track = makeEl("div", "river-track");
      track.style.width = totalW + "px";
      track.style.height = STAGE_H + "px";

      // Compute undulating river centerline y for each stop
      var stopCoords = idea.works.map(function (w, i) {
        var x = idea.works.length === 1 ? totalW / 2 : PAD_X + i * STOP_STEP;
        var wave = idea.works.length > 1 ? Math.sin(i * 0.95) * 18 : 0;
        return { x: x, y: MID_Y + wave, work: w, index: i };
      });

      var bgSvg = makeSvg("svg", {
        class: "river-detail-svg",
        viewBox: "0 0 " + totalW + " " + STAGE_H,
        width: totalW,
        height: STAGE_H,
        "aria-hidden": "true"
      });

      // Flowing thick river ribbon through all stops
      var topPts = [];
      var botPts = [];
      stopCoords.forEach(function (sc) {
        var hw = sc.work.role === "origin" || sc.work.role === "revives" ? 13 : 9.5;
        topPts.push({ x: sc.x, y: sc.y - hw });
        botPts.push({ x: sc.x, y: sc.y + hw });
      });

      var ribbonSegs = [];
      if (stopCoords.length === 1) {
        var only = stopCoords[0];
        ribbonSegs.push(
          "M " + (only.x - 120) + " " + only.y +
          " C " + (only.x - 60) + " " + (only.y - 12) + ", " + (only.x + 60) + " " + (only.y - 12) + ", " + (only.x + 120) + " " + only.y +
          " C " + (only.x + 60) + " " + (only.y + 12) + ", " + (only.x - 60) + " " + (only.y + 12) + ", " + (only.x - 120) + " " + only.y + " Z"
        );
      } else {
        var leadX = Math.max(12, stopCoords[0].x - 74);
        var tailX = Math.min(totalW - 12, stopCoords[stopCoords.length - 1].x + 74);
        ribbonSegs.push("M " + leadX.toFixed(1) + " " + stopCoords[0].y.toFixed(1));
        ribbonSegs.push(
          "C " + (leadX + 32).toFixed(1) + " " + topPts[0].y.toFixed(1) + ", " +
          (topPts[0].x - 24).toFixed(1) + " " + topPts[0].y.toFixed(1) + ", " +
          topPts[0].x.toFixed(1) + " " + topPts[0].y.toFixed(1)
        );
        for (var s = 0; s < topPts.length - 1; s++) {
          var a = topPts[s], b = topPts[s + 1];
          var mx = (a.x + b.x) / 2;
          ribbonSegs.push(
            "C " + mx.toFixed(1) + " " + a.y.toFixed(1) + ", " +
            mx.toFixed(1) + " " + b.y.toFixed(1) + ", " +
            b.x.toFixed(1) + " " + b.y.toFixed(1)
          );
        }
        var lastStop = stopCoords[stopCoords.length - 1];
        ribbonSegs.push(
          "C " + (tailX - 24).toFixed(1) + " " + topPts[topPts.length - 1].y.toFixed(1) + ", " +
          tailX.toFixed(1) + " " + (lastStop.y - 5).toFixed(1) + ", " +
          tailX.toFixed(1) + " " + lastStop.y.toFixed(1)
        );
        ribbonSegs.push(
          "C " + tailX.toFixed(1) + " " + (lastStop.y + 5).toFixed(1) + ", " +
          (tailX - 24).toFixed(1) + " " + botPts[botPts.length - 1].y.toFixed(1) + ", " +
          botPts[botPts.length - 1].x.toFixed(1) + " " + botPts[botPts.length - 1].y.toFixed(1)
        );
        for (var t = botPts.length - 1; t > 0; t--) {
          var r = botPts[t], l = botPts[t - 1];
          var mid = (r.x + l.x) / 2;
          ribbonSegs.push(
            "C " + mid.toFixed(1) + " " + r.y.toFixed(1) + ", " +
            mid.toFixed(1) + " " + l.y.toFixed(1) + ", " +
            l.x.toFixed(1) + " " + l.y.toFixed(1)
          );
        }
        ribbonSegs.push(
          "C " + (botPts[0].x - 24).toFixed(1) + " " + botPts[0].y.toFixed(1) + ", " +
          (leadX + 32).toFixed(1) + " " + botPts[0].y.toFixed(1) + ", " +
          leadX.toFixed(1) + " " + stopCoords[0].y.toFixed(1) + " Z"
        );
      }

      bgSvg.appendChild(makeSvg("path", {
        class: "river-detail-ribbon",
        d: ribbonSegs.join(" ")
      }));

      // Era divider lines and stems to alternating top/bottom stop cards
      var lastEraSeen = -999;
      stopCoords.forEach(function (sc, i) {
        var above = i % 2 === 0;
        var cardEdgeY = above ? sc.y - 44 : sc.y + 44;

        if (sc.work.eraIndex >= 0 && sc.work.eraIndex !== lastEraSeen) {
          lastEraSeen = sc.work.eraIndex;
          var ex = Math.max(10, sc.x - STOP_STEP * 0.44);
          if (i > 0) {
            bgSvg.appendChild(makeSvg("line", {
              class: "river-detail-era-line",
              x1: ex.toFixed(1), y1: 16, x2: ex.toFixed(1), y2: STAGE_H - 16
            }));
          }
          var eraObj = model.eras[sc.work.eraIndex];
          if (eraObj) {
            var eraTag = makeEl("div", "river-detail-era-tag", formatEraShort(eraObj));
            eraTag.style.left = (i === 0 ? Math.max(12, sc.x - 95) : ex + 8) + "px";
            track.appendChild(eraTag);
          }
        }

        // Stem from river center to card
        bgSvg.appendChild(makeSvg("line", {
          class: "river-stop-stem",
          x1: sc.x.toFixed(1),
          y1: sc.y.toFixed(1),
          x2: sc.x.toFixed(1),
          y2: cardEdgeY.toFixed(1)
        }));

        // Stop marker node on river
        var roleInfo = ROLE_INFO[sc.work.role] || ROLE_INFO.develops;
        bgSvg.appendChild(makeSvg("circle", {
          class: "river-stop-node river-stop-node--" + roleInfo.cls,
          cx: sc.x.toFixed(1),
          cy: sc.y.toFixed(1),
          r: 6.5
        }));

        // Interactive stop card
        var stopBtn = buildStopCard(sc.work, "river-stop-card " + (above ? "river-stop-card--top" : "river-stop-card--bottom"));
        stopBtn.style.left = sc.x + "px";
        if (above) {
          stopBtn.style.bottom = (STAGE_H - cardEdgeY) + "px";
        } else {
          stopBtn.style.top = cardEdgeY + "px";
        }
        track.appendChild(stopBtn);
      });

      track.insertBefore(bgSvg, track.firstChild);
      scroller.appendChild(track);
      streamSection.appendChild(scroller);
      detailWrap.appendChild(streamSection);

      function syncScrollButtons() {
        var maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
        scrollBtns.hidden = maxScroll < 8;
        prevBtn.disabled = scroller.scrollLeft <= 2;
        nextBtn.disabled = scroller.scrollLeft >= maxScroll - 2;
      }

      var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      prevBtn.addEventListener("click", function () {
        scroller.scrollBy({ left: -STOP_STEP * 2, behavior: prefersReduced ? "auto" : "smooth" });
      });
      nextBtn.addEventListener("click", function () {
        scroller.scrollBy({ left: STOP_STEP * 2, behavior: prefersReduced ? "auto" : "smooth" });
      });
      scroller.addEventListener("scroll", syncScrollButtons, { passive: true });
      scroller.addEventListener("wheel", function (e) {
        if (e.deltaX || e.ctrlKey || scroller.scrollWidth <= scroller.clientWidth) return;
        e.preventDefault();
        scroller.scrollLeft += e.deltaY;
      }, { passive: false });
      if (detailRafId) cancelAnimationFrame(detailRafId);
      detailRafId = requestAnimationFrame(function () {
        detailRafId = 0;
        syncScrollButtons();
      });

      // ---- Phone vertical timeline ----
      var timeline = makeEl("ol", "river-timeline");
      timeline.setAttribute("aria-label", "Works in chronological order");
      var lastTimelineEra = -999;

      idea.works.forEach(function (w) {
        if (w.eraIndex >= 0 && w.eraIndex !== lastTimelineEra) {
          lastTimelineEra = w.eraIndex;
          var eraObj = model.eras[w.eraIndex];
          if (eraObj) {
            var eraHeading = makeEl("li", "river-timeline-era");
            eraHeading.appendChild(makeEl("span", "river-timeline-era-label", eraObj.label));
            eraHeading.appendChild(makeEl("span", "river-timeline-era-period", eraObj.period));
            timeline.appendChild(eraHeading);
          }
        }

        var li = makeEl("li", "river-timeline-item");
        var roleInfo = ROLE_INFO[w.role] || ROLE_INFO.develops;
        var dot = makeEl("span", "river-timeline-dot river-stop-node--" + roleInfo.cls);
        dot.setAttribute("aria-hidden", "true");
        li.appendChild(dot);
        li.appendChild(buildStopCard(w, "river-timeline-card"));
        timeline.appendChild(li);
      });

      detailWrap.appendChild(timeline);
    }

    function buildStopCard(work, cls) {
      var btn = makeEl("button", cls);
      btn.type = "button";
      btn.addEventListener("click", function () {
        app.openEntry(work.id);
      });

      var top = makeEl("div", "river-stop-top");
      top.appendChild(makeEl("span", "river-stop-year", work.node.year || "Undated"));
      var roleInfo = ROLE_INFO[work.role] || ROLE_INFO.develops;
      top.appendChild(makeEl("span", "river-role-badge river-role--" + roleInfo.cls, roleInfo.label));
      btn.appendChild(top);

      btn.appendChild(makeEl("div", "river-stop-title", work.node.title || work.id));

      var byline = makeEl("div", "river-stop-byline");
      if (work.subject) {
        var sdot = makeEl("span", "river-stop-subj-dot");
        var sc = work.subject.color || "var(--ink-muted)";
        sdot.style.background = isDark ? mixWithWhite(sc, 0.6) : sc;
        byline.appendChild(sdot);
      }
      var authorBits = [work.node.author, work.subject ? work.subject.shortName : ""].filter(Boolean);
      byline.appendChild(makeEl("span", "river-stop-author", authorBits.join(" · ")));
      btn.appendChild(byline);

      if (work.note) {
        btn.appendChild(makeEl("p", "river-stop-note", work.note));
      }

      return btn;
    }

    on(searchInput, "input", function () {
      state.search = searchInput.value;
      renderOverview();
    });
    on(groupSelect, "change", function () {
      state.groupId = groupSelect.value;
      renderOverview();
    });
    on(el, "keydown", function (e) {
      if (e.key === "Escape" && state.selectedIdeaId) {
        e.preventDefault();
        handleBack();
      }
    });

    var themeObs = new MutationObserver(function () {
      var nextDark = document.documentElement.dataset.theme === "dark";
      if (nextDark === isDark) return;
      isDark = nextDark;
      if (state.selectedIdeaId && model.ideasById.has(state.selectedIdeaId)) {
        renderDetail(model.ideasById.get(state.selectedIdeaId));
      } else {
        renderOverview();
      }
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    handleShow = function (ideaId) {
      if (ideaId && model.ideasById.has(ideaId)) {
        openIdea(ideaId, false);
      }
    };

    renderOverview();

    dispose = function () {
      controller.abort();
      themeObs.disconnect();
      if (detailRafId) cancelAnimationFrame(detailRafId);
      handleBack = function () { return false; };
      handleShow = function () {};
      el.classList.remove("river-host");
      el.innerHTML = "";
      dispose = null;
    };
  }

  app.registerView({
    id: "rivers",
    label: "Ideas",
    icon: "≈",
    mount: mount,
    unmount: function () { if (dispose) dispose(); },
    back: function () { return handleBack(); },
    show: function (id) { return handleShow(id); }
  });
})(window.GenealogyApp);

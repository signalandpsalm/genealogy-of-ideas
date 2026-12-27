(function (app) {
  "use strict";

  if (!app || typeof app.registerView !== "function") return;

  // Dynamic color palette assigned to subject groups by index (never hardcoded to subject IDs).
  var GROUP_PALETTE = [
    "#1d4ed8", // cobalt
    "#b45309", // amber
    "#0f766e", // teal
    "#7c3aed", // violet
    "#be123c", // crimson
    "#15803d", // forest
    "#0369a1", // cerulean
    "#9a3412"  // rust
  ];

  // Natural Earth projection constants (Šavrič et al., 2011).
  var NE_A0 = 0.8707;
  var NE_A1 = -0.131979;
  var NE_A2 = -0.013791;
  var NE_A3 = 0.003971;
  var NE_A4 = -0.001529;
  var NE_B0 = 1.007226;
  var NE_B1 = 0.015085;
  var NE_B2 = -0.044475;
  var NE_B3 = 0.028874;
  var NE_B4 = -0.005916;
  var DEG2RAD = Math.PI / 180;
  var MAX_PX = Math.PI * NE_A0;
  var HALF_PI = Math.PI / 2;
  var MAX_PY = HALF_PI * (NE_B0 + HALF_PI * HALF_PI * (NE_B1 + HALF_PI * HALF_PI * (NE_B2 + HALF_PI * HALF_PI * (NE_B3 + HALF_PI * HALF_PI * NE_B4))));
  var MAP_ASPECT = MAX_PX / MAX_PY;

  var dispose = null;
  var handleBack = function () { return false; };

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

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(n, hi));
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  // Project geographic coordinates (lon, lat in degrees) to normalized [0..1, 0..1].
  function project(lonDeg, latDeg) {
    var lam = clamp(lonDeg, -180, 180) * DEG2RAD;
    var phi = clamp(latDeg, -90, 90) * DEG2RAD;
    var p2 = phi * phi;
    var p4 = p2 * p2;
    var p6 = p4 * p2;
    var l = NE_A0 + p2 * (NE_A1 + p2 * (NE_A2 + p2 * (NE_A3 + p2 * NE_A4)));
    var d = phi * (NE_B0 + p2 * (NE_B1 + p2 * (NE_B2 + p2 * (NE_B3 + p2 * NE_B4))));
    var x = lam * l;
    var y = -d;
    return [
      (x + MAX_PX) / (2 * MAX_PX),
      (y + MAX_PY) / (2 * MAX_PY)
    ];
  }

  function parseYear(raw) {
    if (typeof raw === "number" && isFinite(raw)) return raw;
    if (!raw || typeof raw !== "string") return NaN;
    var s = raw.trim();
    if (!s) return NaN;
    var lower = s.toLowerCase();
    var isBC = /\bb\.?\s*c\.?(?:e\.?)?\b/.test(lower);
    var cent = lower.match(/(\d+)(?:st|nd|rd|th)\s*(?:c\.|cent)/);
    if (cent) {
      var cNum = parseInt(cent[1], 10);
      return isBC ? -(cNum * 100 - 50) : (cNum - 1) * 100 + 50;
    }
    var mill = lower.match(/(\d+)(?:st|nd|rd|th)\s*mill/);
    if (mill) {
      var mNum = parseInt(mill[1], 10);
      return isBC ? -(mNum * 1000 - 500) : (mNum - 1) * 1000 + 500;
    }
    var numMatch = lower.match(/(-?\d{1,4})/);
    if (numMatch) {
      var yr = parseInt(numMatch[1], 10);
      if (isBC && yr > 0) {
        var idx = lower.indexOf(numMatch[1]);
        var after = lower.slice(idx + numMatch[1].length);
        var adPos = after.search(/\b(?:a\.?\s*d\.?|c\.?\s*e\.?)\b/);
        var bcPos = after.search(/\bb\.?\s*c\.?(?:e\.?)?\b/);
        if (bcPos !== -1 && (adPos === -1 || bcPos < adPos)) return -yr;
        if (lower.slice(0, idx).search(/\bb\.?\s*c\.?(?:e\.?)?\b/) !== -1) return -yr;
      }
      return yr;
    }
    if (lower.indexOf("present") !== -1) return 2026;
    return NaN;
  }

  function preprojectOutline(outlineData) {
    var rings = outlineData && Array.isArray(outlineData.rings) ? outlineData.rings : [];
    return rings.map(function (flat) {
      var out = new Float32Array(flat.length);
      for (var i = 0; i < flat.length; i += 2) {
        var pt = project(flat[i], flat[i + 1]);
        out[i] = pt[0];
        out[i + 1] = pt[1];
      }
      return out;
    });
  }

  function buildGlobeOutline() {
    var pts = [];
    var lat;
    for (lat = -90; lat <= 90; lat += 5) pts.push(project(-180, lat));
    for (lat = 90; lat >= -90; lat -= 5) pts.push(project(180, lat));
    return pts;
  }

  function buildGraticule() {
    var lines = [];
    var lats = [-60, -30, 0, 30, 60];
    var lons = [-120, -60, 0, 60, 120];
    lats.forEach(function (lat) {
      var line = [];
      for (var lon = -180; lon <= 180; lon += 10) line.push(project(lon, lat));
      lines.push(line);
    });
    lons.forEach(function (lon) {
      var line = [];
      for (var lat = -85; lat <= 85; lat += 5) line.push(project(lon, lat));
      lines.push(line);
    });
    return lines;
  }

  function prepareGraph(data) {
    var eras = (data && Array.isArray(data.eras) ? data.eras : []).slice();
    var eraIndexById = new Map();
    eras.forEach(function (e, i) { eraIndexById.set(e.id, i); });

    var subjectsById = new Map();
    (data && Array.isArray(data.subjects) ? data.subjects : []).forEach(function (s) {
      subjectsById.set(s.id, s);
    });

    var groups = [];
    var groupsById = new Map();
    var subjectToGroup = new Map();

    (data && Array.isArray(data.groups) ? data.groups : []).forEach(function (g, idx) {
      var entry = {
        id: g.id,
        label: g.label || g.id,
        index: idx,
        baseColor: GROUP_PALETTE[idx % GROUP_PALETTE.length]
      };
      groups.push(entry);
      groupsById.set(g.id, entry);
      (g.items || []).forEach(function (sid) {
        if (!subjectToGroup.has(sid)) subjectToGroup.set(sid, entry);
      });
    });

    var fallbackGroup = {
      id: "other",
      label: "Other",
      index: groups.length,
      baseColor: GROUP_PALETTE[groups.length % GROUP_PALETTE.length]
    };

    var nodesById = new Map();
    var nodes = (data && Array.isArray(data.nodes) ? data.nodes : []).map(function (book, idx) {
      var grp = subjectToGroup.get(book.subjectId);
      if (!grp) {
        if (!groupsById.has("other")) {
          groups.push(fallbackGroup);
          groupsById.set("other", fallbackGroup);
        }
        grp = fallbackGroup;
      }
      var place = Array.isArray(book.place) &&
        book.place.length >= 2 &&
        typeof book.place[0] === "number" &&
        typeof book.place[1] === "number" &&
        isFinite(book.place[0]) &&
        isFinite(book.place[1])
        ? book.place
        : null;
      var placeName = place
        ? (place[2] ? String(place[2]).trim() : place[0].toFixed(2) + ", " + place[1].toFixed(2))
        : null;
      var entry = {
        book: book,
        id: book.id,
        subject: subjectsById.get(book.subjectId) || null,
        group: grp,
        eraIndex: eraIndexById.has(book.eraId) ? eraIndexById.get(book.eraId) : -1,
        yearNum: parseYear(book.year),
        order: idx,
        place: place,
        placeName: placeName,
        searchText: [book.title || "", book.author || "", placeName || ""].join(" ").toLowerCase()
      };
      nodesById.set(book.id, entry);
      return entry;
    });

    var links = (data && Array.isArray(data.links) ? data.links : []).filter(function (l) {
      return l && nodesById.has(l.from) && nodesById.has(l.to) && l.from !== l.to;
    });

    return {
      eras: eras,
      groups: groups,
      groupsById: groupsById,
      nodes: nodes,
      nodesById: nodesById,
      links: links
    };
  }

  function computeEraSnapshot(prepared, eraIndex, mode) {
    var lastEra = prepared.eras.length - 1;
    var activeNodes = [];
    var activeById = new Map();
    var unplacedCount = 0;
    var placedCount = 0;
    var cityMap = new Map();

    prepared.nodes.forEach(function (n) {
      var include = false;
      if (prepared.eras.length === 0) {
        include = true;
      } else if (mode === "only") {
        include = n.eraIndex === eraIndex;
      } else {
        // cumulative: include works up to eraIndex; undated works join at the final era
        include = n.eraIndex === -1 ? eraIndex >= lastEra : n.eraIndex <= eraIndex;
      }
      if (!include) return;

      activeNodes.push(n);
      activeById.set(n.id, n);

      if (!n.place || !n.placeName) {
        unplacedCount += 1;
        return;
      }

      placedCount += 1;
      var key = n.placeName;
      var city = cityMap.get(key);
      if (!city) {
        var proj = project(n.place[1], n.place[0]);
        city = {
          id: key,
          name: key,
          lat: n.place[0],
          lon: n.place[1],
          nx: proj[0],
          ny: proj[1],
          works: [],
          groupCounts: new Map(),
          dominantGroup: n.group,
          span: "",
          searchText: key.toLowerCase()
        };
        cityMap.set(key, city);
      }
      city.works.push(n);
      city.groupCounts.set(n.group.id, (city.groupCounts.get(n.group.id) || 0) + 1);
    });

    var cities = [];
    cityMap.forEach(function (city) {
      // Sort works chronologically by year
      city.works.sort(function (a, b) {
        var ay = !isNaN(a.yearNum);
        var by = !isNaN(b.yearNum);
        if (ay && by && a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
        if (a.eraIndex !== b.eraIndex) {
          if (a.eraIndex === -1) return 1;
          if (b.eraIndex === -1) return -1;
          return a.eraIndex - b.eraIndex;
        }
        return (a.book.title || "").localeCompare(b.book.title || "");
      });

      // Dominant subject group
      var bestGroup = city.works[0].group;
      var bestCount = -1;
      prepared.groups.forEach(function (g) {
        var c = city.groupCounts.get(g.id) || 0;
        if (c > bestCount) {
          bestCount = c;
          bestGroup = g;
        }
      });
      city.dominantGroup = bestGroup;

      var yFirst = city.works[0].book.year || "";
      var yLast = city.works[city.works.length - 1].book.year || "";
      city.span = !yFirst ? "" : (yFirst === yLast ? yFirst : yFirst + " – " + yLast);

      var searchBits = [city.name];
      city.works.forEach(function (w) {
        searchBits.push(w.book.title || "", w.book.author || "");
      });
      city.searchText = searchBits.join(" ").toLowerCase();

      cities.push(city);
    });

    // Sort descending by count, then alphabetically
    cities.sort(function (a, b) {
      if (b.works.length !== a.works.length) return b.works.length - a.works.length;
      return a.name.localeCompare(b.name);
    });

    return {
      cities: cities,
      cityById: cityMap,
      activeById: activeById,
      placedCount: placedCount,
      unplacedCount: unplacedCount,
      totalActive: activeNodes.length
    };
  }

  function computeSelectedArcs(prepared, snapshot, selectedCity) {
    if (!selectedCity) return { incoming: [], outgoing: [], connectedIds: new Set() };
    var inMap = new Map();
    var outMap = new Map();
    var connectedIds = new Set();

    prepared.links.forEach(function (link) {
      var a = snapshot.activeById.get(link.from);
      var b = snapshot.activeById.get(link.to);
      if (!a || !b || !a.placeName || !b.placeName) return;
      if (a.placeName === b.placeName) return;

      // b replies to a:
      // If b is in selectedCity, this is an incoming source from a.placeName -> selectedCity
      if (b.placeName === selectedCity.id) {
        var fromCity = snapshot.cityById.get(a.placeName);
        if (fromCity) {
          connectedIds.add(fromCity.id);
          inMap.set(fromCity.id, (inMap.get(fromCity.id) || 0) + 1);
        }
      } else if (a.placeName === selectedCity.id) {
        var toCity = snapshot.cityById.get(b.placeName);
        if (toCity) {
          connectedIds.add(toCity.id);
          outMap.set(toCity.id, (outMap.get(toCity.id) || 0) + 1);
        }
      }
    });

    var incoming = [];
    inMap.forEach(function (count, cid) {
      var c = snapshot.cityById.get(cid);
      if (c) incoming.push({ from: c, to: selectedCity, count: count, bidirectional: outMap.has(cid) });
    });

    var outgoing = [];
    outMap.forEach(function (count, cid) {
      var c = snapshot.cityById.get(cid);
      if (c) outgoing.push({ from: selectedCity, to: c, count: count, bidirectional: inMap.has(cid) });
    });

    return { incoming: incoming, outgoing: outgoing, connectedIds: connectedIds };
  }

  function mount(el) {
    if (dispose) dispose();
    el.classList.add("world-host");
    el.innerHTML = "";

    var controller = new AbortController();
    function on(target, type, fn, opts) {
      opts = opts || {};
      opts.signal = controller.signal;
      target.addEventListener(type, fn, opts);
    }

    var data = app.getGraphData();
    var prepared = prepareGraph(data);
    var outlineData = window.GenealogyWorldOutline || null;
    var landRings = preprojectOutline(outlineData);
    var globePoly = buildGlobeOutline();
    var graticule = buildGraticule();

    var eraIndex = Math.max(0, prepared.eras.length - 1);
    var eraMode = "cumulative"; // "cumulative" | "only"
    var selectedCityId = null;
    var hoveredCityId = null;
    var searchQuery = "";
    var sheetExpanded = false;
    var playTimer = null;

    var snapshot = computeEraSnapshot(prepared, eraIndex, eraMode);
    var selectedArcs = { incoming: [], outgoing: [], connectedIds: new Set() };

    var palette = {};
    var dark = false;
    var groupColorMap = new Map();

    // Viewport state (normalized [0..1] map coordinates)
    var w = 1, h = 1, pixelRatio = 1;
    var mapW = 1, mapH = 1, offX = 0, offY = 0;
    var scale = 1, dx = 0, dy = 0;
    var frame = 0;
    var drag = null;
    var fingers = new Map();
    var pinch = null;

    // ---- Build UI Shell ----
    var root = makeEl("div", "world-root");

    // Header
    var header = makeEl("header", "world-header");
    var titleGroup = makeEl("div", "world-title-group");
    titleGroup.appendChild(makeEl("h2", "world-title", "World"));
    var summaryEl = makeEl("span", "world-summary");
    titleGroup.appendChild(summaryEl);
    header.appendChild(titleGroup);

    var unplacedBadge = makeEl("span", "world-unplaced");
    header.appendChild(unplacedBadge);
    root.appendChild(header);

    // Main split: Map canvas + accessible side panel / phone bottom sheet
    var main = makeEl("div", "world-main");

    var stageWrap = makeEl("div", "world-stage-wrap");

    var stage = makeEl("div", "world-stage");
    var canvas = makeEl("canvas", "world-canvas");
    canvas.tabIndex = 0;
    canvas.setAttribute(
      "aria-label",
      "World map of works. Drag or use arrow keys to pan, scroll or press plus and minus to zoom, Home to fit, or browse the city list beside the map."
    );
    var ctx = canvas.getContext("2d");
    stage.appendChild(canvas);

    // Floating zoom bar on canvas corner
    var zoomBar = makeEl("div", "world-zoom");
    var zoomOutBtn = makeEl("button", "world-zoom-btn", "−");
    zoomOutBtn.type = "button";
    zoomOutBtn.setAttribute("aria-label", "Zoom out");
    zoomOutBtn.title = "Zoom out (−)";
    var zoomOutVal = makeEl("output", "world-zoom-val", "100%");
    zoomOutVal.setAttribute("aria-label", "Zoom level");
    var zoomInBtn = makeEl("button", "world-zoom-btn", "+");
    zoomInBtn.type = "button";
    zoomInBtn.setAttribute("aria-label", "Zoom in");
    zoomInBtn.title = "Zoom in (+)";
    var fitBtn = makeEl("button", "world-zoom-btn world-zoom-fit", "Fit");
    fitBtn.type = "button";
    fitBtn.setAttribute("aria-label", "Fit world to view");
    fitBtn.title = "Fit to view (Home)";
    zoomBar.appendChild(zoomOutBtn);
    zoomBar.appendChild(zoomOutVal);
    zoomBar.appendChild(zoomInBtn);
    zoomBar.appendChild(fitBtn);
    stage.appendChild(zoomBar);

    // Subtle canvas hover pill
    var hoverPill = makeEl("div", "world-hover-pill");
    hoverPill.hidden = true;
    hoverPill.setAttribute("aria-hidden", "true");
    stage.appendChild(hoverPill);

    stageWrap.appendChild(stage);

    // Desktop Era bar & footer below map
    var footer = makeEl("div", "world-footer");

    var eraControls = makeEl("div", "world-era-bar");
    var playBtn = makeEl("button", "world-play-btn");
    playBtn.type = "button";
    playBtn.setAttribute("aria-pressed", "false");
    playBtn.textContent = "▶ Play";

    var sliderWrap = makeEl("div", "world-slider-wrap");
    var eraReadout = makeEl("div", "world-era-readout");
    var eraSlider = makeEl("input", "world-era-slider");
    eraSlider.type = "range";
    eraSlider.min = "0";
    eraSlider.max = String(Math.max(0, prepared.eras.length - 1));
    eraSlider.step = "1";
    eraSlider.value = String(eraIndex);
    eraSlider.setAttribute("aria-label", "Select historical era");
    sliderWrap.appendChild(eraReadout);
    sliderWrap.appendChild(eraSlider);

    var modeGroup = makeEl("div", "world-mode-group");
    modeGroup.setAttribute("role", "group");
    modeGroup.setAttribute("aria-label", "Era filter mode");
    var modeCumBtn = makeEl("button", "world-mode-btn is-active", "Cumulative");
    modeCumBtn.type = "button";
    modeCumBtn.setAttribute("aria-pressed", "true");
    var modeOnlyBtn = makeEl("button", "world-mode-btn", "Only this era");
    modeOnlyBtn.type = "button";
    modeOnlyBtn.setAttribute("aria-pressed", "false");
    modeGroup.appendChild(modeCumBtn);
    modeGroup.appendChild(modeOnlyBtn);

    eraControls.appendChild(playBtn);
    eraControls.appendChild(sliderWrap);
    eraControls.appendChild(modeGroup);
    footer.appendChild(eraControls);

    var metaRow = makeEl("div", "world-meta-row");
    var legendEl = makeEl("div", "world-legend");
    legendEl.setAttribute("aria-label", "Dominant subject group colors");
    var arcKeyEl = makeEl("div", "world-arc-key");
    arcKeyEl.appendChild(makeEl("span", "world-arc-in", "Replies to"));
    arcKeyEl.appendChild(makeEl("span", "world-arc-out", "Replied to by"));
    var creditEl = makeEl(
      "span",
      "world-credit",
      "Map: " + ((outlineData && outlineData.credit) || "Natural Earth 1:110m Land (public domain)")
    );
    metaRow.appendChild(legendEl);
    metaRow.appendChild(arcKeyEl);
    metaRow.appendChild(creditEl);
    footer.appendChild(metaRow);

    stageWrap.appendChild(footer);
    main.appendChild(stageWrap);

    // ---- Accessible Side Panel (Desktop) / Bottom Sheet (Phones) ----
    var panel = makeEl("aside", "world-panel");
    panel.setAttribute("aria-label", "Cities and works");

    // Phone bottom-sheet grabber / toggle header
    var sheetToggle = makeEl("button", "world-sheet-handle");
    sheetToggle.type = "button";
    sheetToggle.setAttribute("aria-expanded", "false");
    var grabber = makeEl("span", "world-sheet-pill");
    grabber.setAttribute("aria-hidden", "true");
    var sheetTitle = makeEl("span", "world-sheet-title", "Cities & Era Controls");
    var sheetChevron = makeEl("span", "world-sheet-chevron", "▴");
    sheetChevron.setAttribute("aria-hidden", "true");
    sheetToggle.appendChild(grabber);
    sheetToggle.appendChild(sheetTitle);
    sheetToggle.appendChild(sheetChevron);
    panel.appendChild(sheetToggle);

    // Phone era controls slot (populated/synced inside the bottom sheet for phones)
    var sheetEraSlot = makeEl("div", "world-sheet-era");
    var mPlayBtn = makeEl("button", "world-play-btn world-play-btn--sm", "▶ Play");
    mPlayBtn.type = "button";
    mPlayBtn.setAttribute("aria-pressed", "false");
    var mEraReadout = makeEl("div", "world-era-readout");
    var mEraSlider = makeEl("input", "world-era-slider");
    mEraSlider.type = "range";
    mEraSlider.min = "0";
    mEraSlider.max = String(Math.max(0, prepared.eras.length - 1));
    mEraSlider.step = "1";
    mEraSlider.value = String(eraIndex);
    mEraSlider.setAttribute("aria-label", "Select historical era");

    var mModeRow = makeEl("div", "world-sheet-era-top");
    var mModeGroup = makeEl("div", "world-mode-group");
    mModeGroup.setAttribute("role", "group");
    mModeGroup.setAttribute("aria-label", "Era filter mode");
    var mModeCum = makeEl("button", "world-mode-btn is-active", "Cumulative");
    mModeCum.type = "button";
    mModeCum.setAttribute("aria-pressed", "true");
    var mModeOnly = makeEl("button", "world-mode-btn", "Only this era");
    mModeOnly.type = "button";
    mModeOnly.setAttribute("aria-pressed", "false");
    mModeGroup.appendChild(mModeCum);
    mModeGroup.appendChild(mModeOnly);

    mModeRow.appendChild(mPlayBtn);
    mModeRow.appendChild(mModeGroup);
    sheetEraSlot.appendChild(mModeRow);
    sheetEraSlot.appendChild(mEraReadout);
    sheetEraSlot.appendChild(mEraSlider);
    panel.appendChild(sheetEraSlot);

    var panelBody = makeEl("div", "world-panel-body");

    // City List View
    var listPane = makeEl("div", "world-list-pane");
    var searchWrap = makeEl("div", "world-search");
    var searchInput = makeEl("input", "world-search-input");
    searchInput.type = "search";
    searchInput.placeholder = "Search cities, works, or authors…";
    searchInput.setAttribute("aria-label", "Search cities, works, or authors");
    searchInput.autocomplete = "off";
    searchWrap.appendChild(searchInput);
    listPane.appendChild(searchWrap);

    var listCountEl = makeEl("div", "world-list-count");
    listPane.appendChild(listCountEl);

    var cityListEl = makeEl("ul", "world-city-list");
    cityListEl.setAttribute("aria-label", "Places with works");
    listPane.appendChild(cityListEl);

    // Selected City Detail View
    var detailPane = makeEl("div", "world-detail-pane");
    detailPane.hidden = true;

    panelBody.appendChild(listPane);
    panelBody.appendChild(detailPane);
    panel.appendChild(panelBody);

    main.appendChild(panel);
    root.appendChild(main);

    var liveStatus = makeEl("div", "sr-only world-status");
    liveStatus.setAttribute("role", "status");
    liveStatus.setAttribute("aria-live", "polite");
    root.appendChild(liveStatus);

    el.appendChild(root);

    // ---- Theme & Colors ----
    function readTheme() {
      var css = getComputedStyle(document.documentElement);
      dark = document.documentElement.dataset.theme === "dark";
      palette = {};
      ["bg", "surface", "surface-muted", "ink", "ink-muted", "ink-subtle", "border", "border-strong", "ancestor", "descendant", "font-sans", "font-serif"].forEach(function (k) {
        palette[k] = css.getPropertyValue("--" + k).trim();
      });
      groupColorMap.clear();
      prepared.groups.forEach(function (g) {
        var c = dark ? mixWithWhite(g.baseColor, 0.62) : g.baseColor;
        groupColorMap.set(g.id, c);
      });
      renderLegend();
      renderPanel();
      requestDraw();
    }

    function colorForGroup(groupId) {
      return groupColorMap.get(groupId) || palette.ink || "#444";
    }

    function renderLegend() {
      legendEl.innerHTML = "";
      prepared.groups.forEach(function (g) {
        if (g.id === "other") return;
        var item = makeEl("span", "world-legend-item");
        var dot = makeEl("span", "world-legend-dot");
        dot.style.background = colorForGroup(g.id);
        item.appendChild(dot);
        item.appendChild(document.createTextNode(g.label));
        legendEl.appendChild(item);
      });
    }

    // ---- Coordinate Helpers ----
    function X(nx) {
      return offX + (nx * scale + dx) * mapW;
    }

    function Y(ny) {
      return offY + (ny * scale + dy) * mapH;
    }

    function pan(nx, ny) {
      dx = clamp(nx, 1 - scale, 0);
      dy = clamp(ny, 1 - scale, 0);
      requestDraw();
    }

    function zoom(factor, cx, cy) {
      var next = clamp(scale * factor, 1, 24);
      if (next === scale) return;
      var ratio = next / scale;
      scale = next;
      pan(
        dx * ratio + (1 - ratio) * (cx - offX) / mapW,
        dy * ratio + (1 - ratio) * (cy - offY) / mapH
      );
    }

    function fit() {
      scale = 1;
      pan(0, 0);
    }

    function centerOnCity(city) {
      if (!city) return;
      if (scale < 2.2) scale = 2.6;
      pan(0.5 - city.nx * scale, 0.5 - city.ny * scale);
    }

    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resize() {
      pixelRatio = window.devicePixelRatio || 1;
      w = Math.max(1, canvas.clientWidth);
      h = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(w * pixelRatio);
      canvas.height = Math.round(h * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      var pad = w < 500 ? 10 : 18;
      var availW = Math.max(1, w - pad * 2);
      var availH = Math.max(1, h - pad * 2);
      if (availW / availH > MAP_ASPECT) {
        mapH = availH;
        mapW = mapH * MAP_ASPECT;
      } else {
        mapW = availW;
        mapH = mapW / MAP_ASPECT;
      }
      offX = (w - mapW) / 2;
      offY = (h - mapH) / 2;
      requestDraw();
    }

    function watchDensity() {
      if (!window.matchMedia) return;
      var media = window.matchMedia("(resolution: " + window.devicePixelRatio + "dppx)");
      on(media, "change", function () {
        resize();
        watchDensity();
      }, { once: true });
    }

    // ---- Canvas Rendering ----
    function cityRadius(count) {
      return clamp((3.1 + 2.35 * Math.sqrt(count)) * Math.pow(scale, 0.28), 3.4, 28);
    }

    function drawArc(fromCity, toCity, color, count, bidirectional, directionSign) {
      var x1 = fromCity.sx, y1 = fromCity.sy;
      var x2 = toCity.sx, y2 = toCity.sy;
      var mx = (x1 + x2) / 2;
      var my = (y1 + y2) / 2;
      var vx = x2 - x1;
      var vy = y2 - y1;
      var dist = Math.hypot(vx, vy);
      if (dist < 2) return;
      // Normal vector curved nicely above chord (and offset if bidirectional)
      var nx = -vy / dist;
      var ny = vx / dist;
      if (ny > 0 && !bidirectional) {
        nx = -nx;
        ny = -ny;
      }
      var bend = clamp(dist * 0.22, 14, 95) * (bidirectional ? directionSign : 1);
      var cx = mx + nx * bend;
      var cy = my + ny * bend;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = clamp(1.0 + Math.sqrt(count) * 0.35, 1.1, 2.4);
      ctx.globalAlpha = dark ? 0.78 : 0.72;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function draw() {
      if (pixelRatio !== (window.devicePixelRatio || 1)) resize();
      frame = 0;
      ctx.clearRect(0, 0, w, h);

      // 1. Globe silhouette (ocean)
      ctx.save();
      ctx.beginPath();
      for (var g = 0; g < globePoly.length; g++) {
        var gx = X(globePoly[g][0]);
        var gy = Y(globePoly[g][1]);
        if (g === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.closePath();
      ctx.fillStyle = dark ? "#181d22" : "#edf1f4";
      ctx.fill();
      ctx.strokeStyle = palette["border-strong"] || "#ccc";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.clip();

      // 2. Subtle graticule
      ctx.beginPath();
      for (var l = 0; l < graticule.length; l++) {
        var line = graticule[l];
        for (var p = 0; p < line.length; p++) {
          var lx = X(line[p][0]);
          var ly = Y(line[p][1]);
          if (p === 0) ctx.moveTo(lx, ly);
          else ctx.lineTo(lx, ly);
        }
      }
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.06)" : "rgba(28,25,23,0.07)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // 3. Natural Earth land polygons
      if (landRings.length > 0) {
        ctx.beginPath();
        for (var r = 0; r < landRings.length; r++) {
          var ring = landRings[r];
          for (var k = 0; k < ring.length; k += 2) {
            var rx = X(ring[k]);
            var ry = Y(ring[k + 1]);
            if (k === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.closePath();
        }
        ctx.fillStyle = dark ? "#282520" : "#e3dfd4";
        ctx.fill();
        ctx.strokeStyle = dark ? "#3e3932" : "#cbc4b5";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Compute screen positions for active cities
      var cities = snapshot.cities;
      for (var c = 0; c < cities.length; c++) {
        var city = cities[c];
        city.sx = X(city.nx);
        city.sy = Y(city.ny);
        city.r = cityRadius(city.works.length);
        city.visible = city.sx >= -32 && city.sx <= w + 32 && city.sy >= -32 && city.sy <= h + 32;
      }

      var selectedCity = selectedCityId ? snapshot.cityById.get(selectedCityId) : null;

      // 4. Thin arcs ONLY for the selected city
      if (selectedCity) {
        selectedArcs.incoming.forEach(function (arc) {
          drawArc(arc.from, arc.to, palette.ancestor || "#d97706", arc.count, arc.bidirectional, 1);
        });
        selectedArcs.outgoing.forEach(function (arc) {
          drawArc(arc.from, arc.to, palette.descendant || "#0d9488", arc.count, arc.bidirectional, -1);
        });
      }

      // 5. City circles (largest first, smaller on top so small nearby towns stay clickable)
      for (var i = 0; i < cities.length; i++) {
        var ct = cities[i];
        if (!ct.visible) continue;
        var isSelected = selectedCity && ct.id === selectedCity.id;
        var isConnected = selectedCity && selectedArcs.connectedIds.has(ct.id);
        var isHovered = ct.id === hoveredCityId;

        var alpha = selectedCity ? (isSelected ? 1 : isConnected ? 0.94 : 0.34) : 0.88;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(ct.sx, ct.sy, ct.r + (isSelected || isHovered ? 1.5 : 0), 0, Math.PI * 2);
        ctx.fillStyle = colorForGroup(ct.dominantGroup.id);
        ctx.fill();
        ctx.strokeStyle = isSelected ? (palette.ink || "#000") : (palette.surface || "#fff");
        ctx.lineWidth = isSelected ? 2.2 : 1.4;
        ctx.stroke();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(ct.sx, ct.sy, ct.r + 5.5, 0, Math.PI * 2);
          ctx.strokeStyle = palette.ink || "#000";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // 6. City labels (non-overlapping; prioritize selected, hovered, connected, and major hubs)
      var placedLabels = [];
      ctx.font = "600 11.5px " + (palette["font-sans"] || "sans-serif");
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.lineJoin = "round";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = palette.bg || "#fff";
      ctx.fillStyle = palette.ink || "#111";

      function tryLabel(ct, force) {
        if (!ct || !ct.visible) return;
        var shortName = ct.name.split(",")[0];
        var lw = ctx.measureText(shortName).width;
        var lx = ct.sx + ct.r + 5;
        var ly = ct.sy;
        if (lx + lw > w - 6) lx = ct.sx - ct.r - 5 - lw;
        if (lx < 4 || ly < 10 || ly > h - 10) return;

        if (!force) {
          for (var j = 0; j < placedLabels.length; j++) {
            var b = placedLabels[j];
            if (Math.abs(ly - b.y) < 15 && lx + lw + 6 > b.x && lx < b.x + b.w + 6) return;
          }
        }
        ctx.strokeText(shortName, lx, ly);
        ctx.fillText(shortName, lx, ly);
        placedLabels.push({ x: lx, y: ly, w: lw });
      }

      if (selectedCity) {
        tryLabel(selectedCity, true);
        selectedArcs.connectedIds.forEach(function (cid) {
          tryLabel(snapshot.cityById.get(cid), false);
        });
      }
      if (hoveredCityId && (!selectedCity || hoveredCityId !== selectedCity.id)) {
        tryLabel(snapshot.cityById.get(hoveredCityId), true);
      }
      var maxAutoLabels = Math.min(cities.length, Math.round(14 * Math.sqrt(scale)));
      for (var m = 0; m < maxAutoLabels; m++) {
        if (selectedCity && cities[m].id === selectedCity.id) continue;
        tryLabel(cities[m], false);
      }

      ctx.restore();

      var pct = Math.round(scale * 100) + "%";
      if (zoomOutVal.value !== pct) zoomOutVal.value = pct;
      zoomOutBtn.disabled = scale <= 1.001;
      zoomInBtn.disabled = scale >= 23.999;
    }

    // ---- Hit Testing ----
    function hitCity(x, y, reach) {
      var cities = snapshot.cities;
      var best = null;
      var bestDist = Infinity;
      // Iterate from smallest on top to largest
      for (var i = cities.length - 1; i >= 0; i--) {
        var ct = cities[i];
        if (!ct.visible) continue;
        var d = Math.hypot(ct.sx - x, ct.sy - y);
        var limit = Math.max(ct.r + 3, reach);
        if (d <= limit && d < bestDist) {
          best = ct;
          bestDist = d;
        }
      }
      return best;
    }

    // ---- Era & Selection Updates ----
    function syncHeaderAndReadout() {
      var era = prepared.eras[eraIndex];
      var eraText = era
        ? (eraMode === "cumulative"
            ? "Through " + era.period + " · " + era.label
            : era.period + " · " + era.label)
        : "All eras";
      eraReadout.textContent = eraText;
      mEraReadout.textContent = eraText;

      summaryEl.textContent =
        snapshot.cities.length.toLocaleString() +
        (snapshot.cities.length === 1 ? " city" : " cities") +
        " · " +
        snapshot.placedCount.toLocaleString() +
        (snapshot.placedCount === 1 ? " placed work" : " placed works");

      unplacedBadge.textContent =
        snapshot.unplacedCount.toLocaleString() +
        (snapshot.unplacedCount === 1 ? " work has no known place" : " works have no known place");

      eraSlider.value = String(eraIndex);
      mEraSlider.value = String(eraIndex);

      var isCum = eraMode === "cumulative";
      modeCumBtn.classList.toggle("is-active", isCum);
      modeOnlyBtn.classList.toggle("is-active", !isCum);
      modeCumBtn.setAttribute("aria-pressed", String(isCum));
      modeOnlyBtn.setAttribute("aria-pressed", String(!isCum));
      mModeCum.classList.toggle("is-active", isCum);
      mModeOnly.classList.toggle("is-active", !isCum);
      mModeCum.setAttribute("aria-pressed", String(isCum));
      mModeOnly.setAttribute("aria-pressed", String(!isCum));
    }

    function syncSheetUi() {
      panel.classList.toggle("is-expanded", sheetExpanded);
      sheetToggle.setAttribute("aria-expanded", String(sheetExpanded));
      sheetChevron.textContent = sheetExpanded ? "▾" : "▴";
      var sel = selectedCityId ? snapshot.cityById.get(selectedCityId) : null;
      if (sel) {
        sheetTitle.textContent = sel.name + " (" + sel.works.length + ")";
      } else {
        sheetTitle.textContent =
          snapshot.cities.length + " cities · " + snapshot.unplacedCount + " unplaced";
      }
    }

    function updateSnapshot() {
      snapshot = computeEraSnapshot(prepared, eraIndex, eraMode);
      var sel = selectedCityId ? snapshot.cityById.get(selectedCityId) : null;
      if (selectedCityId && !sel) {
        selectedCityId = null;
      }
      selectedArcs = computeSelectedArcs(prepared, snapshot, sel);
      syncHeaderAndReadout();
      syncSheetUi();
      renderPanel();
      requestDraw();
    }

    function selectCity(cityId, shouldCenter, expandPhoneSheet) {
      var city = cityId ? snapshot.cityById.get(cityId) : null;
      selectedCityId = city ? city.id : null;
      selectedArcs = computeSelectedArcs(prepared, snapshot, city);
      if (city && shouldCenter) centerOnCity(city);
      if (city && expandPhoneSheet) sheetExpanded = true;
      if (!city && expandPhoneSheet === false) sheetExpanded = false;
      syncSheetUi();
      renderPanel();
      requestDraw();
      liveStatus.textContent = city
        ? city.name + ", " + city.works.length + (city.works.length === 1 ? " work" : " works") + " selected."
        : "City selection cleared.";
    }

    function renderPanel() {
      var selectedCity = selectedCityId ? snapshot.cityById.get(selectedCityId) : null;
      listPane.hidden = Boolean(selectedCity);
      detailPane.hidden = !selectedCity;

      if (selectedCity) {
        renderCityDetail(selectedCity);
      } else {
        renderCityList();
      }
    }

    function renderCityList() {
      cityListEl.innerHTML = "";
      var q = searchQuery.trim().toLowerCase();
      var matches = q
        ? snapshot.cities.filter(function (c) { return c.searchText.indexOf(q) !== -1; })
        : snapshot.cities;

      listCountEl.textContent =
        matches.length.toLocaleString() +
        (matches.length === 1 ? " city" : " cities") +
        (q ? " matching" : "") +
        " · " +
        snapshot.unplacedCount.toLocaleString() +
        " no known place";

      if (matches.length === 0) {
        var liEmpty = makeEl("li", "world-list-empty");
        liEmpty.textContent = snapshot.cities.length === 0
          ? "No placed works in this era."
          : "No cities match your search.";
        cityListEl.appendChild(liEmpty);
        return;
      }

      var frag = document.createDocumentFragment();
      matches.forEach(function (city) {
        var li = makeEl("li", "world-city-row");
        var btn = makeEl("button", "world-city-btn");
        btn.type = "button";
        btn.addEventListener("click", function () {
          selectCity(city.id, true, true);
        });

        var dot = makeEl("span", "world-city-dot");
        dot.style.background = colorForGroup(city.dominantGroup.id);
        btn.appendChild(dot);

        var info = makeEl("span", "world-city-info");
        info.appendChild(makeEl("span", "world-city-name", city.name));
        var sub = [city.dominantGroup.label, city.span].filter(Boolean).join(" · ");
        info.appendChild(makeEl("span", "world-city-sub", sub));
        btn.appendChild(info);

        btn.appendChild(makeEl("span", "world-city-count", String(city.works.length)));
        li.appendChild(btn);
        frag.appendChild(li);
      });
      cityListEl.appendChild(frag);
    }

    function renderCityDetail(city) {
      detailPane.innerHTML = "";

      var backBtn = makeEl("button", "world-back-btn", "← All cities");
      backBtn.type = "button";
      backBtn.addEventListener("click", function () {
        selectCity(null, false);
        searchInput.focus();
      });
      detailPane.appendChild(backBtn);

      var head = makeEl("div", "world-detail-head");
      var grpLine = makeEl("div", "world-detail-group");
      var gDot = makeEl("span", "world-city-dot");
      gDot.style.background = colorForGroup(city.dominantGroup.id);
      grpLine.appendChild(gDot);
      grpLine.appendChild(document.createTextNode(city.dominantGroup.label));
      head.appendChild(grpLine);

      head.appendChild(makeEl("h3", "world-detail-name", city.name));

      var statsText = [
        city.works.length + (city.works.length === 1 ? " work" : " works"),
        city.span
      ].filter(Boolean).join(" · ");
      head.appendChild(makeEl("div", "world-detail-meta", statsText));

      var inCount = selectedArcs.incoming.length;
      var outCount = selectedArcs.outgoing.length;
      if (inCount > 0 || outCount > 0) {
        var conn = makeEl("div", "world-detail-arcs");
        conn.textContent =
          "Replies to " + inCount + (inCount === 1 ? " place" : " places") +
          " · Replied to by " + outCount + (outCount === 1 ? " place" : " places");
        head.appendChild(conn);
      }
      detailPane.appendChild(head);

      var worksList = makeEl("ol", "world-works-list");
      worksList.setAttribute("aria-label", "Works from " + city.name + " in chronological order");

      city.works.forEach(function (wItem) {
        var li = makeEl("li", "world-work-item");
        var btn = makeEl("button", "world-work-btn");
        btn.type = "button";
        btn.addEventListener("click", function () {
          app.openEntry(wItem.id);
        });

        var top = makeEl("div", "world-work-top");
        top.appendChild(makeEl("span", "world-work-year", wItem.book.year || "Undated"));
        if (wItem.subject) {
          var subjWrap = makeEl("span", "world-work-subj");
          var sdot = makeEl("span", "world-work-subj-dot");
          var sc = wItem.subject.color || palette["ink-muted"];
          sdot.style.background = dark ? mixWithWhite(sc, 0.6) : sc;
          subjWrap.appendChild(sdot);
          subjWrap.appendChild(document.createTextNode(wItem.subject.shortName));
          top.appendChild(subjWrap);
        }
        btn.appendChild(top);

        btn.appendChild(makeEl("div", "world-work-title", wItem.book.title || wItem.id));
        if (wItem.book.author) {
          btn.appendChild(makeEl("div", "world-work-author", wItem.book.author));
        }
        if (wItem.book.tagline) {
          btn.appendChild(makeEl("p", "world-work-tagline", wItem.book.tagline));
        }
        li.appendChild(btn);
        worksList.appendChild(li);
      });

      detailPane.appendChild(worksList);
    }

    // ---- Play / Pause Era Animation ----
    function stopPlay() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      playBtn.textContent = "▶ Play";
      playBtn.setAttribute("aria-pressed", "false");
      mPlayBtn.textContent = "▶ Play";
      mPlayBtn.setAttribute("aria-pressed", "false");
    }

    function togglePlay() {
      if (playTimer) {
        stopPlay();
        return;
      }
      if (prepared.eras.length <= 1) return;
      if (eraIndex >= prepared.eras.length - 1) {
        eraIndex = 0;
        updateSnapshot();
      }
      playBtn.textContent = "❚❚ Pause";
      playBtn.setAttribute("aria-pressed", "true");
      mPlayBtn.textContent = "❚❚ Pause";
      mPlayBtn.setAttribute("aria-pressed", "true");

      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var stepMs = reduced ? 1900 : 1350;
      playTimer = setInterval(function () {
        if (eraIndex >= prepared.eras.length - 1) {
          stopPlay();
          return;
        }
        eraIndex += 1;
        updateSnapshot();
      }, stepMs);
    }

    // ---- Pointer, Pinch, Wheel & Keyboard Interactions (like map.js) ----
    function readPinch() {
      var pts = Array.from(fingers.values());
      return {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
        gap: Math.max(20, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y))
      };
    }

    function liftFinger(e) {
      fingers.delete(e.pointerId);
      if (!pinch || fingers.size > 1) return;
      pinch = null;
      fingers.forEach(function (p) {
        drag = { x: p.clientX, y: p.clientY, dx: dx, dy: dy, moved: true };
      });
    }

    function showHoverPill(city) {
      if (!city) {
        hoverPill.hidden = true;
        return;
      }
      hoverPill.textContent = city.name + " · " + city.works.length + (city.works.length === 1 ? " work" : " works");
      hoverPill.hidden = false;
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
      drag = { x: e.clientX, y: e.clientY, dx: dx, dy: dy, moved: false };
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
        pan(dx + (now.x - pinch.x) / mapW, dy + (now.y - pinch.y) / mapH);
        pinch = now;
        return;
      }
      if (!e.isPrimary && !drag) return;
      if (drag) {
        var mx = e.clientX - drag.x;
        var my = e.clientY - drag.y;
        if (!drag.moved && Math.abs(mx) + Math.abs(my) < 4) return;
        drag.moved = true;
        canvas.style.cursor = "grabbing";
        showHoverPill(null);
        pan(drag.dx + mx / mapW, drag.dy + my / mapH);
      } else if (e.pointerType !== "touch") {
        var hit = hitCity(e.offsetX, e.offsetY, 6);
        canvas.style.cursor = hit ? "pointer" : "";
        var nextId = hit ? hit.id : null;
        if (nextId !== hoveredCityId) {
          hoveredCityId = nextId;
          showHoverPill(hit);
          requestDraw();
        }
      }
    });

    on(canvas, "pointerup", function (e) {
      if (!drag || !e.isPrimary || drag.moved) return;
      var hit = hitCity(e.offsetX, e.offsetY, e.pointerType === "touch" ? 20 : 6);
      if (hit) {
        selectCity(hit.id, false, e.pointerType === "touch");
      } else if (selectedCityId) {
        selectCity(null, false, false);
      }
    });

    on(canvas, "lostpointercapture", function (e) {
      drag = null;
      canvas.style.cursor = "";
      liftFinger(e);
    });

    on(canvas, "pointerleave", function () {
      if (hoveredCityId) {
        hoveredCityId = null;
        showHoverPill(null);
        requestDraw();
      }
    });

    on(canvas, "wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? mapH : 1);
      zoom(Math.exp(-clamp(delta, -240, 240) * 0.002), e.offsetX, e.offsetY);
    }, { passive: false });

    on(canvas, "keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      switch (e.key) {
        case "ArrowLeft": pan(dx + 72 / mapW, dy); break;
        case "ArrowRight": pan(dx - 72 / mapW, dy); break;
        case "ArrowUp": pan(dx, dy + 72 / mapH); break;
        case "ArrowDown": pan(dx, dy - 72 / mapH); break;
        case "+": case "=": zoom(1.4, w / 2, h / 2); break;
        case "-": zoom(1 / 1.4, w / 2, h / 2); break;
        case "Home": fit(); break;
        default: return;
      }
      e.preventDefault();
    });

    on(zoomOutBtn, "click", function () { zoom(1 / 1.4, w / 2, h / 2); });
    on(zoomInBtn, "click", function () { zoom(1.4, w / 2, h / 2); });
    on(fitBtn, "click", fit);

    function onSliderInput(e) {
      stopPlay();
      eraIndex = clamp(parseInt(e.target.value, 10) || 0, 0, Math.max(0, prepared.eras.length - 1));
      updateSnapshot();
    }
    on(eraSlider, "input", onSliderInput);
    on(mEraSlider, "input", onSliderInput);

    on(playBtn, "click", togglePlay);
    on(mPlayBtn, "click", togglePlay);

    function setEraMode(nextMode) {
      if (eraMode === nextMode) return;
      eraMode = nextMode;
      updateSnapshot();
    }
    on(modeCumBtn, "click", function () { setEraMode("cumulative"); });
    on(modeOnlyBtn, "click", function () { setEraMode("only"); });
    on(mModeCum, "click", function () { setEraMode("cumulative"); });
    on(mModeOnly, "click", function () { setEraMode("only"); });

    on(searchInput, "input", function () {
      searchQuery = searchInput.value;
      renderCityList();
    });

    on(sheetToggle, "click", function () {
      sheetExpanded = !sheetExpanded;
      syncSheetUi();
    });

    on(el, "keydown", function (e) {
      if (e.key === "Escape" && (selectedCityId || sheetExpanded)) {
        e.preventDefault();
        handleBack();
      }
    });

    handleBack = function () {
      if (selectedCityId) {
        selectCity(null, false, false);
        return true;
      }
      if (sheetExpanded) {
        sheetExpanded = false;
        syncSheetUi();
        return true;
      }
      return false;
    };

    // Observers
    var resizeObs = new ResizeObserver(resize);
    resizeObs.observe(canvas);
    var themeObs = new MutationObserver(readTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    watchDensity();
    on(window, "resize", resize);

    readTheme();
    syncHeaderAndReadout();
    syncSheetUi();
    resize();

    dispose = function () {
      stopPlay();
      controller.abort();
      resizeObs.disconnect();
      themeObs.disconnect();
      cancelAnimationFrame(frame);
      handleBack = function () { return false; };
      el.classList.remove("world-host");
      el.innerHTML = "";
      dispose = null;
    };
  }

  app.registerView({
    id: "world",
    label: "World",
    icon: "⊕",
    mount: mount,
    unmount: function () { if (dispose) dispose(); },
    back: function () { return handleBack(); }
  });
})(window.GenealogyApp);

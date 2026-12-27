(function () {
  "use strict";

  var ALL_DISCIPLINES = window.GenealogyDisciplines || [];
  if (!Array.isArray(ALL_DISCIPLINES) || ALL_DISCIPLINES.length === 0) return;

  var UNIVERSAL_ERAS = window.GenealogyUniversalEras || [];
  var ALL_CROSS_LINKS = window.GenealogyCrossLinks || [];
  var HIDDEN_POP_DISCIPLINES = {
    fantasy: true,
    "horror-weird": true,
    comics: true,
    anime: true,
  };
  var SHOW_POP_STORAGE_KEY = "ptree_show_pop_culture_v1";

  var DISCIPLINES = [];
  var CROSS_LINKS = [];
  var ACTIVE_DISCIPLINE_KEY = "ptree_active_discipline_v1";
  var SIDEBAR_KEY = "ptree_sidebar_collapsed_v1";
  var THEME_KEY = "ptree_theme_v1";
  var CLOSED_GROUPS_KEY = "ptree_sidebar_closed_groups_v1";
  var PUBLIC_SITE_URL = "https://signalandpsalm.github.io/genealogy-of-ideas/";
  var HOVER_DELAY_MS = 60;
  var hoverTimer = null;
  var SVG_NS = "http://www.w3.org/2000/svg";

  // Optional `kind` on a reply (used by Mythology): what sort of link the arrow is.
  var LINK_KIND_LABELS = {
    borrowing: "Borrowing",
    inheritance: "Inherited",
    parallel: "Parallel",
    development: "Builds on",
    reception: "Reception",
    "same-work": "Same work",
  };
  var LINK_KIND_TITLES = {
    borrowing: "Borrowed through documented contact between cultures",
    inheritance: "Inherited from a common ancestor, reconstructed by comparison",
    parallel: "A similar story with no demonstrated connection",
    development: "Developed within the same tradition",
    reception: "A later retelling or adaptation",
    "same-work": "The same work, or part of it, listed under another subject",
  };

  var COMPOSITE_VIEWS = [
    {
      id: "all",
      name: "ALL",
      tabClass: "discipline-tab--all",
      title: "ALL — Unified Genealogy",
      subtitle: "All subjects combined on one shared chronological timeline",
      disciplineIds: null, // null = all registered disciplines
      preserveWorldTraditions: false,
      bridgeLabel: "Cross-Science Bridges",
    },
    {
      id: "all-philosophy",
      name: "Philosophy",
      tabClass: "discipline-tab--group",
      title: "Philosophy — Western & World Traditions",
      subtitle: "Western, Indian, Chinese, Japanese, Islamic & Persian, and African philosophy on one timeline",
      disciplineIds: ["philosophy", "world-philosophy"],
      preserveWorldTraditions: true,
      bridgeLabel: "Cross-Tradition Bridges",
    },
  ];

  var SUBJECT_GROUPS = [
    {
      id: "philosophy-language",
      label: "Philosophy, Language & Thought",
      shortLabel: "Philosophy",
      items: ["all-philosophy", "philosophy", "world-philosophy", "ethics", "african-thought", "latin-american-thought", "logic", "linguistics", "rhetoric-propaganda", "education"],
    },
    {
      id: "religion-myth",
      label: "Religion, Myth & Esoteric",
      shortLabel: "Religion & Myth",
      items: ["bible", "christian-theology", "comparative-religion", "mythology", "occultism", "antichrist"],
    },
    {
      id: "politics-history-society",
      label: "Politics, History & Society",
      shortLabel: "Politics & History",
      items: ["political-science", "historiography", "economics", "libertarianism", "survivalism", "law", "sociology-anthropology", "gender-feminism", "geography-cartography"],
    },
    {
      id: "science-nature-tech",
      label: "Science, Nature & Tech",
      shortLabel: "Science & Tech",
      items: ["mathematics", "physics-astronomy", "chemistry-earth", "biology-medicine", "public-health", "ecology-climate", "computer-science", "engineering", "information-economics", "accelerationism", "food-agriculture"],
    },
    {
      id: "arts-media-culture",
      label: "Arts, Media & Play",
      shortLabel: "Arts & Media",
      items: ["visual-art-architecture", "music", "theatre-dance", "cinema", "anime", "comics", "game-design", "media-theory"],
    },
    {
      id: "literature-mind",
      label: "Literature, Mythopoeia & Mind",
      shortLabel: "Lit & Mind",
      items: ["literature-aesthetics", "science-fiction", "fantasy", "horror-weird", "romanticism-alienation", "psychology", "warrior-philosophy"],
    },
  ];

  var state = {
    disciplineId: null,
    customBooksByDiscipline: {},
    progressByDiscipline: {},
    selectedId: null,
    hoveredId: null,
    search: "",
    tradition: "all",
    statusFilter: "all",
    lineageMode: "direct", // "direct" | "full"
    showCross: false,
    showBridges: true,
    showCore: false,
    showPopCulture: false,
    pathIds: null, // a chain from the Path Finder, highlighted in ALL
    dashboardOpen: false,
    inspectorOpen: false,
    inspectorMode: "docked", // "docked" | "popup" | "compact"
    inspectorPos: null,
    miniMenuBookId: null,
  };

  var graph = null;
  var cardElements = new Map();
  var edgeEntries = [];
  var layoutOrderIndex = new Map();
  var resizeObserver = null;
  var edgeRafId = null;

  var els = {
    appShell: document.getElementById("app-shell"),
    appSidebar: document.getElementById("app-sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarToggleBtn: document.getElementById("sidebar-toggle-btn"),
    sidebarCollapseBtn: document.getElementById("sidebar-collapse-btn"),
    sidebarMeta: document.getElementById("sidebar-meta"),
    sidebarCmdBtn: document.getElementById("sidebar-cmd-btn"),
    openDashboardBtn: document.getElementById("open-dashboard-btn"),
    sidebarAllBtn: document.getElementById("sidebar-all-btn"),
    sidebarPathBtn: document.getElementById("sidebar-path-btn"),
    sidebarGroups: document.getElementById("sidebar-groups"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    activeFilterBar: document.getElementById("active-filter-bar"),
    dashboardView: document.getElementById("dashboard-view"),
    workspace: document.querySelector(".workspace"),
    treePane: document.querySelector(".tree-pane"),
    filterRow: document.querySelector(".topbar-row-filters"),
    disciplineTabs: document.getElementById("discipline-tabs"),
    subjectMenuPopover: document.getElementById("subject-menu-popover"),
    subjectMenuSearch: document.getElementById("subject-menu-search"),
    subjectMenuGrid: document.getElementById("subject-menu-grid"),
    pageTitle: document.getElementById("page-title"),
    pageSubtitle: document.getElementById("page-subtitle"),
    canvas: document.getElementById("tree-canvas"),
    svg: document.getElementById("tree-edges"),
    erasContainer: document.getElementById("tree-eras"),
    treeVeil: document.querySelector(".tree-veil"),
    svgActive: document.getElementById("tree-edges-active"),
    inspectorBackdrop: document.getElementById("inspector-backdrop"),
    inspector: document.getElementById("inspector"),
    cardMiniMenu: document.getElementById("card-mini-menu"),
    searchInput: document.getElementById("search-input"),
    traditionFilters: document.getElementById("tradition-filters"),
    eraJump: document.getElementById("era-jump"),
    eraStrip: document.getElementById("era-strip"),
    extraView: document.getElementById("extra-view"),
    statusFilter: document.getElementById("status-filter"),
    modeDirect: document.getElementById("mode-direct"),
    modeFull: document.getElementById("mode-full"),
    viewMenuBtn: document.getElementById("view-menu-btn"),
    viewMenuBadge: document.getElementById("view-menu-badge"),
    viewMenuPopover: document.getElementById("view-menu-popover"),
    toggleBridges: document.getElementById("toggle-bridges"),
    toggleCross: document.getElementById("toggle-cross"),
    toggleCore: document.getElementById("toggle-core"),
    togglePopCulture: document.getElementById("toggle-pop-culture"),
    lineageHint: document.getElementById("lineage-hint"),
    lineageHintBridge: document.getElementById("lineage-hint-bridge"),
    lineageHintAgainst: document.getElementById("lineage-hint-against"),
    lineageHintParallel: document.getElementById("lineage-hint-parallel"),
    clearSelection: document.getElementById("clear-selection"),
    progressSummary: document.getElementById("progress-summary"),
    progressReading: document.getElementById("progress-reading-count"),
    progressFill: document.getElementById("progress-fill"),
    openAddModal: document.getElementById("open-add-modal"),
    closeAddModal: document.getElementById("close-add-modal"),
    cancelAddModal: document.getElementById("cancel-add-modal"),
    addDialog: document.getElementById("add-book-dialog"),
    addModalTitle: document.getElementById("add-modal-title"),
    addForm: document.getElementById("add-book-form"),
    addDisciplineField: document.getElementById("add-book-discipline-field"),
    addDisciplineSelect: document.getElementById("add-book-discipline"),
    addEraSelect: document.getElementById("add-book-era"),
    addTraditionSelect: document.getElementById("add-book-tradition"),
    parentChecklist: document.getElementById("parent-checklist"),
    openIndexModal: document.getElementById("open-index-modal"),
    indexDialog: document.getElementById("index-dialog"),
    closeIndexModal: document.getElementById("close-index-modal"),
    indexDoneBtn: document.getElementById("index-done-btn"),
    indexSummaryPill: document.getElementById("index-summary-pill"),
    indexSearch: document.getElementById("index-search"),
    indexGroupBy: document.getElementById("index-group-by"),
    indexDisciplineFilter: document.getElementById("index-discipline-filter"),
    indexStatusFilter: document.getElementById("index-status-filter"),
    indexResetBtn: document.getElementById("index-reset-btn"),
    indexAlphaBar: document.getElementById("index-alpha-bar"),
    indexResults: document.getElementById("index-results"),
    indexCount: document.getElementById("index-count"),
    exportJsonBtn: document.getElementById("export-json"),
    importJsonBtn: document.getElementById("import-json"),
    importJsonInput: document.getElementById("import-json-input"),
    exportTextBtn: document.getElementById("export-text"),
    indexMultiWrap: document.getElementById("index-multi-wrap"),
    indexMultiOnly: document.getElementById("index-multi-only"),
    openPathFinder: document.getElementById("open-path-finder"),
    pathDialog: document.getElementById("path-dialog"),
    closePathModal: document.getElementById("close-path-modal"),
    pathDoneBtn: document.getElementById("path-done"),
    pathSwapBtn: document.getElementById("path-swap"),
    pathShowTreeBtn: document.getElementById("path-show-tree"),
    pathResult: document.getElementById("path-result"),
    pathBanner: document.getElementById("path-banner"),
    pathBannerText: document.getElementById("path-banner-text"),
    pathBannerClear: document.getElementById("path-banner-clear"),
  };

  // Values that could not be written (storage full or blocked). They stay in use
  // until a later save succeeds, and a banner tells the reader.
  var unsaved = new Map();

  function loadJson(key, fallback) {
    if (unsaved.has(key)) return unsaved.get(key);
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function tryStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  // For reading progress, notes and custom entries. Returns false when not stored.
  function saveUserData(key, value) {
    var ok = tryStore(key, value);
    if (ok) unsaved.delete(key);
    else unsaved.set(key, value);
    unsaved.forEach(function (pending, pendingKey) {
      if (pendingKey !== key && tryStore(pendingKey, pending)) unsaved.delete(pendingKey);
    });
    renderSaveWarning();
    return ok;
  }

  function renderSaveWarning() {
    var box = document.getElementById("save-warning");
    if (box) box.hidden = unsaved.size === 0;
  }

  function syncVisibleCatalog() {
    DISCIPLINES = ALL_DISCIPLINES.filter(function (d) {
      return state.showPopCulture || !HIDDEN_POP_DISCIPLINES[d.id];
    });
    var visibleEntryIds = new Set();
    DISCIPLINES.forEach(function (d) {
      (d.books || []).forEach(function (b) {
        visibleEntryIds.add(b.id);
      });
    });
    CROSS_LINKS = ALL_CROSS_LINKS.filter(function (link) {
      return visibleEntryIds.has(link.from) && visibleEntryIds.has(link.to);
    });
    if (els.togglePopCulture) {
      els.togglePopCulture.setAttribute("aria-pressed", String(state.showPopCulture));
    }
  }

  function getDisciplineById(id) {
    return DISCIPLINES.find(function (d) {
      return d.id === id;
    });
  }

  // Includes subjects hidden by the View menu: saved data must not depend on what is shown.
  function getStoredDisciplineById(id) {
    return ALL_DISCIPLINES.find(function (d) {
      return d.id === id;
    });
  }

  function getCompositeViewById(id) {
    return COMPOSITE_VIEWS.find(function (v) {
      return v.id === id;
    });
  }

  function isValidViewId(id) {
    return Boolean(getCompositeViewById(id) || getDisciplineById(id));
  }

  function getIncludedDisciplinesForView(viewId) {
    var comp = getCompositeViewById(viewId);
    if (!comp) {
      var single = getDisciplineById(viewId);
      return single ? [single] : [];
    }
    if (!comp.disciplineIds) return DISCIPLINES.slice();
    return comp.disciplineIds
      .map(function (id) {
        return getDisciplineById(id);
      })
      .filter(Boolean);
  }

  function getStorageKeys(discipline) {
    var keys = (discipline && discipline.storageKeys) || {};
    var id = discipline ? discipline.id : "default";
    return {
      books: keys.books || "ptree_custom_books_v1:" + id,
      progress: keys.progress || "ptree_progress_v1:" + id,
    };
  }

  function refreshStorageCaches() {
    ALL_DISCIPLINES.forEach(function (d) {
      var keys = getStorageKeys(d);
      state.customBooksByDiscipline[d.id] = loadJson(keys.books, []);
      state.progressByDiscipline[d.id] = loadJson(keys.progress, {});
    });
  }

  // Entries and subjects that were merged or split (src/data/moved.js).
  // Links where the later work argues against the earlier one, as "earlier later".
  var DISPUTES = new Set(window.GenealogyDisputes || []);
  function isAgainst(fromId, toId) {
    return DISPUTES.has(fromId + " " + toId);
  }

  var MOVED = window.GenealogyMoved || { subjects: {}, entries: {} };

  function currentEntryId(id) {
    return Object.prototype.hasOwnProperty.call(MOVED.entries, id) ? MOVED.entries[id] : id;
  }

  function currentSubjectId(id) {
    return Object.prototype.hasOwnProperty.call(MOVED.subjects, id) ? MOVED.subjects[id] : id;
  }

  // Two records for one work: keep the furthest status and both notes.
  function mergeProgress(kept, moved) {
    if (!kept) return moved;
    var order = { unread: 0, reading: 1, read: 2 };
    var a = kept.notes || "";
    var b = moved.notes || "";
    return {
      status: (order[moved.status] || 0) > (order[kept.status] || 0) ? moved.status : kept.status || "unread",
      notes: !b || a.indexOf(b) !== -1 ? a : !a ? b : a + "\n\n" + b,
    };
  }

  // Progress is stored per subject. When an entry now lives in another subject, move its
  // record there. The new place is saved before the old record is removed, so stopping
  // halfway loses nothing, and running it again changes nothing.
  function carryOverMoved() {
    var owner = new Map();
    ALL_DISCIPLINES.forEach(function (d) {
      (d.books || []).forEach(function (b) {
        owner.set(b.id, d.id);
      });
    });

    function relocate(fromId, fromKeys, heir) {
      var old = loadJson(fromKeys.progress, null);
      var customs = heir ? loadJson(fromKeys.books, null) : null;
      var customIds = new Set();
      if (Array.isArray(customs) && customs.length) {
        var heirKeys = getStorageKeys(heir);
        var list = loadJson(heirKeys.books, []);
        if (!Array.isArray(list)) list = [];
        customs.forEach(function (raw) {
          if (!raw || !raw.id) return;
          customIds.add(raw.id);
          var known = list.some(function (b) {
            return b && b.id === raw.id;
          });
          if (known) return;
          var clean = sanitizeImportedBook(raw, heir);
          if (!clean) return;
          clean.repliesTo.forEach(function (r) {
            r.id = currentEntryId(r.id);
          });
          list.push(clean);
        });
        if (saveUserData(heirKeys.books, list)) saveUserData(fromKeys.books, []);
      }

      if (!old) return;
      var bySubject = new Map();
      Object.keys(old).forEach(function (id) {
        var now = currentEntryId(id);
        var home = owner.get(now) || (customIds.has(id) ? heir.id : null);
        if (!home || (home === fromId && now === id)) return;
        if (!bySubject.has(home)) bySubject.set(home, []);
        bySubject.get(home).push({ old: id, now: now });
      });
      bySubject.forEach(function (moves, home) {
        var key = getStorageKeys(getStoredDisciplineById(home)).progress;
        var map = home === fromId ? old : loadJson(key, {});
        moves.forEach(function (m) {
          map[m.now] = mergeProgress(map[m.now], old[m.old]);
        });
        if (!saveUserData(key, map)) return;
        moves.forEach(function (m) {
          if (home !== fromId || m.old !== m.now) delete old[m.old];
        });
        saveUserData(fromKeys.progress, old);
      });
    }

    ALL_DISCIPLINES.forEach(function (d) {
      relocate(d.id, getStorageKeys(d), null);
    });
    Object.keys(MOVED.subjects).forEach(function (id) {
      relocate(id, getStorageKeys({ id: id }), getStoredDisciplineById(MOVED.subjects[id]));
    });
  }

  function getAllBooksForDiscipline(discipline) {
    var baseBooks = discipline.books || [];
    var baseIds = new Set(
      baseBooks.map(function (b) {
        return b.id;
      })
    );
    var customList = state.customBooksByDiscipline[discipline.id] || [];
    var customs = (Array.isArray(customList) ? customList : []).map(function (b) {
      return Object.assign({}, b, { isCustom: true });
    });
    return baseBooks.concat(
      customs.filter(function (b) {
        return b && b.id && !baseIds.has(b.id);
      })
    );
  }

  function buildCompositeDescriptor(comp) {
    var included = getIncludedDisciplinesForView(comp.id);
    var mergedBooks = [];
    var combinedCore = [];
    var traditions = [];

    if (comp.preserveWorldTraditions) {
      var westernDisc = getDisciplineById("philosophy");
      var worldDisc = getDisciplineById("world-philosophy");
      if (westernDisc) {
        traditions.push({
          id: "western",
          label: "Western",
          color: westernDisc.color || "#4338ca",
          soft: westernDisc.soft || "#e0e7ff",
        });
      }
      if (worldDisc) {
        (worldDisc.traditions || []).forEach(function (t) {
          traditions.push(Object.assign({}, t));
        });
      }
    } else {
      included.forEach(function (d) {
        traditions.push({
          id: d.id,
          label: d.shortName || d.name,
          color: d.color || "#0f766e",
          soft: d.soft || "#ccfbf1",
        });
      });
    }

    included.forEach(function (d) {
      var eraUniversalMap = new Map();
      (d.eras || []).forEach(function (e) {
        eraUniversalMap.set(e.id, e.universalEra || "later");
      });

      var dBooks = getAllBooksForDiscipline(d);
      dBooks.forEach(function (book) {
        var clonedRefs = (Array.isArray(book.repliesTo) ? book.repliesTo : []).map(function (r) {
          return Object.assign({}, r);
        });
        var mappedTradition = d.id;
        if (comp.preserveWorldTraditions) {
          mappedTradition = d.id === "philosophy" ? "western" : book.tradition;
        }
        mergedBooks.push(
          Object.assign({}, book, {
            _sourceDisciplineId: d.id,
            _sourceDisciplineName: d.name,
            _sourceDisciplineShortName: d.shortName || d.name,
            _sourceEra: book.era,
            _sourceTradition: book.tradition,
            era: book.universalEra || eraUniversalMap.get(book.era) || "later",
            tradition: mappedTradition,
            repliesTo: clonedRefs,
          })
        );
      });

      (d.corePath || []).forEach(function (cid) {
        combinedCore.push(cid);
      });
    });

    var mergedById = new Map();
    mergedBooks.forEach(function (b) {
      mergedById.set(b.id, b);
    });

    CROSS_LINKS.forEach(function (link) {
      if (!link || !mergedById.has(link.from) || !mergedById.has(link.to)) return;
      if (link.from === link.to) return;
      var target = mergedById.get(link.to);
      var exists = target.repliesTo.some(function (r) {
        return r.id === link.from;
      });
      if (!exists) {
        target.repliesTo.push({
          id: link.from,
          note: link.note || "",
          cross: Boolean(link.cross),
          bridge: true,
          kind: link.kind || "",
        });
      }
    });

    return {
      id: comp.id,
      name: comp.name,
      title: comp.title,
      subtitle: comp.subtitle,
      isComposite: true,
      bridgeLabel: comp.bridgeLabel || "Cross-Science Bridges",
      traditions: traditions,
      eras: UNIVERSAL_ERAS,
      corePath: combinedCore,
      books: mergedBooks,
    };
  }

  function getActiveDiscipline() {
    var comp = getCompositeViewById(state.disciplineId);
    if (comp) {
      return buildCompositeDescriptor(comp);
    }
    return getDisciplineById(state.disciplineId) || DISCIPLINES[0];
  }

  // ---------- Entry links ----------
  // The address is "#<view>" or "#<view>/<entry-id>", so every entry has its own
  // link. A bare "#<entry-id>" also works and opens the entry in its own subject.

  function findEntryOwnerId(entryId) {
    for (var i = 0; i < DISCIPLINES.length; i += 1) {
      var found = getAllBooksForDiscipline(DISCIPLINES[i]).some(function (b) {
        return b.id === entryId;
      });
      if (found) return DISCIPLINES[i].id;
    }
    return null;
  }

  function parseHash() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();
    try {
      raw = decodeURIComponent(raw);
    } catch (_) {
      // Keep the raw text
    }
    if (!raw) return { view: null, entry: null };
    var slash = raw.indexOf("/");
    var view = slash === -1 ? raw : raw.slice(0, slash);
    var entry = slash === -1 ? null : raw.slice(slash + 1) || null;
    // Links made before a subject was split or an entry merged still open the right work.
    entry = entry && currentEntryId(entry);
    raw = currentEntryId(raw);
    if (!isValidViewId(view) && currentSubjectId(view) !== view) {
      view = (entry && findEntryOwnerId(entry)) || currentSubjectId(view);
    } else if (entry && getDisciplineById(view) && findEntryOwnerId(entry)) {
      view = findEntryOwnerId(entry);
    }
    if (isValidViewId(view)) return { view: view, entry: entry };
    var owner = findEntryOwnerId(raw);
    return owner ? { view: owner, entry: raw } : { view: null, entry: null };
  }

  function hashFor(viewId, entryId) {
    return "#" + viewId + (entryId ? "/" + entryId : "");
  }

  // Inside the Windows and Android apps the page address only exists on this
  // device, so copied links point at the public site instead.
  function entryUrl(viewId, entryId) {
    var inApp = Boolean((window.chrome && window.chrome.webview) || window.GenealogyAndroid);
    var base = inApp ? PUBLIC_SITE_URL : window.location.href.split("#")[0];
    return base + hashFor(viewId, entryId);
  }

  // Keep the address bar on what is open, without adding a history step per click.
  function syncHashToState() {
    if (!state.disciplineId) return;
    var want = state.extraView
      ? "#view=" + state.extraView
      : state.dashboardOpen
        ? "#view=overview"
        : hashFor(state.disciplineId, state.selectedId);
    if (window.location.hash === want) return;
    try {
      window.history.replaceState(null, "", want);
    } catch (_) {
      // Some file:// pages refuse replaceState; copied links still work.
    }
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      }, fallback);
    } else {
      fallback();
    }
  }

  function resolveInitialDisciplineId() {
    var fromHash = parseHash().view;
    if (fromHash) {
      return fromHash;
    }
    try {
      var savedId = currentSubjectId(localStorage.getItem(ACTIVE_DISCIPLINE_KEY));
      if (savedId && isValidViewId(savedId)) {
        return savedId;
      }
    } catch (_) {
      // Ignore storage read errors
    }
    return DISCIPLINES[0].id;
  }

  function getTraditionMap(discipline) {
    var map = new Map();
    (discipline.traditions || []).forEach(function (t) {
      map.set(t.id, t);
    });
    return map;
  }

  function getNativeDisciplineIdForBook(bookId) {
    if (graph && graph.byId.has(bookId)) {
      var b = graph.byId.get(bookId);
      if (b._sourceDisciplineId) return b._sourceDisciplineId;
      if (!getCompositeViewById(state.disciplineId)) return state.disciplineId;
    }
    for (var i = 0; i < DISCIPLINES.length; i += 1) {
      var dBooks = getAllBooksForDiscipline(DISCIPLINES[i]);
      if (
        dBooks.some(function (item) {
          return item.id === bookId;
        })
      ) {
        return DISCIPLINES[i].id;
      }
    }
    return DISCIPLINES[0].id;
  }

  function getBookProgress(bookId, ownerId) {
    var discId = ownerId || getNativeDisciplineIdForBook(bookId);
    var map = state.progressByDiscipline[discId] || {};
    var entry = map[bookId];
    if (!entry || typeof entry !== "object") {
      return { status: "unread", notes: "" };
    }
    var status = entry.status === "reading" || entry.status === "read" ? entry.status : "unread";
    return { status: status, notes: typeof entry.notes === "string" ? entry.notes : "" };
  }

  function setBookProgress(bookId, patch) {
    var discId = getNativeDisciplineIdForBook(bookId);
    var disc = getDisciplineById(discId);
    if (!disc) return;
    if (!state.progressByDiscipline[discId]) {
      state.progressByDiscipline[discId] = {};
    }
    var current = getBookProgress(bookId);
    state.progressByDiscipline[discId][bookId] = Object.assign({}, current, patch);
    return saveUserData(getStorageKeys(disc).progress, state.progressByDiscipline[discId]);
  }

  function buildGraph() {
    var discipline = getActiveDiscipline();
    var books = discipline.isComposite ? discipline.books : getAllBooksForDiscipline(discipline);
    var byId = new Map();
    var parents = new Map();
    var children = new Map();
    var eraRank = new Map();
    var traditionMap = getTraditionMap(discipline);

    (discipline.eras || []).forEach(function (era, idx) {
      eraRank.set(era.id, idx);
    });

    books.forEach(function (book) {
      byId.set(book.id, book);
      parents.set(book.id, []);
      children.set(book.id, []);
    });

    books.forEach(function (book) {
      var refs = Array.isArray(book.repliesTo) ? book.repliesTo : [];
      var nonBridgeParents = [];
      refs.forEach(function (ref) {
        if (!ref || !byId.has(ref.id) || ref.id === book.id) return;
        var parentRank = eraRank.get(byId.get(ref.id).era) || 0;
        var childRank = eraRank.get(book.era) || 0;
        var isCross = typeof ref.cross === "boolean" ? ref.cross : childRank - parentRank > 1;
        var parentEdge = {
          id: ref.id,
          note: ref.note || "",
          cross: isCross,
          bridge: Boolean(ref.bridge),
          kind: ref.kind || "",
          against: isAgainst(ref.id, book.id),
        };
        var childEdge = {
          id: book.id,
          note: ref.note || "",
          cross: isCross,
          bridge: Boolean(ref.bridge),
          kind: ref.kind || "",
          against: isAgainst(ref.id, book.id),
        };
        parents.get(book.id).push(parentEdge);
        children.get(ref.id).push(childEdge);
        if (!ref.bridge) {
          nonBridgeParents.push({
            parentRank: parentRank,
            implicit: typeof ref.cross !== "boolean",
            parentEdge: parentEdge,
            childEdge: childEdge,
          });
        }
      });
      // If every non-bridge parent was implicitly marked cross (skipped >1 era)
      // and none was explicitly cross: true, keep the nearest-era one visible at rest.
      if (nonBridgeParents.length && nonBridgeParents.every(function (p) { return p.cross === undefined ? p.parentEdge.cross : p.cross; })) {
        var implicitOnes = nonBridgeParents.filter(function (p) { return p.implicit; });
        if (implicitOnes.length === nonBridgeParents.length) {
          implicitOnes.sort(function (a, b) { return b.parentRank - a.parentRank; });
          implicitOnes[0].parentEdge.cross = false;
          implicitOnes[0].childEdge.cross = false;
        }
      }
    });

    var rootTraditions = (discipline.traditions || []).filter(function (t) {
      return Array.isArray(t.rootBookIds) && t.rootBookIds.length > 0;
    });
    var hasRootTracing = rootTraditions.length > 0;
    var rootBookToTraditions = new Map();
    rootTraditions.forEach(function (t) {
      t.rootBookIds.forEach(function (bid) {
        if (!rootBookToTraditions.has(bid)) rootBookToTraditions.set(bid, []);
        rootBookToTraditions.get(bid).push(t.id);
      });
    });

    var rootMemo = new Map();
    function getRoots(id, visiting) {
      if (rootMemo.has(id)) return rootMemo.get(id);
      if (visiting.has(id)) return new Set();
      visiting.add(id);

      var result = new Set();
      var pList = parents.get(id) || [];

      if (hasRootTracing) {
        if (rootBookToTraditions.has(id)) {
          rootBookToTraditions.get(id).forEach(function (tid) {
            result.add(tid);
          });
        }
      } else if (pList.length === 0) {
        result.add(id);
      }

      pList.forEach(function (edge) {
        getRoots(edge.id, visiting).forEach(function (r) {
          result.add(r);
        });
      });

      visiting.delete(id);
      rootMemo.set(id, result);
      return result;
    }

    books.forEach(function (b) {
      getRoots(b.id, new Set());
    });

    return {
      discipline: discipline,
      traditionMap: traditionMap,
      hasRootTracing: hasRootTracing,
      books: books,
      byId: byId,
      parents: parents,
      children: children,
      rootMemo: rootMemo,
      eraRank: eraRank,
    };
  }

  // Bridges switched off in the View menu are left out of lineage tracing too,
  // so "Full Lineage" stays inside the visible graph. Long-range links are only
  // hidden at rest to reduce clutter: they still count, and are revealed on focus.
  function isEdgeTraversable(edge) {
    return state.showBridges || !edge.bridge;
  }

  function getLineage(focusId, mode) {
    var ancestors = new Set();
    var descendants = new Set();
    if (!focusId || !graph.byId.has(focusId)) {
      return { ancestors: ancestors, descendants: descendants };
    }

    if (mode === "direct") {
      (graph.parents.get(focusId) || []).forEach(function (e) {
        if (isEdgeTraversable(e)) ancestors.add(e.id);
      });
      (graph.children.get(focusId) || []).forEach(function (e) {
        if (isEdgeTraversable(e)) descendants.add(e.id);
      });
      return { ancestors: ancestors, descendants: descendants };
    }

    var qUp = [focusId];
    while (qUp.length > 0) {
      var curUp = qUp.shift();
      (graph.parents.get(curUp) || []).forEach(function (e) {
        if (!isEdgeTraversable(e)) return;
        if (!ancestors.has(e.id)) {
          ancestors.add(e.id);
          qUp.push(e.id);
        }
      });
    }

    var qDown = [focusId];
    while (qDown.length > 0) {
      var curDown = qDown.shift();
      (graph.children.get(curDown) || []).forEach(function (e) {
        if (!isEdgeTraversable(e)) return;
        if (!descendants.has(e.id)) {
          descendants.add(e.id);
          qDown.push(e.id);
        }
      });
    }

    return { ancestors: ancestors, descendants: descendants };
  }

  function matchesFilters(book) {
    if (state.tradition !== "all") {
      var tradDef = graph.traditionMap.get(state.tradition);
      if (graph.hasRootTracing && tradDef) {
        var roots = graph.rootMemo.get(book.id) || new Set();
        if (tradDef.isSynthesis) {
          var isDual = book.tradition === tradDef.id || roots.size >= 2;
          if (!isDual) return false;
        } else if (Array.isArray(tradDef.rootBookIds) && tradDef.rootBookIds.length > 0) {
          if (book.tradition !== tradDef.id && !roots.has(tradDef.id)) {
            return false;
          }
        } else if (book.tradition !== state.tradition) {
          return false;
        }
      } else if (book.tradition !== state.tradition) {
        return false;
      }
    }

    if (state.statusFilter !== "all") {
      if (getBookProgress(book.id).status !== state.statusFilter) {
        return false;
      }
    }

    var q = state.search.trim().toLowerCase();
    if (q) {
      var hay = [book.title, book.author, book.year, book.tagline, book.summary]
        .join(" ")
        .toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }

    return true;
  }

  function computeEraRows(eraBooks) {
    var eraSet = new Set(
      eraBooks.map(function (b) {
        return b.id;
      })
    );
    var inDegree = new Map();
    var intraChildren = new Map();

    eraBooks.forEach(function (b) {
      inDegree.set(b.id, 0);
      intraChildren.set(b.id, []);
    });

    eraBooks.forEach(function (b) {
      (graph.parents.get(b.id) || []).forEach(function (p) {
        if (eraSet.has(p.id)) {
          inDegree.set(b.id, inDegree.get(b.id) + 1);
          intraChildren.get(p.id).push(b.id);
        }
      });
    });

    var level = new Map();
    eraBooks.forEach(function (b) {
      level.set(b.id, 0);
    });

    // Kahn's algorithm. Books caught in a reply cycle never reach in-degree 0
    // and simply keep level 0.
    var queue = [];
    eraBooks.forEach(function (b) {
      if (inDegree.get(b.id) === 0) queue.push(b.id);
    });

    while (queue.length > 0) {
      var cur = queue.shift();
      var curLvl = level.get(cur);
      intraChildren.get(cur).forEach(function (childId) {
        if (level.get(childId) < curLvl + 1) {
          level.set(childId, curLvl + 1);
        }
        inDegree.set(childId, inDegree.get(childId) - 1);
        if (inDegree.get(childId) === 0) {
          queue.push(childId);
        }
      });
    }

    var rowsMap = new Map();
    eraBooks.forEach(function (b) {
      var lvl = level.get(b.id) || 0;
      if (!rowsMap.has(lvl)) rowsMap.set(lvl, []);
      rowsMap.get(lvl).push(b);
    });

    var sortedLevels = Array.from(rowsMap.keys()).sort(function (a, b) {
      return a - b;
    });

    return sortedLevels.map(function (lvl) {
      var rowBooks = rowsMap.get(lvl);
      rowBooks.sort(function (a, b) {
        return getParentBarycenter(a.id) - getParentBarycenter(b.id);
      });
      rowBooks.forEach(function (book, idx) {
        layoutOrderIndex.set(book.id, normalizedSlot(idx, rowBooks.length));
      });
      return rowBooks;
    });
  }

  // Positions are stored as a 0..1 fraction of the row's width (slot centres),
  // so a parent in a 2-card row and one in a 9-card row compare fairly.
  function normalizedSlot(idx, count) {
    return count > 0 ? (idx + 0.5) / count : 0.5;
  }

  function getParentBarycenter(bookId) {
    var pList = graph.parents.get(bookId) || [];
    var sum = 0;
    var count = 0;
    pList.forEach(function (p) {
      if (layoutOrderIndex.has(p.id)) {
        sum += layoutOrderIndex.get(p.id);
        count += 1;
      }
    });
    return count > 0 ? sum / count : 0.5;
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function scrollBehavior() {
    return prefersReducedMotion() ? "auto" : "smooth";
  }

  function applyTraditionCssVars(el, traditionId) {
    var t = graph.traditionMap.get(traditionId);
    if (!t) return;
    el.style.setProperty("--tradition-color", t.color);
    if (t.soft) el.style.setProperty("--tradition-soft", t.soft);
  }

  function createStatusIndicator(status) {
    var el = document.createElement("span");
    el.className = "status-indicator";
    if (status === "read") {
      el.classList.add("status-indicator--read");
      el.textContent = "✓";
      el.title = "Read";
    } else if (status === "reading") {
      el.classList.add("status-indicator--reading");
      el.title = "Reading";
    } else {
      el.hidden = true;
    }
    return el;
  }

  // A short delay, so sweeping the pointer across cards does not flash the whole tree.
  function setHovered(id) {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(function () {
      if (state.hoveredId === id) return;
      state.hoveredId = id;
      // A selected card keeps the highlighting, so hovering changes nothing.
      if (!state.selectedId) updateHighlights();
    }, HOVER_DELAY_MS);
  }

  function createBookCard(book) {
    var prog = getBookProgress(book.id);
    var card = document.createElement("button");
    card.type = "button";
    card.className = "book-card";
    card.dataset.bookId = book.id;
    card.dataset.tradition = book.tradition || "";
    card.title = book.author + " — " + book.title + ": " + book.tagline;
    applyTraditionCssVars(card, book.tradition);

    var top = document.createElement("div");
    top.className = "book-card-top";

    var yearSpan = document.createElement("span");
    yearSpan.className = "book-year";
    yearSpan.textContent = book.year;

    var badges = document.createElement("span");
    badges.className = "book-card-badges";

    if (state.disciplineId === "all" && book._sourceDisciplineShortName) {
      var discChip = document.createElement("span");
      discChip.className = "book-discipline-chip";
      discChip.textContent = book._sourceDisciplineShortName;
      applyTraditionCssVars(discChip, book._sourceDisciplineId);
      badges.appendChild(discChip);
    }

    badges.appendChild(createStatusIndicator(prog.status));
    top.appendChild(yearSpan);
    top.appendChild(badges);

    var authorEl = document.createElement("div");
    authorEl.className = "book-author";
    authorEl.textContent = book.author;

    var titleEl = document.createElement("h3");
    titleEl.className = "book-title";
    titleEl.textContent = book.title;

    card.appendChild(top);
    card.appendChild(authorEl);
    card.appendChild(titleEl);

    card.addEventListener("click", function (e) {
      e.stopPropagation();
      closeCardMiniMenu();
      if (state.selectedId === book.id && state.inspectorOpen) {
        closeInspector(true);
        return;
      }
      state.selectedId = book.id;
      state.inspectorOpen = true;
      if (state.inspectorMode !== "compact") {
        state.inspectorMode = "docked";
      }
      updateHighlights();
      renderInspector();
      focusInspector();
    });

    card.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (state.selectedId === book.id && els.cardMiniMenu && !els.cardMiniMenu.hidden) {
        closeCardMiniMenu();
        return;
      }
      state.selectedId = book.id;
      updateHighlights();
      syncHashToState();
      var point = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : null;
      openCardMiniMenu(book.id, point);
    });

    card.addEventListener("dblclick", function (e) {
      e.stopPropagation();
      openInspector(book.id, "popup");
    });

    // A tap also "enters" the card but never leaves it, so touch is not a hover.
    card.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "touch") setHovered(book.id);
    });

    card.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "touch") setHovered(null);
    });

    cardElements.set(book.id, card);
    return card;
  }

  function readProgressFor(discs) {
    var total = 0;
    var read = 0;
    discs.forEach(function (d) {
      var map = state.progressByDiscipline[d.id] || {};
      getAllBooksForDiscipline(d).forEach(function (b) {
        total += 1;
        if (map[b.id] && map[b.id].status === "read") read += 1;
      });
    });
    return { read: read, total: total };
  }

  // Each tab shows how much of it has been read: "12/71" and a thin bar under the label.
  function applyTabProgress(btn, countSpan, label, p) {
    countSpan.textContent = p.read > 0 ? p.read + "/" + p.total : String(p.total);
    btn.title =
      label + ": " + (p.read > 0 ? p.read + " of " + p.total + " read" : p.total + " entries");
    if (p.read > 0 && p.total > 0) {
      btn.classList.add("has-progress");
      btn.style.setProperty("--tab-progress", ((p.read / p.total) * 100).toFixed(1) + "%");
    }
  }

  function resolveSubjectItem(id) {
    var comp = COMPOSITE_VIEWS.find(function (c) {
      return c.id === id;
    });
    if (comp) {
      var included = getIncludedDisciplinesForView(comp.id);
      if (!included.length) return null;
      return {
        id: comp.id,
        label: comp.name,
        fullName: comp.title || comp.name,
        color: comp.id === "all-philosophy" ? "#0369a1" : "#4338ca",
        isComposite: true,
        tabClass: comp.tabClass,
        included: included,
        prog: readProgressFor(included),
      };
    }
    var disc = getDisciplineById(id);
    if (!disc) return null;
    return {
      id: disc.id,
      label: disc.shortName || disc.name,
      fullName: disc.name,
      badge: disc.badge || "",
      color: disc.color,
      isComposite: false,
      tabClass: "",
      included: [disc],
      prog: readProgressFor([disc]),
    };
  }

  function getGroupedSubjectCatalog() {
    var assigned = new Set(["all"]);
    var catalog = [];
    SUBJECT_GROUPS.forEach(function (grp) {
      var resolved = grp.items
        .map(function (id) {
          assigned.add(id);
          return resolveSubjectItem(id);
        })
        .filter(Boolean);
      if (resolved.length) {
        catalog.push({
          id: grp.id,
          label: grp.label,
          shortLabel: grp.shortLabel,
          entries: resolved,
        });
      }
    });
    var extras = DISCIPLINES.filter(function (d) {
      return !assigned.has(d.id);
    })
      .map(function (d) {
        return resolveSubjectItem(d.id);
      })
      .filter(Boolean);
    if (extras.length) {
      catalog.push({
        id: "other",
        label: "Other Subjects",
        shortLabel: "Other",
        entries: extras,
      });
    }
    return catalog;
  }

  function getActiveSubjectGroup(catalog) {
    for (var i = 0; i < catalog.length; i++) {
      var found = catalog[i].entries.some(function (entry) {
        return entry.id === state.disciplineId;
      });
      if (found) return catalog[i];
    }
    return null;
  }

  function renderSubjectMenuPopover() {
    if (!els.subjectMenuGrid) return;
    var q = normalizeForSort(els.subjectMenuSearch ? els.subjectMenuSearch.value : "");
    var catalog = getGroupedSubjectCatalog();
    els.subjectMenuGrid.innerHTML = "";
    var frag = document.createDocumentFragment();
    var anyRendered = false;

    catalog.forEach(function (grp) {
      var groupMatch = q && normalizeForSort(grp.label).indexOf(q) !== -1;
      var matched = grp.entries.filter(function (entry) {
        if (!q || groupMatch) return true;
        return (
          normalizeForSort(entry.label).indexOf(q) !== -1 ||
          normalizeForSort(entry.fullName).indexOf(q) !== -1 ||
          (entry.badge && normalizeForSort(entry.badge).indexOf(q) !== -1)
        );
      });
      if (!matched.length) return;
      anyRendered = true;

      var sec = document.createElement("div");
      sec.className = "subject-menu-group";
      var h = document.createElement("div");
      h.className = "subject-group-title";
      h.textContent = grp.label;
      sec.appendChild(h);

      matched.forEach(function (entry) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "subject-menu-item" + (entry.id === state.disciplineId ? " is-active" : "");
        var dot = document.createElement("span");
        dot.className = "subject-menu-dot";
        dot.style.backgroundColor = entry.color;

        var nameSpan = document.createElement("span");
        nameSpan.className = "subject-menu-name";
        nameSpan.textContent = entry.label;
        nameSpan.title = entry.fullName;
        if (entry.badge) {
          var menuBadge = document.createElement("span");
          menuBadge.className = "subject-badge";
          menuBadge.textContent = entry.badge;
          nameSpan.appendChild(menuBadge);
        }

        var countSpan = document.createElement("span");
        countSpan.className = "subject-menu-count";
        countSpan.textContent =
          entry.prog.read > 0
            ? entry.prog.read + "/" + entry.prog.total
            : String(entry.prog.total);

        btn.appendChild(dot);
        btn.appendChild(nameSpan);
        btn.appendChild(countSpan);
        btn.addEventListener("click", function () {
          setSubjectMenuOpen(false);
          if (entry.id !== state.disciplineId) {
            switchDiscipline(entry.id);
          }
        });
        sec.appendChild(btn);
      });
      frag.appendChild(sec);
    });

    if (!anyRendered) {
      var empty = document.createElement("div");
      empty.className = "subject-menu-empty";
      empty.textContent = "No subjects match \"" + els.subjectMenuSearch.value + "\"";
      frag.appendChild(empty);
    }
    els.subjectMenuGrid.appendChild(frag);
  }

  function setSubjectMenuOpen(isOpen) {
    if (!els.subjectMenuPopover) return;
    if (isOpen && !els.viewMenuPopover.hidden) {
      setViewMenuOpen(false);
    }
    els.subjectMenuPopover.hidden = !isOpen;
    var trigger = document.getElementById("subject-menu-btn");
    if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      if (els.subjectMenuSearch) els.subjectMenuSearch.value = "";
      renderSubjectMenuPopover();
      if (els.subjectMenuSearch) els.subjectMenuSearch.focus();
    }
  }

  function makeSubjectTabButton(entry, isActive) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "discipline-tab " +
      (entry.tabClass || "") +
      (isActive ? " is-active" : "");
    btn.setAttribute("aria-pressed", String(isActive));

    var labelSpan = document.createElement("span");
    labelSpan.textContent = entry.label;
    var countSpan = document.createElement("span");
    countSpan.className = "tab-count";
    applyTabProgress(btn, countSpan, entry.fullName, entry.prog);

    btn.appendChild(labelSpan);
    btn.appendChild(countSpan);
    btn.addEventListener("click", function () {
      setSubjectMenuOpen(false);
      if (entry.id !== state.disciplineId) {
        switchDiscipline(entry.id);
      } else {
        showTree();
      }
    });
    return btn;
  }

  function renderDisciplineTabs() {
    els.disciplineTabs.innerHTML = "";
    var catalog = getGroupedSubjectCatalog();
    var activeGroup = getActiveSubjectGroup(catalog);

    // 1. ALL tab always visible
    var allEntry = resolveSubjectItem("all");
    if (allEntry) {
      els.disciplineTabs.appendChild(
        makeSubjectTabButton(allEntry, state.disciplineId === "all")
      );
    }

    // 2. Categorized Subject Switcher dropdown button
    var switcherBtn = document.createElement("button");
    switcherBtn.type = "button";
    switcherBtn.id = "subject-menu-btn";
    switcherBtn.className = "discipline-tab discipline-tab--switcher";
    switcherBtn.setAttribute(
      "aria-expanded",
      String(els.subjectMenuPopover ? !els.subjectMenuPopover.hidden : false)
    );
    switcherBtn.setAttribute("aria-controls", "subject-menu-popover");
    switcherBtn.textContent =
      (activeGroup ? activeGroup.shortLabel : "All " + DISCIPLINES.length + " Subjects") + " ▾";
    switcherBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setSubjectMenuOpen(els.subjectMenuPopover.hidden);
    });
    els.disciplineTabs.appendChild(switcherBtn);

    var divider = document.createElement("span");
    divider.className = "tab-divider";
    divider.setAttribute("aria-hidden", "true");
    els.disciplineTabs.appendChild(divider);

    // 3. Hybrid sibling pills: show active domain's 4-6 sciences (or the 5 domains on ALL)
    if (activeGroup) {
      activeGroup.entries.forEach(function (entry) {
        els.disciplineTabs.appendChild(
          makeSubjectTabButton(entry, entry.id === state.disciplineId)
        );
      });
    } else {
      catalog.forEach(function (grp) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "discipline-tab";
        var labelSpan = document.createElement("span");
        labelSpan.textContent = grp.shortLabel;
        var uniqueIncluded = [];
        var seenIds = new Set();
        grp.entries.forEach(function (entry) {
          entry.included.forEach(function (d) {
            if (!seenIds.has(d.id)) {
              seenIds.add(d.id);
              uniqueIncluded.push(d);
            }
          });
        });
        var countSpan = document.createElement("span");
        countSpan.className = "tab-count";
        applyTabProgress(btn, countSpan, grp.label, readProgressFor(uniqueIncluded));
        btn.appendChild(labelSpan);
        btn.appendChild(countSpan);
        btn.addEventListener("click", function () {
          setSubjectMenuOpen(false);
          if (grp.entries.length) {
            switchDiscipline(grp.entries[0].id);
          }
        });
        els.disciplineTabs.appendChild(btn);
      });
    }

    if (els.subjectMenuPopover && !els.subjectMenuPopover.hidden) {
      renderSubjectMenuPopover();
    }
    renderSidebar();

    // On narrow screens the tab row scrolls sideways: keep the active tab visible.
    // (Set scrollLeft directly; scrollIntoView would also scroll the page.)
    var row = els.disciplineTabs;
    var activeTab = row.querySelector(".discipline-tab.is-active");
    if (activeTab && row.scrollWidth > row.clientWidth) {
      var offset =
        activeTab.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
      row.scrollLeft = Math.max(0, offset - (row.clientWidth - activeTab.offsetWidth) / 2);
    }
    requestAnimationFrame(syncTopbarOffset);
  }

  function updateViewMenuBadge() {
    var count = 0;
    if (state.lineageMode === "full") count += 1;
    if (state.statusFilter !== "all") count += 1;
    if (state.showCross) count += 1;
    if (state.showCore) count += 1;
    if (graph && graph.discipline.isComposite && !state.showBridges) count += 1;

    els.viewMenuBadge.hidden = count === 0;
    els.viewMenuBadge.textContent = String(count);
  }

  function renderDisciplineChrome() {
    var discipline = graph.discipline;
    var isComposite = Boolean(discipline.isComposite);

    els.pageTitle.textContent = discipline.title || discipline.name + " Genealogy";
    if (discipline.badge) {
      var titleBadge = document.createElement("span");
      titleBadge.className = "subject-badge subject-badge--title";
      titleBadge.textContent = discipline.badge;
      els.pageTitle.appendChild(titleBadge);
    }
    els.pageSubtitle.textContent = discipline.subtitle || "";
    document.title = discipline.name + " — Genealogy of Ideas";

    els.toggleBridges.hidden = !isComposite;
    els.toggleBridges.textContent = discipline.bridgeLabel || "Cross-Science Bridges";
    els.toggleBridges.setAttribute("aria-pressed", String(state.showBridges));
    els.lineageHintBridge.hidden = !isComposite;
    if (els.lineageHintAgainst) {
      var hasAgainst = false;
      graph.parents.forEach(function (list) {
        if (list.some(function (e) { return e.against; })) hasAgainst = true;
      });
      els.lineageHintAgainst.hidden = !hasAgainst;
    }
    if (els.lineageHintParallel) {
      var hasParallel = false;
      graph.parents.forEach(function (list) {
        if (list.some(function (e) { return e.kind === "parallel"; })) hasParallel = true;
      });
      els.lineageHintParallel.hidden = !hasParallel;
    }

    els.traditionFilters.innerHTML = "";
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-pill" + (state.tradition === "all" ? " is-active" : "");
    allBtn.dataset.tradition = "all";
    allBtn.textContent = "All";
    allBtn.addEventListener("click", function () {
      setTraditionFilter("all");
    });
    els.traditionFilters.appendChild(allBtn);

    (discipline.traditions || []).forEach(function (t) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (state.tradition === t.id ? " is-active" : "");
      btn.dataset.tradition = t.id;
      btn.style.setProperty("--tradition-color", t.color);

      var dot = document.createElement("span");
      dot.className = "dot";
      dot.style.setProperty("--tradition-color", t.color);

      btn.appendChild(dot);
      btn.appendChild(document.createTextNode(t.label));
      btn.addEventListener("click", function () {
        setTraditionFilter(t.id);
      });

      els.traditionFilters.appendChild(btn);
    });

    updateViewMenuBadge();
  }

  function renderEraJumpOptions() {
    els.eraJump.innerHTML = "";
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Jump to era...";
    els.eraJump.appendChild(placeholder);

    (graph.discipline.eras || []).forEach(function (era) {
      var hasBooks = graph.books.some(function (b) {
        return b.era === era.id;
      });
      if (!hasBooks) return;
      var opt = document.createElement("option");
      opt.value = era.id;
      opt.textContent = eraOptionLabel(era);
      els.eraJump.appendChild(opt);
    });
    renderEraStrip();
  }

  function scrollToEra(eraId) {
    var section = els.erasContainer.querySelector('.era-section[data-era="' + eraId + '"]');
    if (section) section.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  // One segment per era, as wide as its share of the entries. Marks the era on screen.
  function renderEraStrip() {
    if (!els.eraStrip) return;
    els.eraStrip.innerHTML = "";
    var counts = new Map();
    graph.books.forEach(function (b) {
      counts.set(b.era, (counts.get(b.era) || 0) + 1);
    });
    (graph.discipline.eras || []).forEach(function (era) {
      var count = counts.get(era.id);
      if (!count) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "era-seg";
      btn.dataset.era = era.id;
      btn.style.flexGrow = String(count);
      btn.title = eraOptionLabel(era) + " · " + count + (count === 1 ? " entry" : " entries");
      var label = document.createElement("span");
      label.className = "era-seg-label";
      label.textContent = era.label;
      var period = document.createElement("span");
      period.className = "era-seg-period";
      period.textContent = eraPeriod(era);
      btn.appendChild(label);
      btn.appendChild(period);
      btn.addEventListener("click", function () {
        scrollToEra(era.id);
      });
      els.eraStrip.appendChild(btn);
    });
  }

  var eraSpyRaf = null;
  function scheduleEraSpy() {
    if (eraSpyRaf) return;
    eraSpyRaf = requestAnimationFrame(function () {
      eraSpyRaf = null;
      updateEraSpy();
    });
  }

  function updateEraSpy() {
    if (!els.eraStrip || state.dashboardOpen || state.extraView) return;
    var bar = document.querySelector(".topbar");
    var line = (bar ? bar.getBoundingClientRect().bottom : 0) + 60;
    var current = null;
    els.erasContainer.querySelectorAll(".era-section").forEach(function (section) {
      if (!current || section.getBoundingClientRect().top <= line) current = section.dataset.era;
    });
    // The last era can be too short to ever reach the top of the window.
    var root = document.documentElement;
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 4) {
      var last = els.erasContainer.lastElementChild;
      if (last) current = last.dataset.era;
    }
    els.eraStrip.querySelectorAll(".era-seg").forEach(function (seg) {
      if (seg.dataset.era !== current) {
        seg.removeAttribute("aria-current");
        return;
      }
      if (seg.getAttribute("aria-current")) return;
      seg.setAttribute("aria-current", "true");
      // Bring the current era into the strip when it overflows, without moving the page.
      var strip = els.eraStrip;
      if (strip.scrollWidth > strip.clientWidth) {
        strip.scrollLeft = seg.offsetLeft - (strip.clientWidth - seg.offsetWidth) / 2;
      }
    });
  }

  // Some subject files name an era's date range `span` instead of `period`;
  // accept both so a misnamed field never blanks the era headers.
  function eraPeriod(era) {
    return era.period || era.span || "";
  }

  function eraOptionLabel(era) {
    var period = eraPeriod(era);
    return period ? era.label + " (" + period + ")" : era.label;
  }

  function setTraditionFilter(traditionId) {
    state.tradition = traditionId;
    var pills = els.traditionFilters.querySelectorAll(".filter-pill[data-tradition]");
    pills.forEach(function (p) {
      p.classList.toggle("is-active", p.dataset.tradition === traditionId);
    });
    updateHighlights();
  }

  function renderTree() {
    refreshStorageCaches();
    graph = buildGraph();
    cardElements.clear();
    layoutOrderIndex.clear();
    els.erasContainer.innerHTML = "";

    var discipline = graph.discipline;
    renderDisciplineTabs();
    renderDisciplineChrome();
    renderEraJumpOptions();

    (discipline.eras || []).forEach(function (era) {
      var eraBooks = graph.books.filter(function (b) {
        return b.era === era.id;
      });
      if (eraBooks.length === 0) return;

      var section = document.createElement("section");
      section.className = "era-section";
      section.dataset.era = era.id;

      var header = document.createElement("div");
      header.className = "era-header";

      var h2 = document.createElement("h2");
      h2.className = "era-title";
      h2.textContent = era.label;

      var period = document.createElement("span");
      period.className = "era-period";
      period.textContent = eraPeriod(era);

      header.appendChild(h2);
      header.appendChild(period);
      section.appendChild(header);

      if (discipline.rootSplit && discipline.rootSplit.eraId === era.id) {
        var splitRow = document.createElement("div");
        splitRow.className = "era-row--roots-split";

        var placedIds = new Set();
        var stacksByTradition = new Map();
        var splitColumns = discipline.rootSplit.columns || [];

        splitColumns.forEach(function (col, colIdx) {
          var colEl = document.createElement("div");
          colEl.className = "root-column";

          var labelEl = document.createElement("div");
          labelEl.className = "root-column-label";
          labelEl.textContent = col.label;
          applyTraditionCssVars(labelEl, col.tradition);

          var stackEl = document.createElement("div");
          stackEl.className = "root-column-stack";
          stacksByTradition.set(col.tradition, { stack: stackEl, idx: colIdx });

          (col.bookIds || []).forEach(function (bid) {
            var book = graph.byId.get(bid);
            if (!book) return;
            stackEl.appendChild(createBookCard(book));
            layoutOrderIndex.set(book.id, normalizedSlot(colIdx, splitColumns.length));
            placedIds.add(book.id);
          });

          colEl.appendChild(labelEl);
          colEl.appendChild(stackEl);
          splitRow.appendChild(colEl);
        });

        var fallbackStackInfo = Array.from(stacksByTradition.values())[0];
        eraBooks.forEach(function (b) {
          if (placedIds.has(b.id)) return;
          var targetInfo = stacksByTradition.get(b.tradition) || fallbackStackInfo;
          if (targetInfo) {
            targetInfo.stack.appendChild(createBookCard(b));
            layoutOrderIndex.set(b.id, normalizedSlot(targetInfo.idx, splitColumns.length));
          }
        });

        section.appendChild(splitRow);
      } else {
        var rows = computeEraRows(eraBooks);
        var rowsContainer = document.createElement("div");
        rowsContainer.className = "era-rows";

        rows.forEach(function (rowBooks) {
          var rowEl = document.createElement("div");
          rowEl.className = "era-row";
          rowBooks.forEach(function (book) {
            rowEl.appendChild(createBookCard(book));
          });
          rowsContainer.appendChild(rowEl);
        });

        section.appendChild(rowsContainer);
      }

      els.erasContainer.appendChild(section);
    });

    updateProgressBar();
    // Draws the edges and applies the highlights on the next frame.
    scheduleEdgeRedraw();
  }

  function scheduleEdgeRedraw() {
    if (edgeRafId) cancelAnimationFrame(edgeRafId);
    edgeRafId = requestAnimationFrame(function () {
      edgeRafId = null;
      drawEdges();
      updateHighlights();
      updateEraSpy();
    });
  }

  function createArrowMarker(defs, id, color) {
    var marker = document.createElementNS(SVG_NS, "marker");
    marker.setAttribute("id", id);
    marker.setAttribute("viewBox", "0 0 10 10");
    marker.setAttribute("refX", "8");
    marker.setAttribute("refY", "5");
    marker.setAttribute("markerWidth", "6");
    marker.setAttribute("markerHeight", "6");
    marker.setAttribute("orient", "auto-start-reverse");

    var path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", "M 0 1.5 L 9 5 L 0 8.5 z");
    path.setAttribute("fill", color);
    marker.appendChild(path);
    defs.appendChild(marker);
  }

  function drawEdges() {
    var svg = els.svg;
    var canvas = els.canvas;
    if (!svg || !canvas) return;

    // Collapse the edge layer before measuring, so its old size (from the previous
    // view, or from before a scrollbar appeared) cannot keep the canvas too wide.
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    els.treeVeil.style.width = "0";
    els.treeVeil.style.height = "0";
    els.svgActive.setAttribute("width", "0");
    els.svgActive.setAttribute("height", "0");
    var width = Math.max(canvas.scrollWidth, canvas.clientWidth);
    var height = Math.max(canvas.scrollHeight, canvas.clientHeight);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    els.treeVeil.style.width = width + "px";
    els.treeVeil.style.height = height + "px";
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.innerHTML = "";
    els.svgActive.innerHTML = "";
    ["width", "height", "viewBox"].forEach(function (name) {
      els.svgActive.setAttribute(name, svg.getAttribute(name));
    });
    edgeEntries = [];

    var defs = document.createElementNS(SVG_NS, "defs");
    createArrowMarker(defs, "arrow-default", "#b8b0a2");
    createArrowMarker(defs, "arrow-bridge", "#7c3aed");
    createArrowMarker(defs, "arrow-against", "#dc2626");
    createArrowMarker(defs, "arrow-ancestor", "#d97706");
    createArrowMarker(defs, "arrow-descendant", "#0d9488");
    createArrowMarker(defs, "arrow-core", "#7c3aed");
    createArrowMarker(defs, "arrow-path", "#db2777");
    svg.appendChild(defs);

    var canvasRect = canvas.getBoundingClientRect();
    var scrollLeft = canvas.scrollLeft;
    var scrollTop = canvas.scrollTop;

    // Measure every card before adding any path: mixing the two makes the
    // browser lay the page out again for each edge.
    var rects = new Map();
    cardElements.forEach(function (card, id) {
      rects.set(id, card.getBoundingClientRect());
    });
    var paths = document.createDocumentFragment();

    graph.books.forEach(function (child) {
      var cRect = rects.get(child.id);
      if (!cRect) return;
      var pList = graph.parents.get(child.id) || [];

      pList.forEach(function (edge, idx) {
        var pRect = rects.get(edge.id);
        if (!pRect) return;

        var x1 = pRect.left - canvasRect.left + scrollLeft + pRect.width / 2;
        var y1 = pRect.bottom - canvasRect.top + scrollTop;
        var x2 = cRect.left - canvasRect.left + scrollLeft + cRect.width / 2;
        var y2 = cRect.top - canvasRect.top + scrollTop - 3;

        if (pList.length > 1) {
          var spread = (idx - (pList.length - 1) / 2) * 12;
          x2 += spread;
        }

        var dy = Math.max(32, Math.abs(y2 - y1) * 0.48);
        var cx1 = x1;
        var cy1 = y1 + dy;
        var cx2 = x2;
        var cy2 = y2 - dy;

        if (edge.cross || edge.bridge) {
          var bow = x1 <= x2 ? -32 : 32;
          cx1 += bow;
          cx2 += bow * 0.5;
        }

        var d =
          "M " +
          x1.toFixed(1) +
          " " +
          y1.toFixed(1) +
          " C " +
          cx1.toFixed(1) +
          " " +
          cy1.toFixed(1) +
          ", " +
          cx2.toFixed(1) +
          " " +
          cy2.toFixed(1) +
          ", " +
          x2.toFixed(1) +
          " " +
          y2.toFixed(1);

        var path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        var edgeTypeClass = edge.bridge
          ? "edge--bridge"
          : edge.cross
          ? "edge--cross"
          : "edge--primary";
        path.setAttribute(
          "class",
          "edge " + edgeTypeClass + (edge.kind === "parallel" ? " edge--parallel" : "") + (edge.against ? " edge--against" : "")
        );
        path.setAttribute(
          "marker-end",
          edge.against ? "url(#arrow-against)" : edge.bridge ? "url(#arrow-bridge)" : "url(#arrow-default)"
        );
        paths.appendChild(path);

        edgeEntries.push({
          from: edge.id,
          to: child.id,
          cross: edge.cross,
          bridge: edge.bridge,
          against: edge.against,
          el: path,
          baseClass: path.getAttribute("class"),
          classes: null,
          raised: false,
          marker: null,
        });
      });
    });
    svg.appendChild(paths);
  }

  function updateHighlights() {
    var focusId = state.selectedId || state.hoveredId;
    var lineage = getLineage(focusId, state.lineageMode);
    var coreSet = new Set(graph.discipline.corePath || []);

    // A Path Finder chain stays lit until it is cleared; a selected or hovered
    // card takes over the highlighting while it has focus.
    var pathSet = null;
    var pathPairs = null;
    if (state.pathIds && !focusId) {
      pathSet = new Set(state.pathIds);
      pathPairs = new Set();
      for (var pi = 0; pi + 1 < state.pathIds.length; pi += 1) {
        pathPairs.add(state.pathIds[pi] + ">" + state.pathIds[pi + 1]);
        pathPairs.add(state.pathIds[pi + 1] + ">" + state.pathIds[pi]);
      }
    }

    // One veil over the tree does the dimming; only the lit cards and edges change.
    var hasFocus = Boolean(focusId || pathSet);
    els.canvas.classList.toggle("has-focus", hasFocus);
    els.canvas.classList.toggle("show-cross", state.showCross);
    els.canvas.classList.toggle("hide-bridges", !state.showBridges);
    els.clearSelection.hidden = !state.selectedId && !state.pathIds;
    els.lineageHint.hidden = !focusId || state.dashboardOpen;
    updatePathBanner();
    renderActiveFilterBar();

    cardElements.forEach(function (card, id) {
      var book = graph.byId.get(id);
      var visible = matchesFilters(book);
      card.classList.toggle("is-filter-hidden", !visible);

      var isSelected = id === focusId;
      var isAncestor = lineage.ancestors.has(id);
      var isDescendant = lineage.descendants.has(id);
      var isCore = state.showCore && coreSet.has(id);
      var onPath = Boolean(pathSet && pathSet.has(id));

      card.classList.toggle("is-selected", isSelected);
      card.classList.toggle("is-ancestor", isAncestor);
      card.classList.toggle("is-descendant", isDescendant);
      card.classList.toggle("is-core", isCore && !isSelected);
      card.classList.toggle("is-on-path", onPath);
    });

    // Built once per pass (not once per edge) for Full Lineage mode.
    var upSet = null;
    var downSet = null;
    if (focusId && state.lineageMode !== "direct") {
      upSet = new Set(lineage.ancestors);
      upSet.add(focusId);
      downSet = new Set(lineage.descendants);
      downSet.add(focusId);
    }

    edgeEntries.forEach(function (entry) {
      var el = entry.el;
      var isAncestorEdge = false;
      var isDescendantEdge = false;
      var bridgeHidden = entry.bridge && !state.showBridges;
      var isCoreEdge =
        state.showCore && !bridgeHidden && coreSet.has(entry.from) && coreSet.has(entry.to);

      if (focusId && !bridgeHidden) {
        if (state.lineageMode === "direct") {
          isAncestorEdge = entry.to === focusId;
          isDescendantEdge = entry.from === focusId;
        } else {
          isAncestorEdge =
            upSet.has(entry.from) && upSet.has(entry.to) && entry.from !== focusId;
          isDescendantEdge =
            downSet.has(entry.from) && downSet.has(entry.to) && entry.to !== focusId;
        }
      }

      var isPathEdge = Boolean(pathPairs && pathPairs.has(entry.from + ">" + entry.to));

      var activeEdge = isAncestorEdge || isDescendantEdge || isPathEdge;
      // A link type switched off in the View menu stays invisible unless it
      // belongs to the focus. Bridges answer to the Bridges toggle alone.
      var crossHidden = entry.cross && !entry.bridge && !state.showCross;
      var suppressed = !activeEdge && !isCoreEdge && (bridgeHidden || crossHidden);

      var classes = entry.baseClass;
      if (isAncestorEdge) classes += " edge--ancestor";
      if (isDescendantEdge) classes += " edge--descendant";
      if (isCoreEdge && !isAncestorEdge && !isDescendantEdge) classes += " edge--core";
      if (isPathEdge) classes += " edge--path";
      if (suppressed) classes += " edge--suppressed";
      if (entry.classes !== classes) {
        entry.classes = classes;
        el.setAttribute("class", classes);
      }

      // Lit edges move to the layer above the veil.
      var raised = hasFocus && (activeEdge || isCoreEdge);
      if (entry.raised !== raised) {
        entry.raised = raised;
        (raised ? els.svgActive : els.svg).appendChild(el);
      }

      var marker = "default";
      if (isPathEdge) marker = "path";
      else if (isAncestorEdge) marker = "ancestor";
      else if (isDescendantEdge) marker = "descendant";
      else if (isCoreEdge) marker = "core";
      else if (entry.against) marker = "against";
      else if (entry.bridge) marker = "bridge";
      if (entry.marker !== marker) {
        entry.marker = marker;
        el.setAttribute("marker-end", "url(#arrow-" + marker + ")");
      }
    });
  }

  function updateProgressBar() {
    var total = graph.books.length;
    var readCount = 0;
    var readingCount = 0;
    graph.books.forEach(function (b) {
      var st = getBookProgress(b.id).status;
      if (st === "read") readCount += 1;
      if (st === "reading") readingCount += 1;
    });

    els.progressSummary.textContent = readCount + " / " + total + " read";
    els.progressReading.textContent = readingCount > 0 ? readingCount + " reading" : "";
    var pct = total > 0 ? Math.round((readCount / total) * 100) : 0;
    els.progressFill.style.width = pct + "%";
  }

  function formatTraditionLabel(traditionId) {
    var t = graph.traditionMap.get(traditionId);
    return t ? t.label : traditionId || "General";
  }

  function formatRootsTrace(bookId) {
    var roots = graph.rootMemo.get(bookId) || new Set();
    if (graph.hasRootTracing) {
      var parts = [];
      (graph.discipline.traditions || []).forEach(function (t) {
        if (roots.has(t.id)) parts.push(t.label);
      });
      return parts.length > 0 ? parts.join(" + ") : "Independent";
    }

    var rootNames = [];
    roots.forEach(function (rid) {
      var rBook = graph.byId.get(rid);
      if (rBook) rootNames.push(rBook.author);
    });
    return rootNames.length > 0 ? rootNames.join(" + ") : "Independent";
  }

  function selectAndScrollTo(bookId, openPopup) {
    showTree();
    if (!graph.byId.has(bookId)) return;
    state.selectedId = bookId;
    if (openPopup) state.inspectorOpen = true;
    updateHighlights();
    syncHashToState();
    var card = cardElements.get(bookId);
    if (card) {
      card.scrollIntoView({ behavior: scrollBehavior(), block: "center", inline: "center" });
    }
    if (state.inspectorOpen) {
      renderInspector();
      focusInspector();
    } else {
      requestAnimationFrame(function () {
        openCardMiniMenu(bookId, null);
      });
    }
  }

  // Same width as the phone rules in styles.css, where details fill the screen.
  function isPhone() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  function closeCardMiniMenu() {
    if (!els.cardMiniMenu) return;
    els.cardMiniMenu.hidden = true;
    els.cardMiniMenu.innerHTML = "";
    state.miniMenuBookId = null;
  }

  function openCardMiniMenu(bookId, anchorPoint) {
    if (!els.cardMiniMenu || !graph || !graph.byId.has(bookId)) return;
    var book = graph.byId.get(bookId);
    state.miniMenuBookId = bookId;
    els.cardMiniMenu.innerHTML = "";

    var head = document.createElement("div");
    head.className = "mini-menu-head";
    var titleEl = document.createElement("div");
    titleEl.className = "mini-menu-title";
    titleEl.textContent = book.title;
    var metaEl = document.createElement("div");
    metaEl.className = "mini-menu-meta";
    metaEl.textContent = book.author + " · " + book.year;
    head.appendChild(titleEl);
    head.appendChild(metaEl);
    els.cardMiniMenu.appendChild(head);

    function addMenuBtn(label, extraClass, onClick) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-menu-item" + (extraClass ? " " + extraClass : "");
      btn.textContent = label;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        onClick(btn);
      });
      els.cardMiniMenu.appendChild(btn);
      return btn;
    }

    if (isPhone()) {
      addMenuBtn("Open details", "mini-menu-item--primary", function () {
        openInspector(book.id, "docked");
      });
    } else {
      addMenuBtn("Open Details (90% popup)", "mini-menu-item--primary", function () {
        openInspector(book.id, "popup");
      });

      addMenuBtn("Open Compact Window", "", function () {
        openInspector(book.id, "compact");
      });

      addMenuBtn("Open Docked Right Panel", "", function () {
        openInspector(book.id, "docked");
      });
    }

    addMenuBtn(
      state.lineageMode === "full" ? "Show Direct Replies Only" : "Show Full Lineage Path",
      "",
      function (btn) {
        state.lineageMode = state.lineageMode === "full" ? "direct" : "full";
        els.modeDirect.classList.toggle("is-active", state.lineageMode === "direct");
        els.modeFull.classList.toggle("is-active", state.lineageMode === "full");
        updateViewMenuBadge();
        updateHighlights();
        btn.textContent =
          state.lineageMode === "full" ? "Show Direct Replies Only" : "Show Full Lineage Path";
      }
    );

    addMenuBtn("Find a path from here…", "", function () {
      closeCardMiniMenu();
      openPathFinder(book.id);
    });

    addMenuBtn("Copy link", "", function (btn) {
      var url = entryUrl(state.disciplineId, book.id);
      copyText(url, function (ok) {
        if (ok) btn.textContent = "Link copied ✓";
        else window.prompt("Copy this link:", url);
      });
    });

    var sep1 = document.createElement("div");
    sep1.className = "mini-menu-sep";
    els.cardMiniMenu.appendChild(sep1);

    var prog = getBookProgress(book.id);
    var statusRow = document.createElement("div");
    statusRow.className = "mini-menu-status";
    ["unread", "reading", "read"].forEach(function (st) {
      var sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.className = "mini-status-btn" + (prog.status === st ? " is-active" : "");
      sBtn.textContent = st.charAt(0).toUpperCase() + st.slice(1);
      sBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        setBookProgress(book.id, { status: st });
        updateCardStatusIndicator(book.id, st);
        updateProgressBar();
        renderDisciplineTabs();
        updateHighlights();
        Array.prototype.forEach.call(statusRow.children, function (el) {
          el.classList.toggle("is-active", el === sBtn);
        });
        if (state.inspectorOpen) renderInspector();
      });
      statusRow.appendChild(sBtn);
    });
    els.cardMiniMenu.appendChild(statusRow);

    var sep2 = document.createElement("div");
    sep2.className = "mini-menu-sep";
    els.cardMiniMenu.appendChild(sep2);

    addMenuBtn("Clear selection", "", function () {
      state.selectedId = null;
      state.inspectorOpen = false;
      closeCardMiniMenu();
      updateHighlights();
      renderInspector();
    });

    els.cardMiniMenu.hidden = false;

    var menuRect = els.cardMiniMenu.getBoundingClientRect();
    var mw = menuRect.width || 256;
    var mh = menuRect.height || 260;
    var x;
    var y;
    if (anchorPoint) {
      x = anchorPoint.x + 8;
      y = anchorPoint.y + 8;
    } else {
      var card = cardElements.get(book.id);
      if (card) {
        var r = card.getBoundingClientRect();
        x = r.right + 10;
        if (x + mw > window.innerWidth - 12) {
          x = r.left - mw - 10;
        }
        if (x < 12) {
          x = r.left;
        }
        y = r.top;
      } else {
        x = (window.innerWidth - mw) / 2;
        y = (window.innerHeight - mh) / 2;
      }
    }
    x = Math.max(10, Math.min(x, window.innerWidth - mw - 10));
    y = Math.max(10, Math.min(y, window.innerHeight - mh - 10));
    els.cardMiniMenu.style.left = Math.round(x) + "px";
    els.cardMiniMenu.style.top = Math.round(y) + "px";
  }

  function applyInspectorWindowPosition() {
    var container = els.inspector;
    if (!container) return;
    if (state.inspectorMode !== "compact") {
      container.style.left = "";
      container.style.top = "";
      container.style.width = "";
      container.style.height = "";
      return;
    }
    var w = Math.min(400, Math.round(window.innerWidth * 0.92));
    var h = Math.min(520, Math.round(window.innerHeight * 0.78));
    if (!state.inspectorPos) {
      state.inspectorPos = {
        left: Math.max(16, window.innerWidth - w - 24),
        top: Math.max(64, window.innerHeight - h - 24),
      };
    }
    var left = Math.max(8, Math.min(state.inspectorPos.left, window.innerWidth - 120));
    var top = Math.max(8, Math.min(state.inspectorPos.top, window.innerHeight - 60));
    state.inspectorPos = { left: left, top: top };
    container.style.left = Math.round(left) + "px";
    container.style.top = Math.round(top) + "px";
  }

  function setInspectorMode(mode) {
    state.inspectorMode = mode || "popup";
    if (state.inspectorMode !== "compact") {
      state.inspectorPos = null;
    }
    renderInspector();
  }

  function openInspector(bookId, mode) {
    if (!graph || !graph.byId.has(bookId)) return;
    closeCardMiniMenu();
    state.selectedId = bookId;
    state.inspectorOpen = true;
    state.inspectorMode = mode || "popup";
    updateHighlights();
    renderInspector();
    focusInspector();
  }

  function attachInspectorDrag(winbar) {
    if (!winbar) return;
    winbar.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || isPhone()) return;
      if (e.target.closest("button")) return;
      e.preventDefault();
      var container = els.inspector;
      if (state.inspectorMode !== "compact") {
        var w = Math.min(400, Math.round(window.innerWidth * 0.92));
        state.inspectorMode = "compact";
        state.inspectorPos = {
          left: Math.max(8, Math.min(e.clientX - w / 2, window.innerWidth - w - 8)),
          top: Math.max(8, e.clientY - 18),
        };
        container.classList.remove("is-docked");
        container.classList.add("is-compact");
        if (els.appShell) els.appShell.classList.remove("is-inspector-docked");
        if (els.inspectorBackdrop) els.inspectorBackdrop.hidden = true;
        applyInspectorWindowPosition();
        renderInspectorWinbarActions(container.querySelector(".inspector-winbar-actions"));
        var lbl = container.querySelector(".inspector-win-label");
        if (lbl) lbl.textContent = "Compact";
        setTimeout(function () {
          scheduleEdgeRedraw();
          syncTopbarOffset();
        }, 200);
      }
      var rect = container.getBoundingClientRect();
      var offsetX = e.clientX - rect.left;
      var offsetY = e.clientY - rect.top;
      container.classList.add("is-dragging");

      function onMove(ev) {
        var nextLeft = Math.max(8, Math.min(ev.clientX - offsetX, window.innerWidth - 100));
        var nextTop = Math.max(8, Math.min(ev.clientY - offsetY, window.innerHeight - 48));
        state.inspectorPos = { left: nextLeft, top: nextTop };
        container.style.left = Math.round(nextLeft) + "px";
        container.style.top = Math.round(nextTop) + "px";
      }

      function onUp() {
        container.classList.remove("is-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  // Move keyboard focus into the window when it opens, so Tab continues there.
  function focusInspector() {
    var title = els.inspector.querySelector(".inspector-title");
    if (title) {
      try {
        title.focus({ preventScroll: true });
      } catch (_) {
        title.focus();
      }
    }
  }

  function closeInspector(clearSelection) {
    if (!state.inspectorOpen && (!clearSelection || !state.selectedId)) return;
    var closingId = state.selectedId;
    var focusWasInside = els.inspector.contains(document.activeElement);
    state.inspectorOpen = false;
    if (clearSelection) {
      state.selectedId = null;
      closeCardMiniMenu();
    }
    updateHighlights();
    renderInspector();
    // Hand focus back to the card the window was opened from.
    if (focusWasInside && closingId) {
      var card = cardElements.get(closingId);
      if (card) {
        try {
          card.focus({ preventScroll: true });
        } catch (_) {
          card.focus();
        }
      }
    }
  }

  function renderRelationSection(title, items) {
    var sec = document.createElement("div");
    sec.className = "inspector-section";

    var heading = document.createElement("h3");
    heading.textContent = title + " (" + items.length + ")";
    sec.appendChild(heading);

    if (items.length === 0) {
      var empty = document.createElement("p");
      empty.className = "relation-note";
      empty.textContent = "None in current view.";
      sec.appendChild(empty);
      return sec;
    }

    var list = document.createElement("ul");
    list.className = "relation-list";

    items.forEach(function (rel) {
      var target = graph.byId.get(rel.id);
      if (!target) return;

      var li = document.createElement("li");
      li.className = "relation-item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "relation-link";

      var nameSpan = document.createElement("span");
      nameSpan.textContent = target.author + " — " + target.title;

      var yearSpan = document.createElement("span");
      yearSpan.className = "relation-year";
      yearSpan.textContent = target.year;

      btn.appendChild(nameSpan);
      btn.appendChild(yearSpan);
      btn.addEventListener("click", function () {
        selectAndScrollTo(target.id);
      });

      li.appendChild(btn);

      if (rel.note || rel.bridge || rel.kind || rel.against) {
        var note = document.createElement("p");
        note.className = "relation-note";
        if (rel.bridge) {
          var tag = document.createElement("span");
          tag.className = "cross-science-tag";
          tag.textContent = target._sourceDisciplineShortName || "Cross-Tradition";
          note.appendChild(tag);
        }
        if (rel.against) note.appendChild(makeAgainstTag());
        if (rel.kind && LINK_KIND_LABELS[rel.kind]) {
          var kindTag = document.createElement("span");
          kindTag.className = "link-kind-tag link-kind-tag--" + rel.kind;
          kindTag.textContent = LINK_KIND_LABELS[rel.kind];
          kindTag.title = LINK_KIND_TITLES[rel.kind];
          note.appendChild(kindTag);
        }
        if (rel.note) {
          note.appendChild(document.createTextNode(rel.note));
        }
        li.appendChild(note);
      }

      list.appendChild(li);
    });

    sec.appendChild(list);
    return sec;
  }

  function makeAgainstTag() {
    var tag = document.createElement("span");
    tag.className = "link-kind-tag link-kind-tag--against";
    tag.textContent = "Argues against";
    tag.title = "The later work argues against the earlier one";
    return tag;
  }

  function findExternalScienceConnections(bookId) {
    var includedIds = new Set(
      getIncludedDisciplinesForView(state.disciplineId).map(function (d) {
        return d.id;
      })
    );
    var allDiscBooks = new Map();
    DISCIPLINES.forEach(function (d) {
      getAllBooksForDiscipline(d).forEach(function (b) {
        allDiscBooks.set(b.id, { book: b, discipline: d });
      });
    });

    var links = [];
    CROSS_LINKS.forEach(function (link) {
      if (!link) return;
      if (link.from === bookId && allDiscBooks.has(link.to)) {
        var toInfo = allDiscBooks.get(link.to);
        if (!includedIds.has(toInfo.discipline.id)) {
          links.push({
            direction: "Influences",
            note: link.note,
            target: toInfo.book,
            discipline: toInfo.discipline,
          });
        }
      } else if (link.to === bookId && allDiscBooks.has(link.from)) {
        var fromInfo = allDiscBooks.get(link.from);
        if (!includedIds.has(fromInfo.discipline.id)) {
          links.push({
            direction: "Replies to",
            note: link.note,
            target: fromInfo.book,
            discipline: fromInfo.discipline,
          });
        }
      }
    });
    return links;
  }

  function renderCrossScienceInspectorSection(book) {
    var links = findExternalScienceConnections(book.id);
    if (links.length === 0) return null;

    var sec = document.createElement("div");
    sec.className = "inspector-section";

    var heading = document.createElement("h3");
    heading.textContent = "Also Connected in Other Subjects (" + links.length + ")";
    sec.appendChild(heading);

    var list = document.createElement("ul");
    list.className = "relation-list";

    links.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "relation-item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "relation-link";

      var nameSpan = document.createElement("span");
      nameSpan.textContent = item.target.author + " — " + item.target.title;

      var yearSpan = document.createElement("span");
      yearSpan.className = "relation-year";
      yearSpan.textContent = item.target.year;

      btn.appendChild(nameSpan);
      btn.appendChild(yearSpan);
      btn.addEventListener("click", function () {
        switchDiscipline(item.discipline.id, item.target.id);
      });

      li.appendChild(btn);

      var note = document.createElement("p");
      note.className = "relation-note";
      var tag = document.createElement("span");
      tag.className = "cross-science-tag";
      tag.textContent = item.direction + " · " + item.discipline.name;
      note.appendChild(tag);
      if (isAgainst(book.id, item.target.id) || isAgainst(item.target.id, book.id)) note.appendChild(makeAgainstTag());
      if (item.note) {
        note.appendChild(document.createTextNode(item.note));
      }
      li.appendChild(note);
      list.appendChild(li);
    });

    sec.appendChild(list);

    var viewAllBtn = document.createElement("button");
    viewAllBtn.type = "button";
    viewAllBtn.className = "btn-secondary";
    viewAllBtn.style.marginTop = "10px";
    viewAllBtn.style.width = "100%";
    viewAllBtn.textContent = "View this bridge in ALL";
    viewAllBtn.addEventListener("click", function () {
      switchDiscipline("all", book.id);
    });
    sec.appendChild(viewAllBtn);

    return sec;
  }

  function makeSection(title) {
    var sec = document.createElement("div");
    sec.className = "inspector-section";
    var heading = document.createElement("h3");
    heading.textContent = title;
    sec.appendChild(heading);
    return sec;
  }

  // Core ideas (src/data/ideas.js) this work belongs to; each opens its river.
  function renderIdeasSection(book) {
    var ideas = ((window.GenealogyIdeas || {}).ideas || []).filter(function (idea) {
      return idea.works.some(function (w) {
        return w.id === book.id;
      });
    });
    if (!ideas.length) return null;
    var sec = makeSection("Core ideas");
    var chips = document.createElement("div");
    chips.className = "external-chips";
    ideas.forEach(function (idea) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "external-chip idea-chip";
      btn.textContent = idea.label;
      btn.title = idea.works.find(function (w) {
        return w.id === book.id;
      }).note;
      btn.addEventListener("click", function () {
        var view = extraViews.get("rivers");
        if (!view) return;
        openExtraView("rivers");
        if (view.show) view.show(idea.id);
      });
      chips.appendChild(btn);
    });
    sec.appendChild(chips);
    return sec;
  }

  // Free full texts on Project Gutenberg: { entryId: [[number, title]] }.
  var TEXTS = window.GenealogyTexts || {};

  function renderTextsSection(book) {
    var list = Object.prototype.hasOwnProperty.call(TEXTS, book.id) ? TEXTS[book.id] : null;
    if (!list) return null;
    var sec = makeSection("Read it free");
    var ul = document.createElement("ul");
    ul.className = "source-list";
    list.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "https://www.gutenberg.org/ebooks/" + item[0];
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item[1];
      li.appendChild(a);
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    var hint = document.createElement("p");
    hint.className = "source-hint";
    hint.textContent = "Full text on Project Gutenberg, often in an older translation. Outside the US, check your local copyright rules.";
    sec.appendChild(hint);
    return sec;
  }

  // First year in a date such as "c. 380 – 347 BC", "5th c. BC" or "1813"; null if there is none.
  function firstYear(text) {
    var m = /(\d+)(?:st|nd|rd|th)\b/.exec(text) || /\d+/.exec(text);
    if (!m) return null;
    var bc = /BC/.test(text) && !/AD|CE\b/.test(text.slice(0, m.index).replace(/BCE/g, ""));
    if (m[1]) return bc ? -(m[1] * 100 - 50) : m[1] * 100 - 50;
    var year = Number(m[0]);
    if (year < 100 && !bc && !/AD/.test(text)) return null;
    return bc ? -year : year;
  }

  function distanceKm(a, b) {
    var r = Math.PI / 180;
    var h = Math.pow(Math.sin((b[0] - a[0]) * r / 2), 2) +
      Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.pow(Math.sin((b[1] - a[1]) * r / 2), 2);
    return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // What was being written far away in the same years. Being contemporary proves no contact.
  function renderMeanwhileSection(book) {
    var here = PLACES[book.id];
    var year = firstYear(book.year || "");
    if (!here || year === null) return null;
    var span = year < 0 ? 60 : year < 1500 ? 40 : year < 1900 ? 12 : 4;
    var found = [];
    DISCIPLINES.forEach(function (disc) {
      getAllBooksForDiscipline(disc).forEach(function (other) {
        var there = PLACES[other.id];
        var when = there && firstYear(other.year || "");
        if (!there || when === null || Math.abs(when - year) > span || distanceKm(here, there) < 3000) return;
        found.push({ book: other, disc: disc, place: there, // An exact year beats "17th century"
          gap: Math.abs(when - year) + (/\d(st|nd|rd|th)\b/.test(other.year) ? span : 0) });
      });
    });
    found.sort(function (a, b) { return a.gap - b.gap; });
    var picked = [];
    found.forEach(function (f) {
      if (picked.length < 3 && picked.every(function (p) {
        return p.disc !== f.disc && p.book.author !== f.book.author && distanceKm(p.place, f.place) > 1500;
      })) picked.push(f);
    });
    if (!picked.length) return null;
    var sec = makeSection("Meanwhile, elsewhere");
    var list = document.createElement("ul");
    list.className = "relation-list";
    picked.forEach(function (f) {
      var li = document.createElement("li");
      li.className = "relation-item";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "relation-link";
      var name = document.createElement("span");
      name.textContent = f.book.author + " — " + f.book.title;
      var when = document.createElement("span");
      when.className = "relation-year";
      when.textContent = f.book.year;
      btn.appendChild(name);
      btn.appendChild(when);
      btn.addEventListener("click", function () {
        switchDiscipline(f.disc.id, f.book.id);
      });
      li.appendChild(btn);
      var note = document.createElement("p");
      note.className = "relation-note";
      note.textContent = f.place[2] + " · " + f.disc.name;
      li.appendChild(note);
      list.appendChild(li);
    });
    sec.appendChild(list);
    var hint = document.createElement("p");
    hint.className = "source-hint";
    hint.textContent = "Written at about the same time, far away. That alone does not mean they knew of each other.";
    sec.appendChild(hint);
    return sec;
  }

  function renderSourcesSection(book) {
    var list = Object.prototype.hasOwnProperty.call(SOURCES, book.id) ? SOURCES[book.id] : null;
    if (!list) return null;
    var sec = makeSection("Read about it");
    var ul = document.createElement("ul");
    ul.className = "source-list";
    list.forEach(function (src) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = src.u;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = src.t;
      li.appendChild(a);
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    var hint = document.createElement("p");
    hint.className = "source-hint";
    hint.textContent =
      "Background on the work or its author. The links between works are this collection's own reading.";
    sec.appendChild(hint);
    return sec;
  }

  function renderInspectorWinbarActions(winActions) {
    if (!winActions) return;
    winActions.innerHTML = "";

    function makeModeBtn(label, title, targetMode) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn-secondary inspector-size-btn";
      b.textContent = label;
      b.title = title;
      b.addEventListener("click", function () {
        setInspectorMode(targetMode);
      });
      winActions.appendChild(b);
    }

    if (state.inspectorMode !== "compact") {
      makeModeBtn("⤡ Compact", "Shrink into a small draggable window", "compact");
    }
    if (state.inspectorMode !== "docked") {
      makeModeBtn("◫ Dock Right", "Dock as a right-hand side panel", "docked");
    }
    if (state.inspectorMode !== "popup") {
      makeModeBtn("⤢ 90% Popup", "Expand to 90% floating popup", "popup");
    }

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "inspector-close";
    closeBtn.setAttribute("aria-label", "Close details panel");
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", function () {
      closeInspector(false);
    });
    winActions.appendChild(closeBtn);
  }

  function renderInspector() {
    var container = els.inspector;
    container.innerHTML = "";

    var book = state.inspectorOpen && state.selectedId ? graph.byId.get(state.selectedId) : null;
    if (!book) {
      var wasDocked = els.appShell && els.appShell.classList.contains("is-inspector-docked");
      container.classList.remove("is-open", "is-compact", "is-docked");
      container.setAttribute("aria-hidden", "true");
      if (els.inspectorBackdrop) els.inspectorBackdrop.hidden = true;
      if (els.workspace) els.workspace.classList.remove("has-inspector");
      if (els.appShell) els.appShell.classList.remove("is-inspector-docked");
      syncHashToState();
      if (wasDocked) {
        setTimeout(function () {
          scheduleEdgeRedraw();
          syncTopbarOffset();
        }, 200);
      }
      return;
    }
    syncHashToState();

    var isDocked = state.inspectorMode === "docked";
    var dockedChanged =
      els.appShell && els.appShell.classList.contains("is-inspector-docked") !== isDocked;
    container.classList.add("is-open");
    container.classList.toggle("is-compact", state.inspectorMode === "compact");
    container.classList.toggle("is-docked", isDocked);
    container.setAttribute("aria-hidden", "false");
    if (els.appShell) els.appShell.classList.toggle("is-inspector-docked", isDocked);
    if (els.inspectorBackdrop) {
      els.inspectorBackdrop.hidden = state.inspectorMode !== "popup";
    }
    applyInspectorWindowPosition();
    if (dockedChanged) {
      setTimeout(function () {
        scheduleEdgeRedraw();
        syncTopbarOffset();
      }, 200);
    }

    var winbar = document.createElement("div");
    winbar.className = "inspector-winbar";
    var winLeft = document.createElement("div");
    winLeft.className = "inspector-winbar-left";
    var grip = document.createElement("span");
    grip.className = "inspector-grip";
    grip.setAttribute("aria-hidden", "true");
    grip.textContent = "⋮⋮";
    var winLabel = document.createElement("span");
    winLabel.className = "inspector-win-label";
    winLabel.textContent =
      isPhone()
        ? "Details"
        : state.inspectorMode === "compact"
        ? "Compact"
        : state.inspectorMode === "docked"
        ? "Docked"
        : "Details";
    winLeft.appendChild(grip);
    winLeft.appendChild(winLabel);
    winbar.title = "Drag to move. A compact window also resizes from its corner.";

    var winActions = document.createElement("div");
    winActions.className = "inspector-winbar-actions";
    renderInspectorWinbarActions(winActions);

    winbar.appendChild(winLeft);
    winbar.appendChild(winActions);
    attachInspectorDrag(winbar);
    container.appendChild(winbar);

    var scrollWrap = document.createElement("div");
    scrollWrap.className = "inspector-scroll";

    var grid = document.createElement("div");
    grid.className = "inspector-grid";

    var leftCol = document.createElement("div");
    leftCol.className = "inspector-col";
    var rightCol = document.createElement("div");
    rightCol.className = "inspector-col";

    var eraObj = (graph.discipline.eras || []).find(function (e) {
      return e.id === book.era;
    });

    var topbar = document.createElement("div");
    topbar.className = "inspector-topbar";

    var kicker = document.createElement("div");
    kicker.className = "inspector-kicker";

    var tradBadge = document.createElement("span");
    tradBadge.className = "tradition-badge";
    tradBadge.textContent = formatTraditionLabel(book.tradition);
    applyTraditionCssVars(tradBadge, book.tradition);

    var eraSpan = document.createElement("span");
    eraSpan.textContent = (eraObj ? eraObj.label : book.era) + " · " + book.year;

    kicker.appendChild(tradBadge);
    kicker.appendChild(eraSpan);
    topbar.appendChild(kicker);

    var titleEl = document.createElement("h2");
    titleEl.className = "inspector-title";
    titleEl.id = "inspector-title";
    titleEl.tabIndex = -1;
    titleEl.textContent = book.title;

    var authorEl = document.createElement("div");
    authorEl.className = "inspector-author";
    authorEl.textContent = book.author + " · Traces to: " + formatRootsTrace(book.id);

    var summaryEl = document.createElement("p");
    summaryEl.className = "inspector-summary";
    summaryEl.textContent = book.summary || book.tagline;

    var actions = document.createElement("div");
    actions.className = "inspector-actions";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn-secondary btn-small";
    copyBtn.textContent = "Copy link";
    copyBtn.title = "Copy a link that opens this entry";
    copyBtn.addEventListener("click", function () {
      var url = entryUrl(state.disciplineId, book.id);
      copyText(url, function (ok) {
        if (ok) {
          copyBtn.textContent = "Link copied";
        } else {
          window.prompt("Copy this link:", url);
        }
      });
    });

    var pathBtn = document.createElement("button");
    pathBtn.type = "button";
    pathBtn.className = "btn-secondary btn-small";
    pathBtn.textContent = "Find a path from here";
    pathBtn.title = "Find the chain of replies between this entry and another one, in any subject";
    pathBtn.addEventListener("click", function () {
      closeInspector(false);
      openPathFinder(book.id);
    });

    actions.appendChild(copyBtn);
    actions.appendChild(pathBtn);

    leftCol.appendChild(topbar);
    leftCol.appendChild(titleEl);
    leftCol.appendChild(authorEl);
    leftCol.appendChild(actions);
    leftCol.appendChild(summaryEl);

    var trackerSec = document.createElement("div");
    trackerSec.className = "inspector-section";
    var trackerHeading = document.createElement("h3");
    trackerHeading.textContent = "Reading Tracker";
    trackerSec.appendChild(trackerHeading);

    var prog = getBookProgress(book.id);
    var statusGroup = document.createElement("div");
    statusGroup.className = "status-group";

    ["unread", "reading", "read"].forEach(function (st) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "status-btn" + (prog.status === st ? " is-active" : "");
      btn.dataset.status = st;
      btn.textContent = st.charAt(0).toUpperCase() + st.slice(1);
      btn.addEventListener("click", function () {
        setBookProgress(book.id, { status: st });
        updateCardStatusIndicator(book.id, st);
        updateProgressBar();
        renderDisciplineTabs();
        updateHighlights();
        renderInspector();
      });
      statusGroup.appendChild(btn);
    });

    trackerSec.appendChild(statusGroup);

    var notesLabel = document.createElement("h3");
    notesLabel.textContent = "Personal Notes";
    notesLabel.style.marginTop = "14px";
    trackerSec.appendChild(notesLabel);

    var textarea = document.createElement("textarea");
    textarea.className = "notes-box";
    textarea.placeholder = "Jot down key quotes, arguments, or questions...";
    textarea.value = prog.notes;

    var savedHint = document.createElement("div");
    savedHint.className = "notes-saved";
    savedHint.textContent = prog.notes ? "Saved" : "";

    textarea.addEventListener("input", function () {
      savedHint.textContent = setBookProgress(book.id, { notes: textarea.value })
        ? "Saved just now"
        : "Not saved: storage is full or blocked";
    });

    trackerSec.appendChild(textarea);
    trackerSec.appendChild(savedHint);
    leftCol.appendChild(trackerSec);

    rightCol.appendChild(
      renderRelationSection("Replies to", graph.parents.get(book.id) || [])
    );

    if (Array.isArray(book.repliesToExternal) && book.repliesToExternal.length > 0) {
      var extSec = document.createElement("div");
      extSec.className = "inspector-section";
      var extHeading = document.createElement("h3");
      extHeading.textContent = "Also replies to (external)";
      extSec.appendChild(extHeading);

      var extChips = document.createElement("div");
      extChips.className = "external-chips";
      book.repliesToExternal.forEach(function (label) {
        var chip = document.createElement("span");
        chip.className = "external-chip";
        chip.textContent = label;
        extChips.appendChild(chip);
      });
      extSec.appendChild(extChips);
      rightCol.appendChild(extSec);
    }

    rightCol.appendChild(
      renderRelationSection("Replied to by", graph.children.get(book.id) || [])
    );

    if (state.disciplineId !== "all") {
      var crossSec = renderCrossScienceInspectorSection(book);
      if (crossSec) rightCol.appendChild(crossSec);
    }

    var ideasSec = renderIdeasSection(book);
    if (ideasSec) rightCol.appendChild(ideasSec);
    var textsSec = renderTextsSection(book);
    if (textsSec) rightCol.appendChild(textsSec);
    var sourcesSec = renderSourcesSection(book);
    if (sourcesSec) rightCol.appendChild(sourcesSec);
    var meanwhileSec = renderMeanwhileSection(book);
    if (meanwhileSec) rightCol.appendChild(meanwhileSec);

    if (book.isCustom) {
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "danger-btn";
      delBtn.textContent = "Remove Custom Entry";
      delBtn.addEventListener("click", function () {
        var ok = window.confirm(
          'Remove "' +
            book.title +
            '" from your genealogy?\n\nIts reading status and notes are deleted too, and other custom entries stop replying to it. This cannot be undone.'
        );
        if (ok) removeCustomBook(book.id);
      });
      leftCol.appendChild(delBtn);
    }

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    scrollWrap.appendChild(grid);
    container.appendChild(scrollWrap);
  }

  function updateCardStatusIndicator(bookId, status) {
    var card = cardElements.get(bookId);
    if (!card) return;
    var badges = card.querySelector(".book-card-badges");
    if (!badges) return;
    var oldInd = badges.querySelector(".status-indicator");
    var nextInd = createStatusIndicator(status);
    if (oldInd) {
      badges.replaceChild(nextInd, oldInd);
    } else {
      badges.appendChild(nextInd);
    }
  }

  // Deletes a custom entry together with everything that pointed at it:
  // its reading record, and reply links from other custom entries.
  function removeCustomBook(bookId) {
    var discId = getNativeDisciplineIdForBook(bookId);
    var disc = getDisciplineById(discId);
    if (!disc) return;

    state.customBooksByDiscipline[discId] = (state.customBooksByDiscipline[discId] || []).filter(
      function (c) {
        return c && c.id !== bookId;
      }
    );

    ALL_DISCIPLINES.forEach(function (d) {
      var list = state.customBooksByDiscipline[d.id] || [];
      var changed = d.id === discId;
      list.forEach(function (c) {
        if (!c || !Array.isArray(c.repliesTo)) return;
        var before = c.repliesTo.length;
        c.repliesTo = c.repliesTo.filter(function (r) {
          return r && r.id !== bookId;
        });
        if (c.repliesTo.length !== before) changed = true;
      });
      if (changed) saveUserData(getStorageKeys(d).books, list);
    });

    var progressMap = state.progressByDiscipline[discId];
    if (progressMap && Object.prototype.hasOwnProperty.call(progressMap, bookId)) {
      delete progressMap[bookId];
      saveUserData(getStorageKeys(disc).progress, progressMap);
    }

    state.selectedId = null;
    renderTree();
    renderInspector();
  }

  function populateModalFieldsForDiscipline(targetDisciplineId) {
    var discipline = getDisciplineById(targetDisciplineId) || DISCIPLINES[0];
    els.addEraSelect.innerHTML = "";
    var eras = discipline.eras || [];
    eras.forEach(function (era, idx) {
      var opt = document.createElement("option");
      opt.value = era.id;
      opt.textContent = eraOptionLabel(era);
      if (idx === eras.length - 1) opt.selected = true;
      els.addEraSelect.appendChild(opt);
    });

    els.addTraditionSelect.innerHTML = "";
    (discipline.traditions || []).forEach(function (t) {
      var opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.label;
      els.addTraditionSelect.appendChild(opt);
    });

    els.parentChecklist.innerHTML = "";
    var discBooks = getAllBooksForDiscipline(discipline);
    discBooks.forEach(function (book) {
      var label = document.createElement("label");
      label.className = "parent-option";

      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.name = "parents";
      cb.value = book.id;

      var span = document.createElement("span");
      span.textContent = book.author + " — " + book.title + " (" + book.year + ")";

      label.appendChild(cb);
      label.appendChild(span);
      els.parentChecklist.appendChild(label);
    });
  }

  function populateAddBookModal() {
    var isComposite = Boolean(graph.discipline.isComposite);
    var allowedDisciplines = getIncludedDisciplinesForView(state.disciplineId);
    els.addDisciplineField.hidden = !isComposite;
    els.addModalTitle.textContent = isComposite
      ? "Add Entry to " + graph.discipline.name
      : "Add Entry to " + graph.discipline.name;

    els.addDisciplineSelect.innerHTML = "";
    allowedDisciplines.forEach(function (d, idx) {
      var opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = d.name;
      if (idx === 0) opt.selected = true;
      els.addDisciplineSelect.appendChild(opt);
    });

    var targetDiscId = allowedDisciplines[0] ? allowedDisciplines[0].id : DISCIPLINES[0].id;
    populateModalFieldsForDiscipline(targetDiscId);
  }

  function slugify(str) {
    return (
      str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 32) || "book"
    );
  }

  function handleAddBookSubmit(e) {
    e.preventDefault();
    var formData = new FormData(els.addForm);
    var targetDiscId = graph.discipline.isComposite
      ? String(formData.get("discipline") || DISCIPLINES[0].id)
      : state.disciplineId;
    var targetDisc = getDisciplineById(targetDiscId) || DISCIPLINES[0];

    var title = String(formData.get("title") || "").trim();
    var author = String(formData.get("author") || "").trim();
    var year = String(formData.get("year") || "").trim();
    var era = String(formData.get("era") || "");
    var tradition = String(formData.get("tradition") || "");
    var tagline = String(formData.get("tagline") || "").trim();
    var summary = String(formData.get("summary") || "").trim();
    var replyNote = String(formData.get("replyNote") || "").trim();
    var selectedParents = formData.getAll("parents").map(String);

    if (!title || !author || !year || !tagline) return;

    var globalIds = new Set();
    ALL_DISCIPLINES.forEach(function (d) {
      getAllBooksForDiscipline(d).forEach(function (b) {
        globalIds.add(b.id);
      });
    });

    var baseId = "custom-" + slugify(author + "-" + title);
    var uniqueId = baseId;
    var suffix = 2;
    while (globalIds.has(uniqueId)) {
      uniqueId = baseId + "-" + suffix;
      suffix += 1;
    }

    var eraRank = new Map();
    (targetDisc.eras || []).forEach(function (er, idx) {
      eraRank.set(er.id, idx);
    });
    var discBookMap = new Map();
    getAllBooksForDiscipline(targetDisc).forEach(function (b) {
      discBookMap.set(b.id, b);
    });

    var targetEraRank = eraRank.get(era) || 0;
    var repliesTo = selectedParents.map(function (pid) {
      var pBook = discBookMap.get(pid);
      var pRank = pBook ? eraRank.get(pBook.era) || 0 : 0;
      return {
        id: pid,
        note: replyNote || "Added as a reply in your genealogy.",
        cross: targetEraRank - pRank > 1,
      };
    });

    var newBook = {
      id: uniqueId,
      title: title,
      author: author,
      year: year,
      era: era,
      tradition: tradition,
      tagline: tagline,
      summary: summary || tagline,
      repliesTo: repliesTo,
      isCustom: true,
    };

    if (!state.customBooksByDiscipline[targetDisc.id]) {
      state.customBooksByDiscipline[targetDisc.id] = [];
    }
    state.customBooksByDiscipline[targetDisc.id].push(newBook);
    saveUserData(getStorageKeys(targetDisc).books, state.customBooksByDiscipline[targetDisc.id]);

    els.addForm.reset();
    els.addDialog.close();
    renderTree();
    selectAndScrollTo(uniqueId);
  }

  function exportJson() {
    var discipline = graph.discipline;
    var payload;
    if (discipline.isComposite) {
      // ALL is the full backup, so it also carries subjects hidden by the View menu.
      var shown = getIncludedDisciplinesForView(discipline.id);
      var included = discipline.id === "all" ? ALL_DISCIPLINES.slice() : shown;
      var hiddenBooks = [];
      included.forEach(function (d) {
        if (shown.indexOf(d) !== -1) return;
        var progress = state.progressByDiscipline[d.id] || {};
        getAllBooksForDiscipline(d).forEach(function (b) {
          hiddenBooks.push(
            Object.assign({}, b, {
              _sourceDisciplineId: d.id,
              progress: progress[b.id] || { status: "unread", notes: "" },
            })
          );
        });
      });
      var includedSet = new Set(
        included.map(function (d) {
          return d.id;
        })
      );
      var bookDiscMap = new Map();
      included.forEach(function (d) {
        getAllBooksForDiscipline(d).forEach(function (b) {
          bookDiscMap.set(b.id, d.id);
        });
      });

      payload = {
        exportedAt: new Date().toISOString(),
        disciplineId: discipline.id,
        disciplineName: discipline.name,
        disciplines: included.map(function (d) {
          return { id: d.id, name: d.name };
        }),
        crossLinks: ALL_CROSS_LINKS.filter(function (l) {
          return includedSet.has(bookDiscMap.get(l.from)) && includedSet.has(bookDiscMap.get(l.to));
        }),
        books: graph.books
          .map(function (b) {
            return Object.assign({}, b, { progress: getBookProgress(b.id) });
          })
          .concat(hiddenBooks),
      };
    } else {
      payload = {
        exportedAt: new Date().toISOString(),
        disciplineId: discipline.id,
        disciplineName: discipline.name,
        books: graph.books.map(function (b) {
          return Object.assign({}, b, { progress: getBookProgress(b.id) });
        }),
      };
    }

    downloadFile(
      JSON.stringify(payload, null, 2),
      "genealogy-" + discipline.id + ".json",
      "application/json"
    );
  }

  // The warning's button always exports everything, whatever view is open.
  function exportFullBackup() {
    if (state.disciplineId !== "all") switchDiscipline("all");
    exportJson();
  }

  function downloadFile(text, filename, type) {
    if (window.GenealogyAndroid) {
      // Android's web view cannot download; the app asks where to save instead.
      window.GenealogyAndroid.saveFile(text, filename, type);
      return;
    }
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // The current view as plain text in the arrow format the chains are written in:
  // "12. Author, Title (year) [Tradition] → replies to Author (3): tagline",
  // with each reply's note on its own line below.
  function exportArrowText() {
    var discipline = graph.discipline;
    var number = new Map();
    var groups = [];
    var n = 0;
    (discipline.eras || []).forEach(function (era) {
      var eraBooks = graph.books.filter(function (b) {
        return b.era === era.id;
      });
      if (!eraBooks.length) return;
      groups.push({ era: era, books: eraBooks });
      eraBooks.forEach(function (b) {
        n += 1;
        number.set(b.id, n);
      });
    });

    var lines = [discipline.title || discipline.name + " Genealogy"];
    if (discipline.subtitle) lines.push(discipline.subtitle);
    lines.push("");
    lines.push(
      "Exported from Genealogy of Ideas on " +
        new Date().toISOString().slice(0, 10) +
        '. "→" means "replies to"; the square brackets give the ' +
        (discipline.isComposite && discipline.id === "all" ? "subject." : "tradition.")
    );

    groups.forEach(function (group) {
      lines.push("");
      lines.push(eraOptionLabel(group.era));
      lines.push("");
      group.books.forEach(function (b) {
        var parents = graph.parents.get(b.id) || [];
        var head =
          number.get(b.id) +
          ". " +
          b.author +
          ", " +
          b.title +
          " (" +
          b.year +
          ") [" +
          formatTraditionLabel(b.tradition) +
          "]";
        if (parents.length) {
          head +=
            " → replies to " +
            parents
              .map(function (p) {
                return graph.byId.get(p.id).author + " (" + number.get(p.id) + ")";
              })
              .join("; ");
        }
        lines.push(head + ": " + (b.tagline || ""));
        parents.forEach(function (p) {
          if (!p.note) return;
          var parent = graph.byId.get(p.id);
          var tags = [];
          if (p.kind && LINK_KIND_LABELS[p.kind]) tags.push(LINK_KIND_LABELS[p.kind].toLowerCase());
          if (p.bridge && parent._sourceDisciplineShortName) {
            tags.push("from " + parent._sourceDisciplineShortName);
          }
          lines.push(
            "   · to " + parent.author + (tags.length ? " [" + tags.join(", ") + "]" : "") + ": " + p.note
          );
        });
        if (Array.isArray(b.repliesToExternal) && b.repliesToExternal.length) {
          lines.push("   · also answers: " + b.repliesToExternal.join("; "));
        }
      });
    });

    var core = (discipline.corePath || []).filter(function (id) {
      return graph.byId.has(id);
    });
    if (core.length > 1) {
      lines.push("");
      lines.push(
        "Core reading path: " +
          core
            .map(function (id) {
              return graph.byId.get(id).author;
            })
            .join(" → ")
      );
    }

    downloadFile(lines.join("\n") + "\n", "genealogy-" + discipline.id + ".txt", "text/plain;charset=utf-8");
  }

  function cleanString(value) {
    if (typeof value === "string") return value.trim();
    if (typeof value === "number" && isFinite(value)) return String(value);
    return "";
  }

  // Rebuilds a custom entry from an export. Exports made in a combined view
  // carry the timeline era and mapped tradition, so the original (_source*)
  // values win, and bridge links injected from cross-links.js are dropped.
  function sanitizeImportedBook(raw, disc) {
    var title = cleanString(raw.title);
    var author = cleanString(raw.author);
    if (!title || !author) return null;

    var eras = disc.eras || [];
    var traditions = disc.traditions || [];
    var eraIds = new Set(
      eras.map(function (e) {
        return e.id;
      })
    );
    var tradIds = new Set(
      traditions.map(function (t) {
        return t.id;
      })
    );

    var era = eraIds.has(raw._sourceEra)
      ? raw._sourceEra
      : eraIds.has(raw.era)
      ? raw.era
      : eras.length
      ? eras[eras.length - 1].id
      : "";
    var tradition = tradIds.has(raw._sourceTradition)
      ? raw._sourceTradition
      : tradIds.has(raw.tradition)
      ? raw.tradition
      : traditions.length
      ? traditions[0].id
      : "";

    var repliesTo = (Array.isArray(raw.repliesTo) ? raw.repliesTo : [])
      .filter(function (r) {
        return r && typeof r.id === "string" && r.id && !r.bridge && r.id !== raw.id;
      })
      .map(function (r) {
        var ref = { id: r.id, note: cleanString(r.note) };
        if (typeof r.cross === "boolean") ref.cross = r.cross;
        return ref;
      });

    var tagline = cleanString(raw.tagline) || title;
    return {
      id: raw.id,
      title: title,
      author: author,
      year: cleanString(raw.year),
      era: era,
      tradition: tradition,
      tagline: tagline,
      summary: cleanString(raw.summary) || tagline,
      repliesTo: repliesTo,
      isCustom: true,
    };
  }

  // Merges an "Export JSON" file back in. Reading records in the file replace
  // the local ones for the same entry; blank records (unread, no notes) are
  // skipped so they never wipe local progress. Custom entries are added or
  // updated by id. Returns counts, or null when the file is not an export.
  function importPayload(payload) {
    if (!payload || typeof payload !== "object" || !Array.isArray(payload.books)) return null;

    refreshStorageCaches();

    var builtInOwner = new Map();
    ALL_DISCIPLINES.forEach(function (d) {
      (d.books || []).forEach(function (b) {
        builtInOwner.set(b.id, d.id);
      });
    });
    var fallbackId = currentSubjectId(payload.disciplineId);
    var fallbackDiscId = getStoredDisciplineById(fallbackId) ? fallbackId : null;

    var counts = { progress: 0, custom: 0, skipped: 0 };
    var touchedBooks = new Set();
    var touchedProgress = new Set();
    var touchedEntries = new Set();

    payload.books.forEach(function (raw) {
      if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id) {
        counts.skipped += 1;
        return;
      }

      // A backup from before entries were merged or subjects split.
      var sourceId = currentSubjectId(raw._sourceDisciplineId);
      if (currentEntryId(raw.id) !== raw.id) raw = Object.assign({}, raw, { id: currentEntryId(raw.id) });
      var discId =
        builtInOwner.get(raw.id) || (getStoredDisciplineById(sourceId) ? sourceId : fallbackDiscId);
      var disc = getStoredDisciplineById(discId);
      if (!disc) {
        counts.skipped += 1;
        return;
      }

      if (raw.isCustom && !builtInOwner.has(raw.id)) {
        var clean = sanitizeImportedBook(raw, disc);
        if (!clean) {
          counts.skipped += 1;
          return;
        }
        if (!Array.isArray(state.customBooksByDiscipline[disc.id])) {
          state.customBooksByDiscipline[disc.id] = [];
        }
        var list = state.customBooksByDiscipline[disc.id];
        var existingIdx = -1;
        list.forEach(function (c, i) {
          if (c && c.id === clean.id) existingIdx = i;
        });
        if (existingIdx >= 0) list[existingIdx] = clean;
        else list.push(clean);
        touchedBooks.add(disc.id);
        counts.custom += 1;
      }

      if (raw.progress && typeof raw.progress === "object") {
        var st = raw.progress.status;
        var status = st === "reading" || st === "read" ? st : "unread";
        var notes = typeof raw.progress.notes === "string" ? raw.progress.notes : "";
        if (status !== "unread" || notes) {
          if (!state.progressByDiscipline[disc.id]) state.progressByDiscipline[disc.id] = {};
          var merged = touchedEntries.has(raw.id) ? state.progressByDiscipline[disc.id][raw.id] : null;
          state.progressByDiscipline[disc.id][raw.id] = mergeProgress(merged, { status: status, notes: notes });
          touchedEntries.add(raw.id);
          touchedProgress.add(disc.id);
          counts.progress += 1;
        }
      }
    });

    touchedBooks.forEach(function (id) {
      saveUserData(getStorageKeys(getStoredDisciplineById(id)).books, state.customBooksByDiscipline[id]);
    });
    touchedProgress.forEach(function (id) {
      saveUserData(getStorageKeys(getStoredDisciplineById(id)).progress, state.progressByDiscipline[id]);
    });

    return counts;
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var payload;
      try {
        payload = JSON.parse(String(reader.result));
      } catch (_) {
        window.alert("That file isn't valid JSON, so nothing was imported.");
        return;
      }
      var counts = importPayload(payload);
      if (!counts) {
        window.alert(
          "That file doesn't look like a Genealogy of Ideas export (no \"books\" list), so nothing was imported."
        );
        return;
      }
      var keepSelected = state.selectedId;
      renderTree();
      state.selectedId = keepSelected && graph.byId.has(keepSelected) ? keepSelected : null;
      updateHighlights();
      renderInspector();
      window.alert(
        "Imported " +
          counts.progress +
          " reading record" +
          (counts.progress === 1 ? "" : "s") +
          " and " +
          counts.custom +
          " custom entr" +
          (counts.custom === 1 ? "y" : "ies") +
          (counts.skipped ? ". Skipped " + counts.skipped + " unusable item(s)." : ".") +
          (unsaved.size
            ? "\n\nWarning: storage is full or blocked, so some of this is not saved and will be lost when you close the app."
            : "")
      );
    };
    reader.onerror = function () {
      window.alert("The file couldn't be read, so nothing was imported.");
    };
    reader.readAsText(file);
  }

  // Another window or tab of this app wrote to localStorage: pull the change in.
  function handleExternalStorageChange(e) {
    if (e.storageArea && e.storageArea !== window.localStorage) return;
    if (e.key && e.key.indexOf("ptree_") !== 0) return;
    if (e.key === ACTIVE_DISCIPLINE_KEY) return;

    var active = document.activeElement;
    var typingNotes = Boolean(active && active.classList && active.classList.contains("notes-box"));
    var keepSelected = state.selectedId;

    renderTree();
    state.selectedId = keepSelected && graph.byId.has(keepSelected) ? keepSelected : null;
    updateHighlights();
    // Don't rebuild the drawer under someone who is typing in it.
    if (!typingNotes || !state.selectedId) renderInspector();
  }

  // opts.pathIds: a Path Finder chain to keep highlighted in the new view.
  function switchDiscipline(disciplineId, selectBookId, opts) {
    closeExtraView();
    if (state.dashboardOpen) setDashboardOpen(false);
    closeCardMiniMenu();
    var targetId = isValidViewId(disciplineId) ? disciplineId : DISCIPLINES[0].id;
    state.disciplineId = targetId;

    state.selectedId = selectBookId || null;
    state.inspectorOpen = Boolean(selectBookId);
    state.pathIds = (opts && opts.pathIds) || null;
    clearTimeout(hoverTimer);
    state.hoveredId = null;
    state.search = "";
    state.tradition = "all";
    state.statusFilter = "all";
    els.searchInput.value = "";
    els.statusFilter.value = "all";

    try {
      localStorage.setItem(ACTIVE_DISCIPLINE_KEY, targetId);
    } catch (_) {
      // Ignore storage write errors
    }
    // One history step per subject switch; selecting entries only replaces it.
    var wantHash = hashFor(targetId, selectBookId);
    if (window.location.hash !== wantHash) {
      window.location.hash = wantHash.slice(1);
    }

    renderTree();
    if (state.selectedId && !graph.byId.has(state.selectedId)) state.selectedId = null;
    renderInspector();

    if (selectBookId && cardElements.has(selectBookId)) {
      requestAnimationFrame(function () {
        var card = cardElements.get(selectBookId);
        if (card) {
          card.scrollIntoView({ behavior: scrollBehavior(), block: "center", inline: "center" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function setViewMenuOpen(isOpen) {
    if (isOpen && els.subjectMenuPopover && !els.subjectMenuPopover.hidden) {
      setSubjectMenuOpen(false);
    }
    els.viewMenuPopover.hidden = !isOpen;
    els.viewMenuBtn.setAttribute("aria-expanded", String(isOpen));
  }

  function effectiveTheme() {
    var explicit = document.documentElement.dataset.theme;
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeButton() {
    if (!els.themeToggleBtn) return;
    var isDark = effectiveTheme() === "dark";
    els.themeToggleBtn.textContent = isDark ? "☀" : "☾";
    els.themeToggleBtn.title = isDark ? "Switch to light theme" : "Switch to dark theme";
    els.themeToggleBtn.setAttribute("aria-label", els.themeToggleBtn.title);
  }

  function initTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        document.documentElement.dataset.theme = saved;
      }
    } catch (_) {
      // Ignore storage read errors
    }
    updateThemeButton();
    // Until a theme is picked with the button, keep following the system.
    var systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    if (systemDark && systemDark.addEventListener) {
      systemDark.addEventListener("change", function (e) {
        try {
          if (localStorage.getItem(THEME_KEY)) return;
        } catch (_) {
          // No saved choice can be read: follow the system
        }
        document.documentElement.dataset.theme = e.matches ? "dark" : "light";
        updateThemeButton();
      });
    }
  }

  function toggleTheme() {
    var next = effectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {
      // Ignore storage write errors
    }
    updateThemeButton();
    scheduleEdgeRedraw();
  }

  function closeMobileSidebar() {
    if (!els.appShell) return;
    els.appShell.classList.remove("is-sidebar-mobile-open");
    if (els.sidebarBackdrop) els.sidebarBackdrop.hidden = true;
    if (els.sidebarToggleBtn && window.innerWidth <= 1024) {
      els.sidebarToggleBtn.setAttribute("aria-expanded", "false");
    }
  }

  // The bar along the bottom on phones (styles.css shows it at 720px and below).
  function setupPhoneNav() {
    var nav = document.getElementById("phone-nav");
    nav.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      var go = btn.dataset.go;
      if (go === "menu") {
        toggleSidebar();
        return;
      }
      closeMobileSidebar();
      if (go === "search") {
        openIndexModal();
      } else if (go === "map") {
        openExtraView("map");
      } else if (go === "overview") {
        if (state.extraView || !state.dashboardOpen) setDashboardOpen(true);
      } else if (state.dashboardOpen || state.extraView) {
        showTree();
      } else {
        // Already on the tree: go back to its start.
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // The on-screen keyboard shrinks the page in the Android app; make room for typing.
    var tallest = {};
    window.addEventListener("resize", function () {
      var width = window.innerWidth;
      tallest[width] = Math.max(tallest[width] || 0, window.innerHeight);
      els.appShell.classList.toggle("is-keyboard-open", window.innerHeight < tallest[width] - 150);
    });
    tallest[window.innerWidth] = window.innerHeight;
  }

  function updatePhoneNav() {
    var here = state.extraView || (state.dashboardOpen ? "overview" : "tree");
    document.querySelectorAll("#phone-nav button").forEach(function (btn) {
      if (btn.dataset.go === here) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  function toggleSidebar() {
    if (!els.appShell) return;
    if (window.innerWidth <= 1024) {
      var opening = !els.appShell.classList.contains("is-sidebar-mobile-open");
      els.appShell.classList.toggle("is-sidebar-mobile-open", opening);
      if (els.sidebarBackdrop) els.sidebarBackdrop.hidden = !opening;
      if (els.sidebarToggleBtn) els.sidebarToggleBtn.setAttribute("aria-expanded", String(opening));
    } else {
      var collapsed = !els.appShell.classList.contains("is-sidebar-collapsed");
      els.appShell.classList.toggle("is-sidebar-collapsed", collapsed);
      try {
        localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0");
      } catch (_) {
        // Ignore storage errors
      }
      if (els.sidebarToggleBtn) els.sidebarToggleBtn.setAttribute("aria-expanded", String(!collapsed));
      setTimeout(function () {
        scheduleEdgeRedraw();
        syncTopbarOffset();
      }, 200);
    }
  }

  function initSidebar() {
    if (!els.appShell) return;
    try {
      if (localStorage.getItem(SIDEBAR_KEY) === "1") {
        els.appShell.classList.add("is-sidebar-collapsed");
        if (els.sidebarToggleBtn) els.sidebarToggleBtn.setAttribute("aria-expanded", "false");
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function renderSidebar() {
    updatePhoneNav();
    if (!els.sidebarGroups) return;
    var totalEntries = 0;
    DISCIPLINES.forEach(function (d) {
      totalEntries += getAllBooksForDiscipline(d).length;
    });
    if (els.sidebarMeta) {
      els.sidebarMeta.textContent = DISCIPLINES.length + " subjects · " + totalEntries + " entries";
    }
    if (els.openDashboardBtn) {
      els.openDashboardBtn.classList.toggle("is-active", state.dashboardOpen);
    }
    document.querySelectorAll(".sidebar-nav-btn[data-view]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.view === state.extraView);
    });
    if (els.sidebarAllBtn) {
      els.sidebarAllBtn.classList.toggle(
        "is-active",
        !state.dashboardOpen &&
          !state.extraView && state.disciplineId === "all"
      );
    }

    var catalog = getGroupedSubjectCatalog();
    var closedGroups = loadJson(CLOSED_GROUPS_KEY, {}) || {};
    els.sidebarGroups.innerHTML = "";
    var frag = document.createDocumentFragment();
    catalog.forEach(function (grp) {
      var details = document.createElement("details");
      details.className = "sidebar-group";
      details.open = !closedGroups[grp.id];
      details.addEventListener("toggle", function () {
        var closed = loadJson(CLOSED_GROUPS_KEY, {}) || {};
        if (Boolean(closed[grp.id]) === !details.open) return;
        if (details.open) delete closed[grp.id];
        else closed[grp.id] = true;
        tryStore(CLOSED_GROUPS_KEY, closed);
      });

      var summary = document.createElement("summary");
      summary.className = "sidebar-group-summary";
      summary.textContent = grp.label;
      details.appendChild(summary);

      var list = document.createElement("div");
      list.className = "sidebar-group-list";
      grp.entries.forEach(function (entry) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "sidebar-item" +
          (!state.dashboardOpen && !state.extraView && entry.id === state.disciplineId ? " is-active" : "");

        var dot = document.createElement("span");
        dot.className = "sidebar-item-dot";
        dot.style.backgroundColor = entry.color;

        var nameSpan = document.createElement("span");
        nameSpan.className = "sidebar-item-name";
        nameSpan.textContent = entry.label;
        nameSpan.title = entry.fullName;
        if (entry.badge) {
          var sideBadge = document.createElement("span");
          sideBadge.className = "subject-badge";
          sideBadge.textContent = entry.badge;
          nameSpan.appendChild(sideBadge);
        }

        var countSpan = document.createElement("span");
        countSpan.className = "sidebar-item-count";
        countSpan.textContent =
          entry.prog.read > 0
            ? entry.prog.read + "/" + entry.prog.total
            : String(entry.prog.total);

        btn.appendChild(dot);
        btn.appendChild(nameSpan);
        btn.appendChild(countSpan);

        if (entry.prog.total > 0 && entry.prog.read > 0) {
          var bar = document.createElement("span");
          bar.className = "sidebar-item-bar";
          bar.style.width = Math.round((entry.prog.read / entry.prog.total) * 100) + "%";
          btn.appendChild(bar);
        }

        btn.addEventListener("click", function () {
          closeMobileSidebar();
          setDashboardOpen(false);
          if (entry.id !== state.disciplineId) {
            switchDiscipline(entry.id);
          }
        });
        list.appendChild(btn);
      });
      details.appendChild(list);
      frag.appendChild(details);
    });
    els.sidebarGroups.appendChild(frag);
  }

  // ---- Extra views (src/views/*.js) ----
  // A view fills the main area in place of the tree. It registers itself with
  // window.GenealogyApp.registerView({ id, label, icon, mount(el), unmount(el), back() }).
  // back() is optional: close something inside the view and return true, or return false.
  var extraViews = new Map();

  function showTree() {
    if (state.dashboardOpen || state.extraView) setDashboardOpen(false);
  }

  function closeExtraView() {
    if (!state.extraView) return;
    var view = extraViews.get(state.extraView);
    state.extraView = null;
    if (view.unmount) view.unmount(els.extraView);
    els.extraView.innerHTML = "";
    els.extraView.hidden = true;
    els.appShell.classList.remove("is-dashboard", "is-extra-view");
    if (els.treePane) els.treePane.hidden = false;
    if (els.filterRow) els.filterRow.hidden = false;
    renderActiveFilterBar();
    scheduleEdgeRedraw();
    renderSidebar();
    syncHashToState();
  }

  // A link such as "#view=world" opens that view; views register after this file has run.
  function viewFromHash() {
    var m = /^#view=([a-z]+)$/.exec(window.location.hash || "");
    return m ? m[1] : null;
  }

  function openExtraView(id) {
    if (state.extraView === id || !extraViews.has(id)) return;
    setDashboardOpen(false);
    if (state.selectedId || state.inspectorOpen) closeInspector(true);
    state.extraView = id;
    els.appShell.classList.add("is-dashboard", "is-extra-view");
    if (els.treePane) els.treePane.hidden = true;
    if (els.filterRow) els.filterRow.hidden = true;
    if (els.activeFilterBar) els.activeFilterBar.hidden = true;
    els.extraView.hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    extraViews.get(id).mount(els.extraView);
    renderSidebar();
    syncHashToState();
  }

  var linkedView = null;

  function registerView(view) {
    extraViews.set(view.id, view);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sidebar-nav-btn";
    btn.dataset.view = view.id;
    var icon = document.createElement("span");
    icon.className = "sidebar-nav-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = view.icon;
    var label = document.createElement("span");
    label.textContent = view.label;
    btn.appendChild(icon);
    btn.appendChild(label);
    btn.addEventListener("click", function () {
      closeMobileSidebar();
      openExtraView(view.id);
    });
    document.querySelector(".sidebar-primary").appendChild(btn);
    if (linkedView === view.id) {
      linkedView = null;
      openExtraView(view.id);
    }
  }

  // Every visible entry and every reply between them, for views that draw their own graph.
  // Where a work was written: { entryId: [latitude, longitude, "Place name"] }.
  var PLACES = window.GenealogyPlaces || {};
  // Pages about a work or its author: { entryId: [{ t: title, u: address }] }.
  var SOURCES = window.GenealogySources || {};

  function getGraphData() {
    var nodes = [];
    var links = [];
    var ids = new Set();
    DISCIPLINES.forEach(function (disc) {
      getAllBooksForDiscipline(disc).forEach(function (book) {
        if (ids.has(book.id)) return;
        ids.add(book.id);
        nodes.push({
          id: book.id,
          title: book.title,
          author: book.author,
          year: book.year,
          tagline: book.tagline,
          subjectId: disc.id,
          eraId: getUniversalEraId(disc, book),
          place: PLACES[book.id] || null,
          status: getBookProgress(book.id, disc.id).status,
          repliesTo: book.repliesTo || [],
        });
      });
    });
    nodes.forEach(function (node) {
      node.repliesTo.forEach(function (ref) {
        if (ref && ids.has(ref.id) && ref.id !== node.id) {
          links.push({ from: ref.id, to: node.id, note: ref.note || "", bridge: false });
        }
      });
      delete node.repliesTo;
    });
    CROSS_LINKS.forEach(function (l) {
      if (ids.has(l.from) && ids.has(l.to)) {
        links.push({ from: l.from, to: l.to, note: l.note || "", bridge: true });
      }
    });
    return {
      nodes: nodes,
      links: links,
      subjects: DISCIPLINES.map(function (d) {
        return { id: d.id, name: d.name, shortName: d.shortName || d.name, color: d.color, soft: d.soft };
      }),
      groups: SUBJECT_GROUPS.map(function (g) {
        return { id: g.id, label: g.label, items: g.items.slice() };
      }),
      eras: UNIVERSAL_ERAS.map(function (e) {
        return { id: e.id, label: e.label, period: eraPeriod(e) };
      }),
    };
  }

  function getUniversalEraId(disc, book) {
    var era = (disc.eras || []).find(function (e) {
      return e.id === book.era;
    });
    return book.universalEra || (era && era.universalEra) || null;
  }

  // Android's Back button: close the topmost thing that is open.
  // Returns false when nothing was, so the app can step into the background.
  function goBack() {
    var dialogs = document.querySelectorAll("dialog[open]");
    if (dialogs.length) {
      dialogs[dialogs.length - 1].close();
      return true;
    }
    if (!els.viewMenuPopover.hidden) {
      setViewMenuOpen(false);
      return true;
    }
    if (els.subjectMenuPopover && !els.subjectMenuPopover.hidden) {
      setSubjectMenuOpen(false);
      return true;
    }
    if (els.cardMiniMenu && !els.cardMiniMenu.hidden) {
      closeCardMiniMenu();
      return true;
    }
    if (els.appShell.classList.contains("is-sidebar-mobile-open")) {
      closeMobileSidebar();
      return true;
    }
    if (state.inspectorOpen || state.selectedId) {
      // First back to the tree with the replies lit up, then clear the selection.
      closeInspector(!state.inspectorOpen);
      return true;
    }
    if (state.extraView) {
      var view = extraViews.get(state.extraView);
      if (!(view.back && view.back())) showTree();
      return true;
    }
    if (state.dashboardOpen) {
      showTree();
      return true;
    }
    if (state.pathIds) {
      clearPath();
      return true;
    }
    return false;
  }

  window.GenealogyApp = {
    goBack: goBack,
    registerView: registerView,
    openView: openExtraView,
    getGraphData: getGraphData,
    openEntry: function (id) {
      var owner = findEntryOwnerId(id);
      if (owner) switchDiscipline(owner, id);
    },
    openSubject: function (id) {
      switchDiscipline(id);
    },
  };

  function setDashboardOpen(isOpen) {
    closeExtraView();
    state.dashboardOpen = Boolean(isOpen);
    if (els.appShell) els.appShell.classList.toggle("is-dashboard", state.dashboardOpen);
    if (els.dashboardView) els.dashboardView.hidden = !state.dashboardOpen;
    if (els.treePane) els.treePane.hidden = state.dashboardOpen;
    if (els.filterRow) els.filterRow.hidden = state.dashboardOpen;
    if (els.activeFilterBar && state.dashboardOpen) els.activeFilterBar.hidden = true;
    if (els.lineageHint && state.dashboardOpen) els.lineageHint.hidden = true;
    if (state.dashboardOpen) {
      if (state.selectedId) closeInspector();
      renderDashboard();
      window.scrollTo({ top: 0, behavior: "auto" });
      syncHashToState();
    } else {
      renderActiveFilterBar();
      scheduleEdgeRedraw();
    }
    renderSidebar();
  }

  // The Overview's way in: trails first, then each view and what it answers.
  var VIEW_GUIDE = [
    ["trails", "Trails", "Follow one question from work to work."],
    ["debates", "Debates", "Famous disagreements, side by side."],
    ["rivers", "Ideas", "One idea across the centuries."],
    ["world", "World", "Where each work was written, and when."],
    ["wheel", "Wheel", "Which subjects answer each other most."],
    ["influence", "Influence", "Which works drew the most replies."],
    ["map", "Idea Map", "Every work and every reply at once."],
    [null, "Path Finder", "How one work leads to another."],
  ];

  function buildExplorePanel() {
    var panel = document.createElement("section");
    panel.className = "dash-explore";
    var title = document.createElement("h2");
    title.className = "dash-panel-title";
    title.textContent = "Ways to explore";
    panel.appendChild(title);
    var grid = document.createElement("div");
    grid.className = "dash-explore-grid";
    VIEW_GUIDE.forEach(function (v) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dash-explore-btn";
      var name = document.createElement("span");
      name.className = "dash-entry-title";
      name.textContent = v[1];
      var what = document.createElement("span");
      what.className = "dash-entry-meta";
      what.textContent = v[2];
      btn.appendChild(name);
      btn.appendChild(what);
      btn.addEventListener("click", function () {
        if (v[0]) openExtraView(v[0]);
        else openPathFinder(null);
      });
      grid.appendChild(btn);
    });
    panel.appendChild(grid);
    return panel;
  }

  function renderDashboard() {
    if (!els.dashboardView) return;
    var totalEntries = 0;
    var totalRead = 0;
    var totalReading = 0;
    var totalNotes = 0;
    var inProgressItems = [];
    var starterItems = [];

    DISCIPLINES.forEach(function (disc) {
      var books = getAllBooksForDiscipline(disc);
      var progMap = state.progressByDiscipline[disc.id] || {};
      books.forEach(function (book) {
        totalEntries += 1;
        var p = progMap[book.id];
        if (p) {
          if (p.status === "read") totalRead += 1;
          else if (p.status === "reading") {
            totalReading += 1;
            inProgressItems.push({ book: book, disc: disc });
          }
          if (p.notes && p.notes.trim()) totalNotes += 1;
        }
      });
      if (disc.corePath && disc.corePath.length) {
        var firstId = disc.corePath[0];
        var starter = books.find(function (b) { return b.id === firstId; });
        if (starter) starterItems.push({ book: starter, disc: disc });
      }
    });

    var pctRead = totalEntries ? Math.round((totalRead / totalEntries) * 100) : 0;
    els.dashboardView.innerHTML = "";
    var frag = document.createDocumentFragment();

    // Header
    var header = document.createElement("div");
    header.className = "dash-header";
    var hText = document.createElement("div");
    var h1 = document.createElement("h1");
    h1.className = "dash-title";
    var started = totalRead + totalReading + totalNotes > 0;
    h1.textContent = started ? "Your reading" : "Who answered whom";
    var sub = document.createElement("p");
    sub.className = "dash-subtitle";
    sub.textContent =
      (started ? "" : "A map of how ideas answered earlier ideas: ") +
      totalEntries.toLocaleString("en") +
      " works in " +
      DISCIPLINES.length +
      " subjects, joined by the replies between them.";
    hText.appendChild(h1);
    hText.appendChild(sub);

    var actions = document.createElement("div");
    actions.className = "dash-actions";
    var btnAll = document.createElement("button");
    btnAll.type = "button";
    btnAll.className = "btn-primary";
    btnAll.textContent = "Open the whole tree";
    btnAll.addEventListener("click", function () {
      switchDiscipline("all");
    });
    var btnIndex = document.createElement("button");
    btnIndex.type = "button";
    btnIndex.className = "btn-secondary";
    btnIndex.textContent = isPhone() ? "Search everything" : "Search everything (Ctrl+K)";
    btnIndex.addEventListener("click", openIndexModal);
    actions.appendChild(btnAll);
    actions.appendChild(btnIndex);
    header.appendChild(hText);
    header.appendChild(actions);
    frag.appendChild(header);

    // KPI strip
    var kpis = document.createElement("div");
    kpis.className = "dash-kpis";
    var kpiData = [
      {
        value: totalRead + " / " + totalEntries,
        label: "Works Completed",
        sub: pctRead + "% overall progress",
        pct: pctRead,
      },
      {
        value: String(totalReading),
        label: "Currently Reading",
        sub: totalReading ? "Active in your queue" : "Mark any work as Reading",
        pct: totalEntries ? Math.min(100, Math.round((totalReading / 12) * 100)) : 0,
      },
      {
        value: String(totalNotes),
        label: "Personal Notes",
        sub: "Saved on this device",
        pct: totalEntries ? Math.min(100, Math.round((totalNotes / Math.max(1, totalRead + totalReading)) * 100)) : 0,
      },
      {
        value: String(CROSS_LINKS.length),
        label: "Links Between Subjects",
        sub: "Across " + DISCIPLINES.length + " subjects",
        pct: 100,
      },
    ];
    kpiData.forEach(function (k) {
      var card = document.createElement("div");
      card.className = "dash-kpi-card";
      var val = document.createElement("div");
      val.className = "dash-kpi-value";
      val.textContent = k.value;
      var lbl = document.createElement("div");
      lbl.className = "dash-kpi-label";
      lbl.textContent = k.label;
      var s = document.createElement("div");
      s.className = "dash-kpi-sub";
      s.textContent = k.sub;
      var track = document.createElement("div");
      track.className = "dash-kpi-track";
      var fill = document.createElement("div");
      fill.className = "dash-kpi-fill";
      fill.style.width = k.pct + "%";
      track.appendChild(fill);
      card.appendChild(val);
      card.appendChild(lbl);
      card.appendChild(s);
      card.appendChild(track);
      kpis.appendChild(card);
    });
    if (started) frag.appendChild(kpis);
    frag.appendChild(buildExplorePanel());

    // Two-column body
    var twoCol = document.createElement("div");
    twoCol.className = "dash-two-col";

    // Left panel: Continue Reading or Core Starters
    var leftPanel = document.createElement("div");
    leftPanel.className = "dash-panel";
    var leftTitle = document.createElement("h2");
    leftTitle.className = "dash-panel-title";
    var showItems = inProgressItems.length ? inProgressItems.slice(0, 8) : starterItems.slice(0, 8);
    leftTitle.textContent = inProgressItems.length
      ? "Continue Reading (" + inProgressItems.length + ")"
      : "Recommended Starting Points";
    leftPanel.appendChild(leftTitle);

    var cardList = document.createElement("div");
    cardList.className = "dash-card-list";
    showItems.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dash-entry-btn";

      var main = document.createElement("div");
      main.className = "dash-entry-main";
      var t = document.createElement("div");
      t.className = "dash-entry-title";
      t.textContent = item.book.title;
      var m = document.createElement("div");
      m.className = "dash-entry-meta";
      m.textContent = item.book.author + " · " + item.book.year;
      var tg = document.createElement("div");
      tg.className = "dash-entry-tagline";
      tg.textContent = item.book.tagline;
      main.appendChild(t);
      main.appendChild(m);
      main.appendChild(tg);

      var pill = document.createElement("span");
      pill.className = "index-disc-pill";
      pill.textContent = item.disc.shortName || item.disc.name;
      pill.style.setProperty("--tradition-soft", item.disc.soft);
      pill.style.setProperty("--tradition-color", item.disc.color);

      btn.appendChild(main);
      btn.appendChild(pill);
      btn.addEventListener("click", function () {
        switchDiscipline(item.disc.id, item.book.id);
      });
      cardList.appendChild(btn);
    });
    leftPanel.appendChild(cardList);

    // Right panel: Progress by Domain & Science
    var rightPanel = document.createElement("div");
    rightPanel.className = "dash-panel";
    var rightTitle = document.createElement("h2");
    rightTitle.className = "dash-panel-title";
    rightTitle.textContent = started ? "Progress by subject" : "Subjects";
    rightPanel.appendChild(rightTitle);

    var domList = document.createElement("div");
    domList.className = "dash-domain-list";
    getGroupedSubjectCatalog().forEach(function (grp) {
      var domBox = document.createElement("div");
      var domHead = document.createElement("div");
      domHead.className = "dash-domain-head";
      var domName = document.createElement("span");
      domName.textContent = grp.label;
      var domRead = 0;
      var domTotal = 0;
      var seenDiscs = new Set();
      grp.entries.forEach(function (entry) {
        if (entry.isComposite) return;
        if (!seenDiscs.has(entry.id)) {
          seenDiscs.add(entry.id);
          domRead += entry.prog.read;
          domTotal += entry.prog.total;
        }
      });
      var domMeta = document.createElement("span");
      domMeta.className = "dash-domain-meta";
      domMeta.textContent = domRead + " / " + domTotal;
      domHead.appendChild(domName);
      domHead.appendChild(domMeta);
      domBox.appendChild(domHead);

      var rows = document.createElement("div");
      rows.className = "dash-science-rows";
      grp.entries.forEach(function (entry) {
        if (entry.isComposite) return;
        var row = document.createElement("button");
        row.type = "button";
        row.className = "dash-science-row";
        var dot = document.createElement("span");
        dot.className = "sidebar-item-dot";
        dot.style.backgroundColor = entry.color;
        var name = document.createElement("span");
        name.className = "sidebar-item-name";
        name.textContent = entry.fullName;
        if (entry.badge) {
          var dashBadge = document.createElement("span");
          dashBadge.className = "subject-badge";
          dashBadge.textContent = entry.badge;
          name.appendChild(dashBadge);
        }
        var bar = document.createElement("span");
        bar.className = "dash-science-bar";
        var fill = document.createElement("span");
        fill.className = "dash-science-fill";
        var pct = entry.prog.total ? Math.round((entry.prog.read / entry.prog.total) * 100) : 0;
        fill.style.width = pct + "%";
        fill.style.backgroundColor = entry.color;
        fill.style.display = "block";
        bar.appendChild(fill);
        var pctEl = document.createElement("span");
        pctEl.className = "dash-science-pct";
        pctEl.textContent = entry.prog.read + "/" + entry.prog.total;

        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(bar);
        row.appendChild(pctEl);
        row.addEventListener("click", function () {
          switchDiscipline(entry.id);
        });
        rows.appendChild(row);
      });
      domBox.appendChild(rows);
      domList.appendChild(domBox);
    });
    rightPanel.appendChild(domList);

    twoCol.appendChild(leftPanel);
    twoCol.appendChild(rightPanel);
    frag.appendChild(twoCol);

    els.dashboardView.appendChild(frag);
  }

  function renderActiveFilterBar() {
    if (!els.activeFilterBar) return;
    if (state.dashboardOpen || state.extraView) {
      els.activeFilterBar.hidden = true;
      return;
    }
    var chips = [];
    if (state.search.trim()) {
      chips.push({
        label: 'Search: "' + state.search.trim() + '"',
        clear: function () {
          state.search = "";
          els.searchInput.value = "";
        },
      });
    }
    if (state.tradition !== "all") {
      chips.push({
        label: "Tradition: " + formatTraditionLabel(state.tradition),
        clear: function () {
          state.tradition = "all";
          setTraditionFilter("all");
        },
      });
    }
    if (state.statusFilter !== "all") {
      chips.push({
        label: "Status: " + state.statusFilter,
        clear: function () {
          state.statusFilter = "all";
          els.statusFilter.value = "all";
          updateViewMenuBadge();
        },
      });
    }
    if (state.showCore) {
      chips.push({
        label: "Core Path",
        clear: function () {
          state.showCore = false;
          els.toggleCore.setAttribute("aria-pressed", "false");
          updateViewMenuBadge();
        },
      });
    }

    els.activeFilterBar.innerHTML = "";
    if (!chips.length) {
      els.activeFilterBar.hidden = true;
      return;
    }
    els.activeFilterBar.hidden = false;
    var prefix = document.createElement("span");
    prefix.textContent = "Active filters:";
    els.activeFilterBar.appendChild(prefix);

    chips.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "active-filter-chip";
      btn.textContent = c.label + " ✕";
      btn.addEventListener("click", function () {
        c.clear();
        updateHighlights();
      });
      els.activeFilterBar.appendChild(btn);
    });

    if (chips.length > 1) {
      var resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn-link";
      resetBtn.textContent = "Reset all";
      resetBtn.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.clear();
        });
        updateHighlights();
      });
      els.activeFilterBar.appendChild(resetBtn);
    }
  }

  function stripLeadingArticle(text) {
    return String(text || "").replace(/^(?:the|an|a|on|of)\s+/i, "");
  }

  function normalizeForSort(text) {
    var s = String(text || "");
    if (typeof s.normalize === "function") {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return s.trim().toLowerCase();
  }

  function getAlphaKey(text, stripArticle) {
    var base = stripArticle ? stripLeadingArticle(text) : String(text || "");
    var norm = normalizeForSort(base).replace(/^[^a-z0-9]+/i, "");
    if (!norm) return "#";
    var ch = norm.charAt(0).toUpperCase();
    return ch >= "A" && ch <= "Z" ? ch : "#";
  }

  // ---------- Thinkers: one person, entries in several sciences ----------
  // A person has one entry per science, and the author line is spelled a little
  // differently from science to science ("F. A. Hayek", "Friedrich Hayek",
  // "Hayek"), so names are matched on surname plus first name or initial.

  var NAME_TITLES = {
    st: true, saint: true, sir: true, pope: true, prince: true, king: true,
    emperor: true, imam: true, rabbi: true, sri: true, dr: true, the: true, with: true,
  };

  // "Karl Marx & Friedrich Engels" -> two names; parentheses that list several
  // people ("Kyoto School (Nishida Kitarō, Nishitani Keiji)") add those names too.
  function splitAuthorNames(author) {
    var extra = [];
    var text = String(author || "").replace(/\(([^)]*)\)/g, function (_, inner) {
      if (/[,&;]/.test(inner)) extra.push(inner);
      return " ";
    });
    return [text]
      .concat(extra)
      .join(";")
      .split(/\s*(?:;|&|,|\band\b|\bet al\.?)\s*/)
      .map(function (s) {
        return s.replace(/\s+/g, " ").trim();
      })
      .filter(function (s) {
        return /[A-Za-zÀ-ɏ]/.test(s) && !/^(?:jr|sr|eds?|others|attributed)\.?$/i.test(s);
      });
  }

  function nameParts(name) {
    var tokens = normalizeForSort(name)
      .split(/\s+/)
      .map(function (t) {
        return t.replace(/[^a-z0-9.]/g, "");
      })
      .filter(function (t) {
        return t && t !== ".";
      });
    while (tokens.length > 1 && NAME_TITLES[tokens[0].replace(/\./g, "")]) tokens.shift();
    if (!tokens.length) return null;
    var surname = tokens[tokens.length - 1].replace(/\./g, "");
    if (!surname) return null;
    if (tokens.length === 1) return { surname: surname, first: null, isInitial: false };
    var first = tokens[0];
    var bare = first.replace(/\./g, "");
    var isInitial = first.indexOf(".") !== -1 || bare.length <= 1;
    return { surname: surname, first: isInitial ? bare.charAt(0) : bare, isInitial: isInitial };
  }

  // Groups index entries into people. Within one surname, full first names are
  // different people; an initial or a bare surname joins the one person it can
  // only mean, and otherwise stands alone.
  function buildThinkers(entries) {
    var bySurname = new Map();
    var people = [];
    entries.forEach(function (entry) {
      var named = false;
      splitAuthorNames(entry.author).forEach(function (name) {
        // "Anonymous" is many different people: never merge it.
        if (/^(?:anonymous|unknown|various)\b/i.test(name)) return;
        var p = nameParts(name);
        if (!p) return;
        named = true;
        if (!bySurname.has(p.surname)) bySurname.set(p.surname, []);
        bySurname.get(p.surname).push({ entry: entry, name: name, first: p.first, isInitial: p.isInitial });
      });
      if (!named) {
        var sortName = normalizeForSort(entry.author).replace(/^[^a-z0-9]+/, "") || "#";
        people.push({
          key: "entry|" + entry.id,
          surname: sortName,
          first: "",
          names: [entry.author],
          label: entry.author,
          entries: [entry],
          scienceCount: 1,
        });
      }
    });

    bySurname.forEach(function (recs, surname) {
      var clusters = new Map();
      function personFor(key) {
        if (!clusters.has(key)) {
          clusters.set(key, { key: surname + "|" + key, surname: surname, first: key, names: [], entries: [] });
        }
        return clusters.get(key);
      }
      function add(person, rec) {
        person.names.push(rec.name);
        if (person.entries.indexOf(rec.entry) === -1) person.entries.push(rec.entry);
      }
      recs
        .filter(function (r) {
          return r.first && !r.isInitial;
        })
        .forEach(function (r) {
          add(personFor(r.first), r);
        });
      recs
        .filter(function (r) {
          return r.first && r.isInitial;
        })
        .forEach(function (r) {
          var same = Array.from(clusters.keys()).filter(function (k) {
            return k.charAt(0) === r.first;
          });
          add(personFor(same.length === 1 ? same[0] : r.first), r);
        });
      recs
        .filter(function (r) {
          return !r.first;
        })
        .forEach(function (r) {
          var keys = Array.from(clusters.keys());
          add(personFor(keys.length === 1 ? keys[0] : ""), r);
        });
      clusters.forEach(function (person) {
        person.label = person.names.reduce(function (best, n) {
          return n.length > best.length ? n : best;
        }, "");
        var sciences = new Set(
          person.entries.map(function (e) {
            return e.disciplineId;
          })
        );
        person.scienceCount = sciences.size;
        people.push(person);
      });
    });

    people.sort(function (a, b) {
      if (a.surname !== b.surname) return a.surname < b.surname ? -1 : 1;
      return a.first < b.first ? -1 : a.first > b.first ? 1 : 0;
    });
    return people;
  }

  // How many replies touch each entry, either way.
  function getReplyCounts() {
    var counts = new Map();
    function bump(id) {
      counts.set(id, (counts.get(id) || 0) + 1);
    }
    DISCIPLINES.forEach(function (disc) {
      getAllBooksForDiscipline(disc).forEach(function (book) {
        (book.repliesTo || []).forEach(function (ref) {
          bump(ref.id);
          bump(book.id);
        });
      });
    });
    CROSS_LINKS.forEach(function (l) {
      bump(l.from);
      bump(l.to);
    });
    return counts;
  }

  function collectAllIndexEntries() {
    var universalRank = new Map();
    UNIVERSAL_ERAS.forEach(function (era, idx) {
      universalRank.set(era.id, idx);
    });
    var entries = [];
    DISCIPLINES.forEach(function (disc, discIdx) {
      var eraToUniversal = new Map();
      var eraLabels = new Map();
      var traditionLabels = new Map();
      (disc.eras || []).forEach(function (era) {
        eraToUniversal.set(era.id, era.universalEra || "later");
        eraLabels.set(era.id, era.label);
      });
      (disc.traditions || []).forEach(function (t) {
        traditionLabels.set(t.id, t.label);
      });
      var progressMap = state.progressByDiscipline[disc.id] || {};
      var books = getAllBooksForDiscipline(disc);
      books.forEach(function (book) {
        var uEra = book.universalEra || eraToUniversal.get(book.era) || "later";
        var status = (progressMap[book.id] && progressMap[book.id].status) || "unread";
        entries.push({
          id: book.id,
          title: book.title || "",
          author: book.author || "",
          year: book.year || "",
          tagline: book.tagline || "",
          disciplineId: disc.id,
          disciplineIdx: discIdx,
          disciplineName: disc.name,
          disciplineShortName: disc.shortName,
          disciplineColor: disc.color,
          disciplineSoft: disc.soft,
          universalEra: uEra,
          universalEraRank: universalRank.has(uEra) ? universalRank.get(uEra) : UNIVERSAL_ERAS.length,
          status: status,
          searchBlob: normalizeForSort(
            [
              book.author,
              book.title,
              book.year,
              book.tagline,
              disc.name,
              disc.shortName,
              traditionLabels.get(book.tradition) || "",
              eraLabels.get(book.era) || "",
            ].join(" ")
          ),
        });
      });
    });
    return entries;
  }

  function populateIndexDisciplineFilter() {
    if (!els.indexDisciplineFilter) return;
    var current = els.indexDisciplineFilter.value || "all";
    els.indexDisciplineFilter.innerHTML = "";
    var total = 0;
    var counts = DISCIPLINES.map(function (d) {
      var c = getAllBooksForDiscipline(d).length;
      total += c;
      return { d: d, count: c };
    });
    var allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All subjects (" + total + ")";
    els.indexDisciplineFilter.appendChild(allOpt);
    counts.forEach(function (item) {
      var opt = document.createElement("option");
      opt.value = item.d.id;
      opt.textContent = item.d.shortName + " (" + item.count + ")";
      els.indexDisciplineFilter.appendChild(opt);
    });
    if (
      Array.prototype.some.call(els.indexDisciplineFilter.options, function (o) {
        return o.value === current;
      })
    ) {
      els.indexDisciplineFilter.value = current;
    }
  }

  var INDEX_BLOCK_ROWS = 25;
  var indexBlocks = [];
  var indexLetterBlocks = new Map();
  var indexObserver = null;
  var fillIndexBlock = null;

  // ---------- Search ----------
  // Words match from their start ("war" finds "warfare", not "Toyota"), accents and
  // apostrophes don't matter, and a misspelt name falls back to the nearest one.
  function searchWords(text) {
    var s = normalizeForSort(text).replace(/[\u02b0-\u02ff]/g, "");
    var plain = s.replace(/['’‘]/g, "");
    if (plain !== s) s = plain + " " + s;
    return " " + s.replace(/[\s\-‐-―'’‘"“”.,:;!?()[\]{}<>\/&·…«»『』「」=+*|]+/g, " ").trim() + " ";
  }

  function hasWord(words, token) {
    // Chinese and Japanese are written without spaces, so there any position counts.
    return words.indexOf(/[^\u0000-\u024f]/.test(token) ? token : " " + token) !== -1;
  }

  function hasAllWords(words, tokens) {
    return tokens.every(function (t) {
      return hasWord(words, t);
    });
  }

  var searchFields = new Map();

  function fieldsFor(entry) {
    var f = searchFields.get(entry.id);
    if (!f || f.source !== entry.searchBlob) {
      f = {
        source: entry.searchBlob,
        title: searchWords(entry.title),
        author: searchWords(entry.author),
        tagline: searchWords(entry.tagline),
        all: searchWords(entry.searchBlob),
      };
      searchFields.set(entry.id, f);
    }
    return f;
  }

  // How well an entry answers the search; 0 means not at all.
  function scoreEntry(entry, tokens) {
    var f = fieldsFor(entry);
    if (!hasAllWords(f.all, tokens)) return 0;
    var phrase = " " + tokens.join(" ");
    if (f.title === phrase + " ") return 100;
    if (f.author.indexOf(phrase + " ") !== -1) return 80;
    if (f.title.indexOf(phrase + " ") !== -1) return 70;
    if (f.title.indexOf(phrase) !== -1 || f.author.indexOf(phrase) !== -1) return 60;
    if (hasAllWords(f.title, tokens)) return 50;
    if (hasAllWords(f.author + f.title, tokens)) return 45;
    if (f.tagline.indexOf(phrase + " ") !== -1) return 30;
    if (hasAllWords(f.tagline, tokens)) return 20;
    return 10;
  }

  // Edits needed to turn one word into another, swaps included; gives up past the limit.
  function editDistance(a, b, limit) {
    if (Math.abs(a.length - b.length) > limit) return limit + 1;
    var before = null;
    var prev = [];
    for (var j = 0; j <= b.length; j++) prev.push(j);
    for (var i = 1; i <= a.length; i++) {
      var row = [i];
      var best = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, before[j - 2] + 1);
        row.push(v);
        if (v < best) best = v;
      }
      if (best > limit) return limit + 1;
      before = prev;
      prev = row;
    }
    return prev[b.length];
  }

  // The nearest real words for a search that found nothing, or null.
  function correctTokens(tokens, entries) {
    var counts = new Map();
    entries.forEach(function (e) {
      var f = fieldsFor(e);
      (f.author + f.title).split(" ").forEach(function (w) {
        if (w.length > 3) counts.set(w, (counts.get(w) || 0) + 1);
      });
    });
    var changed = false;
    var fixed = tokens.map(function (t) {
      if (t.length < 4 || entries.some(function (e) { return hasWord(fieldsFor(e).all, t); })) return t;
      var limit = t.length > 6 ? 2 : 1;
      var best = null;
      counts.forEach(function (n, w) {
        var d = editDistance(t, w, limit);
        if (d <= limit && (!best || d < best.d || (d === best.d && n > best.n))) best = { w: w, d: d, n: n };
      });
      if (!best) return t;
      changed = true;
      return best.w;
    });
    return changed ? fixed : null;
  }

  // Ideas, debates, trails and subjects that answer the search, best first.
  function findTopics(tokens) {
    var seen = new Set();
    var found = [];
    function add(kind, name, more, open) {
      var label = searchWords(name);
      var phrase = " " + tokens.join(" ");
      var score = label === phrase + " " ? 4 : label.indexOf(phrase) !== -1 ? 3 : hasAllWords(label, tokens) ? 2 :
        tokens.every(function (t) { return (label + searchWords(more)).indexOf(" " + t + " ") !== -1; }) ? 1 : 0;
      if (score) found.push({ kind: kind, name: name, more: more, score: score, open: open });
    }
    function inView(view, id) {
      return function () {
        openExtraView(view);
        var v = extraViews.get(view);
        if (v && v.show) v.show(id);
      };
    }
    DISCIPLINES.forEach(function (d) {
      getAllBooksForDiscipline(d).forEach(function (b) { seen.add(b.id); });
      add("Subject", d.name, d.shortName || "", function () { switchDiscipline(d.id); });
    });
    function visible(ids, least) {
      return ids.filter(function (id) { return seen.has(id); }).length >= least;
    }
    ((window.GenealogyIdeas || {}).ideas || []).forEach(function (i) {
      if (visible(i.works.map(function (w) { return w.id; }), 1)) add("Idea", i.label, i.summary, inView("rivers", i.id));
    });
    (window.GenealogyDebates || []).forEach(function (d) {
      var sides = d.sides.filter(function (s) { return visible(s.works, 1); });
      if (sides.length > 1) add("Debate", d.question, d.topic + ": " + sides.map(function (s) { return s.name; }).join(" / "), inView("debates", d.id));
    });
    (window.GenealogyTrails || []).forEach(function (t) {
      if (visible(t.stops.map(function (s) { return s[0]; }), 3)) add("Trail", t.title, t.intro, inView("trails", t.id));
    });
    return found.sort(function (a, b) { return b.score - a.score; }).slice(0, 6);
  }

  function buildTopics(topics) {
    var section = document.createElement("section");
    section.className = "index-topics";
    section.setAttribute("aria-label", "Ideas, debates, trails and subjects");
    topics.forEach(function (t) {
      var row = document.createElement("button");
      row.type = "button";
      row.className = "index-row index-topic";
      var kind = document.createElement("span");
      kind.className = "index-topic-kind";
      kind.textContent = t.kind;
      var main = document.createElement("span");
      main.className = "index-row-main";
      var name = document.createElement("span");
      name.className = "index-row-title";
      name.textContent = t.name;
      main.appendChild(name);
      if (t.kind !== "Subject") {
        var more = document.createElement("span");
        more.className = "index-row-tagline";
        more.textContent = t.more;
        main.appendChild(more);
      }
      row.appendChild(kind);
      row.appendChild(main);
      row.addEventListener("click", function () {
        els.indexDialog.close();
        t.open();
      });
      section.appendChild(row);
    });
    return section;
  }

  // Typing sorts by best match; clearing the box goes back to the list by thinker.
  function onIndexSearchInput() {
    var typed = Boolean(els.indexSearch.value.trim());
    if (typed && els.indexGroupBy.value === "thinker") els.indexGroupBy.value = "best";
    else if (!typed && els.indexGroupBy.value === "best") els.indexGroupBy.value = "thinker";
    renderIndexModal();
  }

  function renderIndexModal() {
    if (!els.indexResults) return;
    if (indexObserver) indexObserver.disconnect();
    indexObserver = null;
    indexBlocks = [];
    indexLetterBlocks = new Map();
    var allEntries = collectAllIndexEntries();
    var queryTokens = searchWords(els.indexSearch.value.replace(/['’‘]/g, "")).split(" ").filter(Boolean);
    var discFilter = els.indexDisciplineFilter.value || "all";
    var statusFilter = els.indexStatusFilter.value || "all";
    var groupBy = els.indexGroupBy.value || "thinker";
    if (groupBy === "best" && !queryTokens.length) groupBy = "thinker";
    var multiOnly = Boolean(els.indexMultiOnly && els.indexMultiOnly.checked);

    var inFilters = allEntries.filter(function (entry) {
      if (discFilter !== "all" && entry.disciplineId !== discFilter) return false;
      return statusFilter === "all" || entry.status === statusFilter;
    });
    var scores = new Map();
    function matches(tokens) {
      if (!tokens.length) return inFilters.slice();
      return inFilters.filter(function (entry) {
        var score = scoreEntry(entry, tokens);
        if (score) scores.set(entry, score);
        return score > 0;
      });
    }
    var filtered = matches(queryTokens);
    var topics = queryTokens.length ? findTopics(queryTokens) : [];
    var corrected = null;
    if (queryTokens.length && !filtered.length && !topics.length) {
      corrected = correctTokens(queryTokens, allEntries);
      if (corrected) {
        filtered = matches(corrected);
        topics = findTopics(corrected);
        if (!filtered.length && !topics.length) corrected = null;
      }
    }

    var thinkers = buildThinkers(allEntries);
    var multiCount = thinkers.filter(function (p) {
      return p.scienceCount > 1;
    }).length;
    if (els.indexSummaryPill) {
      els.indexSummaryPill.textContent =
        allEntries.length +
        " entries · " +
        DISCIPLINES.length +
        " subjects · " +
        multiCount +
        " thinkers in 2+ subjects";
    }
    if (els.indexMultiWrap) els.indexMultiWrap.hidden = groupBy !== "thinker";

    var universalById = new Map();
    UNIVERSAL_ERAS.forEach(function (era) {
      universalById.set(era.id, era);
    });

    var groups = [];
    var shown = new Set();

    if (groupBy === "thinker") {
      // One group per person, A–Z by surname, with their entries in time order.
      var passing = new Set(filtered);
      thinkers.forEach(function (person) {
        if (multiOnly && person.scienceCount < 2) return;
        var items = person.entries.filter(function (e) {
          return passing.has(e);
        });
        if (!items.length) return;
        items.sort(function (a, b) {
          if (a.universalEraRank !== b.universalEraRank) return a.universalEraRank - b.universalEraRank;
          return a.disciplineIdx - b.disciplineIdx;
        });
        var c = person.surname.charAt(0).toUpperCase();
        groups.push({
          key: person.key,
          label: person.label,
          letter: c >= "A" && c <= "Z" ? c : "#",
          items: items,
          scienceCount: person.scienceCount,
        });
        items.forEach(function (e) {
          shown.add(e);
        });
      });
    } else if (groupBy === "best") {
      // Equal matches: the work with more replies comes first.
      var degree = getReplyCounts();
      filtered.sort(function (a, b) {
        return scores.get(b) - scores.get(a) || (degree.get(b.id) || 0) - (degree.get(a.id) || 0);
      });
      if (filtered.length) groups.push({ key: "best", label: topics.length ? "Works" : "Best matches", letter: "", items: filtered });
      filtered.forEach(function (entry) {
        shown.add(entry);
      });
    } else {
      filtered.sort(function (a, b) {
        if (groupBy === "title") {
          var ta = normalizeForSort(stripLeadingArticle(a.title));
          var tb = normalizeForSort(stripLeadingArticle(b.title));
          if (ta !== tb) return ta < tb ? -1 : 1;
        } else if (groupBy === "discipline") {
          if (a.disciplineIdx !== b.disciplineIdx) return a.disciplineIdx - b.disciplineIdx;
        } else if (groupBy === "era") {
          if (a.universalEraRank !== b.universalEraRank) return a.universalEraRank - b.universalEraRank;
        }
        var aa = normalizeForSort(a.author);
        var ab = normalizeForSort(b.author);
        if (aa !== ab) return aa < ab ? -1 : 1;
        var t2a = normalizeForSort(a.title);
        var t2b = normalizeForSort(b.title);
        return t2a < t2b ? -1 : t2a > t2b ? 1 : 0;
      });

      var groupMap = new Map();
      filtered.forEach(function (entry) {
        var key;
        var label;
        if (groupBy === "author") {
          key = getAlphaKey(entry.author, false);
          label = key;
        } else if (groupBy === "title") {
          key = getAlphaKey(entry.title, true);
          label = key;
        } else if (groupBy === "discipline") {
          key = entry.disciplineId;
          label = entry.disciplineName;
        } else {
          key = entry.universalEra;
          var eraMeta = universalById.get(key);
          label = eraMeta ? eraMeta.label + " (" + eraMeta.period + ")" : key;
        }
        if (!groupMap.has(key)) {
          var g = { key: key, label: label, letter: key, items: [] };
          groupMap.set(key, g);
          groups.push(g);
        }
        groupMap.get(key).items.push(entry);
        shown.add(entry);
      });
    }

    if (els.indexCount) {
      els.indexCount.textContent =
        shown.size === allEntries.length
          ? "Showing all " + allEntries.length + " entries"
          : "Showing " + shown.size + " of " + allEntries.length + " entries";
    }

    var isAlpha = groupBy === "author" || groupBy === "title" || groupBy === "thinker";
    var lettersPresent = new Set();
    groups.forEach(function (g) {
      if (isAlpha && !lettersPresent.has(g.letter)) {
        lettersPresent.add(g.letter);
        g.firstOfLetter = true;
      }
    });
    els.indexAlphaBar.hidden = !isAlpha;
    els.indexAlphaBar.innerHTML = "";
    if (isAlpha) {
      var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");
      var alphaFrag = document.createDocumentFragment();
      letters.forEach(function (letter) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "index-alpha-btn";
        btn.textContent = letter;
        btn.disabled = !lettersPresent.has(letter);
        btn.addEventListener("click", function () {
          fillIndexBlock(indexLetterBlocks.get(letter));
          var target = els.indexResults.querySelector('.index-group[data-letter="' + letter + '"]');
          target.scrollIntoView({ block: "start" });
          // The blocks around it are built now and change height, so settle once more.
          setTimeout(function () {
            target.scrollIntoView({ block: "start" });
          }, 60);
        });
        alphaFrag.appendChild(btn);
      });
      els.indexAlphaBar.appendChild(alphaFrag);
    }

    els.indexResults.innerHTML = "";
    if (corrected) {
      var note = document.createElement("p");
      note.className = "index-corrected";
      note.textContent = "Nothing found for “" + els.indexSearch.value.trim() + "”. Showing “" + corrected.join(" ") + "” instead.";
      els.indexResults.appendChild(note);
    }
    if (topics.length) els.indexResults.appendChild(buildTopics(topics));
    if (!groups.length && topics.length) return;
    if (!groups.length) {
      var empty = document.createElement("div");
      empty.className = "index-empty";
      empty.textContent = "No entries match your filter.";
      els.indexResults.appendChild(empty);
      return;
    }

    function buildGroup(group) {
      var section = document.createElement("section");
      section.className =
        "index-group" +
        (groupBy === "thinker" ? " index-group--person" : "") +
        (group.scienceCount > 1 ? " index-group--multi" : "");
      section.dataset.group = group.key;
      if (group.firstOfLetter) section.dataset.letter = group.letter;

      var header = document.createElement("div");
      header.className = "index-group-header";
      var titleSpan = document.createElement("span");
      titleSpan.textContent = group.label;
      var countSpan = document.createElement("span");
      countSpan.className = "index-group-count";
      countSpan.textContent =
        group.scienceCount > 1 ? group.scienceCount + " subjects" : String(group.items.length);
      if (group.scienceCount > 1) {
        countSpan.title = group.label + " has entries in " + group.scienceCount + " subjects";
      }
      header.appendChild(titleSpan);
      header.appendChild(countSpan);
      section.appendChild(header);

      group.items.forEach(function (entry) {
        var row = document.createElement("button");
        row.type = "button";
        row.className = "index-row";

        var statusEl = document.createElement("span");
        statusEl.className = "index-row-status index-row-status--" + entry.status;
        statusEl.textContent = entry.status === "read" ? "✓" : entry.status === "reading" ? "•" : "";

        var main = document.createElement("div");
        main.className = "index-row-main";

        var line = document.createElement("div");
        line.className = "index-row-line";
        var authorEl = document.createElement("span");
        authorEl.className = "index-row-author";
        authorEl.textContent = entry.author;
        var titleEl = document.createElement("span");
        titleEl.className = "index-row-title";
        titleEl.textContent = entry.title;
        var yearEl = document.createElement("span");
        yearEl.className = "index-row-year";
        yearEl.textContent = "(" + entry.year + ")";
        line.appendChild(authorEl);
        line.appendChild(titleEl);
        line.appendChild(yearEl);

        var taglineEl = document.createElement("div");
        taglineEl.className = "index-row-tagline";
        taglineEl.textContent = entry.tagline;

        main.appendChild(line);
        main.appendChild(taglineEl);

        var pill = document.createElement("span");
        pill.className = "index-disc-pill";
        pill.textContent = entry.disciplineShortName;
        pill.style.setProperty("--tradition-soft", entry.disciplineSoft);
        pill.style.setProperty("--tradition-color", entry.disciplineColor);

        row.appendChild(statusEl);
        row.appendChild(main);
        row.appendChild(pill);

        row.addEventListener("click", function () {
          els.indexDialog.close();
          switchDiscipline(entry.disciplineId, entry.id);
        });

        section.appendChild(row);
      });

      return section;
    }

    // Thousands of rows at once take seconds to lay out on a phone. Groups are put in
    // blocks, and a block's rows are only built when it comes near the screen.
    var frag = document.createDocumentFragment();
    var block = null;
    groups.forEach(function (group) {
      if (!block || block.rows >= INDEX_BLOCK_ROWS) {
        block = { el: document.createElement("div"), groups: [], rows: 0 };
        indexBlocks.push(block);
        frag.appendChild(block.el);
      }
      block.groups.push(group);
      block.rows += group.items.length;
      if (group.firstOfLetter) indexLetterBlocks.set(group.letter, block);
    });
    fillIndexBlock = function (b) {
      if (!b.groups) return;
      var content = document.createDocumentFragment();
      b.groups.forEach(function (group) {
        content.appendChild(buildGroup(group));
      });
      b.groups = null;
      b.el.style.height = "";
      b.el.appendChild(content);
      if (indexObserver) indexObserver.unobserve(b.el);
    };
    indexBlocks.forEach(function (b) {
      // A rough height keeps the scroll bar honest until the rows are there.
      b.el.style.height = b.rows * 90 + b.groups.length * 45 + "px";
    });
    els.indexResults.appendChild(frag);
    els.indexResults.scrollTop = 0;
    fillIndexBlock(indexBlocks[0]);
    indexObserver = new IntersectionObserver(
      function (seen) {
        seen.forEach(function (one) {
          if (!one.isIntersecting) return;
          fillIndexBlock(
            indexBlocks.find(function (b) {
              return b.el === one.target;
            })
          );
        });
      },
      { root: els.indexResults, rootMargin: "800px 0px" }
    );
    indexBlocks.forEach(function (b) {
      if (b.groups) indexObserver.observe(b.el);
    });
  }

  function openIndexModal() {
    if (!els.indexDialog) return;
    setViewMenuOpen(false);
    populateIndexDisciplineFilter();
    renderIndexModal();
    if (!els.indexDialog.open) {
      els.indexDialog.showModal();
    }
    if (els.indexSearch) {
      els.indexSearch.focus();
    }
  }

  // ---------- Path Finder ----------
  // The shortest chain of replies between any two entries, across all subjects.

  var pathPick = { from: null, to: null };
  var pathGraph = null;
  var pathLast = null;

  // Every entry of every subject, joined by its replies and by the links between subjects.
  function getPathGraph() {
    if (pathGraph) return pathGraph;
    var nodes = new Map();
    var up = new Map();
    var down = new Map();
    DISCIPLINES.forEach(function (d) {
      getAllBooksForDiscipline(d).forEach(function (b) {
        nodes.set(b.id, {
          book: b,
          disc: d,
          blob: normalizeForSort([b.author, b.title, b.year, d.shortName || d.name].join(" ")),
        });
        up.set(b.id, []);
        down.set(b.id, []);
      });
    });
    function link(fromId, toId, note, kind, bridge) {
      if (!nodes.has(fromId) || !nodes.has(toId) || fromId === toId) return;
      var known = up.get(toId).some(function (e) {
        return e.id === fromId;
      });
      if (known) return;
      up.get(toId).push({ id: fromId, note: note || "", kind: kind || "", bridge: bridge });
      down.get(fromId).push({ id: toId, note: note || "", kind: kind || "", bridge: bridge });
    }
    nodes.forEach(function (info, id) {
      (Array.isArray(info.book.repliesTo) ? info.book.repliesTo : []).forEach(function (r) {
        if (r && r.id) link(r.id, id, r.note, r.kind, false);
      });
    });
    CROSS_LINKS.forEach(function (l) {
      if (l) link(l.from, l.to, l.note, l.kind, true);
    });
    pathGraph = { nodes: nodes, up: up, down: down };
    return pathGraph;
  }

  // Prefers a line of descent (each step answers the one before), in either
  // direction; failing that, the shortest connection that ignores direction.
  // Each step says whether the next entry answers this one ("down") or this
  // entry answers the next one ("up").
  function findReplyPath(g, a, b) {
    function search(start, goal, useDown, useUp) {
      var prev = new Map();
      prev.set(start, null);
      var queue = [start];
      var head = 0;
      while (head < queue.length) {
        var cur = queue[head];
        head += 1;
        if (cur === goal) break;
        var next = [];
        if (useDown) {
          g.down.get(cur).forEach(function (e) {
            next.push({ id: e.id, dir: "down", edge: e });
          });
        }
        if (useUp) {
          g.up.get(cur).forEach(function (e) {
            next.push({ id: e.id, dir: "up", edge: e });
          });
        }
        next.forEach(function (step) {
          if (!prev.has(step.id)) {
            prev.set(step.id, { from: cur, dir: step.dir, edge: step.edge });
            queue.push(step.id);
          }
        });
      }
      if (!prev.has(goal)) return null;
      var ids = [goal];
      var steps = [];
      var node = goal;
      while (prev.get(node)) {
        var p = prev.get(node);
        steps.unshift({ dir: p.dir, edge: p.edge });
        ids.unshift(p.from);
        node = p.from;
      }
      return { ids: ids, steps: steps };
    }
    var forward = search(a, b, true, false);
    if (forward) return { mode: "forward", ids: forward.ids, steps: forward.steps };
    var backward = search(b, a, true, false);
    if (backward) return { mode: "backward", ids: backward.ids, steps: backward.steps };
    var any = search(a, b, true, true);
    return any ? { mode: "mixed", ids: any.ids, steps: any.steps } : null;
  }

  function pathEntryLabel(info) {
    return info.book.author + " — " + info.book.title;
  }

  function pathMessage(text) {
    var p = document.createElement("p");
    p.className = "path-message";
    p.textContent = text;
    return p;
  }

  function renderPathResult() {
    var box = els.pathResult;
    if (!box) return;
    box.innerHTML = "";
    pathLast = null;
    els.pathShowTreeBtn.disabled = true;

    if (!pathPick.from || !pathPick.to) {
      box.appendChild(pathMessage("Choose two entries, from any subject, to see the chain of replies between them."));
      return;
    }
    if (pathPick.from === pathPick.to) {
      box.appendChild(pathMessage("That is the same entry twice. Choose a different one."));
      return;
    }
    var g = getPathGraph();
    var result = findReplyPath(g, pathPick.from, pathPick.to);
    if (!result) {
      box.appendChild(pathMessage("No chain of replies connects these two entries."));
      return;
    }
    pathLast = result;
    els.pathShowTreeBtn.disabled = false;

    var stepCount = result.steps.length;
    var stepsText = stepCount + " step" + (stepCount === 1 ? "" : "s");
    var first = g.nodes.get(result.ids[0]);
    var last = g.nodes.get(result.ids[result.ids.length - 1]);
    var lead;
    if (result.mode === "mixed") {
      lead =
        "Neither descends from the other, but they are connected in " +
        stepsText +
        " through shared sources and answers.";
    } else {
      lead =
        last.book.author +
        " descends from " +
        first.book.author +
        " through a line of replies " +
        stepsText +
        " long.";
    }
    box.appendChild(pathMessage(lead));

    var list = document.createElement("ol");
    list.className = "path-chain";
    result.ids.forEach(function (id, i) {
      var info = g.nodes.get(id);
      var node = document.createElement("li");
      node.className = "path-node";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "path-node-btn";
      btn.style.setProperty("--tradition-color", info.disc.color);
      btn.style.setProperty("--tradition-soft", info.disc.soft || "");
      btn.title = "Open in " + info.disc.name;

      var meta = document.createElement("span");
      meta.className = "path-node-meta";
      meta.textContent = info.book.year + " · " + (info.disc.shortName || info.disc.name);
      var name = document.createElement("span");
      name.className = "path-node-name";
      name.textContent = pathEntryLabel(info);
      btn.appendChild(meta);
      btn.appendChild(name);
      btn.addEventListener("click", function () {
        els.pathDialog.close();
        switchDiscipline(info.disc.id, id);
      });
      node.appendChild(btn);
      list.appendChild(node);

      var step = result.steps[i];
      if (!step) return;
      var stepEl = document.createElement("li");
      stepEl.className = "path-step path-step--" + step.dir;
      var label = document.createElement("span");
      label.className = "path-step-label";
      label.textContent = step.dir === "down" ? "↓ is answered by" : "↑ replies to";
      stepEl.appendChild(label);
      if (step.edge.bridge) {
        var bridgeTag = document.createElement("span");
        bridgeTag.className = "cross-science-tag";
        bridgeTag.textContent = "Across subjects";
        stepEl.appendChild(bridgeTag);
      }
      if (step.edge.kind && LINK_KIND_LABELS[step.edge.kind]) {
        var kindTag = document.createElement("span");
        kindTag.className = "link-kind-tag link-kind-tag--" + step.edge.kind;
        kindTag.textContent = LINK_KIND_LABELS[step.edge.kind];
        kindTag.title = LINK_KIND_TITLES[step.edge.kind];
        stepEl.appendChild(kindTag);
      }
      if (step.edge.note) {
        var note = document.createElement("span");
        note.className = "path-step-note";
        note.textContent = step.edge.note;
        stepEl.appendChild(note);
      }
      list.appendChild(stepEl);
    });
    box.appendChild(list);
  }

  // A search box with a short list of matching entries under it.
  function setupPathPicker(end) {
    var wrap = els.pathDialog.querySelector('.path-picker[data-end="' + end + '"]');
    if (!wrap) return;
    var input = wrap.querySelector("input");
    var list = wrap.querySelector(".path-suggestions");
    var options = [];
    var active = -1;

    function close() {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      active = -1;
    }

    function choose(id) {
      var info = getPathGraph().nodes.get(id);
      if (!info) return;
      pathPick[end] = id;
      input.value = pathEntryLabel(info);
      close();
      renderPathResult();
    }

    function markActive() {
      Array.prototype.forEach.call(list.children, function (li, i) {
        li.classList.toggle("is-active", i === active);
        li.setAttribute("aria-selected", String(i === active));
      });
    }

    function refresh() {
      pathPick[end] = null;
      renderPathResult();
      list.innerHTML = "";
      options = [];
      var tokens = normalizeForSort(input.value).split(/\s+/).filter(Boolean);
      if (!tokens.length) {
        close();
        return;
      }
      var matches = [];
      getPathGraph().nodes.forEach(function (info, id) {
        for (var i = 0; i < tokens.length; i += 1) {
          if (info.blob.indexOf(tokens[i]) === -1) return;
        }
        var author = normalizeForSort(info.book.author);
        matches.push({ id: id, info: info, rank: author.indexOf(tokens[0]) === 0 ? 0 : 1 });
      });
      matches.sort(function (a, b) {
        return a.rank - b.rank;
      });
      options = matches.slice(0, 8);
      if (!options.length) {
        var none = document.createElement("li");
        none.className = "path-suggestion path-suggestion--none";
        none.textContent = "No entry matches";
        list.appendChild(none);
      }
      options.forEach(function (opt, i) {
        var li = document.createElement("li");
        li.className = "path-suggestion";
        li.setAttribute("role", "option");
        li.id = "path-" + end + "-opt-" + i;
        var name = document.createElement("span");
        name.textContent = pathEntryLabel(opt.info);
        var meta = document.createElement("span");
        meta.className = "path-suggestion-meta";
        meta.textContent = opt.info.book.year + " · " + (opt.info.disc.shortName || opt.info.disc.name);
        li.appendChild(name);
        li.appendChild(meta);
        li.addEventListener("click", function () {
          choose(opt.id);
        });
        list.appendChild(li);
      });
      active = options.length ? 0 : -1;
      markActive();
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", refresh);
    input.addEventListener("keydown", function (e) {
      if (list.hidden || !options.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = Math.min(options.length - 1, active + 1);
        markActive();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = Math.max(0, active - 1);
        markActive();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (active >= 0) choose(options[active].id);
      } else if (e.key === "Escape") {
        // Close the list, not the whole dialog
        e.preventDefault();
        close();
      }
    });
    input.addEventListener("blur", function () {
      window.setTimeout(close, 150);
    });
    // Keep focus in the box while a suggestion is clicked.
    list.addEventListener("mousedown", function (e) {
      e.preventDefault();
    });

    wrap.setValue = function (id) {
      var info = id ? getPathGraph().nodes.get(id) : null;
      pathPick[end] = info ? id : null;
      input.value = info ? pathEntryLabel(info) : "";
      close();
    };
    wrap.focusInput = function () {
      input.focus();
    };
  }

  function getPathPicker(end) {
    return els.pathDialog.querySelector('.path-picker[data-end="' + end + '"]');
  }

  function openPathFinder(fromId) {
    if (!els.pathDialog) return;
    setViewMenuOpen(false);
    pathGraph = null; // custom entries may have changed
    if (fromId) {
      getPathPicker("from").setValue(fromId);
      if (pathPick.to === fromId) getPathPicker("to").setValue(null);
    }
    renderPathResult();
    if (!els.pathDialog.open) els.pathDialog.showModal();
    getPathPicker(pathPick.from ? "to" : "from").focusInput();
  }

  function showPathOnTree() {
    if (!pathLast) return;
    var ids = pathLast.ids.slice();
    els.pathDialog.close();
    switchDiscipline("all", null, { pathIds: ids });
    requestAnimationFrame(function () {
      var card = cardElements.get(ids[0]);
      if (card) card.scrollIntoView({ behavior: scrollBehavior(), block: "center", inline: "center" });
    });
  }

  function clearPath() {
    if (!state.pathIds) return;
    state.pathIds = null;
    updateHighlights();
  }

  function updatePathBanner() {
    if (!els.pathBanner) return;
    var ids = state.pathIds;
    els.pathBanner.hidden = !ids;
    if (!ids) return;
    var names = ids
      .map(function (id) {
        var b = graph.byId.get(id);
        return b ? b.author : null;
      })
      .filter(Boolean);
    els.pathBannerText.textContent =
      "Path: " + names.join(" → ") + " (" + (ids.length - 1) + " step" + (ids.length === 2 ? "" : "s") + ")";
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", function () {
      state.search = els.searchInput.value;
      updateHighlights();
    });

    els.statusFilter.addEventListener("change", function () {
      state.statusFilter = els.statusFilter.value;
      updateViewMenuBadge();
      updateHighlights();
    });

    els.eraJump.addEventListener("change", function () {
      var eraId = els.eraJump.value;
      if (!eraId) return;
      scrollToEra(eraId);
      els.eraJump.value = "";
    });

    function setLineageMode(mode) {
      state.lineageMode = mode;
      els.modeDirect.classList.toggle("is-active", mode === "direct");
      els.modeFull.classList.toggle("is-active", mode === "full");
      updateViewMenuBadge();
      updateHighlights();
    }

    els.modeDirect.addEventListener("click", function () {
      setLineageMode("direct");
    });
    els.modeFull.addEventListener("click", function () {
      setLineageMode("full");
    });

    els.toggleBridges.addEventListener("click", function () {
      state.showBridges = !state.showBridges;
      els.toggleBridges.setAttribute("aria-pressed", String(state.showBridges));
      updateViewMenuBadge();
      updateHighlights();
    });

    els.toggleCross.addEventListener("click", function () {
      state.showCross = !state.showCross;
      els.toggleCross.setAttribute("aria-pressed", String(state.showCross));
      updateViewMenuBadge();
      updateHighlights();
    });

    els.toggleCore.addEventListener("click", function () {
      state.showCore = !state.showCore;
      els.toggleCore.setAttribute("aria-pressed", String(state.showCore));
      updateViewMenuBadge();
      updateHighlights();
    });

    if (els.togglePopCulture) {
      els.togglePopCulture.addEventListener("click", function () {
        state.showPopCulture = !state.showPopCulture;
        try {
          localStorage.setItem(SHOW_POP_STORAGE_KEY, String(state.showPopCulture));
        } catch (_) {
          // Ignore storage write errors
        }
        syncVisibleCatalog();
        refreshStorageCaches();
        var wasDash = state.dashboardOpen;
        var nextDisc =
          !state.showPopCulture && HIDDEN_POP_DISCIPLINES[state.disciplineId]
            ? "all"
            : state.disciplineId || "all";
        var nextSel =
          nextDisc !== state.disciplineId
            ? null
            : state.selectedId;
        switchDiscipline(nextDisc, nextSel);
        if (wasDash) {
          setDashboardOpen(true);
        }
      });
    }

    els.viewMenuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setViewMenuOpen(els.viewMenuPopover.hidden);
    });

    document.addEventListener("click", function (e) {
      if (
        !els.viewMenuPopover.hidden &&
        !els.viewMenuPopover.contains(e.target) &&
        e.target !== els.viewMenuBtn
      ) {
        setViewMenuOpen(false);
      }
      var subjectBtn = document.getElementById("subject-menu-btn");
      if (
        els.subjectMenuPopover &&
        !els.subjectMenuPopover.hidden &&
        !els.subjectMenuPopover.contains(e.target) &&
        (!subjectBtn || !subjectBtn.contains(e.target))
      ) {
        setSubjectMenuOpen(false);
      }
      if (
        els.cardMiniMenu &&
        !els.cardMiniMenu.hidden &&
        !els.cardMiniMenu.contains(e.target) &&
        !e.target.closest(".book-card")
      ) {
        closeCardMiniMenu();
      }
    });

    if (els.inspectorBackdrop) {
      els.inspectorBackdrop.addEventListener("click", function () {
        closeInspector(false);
      });
    }

    if (els.subjectMenuSearch) {
      els.subjectMenuSearch.addEventListener("input", renderSubjectMenuPopover);
      els.subjectMenuSearch.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          var firstItem = els.subjectMenuGrid && els.subjectMenuGrid.querySelector(".subject-menu-item");
          if (firstItem) {
            e.preventDefault();
            firstItem.click();
          }
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openIndexModal();
        return;
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !state.dashboardOpen &&
        !state.extraView
      ) {
        var tag = document.activeElement && document.activeElement.tagName;
        var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
        var anyModalOpen =
          els.addDialog.open ||
          (els.indexDialog && els.indexDialog.open) ||
          (els.pathDialog && els.pathDialog.open);
        if (!typing && !anyModalOpen && els.searchInput) {
          e.preventDefault();
          els.searchInput.focus();
          return;
        }
      }
      if (e.key === "Escape") {
        if (!els.viewMenuPopover.hidden) setViewMenuOpen(false);
        if (els.subjectMenuPopover && !els.subjectMenuPopover.hidden) setSubjectMenuOpen(false);
        if (els.cardMiniMenu && !els.cardMiniMenu.hidden) {
          closeCardMiniMenu();
          return;
        }
        if (els.appShell && els.appShell.classList.contains("is-sidebar-mobile-open")) {
          closeMobileSidebar();
        }
        var dialogOpen =
          els.addDialog.open ||
          (els.indexDialog && els.indexDialog.open) ||
          (els.pathDialog && els.pathDialog.open);
        if (dialogOpen) return;
        if (state.inspectorOpen) {
          closeInspector(false);
        } else if (state.selectedId) {
          closeInspector(true);
        } else if (state.pathIds) {
          clearPath();
        }
      }
    });

    setupPhoneNav();
    if (els.sidebarToggleBtn) els.sidebarToggleBtn.addEventListener("click", toggleSidebar);
    if (els.sidebarCollapseBtn) els.sidebarCollapseBtn.addEventListener("click", toggleSidebar);
    if (els.sidebarBackdrop) els.sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    if (els.sidebarCmdBtn) {
      els.sidebarCmdBtn.addEventListener("click", function () {
        closeMobileSidebar();
        openIndexModal();
      });
    }
    if (els.openDashboardBtn) {
      els.openDashboardBtn.addEventListener("click", function () {
        closeMobileSidebar();
        setDashboardOpen(!state.dashboardOpen);
      });
    }
    if (els.sidebarAllBtn) {
      els.sidebarAllBtn.addEventListener("click", function () {
        closeMobileSidebar();
        switchDiscipline("all");
      });
    }
    if (els.sidebarPathBtn) {
      els.sidebarPathBtn.addEventListener("click", function () {
        closeMobileSidebar();
        openPathFinder(null);
      });
    }
    if (els.themeToggleBtn) {
      els.themeToggleBtn.addEventListener("click", toggleTheme);
    }

    els.canvas.addEventListener("click", function (e) {
      if ((state.selectedId || (els.cardMiniMenu && !els.cardMiniMenu.hidden)) && !e.target.closest(".book-card")) {
        closeCardMiniMenu();
        closeInspector(true);
      }
    });

    els.clearSelection.addEventListener("click", function () {
      closeCardMiniMenu();
      closeInspector(true);
      clearPath();
    });

    if (els.pathDialog) {
      setupPathPicker("from");
      setupPathPicker("to");
      if (els.openPathFinder) {
        els.openPathFinder.addEventListener("click", function () {
          openPathFinder(null);
        });
      }
      els.closePathModal.addEventListener("click", function () {
        els.pathDialog.close();
      });
      els.pathDoneBtn.addEventListener("click", function () {
        els.pathDialog.close();
      });
      els.pathDialog.addEventListener("click", function (e) {
        if (e.target === els.pathDialog) els.pathDialog.close();
      });
      els.pathSwapBtn.addEventListener("click", function () {
        var from = pathPick.from;
        var to = pathPick.to;
        getPathPicker("from").setValue(to);
        getPathPicker("to").setValue(from);
        renderPathResult();
      });
      els.pathShowTreeBtn.addEventListener("click", showPathOnTree);
      if (els.pathBannerClear) els.pathBannerClear.addEventListener("click", clearPath);
    }

    if (els.exportTextBtn) {
      els.exportTextBtn.addEventListener("click", function () {
        setViewMenuOpen(false);
        exportArrowText();
      });
    }

    els.openAddModal.addEventListener("click", function () {
      setViewMenuOpen(false);
      populateAddBookModal();
      els.addDialog.showModal();
    });

    els.addDisciplineSelect.addEventListener("change", function () {
      populateModalFieldsForDiscipline(els.addDisciplineSelect.value);
    });

    els.closeAddModal.addEventListener("click", function () {
      els.addDialog.close();
    });
    els.cancelAddModal.addEventListener("click", function () {
      els.addDialog.close();
    });

    els.addForm.addEventListener("submit", handleAddBookSubmit);

    if (els.openIndexModal && els.indexDialog) {
      els.openIndexModal.addEventListener("click", openIndexModal);
      els.closeIndexModal.addEventListener("click", function () {
        els.indexDialog.close();
      });
      els.indexDoneBtn.addEventListener("click", function () {
        els.indexDialog.close();
      });
      els.indexDialog.addEventListener("click", function (e) {
        if (e.target === els.indexDialog) {
          els.indexDialog.close();
        }
      });
      els.indexSearch.addEventListener("input", onIndexSearchInput);
      els.indexGroupBy.addEventListener("change", renderIndexModal);
      els.indexDisciplineFilter.addEventListener("change", renderIndexModal);
      els.indexStatusFilter.addEventListener("change", renderIndexModal);
      if (els.indexMultiOnly) els.indexMultiOnly.addEventListener("change", renderIndexModal);
      els.indexResetBtn.addEventListener("click", function () {
        els.indexSearch.value = "";
        els.indexGroupBy.value = "thinker";
        els.indexDisciplineFilter.value = "all";
        els.indexStatusFilter.value = "all";
        if (els.indexMultiOnly) els.indexMultiOnly.checked = false;
        renderIndexModal();
        els.indexSearch.focus();
      });

      // Keyboard: Down from the search box into the list, Up/Down between rows,
      // Enter in the search box opens the first result.
      els.indexSearch.addEventListener("keydown", function (e) {
        var firstRow = els.indexResults.querySelector(".index-row");
        if (!firstRow) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          firstRow.focus();
        } else if (e.key === "Enter") {
          e.preventDefault();
          firstRow.click();
        }
      });
      els.indexResults.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        var rows = Array.prototype.slice.call(els.indexResults.querySelectorAll(".index-row"));
        var i = rows.indexOf(document.activeElement);
        if (i === -1) return;
        e.preventDefault();
        if (e.key === "ArrowDown" && i < rows.length - 1) {
          rows[i + 1].focus();
        } else if (e.key === "ArrowUp") {
          if (i > 0) rows[i - 1].focus();
          else els.indexSearch.focus();
        }
      });
    }

    els.exportJsonBtn.addEventListener("click", function () {
      setViewMenuOpen(false);
      exportJson();
    });

    if (els.importJsonBtn && els.importJsonInput) {
      els.importJsonBtn.addEventListener("click", function () {
        setViewMenuOpen(false);
        els.importJsonInput.value = "";
        els.importJsonInput.click();
      });
      els.importJsonInput.addEventListener("change", function () {
        var file = els.importJsonInput.files && els.importJsonInput.files[0];
        handleImportFile(file);
      });
    }

    // Rows that overflow sideways also scroll with a plain mouse wheel.
    [els.traditionFilters, els.disciplineTabs, els.eraStrip].forEach(function (row) {
      row.addEventListener(
        "wheel",
        function (e) {
          if (e.deltaX || e.ctrlKey || row.scrollWidth <= row.clientWidth) return;
          e.preventDefault();
          row.scrollLeft += e.deltaY;
        },
        { passive: false }
      );
    });

    window.addEventListener("storage", handleExternalStorageChange);
    document.getElementById("save-warning-export").addEventListener("click", exportFullBackup);
    window.addEventListener("beforeunload", function (e) {
      if (unsaved.size) e.preventDefault();
    });

    // Back/forward, or a pasted entry link: open the view and entry it names.
    window.addEventListener("hashchange", function () {
      if (viewFromHash() === "overview") return state.dashboardOpen ? undefined : setDashboardOpen(true);
      if (viewFromHash()) return openExtraView(viewFromHash());
      var target = parseHash();
      if (!target.view) return;
      if (target.view === state.disciplineId) showTree();
      if (target.view !== state.disciplineId) {
        switchDiscipline(target.view, target.entry);
      } else if (target.entry && target.entry !== state.selectedId && graph.byId.has(target.entry)) {
        selectAndScrollTo(target.entry, true);
      } else if (!target.entry && (state.selectedId || state.inspectorOpen)) {
        closeInspector(true);
      }
    });

    window.addEventListener("resize", scheduleEdgeRedraw);
    window.addEventListener("scroll", scheduleEraSpy, { passive: true });
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(scheduleEdgeRedraw);
      resizeObserver.observe(els.erasContainer);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleEdgeRedraw);
    }
  }

  // "Jump to era" scrolls an era to the top of the window; when the header is pinned
  // it must clear the header's real height (2–3 rows when the tabs wrap), not a guess.
  function syncTopbarOffset() {
    var bar = document.querySelector(".topbar");
    if (!bar) return;
    var pinned = window.getComputedStyle(bar).position === "sticky";
    document.documentElement.style.setProperty(
      "--topbar-h",
      pinned ? bar.offsetHeight + "px" : "0px"
    );
  }

  function watchTopbarHeight() {
    var bar = document.querySelector(".topbar");
    if (!bar) return;
    syncTopbarOffset();
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(syncTopbarOffset).observe(bar);
    }
    window.addEventListener("resize", syncTopbarOffset);
  }

  function init() {
    initTheme();
    initSidebar();
    try {
      state.showPopCulture = localStorage.getItem(SHOW_POP_STORAGE_KEY) === "true";
    } catch (_) {
      state.showPopCulture = false;
    }
    syncVisibleCatalog();
    carryOverMoved();
    refreshStorageCaches();
    bindEvents();
    var start = parseHash();
    linkedView = viewFromHash();
    // A first visit opens on the Overview, and keeps doing so until a subject is chosen.
    var firstVisit = false;
    try {
      firstVisit = !start.view && !linkedView && !localStorage.getItem(ACTIVE_DISCIPLINE_KEY);
    } catch (_) {
      // Without storage every visit looks like the first; open the tree as before.
    }
    switchDiscipline(start.view || resolveInitialDisciplineId(), start.entry);
    if (firstVisit) localStorage.removeItem(ACTIVE_DISCIPLINE_KEY);
    if (firstVisit || linkedView === "overview") setDashboardOpen(true);
    watchTopbarHeight();
  }

  init();
})();

(function () {
  "use strict";

  var DISCIPLINES = window.GenealogyDisciplines || [];
  if (!Array.isArray(DISCIPLINES) || DISCIPLINES.length === 0) return;

  var UNIVERSAL_ERAS = window.GenealogyUniversalEras || [];
  var CROSS_LINKS = window.GenealogyCrossLinks || [];
  var ACTIVE_DISCIPLINE_KEY = "ptree_active_discipline_v1";
  var SVG_NS = "http://www.w3.org/2000/svg";

  // Optional `kind` on a reply (used by Mythology): what sort of link the arrow is.
  var LINK_KIND_LABELS = {
    borrowing: "Borrowing",
    inheritance: "Inherited",
    parallel: "Parallel",
    development: "Builds on",
    reception: "Reception",
  };
  var LINK_KIND_TITLES = {
    borrowing: "Borrowed through documented contact between cultures",
    inheritance: "Inherited from a common ancestor, reconstructed by comparison",
    parallel: "A similar story with no demonstrated connection",
    development: "Developed within the same tradition",
    reception: "A later retelling or adaptation",
  };

  var COMPOSITE_VIEWS = [
    {
      id: "all",
      name: "ALL",
      tabClass: "discipline-tab--all",
      title: "ALL — Unified Genealogy",
      subtitle: "All registered sciences combined on one shared chronological timeline",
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
  };

  var graph = null;
  var cardElements = new Map();
  var edgeEntries = [];
  var layoutOrderIndex = new Map();
  var resizeObserver = null;
  var edgeRafId = null;

  var els = {
    disciplineTabs: document.getElementById("discipline-tabs"),
    pageTitle: document.getElementById("page-title"),
    pageSubtitle: document.getElementById("page-subtitle"),
    canvas: document.getElementById("tree-canvas"),
    svg: document.getElementById("tree-edges"),
    erasContainer: document.getElementById("tree-eras"),
    inspector: document.getElementById("inspector"),
    searchInput: document.getElementById("search-input"),
    traditionFilters: document.getElementById("tradition-filters"),
    eraJump: document.getElementById("era-jump"),
    statusFilter: document.getElementById("status-filter"),
    modeDirect: document.getElementById("mode-direct"),
    modeFull: document.getElementById("mode-full"),
    viewMenuBtn: document.getElementById("view-menu-btn"),
    viewMenuBadge: document.getElementById("view-menu-badge"),
    viewMenuPopover: document.getElementById("view-menu-popover"),
    toggleBridges: document.getElementById("toggle-bridges"),
    toggleCross: document.getElementById("toggle-cross"),
    toggleCore: document.getElementById("toggle-core"),
    lineageHint: document.getElementById("lineage-hint"),
    lineageHintBridge: document.getElementById("lineage-hint-bridge"),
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
  };

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors cleanly
    }
  }

  function getDisciplineById(id) {
    return DISCIPLINES.find(function (d) {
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
    DISCIPLINES.forEach(function (d) {
      var keys = getStorageKeys(d);
      state.customBooksByDiscipline[d.id] = loadJson(keys.books, []);
      state.progressByDiscipline[d.id] = loadJson(keys.progress, {});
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

  function resolveInitialDisciplineId() {
    var hashId = (window.location.hash || "").replace(/^#/, "").trim();
    if (hashId && isValidViewId(hashId)) {
      return hashId;
    }
    try {
      var savedId = localStorage.getItem(ACTIVE_DISCIPLINE_KEY);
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
    }
    if (!getCompositeViewById(state.disciplineId)) return state.disciplineId;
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

  function getBookProgress(bookId) {
    var discId = getNativeDisciplineIdForBook(bookId);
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
    saveJson(getStorageKeys(disc).progress, state.progressByDiscipline[discId]);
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
        };
        var childEdge = {
          id: book.id,
          note: ref.note || "",
          cross: isCross,
          bridge: Boolean(ref.bridge),
          kind: ref.kind || "",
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

    card.addEventListener("click", function () {
      state.selectedId = state.selectedId === book.id ? null : book.id;
      updateHighlights();
      renderInspector();
      if (state.selectedId === book.id) focusInspector();
    });

    card.addEventListener("mouseenter", function () {
      state.hoveredId = book.id;
      updateHighlights();
    });

    card.addEventListener("mouseleave", function () {
      if (state.hoveredId === book.id) {
        state.hoveredId = null;
        updateHighlights();
      }
    });

    cardElements.set(book.id, card);
    return card;
  }

  function renderDisciplineTabs() {
    els.disciplineTabs.innerHTML = "";

    // Composite tabs: ALL, Philosophy
    COMPOSITE_VIEWS.forEach(function (comp) {
      var included = getIncludedDisciplinesForView(comp.id);
      if (included.length === 0) return;

      var totalCount = 0;
      included.forEach(function (d) {
        totalCount += getAllBooksForDiscipline(d).length;
      });

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "discipline-tab " +
        comp.tabClass +
        (state.disciplineId === comp.id ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(state.disciplineId === comp.id));

      var labelSpan = document.createElement("span");
      labelSpan.textContent = comp.name;
      var countSpan = document.createElement("span");
      countSpan.className = "tab-count";
      countSpan.textContent = String(totalCount);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);
      btn.addEventListener("click", function () {
        if (state.disciplineId !== comp.id) {
          switchDiscipline(comp.id);
        }
      });
      els.disciplineTabs.appendChild(btn);
    });

    // Individual discipline tabs: Western, World, Political Science
    var orderedIndividual = [
      getDisciplineById("philosophy"),
      getDisciplineById("world-philosophy"),
      getDisciplineById("political-science"),
    ].filter(Boolean);
    DISCIPLINES.forEach(function (d) {
      if (orderedIndividual.indexOf(d) === -1) orderedIndividual.push(d);
    });

    orderedIndividual.forEach(function (d) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "discipline-tab" + (d.id === state.disciplineId ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(d.id === state.disciplineId));

      var labelSpan = document.createElement("span");
      labelSpan.textContent = d.shortName || d.name;

      var countSpan = document.createElement("span");
      countSpan.className = "tab-count";
      countSpan.textContent = String(getAllBooksForDiscipline(d).length);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);
      btn.addEventListener("click", function () {
        if (d.id !== state.disciplineId) {
          switchDiscipline(d.id);
        }
      });
      els.disciplineTabs.appendChild(btn);
    });

    // On narrow screens the tab row scrolls sideways: keep the active tab visible.
    // (Set scrollLeft directly; scrollIntoView would also scroll the page.)
    var row = els.disciplineTabs;
    var activeTab = row.querySelector(".discipline-tab.is-active");
    if (activeTab && row.scrollWidth > row.clientWidth) {
      var offset =
        activeTab.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
      row.scrollLeft = Math.max(0, offset - (row.clientWidth - activeTab.offsetWidth) / 2);
    }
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
    els.pageSubtitle.textContent = discipline.subtitle || "";
    document.title = discipline.name + " — Genealogy of Ideas";

    els.toggleBridges.hidden = !isComposite;
    els.toggleBridges.textContent = discipline.bridgeLabel || "Cross-Science Bridges";
    els.toggleBridges.setAttribute("aria-pressed", String(state.showBridges));
    els.lineageHintBridge.hidden = !isComposite;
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
    updateHighlights();
    scheduleEdgeRedraw();
  }

  function scheduleEdgeRedraw() {
    if (edgeRafId) cancelAnimationFrame(edgeRafId);
    edgeRafId = requestAnimationFrame(function () {
      edgeRafId = null;
      drawEdges();
      updateHighlights();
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
    var width = Math.max(canvas.scrollWidth, canvas.clientWidth);
    var height = Math.max(canvas.scrollHeight, canvas.clientHeight);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.innerHTML = "";
    edgeEntries = [];

    var defs = document.createElementNS(SVG_NS, "defs");
    createArrowMarker(defs, "arrow-default", "#b8b0a2");
    createArrowMarker(defs, "arrow-bridge", "#7c3aed");
    createArrowMarker(defs, "arrow-ancestor", "#d97706");
    createArrowMarker(defs, "arrow-descendant", "#0d9488");
    createArrowMarker(defs, "arrow-core", "#7c3aed");
    svg.appendChild(defs);

    var canvasRect = canvas.getBoundingClientRect();
    var scrollLeft = canvas.scrollLeft;
    var scrollTop = canvas.scrollTop;

    graph.books.forEach(function (child) {
      var childCard = cardElements.get(child.id);
      if (!childCard) return;
      var cRect = childCard.getBoundingClientRect();
      var pList = graph.parents.get(child.id) || [];

      pList.forEach(function (edge, idx) {
        var parentCard = cardElements.get(edge.id);
        if (!parentCard) return;
        var pRect = parentCard.getBoundingClientRect();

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
          "edge " + edgeTypeClass + (edge.kind === "parallel" ? " edge--parallel" : "")
        );
        path.setAttribute(
          "marker-end",
          edge.bridge ? "url(#arrow-bridge)" : "url(#arrow-default)"
        );
        svg.appendChild(path);

        edgeEntries.push({
          from: edge.id,
          to: child.id,
          cross: edge.cross,
          bridge: edge.bridge,
          el: path,
        });
      });
    });
  }

  function updateHighlights() {
    var focusId = state.selectedId || state.hoveredId;
    var lineage = getLineage(focusId, state.lineageMode);
    var coreSet = new Set(graph.discipline.corePath || []);

    els.canvas.classList.toggle("show-cross", state.showCross);
    els.canvas.classList.toggle("hide-bridges", !state.showBridges);
    els.clearSelection.hidden = !state.selectedId;
    els.lineageHint.hidden = !focusId;

    cardElements.forEach(function (card, id) {
      var book = graph.byId.get(id);
      var visible = matchesFilters(book);
      card.classList.toggle("is-filter-hidden", !visible);

      var isSelected = id === focusId;
      var isAncestor = lineage.ancestors.has(id);
      var isDescendant = lineage.descendants.has(id);
      var isCore = state.showCore && coreSet.has(id);

      card.classList.toggle("is-selected", isSelected);
      card.classList.toggle("is-ancestor", isAncestor);
      card.classList.toggle("is-descendant", isDescendant);
      card.classList.toggle("is-core", isCore && !isSelected);

      var shouldDim = Boolean(focusId) && !isSelected && !isAncestor && !isDescendant;
      card.classList.toggle("is-dimmed", shouldDim);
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

      el.classList.toggle("edge--ancestor", isAncestorEdge);
      el.classList.toggle("edge--descendant", isDescendantEdge);
      el.classList.toggle("edge--core", isCoreEdge && !isAncestorEdge && !isDescendantEdge);

      var activeEdge = isAncestorEdge || isDescendantEdge;
      el.classList.toggle("edge--dimmed", Boolean(focusId) && !activeEdge && !isCoreEdge);

      // A link type switched off in the View menu stays invisible even while
      // other edges are dimmed; it only appears when it belongs to the focus.
      // Bridges answer to the Bridges toggle alone, long-range or not.
      var crossHidden = entry.cross && !entry.bridge && !state.showCross;
      var suppressed = !activeEdge && !isCoreEdge && (bridgeHidden || crossHidden);
      el.classList.toggle("edge--suppressed", suppressed);

      if (isAncestorEdge) {
        el.setAttribute("marker-end", "url(#arrow-ancestor)");
      } else if (isDescendantEdge) {
        el.setAttribute("marker-end", "url(#arrow-descendant)");
      } else if (isCoreEdge) {
        el.setAttribute("marker-end", "url(#arrow-core)");
      } else if (entry.bridge) {
        el.setAttribute("marker-end", "url(#arrow-bridge)");
      } else {
        el.setAttribute("marker-end", "url(#arrow-default)");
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

  function selectAndScrollTo(bookId) {
    if (!graph.byId.has(bookId)) return;
    state.selectedId = bookId;
    updateHighlights();
    renderInspector();
    focusInspector();
    var card = cardElements.get(bookId);
    if (card) {
      card.scrollIntoView({ behavior: scrollBehavior(), block: "center", inline: "center" });
    }
  }

  // Move keyboard focus into the drawer when it opens, so Tab continues there.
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

  function closeInspector() {
    if (!state.selectedId) return;
    var closingId = state.selectedId;
    var focusWasInside = els.inspector.contains(document.activeElement);
    state.selectedId = null;
    updateHighlights();
    renderInspector();
    // Hand focus back to the card the drawer was opened from.
    if (focusWasInside) {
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

      if (rel.note || rel.bridge || rel.kind) {
        var note = document.createElement("p");
        note.className = "relation-note";
        if (rel.bridge) {
          var tag = document.createElement("span");
          tag.className = "cross-science-tag";
          tag.textContent = target._sourceDisciplineShortName || "Cross-Tradition";
          note.appendChild(tag);
        }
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
    heading.textContent = "Also Connected in Other Sciences (" + links.length + ")";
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

  function renderInspector() {
    var container = els.inspector;
    container.innerHTML = "";

    var book = state.selectedId ? graph.byId.get(state.selectedId) : null;
    if (!book) {
      container.classList.remove("is-open");
      container.setAttribute("aria-hidden", "true");
      return;
    }

    container.classList.add("is-open");
    container.setAttribute("aria-hidden", "false");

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

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "inspector-close";
    closeBtn.setAttribute("aria-label", "Close details panel");
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", closeInspector);

    topbar.appendChild(kicker);
    topbar.appendChild(closeBtn);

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

    container.appendChild(topbar);
    container.appendChild(titleEl);
    container.appendChild(authorEl);
    container.appendChild(summaryEl);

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
    savedHint.textContent = prog.notes ? "Saved in browser" : "";

    textarea.addEventListener("input", function () {
      setBookProgress(book.id, { notes: textarea.value });
      savedHint.textContent = "Saved just now";
    });

    trackerSec.appendChild(textarea);
    trackerSec.appendChild(savedHint);
    container.appendChild(trackerSec);

    container.appendChild(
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
      container.appendChild(extSec);
    }

    container.appendChild(
      renderRelationSection("Replied to by", graph.children.get(book.id) || [])
    );

    if (state.disciplineId !== "all") {
      var crossSec = renderCrossScienceInspectorSection(book);
      if (crossSec) container.appendChild(crossSec);
    }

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
      container.appendChild(delBtn);
    }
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

    DISCIPLINES.forEach(function (d) {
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
      if (changed) saveJson(getStorageKeys(d).books, list);
    });

    var progressMap = state.progressByDiscipline[discId];
    if (progressMap && Object.prototype.hasOwnProperty.call(progressMap, bookId)) {
      delete progressMap[bookId];
      saveJson(getStorageKeys(disc).progress, progressMap);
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
    DISCIPLINES.forEach(function (d) {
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
    saveJson(getStorageKeys(targetDisc).books, state.customBooksByDiscipline[targetDisc.id]);

    els.addForm.reset();
    els.addDialog.close();
    renderTree();
    selectAndScrollTo(uniqueId);
  }

  function exportJson() {
    var discipline = graph.discipline;
    var payload;
    if (discipline.isComposite) {
      var included = getIncludedDisciplinesForView(discipline.id);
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
        crossLinks: CROSS_LINKS.filter(function (l) {
          return includedSet.has(bookDiscMap.get(l.from)) && includedSet.has(bookDiscMap.get(l.to));
        }),
        books: graph.books.map(function (b) {
          return Object.assign({}, b, { progress: getBookProgress(b.id) });
        }),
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

    var blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "genealogy-" + discipline.id + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
    DISCIPLINES.forEach(function (d) {
      (d.books || []).forEach(function (b) {
        builtInOwner.set(b.id, d.id);
      });
    });
    var fallbackDiscId = getDisciplineById(payload.disciplineId) ? payload.disciplineId : null;

    var counts = { progress: 0, custom: 0, skipped: 0 };
    var touchedBooks = new Set();
    var touchedProgress = new Set();

    payload.books.forEach(function (raw) {
      if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id) {
        counts.skipped += 1;
        return;
      }

      var discId =
        builtInOwner.get(raw.id) ||
        (getDisciplineById(raw._sourceDisciplineId) ? raw._sourceDisciplineId : fallbackDiscId);
      var disc = getDisciplineById(discId);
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
          state.progressByDiscipline[disc.id][raw.id] = { status: status, notes: notes };
          touchedProgress.add(disc.id);
          counts.progress += 1;
        }
      }
    });

    touchedBooks.forEach(function (id) {
      saveJson(getStorageKeys(getDisciplineById(id)).books, state.customBooksByDiscipline[id]);
    });
    touchedProgress.forEach(function (id) {
      saveJson(getStorageKeys(getDisciplineById(id)).progress, state.progressByDiscipline[id]);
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
          (counts.skipped ? ". Skipped " + counts.skipped + " unusable item(s)." : ".")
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

  function switchDiscipline(disciplineId, selectBookId) {
    var targetId = isValidViewId(disciplineId) ? disciplineId : DISCIPLINES[0].id;
    state.disciplineId = targetId;

    state.selectedId = selectBookId || null;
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
    if (window.location.hash !== "#" + targetId) {
      window.location.hash = targetId;
    }

    renderTree();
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
    els.viewMenuPopover.hidden = !isOpen;
    els.viewMenuBtn.setAttribute("aria-expanded", String(isOpen));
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

  function collectAllIndexEntries() {
    var universalRank = new Map();
    UNIVERSAL_ERAS.forEach(function (era, idx) {
      universalRank.set(era.id, idx);
    });
    var entries = [];
    DISCIPLINES.forEach(function (disc, discIdx) {
      var eraToUniversal = new Map();
      (disc.eras || []).forEach(function (era) {
        eraToUniversal.set(era.id, era.universalEra || "later");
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
    allOpt.textContent = "All sciences (" + total + ")";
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

  function renderIndexModal() {
    if (!els.indexResults) return;
    var allEntries = collectAllIndexEntries();
    var queryTokens = normalizeForSort(els.indexSearch.value).split(/\s+/).filter(Boolean);
    var discFilter = els.indexDisciplineFilter.value || "all";
    var statusFilter = els.indexStatusFilter.value || "all";
    var groupBy = els.indexGroupBy.value || "author";

    var filtered = allEntries.filter(function (entry) {
      if (discFilter !== "all" && entry.disciplineId !== discFilter) return false;
      if (statusFilter !== "all" && entry.status !== statusFilter) return false;
      for (var i = 0; i < queryTokens.length; i++) {
        if (entry.searchBlob.indexOf(queryTokens[i]) === -1) return false;
      }
      return true;
    });

    if (els.indexSummaryPill) {
      els.indexSummaryPill.textContent = allEntries.length + " entries · " + DISCIPLINES.length + " sciences";
    }
    if (els.indexCount) {
      els.indexCount.textContent =
        filtered.length === allEntries.length
          ? "Showing all " + allEntries.length + " entries"
          : "Showing " + filtered.length + " of " + allEntries.length + " entries";
    }

    var universalById = new Map();
    UNIVERSAL_ERAS.forEach(function (era) {
      universalById.set(era.id, era);
    });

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

    var groups = [];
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
        var g = { key: key, label: label, items: [] };
        groupMap.set(key, g);
        groups.push(g);
      }
      groupMap.get(key).items.push(entry);
    });

    var isAlpha = groupBy === "author" || groupBy === "title";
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
        btn.disabled = !groupMap.has(letter);
        btn.addEventListener("click", function () {
          var target = els.indexResults.querySelector('.index-group[data-group="' + letter + '"]');
          if (target) {
            target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
          }
        });
        alphaFrag.appendChild(btn);
      });
      els.indexAlphaBar.appendChild(alphaFrag);
    }

    els.indexResults.innerHTML = "";
    if (!groups.length) {
      var empty = document.createElement("div");
      empty.className = "index-empty";
      empty.textContent = "No entries match your filter.";
      els.indexResults.appendChild(empty);
      return;
    }

    var frag = document.createDocumentFragment();
    groups.forEach(function (group) {
      var section = document.createElement("section");
      section.className = "index-group";
      section.dataset.group = group.key;

      var header = document.createElement("div");
      header.className = "index-group-header";
      var titleSpan = document.createElement("span");
      titleSpan.textContent = group.label;
      var countSpan = document.createElement("span");
      countSpan.className = "index-group-count";
      countSpan.textContent = String(group.items.length);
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
        pill.style.backgroundColor = entry.disciplineSoft;
        pill.style.color = entry.disciplineColor;

        row.appendChild(statusEl);
        row.appendChild(main);
        row.appendChild(pill);

        row.addEventListener("click", function () {
          els.indexDialog.close();
          switchDiscipline(entry.disciplineId, entry.id);
        });

        section.appendChild(row);
      });

      frag.appendChild(section);
    });
    els.indexResults.appendChild(frag);
    els.indexResults.scrollTop = 0;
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
      var section = els.erasContainer.querySelector('.era-section[data-era="' + eraId + '"]');
      if (section) {
        section.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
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
    });

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openIndexModal();
        return;
      }
      if (e.key === "Escape") {
        if (!els.viewMenuPopover.hidden) setViewMenuOpen(false);
        if (
          state.selectedId &&
          !els.addDialog.open &&
          (!els.indexDialog || !els.indexDialog.open)
        ) {
          closeInspector();
        }
      }
    });

    els.canvas.addEventListener("click", function (e) {
      if (state.selectedId && !e.target.closest(".book-card")) {
        closeInspector();
      }
    });

    els.clearSelection.addEventListener("click", closeInspector);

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
      els.indexSearch.addEventListener("input", renderIndexModal);
      els.indexGroupBy.addEventListener("change", renderIndexModal);
      els.indexDisciplineFilter.addEventListener("change", renderIndexModal);
      els.indexStatusFilter.addEventListener("change", renderIndexModal);
      els.indexResetBtn.addEventListener("click", function () {
        els.indexSearch.value = "";
        els.indexGroupBy.value = "author";
        els.indexDisciplineFilter.value = "all";
        els.indexStatusFilter.value = "all";
        renderIndexModal();
        els.indexSearch.focus();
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

    window.addEventListener("storage", handleExternalStorageChange);

    window.addEventListener("hashchange", function () {
      var hashId = (window.location.hash || "").replace(/^#/, "").trim();
      if (hashId && hashId !== state.disciplineId && isValidViewId(hashId)) {
        switchDiscipline(hashId);
      }
    });

    window.addEventListener("resize", scheduleEdgeRedraw);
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
    refreshStorageCaches();
    bindEvents();
    switchDiscipline(resolveInitialDisciplineId());
    watchTopbarHeight();
  }

  init();
})();

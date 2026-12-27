(function () {
  "use strict";

  if (!window.GenealogyApp || typeof window.GenealogyApp.registerView !== "function") {
    return;
  }

  var CHECKED_DATE = "27 December 2026";

  var GROUPS = [
    {
      id: "maps",
      label: "Maps and atlases",
      note: "Interactive graphs, timelines, and visual atlases of philosophical, religious, and political ideas."
    },
    {
      id: "data",
      label: "Data you could reuse",
      note: "Structured graphs, bibliographic catalogs, ontologies, and curated indexes suitable for cross-checking or offline enrichment."
    },
    {
      id: "texts",
      label: "Free texts",
      note: "Public-domain digital libraries and scholarly text repositories for linking directly to primary works."
    }
  ];

  var REUSE_LABELS = {
    open: "Open reuse",
    restricted: "Restricted reuse",
    "no-reuse": "Do not reuse"
  };

  var ENTRIES = [
    // ---- Maps and atlases ----
    {
      group: "maps",
      name: "OpenGrail",
      url: "https://github.com/CalixOscar/OpenGrail",
      host: "github.com/CalixOscar/OpenGrail",
      what: "An interactive 3D atlas and force-directed graph mapping hundreds of world religions, mythologies, and ethical philosophies along with their lineages, splits, and cross-cultural links.",
      offers: "Supplies an MIT-licensed graph model and cross-cultural tradition taxonomy that can directly inform this app's comparative religion, mythology, and world philosophy trees.",
      licence: "MIT",
      licenceNote: "Permissive reuse of code and data with copyright and licence notice.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "maps",
      name: "Dialectica (\u601d\u8fa8\u8c31)",
      url: "https://github.com/geekplux/dialectica",
      host: "github.com/geekplux/dialectica",
      what: "A bilingual (English and Chinese) Mondrian-style atlas of 72 philosophical schools and 204 thinkers across eight traditions, showing who taught, read, and argued with whom.",
      offers: "Offers a permissively licensed reference for compact cross-tradition visual encoding and for mapping points where Eastern and Western schools meet.",
      licence: "MIT",
      licenceNote: "Permissive reuse with copyright and licence notice.",
      reuse: "open",
      lastActive: "October 2026"
    },
    {
      group: "maps",
      name: "The Philosophy Web",
      url: "https://github.com/MichaelMillerman/philosophyweb",
      host: "github.com/MichaelMillerman/philosophyweb",
      what: "A zero-build interactive force-directed map of 234 global philosophers, 420 books, and 478 lines of influence, critique, and reply spanning antiquity to the present.",
      offers: "Shares a plain static JavaScript design and an MIT-licensed corpus of thinker-and-book reply edges closely aligned with this app's offline architecture.",
      licence: "MIT",
      licenceNote: "Permissive reuse with copyright and licence notice.",
      reuse: "open",
      lastActive: "November 2026"
    },
    {
      group: "maps",
      name: "The School of Athens",
      url: "https://github.com/computerfachmann/theschoolofathens",
      host: "github.com/computerfachmann/theschoolofathens",
      what: "A Python data pipeline and interactive D3.js network built from Wikipedia philosopher influence fields, ranking thinkers by PageRank centrality.",
      offers: "Provides MIT-licensed extraction scripts and centrality ranking techniques for surfacing major hub thinkers across dense multi-subject trees.",
      licence: "MIT",
      licenceNote: "Permissive reuse with copyright and licence notice.",
      reuse: "open",
      lastActive: "November 2025"
    },
    {
      group: "maps",
      name: "Western Philosophy Map (\u897f\u65b9\u54f2\u5b66\u601d\u60f3\u8109\u7edc\u56fe)",
      url: "https://github.com/adonisly/western-philosophy-map",
      host: "github.com/adonisly/western-philosophy-map",
      what: "A bilingual (Chinese and English) zero-database interactive graph of 413 Western philosophers, 115 schools, and 131 transmission links across five switchable layouts.",
      offers: "Demonstrates multi-layout switching and filtering in a browser-only history-of-ideas graph, though its licence bars copying code into non-AGPL apps.",
      licence: "AGPL-3.0-only",
      licenceNote: "Copyleft obligation: modifying and serving it over a network requires publishing full corresponding source code under AGPL-3.0.",
      reuse: "restricted",
      lastActive: "November 2026"
    },
    {
      group: "maps",
      name: "Ideograph",
      url: "https://github.com/aourednik/ideograph",
      host: "github.com/aourednik/ideograph",
      what: "An interactive D3.js and PixiJS graph that queries Wikidata via SPARQL to explore political parties and their ideologies filtered by country.",
      offers: "Illustrates pairing Wikidata SPARQL queries with GPU-accelerated rendering for political ideology networks; study the approach rather than copying GPL code.",
      licence: "GPL-3.0 (stated in README)",
      licenceNote: "Copyleft obligation: distributing derivative code requires licensing the combined work under GPL-3.0.",
      reuse: "restricted",
      lastActive: "September 2021"
    },
    {
      group: "maps",
      name: "Yanguang (\u8a00\u5149)",
      url: "https://github.com/LuciusCyrene/yanguang",
      host: "github.com/LuciusCyrene/yanguang",
      what: "A Chinese-language interactive timeline and map suite aligning biblical chronology, church history to 1648, Chinese history, and Western philosophy with source-checked guides.",
      offers: "Shows how to keep contemporaneous chronology separate from proven influence links; its software scripts are MIT, but its written entries cannot be copied.",
      licence: "Split: MIT (code only); narratives All rights reserved; third-party maps CC BY 4.0 / ODbL 1.0",
      licenceNote: "Written historical and philosophical entries are excluded from MIT and require permission to republish.",
      reuse: "restricted",
      lastActive: "November 2026"
    },
    {
      group: "maps",
      name: "Open Syllabus Galaxy",
      url: "https://galaxy.opensyllabus.org/",
      host: "galaxy.opensyllabus.org",
      what: "A navigable cluster map of frequently assigned books across 32.9 million university syllabi, placing works near titles commonly taught alongside them.",
      offers: "Helps cross-check which canonical books anchor university curricula across disciplines and spot cross-subject pairings missing from hand-curated trees.",
      licence: "No open licence stated (custom terms of service)",
      licenceNote: "Free to browse online, but bulk metadata reuse requires a separate research or commercial agreement and raw syllabi are not licensed.",
      reuse: "restricted",
      lastActive: "December 2026"
    },
    {
      group: "maps",
      name: "Philosophy Atlas & Philosophy Museum",
      url: "https://github.com/Da3dalusCode/philosophy-museum",
      host: "github.com/Da3dalusCode/philosophy-museum",
      what: "A browser-based walkable 3D museum and interactive philosophy atlas with 192 long-form articles across 26 galleries, timelines, maps, and guided reading paths.",
      offers: "Serves as an editorial benchmark for structuring guided thematic trails across centuries, strictly for browsing rather than code or text reuse.",
      licence: "Custom personal & educational use licence",
      licenceNote: "Forbids redistribution, publishing modified versions, hosting a public copy, and commercial use without prior permission.",
      reuse: "no-reuse",
      lastActive: "December 2026"
    },
    {
      group: "maps",
      name: "History of Philosophy \u2014 Summarized & Visualized",
      url: "https://www.denizcemonduygu.com/philo/browse/",
      host: "denizcemonduygu.com/philo/browse/",
      what: "Deniz Cem \u00d6nduygu's hand-curated interactive visualization of Western philosophy mapping agreement and disagreement links directly between specific arguments and thinkers.",
      offers: "Remains the clearest visual precedent for displaying typed replies (agreement versus critique) along a scrollable timeline, for design inspiration only.",
      licence: "Proprietary \u2014 All rights reserved",
      licenceNote: "Explicitly prohibits scraping, mirroring, redistribution, or extracting its database, taxonomy, texts, or connection mappings.",
      reuse: "no-reuse",
      lastActive: "December 2026"
    },
    {
      group: "maps",
      name: "Philosophy Knowledge Graph (philosopher-node)",
      url: "https://github.com/magicmoses/philosopher-node",
      host: "github.com/magicmoses/philosopher-node",
      what: "An interactive Cytoscape.js knowledge graph built with Python and NetworkX mapping 217 philosophers and 1,000 edges of influence, debate, and mentorship across 10 clusters.",
      offers: "Demonstrates distinguishing debate and mentorship edges from general influence in a single-file HTML export, though no code or data may be copied.",
      licence: "No licence stated",
      licenceNote: "Default copyright applies; forbids copying, modifying, or redistributing code or data without permission.",
      reuse: "no-reuse",
      lastActive: "June 2026"
    },

    // ---- Data you could reuse ----
    {
      group: "data",
      name: "Wikidata Property P737 (\u201cinfluenced by\u201d)",
      url: "https://www.wikidata.org/wiki/Property:P737",
      host: "wikidata.org/wiki/Property:P737",
      what: "The structured Wikidata relation connecting thinkers, works, and movements to earlier figures or ideas that influenced them, queryable via SPARQL.",
      offers: "Provides the broadest CC0-licensed seed graph for cross-checking biographical dates, stable entity IDs, and candidate influence links across all 40 subjects.",
      licence: "CC0 1.0 (structured data)",
      licenceNote: "Public-domain dedication; free to bundle offline and reuse commercially or non-commercially with no share-alike obligation.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "data",
      name: "OpenAlex",
      url: "https://openalex.org/",
      host: "openalex.org",
      what: "An open catalog of hundreds of millions of scholarly works, authors, citation edges, and research topics accessible through a REST API and quarterly bulk S3 snapshots.",
      offers: "Supplies CC0 citation graphs and subject classifications for verifying modern intellectual lineages across economics, law, linguistics, biology, and computer science.",
      licence: "CC0 1.0 (all data)",
      licenceNote: "Public-domain dedication with no non-commercial carve-out; free API tier ($1/day) and free quarterly bulk snapshots.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "data",
      name: "Open Library API & Data Dumps",
      url: "https://openlibrary.org/developers/api",
      host: "openlibrary.org/developers/api",
      what: "The Internet Archive's open bibliographic catalog of millions of works, authors, editions, and subjects, available via JSON APIs and monthly TSV/JSON dumps.",
      offers: "Supplies canonical publication years, edition metadata, Wikidata author cross-references, and free-to-read links for building offline bibliographic tables.",
      licence: "No new copyright asserted on catalog data; site code AGPL-3.0",
      licenceNote: "Monthly data dumps are open for reuse, though individual user-contributed descriptions may retain existing third-party rights.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "data",
      name: "Gutendex",
      url: "https://github.com/garethbjohnson/gutendex",
      host: "github.com/garethbjohnson/gutendex",
      what: "An open-source JSON web API indexing Project Gutenberg's ebook catalog by author, title, subject, language, and downloadable format.",
      offers: "Simplifies batch-matching classic works in this app's catalog to verified Project Gutenberg book IDs and static primary-text URLs.",
      licence: "MIT",
      licenceNote: "Permissive reuse of the API server and catalog indexing code with copyright and licence notice.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "data",
      name: "Awesome Philosophy",
      url: "https://github.com/HussainAther/awesome-philosophy",
      host: "github.com/HussainAther/awesome-philosophy",
      what: "A community-curated Markdown directory of primary philosophy texts, reference works, journals, and subfield reading lists organized by topic and era.",
      offers: "Works as an MIT-licensed editorial checklist for spotting missing canonical titles and secondary reference links across philosophy subfields.",
      licence: "MIT",
      licenceNote: "Permissive reuse with copyright and licence notice.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "data",
      name: "Philoscopia Open",
      url: "https://github.com/fbgallet/philoscopia-open",
      host: "github.com/fbgallet/philoscopia-open",
      what: "A bilingual (English and French) validated JSON dataset covering 80 philosophical debate axes, sourced philosopher and movement profiles, influence and foundation graphs, a glossary, and a works registry.",
      offers: "Provides a rigorous machine-readable schema for attested influence edges and conceptual tensions, usable offline if derivative data adopts CC BY-SA 4.0.",
      licence: "CC BY-SA 4.0 (data); MIT (scripts/code)",
      licenceNote: "Share-alike obligation: adapting or bundling its JSON corpus requires attribution and releasing derivative data under CC BY-SA 4.0.",
      reuse: "restricted",
      lastActive: "November 2026"
    },
    {
      group: "data",
      name: "InPhO (Internet Philosophy Ontology)",
      url: "https://www.inphoproject.org/",
      host: "inphoproject.org",
      what: "Indiana University's philosophy taxonomy and thinker-to-idea ontology mined from the Stanford Encyclopedia of Philosophy and related corpora, served via REST API and monthly OWL files.",
      offers: "Offers a structured hierarchy of philosophical concepts and thinker links, usable only in non-commercial projects willing to share derivatives under the same terms.",
      licence: "CC BY-NC-SA 3.0 (data)",
      licenceNote: "Restricts reuse: attribution required, non-commercial use only, and any derivative dataset must remain under CC BY-NC-SA 3.0.",
      reuse: "restricted",
      lastActive: "December 2026"
    },

    // ---- Free texts ----
    {
      group: "texts",
      name: "Standard Ebooks",
      url: "https://standardebooks.org/",
      host: "standardebooks.org",
      what: "A volunteer-run digital press producing carefully proofread, semantically marked-up, modern-typography EPUB and web editions of U.S. public-domain classics.",
      offers: "Provides the highest-readability free primary editions to link from book detail panels, with both texts and formatting dedicated to the public domain.",
      licence: "U.S. public domain / CC0 1.0 (ebooks & website code)",
      licenceNote: "Underlying texts and Standard Ebooks' own typography, markup, and cover art are dedicated to the public domain.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "texts",
      name: "Project Gutenberg",
      url: "https://www.gutenberg.org/",
      host: "gutenberg.org",
      what: "A digital library of over 75,000 free ebooks in plain text, HTML, and EPUB, focused on older works whose U.S. copyright has expired.",
      offers: "Supplies the widest archive of zero-paywall primary texts and downloadable catalog feeds spanning philosophy, politics, economics, literature, and science.",
      licence: "U.S. public domain (texts); Project Gutenberg trademark restricted",
      licenceNote: "Public-domain texts are free to reuse in the U.S., but commercial redistribution requires stripping the Project Gutenberg trademark header/footer or complying with its trademark licence.",
      reuse: "open",
      lastActive: "December 2026"
    },
    {
      group: "texts",
      name: "Wikisource",
      url: "https://en.wikisource.org/",
      host: "en.wikisource.org",
      what: "Wikimedia's multilingual library of proofread public-domain books, treatises, charters, speeches, and translations backed by page scans and MediaWiki APIs.",
      offers: "Covers shorter primary sources \u2014 manifestos, council decrees, essays, and historical legal documents \u2014 that book-focused ebook libraries often omit.",
      licence: "Public domain (source texts); CC BY-SA 4.0 (transcriptions & notes)",
      licenceNote: "Share-alike obligation: copying contributor formatting, annotations, or translations requires attribution and sharing under CC BY-SA 4.0.",
      reuse: "restricted",
      lastActive: "December 2026"
    },
    {
      group: "texts",
      name: "Perseus Digital Library (PerseusDL Corpora)",
      url: "https://github.com/PerseusDL",
      host: "github.com/PerseusDL",
      what: "Tufts University's canonical TEI-XML repositories of ancient Greek and Latin literature, philosophy, history, and rhetoric with standardized CTS passage citations.",
      offers: "Supplies authoritative classical source texts and stable passage-level citation URNs for ancient entries from Homer and Plato through Cicero and Augustine.",
      licence: "CC BY-SA 4.0",
      licenceNote: "Share-alike obligation: redistributing or adapting the XML texts requires attribution and licensing derivatives under CC BY-SA 4.0.",
      reuse: "restricted",
      lastActive: "December 2026"
    },
    {
      group: "texts",
      name: "Early Modern Texts",
      url: "https://www.earlymoderntexts.com/",
      host: "earlymoderntexts.com",
      what: "Jonathan Bennett's archive of early modern and 19th-century philosophical classics \u2014 from Machiavelli and Descartes to Hume, Kant, and Mill \u2014 lightly modernized in English for readability.",
      offers: "Offers approachable reading links for dense early-modern works across philosophy, political science, and economics (link out only; do not bundle texts).",
      licence: "No licence stated (free educational reading only)",
      licenceNote: "Free to read and download for study, but no open redistribution licence is granted on the modernized editions.",
      reuse: "no-reuse",
      lastActive: "March 2024"
    }
  ];

  var activeGroup = "all";

  function countForGroup(groupId) {
    if (groupId === "all") return ENTRIES.length;
    var n = 0;
    for (var i = 0; i < ENTRIES.length; i++) {
      if (ENTRIES[i].group === groupId) n++;
    }
    return n;
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function buildEntryItem(entry) {
    var li = makeEl("li", "related-item");

    var head = makeEl("div", "related-item-head");
    var link = makeEl("a", "related-name", entry.name);
    link.href = entry.url;
    link.target = "_blank";
    link.rel = "noopener";
    head.appendChild(link);

    var host = makeEl("span", "related-host", entry.host);
    head.appendChild(host);
    li.appendChild(head);

    li.appendChild(makeEl("p", "related-desc", entry.what));

    var offer = makeEl("p", "related-offer");
    offer.appendChild(makeEl("span", "related-offer-label", "For this app: "));
    offer.appendChild(document.createTextNode(entry.offers));
    li.appendChild(offer);

    var meta = makeEl("div", "related-meta");
    var badgeClass = "related-badge related-badge--" + entry.reuse;
    meta.appendChild(makeEl("span", badgeClass, REUSE_LABELS[entry.reuse] || entry.reuse));

    var lic = makeEl("span", "related-licence");
    lic.appendChild(document.createTextNode("Licence: "));
    lic.appendChild(makeEl("span", "related-licence-name", entry.licence));
    if (entry.licenceNote) {
      lic.appendChild(document.createTextNode(" \u2014 " + entry.licenceNote));
    }
    meta.appendChild(lic);

    meta.appendChild(makeEl("span", "related-active", "Last active: " + entry.lastActive));
    li.appendChild(meta);

    return li;
  }

  function renderGroups(container, summaryEl) {
    container.innerHTML = "";
    var visibleGroups = GROUPS.filter(function (g) {
      return activeGroup === "all" || g.id === activeGroup;
    });

    var shownCount = 0;
    visibleGroups.forEach(function (group) {
      var items = ENTRIES.filter(function (e) {
        return e.group === group.id;
      });
      shownCount += items.length;

      var section = makeEl("section", "related-group");
      section.setAttribute("aria-labelledby", "related-group-" + group.id);

      var head = makeEl("div", "related-group-head");
      var titleWrap = makeEl("div", "related-group-title-wrap");
      var h3 = makeEl("h3", "related-group-title", group.label);
      h3.id = "related-group-" + group.id;
      titleWrap.appendChild(h3);
      titleWrap.appendChild(makeEl("p", "related-group-note", group.note));
      head.appendChild(titleWrap);

      var countText = items.length + (items.length === 1 ? " project" : " projects");
      head.appendChild(makeEl("span", "related-group-count", countText));
      section.appendChild(head);

      var list = makeEl("ol", "related-list");
      items.forEach(function (entry) {
        list.appendChild(buildEntryItem(entry));
      });
      section.appendChild(list);
      container.appendChild(section);
    });

    if (summaryEl) {
      if (activeGroup === "all") {
        summaryEl.textContent =
          "Showing " + shownCount + " projects across " + GROUPS.length + " groups";
      } else {
        var activeObj = visibleGroups[0];
        summaryEl.textContent =
          "Showing " + shownCount + " projects in " + (activeObj ? activeObj.label : activeGroup);
      }
    }
  }

  function mount(el) {
    el.innerHTML = "";

    var page = makeEl("div", "related-page");

    var header = makeEl("header", "related-header");
    header.appendChild(
      makeEl("p", "related-kicker", "Reference directory \u00b7 checked on " + CHECKED_DATE)
    );
    header.appendChild(makeEl("h2", "related-title", "Related Projects"));
    header.appendChild(
      makeEl(
        "p",
        "related-intro",
        "Public maps, open datasets, and free text archives related to tracing how thinkers and books reply to each other. Every URL, licence, and activity date below was checked against its source on " +
          CHECKED_DATE +
          "."
      )
    );
    page.appendChild(header);

    var toolbar = makeEl("div", "related-toolbar");
    var filterGroup = makeEl("div", "related-filters");
    filterGroup.setAttribute("role", "group");
    filterGroup.setAttribute("aria-label", "Filter related projects by group");

    var summaryEl = makeEl("p", "related-summary");
    var groupsContainer = makeEl("div", "related-groups");

    var filterDefs = [{ id: "all", label: "All" }].concat(
      GROUPS.map(function (g) {
        return { id: g.id, label: g.label };
      })
    );

    var buttons = [];

    function syncButtons() {
      buttons.forEach(function (item) {
        var isCurrent = item.id === activeGroup;
        item.btn.classList.toggle("is-active", isCurrent);
        item.btn.setAttribute("aria-pressed", String(isCurrent));
      });
    }

    filterDefs.forEach(function (def) {
      var btn = makeEl("button", "related-filter-btn");
      btn.type = "button";
      btn.dataset.group = def.id;
      btn.appendChild(document.createTextNode(def.label));
      btn.appendChild(makeEl("span", "related-filter-count", String(countForGroup(def.id))));
      btn.addEventListener("click", function () {
        activeGroup = def.id;
        syncButtons();
        renderGroups(groupsContainer, summaryEl);
      });
      buttons.push({ id: def.id, btn: btn });
      filterGroup.appendChild(btn);
    });

    toolbar.appendChild(filterGroup);
    toolbar.appendChild(summaryEl);
    page.appendChild(toolbar);

    page.appendChild(groupsContainer);

    var footer = makeEl(
      "footer",
      "related-footer",
      "Checked on " +
        CHECKED_DATE +
        ". External links open in your default browser. Projects marked \u201cDo not reuse\u201d or without an open licence are listed for reading and design reference only."
    );
    page.appendChild(footer);

    el.appendChild(page);

    syncButtons();
    renderGroups(groupsContainer, summaryEl);
  }

  function unmount() {
    // Container is cleared by app.js; keep activeGroup clean on re-entry if desired.
  }

  window.GenealogyApp.registerView({
    id: "related",
    label: "Related Projects",
    icon: "\u00a7",
    mount: mount,
    unmount: unmount
  });
})();

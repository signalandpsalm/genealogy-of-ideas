(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "geography-cartography",
    name: "Cartography, Geography & Exploration",
    shortName: "Geography",
    color: "#1d4ed8",
    soft: "#dbeafe",
    subtitle:
      "How humanity learned to measure, draw, and navigate the Earth—from Babylonian clay cosmograms and Polynesian stick charts to Ptolemaic coordinates, Mercator projections, ocean-floor maps, GIS, GPS, and Geospatial AI.",
    emptyIntro:
      "Select any map, navigator, geographer, or spatial technology to trace how humanity's ways of picturing and organizing space evolved in reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:geography-cartography",
      progress: "ptree_progress_v1:geography-cartography",
    },
    traditions: [
      { id: "ancient-cosmography", label: "Ancient Cosmography & Sacred Maps", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "mathematical-geodesy", label: "Mathematical Geodesy & Projections", color: "#0f766e", soft: "#ccfbf1" },
      { id: "maritime-exploration", label: "Maritime Charts, Voyages & Navigation", color: "#b45309", soft: "#fef3c7" },
      { id: "imperial-regional", label: "Chorography, Empires & Geopolitics", color: "#7c2d12", soft: "#ffedd5" },
      { id: "physical-earth", label: "Physical Geography & Earth Systems", color: "#15803d", soft: "#dcfce7" },
      { id: "spatial-gis-critical", label: "Spatial Analysis, GIS & Critical Geography", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      { id: "geo-ancient-cosmography", label: "Ancient Maps, Wayfinding & Greek Geodesy", period: "c. 2300 BC – 24 AD", universalEra: "antiquity-roots" },
      { id: "geo-imperial-grids", label: "Imperial Roadmaps, Ptolemy & Chinese Grids", period: "c. 50 – 570 AD", universalEra: "classical-late" },
      { id: "geo-medieval-networks", label: "Islamic Geodesy, Mappae Mundi & Portolan Seas", period: "c. 640 – 1433", universalEra: "early-medieval" },
      { id: "geo-age-of-sail", label: "Oceanic Voyages, Mercator & Marine Longitude", period: "1459 – 1789", universalEra: "renaissance-reformation" },
      { id: "geo-scientific-expeditions", label: "Humboldt, Physical Geography & Thematic Mapping", period: "1799 – 1915", universalEra: "revolution-idealism" },
      { id: "geo-geopolitics-spatial", label: "Geopolitics, Central Places, Ocean Floors & First GIS", period: "1890 – 1978", universalEra: "twentieth-century" },
      { id: "geo-satellites-critical", label: "Satellites, GPS, Critical Geography & GeoAI", period: "1968 – Present", universalEra: "later" },
    ],
    corePath: [
      "geo-babylonian-imago-mundi",
      "geo-polynesian-wayfinding",
      "geo-anaximander-hecataeus",
      "geo-eratosthenes",
      "geo-strabo",
      "geo-ptolemy",
      "geo-pei-xiu",
      "geo-al-idrisi",
      "geo-portolan-charts",
      "geo-zheng-he-kangnido",
      "geo-waldseemuller-magellan",
      "geo-mercator",
      "geo-ortelius",
      "geo-harrison-cook",
      "geo-humboldt",
      "geo-john-snow",
      "geo-wegener",
      "geo-mackinder",
      "geo-marie-tharp",
      "geo-tomlinson-gis",
      "geo-earthrise-landsat",
      "geo-gps",
      "geo-harvey-massey",
      "geo-google-osm",
      "geo-geoai-digital-earth",
    ],
    books: [
      // === ERA 1: ANCIENT MAPS, WAYFINDING & GREEK GEODESY (8) ===
      {
        id: "geo-babylonian-imago-mundi",
        title: "Nuzi Plan, Nippur City Map & Babylonian Imago Mundi",
        author: "Mesopotamian Surveyors & Babylonian Scribes",
        year: "c. 2300–600 BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "ancient-cosmography",
        tagline: "Moves from cuneiform cadastral field plans to the oldest surviving world map—Babylon ringed by a cosmic Bitter River.",
        summary:
          "Mesopotamian tablets progress from scaled property surveys at Gasur (Nuzi) and canal-walled Nippur to the 6th-century BC Imago Mundi, framing Babylon and neighboring lands within a circular ocean and outer mythic regions.",
        repliesTo: [],
      },
      {
        id: "geo-polynesian-wayfinding",
        title: "Polynesian Non-Instrument Wayfinding & Marshallese Stick Charts",
        author: "Austronesian & Micronesian Master Navigators",
        year: "c. 1500 BC–19th c.",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "maritime-exploration",
        tagline: "Crosses thousands of miles of open Pacific using star compasses, ocean swell refraction, and palm-rib mattang/rebbelib charts.",
        summary:
          "Without magnetic compasses or paper, Pacific navigators memorized rising star paths, bird flight radii, and island-deflected wave interference—encoding swell-refraction geometry in Marshallese stick charts for training on land.",
        repliesTo: [],
      },
      {
        id: "geo-anaximander-hecataeus",
        title: "Pinax World Map & Periegesis (Circuit of the Earth)",
        author: "Anaximander & Hecataeus of Miletus",
        year: "c. 550–500 BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "ancient-cosmography",
        tagline: "Draws the earliest Ionian geometric world map on bronze and pairs it with a prose coastal itinerary of Europe and Asia.",
        summary:
          "Anaximander boldly abstracted the inhabited earth onto a symmetrical disk surrounded by Oceanus; Hecataeus corrected and populated that frame with empirical port-by-port observations from Mediterranean voyages.",
        repliesTo: [
          {
            id: "geo-babylonian-imago-mundi",
            note: "Adapts the Near Eastern circular world-disk motif to Ionian natural philosophy and maritime reports.",
          },
        ],
      },
      {
        id: "geo-yu-gong",
        title: "Yu Gong (Tribute of Yu) & Qin Fangmatan Wooden Maps",
        author: "Warring States Scholars & Qin Cartographers",
        year: "c. 4th–3rd c. BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "imperial-regional",
        tagline: "Organizes China's nine provinces by rivers, soils, and tribute routes alongside early scaled wooden county maps.",
        summary:
          "The Yu Gong laid the conceptual blueprint of Chinese administrative geography around hydrography and taxation, while the 239 BC Fangmatan pine-board maps preserve remarkably accurate river junctions, roads, and timber resources.",
        repliesTo: [
          {
            id: "geo-babylonian-imago-mundi",
            note: "Parallels Mesopotamian cadastral surveys by grounding early statecraft in measured river-basin and administrative maps.",
          },
        ],
      },
      {
        id: "geo-herodotus",
        title: "The Histories: Ethnography & Continental Geography",
        author: "Herodotus of Halicarnassus",
        year: "c. 440–425 BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "imperial-regional",
        tagline: "Rejects neat Ionian circular symmetry in favor of empirical fieldwork across Egypt, Scythia, Persia, and the Nile.",
        summary:
          "Mocking cartographers who drew Oceanus like a compass circle, Herodotus combined personal travel, climate speculation, and ethnographic comparison to establish descriptive regional geography.",
        repliesTo: [
          {
            id: "geo-anaximander-hecataeus",
            note: "Critiques Hecataeus's schematic symmetry and relies on inquiry and eyewitness travel accounts.",
          },
        ],
      },
      {
        id: "geo-eratosthenes",
        title: "Geographika & Measurement of Earth's Circumference",
        author: "Eratosthenes of Cyrene",
        year: "c. 240–194 BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "mathematical-geodesy",
        tagline: "Coins the word 'geography' and calculates Earth's circumference within a few percent using solstice shadows in Syene and Alexandria.",
        summary:
          "As Alexandria's chief librarian, Eratosthenes bridged geometry and exploration, introducing parallels and meridians across a spherical Earth to map the inhabited oikoumene from Thule to Taprobane.",
        repliesTo: [
          {
            id: "geo-anaximander-hecataeus",
            note: "Replaces the flat Ionian disk with a measured spherical globe and systematic meridian-parallel grid.",
          },
          {
            id: "geo-herodotus",
            note: "Integrates empirical Mediterranean and Near Eastern distances into a quantitative continental frame.",
          },
        ],
      },
      {
        id: "geo-mappa-mawangdui",
        title: "Mawangdui Silk Topographic & Garrison Maps",
        author: "Han Dynasty Cartographers",
        year: "c. 168 BC",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "mathematical-geodesy",
        tagline: "Preserves astonishingly accurate contour-like mountain ridges, river hierarchies, and military watchtowers on Han silk.",
        summary:
          "Buried in Changsha, these south-up silk maps depict southern Hunan at roughly 1:180,000 scale with standardized symbols for towns, roads, and defense posts—unmatched in contemporaneous Western cartography.",
        repliesTo: [
          {
            id: "geo-yu-gong",
            note: "Translates Warring States hydrographic geography and Fangmatan county sketching into high-precision military-topographic silk.",
          },
        ],
      },
      {
        id: "geo-strabo",
        title: "Geographica (Regional Geography of the Roman World)",
        author: "Strabo of Amaseia",
        year: "c. 7 BC–24 AD",
        era: "geo-ancient-cosmography",
        universalEra: "antiquity-roots",
        tradition: "imperial-regional",
        tagline: "Synthesizes seventeen books of regional description—arguing geography exists to serve statesmen, generals, and civic life.",
        summary:
          "Drawing on Polybius, Posidonius, and Roman expansion, Strabo championed human-environment chorography over pure mathematics, weaving history, economy, and customs into regional portraits from Iberia to India.",
        repliesTo: [
          {
            id: "geo-herodotus",
            note: "Expands Herodotus's historical-ethnographic inquiry into an imperial encyclopedic survey.",
          },
          {
            id: "geo-eratosthenes",
            note: "Accepts Eratosthenes's spherical globe while pivoting away from mathematical geodesy toward practical regional description.",
          },
        ],
      },

      // === ERA 2: IMPERIAL ROADMAPS, PTOLEMY & CHINESE GRIDS (7) ===
      {
        id: "geo-periplus-marinus",
        title: "Periplus of the Erythraean Sea & Marinus's Equirectangular Chart",
        author: "Alexandrian Merchant & Marinus of Tyre",
        year: "c. 50–120 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "maritime-exploration",
        tagline: "Charts Red Sea and Indian Ocean monsoon trade routes and introduces graduated latitude and longitude lines.",
        summary:
          "The anonymous Periplus gave Roman merchants practical port-to-port monsoon sailing directions to India and East Africa, while Marinus of Tyre compiled global distances onto an orthogonal degree-grid map.",
        repliesTo: [
          {
            id: "geo-eratosthenes",
            note: "Converts Eratosthenes's sparse reference lines into a dense global network of numbered parallels and meridians.",
          },
          {
            id: "geo-strabo",
            note: "Updates Strabo's Mediterranean-centered world with direct Red Sea and monsoon Indian Ocean trade intelligence.",
          },
        ],
      },
      {
        id: "geo-ptolemy",
        title: "Geographia (Coordinate Gazetteer & Conic Projections)",
        author: "Claudius Ptolemy",
        year: "c. 150 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "mathematical-geodesy",
        tagline: "Catalogs over 8,000 places by latitude and longitude and invents conic projections to map a curved globe onto flat parchment.",
        summary:
          "Ptolemy's Geographia transformed cartography into a reproducible mathematical science: anyone with his coordinate tables and projection rules could redraw the entire known world from the Canary Islands to Cattigara.",
        repliesTo: [
          {
            id: "geo-eratosthenes",
            note: "Formalizes mathematical geodesy with rigorous spherical projection geometry.",
          },
          {
            id: "geo-periplus-marinus",
            note: "Revises Marinus of Tyre's rectangular grid and merchant distances into curved conic and pseudo-conic projections.",
          },
        ],
      },
      {
        id: "geo-pei-xiu",
        title: "Six Principles of Cartography & Yu Gong Regional Atlas",
        author: "Pei Xiu",
        year: "267–271 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "mathematical-geodesy",
        tagline: "Establishes graduated scale, rectangular grids (zhunwang), orientation, elevation, and straight-line reduction as cartographic law.",
        summary:
          "Serving the Jin dynasty as Minister of Works, Pei Xiu critiqued distorted Han maps and codified six mathematical rules—most famously the rectangular grid—that anchored Chinese cartography for over a millennium.",
        repliesTo: [
          {
            id: "geo-yu-gong",
            note: "Rebuilds the classic Yu Gong geography on rigorous imperial survey standards.",
          },
          {
            id: "geo-mappa-mawangdui",
            note: "Systematizes the implicit scale and directional precision of Han silk maps into explicit mathematical principles.",
          },
        ],
      },
      {
        id: "geo-faxian-itinerary",
        title: "Foguoji (Record of Buddhist Kingdoms)",
        author: "Faxian",
        year: "414 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "imperial-regional",
        tagline: "Documents an unbroken overland-and-maritime Silk Road circuit from Chang'an across the Taklamakan, India, Sri Lanka, and Java.",
        summary:
          "Seeking Vinaya texts, the monk Faxian recorded desert crossing hazards, Pamir passes, Gupta Indian cities, and perilous Bay of Bengal monsoon voyages—linking East, South, and Southeast Asia in firsthand geographic prose.",
        repliesTo: [
          {
            id: "geo-periplus-marinus",
            note: "Extends Eurasian maritime itinerary literature eastward from the Indian Ocean through the Strait of Malacca to China.",
          },
          {
            id: "geo-pei-xiu",
            note: "Supplies vivid transnational travel data beyond the Jin administrative horizon.",
          },
        ],
      },
      {
        id: "geo-tabula-peutingeriana",
        title: "Tabula Peutingeriana (Roman Imperial Road Network Scroll)",
        author: "Roman Cursus Publicus Cartographers",
        year: "c. 4th–5th c. AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "imperial-regional",
        tagline: "Compresses the Roman Empire from Britain to India onto a 6.75-meter topological transit strip showing roads, relays, and distances.",
        summary:
          "Sacrificing north-south proportion much like a modern subway diagram, this color-coded itinerary scroll prioritizes road stages, thermal spas, and imperial cities across 100,000+ kilometers of Roman highways.",
        repliesTo: [
          {
            id: "geo-strabo",
            note: "Turns Strabo's Roman imperial geography into an operational route-network visualization.",
          },
          {
            id: "geo-ptolemy",
            note: "Deliberately trades Ptolemaic angular projection for topological clarity along linear courier routes.",
          },
        ],
      },
      {
        id: "geo-cosmas-indicopleustes",
        title: "Christian Topography",
        author: "Cosmas Indicopleustes",
        year: "c. 547 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "ancient-cosmography",
        tagline: "Rejects Greek sphericity for a rectangular Tabernacle cosmos while still preserving sharp eyewitness notes on Axum, Persia, and Sri Lanka.",
        summary:
          "A retired Alexandrian spice merchant turned monk, Cosmas illustrates the early Byzantine shift from mathematical geodesy toward scriptural cosmography—even as his commercial chapters record real Indian Ocean trade.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Explicitly attacks Greco-Alexandrian spherical astronomy in favor of biblical cosmology.",
          },
          {
            id: "geo-strabo",
            note: "Retains practical Red Sea and Indian Ocean commercial observation within a theological framework.",
          },
        ],
      },
      {
        id: "geo-madaba-mosaic",
        title: "The Madaba Mosaic Map",
        author: "Byzantine Mosaicists of Madaba",
        year: "c. 542–570 AD",
        era: "geo-imperial-grids",
        universalEra: "classical-late",
        tradition: "ancient-cosmography",
        tagline: "Lays out an east-oriented, two-million-tessera floor map of the Holy Land centering on a detailed street-plan of Jerusalem.",
        summary:
          "Surviving in Jordan's Church of Saint George, the Madaba map blends pilgrim itineraries, biblical toponymy, and realistic architectural vignettes—bridging Roman cartographic realism and medieval sacred space.",
        repliesTo: [
          {
            id: "geo-tabula-peutingeriana",
            note: "Adapts Roman itinerary vignettes and road networks to sacred Christian pilgrimage geography.",
          },
          {
            id: "geo-cosmas-indicopleustes",
            note: "Shares early Byzantine scriptural framing while restoring regional topographic precision.",
          },
        ],
      },

      // === ERA 3: ISLAMIC GEODESY, MAPPAE MUNDI & PORTOLAN SEAS (10) ===
      {
        id: "geo-xuanzang",
        title: "Great Tang Records on the Western Regions",
        author: "Xuanzang & Bianji",
        year: "646 AD",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "imperial-regional",
        tagline: "Produces an unmatched 16-year diplomatic and geographic intelligence survey of Central Asia and India for Emperor Taizong.",
        summary:
          "Dictated upon his return to Chang'an, Xuanzang's account systematically reports distances, mountain passes, river courses, languages, and polities across more than a hundred kingdoms between the Tarim Basin and Nalanda.",
        repliesTo: [
          {
            id: "geo-faxian-itinerary",
            note: "Expands Faxian's pilgrim diary into a comprehensive state-sponsored geographic and ethnographic gazetteer.",
          },
          {
            id: "geo-pei-xiu",
            note: "Supplies exact directional bearings and li-distances for Tang cartographers extending Pei Xiu's grid westward.",
          },
        ],
      },
      {
        id: "geo-hyecho",
        title: "Memoir of the Pilgrimage to the Five Regions of India (往五天竺國傳)",
        author: "Hyecho",
        year: "727",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "imperial-regional",
        tagline: "A young monk from Silla goes to India by sea, comes back by land, and writes down what each kingdom eats and believes.",
        summary: "Hyecho describes northern India, Kashmir, Persia by report and Central Asia at the time of the Arab advance. A damaged manuscript was found at Dunhuang by Paul Pelliot in 1908.",
        repliesTo: [
          {
            id: "geo-faxian-itinerary",
            note: "Follows the genre of the Buddhist pilgrim's report that Faxian began.",
            cross: false
          },
          {
            id: "geo-xuanzang",
            note: "Covers much of the route described by Xuanzang eighty years earlier, more briefly, and notes that some kingdoms had changed hands.",
            cross: false
          }
        ],
        repliesToExternal: [
          "His teacher, the Indian tantric master Vajrabodhi"
        ]
      },
      {
        id: "geo-al-khwarizmi-biruni",
        title: "Kitāb Ṣūrat al-Arḍ & Geodesy of Earth's Radius",
        author: "al-Khwārizmī & Abū Rayḥān al-Bīrūnī",
        year: "c. 820–1030",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "mathematical-geodesy",
        tagline: "Recomputes Ptolemaic coordinates at Baghdad and measures Earth's radius within one percent from a single mountain peak using trigonometry.",
        summary:
          "al-Khwārizmī corrected Ptolemy's exaggerated Mediterranean length using Abbasid astronomical tables; two centuries later, al-Bīrūnī measured the dip angle of the horizon at Nandana to compute Earth's radius cleanly and invented azimuthal projections.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Translates, corrects, and extends Ptolemy's Geographia with Islamic astronomical observations and trigonometry.",
          },
        ],
      },
      {
        id: "geo-ennin",
        title: "Record of a Pilgrimage to China in Search of the Law (入唐求法巡禮行記)",
        author: "Ennin",
        year: "838 – 847",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "maritime-exploration",
        tagline: "Nine years of travel in Tang China, day by day: permits, prices, festivals and a persecution.",
        summary: "The Tendai monk came with the last Japanese embassy that reached Tang China and stayed without permission with the help of Korean communities on the coast. He saw the suppression of Buddhism in 845.",
        repliesTo: [
          {
            id: "geo-xuanzang",
            kind: "inheritance",
            note: "Follows the example of the pilgrim's record, but goes from Japan to China and keeps a daily diary.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Saichō's founding of the Tendai school"
        ]
      },
      {
        id: "geo-ibn-khurradadhbih",
        title: "The Book of Roads and Kingdoms (Kitāb al-Masālik wa-l-Mamālik)",
        author: "Ibn Khurradādhbih",
        year: "c. 846 – 885",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "imperial-regional",
        tagline: "The caliph's postmaster lists the roads, stages and taxes of the world he knew.",
        summary: "It is the earliest surviving Arabic book of administrative geography. It gives sea routes as far as China, mentions Silla, and describes the Jewish merchants called Radhanites.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Says that he had read Ptolemy and put his work into a clear form, but his own book is built on routes, not coordinates.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The records of the Abbasid postal service"
        ]
      },
      {
        id: "geo-balkhi-school",
        title: "Atlas of Islam (Balkhī School Regional Maps)",
        author: "al-Balkhī, al-Iṣṭakhrī & Ibn Ḥawqal",
        year: "c. 920–977",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "imperial-regional",
        tagline: "Pairs geometric schematic maps of twenty Islamic provinces with vivid economic, urban, and caravan-route commentary.",
        summary:
          "Turning from tables of coordinates to regional visualization, the Balkhī school standardized twenty-one color-coded maps—world, seas, and provinces—creating the classic Islamic regional atlas tradition.",
        repliesTo: [
          {
            id: "geo-al-khwarizmi-biruni",
            note: "Shifts Islamic geography from mathematical coordinate tables to standardized regional visual atlases.",
          },
          {
            id: "geo-strabo",
            note: "Revives systematic human, urban, and commercial chorography across connected Afro-Eurasian realms.",
          },
        ],
      },
      {
        id: "geo-shen-kuo",
        title: "Dream Pool Essays: Magnetic Compass & Relief Maps",
        author: "Shen Kuo",
        year: "1088",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "physical-earth",
        tagline: "Describes magnetic needle compasses, magnetic declination, fossilized coastal uplift, and wax-sawdust 3D terrain models.",
        summary:
          "A Song polymath and border inspector, Shen Kuo recorded both the magnetized needle crucial to all-weather navigation and geomorphological insights explaining how alluvial silt and uplift reshape continents over deep time.",
        repliesTo: [
          {
            id: "geo-pei-xiu",
            note: "Enhances Pei Xiu's flat grid cartography with true-versus-magnetic compass bearings and three-dimensional relief modeling.",
          },
        ],
      },
      {
        id: "geo-yu-ji-tu",
        title: "Yu Ji Tu (Map of the Tracks of Yu)",
        author: "Song Dynasty Stone Stele Cartographers",
        year: "1136",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "mathematical-geodesy",
        tagline: "Carves China's coastline and river systems into stone on a 100-li square grid of breathtaking geometric accuracy.",
        summary:
          "Measuring roughly three feet square in Xi'an's Forest of Steles, the Yu Ji Tu plots the Yellow and Yangtze rivers and Shandong peninsula with a precision unmatched anywhere else in the twelfth-century world.",
        repliesTo: [
          {
            id: "geo-pei-xiu",
            note: "Stands as the supreme surviving physical realization of Pei Xiu's rectangular grid system.",
          },
          {
            id: "geo-shen-kuo",
            note: "Applies Song surveying precision and compass-assisted bearings to imperial stone cartography.",
          },
        ],
      },
      {
        id: "geo-al-idrisi",
        title: "Nuzhat al-Mushtāq & Tabula Rogeriana",
        author: "Muḥammad al-Idrīsī",
        year: "1154",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "mathematical-geodesy",
        tagline: "Synthesizes Greek, Arabic, and Norman maritime intelligence onto a 70-sheet silver-inlaid world map across seven climatic zones.",
        summary:
          "Commissioned by King Roger II in Palermo, al-Idrīsī interviewed travelers and cross-checked Arabic and Latin sources, assembling a south-up Afro-Eurasian atlas that remained a benchmark for three centuries.",
        repliesTo: [
          {
            id: "geo-ibn-khurradadhbih",
            note: "Al-Idrisi names Ibn Khurradādhbih among his sources."
          },
          {
            id: "geo-ptolemy",
            note: "Preserves and updates Ptolemy's seven climes while correcting Indian Ocean coastlines.",
          },
          {
            id: "geo-al-khwarizmi-biruni",
            note: "Draws on Islamic astronomical longitudes and corrected Mediterranean proportions.",
          },
          {
            id: "geo-balkhi-school",
            note: "Expands the Balkhī regional map series into a unified seventy-section Afro-Eurasian atlas.",
          },
        ],
      },
      {
        id: "geo-mappa-mundi",
        title: "Hereford & Ebstorf Mappae Mundi",
        author: "Richard of Haldingham & Monastic Cartographers",
        year: "c. 1235–1300",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "ancient-cosmography",
        tagline: "Maps sacred history and salvation onto a T-O world centered on Jerusalem, blending medieval encyclopedias with pilgrimage routes.",
        summary:
          "Rather than navigational geometry, great parchment mappae mundi visualized cosmic time and space together—placing Eden at the east top, monsters on the margins, and European towns along recognizable itineraries.",
        repliesTo: [
          {
            id: "geo-cosmas-indicopleustes",
            note: "Continues Christian theological cosmography over Euclidean scale.",
          },
          {
            id: "geo-madaba-mosaic",
            note: "Inherits east-up sacred orientation and pilgrimage landmarks centered on Jerusalem.",
          },
        ],
      },
      {
        id: "geo-portolan-charts",
        title: "Carte Pisane & Mediterranean Portolan Sea Charts",
        author: "Genoese, Venetian & Majorcan Hydrographers",
        year: "c. 1275–1375",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "maritime-exploration",
        tagline: "Replaces theological T-O symbols with razor-sharp coastal profiles crisscrossed by magnetic compass rhumb-line webs.",
        summary:
          "Born in Mediterranean shipping guilds using dead reckoning and the magnetic compass, portolan charts—culminating in Abraham Cresques's 1375 Catalan Atlas—achieved uncanny coastline fidelity centuries before formal projections.",
        repliesTo: [
          {
            id: "geo-shen-kuo",
            note: "Harnesses the dry magnetic compass needle that spread across Eurasian sea lanes into practical dead-reckoning charts.",
          },
          {
            id: "geo-al-idrisi",
            note: "Replaces al-Idrīsī's schematic climes with empirical compass-bearing coastal surveying.",
          },
        ],
      },
      {
        id: "geo-marco-polo-ibn-battuta",
        title: "Il Milione & The Rihla (Afro-Eurasian Travel Narratives)",
        author: "Marco Polo & Ibn Baṭṭūṭa",
        year: "1298–1355",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "maritime-exploration",
        tagline: "Connects Europe, the Dar al-Islam, Mali, India, and Yuan China in eyewitness accounts that redraw European and Islamic horizons.",
        summary:
          "Marco Polo's decades in Kublai Khan's realm shattered European assumptions about an empty or unnavigable East, while Ibn Baṭṭūṭa's 117,000-kilometer Rihla mapped the integrated maritime and caravan networks of the 14th-century world.",
        repliesTo: [
          {
            id: "geo-xuanzang",
            note: "Mirrors Xuanzang's transcontinental synthesis across Silk Road and Indian Ocean polities.",
          },
          {
            id: "geo-al-idrisi",
            note: "Populates East Asia, West Africa, and maritime Southeast Asia far beyond 12th-century cartographic knowledge.",
          },
          {
            id: "geo-portolan-charts",
            note: "Provides distant Asian and Indian Ocean place-names that Majorcan portolan makers like Cresques immediately inscribed.",
          },
        ],
      },
      {
        id: "geo-zheng-he-kangnido",
        title: "Kangnido World Map & Zheng He's Mao Kun Nautical Charts",
        author: "Kwon Kŭn, Yi Hoe & Zheng He's Navigators",
        year: "1402–1433",
        era: "geo-medieval-networks",
        universalEra: "early-medieval",
        tradition: "maritime-exploration",
        tagline: "Fuses Chinese and Islamic world cartography in Joseon Korea's Kangnido and guides Ming treasure fleets across the Indian Ocean.",
        summary:
          "The 1402 Kangnido draws an intact, circumnavigable Africa and Europe decades before Portuguese rounding, while Zheng He's scroll charts pair compass bearings and stellar altitudes (zhi) from Nanjing to Malindi and Hormuz.",
        repliesTo: [
          {
            id: "geo-yu-ji-tu",
            note: "Builds the East Asian core of the Kangnido from Song-Yuan grid cartography.",
          },
          {
            id: "geo-marco-polo-ibn-battuta",
            note: "Charted the same bustling Indian Ocean emporia traversed by 14th-century overland and sea travelers.",
          },
          {
            id: "geo-portolan-charts",
            note: "Applies compass-bearing nautical strip-charting independently across the South China Sea and Indian Ocean.",
          },
        ],
      },

      // === ERA 4: OCEANIC VOYAGES, MERCATOR & MARINE LONGITUDE (10) ===
      {
        id: "geo-fra-mauro",
        title: "Fra Mauro Planisphere & Behaim Erdapfel",
        author: "Fra Mauro & Martin Behaim",
        year: "1459–1492",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "maritime-exploration",
        tagline: "Opens Ptolemy's landlocked Indian Ocean on Venice's finest world map and models the whole globe as Behaim's pre-Columbian sphere.",
        summary:
          "On the eve of Atlantic crossings, Fra Mauro integrated Marco Polo and Ethiopian informants to argue Africa could be rounded by sea, while Martin Behaim's 1492 terrestrial globe visualized a shrunken ocean west to Cipangu.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Revives Renaissance Ptolemy while boldly contradicting Ptolemy's claim of an enclosed Indian Ocean.",
          },
          {
            id: "geo-portolan-charts",
            note: "Imports portolan coastline precision into a comprehensive world planisphere.",
          },
          {
            id: "geo-marco-polo-ibn-battuta",
            note: "Relies heavily on Marco Polo's Asian geography to populate the East.",
          },
        ],
      },
      {
        id: "geo-padron-real-piri",
        title: "Padrón Real, Cantino Planisphere & Piri Reis World Map",
        author: "Casa de Contratación, Anonymous Portuguese & Piri Reis",
        year: "1502–1513",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "maritime-exploration",
        tagline: "Turns oceanic exploration into secret state master-maps updated voyage by voyage across the Atlantic, Brazil, and India.",
        summary:
          "Smuggled out of Lisbon in 1502, the Cantino Planisphere reveals Portugal's African and Brazilian discoveries; a decade later, Ottoman admiral Piri Reis synthesized Portuguese, Arab, and lost Columbus charts onto gazelle parchment.",
        repliesTo: [
          {
            id: "geo-fra-mauro",
            note: "Confirms Fra Mauro's open Indian Ocean through Bartolomeu Dias and Vasco da Gama's Cape voyages.",
          },
          {
            id: "geo-portolan-charts",
            note: "Scales Mediterranean rhumb-line portolan technique up to oceanic trans-Atlantic charting.",
          },
        ],
      },
      {
        id: "geo-waldseemuller-magellan",
        title: "Universalis Cosmographia & Magellan-Elcano Circumnavigation",
        author: "Martin Waldseemüller, Ferdinand Magellan & Juan Sebastián Elcano",
        year: "1507–1522",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "maritime-exploration",
        tagline: "Separates 'America' as a distinct continent on a twelve-sheet world map before Magellan and Elcano prove the globe is one connected ocean.",
        summary:
          "Waldseemüller's 1507 map first named America and intuited a vast western ocean; fifteen years later, Victoria's battered crew completed the first global circumnavigation, revealing the staggering width of the Pacific.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Places Ptolemy's portrait beside Amerigo Vespucci to announce that modern oceanic discovery had surpassed antiquity.",
          },
          {
            id: "geo-padron-real-piri",
            note: "Synthesizes Iberian transatlantic discoveries and culminates in the first unbroken sea track around Earth.",
          },
        ],
      },
      {
        id: "geo-apian-frisius",
        title: "Cosmographicus Liber & Triangulation / Chronometer Principle",
        author: "Peter Apian & Gemma Frisius",
        year: "1524–1533",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "mathematical-geodesy",
        tagline: "Invents geometric triangulation for land surveying and proposes carrying a portable clock at sea to determine longitude.",
        summary:
          "In two foundational mathematical breakthroughs, Gemma Frisius showed how angular sighting from a single measured baseline maps an entire region, and argued that comparing local noon to a home-port timepiece could crack longitude.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Solves the survey and longitude-measurement problems left unsolved since Ptolemy's Geographia.",
          },
          {
            id: "geo-waldseemuller-magellan",
            note: "Addresses the acute navigational crisis exposed by transoceanic Pacific and Atlantic voyages.",
          },
        ],
      },
      {
        id: "geo-aztec-inca-maps",
        title: "Relaciones Geográficas, Codex Mendoza & Guaman Poma",
        author: "Nahua Tlacuiloque & Felipe Guaman Poma de Ayala",
        year: "1541–1615",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "imperial-regional",
        tagline: "Merges Indigenous Mesoamerican and Andean spatial storytelling with European cartography in colonial community maps and chronicles.",
        summary:
          "When Spain surveyed New Spain in the 1570s, Indigenous artist-scribes (tlacuiloque) responded with hybrid pinturas anchoring ancestral territories in sacred hills, footprints, and community memory—while Guaman Poma mapped Tawantinsuyu's fourfold Andean cosmos.",
        repliesTo: [
          {
            id: "geo-waldseemuller-magellan",
            note: "Counters Eurocentric 'New World' naming with lived Indigenous cartographies and territorial claims.",
          },
        ],
      },
      {
        id: "geo-mercator",
        title: "Nova et Aucta Orbis Terrae Descriptio (1569 Projection)",
        author: "Gerardus Mercator",
        year: "1569",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "mathematical-geodesy",
        tagline: "Stretches latitude spacing toward the poles so constant compass bearings (rhumb lines) plot as straight lines on a nautical chart.",
        summary:
          "Mercator solved the navigator's dilemma of curved loxodromes on a sphere by creating a conformal cylindrical projection—enabling open-ocean course plotting at the price of notorious high-latitude area inflation.",
        repliesTo: [
          {
            id: "geo-ptolemy",
            note: "Replaces Ptolemaic conic and equirectangular frames with a mathematically conformal cylindrical projection.",
          },
          {
            id: "geo-portolan-charts",
            note: "Reconciles flat-earth portolan compass rhumb lines with true spherical geometry.",
          },
          {
            id: "geo-waldseemuller-magellan",
            note: "Designed specifically 'for the use of navigators' crossing the newly linked global oceans.",
          },
        ],
      },
      {
        id: "geo-ortelius",
        title: "Theatrum Orbis Terrarum (First Modern Atlas)",
        author: "Abraham Ortelius",
        year: "1570",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "imperial-regional",
        tagline: "Curates uniform-format engraved maps from leading cartographers with scholarly attributions—creating the standardized world atlas.",
        summary:
          "Before Ortelius, map collections were bespoke compilations; his Antwerp Theatrum redrew fifty-three sheets to uniform scale and style, credited eighty-seven sources, and even noted how South America and Africa fit like torn jigsaw pieces.",
        repliesTo: [
          {
            id: "geo-mercator",
            note: "Friend and rival to Mercator, Ortelius packaged global Renaissance cartography into a unified commercial book.",
          },
          {
            id: "geo-waldseemuller-magellan",
            note: "Synthesizes fifty years of post-Magellan oceanic reconnaissance into standardized regional plates.",
          },
        ],
      },
      {
        id: "geo-varenius-blaeu",
        title: "Geographia Generalis & Atlas Maior",
        author: "Bernhard Varenius & Joan Blaeu",
        year: "1650–1662",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "physical-earth",
        tagline: "Founds systematic physical geography (currents, winds, tides) alongside the Golden Age's eleven-volume Dutch Baroque atlas.",
        summary:
          "Varenius divided the discipline into universal Earth processes ('general geography') and regional descriptions ('special geography')—earning Newton's admiration—while Blaeu's Amsterdam workshop brought copperplate cartography to pinnacle splendor.",
        repliesTo: [
          {
            id: "geo-ortelius",
            note: "Expands Ortelius's single-volume Theatrum into an exhaustive eleven-volume world compendium.",
          },
          {
            id: "geo-mercator",
            note: "Unifies Mercator's mathematical projection tradition with global planetary wind and ocean physics.",
          },
        ],
      },
      {
        id: "geo-cassini-france",
        title: "Carte de Cassini (First National Triangulated Survey)",
        author: "Giovanni Domenico, César-François & Jean-Dominique Cassini",
        year: "1679–1789",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "mathematical-geodesy",
        tagline: "Shrinks France by twenty percent on paper using Jupiter-moon eclipses and maps every parish across 182 triangulated sheets.",
        summary:
          "Across four generations, the Cassini dynasty turned Gemma Frisius's triangulation and Galileo's Jovian-satellite timing into the blueprint for modern national topographic mapping and geodetic statecraft.",
        repliesTo: [
          {
            id: "geo-apian-frisius",
            note: "Executes Frisius's triangulation method on a full nation-state scale at 1:86,400.",
          },
          {
            id: "geo-varenius-blaeu",
            note: "Replaces Baroque decorative compilation with state-verified geodetic measurement.",
          },
        ],
      },
      {
        id: "geo-harrison-cook",
        title: "Marine Chronometer (H4) & Pacific Charting",
        author: "John Harrison & James Cook",
        year: "1759–1779",
        era: "geo-age-of-sail",
        universalEra: "renaissance-reformation",
        tradition: "maritime-exploration",
        tagline: "Solves the centuries-old longitude problem with a temperature-compensated sea watch, enabling Cook to chart the Pacific with pinpoint precision.",
        summary:
          "After the 1714 Longitude Act, Yorkshire carpenter John Harrison built H4, keeping Greenwich time across pitching oceans; James Cook carried its Kendall copy (K1) to erase the mythical Terra Australis Incognita and map New Zealand and Polynesia—aided by Tahitian master navigator Tupaia.",
        repliesTo: [
          {
            id: "geo-apian-frisius",
            note: "Finally realizes Gemma Frisius's 1530 proposal to determine longitude at sea via an accurate portable clock.",
          },
          {
            id: "geo-mercator",
            note: "Pairs Mercator's angular chart grid with exact longitudinal fixes across open oceans.",
          },
          {
            id: "geo-polynesian-wayfinding",
            note: "Cook's Endeavour expedition directly relied on Tahitian navigator Tupaia's indigenous ocean-island knowledge to map the South Pacific.",
          },
        ],
      },

      // === ERA 5: HUMBOLDT, PHYSICAL GEOGRAPHY & THEMATIC MAPPING (8) ===
      {
        id: "geo-humboldt",
        title: "Kosmos, Isotherms & Essay on the Geography of Plants",
        author: "Alexander von Humboldt",
        year: "1807–1845",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "physical-earth",
        tagline: "Invents isotherms and altitudinal vegetation profiles to reveal Earth as an interconnected web of climate, geology, and life.",
        summary:
          "Measuring barometric pressure, magnetism, and plant zones up Mount Chimborazo, Humboldt transformed geography from naming capes and capitals into an empirical science of global environmental systems and human impacts.",
        repliesTo: [
          {
            id: "geo-varenius-blaeu",
            note: "Fulfills Varenius's vision of a unified 'general geography' of planetary physical processes.",
          },
          {
            id: "geo-harrison-cook",
            note: "Extends Cook's scientific expedition model—carrying precision instruments like barometers, chronometers, and magnetometers—into continental interiors.",
          },
        ],
      },
      {
        id: "geo-carl-ritter",
        title: "Die Erdkunde (Comparative Regional Geography)",
        author: "Carl Ritter",
        year: "1817–1859",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "imperial-regional",
        tagline: "Founds modern university geography in Berlin by comparing how continental forms, coastlines, and valleys shape human history.",
        summary:
          "Working alongside Humboldt in Berlin, Ritter established geography as an academic discipline studying Earth as 'the dwelling place of humanity,' systematically analyzing how natural regions and human societies co-evolve.",
        repliesTo: [
          {
            id: "geo-strabo",
            note: "Modernizes Strabo's historical-regional chorography into a rigorous comparative university discipline.",
          },
          {
            id: "geo-humboldt",
            note: "Complements Humboldt's natural-scientific laws with systematic regional and historical synthesis.",
          },
        ],
      },
      {
        id: "geo-thunen-spatial",
        title: "The Isolated State (Spatial Location Theory)",
        author: "Johann Heinrich von Thünen",
        year: "1826",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "spatial-gis-critical",
        tagline: "Derives concentric agricultural rings around a central market purely from transport cost and distance—birthing spatial economics.",
        summary:
          "By stripping away real terrain in an abstract isotropic plain, von Thünen demonstrated that distance and transport friction alone generate predictable spatial patterns—a century ahead of quantitative geography.",
        repliesTo: [
          {
            id: "geo-carl-ritter",
            note: "Counters Ritter's descriptive regionalism with deductive geometric modeling of economic space.",
          },
        ],
      },
      {
        id: "geo-minard-berghaus",
        title: "Physikalischer Atlas & Statistical Flow Cartography",
        author: "Heinrich Berghaus & Charles Joseph Minard",
        year: "1838–1869",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "spatial-gis-critical",
        tagline: "Turns maps from static locators into engines of scientific and statistical discovery—from global climate plates to Minard's 1812 march.",
        summary:
          "Berghaus translated Humboldt's isotherms and ocean currents into the first comprehensive physical thematic atlas, while French engineer Minard invented proportional flow-line maps showing trade, cotton imports, and Napoleon's Russian disaster.",
        repliesTo: [
          {
            id: "geo-humboldt",
            note: "Visualizes Humboldt's isolines, botanical belts, and ocean currents in thematic atlas plates.",
          },
          {
            id: "geo-cassini-france",
            note: "Builds statistical and thematic overlays atop the accurate topographic base maps pioneered by Cassini.",
          },
        ],
      },
      {
        id: "geo-john-snow",
        title: "On the Mode of Communication of Cholera (Broad Street Map)",
        author: "John Snow",
        year: "1854–1855",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "spatial-gis-critical",
        tagline: "Plots Soho cholera deaths around the Broad Street pump—proving waterborne contagion and founding spatial epidemiology.",
        summary:
          "By mapping mortality bars onto London street blocks and drawing a Voronoi-like walking-distance boundary, Snow refuted airborne miasma theory visually and demonstrated how spatial clustering uncovers causal mechanisms.",
        repliesTo: [
          {
            id: "geo-minard-berghaus",
            note: "Applies 19th-century thematic and statistical cartography directly to urban public-health problem solving.",
          },
        ],
      },
      {
        id: "geo-kim-jeong-ho",
        title: "Daedongyeojido (Territorial Map of the Great East, 大東輿地圖)",
        author: "Kim Jeong-ho",
        year: "1861",
        era: "geo-scientific-expeditions",
        universalEra: "radical-19c",
        tradition: "imperial-regional",
        tagline: "A map of Korea nearly seven metres tall folds into twenty-two booklets a traveller can carry.",
        summary: "Kim printed the map from woodblocks at about 1:160,000, with marks every ten ri along the roads and a set of symbols. The popular story that he walked the whole country and died in prison has little support.",
        repliesTo: [
          {
            id: "geo-zheng-he-kangnido",
            kind: "inheritance",
            note: "Continues the state and scholarly mapping of Korea that is known from the Kangnido onward.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Jeong Sang-gi's scale maps of the eighteenth century"
        ]
      },
      {
        id: "geo-davis-dokuchaev",
        title: "Cycle of Erosion & Soil Zonation",
        author: "William Morris Davis & Vasily Dokuchaev",
        year: "1883–1899",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "physical-earth",
        tagline: "Explains how rivers sculpt youth, mature, and old landscapes while climate and biology forge latitudinal soil belts.",
        summary:
          "Dokuchaev's Russian chernozem studies created pedology by linking soil to climate, bedrock, and time; Davis's evolutionary geomorphology gave physical geographers a dynamic vocabulary for reading landforms on topographic sheets.",
        repliesTo: [
          {
            id: "geo-humboldt",
            note: "Extends Humboldt's climatic-botanical zonation downward into soils and landforms.",
          },
          {
            id: "geo-carl-ritter",
            note: "Deepens the physical foundations of regional geography within late-19th-century universities.",
          },
        ],
      },
      {
        id: "geo-vidal-reclus",
        title: "Tableau de la Géographie de la France & Nouvelle Géographie",
        author: "Paul Vidal de la Blache & Élisée Reclus",
        year: "1876–1903",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "imperial-regional",
        tagline: "Replaces rigid environmental determinism with 'possibilism'—showing how local genres de vie creatively reshape diverse regions.",
        summary:
          "Anarchist geographer Reclus wrote a nineteen-volume humanist world geography stressing solidarity and ecology, while Vidal de la Blache forged the French regional school around the subtle dialogue between landscapes and cultural habits.",
        repliesTo: [
          {
            id: "geo-humboldt",
            note: "Preserves Humboldt's holistic sensitivity to nature-society interaction without ecological reductionism.",
          },
          {
            id: "geo-carl-ritter",
            note: "Refines Ritter's regional comparison into 'possibilism,' insisting nature sets possibilities rather than fatal decrees.",
          },
        ],
      },
      {
        id: "geo-wegener",
        title: "The Origin of Continents and Oceans (Continental Drift)",
        author: "Alfred Wegener",
        year: "1912–1915",
        era: "geo-scientific-expeditions",
        universalEra: "revolution-idealism",
        tradition: "physical-earth",
        tagline: "Assembles matching coastlines, fossil beds, and glacial striations to argue that continents once formed a single Pangaea and drifted apart.",
        summary:
          "Dismissed by fixist geologists for lacking a seafloor mechanism, meteorologist-polar explorer Alfred Wegener drew the map that eventually toppled static Earth science once mid-ocean ridges were charted.",
        repliesTo: [
          {
            id: "geo-ortelius",
            note: "Turns Ortelius's 1596 observation of South American-African coastline fit into a testable geophysical hypothesis.",
          },
          {
            id: "geo-humboldt",
            note: "Builds on Humboldt's transatlantic geological and botanical parallels.",
          },
          {
            id: "geo-davis-dokuchaev",
            note: "Challenges static landform evolution with lateral continental mobility.",
          },
        ],
      },

      // === ERA 6: GEOPOLITICS, CENTRAL PLACES, OCEAN FLOORS & FIRST GIS (8) ===
      {
        id: "geo-mahan-ratzel",
        title: "The Influence of Sea Power & Anthropogeographie",
        author: "Alfred Thayer Mahan & Friedrich Ratzel",
        year: "1890–1897",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "imperial-regional",
        tagline: "Frames global politics as a Darwinian contest over maritime chokepoints, coaling stations, and territorial Lebensraum.",
        summary:
          "Mahan's naval history convinced Washington, London, and Tokyo that command of sea lanes decides empire; Ratzel's organic-state theory birthed political geography—later distorted into Nazi Geopolitik.",
        repliesTo: [
          {
            id: "geo-carl-ritter",
            note: "Politicizes Ritter's continental-historical comparison into deterministic laws of imperial state growth.",
          },
          {
            id: "geo-harrison-cook",
            note: "Translates British-style oceanic charting and global hydrography into strategic naval doctrine.",
          },
        ],
      },
      {
        id: "geo-mackinder",
        title: "The Geographical Pivot of History (Heartland Geopolitics)",
        author: "Halford John Mackinder",
        year: "1904",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "imperial-regional",
        tagline: "Proclaims the end of the Columbian oceanic era as transcontinental railways turn inner Eurasia into an unassailable 'Heartland.'",
        summary:
          "Reading global power on an elliptical Mercator-derived world map, Mackinder warned maritime empires that whoever commanded the Eurasian steppe pivot—and Eastern Europe—could outflank sea power and rule the World-Island.",
        repliesTo: [
          {
            id: "geo-mahan-ratzel",
            note: "Answers Mahan's sea-power thesis by arguing land railways were shifting strategic advantage back to continental Eurasia.",
          },
        ],
      },
      {
        id: "geo-christaller",
        title: "Central Places in Southern Germany",
        author: "Walter Christaller",
        year: "1933",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "spatial-gis-critical",
        tagline: "Deduces nested hexagonal market hierarchies explaining why villages, market towns, and metropolises space themselves regularly.",
        summary:
          "Testing economic geometry across Bavaria, Christaller showed how consumer travel range and market thresholds pack urban settlements into hexagonal lattices—becoming a cornerstone of spatial science and regional planning.",
        repliesTo: [
          {
            id: "geo-thunen-spatial",
            note: "Extends von Thünen's single-city concentric agricultural rings into a multi-tier hexagonal network of cities.",
          },
          {
            id: "geo-vidal-reclus",
            note: "Breaks sharply from idiographic regional description toward universal geometric laws of settlement.",
          },
        ],
      },
      {
        id: "geo-sauer-hartshorne",
        title: "The Morphology of Landscape & The Nature of Geography",
        author: "Carl O. Sauer & Richard Hartshorne",
        year: "1925–1939",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "imperial-regional",
        tagline: "Defines Berkeley cultural landscape ecology alongside Hartshorne's synthesis of geography as areal differentiation.",
        summary:
          "Sauer rejected environmental determinism to trace how human cultures remake natural environments through fire, crops, and domestication, while Hartshorne codified regional synthesis as geography's distinctive mid-century core.",
        repliesTo: [
          {
            id: "geo-vidal-reclus",
            note: "Adapts French possibilism into American cultural-landscape fieldwork and methodological synthesis.",
          },
          {
            id: "geo-humboldt",
            note: "Reclaims Humboldt's holistic field observation of nature and human transformation.",
          },
        ],
      },
      {
        id: "geo-marie-tharp",
        title: "Physiographic Diagrams of the Ocean Floor",
        author: "Marie Tharp & Bruce Heezen",
        year: "1957–1977",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "physical-earth",
        tagline: "Maps the hidden 70% of Earth from sonar profiles—discovering the global mid-ocean rift valley that vindicated continental drift.",
        summary:
          "Barred from research ships early in her career, Marie Tharp hand-plotted thousands of sonar depth profiles at Lamont, spotting a continuous V-shaped axial rift down the Mid-Atlantic Ridge—turning Wegener's heresy into plate tectonics.",
        repliesTo: [
          {
            id: "geo-wegener",
            note: "Discovers the seafloor spreading rift valley that finally supplied the physical mechanism missing from Wegener's drift theory.",
          },
          {
            id: "geo-harrison-cook",
            note: "Completes the vertical dimension of oceanic charting—mapping the abyssal terrain beneath Cook's surface coastlines.",
          },
        ],
      },
      {
        id: "geo-quantitative-revolution",
        title: "Theoretical Geography & the Spatial Quantitative Revolution",
        author: "Fred K. Schaefer, William Bunge & Waldo Tobler",
        year: "1953–1970",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "spatial-gis-critical",
        tagline: "Rebuilds geography as a mathematical science of spatial laws—crystallized in Tobler's First Law: 'Everything is related to everything else, but near things are more related.'",
        summary:
          "Attacking Hartshorne's regional exceptionalism, young spatial theorists imported statistics, network graphs, and computer cartography, turning geography from descriptive cataloguing into predictive spatial modeling.",
        repliesTo: [
          {
            id: "geo-christaller",
            note: "Elevates Christaller's central place geometry into the paradigm for spatial science.",
          },
          {
            id: "geo-sauer-hartshorne",
            note: "Directly challenges Hartshorne's idiographic areal differentiation in favor of nomothetic spatial laws.",
          },
          {
            id: "geo-john-snow",
            note: "Formalizes Snow's intuitive distance-and-clustering map logic into spatial autocorrelation statistics.",
          },
        ],
      },
      {
        id: "geo-tomlinson-gis",
        title: "Canada Geographic Information System (CGIS) — The First GIS",
        author: "Roger Tomlinson",
        year: "1962–1968",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "spatial-gis-critical",
        tagline: "Coins 'Geographic Information System' and digitizes thousands of Canadian land-use sheets into queryable computer map layers.",
        summary:
          "Faced with inventorying millions of square kilometers of forestry, soil, and farmland, Roger Tomlinson built optical drum scanners, topological polygon overlays, and spatial databases—creating the architectural foundation of modern GIS.",
        repliesTo: [
          {
            id: "geo-john-snow",
            note: "Automates multi-layer spatial overlay analysis that Snow had performed by hand on Soho street paper.",
          },
          {
            id: "geo-quantitative-revolution",
            note: "Provides the computational database engine required by quantitative spatial science.",
          },
          {
            id: "geo-cassini-france",
            note: "Translates national topographic map series from engraved paper archives into relational digital layers.",
          },
        ],
      },
      {
        id: "geo-peters-cartography",
        title: "The Peters Projection & How to Lie with Maps",
        author: "Arno Peters & Mark Monmonier",
        year: "1973–1991",
        era: "geo-geopolitics-spatial",
        universalEra: "twentieth-century",
        tradition: "mathematical-geodesy",
        tagline: "Exposes the ideological power of map projections—challenging Mercator's Greenland-sized distortions with equal-area ethics and cartographic literacy.",
        summary:
          "Peters sparked global media debate by championing a cylindrical equal-area projection to restore the Global South's visual scale, while Monmonier showed every flat map necessarily tells white lies through scale, projection, and symbolization.",
        repliesTo: [
          {
            id: "geo-mercator",
            note: "Confronts the cultural distortion caused by using Mercator's nautical-bearing projection as a general world wall map.",
          },
          {
            id: "geo-quantitative-revolution",
            note: "Warns that mathematical and computer-drawn maps still encode subjective choices and political bias.",
          },
        ],
      },

      // === ERA 7: SATELLITES, GPS, CRITICAL GEOGRAPHY & GEOAI (7) ===
      {
        id: "geo-earthrise-landsat",
        title: "Earthrise, Landsat 1 & Planetary Remote Sensing",
        author: "Apollo 8 Crew, Virginia Norwood & NASA / USGS",
        year: "1968–1972",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "physical-earth",
        tagline: "Captures a fragile borderless Earth from lunar orbit and launches multispectral orbital scanners that monitor forests, crops, and ice continuously.",
        summary:
          "Apollo 8's Earthrise reframed planetary consciousness, while engineer Virginia Norwood's Multispectral Scanner aboard Landsat 1 inaugurated continuous digital Earth observation—making deforestation, drought, and urban sprawl measurable from space.",
        repliesTo: [
          {
            id: "geo-humboldt",
            note: "Realizes Humboldt's planetary vision at orbital scale by tracking global vegetation, albedo, and climate continuously.",
          },
          {
            id: "geo-tomlinson-gis",
            note: "Supplies the continuous raster imagery stream that feeds GIS databases worldwide.",
          },
        ],
      },
      {
        id: "geo-harvey-massey",
        title: "Social Justice and the City & Space, Place, and Gender",
        author: "David Harvey & Doreen Massey",
        year: "1973–1994",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "spatial-gis-critical",
        tagline: "Reframes space not as a neutral geometric container, but as a dynamic arena produced by capital accumulation, power, and social relations.",
        summary:
          "Harvey abandoned his own quantitative textbook to pioneer Marxist urban geography—showing how cities fix surplus capital—while Massey revolutionized human geography by defining places as open, gendered 'power-geometries' woven from global flows.",
        repliesTo: [
          {
            id: "geo-christaller",
            note: "Rejects Christaller's neutral equilibrium market lattices to uncover conflict, rent extraction, and uneven development.",
          },
          {
            id: "geo-quantitative-revolution",
            note: "Breaks from positivist spatial science (which Harvey himself had helped codify) to ask who benefits from spatial order.",
          },
          {
            id: "geo-vidal-reclus",
            note: "Reclaims Reclus's radical social geography while overturning static, bounded notions of local place.",
          },
        ],
      },
      {
        id: "geo-gps",
        title: "NAVSTAR GPS (Global Positioning System)",
        author: "Bradford Parkinson, Gladys West & U.S. DoD",
        year: "1973–1995",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "mathematical-geodesy",
        tagline: "Combines atomic clocks in medium Earth orbit with Gladys West's satellite geoid modeling to deliver meter-level coordinates anywhere on Earth.",
        summary:
          "Replacing centuries of sextants and Harrison-descended chronometers with relativistic orbital timing and precision geoid math, GPS turned geographic coordinates into an invisible public utility embedded in ships, planes, farms, and pockets.",
        repliesTo: [
          {
            id: "geo-harrison-cook",
            note: "Replaces mechanical marine chronometers with orbital rubidium and cesium atomic clocks for instant global positioning.",
          },
          {
            id: "geo-cassini-france",
            note: "Upgrades ground-based geodetic triangulation into real-time satellite trilateration and geoid modeling.",
          },
          {
            id: "geo-earthrise-landsat",
            note: "Pairs orbital Earth imaging with exact space-based positioning across the planetary surface.",
          },
        ],
      },
      {
        id: "geo-harley-critical-cartography",
        title: "Deconstructing the Map & Indigenous Counter-Mapping",
        author: "J. B. Harley & Participatory Cartographers",
        year: "1989–1995",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "spatial-gis-critical",
        tagline: "Reads maps as instruments of power and silence—and puts GIS and GPS in the hands of Indigenous and marginalized communities.",
        summary:
          "Applying Foucault and Derrida to cartographic history, Harley showed every border and blank space enforces authority; counter-mapping movements turned that insight outward, empowering local communities to assert land rights on official terms.",
        repliesTo: [
          {
            id: "geo-peters-cartography",
            note: "Deepens Monmonier and Peters's critique from projection bias into full semiotic deconstruction of cartographic power.",
          },
          {
            id: "geo-harvey-massey",
            note: "Applies critical human geography's power analysis directly to maps, silences, and spatial representation.",
          },
          {
            id: "geo-aztec-inca-maps",
            note: "Reclaims the long lineage of Indigenous spatial resistance and counter-cartography.",
          },
        ],
      },
      {
        id: "geo-climate-earth-system",
        title: "Earth System Science, Bretherton Diagram & Cryosphere Satellites",
        author: "NASA Earth System Sciences Committee & IPCC Spatial Modelers",
        year: "1986–2015",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "physical-earth",
        tagline: "Couples atmosphere, oceans, ice sheets, and human emissions in global gridded Earth-system models calibrated by GRACE and Jason satellites.",
        summary:
          "Measuring sea-level rise in millimeters and Greenland ice mass loss via twin gravity-sensing satellites, modern physical geography tracks the Anthropocene in real time across coupled biogeochemical Earth simulations.",
        repliesTo: [
          {
            id: "geo-earthrise-landsat",
            note: "Advances from Landsat optical snapshots to multi-sensor global gravity, altimetry, and climate-feedback monitoring.",
          },
          {
            id: "geo-marie-tharp",
            note: "Couples deep-ocean bathymetry and tectonic basins with global ocean-circulation and climate modeling.",
          },
          {
            id: "geo-humboldt",
            note: "Brings Humboldt's biosphere-atmosphere interconnection into quantitative planetary-boundary simulation.",
          },
        ],
      },
      {
        id: "geo-google-osm",
        title: "Google Earth, Google Maps & OpenStreetMap",
        author: "Keyhole / Google & Steve Coast / OSM Community",
        year: "2004–2010",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "spatial-gis-critical",
        tagline: "Puts interactive slippy-tile globes on every screen while millions of volunteers build a free, editable map of the entire planet.",
        summary:
          "Web mercator slippy tiles, Street View, and smartphone GPS turned every commuter into a live navigator, while OpenStreetMap's wiki-like commons mobilized crisis mappers from Port-au-Prince to rural clinics ignored by commercial vendors.",
        repliesTo: [
          {
            id: "geo-tomlinson-gis",
            note: "Moves GIS out of specialist workstations into instant browser tiles and cloud spatial APIs.",
          },
          {
            id: "geo-gps",
            note: "Combines ubiquitous consumer GPS receivers with crowd-sourced street traces and live routing.",
          },
          {
            id: "geo-harley-critical-cartography",
            note: "OpenStreetMap institutionalizes participatory counter-mapping as a planetary civic commons.",
          },
        ],
      },
      {
        id: "geo-geoai-digital-earth",
        title: "Geospatial AI, Foundation World Models & Digital Twins",
        author: "Planetary Computer, Vision-GeoAI & Live Earth Observation",
        year: "2020–Present",
        era: "geo-satellites-critical",
        universalEra: "later",
        tradition: "spatial-gis-critical",
        tagline: "Pairs petabyte satellite constellations with vision-transformer GeoAI to detect every building, methane plume, and flood in near real time.",
        summary:
          "Self-supervised geospatial foundation models now fuse SAR radar, multispectral imagery, and street-level graphs into living Digital Twins of Earth—accelerating climate adaptation and disaster response while raising urgent questions of surveillance and spatial sovereignty.",
        repliesTo: [
          {
            id: "geo-earthrise-landsat",
            note: "Automates planetary remote-sensing interpretation across daily commercial and public satellite constellations.",
          },
          {
            id: "geo-google-osm",
            note: "Trains geospatial AI directly on massive OpenStreetMap vector graphs and web-scale street imagery.",
          },
          {
            id: "geo-climate-earth-system",
            note: "Links AI-driven earth observation to high-resolution climate Digital Twins and real-time environmental monitoring.",
          },
        ],
      },
    ],
  });
})();

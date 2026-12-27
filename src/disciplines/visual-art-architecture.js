(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "visual-art-architecture",
    name: "Visual Art & Architecture",
    shortName: "Art & Arch",
    color: "#ea580c",
    soft: "#ffedd5",
    subtitle:
      "How human making evolved from Paleolithic cave walls, classical proportion, Byzantine domes, Song ink landscapes, and Renaissance perspective through Baroque drama, modernist abstraction, and parametric architecture.",
    emptyIntro:
      "Pick any monument, canvas, manifesto, or building to trace how visual languages and tectonic systems reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:visual-art-architecture",
      progress: "ptree_progress_v1:visual-art-architecture",
    },
    traditions: [
      { id: "monument-canon", label: "Monumental, Classical & Sacred Architecture", color: "#ea580c", soft: "#ffedd5" },
      { id: "global-traditions", label: "East Asian, Islamic & Global Canons", color: "#0f766e", soft: "#ccfbf1" },
      { id: "perspective-realism", label: "Perspective, Oil Realism & Naturalism", color: "#b45309", soft: "#fef3c7" },
      { id: "baroque-romantic", label: "Baroque Theatre, Neoclassicism & Romanticism", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "avant-garde-modern", label: "Impressionism, Abstraction & Conceptual Art", color: "#6d28d9", soft: "#ede9fe" },
      { id: "modern-arch-digital", label: "Modern Architecture, Urbanism & Parametric Form", color: "#15803d", soft: "#dcfce7" },
    ],
    eras: [
      { id: "art-antiquity", label: "Cave Art, Monumental Canons & Classical Proportion", period: "c. 34,000 BC – 15 BC", universalEra: "antiquity-roots" },
      { id: "art-imperial-medieval", label: "Roman Concrete, Eurasian Canons & Gothic Light", period: "125 – 1360", universalEra: "classical-late" },
      { id: "art-renaissance", label: "Linear Perspective, High Renaissance & Northern Realism", period: "1415 – 1580", universalEra: "renaissance-reformation" },
      { id: "art-baroque-edo", label: "Baroque Drama, Wabi-Sabi & Neoclassical Rigor", period: "1595 – 1800", universalEra: "early-modern" },
      { id: "art-19c-revolutions", label: "Romanticism, Photography, Impressionism & Arts and Crafts", period: "1810 – 1906", universalEra: "radical-19c" },
      { id: "art-20c-avant-garde", label: "Cubism, Abstraction, Bauhaus & Modernist Tectonics", period: "1907 – 1955", universalEra: "twentieth-century" },
      { id: "art-postwar-parametric", label: "Pop, Conceptualism, Postmodern Urbanism & Parametric Form", period: "1950 – Present", universalEra: "later" },
    ],
    corePath: [
      "art-chauvet-lascaux",
      "art-egypt-canon",
      "art-parthenon",
      "art-vitruvius",
      "art-pantheon-concrete",
      "art-hagia-sophia",
      "art-guo-xi",
      "art-abbot-suger-gothic",
      "art-giotto",
      "art-brunelleschi",
      "art-van-eyck",
      "art-leonardo",
      "art-palladio",
      "art-caravaggio",
      "art-katsura-villa",
      "art-daguerre-photography",
      "art-monet",
      "art-picasso-cubism",
      "art-duchamp",
      "art-bauhaus-gropius",
      "art-le-corbusier",
      "art-warhol-pop",
      "art-venturi-postmodern",
      "art-digital-parametric",
    ],
    books: [
      // === ERA 1: CAVE ART, MONUMENTAL CANONS & CLASSICAL PROPORTION (7) ===
      {
        id: "art-chauvet-lascaux",
        title: "Chauvet & Lascaux Cave Paintings",
        author: "Upper Paleolithic Artists",
        year: "c. 34,000–15,000 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "perspective-realism",
        tagline: "Transforms undulating limestone walls into kinetic hunting murals using charcoal, ochre, and torchlight.",
        summary:
          "Working deep underground, Paleolithic painters exploited rock fissures for three-dimensional volume and overlapped limbs to convey galloping motion.",
        repliesTo: [],
      },
      {
        id: "art-mesopotamia-ziggurat",
        title: "Mesopotamian Ziggurats & Royal Reliefs",
        author: "Sumerian & Assyrian Builders",
        year: "c. 2100–640 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "monument-canon",
        tagline: "Stacks stepped mud-brick artificial mountains and narrative stone reliefs to project cosmic kingship.",
        summary:
          "From the Ziggurat of Ur to Nineveh's lion-hunt friezes, Mesopotamian monuments organized architecture as a tiered bridge between earth and heaven.",
        repliesTo: [
          {
            id: "art-egypt-canon",
            kind: "parallel",
            note: "Raises stepped towers of mud brick that carried a temple on top, unlike the earlier Egyptian pyramids, which were tombs.",
          },
        ],
      },
      {
        id: "art-egypt-canon",
        title: "Egyptian Pyramids & Grid Proportion Canon",
        author: "Old & New Kingdom Master Builders",
        year: "c. 2560–1300 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "monument-canon",
        tagline: "Codifies an 18-square anatomical grid and composite profile view built for eternity rather than fleeting optics.",
        summary:
          "Pairing Giza's geometric stone massing with strict proportional grids in tomb reliefs, Egyptian art subordinated individual likeness to changeless order.",
        repliesTo: [],
      },
      {
        id: "art-polykleitos",
        title: "The Kanon (Doryphoros)",
        author: "Polykleitos of Argos",
        year: "c. 450–440 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "perspective-realism",
        tagline: "Demonstrates symmetria and contrapposto—balancing weight-bearing tension against relaxed limbs through harmonic ratios.",
        summary:
          "In a lost treatise embodied by the Spear-Bearer, Polykleitos broke with static frontal kouroi to calculate human beauty as commensurable parts.",
        repliesTo: [
          {
            id: "art-egypt-canon",
            note: "Adopts Egyptian modular proportion while substituting dynamic contrapposto for rigid frontality.",
          },
        ],
      },
      {
        id: "art-parthenon",
        title: "The Parthenon",
        author: "Iktinos, Kallikrates & Phidias",
        year: "447–432 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "monument-canon",
        tagline: "Refines the Doric temple with subtle optical curves—entasis and tilted columns—so stone looks effortlessly straight.",
        summary:
          "Rising above the Athenian Acropolis, the Parthenon fused mathematical ratio with visual psychology, sculpting civic democracy into Pentelic marble.",
        repliesTo: [
          {
            id: "art-egypt-canon",
            note: "Shifts monumental stone colonnades from inward-facing temple halls to an open peripteral civic crown.",
          },
          {
            id: "art-polykleitos",
            note: "Applies Polykleitan symmetria and optical refinement to architectural orders and Phidian pediments.",
          },
        ],
      },
      {
        id: "art-hellenistic-laocoon",
        title: "Laocoön and His Sons & Hellenistic Pathos",
        author: "Hagesandros, Polydoros & Athenodoros",
        year: "c. 2nd–1st c. BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "baroque-romantic",
        tagline: "Shatters Classical restraint with writhing diagonals, furrowed brows, and theatrical anatomical agony.",
        summary:
          "Hellenistic sculpture opened three-dimensional space around twisting figures, creating an emotional language later rediscovered by Michelangelo and Bernini.",
        repliesTo: [
          {
            id: "art-polykleitos",
            note: "Breaks Polykleitos's poised equilibrium into violent torsion and expressive psychological drama.",
          },
        ],
      },
      {
        id: "art-vitruvius",
        title: "De Architectura (Ten Books on Architecture)",
        author: "Marcus Vitruvius Pollio",
        year: "c. 15 BC",
        era: "art-antiquity",
        universalEra: "antiquity-roots",
        tradition: "monument-canon",
        tagline: "Defines architecture's enduring triad—firmitas, utilitas, venustas (strength, utility, beauty)—and human-body symmetry.",
        summary:
          "The sole surviving architectural treatise from antiquity preserved Greek proportional theory, Roman engineering methods, and the Vitruvian Man ideal.",
        repliesTo: [
          {
            id: "art-parthenon",
            note: "Systematizes Greek temple orders and optical adjustments into a portable Roman design manual.",
          },
          {
            id: "art-polykleitos",
            note: "Grounds architectural proportion in the geometry of the well-proportioned human figure.",
          },
        ],
      },

      // === ERA 2: ROMAN CONCRETE, EURASIAN CANONS & GOTHIC LIGHT (7) ===
      {
        id: "art-pantheon-concrete",
        title: "The Pantheon & Roman Concrete Revolution",
        author: "Hadrian & Roman Imperial Architects",
        year: "c. 118–128 AD",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "monument-canon",
        tagline: "Pours graded opus caementicium into a 43-meter coffered hemisphere lit by a single unglazed oculus.",
        summary:
          "Breaking free from post-and-lintel limits, Roman pozzolana concrete turned architecture from sculpted exterior mass into vast, luminous interior volume.",
        repliesTo: [
          {
            id: "art-parthenon",
            note: "Retains the classical pedimented portico while replacing the trabeated cella with a vaulted concrete rotunda.",
          },
          {
            id: "art-vitruvius",
            note: "Scales Vitruvius's hydraulic concrete recipes to span an unprecedented cosmic dome.",
          },
        ],
      },
      {
        id: "art-hagia-sophia",
        title: "Hagia Sophia & Byzantine Gold Mosaics",
        author: "Anthemius of Tralles & Isidore of Miletus",
        year: "532–537 AD",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "monument-canon",
        tagline: "Suspends a domed canopy on spherical pendentives over a ring of windows so stone seems to float on golden light.",
        summary:
          "Fusing mathematician-designed pendentive geometry with angled glass tesserae, Byzantium dematerialized Roman mass into shimmering heavenly space.",
        repliesTo: [
          {
            id: "art-pantheon-concrete",
            note: "Rests a monumental dome on pendentives over a square basilican plan rather than a thick circular drum.",
          },
        ],
      },
      {
        id: "art-islamic-arabesque",
        title: "Islamic Geometric Arabesque & Great Mosque of Córdoba",
        author: "Umayyad & Abbasid Master Artisans",
        year: "691–965",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "global-traditions",
        tagline: "Replaces figural icons with infinite compass-and-straightedge tessellations, calligraphy, and polychrome double arches.",
        summary:
          "From Jerusalem's Dome of the Rock to Córdoba's hypostyle prayer hall, Islamic ornament turned mathematical symmetry and Qur'anic script into sacred space.",
        repliesTo: [
          {
            id: "art-hagia-sophia",
            note: "Adapts late-antique mosaic and domed traditions into aniconic geometric pattern and rhythmic arcades.",
          },
        ],
      },
      {
        id: "art-seokguram",
        title: "Seokguram Grotto & Bulguksa Temple",
        author: "Kim Dae-seong and Silla builders",
        year: "c. 751 – 774",
        era: "art-imperial-medieval",
        universalEra: "early-medieval",
        tradition: "global-traditions",
        tagline: "A granite dome, covered with earth, shelters a calm Buddha who looks toward the eastern sea.",
        summary: "The Silla minister's artificial cave was built from cut stones around a seated Buddha with carved guardians and disciples. Repairs with concrete in the 1910s, under Japanese rule, damaged its climate.",
        repliesTo: [],
        repliesToExternal: [
          "Indian and Chinese cave temples, known to Silla pilgrims"
        ]
      },
      {
        id: "art-kailasa-ellora",
        title: "The Kailāsa Temple at Ellora",
        author: "Builders of Krishna I (Rāṣṭrakūṭa dynasty)",
        year: "c. 756 – 773",
        era: "art-imperial-medieval",
        universalEra: "early-medieval",
        tradition: "global-traditions",
        tagline: "A whole temple cut downward out of one hill, with nothing added.",
        summary: "Workers removed an enormous mass of basalt to leave a freestanding Śiva temple with towers, halls and elephants. It stands among Buddhist, Hindu and Jain caves at the same site.",
        repliesTo: [],
        repliesToExternal: [
          "The Virūpākṣa temple at Pattadakal and other southern temples",
          "The older Buddhist rock-cut halls at Ajanta and Ellora"
        ]
      },
      {
        id: "art-borobudur",
        title: "Borobudur",
        author: "Builders of the Śailendra dynasty",
        year: "c. 780 – 833",
        era: "art-imperial-medieval",
        universalEra: "early-medieval",
        tradition: "global-traditions",
        tagline: "Pilgrims walk through more than two thousand carved panels and come out among open stupas and the sky.",
        summary: "The Javanese monument stacks square terraces with reliefs of Buddhist stories under round terraces with seventy-two perforated stupas. Its exact religious meaning is still debated. It was cleared of ash and forest after 1814.",
        repliesTo: [],
        repliesToExternal: [
          "Indian Gupta sculpture and stupa design",
          "The Gaṇḍavyūha and Lalitavistara sūtras, shown in the reliefs"
        ]
      },
      {
        id: "art-book-of-kells",
        title: "The Book of Kells",
        author: "Columban monks (Iona and Kells)",
        year: "c. 800",
        era: "art-imperial-medieval",
        universalEra: "early-medieval",
        tradition: "global-traditions",
        tagline: "The letters of the Gospel grow into knots, beasts and people until a single word fills a page.",
        summary: "The Latin Gospel book joins Irish and Pictish metalwork patterns with Mediterranean figures. It was probably begun on Iona and taken to Kells after Viking raids.",
        repliesTo: [
          {
            id: "art-islamic-arabesque",
            kind: "parallel",
            note: "Both cover sacred text and space with endless interlace in the same centuries; no contact is shown.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Lindisfarne Gospels and the Book of Durrow"
        ]
      },
      {
        id: "art-zhang-yanyuan",
        title: "Record of Famous Painters of All the Dynasties (歷代名畫記)",
        author: "Zhang Yanyuan",
        year: "847",
        era: "art-imperial-medieval",
        universalEra: "early-medieval",
        tradition: "global-traditions",
        tagline: "The first general history of Chinese painting, by a collector whose family had lost its pictures.",
        summary: "Zhang combines theory, notes on temples, mounting and prices, and lives of more than 370 painters. He preserves Xie He's six principles and holds that painting and writing have one origin.",
        repliesTo: [],
        repliesToExternal: [
          "Xie He's Six Principles of Painting (c. 530)",
          "Pei Xiaoyuan's catalogue of Tang collections"
        ]
      },
      {
        id: "art-guo-xi",
        title: "Early Spring & Lofty Message of Forests and Streams",
        author: "Guo Xi",
        year: "1072",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "global-traditions",
        tagline: "Combines three shifting ink perspectives—high, deep, and level distance—so viewers wander inside a living mountain.",
        summary:
          "Crowning Northern Song landscape painting, Guo Xi's monumental hanging scroll and treatise favored atmospheric ink mist and moral solitude over fixed-point optics.",
        repliesTo: [
          {
            id: "art-chauvet-lascaux",
            note: "Returns to kinetic, multi-viewpoint spatial immersion rather than rigid geometric framing.",
          },
        ],
      },
      {
        id: "art-islamic-muqarnas",
        title: "Muqarnas Vaulting & The Alhambra",
        author: "Seljuk, Abbasid & Nasrid Architects",
        year: "11th–14th c.",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "global-traditions",
        tagline: "Subdivides domes into honeycomb prismatic niches that fracture sunlight into weightless celestial stalactites.",
        summary:
          "Evolving from structural squinches in Iraq and Iran to Granada's Court of the Lions, muqarnas dissolved masonry weight into cascading geometry.",
        repliesTo: [
          {
            id: "art-islamic-arabesque",
            note: "Extrudes two-dimensional geometric star patterns into three-dimensional structural and optical vaulting.",
          },
        ],
      },
      {
        id: "art-abbot-suger-gothic",
        title: "Saint-Denis Choir & High Gothic Cathedrals",
        author: "Abbot Suger & Gothic Master Masons",
        year: "1144–1220",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "monument-canon",
        tagline: "Pairs pointed arches, rib vaults, and flying buttresses to turn solid cathedral walls into curtains of stained glass.",
        summary:
          "Guided by Suger's theology of lux nova, French builders channeled roof thrusts outward so Chartres and Saint-Denis could soar in skeletal stone.",
        repliesTo: [
          {
            id: "art-hagia-sophia",
            note: "Shifts the sacred theology of light from reflective gold mosaics to translucent stained-glass walls.",
          },
          {
            id: "art-islamic-muqarnas",
            note: "Parallel Mediterranean exchanges in pointed arches and ribbed vaulting help unlock Gothic skeletal framing.",
          },
        ],
      },
      {
        id: "art-giotto",
        title: "Arena (Scrovegni) Chapel Frescoes",
        author: "Giotto di Bondone",
        year: "c. 1305",
        era: "art-imperial-medieval",
        universalEra: "classical-late",
        tradition: "perspective-realism",
        tagline: "Plants heavy, draped human bodies inside stage-like architectural boxes charged with grief and empathy.",
        summary:
          "Breaking with flat Byzantine gold grounds, Giotto modeled sculptural volume with light and shadow, launching Renaissance pictorial space.",
        repliesTo: [
          {
            id: "art-hagia-sophia",
            note: "Descends from hieratic Byzantine gold backgrounds into earthy blue skies and tactile human weight.",
          },
          {
            id: "art-abbot-suger-gothic",
            note: "Translates Gothic sculptural naturalism onto narrative fresco walls inside Padua's barrel-vaulted chapel.",
          },
        ],
      },

      // === ERA 3: LINEAR PERSPECTIVE, HIGH RENAISSANCE & NORTHERN REALISM (10) ===
      {
        id: "art-brunelleschi",
        title: "Florence Cathedral Dome & Linear Perspective Panels",
        author: "Filippo Brunelleschi",
        year: "1415–1436",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "monument-canon",
        tagline: "Engineers a self-supporting double-shell herringbone dome and invents one-point vanishing perspective with a mirror.",
        summary:
          "Studying Roman ruins while rejecting Gothic flying buttresses, Brunelleschi united structural geometry and optical measurement into a single science.",
        repliesTo: [
          {
            id: "art-pantheon-concrete",
            note: "Studies Roman vaulting rings to span Florence's octagonal crossing without wooden centering.",
          },
          {
            id: "art-abbot-suger-gothic",
            note: "Retains a pointed Gothic profile for structural thrust while stripping away external buttresses.",
          },
        ],
      },
      {
        id: "art-masaccio",
        title: "The Holy Trinity & Brancacci Chapel",
        author: "Tommaso Masaccio",
        year: "c. 1425–1428",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Paints the first monumental fresco constructed with strict mathematical perspective—opening an illusionistic barrel vault in flat plaster.",
        summary:
          "Applying Brunelleschi's geometric grid to Giotto's sculptural figures, Masaccio anchored sacred drama to the viewer's exact eye level.",
        repliesTo: [
          {
            id: "art-giotto",
            note: "Deepens Giotto's weighty figures with consistent directional light and psychological gravity.",
          },
          {
            id: "art-brunelleschi",
            note: "Translates Brunelleschi's optical perspective demonstration into full-scale painted architecture.",
          },
        ],
      },
      {
        id: "art-van-eyck",
        title: "The Arnolfini Portrait & Ghent Altarpiece",
        author: "Jan van Eyck",
        year: "1432–1434",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Layers translucent oil glazes to capture gleaming brass, fur, and convex-mirror reflections with microscopic fidelity.",
        summary:
          "Independent of Italian geometry, Northern oil realism achieved depth through luminous surface texture, empirical light, and disguised domestic symbolism.",
        repliesTo: [
          {
            id: "art-abbot-suger-gothic",
            note: "Transfers the jewel-like luminosity of Northern stained glass onto portable oil-glazed oak panels.",
          },
        ],
      },
      {
        id: "art-alberti",
        title: "De Pictura & De Re Aedificatoria",
        author: "Leon Battista Alberti",
        year: "1435–1452",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "monument-canon",
        tagline: "Frames painting as an 'open window' onto a geometric pyramid of rays and elevates the architect from craftsman to humanist.",
        summary:
          "Alberti codified Brunelleschi's perspective into an accessible grid and rewrote Vitruvius for Renaissance palaces and classical facades.",
        repliesTo: [
          {
            id: "art-vitruvius",
            note: "Updates Vitruvius's ten books with a systematic humanist theory of proportional harmony (concinnitas).",
          },
          {
            id: "art-brunelleschi",
            note: "Codifies Brunelleschi's empirical perspective method into step-by-step mathematical construction.",
          },
        ],
      },
      {
        id: "art-leonardo",
        title: "The Last Supper, Mona Lisa & Sfumato",
        author: "Leonardo da Vinci",
        year: "1495–1519",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Dissolves sharp contours into smoky sfumato and aerial haze while fusing dissection anatomy with psychological tension.",
        summary:
          "Treating painting as natural philosophy, Leonardo paired razor-sharp perspective in Milan with atmospheric softness and enigmatic human expression.",
        repliesTo: [
          {
            id: "art-masaccio",
            note: "Builds on Masaccio's linear perspective and modeling while softening outlines into atmospheric sfumato.",
          },
          {
            id: "art-van-eyck",
            note: "Adapts oil layering and optical observation of light on hair, water, and skin.",
          },
          {
            id: "art-alberti",
            note: "Tests and complicates Alberti's crisp optical pyramid with empirical observations of aerial haze.",
          },
        ],
      },
      {
        id: "art-michelangelo",
        title: "David, Sistine Chapel & Laurentian Library",
        author: "Michelangelo Buonarroti",
        year: "1501–1564",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "monument-canon",
        tagline: "Turns colossal musculature and rule-breaking Mannerist stairs into vehicles of inner spiritual struggle (terribilità).",
        summary:
          "Across marble, fresco, and architecture, Michelangelo stretched classical harmony to heroic tension, bending columns and bodies around expressive force.",
        repliesTo: [
          {
            id: "art-hellenistic-laocoon",
            note: "Channels the newly unearthed Laocoön's torsion and heroic pathos into Christian and civic form.",
          },
          {
            id: "art-masaccio",
            note: "Adopts Masaccio's sculptural monumentality while amplifying anatomical power and emotional urgency.",
          },
          {
            id: "art-leonardo",
            note: "Rejects Leonardo's smoky ambiguity in favor of sculptural clarity, muscular contour, and dramatic torsion.",
          },
        ],
      },
      {
        id: "art-durer",
        title: "Melencolia I & Four Books on Human Proportion",
        author: "Albrecht Dürer",
        year: "1514–1528",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Bridges Northern engraving precision with Italian geometry, turning the mass-printed woodcut and copperplate into high art.",
        summary:
          "Traveling from Nuremberg to Venice, Dürer synthesized Northern botanical minutiae with perspective theory and elevated the artist as self-aware intellectual.",
        repliesTo: [
          {
            id: "art-van-eyck",
            note: "Carries Northern empirical detail into black-and-white burin lines and woodcut textures.",
          },
          {
            id: "art-alberti",
            note: "Imports Italian perspective and proportional treatises into German-speaking workshops.",
          },
        ],
      },
      {
        id: "art-raphael",
        title: "The School of Athens",
        author: "Raphael Sanzio",
        year: "1509–1511",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Orchestrates Plato, Aristotle, and Renaissance masters beneath grand Roman coffered vaults in serene pyramidal balance.",
        summary:
          "Synthesizing Leonardo's grace and Michelangelo's grandeur, Raphael defined the High Renaissance ideal of effortless composure (sprezzatura).",
        repliesTo: [
          {
            id: "art-leonardo",
            note: "Adopts Leonardo's pyramidal figural groupings and expressive hand gestures.",
          },
          {
            id: "art-michelangelo",
            note: "Incorporates Michelangelo's monumental scale and brooding Heraclitus pose into an airy classical harmony.",
          },
        ],
      },
      {
        id: "art-bruegel",
        title: "Hunters in the Snow & Peasant Realism",
        author: "Pieter Bruegel the Elder",
        year: "1565",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "perspective-realism",
        tagline: "Pivots from aristocratic allegory to wintry panoramic landscapes alive with laboring villagers and crisp seasonal atmosphere.",
        summary:
          "Combining sweeping diagonal depth with keen social observation, Bruegel turned everyday rural life and weather into monumental painting.",
        repliesTo: [
          {
            id: "art-van-eyck",
            note: "Expands Flemish luminous observation from intimate interiors to vast seasonal world-landscapes.",
          },
          {
            id: "art-durer",
            note: "Shares Dürer's Northern printmaking heritage and unidealized attention to ordinary human posture.",
          },
        ],
      },
      {
        id: "art-palladio",
        title: "I Quattro Libri dell'Architettura & Villa Rotonda",
        author: "Andrea Palladio",
        year: "1566–1570",
        era: "art-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "monument-canon",
        tagline: "Unites four temple-portico facades around a domed villa and publishes measured engravings that standardize Western classicism.",
        summary:
          "Grounding his villa plans in musical ratios and Roman bath vaults, Palladio created an architectural grammar exported from Venice to Jefferson's Monticello.",
        repliesTo: [
          {
            id: "art-vitruvius",
            note: "Illustrates and adapts Vitruvius's temple and domestic proportions for modern agrarian villas.",
          },
          {
            id: "art-alberti",
            note: "Brings Alberti's harmonic proportions into an illustrated printed manual of unprecedented global reach.",
          },
        ],
      },

      // === ERA 4: BAROQUE DRAMA, WABI-SABI & NEOCLASSICAL RIGOR (7) ===
      {
        id: "art-caravaggio",
        title: "The Calling of Saint Matthew & Tenebrism",
        author: "Michelangelo Merisi da Caravaggio",
        year: "1599–1600",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "baroque-romantic",
        tagline: "Slices pitch-black tavern shadows with a razor beam of divine light, casting street models as sacred protagonists.",
        summary:
          "Rejecting idealized Mannerism, Caravaggio painted directly from dirty-footed live models with cinematic chiaroscuro that electrified all of Baroque Europe.",
        repliesTo: [
          {
            id: "art-leonardo",
            note: "Radically sharpens Leonardo's soft sfumato into high-contrast tenebrist spotlighting.",
          },
          {
            id: "art-michelangelo",
            note: "Quotes Michelangelo's Creation of Adam gesture inside a gritty Roman tax-collector's room.",
          },
        ],
      },
      {
        id: "art-katsura-villa",
        title: "Katsura Imperial Villa",
        author: "Prince Toshihito & Kobori Enshū (attr.)",
        year: "c. 1620–1663",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "global-traditions",
        tagline: "Arranges asymmetrical timber pavilions, shoji screens, and moss gardens to frame moonlight through wabi-sabi restraint.",
        summary:
          "Using modular tatami proportions, unpainted cedar, and sliding thresholds between garden and interior, Katsura anticipated modernist space three centuries early.",
        repliesTo: [
          {
            id: "art-guo-xi",
            note: "Translates East Asian ink-landscape asymmetry and seasonal wandering into lived timber architecture.",
          },
        ],
      },
      {
        id: "art-bernini",
        title: "Ecstasy of Saint Teresa & St. Peter's Piazza",
        author: "Gian Lorenzo Bernini",
        year: "1647–1667",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "baroque-romantic",
        tagline: "Fuses marble, gilt bronze, concealed skylights, and curving colonnades into a multimedia theater of spiritual ecstasy.",
        summary:
          "Mastering the bel composto—union of sculpture, architecture, and painting—Bernini made stone flutter like silk and civic plazas embrace crowds.",
        repliesTo: [
          {
            id: "art-hellenistic-laocoon",
            note: "Outdoes Hellenistic marble virtuosity by dissolving stone into airborne clouds and billowing drapery.",
          },
          {
            id: "art-michelangelo",
            note: "Expands Michelangelo's St. Peter's basilica with sweeping elliptical colonnades and theatrical interiors.",
          },
          {
            id: "art-caravaggio",
            note: "Physicalizes Caravaggio's diagonal spotlight using hidden architectural windows and gilded rays.",
          },
        ],
      },
      {
        id: "art-velazquez",
        title: "Las Meninas",
        author: "Diego Velázquez",
        year: "1656",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "baroque-romantic",
        tagline: "Turns the royal studio mirror onto the viewer, painting loose flickering brushstrokes that coalesce only at a distance.",
        summary:
          "Assembling painter, infanta, court attendants, and reflected monarchs in a single self-reflexive room, Velázquez elevated painterly illusion into visual philosophy.",
        repliesTo: [
          {
            id: "art-van-eyck",
            note: "Inverts the Arnolfini background mirror to place the sovereign viewer inside the painted threshold.",
          },
          {
            id: "art-caravaggio",
            note: "Absorbs Caravaggio's tactile naturalism while loosening brushwork into airy atmospheric light.",
          },
        ],
      },
      {
        id: "art-rembrandt",
        title: "The Night Watch & Late Self-Portraits",
        author: "Rembrandt van Rijn",
        year: "1642–1669",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "baroque-romantic",
        tagline: "Transforms static Dutch group portraits into bustling motion and sculpts aging self-knowledge in thick impasto.",
        summary:
          "With golden light emerging from velvety gloom, Rembrandt turned oil paint itself into tactile skin, sorrow, and unsparing psychological candor.",
        repliesTo: [
          {
            id: "art-caravaggio",
            note: "Softens Caravaggio's theatrical spotlight into warm, resonant golden chiaroscuro and thick impasto.",
          },
          {
            id: "art-durer",
            note: "Deepens Dürer's self-portraiture and printmaking into lifelong etched and painted self-reckoning.",
          },
        ],
      },
      {
        id: "art-vermeer",
        title: "The Milkmaid & View of Delft",
        author: "Johannes Vermeer",
        year: "c. 1658–1666",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "perspective-realism",
        tagline: "Crystallizes quiet Dutch interiors in ultramarine, lead-tin yellow, and pearl-like specular dots of daylight.",
        summary:
          "Likely aided by camera-obscura optics, Vermeer suspended domestic gestures in crystalline geometry where every drop of light feels still and sacred.",
        repliesTo: [
          {
            id: "art-van-eyck",
            note: "Refines Flemish interior naturalism into pure optical study of daylight across plaster, bread, and glass.",
          },
          {
            id: "art-rembrandt",
            note: "Trades Rembrandt's dramatic gloom and heavy impasto for cool morning light and hushed stillness.",
          },
        ],
      },
      {
        id: "art-jeong-seon",
        title: "Complete View of Mount Geumgang & After Rain at Mount Inwang",
        author: "Jeong Seon",
        year: "1734 – 1751",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "global-traditions",
        tagline: "A Korean painter stops painting imagined Chinese mountains and looks at his own.",
        summary: "Jeong's 'true-view' landscapes show real places from an ideal height, with needle-like peaks against soft wooded hills. They became a model for later Korean painting.",
        repliesTo: [
          {
            id: "art-zhang-yanyuan",
            kind: "inheritance",
            note: "Jeong Seon worked in the literati tradition of judging and collecting painting that Zhang had recorded."
          },
          {
            id: "art-guo-xi",
            kind: "development",
            note: "Transforms the Chinese landscape tradition represented by Guo Xi by applying its brush methods to scenery he had visited.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The Southern School of Dong Qichang",
          "Printed Chinese painting manuals"
        ]
      },
      {
        id: "art-david",
        title: "Oath of the Horatii & Neoclassicism",
        author: "Jacques-Louis David",
        year: "1784",
        era: "art-baroque-edo",
        universalEra: "early-modern",
        tradition: "baroque-romantic",
        tagline: "Sweeps away aristocratic Rococo froth with severe Roman Doric arches, crisp contours, and stoic civic sacrifice.",
        summary:
          "On the eve of the French Revolution, David fused archaeological classicism with moral urgency, turning ancient Roman virtue into radical political theatre.",
        repliesTo: [
          {
            id: "art-raphael",
            note: "Revives Raphael's lucid drawing and architectural friezes against Baroque excess.",
          },
          {
            id: "art-caravaggio",
            note: "Retains Caravaggio's sharp raking light and taut stage-front composition for revolutionary austerity.",
          },
        ],
      },

      // === ERA 5: ROMANTICISM, PHOTOGRAPHY, IMPRESSIONISM & ARTS AND CRAFTS (12) ===
      {
        id: "art-goya",
        title: "The Third of May 1808 & The Disasters of War",
        author: "Francisco Goya",
        year: "1810–1814",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "baroque-romantic",
        tagline: "Strips war of classical glory—turning a lantern-lit firing squad into modern art's rawest indictment of state terror.",
        summary:
          "Breaking from Neoclassical heroism, Goya forged an expressionist nightmare of faceless rifles, tortured bodies, and sleepless reason.",
        repliesTo: [
          {
            id: "art-velazquez",
            note: "Inverts Velázquez's courtly poise with slashes of raw brushwork and unforgiving social witness.",
          },
          {
            id: "art-david",
            note: "Shatters David's noble martyrdom with modern industrial brutality and anonymous victims.",
          },
        ],
      },
      {
        id: "art-friedrich",
        title: "Wanderer above the Sea of Fog",
        author: "Caspar David Friedrich",
        year: "1818",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "baroque-romantic",
        tagline: "Turns a lone figure away from the viewer toward misty peaks—making inner spiritual awe the true subject of landscape.",
        summary:
          "German Romanticism elevated wilderness from decorative backdrop to the sublime encounter between solitary consciousness and infinite nature.",
        repliesTo: [
          {
            id: "art-guo-xi",
            note: "Echoes East Asian mist-veiled mountain awe while centering a solitary Rückenfigur spectator.",
          },
          {
            id: "art-david",
            note: "Replaces David's public civic heroism with inward, solitary contemplation of nature's sublime.",
          },
        ],
      },
      {
        id: "art-ukiyoe",
        title: "Thirty-Six Views of Mount Fuji & Fifty-Three Stations of the Tōkaidō",
        author: "Katsushika Hokusai & Utagawa Hiroshige",
        year: "1831–1858",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "global-traditions",
        tagline: "Pairs Prussian-blue woodblock flatness, bold cropped diagonals, and dynamic weather to democratize urban visual culture.",
        summary:
          "Mass-printed for Edo townspeople, Hokusai's Great Wave and Hiroshige's rain-swept bridges upended Western perspective when exported as Japonisme.",
        repliesTo: [
          {
            id: "art-guo-xi",
            note: "Translates classical brush landscape motifs into crisp polychrome woodblock graphics of everyday travel.",
          },
          {
            id: "art-katsura-villa",
            note: "Extends Edo spatial asymmetry and cropped framing into popular printed image-making.",
          },
        ],
      },
      {
        id: "art-daguerre-photography",
        title: "The Daguerreotype & Photography's Optical Shock",
        author: "Louis Daguerre & William Henry Fox Talbot",
        year: "1839",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "perspective-realism",
        tagline: "Fixes camera-obscura light onto silvered copper and paper negatives, liberating painting from the burden of exact likeness.",
        summary:
          "Once chemical emulsion captured street scenes and faces automatically, painters were forced to ask what paint could do that a lens could not.",
        repliesTo: [
          {
            id: "art-alberti",
            note: "Automates Alberti's optical window via silver-halide chemistry and mechanical lenses.",
          },
          {
            id: "art-vermeer",
            note: "Turns the optical clarity Vermeer explored with lenses into a self-sufficient mechanical medium.",
          },
        ],
      },
      {
        id: "art-turner",
        title: "Rain, Steam and Speed — The Great Western Railway",
        author: "J.M.W. Turner",
        year: "1844",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "baroque-romantic",
        tagline: "Dissolves locomotive iron, river mist, and sunlight into swirling vortexes of pure pigment and atmospheric velocity.",
        summary:
          "Bridging the Romantic sublime and industrial modernity, Turner pushed landscape toward near-abstract fields of luminous color.",
        repliesTo: [
          {
            id: "art-friedrich",
            note: "Shifts the Romantic sublime from static alpine stillness to kinetic industrial storm and light.",
          },
          {
            id: "art-daguerre-photography",
            note: "Paints atmospheric motion and radiant blur that early slow-shutter cameras could not register.",
          },
        ],
      },
      {
        id: "art-courbet",
        title: "A Burial at Ornans & The Realist Manifesto",
        author: "Gustave Courbet",
        year: "1849–1855",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "perspective-realism",
        tagline: "Grants history-painting scale to a muddy provincial funeral, declaring he cannot paint an angel he has never seen.",
        summary:
          "Setting up his own 'Pavilion of Realism' outside the 1855 Paris Salon, Courbet forged modern art's first independent exhibition revolt.",
        repliesTo: [
          {
            id: "art-bruegel",
            note: "Elevates rural vernacular life to monumental history-painting scale without moralizing comedy.",
          },
          {
            id: "art-rembrandt",
            note: "Applies thick palette-knife materiality and unvarnished candor to ordinary provincial citizens.",
          },
          {
            id: "art-daguerre-photography",
            note: "Matches photography's unidealized factuality with raw materiality and monumental canvas presence.",
          },
        ],
      },
      {
        id: "art-william-morris",
        title: "The Red House & Arts and Crafts Movement",
        author: "William Morris & Philip Webb",
        year: "1859–1890",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "modern-arch-digital",
        tagline: "Counters Victorian factory shoddy with honest joinery, vernacular red brick, and wallpaper patterns rooted in medieval craft.",
        summary:
          "Indebted to John Ruskin, Morris argued that beauty required joyful unalienated labor, sparking design reform from Kelmscott Press to the Bauhaus.",
        repliesTo: [
          {
            id: "art-abbot-suger-gothic",
            note: "Idealizes medieval guild craftsmanship as an ethical antidote to industrial alienation.",
          },
          {
            id: "art-courbet",
            note: "Shares Realism's socialist sympathy for laboring craft against bourgeois academic ornament.",
          },
        ],
      },
      {
        id: "art-monet",
        title: "Impression, Sunrise & Rouen Cathedral Series",
        author: "Claude Monet",
        year: "1872–1894",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "avant-garde-modern",
        tagline: "Carries tube paints outdoors to capture fleeting colored light in broken dabs rather than solid outlines.",
        summary:
          "Following Manet's flat modernity, Monet turned haystacks and cathedral facades into serial experiments in pure optical sensation across shifting hours.",
        repliesTo: [
          {
            id: "art-ukiyoe",
            note: "Adopts ukiyo-e's high horizons, flat color zones, and asymmetric cropping across water-lily bridges.",
          },
          {
            id: "art-turner",
            note: "Advances Turner's dissolution of solid form into shimmering chromatic atmosphere.",
          },
          {
            id: "art-daguerre-photography",
            note: "Rivals photography's instantaneity by painting transient, unrepeatable moments of daylight.",
          },
        ],
      },
      {
        id: "art-gaudi",
        title: "Sagrada Família & Catalan Art Nouveau",
        author: "Antoni Gaudí",
        year: "1883–1926",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "modern-arch-digital",
        tagline: "Inverts weighted hanging-chain models to grow branching hyperboloid columns and mosaic-skinned organic vaults.",
        summary:
          "Working at the summit of Art Nouveau's whiplash curve, Gaudí derived biomorphic spires from ruled-surface geometry and catenary physics.",
        repliesTo: [
          {
            id: "art-abbot-suger-gothic",
            note: "Eliminates Gothic flying buttresses by tilting branching columns along true catenary load lines.",
          },
          {
            id: "art-william-morris",
            note: "Integrates total handcraft—ceramic trencadís, wrought iron, and stained glass—into organic form.",
          },
        ],
      },
      {
        id: "art-van-gogh",
        title: "The Starry Night & Expressive Impasto",
        author: "Vincent van Gogh",
        year: "1888–1890",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "avant-garde-modern",
        tagline: "Loads cobalt and chrome-yellow ridges with rhythmic directional strokes to project inner emotional turbulence onto sky and cypress.",
        summary:
          "Transforming Impressionist broken color into urgent psychological line, Van Gogh made color arbitrary and expressive rather than merely descriptive.",
        repliesTo: [
          {
            id: "art-ukiyoe",
            note: "Translates Japanese woodblock bold outlines and saturated flat planes into swirling oil ridges.",
          },
          {
            id: "art-monet",
            note: "Bends Impressionism's optical flecks into subjective, turbulent emotional currents.",
          },
        ],
      },
      {
        id: "art-gauguin",
        title: "Vision After the Sermon & Synthetism",
        author: "Paul Gauguin",
        year: "1888–1897",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "avant-garde-modern",
        tagline: "Flattens perspective into cloisonné fields of vermilion and ochre to paint myth, memory, and symbol rather than optical nature.",
        summary:
          "Rejecting Western illusionism—while entangled in colonial exoticism in Tahiti—Gauguin freed modern color and contour from observational mimicry.",
        repliesTo: [
          {
            id: "art-ukiyoe",
            note: "Borrows flat unmodulated color fields and dark outlines directly from Edo woodcuts.",
          },
          {
            id: "art-monet",
            note: "Breaks with Impressionist retinal realism in favor of synthesized, symbolic flat planes.",
          },
        ],
      },
      {
        id: "art-cezanne",
        title: "Mont Sainte-Victoire & Faceted Plasticity",
        author: "Paul Cézanne",
        year: "1895–1906",
        era: "art-19c-revolutions",
        universalEra: "radical-19c",
        tradition: "avant-garde-modern",
        tagline: "Rebuilds Impressionist light into structural planes of color—treating nature through 'the cylinder, the sphere, the cone.'",
        summary:
          "Tilting tabletops and fracturing sky into interlocking brushstrokes, Cézanne exposed the flat canvas architecture behind illusion and paved the road to Cubism.",
        repliesTo: [
          {
            id: "art-monet",
            note: "Seeks to 'make of Impressionism something solid and durable like the art of the museums.'",
          },
        ],
      },

      // === ERA 6: CUBISM, ABSTRACTION, BAUHAUS & MODERNIST TECTONICS (13) ===
      {
        id: "art-picasso-cubism",
        title: "Les Demoiselles d'Avignon & Analytic Cubism",
        author: "Pablo Picasso & Georges Braque",
        year: "1907–1912",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Shatters five centuries of single-point Renaissance perspective by showing front, profile, and underside simultaneously in fractured planes.",
        summary:
          "Catalyzed by Cézanne and African/Iberian masks, Cubism introduced collage and flattened depth, redefining painting as an autonomous construction.",
        repliesTo: [
          {
            id: "art-alberti",
            note: "Dismantles Alberti's single-station 'open window' in favor of multi-viewpoint temporal space.",
          },
          {
            id: "art-cezanne",
            note: "Pushes Cézanne's faceted color planes and tilted perspectives into complete geometric fragmentation.",
          },
        ],
      },
      {
        id: "art-wright",
        title: "Robie House, Fallingwater & Organic Architecture",
        author: "Frank Lloyd Wright",
        year: "1908–1939",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "modern-arch-digital",
        tagline: "Destroys the Victorian box with hovering prairie cantilevers, continuous corner windows, and buildings anchored to bedrock waterfalls.",
        summary:
          "Inspired by Japanese spatial flow and reinforced concrete, Wright dissolved rooms into flowing horizontal planes integrated with site and landscape.",
        repliesTo: [
          {
            id: "art-katsura-villa",
            note: "Adapts Japanese horizontal eaves, open plans, and indoor-outdoor continuity into American prairie homes.",
          },
          {
            id: "art-william-morris",
            note: "Translates Arts and Crafts honesty of materials into machine-age millwork and cantilevered concrete.",
          },
        ],
      },
      {
        id: "art-futurism",
        title: "Manifesto of Futurism & Città Nuova",
        author: "Filippo Tommaso Marinetti, Umberto Boccioni & Antonio Sant'Elia",
        year: "1909–1914",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Celebrates speed, roaring engines, and kinetic dynamism—blurring sculpture and multi-level machine cities into continuous motion.",
        summary:
          "Deploying provocative manifestos and fragmented force-lines, Futurism turned technological velocity into an avant-garde aesthetic program.",
        repliesTo: [
          {
            id: "art-picasso-cubism",
            note: "Accelerates Cubism's static fractured facets into kinetic trails of mechanical speed.",
          },
        ],
      },
      {
        id: "art-kandinsky",
        title: "Concerning the Spiritual in Art & Composition VII",
        author: "Wassily Kandinsky",
        year: "1911–1913",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Emancipates color and line from recognizable objects altogether, likening painting to symphonic sound vibrating on the soul.",
        summary:
          "Fusing Fauvist color energy with Theosophical mysticism, Kandinsky pioneered lyric non-objective abstraction and later taught color theory at the Bauhaus.",
        repliesTo: [
          {
            id: "art-van-gogh",
            note: "Frees Van Gogh's autonomous emotional color from landscape objects altogether.",
          },
          {
            id: "art-monet",
            note: "Recalls Monet's Haystacks as the revelation that pure color could overpower recognizable subject matter.",
          },
        ],
      },
      {
        id: "art-malevich",
        title: "Black Square & Suprematism",
        author: "Kazimir Malevich",
        year: "1915",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Hangs a stark black square in the sacred Russian icon corner—reducing painting to zero-degree geometry and pure feeling.",
        summary:
          "Leaping past Cubo-Futurism, Malevich sought absolute non-objectivity where floating geometric planes shed gravity and earthly reference.",
        repliesTo: [
          {
            id: "art-picasso-cubism",
            note: "Strips away Cubism's lingering guitars and café tables to leave pure geometric planes.",
          },
          {
            id: "art-kandinsky",
            note: "Replaces Kandinsky's turbulent organic improvisation with austere, weightless geometric absolutes.",
          },
        ],
      },
      {
        id: "art-duchamp",
        title: "Fountain & The Readymade",
        author: "Marcel Duchamp",
        year: "1917",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Submits an inverted porcelain urinal signed 'R. Mutt'—proving art resides in conceptual nomination rather than manual craft.",
        summary:
          "By shifting focus from 'retinal' brushwork to context and idea, Duchamp laid the philosophical groundwork for Pop, Minimalism, and Conceptual Art.",
        repliesTo: [
          {
            id: "art-courbet",
            note: "Escalates Courbet's anti-Salon independence into an institutional test of what counts as art.",
          },
          {
            id: "art-picasso-cubism",
            note: "Takes Cubist found-object collage to its logical extreme by leaving the factory object untouched.",
          },
        ],
      },
      {
        id: "art-mondrian",
        title: "Neoplasticism & De Stijl Compositions",
        author: "Piet Mondrian",
        year: "1917–1930",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Distills visual reality to vertical-horizontal black grids and primary red, yellow, and blue planes in dynamic equilibrium.",
        summary:
          "Co-founding De Stijl, Mondrian sought a universal visual harmony that directly reshaped modernist typography, furniture, and open-plan architecture.",
        repliesTo: [
          {
            id: "art-picasso-cubism",
            note: "Flattens Cubism's diagonal shading grid into strict perpendicular axes on the picture plane.",
          },
          {
            id: "art-malevich",
            note: "Anchors geometric abstraction in balanced asymmetric grids rather than floating cosmic shapes.",
          },
        ],
      },
      {
        id: "art-bauhaus-gropius",
        title: "The Bauhaus Dessau & Unity of Art and Technology",
        author: "Walter Gropius",
        year: "1919–1933",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "modern-arch-digital",
        tagline: "Merges fine art and industrial mass production under glass curtain walls, steel frames, and foundational Vorkurs pedagogy.",
        summary:
          "Gathering Kandinsky, Klee, Albers, and Breuer, Gropius rebuilt design education around functional clarity, tubular steel, and reproducible prototypes.",
        repliesTo: [
          {
            id: "art-william-morris",
            note: "Updates Morris's workshop guild ideal by embracing industrial machines rather than handcraft nostalgia.",
          },
          {
            id: "art-mondrian",
            note: "Absorbs De Stijl's primary grids and asymmetric glass-and-stucco volumes into school pedagogy.",
          },
          {
            id: "art-wright",
            note: "Adapts Wright's open horizontal spatial flow into crisp industrial steel-and-glass volumes.",
          },
        ],
      },
      {
        id: "art-le-corbusier",
        title: "Towards a New Architecture & Villa Savoye",
        author: "Le Corbusier (Charles-Édouard Jeanneret)",
        year: "1923–1931",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "modern-arch-digital",
        tagline: "Declares the house 'a machine for living in' via Five Points: pilotis, flat roof gardens, free plan, ribbon windows, free facade.",
        summary:
          "Separating reinforced concrete columns from non-load-bearing walls, Le Corbusier fused classical Mediterranean proportion with ocean-liner engineering.",
        repliesTo: [
          {
            id: "art-parthenon",
            note: "Cites the Parthenon alongside automobiles as proof that pure industrial standards breed classical beauty.",
          },
          {
            id: "art-palladio",
            note: "Reinterprets Palladian proportional grids through reinforced concrete domino slabs and rooftop promenades.",
          },
          {
            id: "art-wright",
            note: "Counterposes Wright's earth-hugging hearth with elevated white pilotis floating above the lawn.",
          },
        ],
      },
      {
        id: "art-surrealism-magritte",
        title: "The Treachery of Images & Surrealist Subversion",
        author: "René Magritte & André Breton",
        year: "1924–1929",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Paints a meticulous pipe captioned 'Ceci n'est pas une pipe'—using deadpan realism to rupture language, dream, and logic.",
        summary:
          "Emerging from Dada's anti-war revolt, Surrealism juxtaposed incongruous everyday objects in dreamlike space to unmask unconscious desire and signifier gaps.",
        repliesTo: [
          {
            id: "art-duchamp",
            note: "Redirects Dada's conceptual provocation into dream logic and linguistic paradox.",
          },
          {
            id: "art-courbet",
            note: "Hijacks academic realist rendering to make impossible juxtapositions look startlingly plausible.",
          },
        ],
      },
      {
        id: "art-mies",
        title: "Barcelona Pavilion & Seagram Building ('Less Is More')",
        author: "Ludwig Mies van der Rohe",
        year: "1929–1958",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "modern-arch-digital",
        tagline: "Refines steel, travertine, and bronze I-beams into weightless open pavilions and curtain-wall skyscrapers.",
        summary:
          "As final Bauhaus director and Chicago modernist, Mies elevated industrial steel details into classical tectonic purity—creating the corporate tower archetype.",
        repliesTo: [
          {
            id: "art-mondrian",
            note: "Translates De Stijl's sliding perpendicular planes into onyx walls and cruciform chrome columns.",
          },
          {
            id: "art-bauhaus-gropius",
            note: "Distills Bauhaus industrial structuralism into serene, museum-grade Miesian proportion.",
          },
        ],
      },
      {
        id: "art-frida-kahlo",
        title: "The Two Fridas & Embodied Self-Portraiture",
        author: "Frida Kahlo",
        year: "1939",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Threads exposed arteries, Mexican ex-voto symbolism, and Indigenous Tehuana dress into unflinching autobiographical painting.",
        summary:
          "Rejecting Eurocentric detachment, Kahlo fused folk-retablo directness with visceral bodily pain and postcolonial identity.",
        repliesTo: [
          {
            id: "art-rembrandt",
            note: "Continues unsparing autobiographical self-portraiture while anchoring it in bodily trauma and Mexican folk form.",
          },
          {
            id: "art-surrealism-magritte",
            note: "Overlaps with Surrealist dream imagery yet insists she paints her own lived reality, never dreams.",
          },
        ],
      },
      {
        id: "art-pollock",
        title: "Autumn Rhythm (Number 30) & Action Painting",
        author: "Jackson Pollock",
        year: "1947–1950",
        era: "art-20c-avant-garde",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "Unrolls unprimed canvas on the floor to fling industrial enamel in all-over kinetic webs that record the painter's dancing body.",
        summary:
          "Shifting the avant-garde epicenter to New York, Abstract Expressionism abolished focal hierarchy so the entire mural field pulses at once.",
        repliesTo: [
          {
            id: "art-kandinsky",
            note: "Scales Kandinsky's gestural improvisation into full-body floor choreography and industrial enamel.",
          },
          {
            id: "art-surrealism-magritte",
            note: "Adapts Surrealist psychic automatism into direct, unmediated physical gesture.",
          },
        ],
      },

      // === ERA 7: POP, CONCEPTUALISM, POSTMODERN URBANISM & PARAMETRIC FORM (11) ===
      {
        id: "art-rothko",
        title: "Color Field Paintings & The Rothko Chapel",
        author: "Mark Rothko",
        year: "1950–1971",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "avant-garde-modern",
        tagline: "Hovers soft-edged luminous rectangles at mural scale to envelop viewers in meditative silence and tragic awe.",
        summary:
          "Stripping away Pollock's frenetic gesture, Rothko thinned translucent washes to build trembling chromatic sanctuaries rooted in tragedy and light.",
        repliesTo: [
          {
            id: "art-friedrich",
            note: "Internalizes the Romantic sublime into pure hovering rectangles devoid of landscape horizon.",
          },
          {
            id: "art-pollock",
            note: "Replaces Pollock's kinetic splatter with hushed, breathing fields of saturated color.",
          },
        ],
      },
      {
        id: "art-brutalism",
        title: "Unité d'Habitation, Hunstanton & New Brutalism",
        author: "Le Corbusier, Alison & Peter Smithson, Louis Kahn & Kenzo Tange",
        year: "1952–1972",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Celebrates raw board-formed béton brut concrete, exposed service ducts, and monumental civic weight without plaster polish.",
        summary:
          "From Marseille's Unité and Kahn's Salk Institute to Tange's Yoyogi Gym, Brutalism rejected sleek glass boxes for tactile civic gravity.",
        repliesTo: [
          {
            id: "art-le-corbusier",
            note: "Pivots from Le Corbusier's smooth 1920s white stucco to his muscular late béton brut concrete.",
          },
          {
            id: "art-mies",
            note: "Rebels against Miesian sleekness by exposing raw poured concrete, brick, and mechanical pipes.",
          },
        ],
      },
      {
        id: "art-jane-jacobs",
        title: "The Death and Life of Great American Cities",
        author: "Jane Jacobs",
        year: "1961",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Defends mixed-use blocks, short streets, and 'eyes on the street' against top-down modernist superblocks and urban highways.",
        summary:
          "Observing Greenwich Village sidewalks rather than architectural models, Jacobs overturned Radiant City dogma and founded bottom-up urbanism.",
        repliesTo: [
          {
            id: "art-le-corbusier",
            note: "Dismantles Le Corbusier's Radiant City towers-in-a-park paradigm as socially sterile.",
          },
          {
            id: "art-brutalism",
            note: "Challenges megastructure urban renewal schemes that erased dense neighborhood street fabrics.",
          },
        ],
      },
      {
        id: "art-warhol-pop",
        title: "Campbell's Soup Cans & Marilyn Diptych",
        author: "Andy Warhol",
        year: "1962",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "avant-garde-modern",
        tagline: "Silkscreens supermarket labels and tabloid celebrities in a 'Factory,' collapsing high art into mass-consumer reproduction.",
        summary:
          "Rejecting Abstract Expressionism's tortured brushstroke, Pop Art held a deadpan mirror to advertising, mechanical registration errors, and fame.",
        repliesTo: [
          {
            id: "art-duchamp",
            note: "Applies Duchamp's readymade strategy to mass-media consumer icons and factory printmaking.",
          },
          {
            id: "art-pollock",
            note: "Replaces Pollock's heroic solitary drip gesture with cool mechanical silkscreen repetition.",
          },
        ],
      },
      {
        id: "art-minimalism",
        title: "Specific Objects & Industrial Minimalism",
        author: "Donald Judd & Dan Flavin",
        year: "1963–1968",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "avant-garde-modern",
        tagline: "Fabricates anodized metal stacks and store-bought fluorescent tubes so form activates the viewer's real-time spatial room.",
        summary:
          "Neither painting nor traditional carved sculpture, Minimalism eliminated metaphor and hand-touch to foreground serial geometry and architectural light.",
        repliesTo: [
          {
            id: "art-malevich",
            note: "Extrudes Suprematist non-objective geometry into three-dimensional factory-fabricated space.",
          },
          {
            id: "art-rothko",
            note: "Strips away Rothko's tragic metaphysical aura in favor of literal industrial surfaces and light.",
          },
        ],
      },
      {
        id: "art-nam-june-paik",
        title: "Exposition of Music – Electronic Television & TV Buddha",
        author: "Nam June Paik",
        year: "1963 – 1974",
        era: "art-postwar-parametric",
        universalEra: "twentieth-century",
        tradition: "avant-garde-modern",
        tagline: "A stone Buddha watches itself on a screen, live and without end.",
        summary: "Trained as a musician, Paik bent television signals with magnets in Wuppertal in 1963 and is widely called the founder of video art. In 1974 he wrote of an 'electronic superhighway'.",
        repliesTo: [
          {
            id: "art-duchamp",
            note: "Treats the television set as a ready-made object that the artist changes and shows.",
            cross: false
          }
        ],
        repliesToExternal: [
          "John Cage, whom he met in Darmstadt in 1958, and the Fluxus group"
        ]
      },
      {
        id: "art-venturi-postmodern",
        title: "Complexity and Contradiction & Learning from Las Vegas",
        author: "Robert Venturi & Denise Scott Brown",
        year: "1966–1972",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Counters Mies's 'Less is more' with 'Less is a bore,' championing historic irony, neon signage, and the 'decorated shed.'",
        summary:
          "Studying Strip commercial vernacular alongside Roman Mannerism, Venturi and Scott Brown ignited Postmodern architecture's return to symbol and ornament.",
        repliesTo: [
          {
            id: "art-mies",
            note: "Explicitly parodies Miesian universal glass boxes as puritanical and mute.",
          },
          {
            id: "art-jane-jacobs",
            note: "Extends Jacobs's defense of messy everyday street vitality into commercial vernacular aesthetics.",
          },
          {
            id: "art-warhol-pop",
            note: "Brings Pop Art's nonjudgmental gaze on roadside billboards and mass culture into architecture.",
          },
        ],
      },
      {
        id: "art-conceptual-land",
        title: "One and Three Chairs & Spiral Jetty",
        author: "Joseph Kosuth & Robert Smithson",
        year: "1965–1970",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "avant-garde-modern",
        tagline: "Frees art from marketable gallery walls—reducing it to pure linguistic definition or carving 1,500-foot basalt earthworks into salt lakes.",
        summary:
          "Conceptual and Land Art dematerialized the museum object into ideas, photography, entropy, and ecological scale beyond commercial pedestals.",
        repliesTo: [
          {
            id: "art-duchamp",
            note: "Completes Duchamp's shift from visual craft to linguistic definition and institutional critique.",
          },
          {
            id: "art-minimalism",
            note: "Escapes Minimalism's clean white-cube gallery box into raw geology and pure propositions.",
          },
        ],
      },
      {
        id: "art-tadao-ando",
        title: "Church of the Light & Critical Regionalism",
        author: "Tadao Ando",
        year: "1976–1989",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Casts silk-smooth concrete walls pierced by a cruciform slot of sunlight, wedding modernist geometry to Japanese ma (interval).",
        summary:
          "Self-taught from carpentry and Le Corbusier sketches, Ando tamed Brutalist concrete into meditative sanctuaries attuned to wind, water, and shadow.",
        repliesTo: [
          {
            id: "art-katsura-villa",
            note: "Channels Japanese seasonal awareness, threshold restraint, and shadow nuance into cast concrete.",
          },
          {
            id: "art-brutalism",
            note: "Refines rough Brutalist béton brut into razor-sharp, tie-hole-indexed meditative planes.",
          },
        ],
      },
      {
        id: "art-koolhaas",
        title: "Delirious New York, S,M,L,XL & Bigness",
        author: "Rem Koolhaas (OMA)",
        year: "1978–1995",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Reads Manhattan's Congestion Culture and CCTV's folded loop as urban laboratories where program overwhelms tidy masterplans.",
        summary:
          "Refusing both nostalgic Postmodern ornament and timid minimalism, Koolhaas treats globalization, infrastructure, and bigness as raw tectonic energy.",
        repliesTo: [
          {
            id: "art-jane-jacobs",
            note: "Complicates Jacobs's small-scale village ideal by embracing hyper-dense metropolitan bigness.",
          },
          {
            id: "art-venturi-postmodern",
            note: "Shares Venturi's fascination with pop reality while replacing decorative facades with programmatic sections.",
          },
        ],
      },
      {
        id: "art-zaha-hadid",
        title: "Vitra Fire Station & Heydar Aliyev Center",
        author: "Zaha Hadid",
        year: "1993–2012",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Explodes the orthogonal grid into gravity-defying angular cantilevers and seamless liquid concrete-and-fiberglass topography.",
        summary:
          "Translating Suprematist floating geometry into Deconstructivist drawings and later computational shells, Hadid broke architecture's dependence on right angles.",
        repliesTo: [
          {
            id: "art-malevich",
            note: "Directly translates Malevich's weightless Suprematist planes into dynamic architectural tectonics.",
          },
          {
            id: "art-gaudi",
            note: "Reclaims Gaudí's doubly curved organic surfaces via digital structural modeling.",
          },
          {
            id: "art-koolhaas",
            note: "Advances OMA's dynamic metropolitan energy into fluid, non-Cartesian spatial envelopes.",
          },
        ],
      },
      {
        id: "art-digital-parametric",
        title: "Parametricism, Algorithmic & Generative Visual Art",
        author: "Patrik Schumacher, Casey Reas, Refik Anadol & Generative Pioneers",
        year: "1990s–Present",
        era: "art-postwar-parametric",
        universalEra: "later",
        tradition: "modern-arch-digital",
        tagline: "Replaces static blueprints and hand-laid pigment with code, constraint solvers, robotic fabrication, and latent-space datasets.",
        summary:
          "From Processing code-art and parametric BIM shells to AI data sculptures, contemporary visual culture authors generative systems rather than fixed objects.",
        repliesTo: [
          {
            id: "art-islamic-arabesque",
            note: "Revisits rule-based algorithmic pattern generation through computational scripts and feedback loops.",
          },
          {
            id: "art-conceptual-land",
            note: "Realizes Conceptual Art's instruction-based rules as executable software and real-time data installations.",
          },
          {
            id: "art-zaha-hadid",
            note: "Generalizes computational spline modeling into algorithmic, robotically fabricated building systems.",
          },
        ],
      },
    ],
  });
})();

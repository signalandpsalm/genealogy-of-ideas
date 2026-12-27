(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "engineering",
    name: "Engineering",
    shortName: "Engineering",
    color: "#57534e",
    soft: "#f5f5f4",
    subtitle:
      "From the Step Pyramid and Dujiangyan to the steam engine, the transistor, the web and EUV lithography: how each generation of engineers built on, corrected and replaced the last",
    emptyIntro:
      "Engineering is the art of making things work at scale, and its history is a chain of answers: Vitruvius wrote down Greek and Roman practice, the Renaissance 'theatres of machines' copied and outdid antiquity, the steam engine was improved step by step from Newcomen to Watt to Carnot's theory of it, and the French schools and Rankine turned craft into engineering science. Feedback control, mass production and flight shaped the early twentieth century; the transistor, the integrated circuit and software the second half. Since 1990 the frontier has been open source, internet-scale systems, reusable rockets, extreme lithography and the Transformer. Failures (Tacoma Narrows, Challenger) taught as much as successes.",
    storageKeys: {
      books: "ptree_custom_books_v1:engineering",
      progress: "ptree_progress_v1:engineering",
    },
    traditions: [
      { id: "civil", label: "Civil, Structural & Hydraulic", color: "#a16207", soft: "#fef3c7" },
      { id: "mechanical", label: "Machines, Mechanisms & Automata", color: "#57534e", soft: "#f5f5f4" },
      { id: "power", label: "Power, Heat & Transport", color: "#b91c1c", soft: "#fee2e2" },
      { id: "science", label: "Engineering Science & Education", color: "#0f766e", soft: "#ccfbf1" },
      { id: "production", label: "Production, Management & Quality", color: "#4d7c0f", soft: "#ecfccb" },
      { id: "electrical", label: "Electrical, Control & Electronics", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "computing", label: "Computing, Software & Networks", color: "#7c3aed", soft: "#ede9fe" },
    ],
    eras: [
      { id: "eng-ancient", label: "Pyramids, Siegecraft and Waterworks", period: "c. 2650 – 200 BC", universalEra: "antiquity-roots" },
      { id: "eng-roman", label: "Roman, Han and Byzantine Engineering", period: "c. 25 BC – AD 537", universalEra: "classical-late" },
      { id: "eng-medieval", label: "Ingenious Devices, Clocks and Domes", period: "850 – 1436", universalEra: "medieval" },
      { id: "eng-renaissance", label: "Engineers of the Renaissance", period: "c. 1480 – 1588", universalEra: "renaissance-reformation" },
      { id: "eng-industrial", label: "Steam, Precision and the Industrial Revolution", period: "1638 – 1830", universalEra: "early-modern" },
      { id: "eng-victorian", label: "Engineering Science and Electrification", period: "1838 – 1889", universalEra: "radical-19c" },
      { id: "eng-modern", label: "Flight, Mass Production and Feedback", period: "1903 – 1945", universalEra: "twentieth-century" },
      { id: "eng-postwar", label: "Transistors, Systems and Software", period: "1947 – 1989", universalEra: "twentieth-century" },
      { id: "eng-later", label: "Open Source, Platforms and AI", period: "1991 – Present", universalEra: "later" },
    ],
    corePath: [
      "eng-archimedes",
      "eng-vitruvius",
      "eng-jazari",
      "eng-leonardo",
      "eng-newcomen",
      "eng-watt",
      "eng-carnot",
      "eng-rankine",
      "eng-maxwell-governors",
      "eng-feedback",
      "eng-edvac",
      "eng-transistor",
      "eng-integrated-circuit",
      "eng-moore",
      "eng-transformer",
    ],
    books: [
      // ── Pyramids, Siegecraft and Waterworks ──
      {
        id: "eng-imhotep",
        title: "The Step Pyramid of Djoser",
        author: "Imhotep",
        year: "c. 2650 BC",
        era: "eng-ancient",
        tradition: "civil",
        tagline: "The first monumental building in cut stone, and the first engineer known by name.",
        summary:
          "Imhotep, vizier to the pharaoh Djoser, is credited with the Step Pyramid at Saqqara: six stacked mastabas of dressed limestone, about 62 metres high, inside a walled complex of stone buildings imitating wood and reed. It began the pyramid age that culminated in Giza within a century. Imhotep was later revered as a sage and deified as a god of medicine; he is the earliest engineer and architect whose name survives.",
        repliesTo: [],
        repliesToExternal: ["Mud-brick mastaba tombs of the early dynasties"],
      },
      {
        id: "eng-mohists",
        title: "The Defence Chapters of the Mozi",
        author: "Mozi and the Mohist craftsmen",
        year: "c. 4th c. BC",
        era: "eng-ancient",
        tradition: "mechanical",
        tagline: "Engineers of defensive war: how to hold a city against ladders, tunnels and rams.",
        summary:
          "The Mohists, many of them artisans, condemned offensive war but sold their skill in defending cities. A famous story has Mozi stop Chu's attack on Song by defeating the inventor Gongshu Ban, who had built siege ladders for Chu, in a game with model fortifications. The late chapters of the Mozi describe walls, gates, crossbow emplacements, countermining and the organization of defenders, and the Mohist Canons include early statements on optics and the lever.",
        repliesTo: [],
      },
      {
        id: "eng-li-bing",
        title: "Dujiangyan Irrigation System",
        author: "Li Bing and his son",
        year: "c. 256 BC",
        era: "eng-ancient",
        tradition: "civil",
        tagline: "A weir-free river division that has watered the Chengdu plain for 2,200 years.",
        summary:
          "Li Bing, Qin governor of Shu, controlled the floods of the Min River without a dam: an artificial island (the Fish Mouth) splits the river into an inner irrigation channel and an outer flood channel, a spillway returns excess water and sediment, and a channel cut through a mountain (the Bottle Neck) feeds the plain. Maintained by annual dredging, it still irrigates over 5,000 square kilometres and made Sichuan the granary that helped Qin unify China. It is a UNESCO World Heritage site.",
        repliesTo: [
          { id: "eng-mohists", kind: "parallel", note: "Another Warring States engineering of the state's survival, by water instead of walls." },
        ],
        repliesToExternal: ["The legend of Yu the Great taming the flood by channelling, not damming"],
      },
      {
        id: "eng-archimedes",
        title: "The Lever, the Screw and the Defence of Syracuse",
        author: "Archimedes of Syracuse",
        year: "c. 250 – 212 BC",
        era: "eng-ancient",
        tradition: "mechanical",
        tagline: "'Give me a place to stand and I will move the earth.'",
        summary:
          "Archimedes proved the law of the lever in On the Equilibrium of Planes and founded hydrostatics. Ancient writers credit him with the water screw, compound pulleys with which he alone drew a loaded ship ashore, and the cranes and catapults that held off the Roman siege of Syracuse until he was killed in its fall (212 BC). Plutarch says he thought mechanics beneath him; he became the model of the mathematician-engineer.",
        repliesTo: [],
        repliesToExternal: ["Egyptian irrigation devices and Greek geometry"],
      },
      {
        id: "eng-ctesibius-philo",
        title: "Pneumatics and Artillery: Ctesibius and Philo of Byzantium",
        author: "Ctesibius of Alexandria; Philo of Byzantium",
        year: "c. 270 – 200 BC",
        era: "eng-ancient",
        tradition: "mechanical",
        tagline: "The force pump, the water organ, and the first engineering formula from tests.",
        summary:
          "Ctesibius, at the Ptolemies' Alexandria, invented the force pump, the water organ and a regulated water clock, and studied the springiness of air. Philo's Mechanical Collection describes siege engines, and his Belopoeica reports that royal engineers in Alexandria and Rhodes found by systematic trials that a catapult's calibre should be proportional to the cube root of its projectile's weight: perhaps the first design rule derived from experiment.",
        repliesTo: [
          { id: "eng-archimedes", note: "Works in the same Hellenistic tradition of mathematical mechanics." },
        ],
      },

      // ── Roman, Han and Byzantine Engineering ──
      {
        id: "eng-vitruvius",
        title: "De architectura (Ten Books on Architecture)",
        author: "Vitruvius",
        year: "c. 25 BC",
        era: "eng-roman",
        tradition: "civil",
        tagline: "Firmness, commodity and delight: the only engineering treatise to survive from antiquity.",
        summary:
          "A military engineer under Caesar, Vitruvius dedicated to Augustus a treatise covering materials, temples, town planning, water supply, sundials and, in Book X, machines: hoists, water wheels, pumps and siege engines, much of it drawn from Ctesibius and other Greek writers. Buildings must have firmitas, utilitas and venustas. First printed in 1486, it was the bible of Renaissance architects; Leonardo's Vitruvian Man illustrates its account of human proportion.",
        repliesTo: [
          { id: "eng-ctesibius-philo", note: "Book X describes Ctesibius's pump and water organ and Greek siege engines." },
          { id: "eng-archimedes", note: "Tells the story of Archimedes and the crown." },
        ],
      },
      {
        id: "eng-hero",
        title: "Pneumatica and Automata",
        author: "Hero of Alexandria",
        year: "c. AD 60",
        era: "eng-roman",
        tradition: "mechanical",
        tagline: "A steam-driven spinning ball, a coin-operated dispenser and a programmable cart.",
        summary:
          "Hero described about eighty devices worked by air, water and steam, including the aeolipile, a sphere spun by steam jets, a coin-operated holy-water dispenser and temple doors that opened when a fire was lit. His Automata describes a cart programmed by cords wound around its axle, and his Dioptra a surveying instrument. Renaissance editions inspired a fashion for automata. Why the aeolipile never became an engine is a classic question of economic history.",
        repliesTo: [
          { id: "eng-ctesibius-philo", note: "Develops Ctesibius's pneumatics; much of his work collects the earlier school's devices." },
        ],
      },
      {
        id: "eng-frontinus",
        title: "On the Water Supply of the City of Rome",
        author: "Sextus Julius Frontinus",
        year: "c. 97",
        era: "eng-roman",
        tradition: "civil",
        tagline: "A water commissioner audits nine aqueducts, and finds fraud.",
        summary:
          "Appointed curator of Rome's water in 97, Frontinus measured the flow of the city's nine aqueducts, documented their sources and routes, and found that much water was stolen through illegal taps. He compared the aqueducts' usefulness with the 'idle pyramids' and famous but useless works of the Greeks. The book is a rare first-hand record of how Roman infrastructure was managed.",
        repliesTo: [
          { id: "eng-vitruvius", note: "Book VIII of Vitruvius covered water; Frontinus reports how the system actually ran." },
        ],
      },
      {
        id: "eng-zhang-heng",
        title: "The Seismoscope and the Water-Powered Armillary Sphere",
        author: "Zhang Heng",
        year: "132",
        era: "eng-roman",
        tradition: "mechanical",
        tagline: "A bronze vessel that dropped a ball toward a distant earthquake.",
        summary:
          "Zhang Heng, astronomer at the Eastern Han court, built a seismoscope in 132: when the ground shook, a mechanism inside a bronze jar released a ball from one of eight dragons' mouths into a toad's mouth below, indicating the direction of the quake. The History of the Later Han records it detecting an earthquake hundreds of kilometres away. He also drove an armillary sphere with water power.",
        repliesTo: [
          { id: "eng-li-bing", note: "Continues the Chinese state's use of engineering for water, heaven and the land." },
        ],
      },
      {
        id: "eng-hagia-sophia",
        title: "Hagia Sophia",
        author: "Anthemius of Tralles & Isidore of Miletus",
        year: "532 – 537",
        era: "eng-roman",
        universalEra: "early-medieval",
        tradition: "civil",
        tagline: "A dome on pendentives over a square: built in under six years by two mathematicians.",
        summary:
          "Justinian rebuilt Constantinople's great church after the Nika riots, commissioning a geometer and a mechanician rather than ordinary builders. Their dome, about 31 metres across, rests on four pendentives, curved triangles that carry a circle over a square, and seems to float on a ring of windows. It partly collapsed after an earthquake in 558 and was rebuilt higher. It remained the model for Byzantine churches and Ottoman mosques.",
        repliesTo: [
          { id: "eng-vitruvius", note: "Goes beyond Roman structural practice in scale and daring." },
        ],
        repliesToExternal: ["The Pantheon in Rome (c. 125)"],
      },

      // ── Ingenious Devices, Clocks and Domes ──
      {
        id: "eng-zhaozhou-bridge",
        title: "The Anji Bridge at Zhaozhou",
        author: "Li Chun",
        year: "c. 595 – 605",
        era: "eng-medieval",
        universalEra: "early-medieval",
        tradition: "civil",
        tagline: "A flat stone arch with holes in its shoulders still stands after fourteen centuries.",
        summary: "The bridge spans about 37 metres with a shallow segment of a circle. Its four small side arches save stone and let floods pass. Comparable open-spandrel bridges appear in Europe only much later.",
        repliesTo: [
          {
            id: "eng-vitruvius",
            kind: "parallel",
            note: "Roman engineers normally built semicircular arches; Li Chun's flat segment solves the same problem without known contact.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Earlier Chinese stone arch bridges and tombs"
        ]
      },
      {
        id: "eng-banu-musa",
        title: "The Book of Ingenious Devices (Kitāb al-Ḥiyal)",
        author: "The Banū Mūsā brothers",
        year: "850",
        era: "eng-medieval",
        universalEra: "early-medieval",
        tradition: "mechanical",
        tagline: "About a hundred automatic devices, and a flute player you could program.",
        summary:
          "Three brothers at the House of Wisdom in Baghdad, sons of an astrologer of the caliph al-Maʾmūn, described about a hundred trick vessels, fountains and automata worked by water and air, using valves, siphons and floats for automatic control. Another treatise describes a flute player driven by a pinned cylinder, sometimes called the first programmable machine.",
        repliesTo: [
          { id: "eng-hero", note: "Builds on the Greek pneumatics of Hero and Philo, newly translated into Arabic." },
        ],
      },
      {
        id: "eng-su-song",
        title: "The Astronomical Clock Tower of Kaifeng",
        author: "Su Song",
        year: "1088 – 1094",
        era: "eng-medieval",
        tradition: "mechanical",
        tagline: "A 12-metre water-driven clock with an escapement and a chain drive.",
        summary:
          "The Song official Su Song built a tower in which a water wheel, advanced step by step by an escapement mechanism, turned an armillary sphere, a celestial globe and figures that announced the hours. His illustrated treatise of 1094, the Xin Yixiang Fayao, describes the machine in detail, including what is often called the earliest known endless power-transmitting chain drive. The tower was carried off when the Jurchen took Kaifeng in 1127 and was never rebuilt.",
        repliesTo: [
          { id: "eng-zhang-heng", note: "Continues the Chinese tradition of water-driven astronomical instruments since Zhang Heng." },
        ],
      },
      {
        id: "eng-jazari",
        title: "The Book of Knowledge of Ingenious Mechanical Devices",
        author: "Ismāʿīl al-Jazarī",
        year: "1206",
        era: "eng-medieval",
        tradition: "mechanical",
        tagline: "Fifty machines described so that a reader could build them.",
        summary:
          "Chief engineer to the Artuqid rulers of Diyarbakır, al-Jazarī described fifty machines (water clocks, including the famous elephant clock, automata, fountains and water-raising machines) with drawings and instructions for construction. His pumps use a crank-and-connecting-rod linkage and double-acting pistons, and his machines include camshafts and segmental gears. Historians of technology rank the book among the most important engineering texts before the Renaissance.",
        repliesTo: [
          { id: "eng-banu-musa", note: "Continues and surpasses the Banū Mūsā's tradition of ingenious devices." },
        ],
      },
      {
        id: "eng-villard",
        title: "The Portfolio of Villard de Honnecourt",
        author: "Villard de Honnecourt",
        year: "c. 1220 – 1240",
        era: "eng-medieval",
        tradition: "civil",
        tagline: "A Gothic builder's sketchbook: cathedrals, a water-powered saw, a perpetual-motion wheel.",
        summary:
          "Thirty-three parchment leaves by a Picard traveller record plans and elevations of cathedrals such as Reims and Laon, figures drawn on geometric frames, roof trusses, a water-powered sawmill, lifting devices and a (failed) perpetual-motion wheel. It is the only substantial written record of how Gothic master builders, who otherwise passed on knowledge orally in their lodges, thought about design.",
        repliesTo: [
          { id: "eng-hagia-sophia", note: "Records the Gothic answer to the problem of vaulting large spaces with stone." },
        ],
      },
      {
        id: "eng-brunelleschi",
        title: "The Dome of Florence Cathedral",
        author: "Filippo Brunelleschi",
        year: "1420 – 1436",
        era: "eng-medieval",
        universalEra: "renaissance-reformation",
        tradition: "civil",
        tagline: "The largest masonry dome ever built, raised without centring.",
        summary:
          "No one knew how to vault the 42-metre octagon of Santa Maria del Fiore. Brunelleschi built two shells bound with stone and timber chains, laid the bricks in a herringbone pattern so each course held itself, and needed no wooden centring. He invented a reversible ox-driven hoist and other lifting machines, and in 1421 Florence granted him one of the first patents. The dome is still the largest masonry dome in the world.",
        repliesTo: [
          { id: "eng-villard", note: "Solves a problem beyond the Gothic lodges' methods." },
          { id: "eng-vitruvius", note: "Studied Roman ruins in the spirit of Vitruvius." },
        ],
        repliesToExternal: ["The Pantheon in Rome"],
      },

      // ── Engineers of the Renaissance ──
      {
        id: "eng-leonardo",
        title: "The Notebooks: Machines, Flight and Canals",
        author: "Leonardo da Vinci (after Taccola and Francesco di Giorgio)",
        year: "c. 1480 – 1519",
        era: "eng-renaissance",
        tradition: "mechanical",
        tagline: "Machines drawn as assemblies of basic elements, studied for their own sake.",
        summary:
          "Leonardo worked as a military and hydraulic engineer for Milan, Cesare Borgia, Florence and France. His notebooks analyse machines into elements (gears, cams, bearings, springs) and include designs for flying machines, canals, cranes and weapons, as well as studies of friction and the strength of wires. He built on Sienese engineers such as Taccola and Francesco di Giorgio. Since the notebooks stayed unpublished until the 19th century, their direct influence was small, but they became the emblem of the engineer-artist.",
        repliesTo: [
          { id: "eng-brunelleschi", note: "Copied Brunelleschi's hoisting machines from the cathedral works." },
          { id: "eng-vitruvius", note: "The Vitruvian Man illustrates Vitruvius's text." },
        ],
      },
      {
        id: "eng-agricola",
        title: "De re metallica",
        author: "Georgius Agricola",
        year: "1556",
        era: "eng-renaissance",
        tradition: "power",
        tagline: "Mining and metallurgy in twelve books and 292 woodcuts.",
        summary:
          "A physician in the mining towns of Saxony and Bohemia, Agricola described prospecting, mine surveying, ventilation, drainage pumps powered by water and animals, ore processing and smelting, with detailed woodcuts. It was the standard work on mining for two centuries. In 1912 the mining engineer Herbert Hoover, later US president, and his wife Lou Henry Hoover published the English translation.",
        repliesTo: [
          { id: "eng-leonardo", kind: "parallel", note: "Shares the Renaissance turn to describing machines in pictures." },
        ],
        repliesToExternal: ["Practical knowledge of German miners"],
      },
      {
        id: "eng-ramelli",
        title: "The Various and Ingenious Machines (Le diverse et artificiose machine)",
        author: "Agostino Ramelli",
        year: "1588",
        era: "eng-renaissance",
        tradition: "mechanical",
        tagline: "A 'theatre of machines': 195 engravings of pumps, mills, cranes and a reading wheel.",
        summary:
          "Ramelli, a military engineer for the French king, published 195 detailed engravings of water-raising machines, mills, cranes, military bridges and the 'bookwheel', a rotating reading desk. The 'theatre of machines' books by Besson, Ramelli, Zonca and others spread mechanical ideas across Europe and showed engineering as a field of ingenuity in its own right.",
        repliesTo: [
          { id: "eng-agricola", note: "Extends the illustrated machine book from mining to every kind of mechanism." },
          { id: "eng-leonardo", note: "Publishes the kind of machine designs Leonardo kept private." },
        ],
      },

      // ── Steam, Precision and the Industrial Revolution ──
      {
        id: "eng-galileo",
        title: "Two New Sciences: Strength of Materials",
        author: "Galileo Galilei",
        year: "1638",
        era: "eng-industrial",
        tradition: "science",
        tagline: "Why giants cannot exist: the first mathematical theory of how structures fail.",
        summary:
          "Galileo's last book opens in the Venetian Arsenal, where shipwrights know that large structures are weaker relative to their size. The first new science analyses the breaking strength of beams and shows that strength grows with cross-section while weight grows with volume (the square–cube law), so animals and ships cannot be scaled up indefinitely. His beam formula was off by a factor of three, corrected later by Mariotte and others, but it began structural mechanics.",
        repliesTo: [
          { id: "eng-ramelli", note: "Moves from catalogues of machines to their mathematical theory." },
          { id: "eng-archimedes", note: "Applies Archimedes's statics to the strength of materials." },
        ],
      },
      {
        id: "eng-newcomen",
        title: "The Atmospheric Engine",
        author: "Thomas Newcomen",
        year: "1712",
        era: "eng-industrial",
        tradition: "power",
        tagline: "The first practical engine to turn heat into work, pumping water out of mines.",
        summary:
          "Newcomen, a Devon ironmonger, built an engine near Dudley Castle in which steam filled a cylinder and was condensed by a jet of cold water, so that atmospheric pressure drove the piston down and worked a pump. It burned a great deal of coal, but at coal mines that did not matter; hundreds were built over the century, and it allowed deeper mines across Britain and Europe.",
        repliesTo: [
          { id: "eng-agricola", note: "Solves the mine-drainage problem that Agricola's water and animal pumps could not." },
        ],
        repliesToExternal: ["Thomas Savery's steam pump (1698) and Denis Papin's piston experiments"],
      },
      {
        id: "eng-smeaton",
        title: "Eddystone Lighthouse and the Experiments on Water Wheels",
        author: "John Smeaton",
        year: "1759",
        era: "eng-industrial",
        tradition: "science",
        tagline: "The first self-styled 'civil engineer' tests his designs with models.",
        summary:
          "Smeaton rebuilt the Eddystone Lighthouse (1756–59) of interlocking granite blocks, using hydraulic lime that set under water. His 1759 paper reported model experiments showing overshot water wheels to be about twice as efficient as undershot ones, and he applied systematic testing to Newcomen engines too. He called himself a civil engineer, as distinct from military ones, and founded the first engineering society (1771).",
        repliesTo: [
          { id: "eng-newcomen", note: "Measured and improved the efficiency of Newcomen engines." },
          { id: "eng-galileo", note: "Brings experimental method to engineering design." },
        ],
      },
      {
        id: "eng-watt",
        title: "The Separate Condenser and the Boulton & Watt Engine",
        author: "James Watt (with Matthew Boulton)",
        year: "1769 – 1788",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "power",
        tagline: "Condense the steam elsewhere and the cylinder stays hot: the engine of the Industrial Revolution.",
        summary:
          "Repairing a model Newcomen engine in Glasgow in 1765, Watt saw that reheating the cylinder each stroke wasted most of the fuel; a separate condenser (patented 1769) cut coal use by about three quarters. With Matthew Boulton's capital and John Wilkinson's precisely bored cylinders, engines were sold from 1776. Watt added rotary motion (1781), the double-acting engine and the centrifugal governor (1788), and defined the horsepower. Steam could now drive factories anywhere.",
        repliesTo: [
          { id: "eng-newcomen", note: "Fixes the Newcomen engine's waste of heat." },
          { id: "eng-smeaton", note: "Smeaton's tests of Newcomen engines set the benchmark Watt surpassed." },
        ],
      },
      {
        id: "eng-ecole",
        title: "The École Polytechnique and Descriptive Geometry",
        author: "Gaspard Monge; the French engineering schools",
        year: "1747 / 1794 / 1799",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "science",
        tagline: "Engineering taught as applied science, with a common language of drawing.",
        summary:
          "France trained state engineers at the École des Ponts et Chaussées (1747) and, after the Revolution, at the École Polytechnique (1794), where Monge and Lazare Carnot built a curriculum of mathematics and science for all branches. Monge's Géométrie descriptive (lectures 1795, book 1799) gave engineers a rigorous method of representing three-dimensional objects in plan and elevation. The model of school-trained, scientific engineering spread to Germany, Russia and West Point.",
        repliesTo: [
          { id: "eng-smeaton", note: "Answers the British practical tradition with engineering as a theoretical science." },
          { id: "eng-galileo", note: "Grounds engineering in mathematics." },
        ],
      },
      {
        id: "eng-hwaseong",
        title: "Hwaseong Fortress and Its Building Record (華城城役儀軌)",
        author: "Jeong Yak-yong, Chae Je-gong and royal builders",
        year: "1794 – 1801",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "civil",
        tagline: "A Korean king builds a walled town with cranes, paid labour and a full written account of every nail.",
        summary: "King Jeongjo asked the young scholar Jeong Yak-yong for a plan. Jeong combined Chinese, Korean and European ideas and designed a pulley crane. The printed record allowed exact rebuilding after the Korean War.",
        repliesTo: [
          {
            id: "eng-ramelli",
            note: "Jeong studied European machines in Diagrams and Explanations of Wonderful Machines (1627), a Chinese book that took material from Ramelli and others.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Yu Seong-ryong's proposals on fortification after the Japanese invasions"
        ]
      },
      {
        id: "eng-maudslay",
        title: "The Screw-Cutting Lathe and the Portsmouth Block Mills",
        author: "Henry Maudslay; Marc Isambard Brunel & Samuel Bentham",
        year: "c. 1800 – 1803",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "production",
        tagline: "Machines that make accurate machines, and the first mass production line.",
        summary:
          "Maudslay's all-metal lathe with a slide rest and lead screw could cut accurate, repeatable screw threads, and his workshop trained the machine-tool makers of the next generation (Whitworth, Nasmyth, Roberts). For the Portsmouth dockyard he built Marc Brunel's 45 machines for making pulley blocks (1803), with which ten unskilled men did the work of over a hundred craftsmen: the first use of machine tools for mass production.",
        repliesTo: [
          { id: "eng-watt", note: "Watt's engines demanded the precision that machine tools supplied." },
        ],
      },
      {
        id: "eng-babbage",
        title: "The Difference Engine",
        author: "Charles Babbage & Joseph Clement",
        year: "1822 – 1833",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "computing",
        tagline: "Calculation by machinery, demanding more precision than workshops could give.",
        summary:
          "To eliminate errors in printed mathematical tables, Babbage designed a machine to calculate them by the method of differences and print the results. Government funding paid the toolmaker Joseph Clement, trained by Maudslay, to make thousands of precision parts, which advanced British machine-tool practice, but a dispute ended the project in 1833 with one demonstration section. In 1991 the Science Museum completed his Difference Engine No. 2 from his drawings, and it worked.",
        repliesTo: [
          { id: "eng-maudslay", note: "Depends on the precision workshop tradition that Maudslay founded." },
        ],
      },
      {
        id: "eng-carnot",
        title: "Reflections on the Motive Power of Fire",
        author: "Sadi Carnot",
        year: "1824",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "science",
        tagline: "The maximum efficiency of a heat engine depends only on its temperatures.",
        summary:
          "Carnot, a Polytechnique graduate and son of Lazare Carnot, asked why British steam engines worked and how good they could get. Imagining an ideal reversible cycle, he showed that the work obtainable from heat depends only on the temperatures of the hot and cold bodies, not on the working substance. Little read until Clapeyron (1834) and then Kelvin and Clausius took it up, it became the foundation of thermodynamics.",
        repliesTo: [
          { id: "eng-watt", note: "Theorizes the engine that Watt had improved by experiment." },
          { id: "eng-ecole", note: "A product of the Polytechnique's scientific approach." },
        ],
      },
      {
        id: "eng-navier",
        title: "Lessons on the Application of Mechanics",
        author: "Claude-Louis Navier",
        year: "1826",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "science",
        tagline: "The theory of elasticity in engineering form, and a bridge that failed anyway.",
        summary:
          "Navier, professor at the École des Ponts, gave the first general theory of the bending of elastic beams in usable form, and his equations of viscous flow (1822) became, with Stokes's, the Navier–Stokes equations. In 1826 his elegant suspension bridge over the Seine was dismantled before opening after a burst water main shifted an anchorage, a reminder, much repeated by British engineers, that theory alone did not make a bridge stand.",
        repliesTo: [
          { id: "eng-galileo", note: "Corrects and completes the theory of beams Galileo began." },
          { id: "eng-ecole", note: "Teaches the French school's mathematical engineering." },
        ],
      },
      {
        id: "eng-stephenson",
        title: "The Rocket and the Liverpool and Manchester Railway",
        author: "George & Robert Stephenson",
        year: "1829 – 1830",
        era: "eng-industrial",
        universalEra: "revolution-idealism",
        tradition: "power",
        tagline: "The first inter-city railway run entirely by steam locomotives.",
        summary:
          "At the Rainhill trials of 1829 the Stephensons' Rocket, with a multi-tube boiler and a blast pipe that drew the fire harder the faster it ran, won the contract to haul trains on the Liverpool and Manchester Railway. The line, opened in 1830, carried passengers and freight on a timetable and set the 4 ft 8½ in gauge that most of the world adopted. A railway mania followed in the 1840s.",
        repliesTo: [
          { id: "eng-watt", note: "Uses high-pressure steam, which Watt had opposed, to make engines light enough to move." },
        ],
        repliesToExternal: ["Richard Trevithick's high-pressure locomotives (1804)"],
      },

      // ── Engineering Science and Electrification ──
      {
        id: "eng-brunel",
        title: "The Great Western Railway and the Great Steamships",
        author: "Isambard Kingdom Brunel",
        year: "1838 – 1859",
        era: "eng-victorian",
        tradition: "civil",
        tagline: "One engineer designs a railway, the first iron screw liner, and a ship that laid the Atlantic cable.",
        summary:
          "Son of Marc Brunel, Isambard built the broad-gauge Great Western Railway with its tunnels and bridges, the SS Great Western (1838), an early transatlantic steamship, the iron, screw-propelled Great Britain (1843), and the Great Eastern (1858), five times larger than any ship before it, which laid the first lasting transatlantic telegraph cable (1866). He embodied the heroic Victorian engineer.",
        repliesTo: [
          { id: "eng-stephenson", note: "Rejects Stephenson's narrow gauge for a seven-foot broad gauge, and loses the 'gauge war'." },
          { id: "eng-maudslay", note: "Grew up in his father's world of precision machinery." },
        ],
      },
      {
        id: "eng-bessemer",
        title: "The Bessemer Process",
        author: "Henry Bessemer",
        year: "1856",
        era: "eng-victorian",
        tradition: "production",
        tagline: "Blow air through molten iron and get cheap steel.",
        summary:
          "Bessemer found that air blown through molten pig iron burns out the carbon and heats the metal further, turning tonnes of iron into steel in minutes instead of days. With Robert Mushet's addition of manganese, the Siemens–Martin open-hearth furnace (1865) and the Gilchrist–Thomas lining for phosphoric ores (1878), steel became cheap enough for rails, ships, bridges and skyscrapers.",
        repliesTo: [
          { id: "eng-brunel", note: "Steel replaces the wrought iron of Brunel's generation." },
        ],
      },
      {
        id: "eng-rankine",
        title: "A Manual of Applied Mechanics and The Steam Engine and Other Prime Movers",
        author: "William John Macquorn Rankine",
        year: "1858 / 1859",
        era: "eng-victorian",
        tradition: "science",
        tagline: "The 'harmony of theory and practice': engineering science for the British.",
        summary:
          "Rankine, professor of engineering at Glasgow, argued against the British contempt for theory and wrote the manuals that made thermodynamics, soil mechanics and structural analysis usable by engineers. The Rankine cycle is still the model of steam power plants. His textbooks went through dozens of editions and set the pattern of the engineering-science curriculum in Britain and America.",
        repliesTo: [
          { id: "eng-carnot", note: "Builds the new thermodynamics into the theory of the steam engine." },
          { id: "eng-ecole", note: "Brings the French model of scientific engineering to British universities." },
          { id: "eng-navier", note: "Systematizes the mechanics of structures." },
        ],
      },
      {
        id: "eng-maxwell-governors",
        title: "On Governors",
        author: "James Clerk Maxwell",
        year: "1868",
        era: "eng-victorian",
        tradition: "electrical",
        tagline: "The first mathematical analysis of feedback control: why governors hunt.",
        summary:
          "Engine governors, from Watt's flyball onward, sometimes oscillated or 'hunted' instead of holding a steady speed. Maxwell modelled them with linear differential equations and showed that stability depends on the roots of the characteristic equation having negative real parts. Edward Routh (1877) and Adolf Hurwitz (1895) gave general tests, and the paper is counted as the founding document of control theory.",
        repliesTo: [
          { id: "eng-watt", note: "Analyses the centrifugal governor that Watt adapted to the steam engine." },
          { id: "eng-rankine", note: "Turns an engineering problem into a mathematical one." },
        ],
      },
      {
        id: "eng-reuleaux",
        title: "The Kinematics of Machinery",
        author: "Franz Reuleaux",
        year: "1875",
        era: "eng-victorian",
        tradition: "science",
        tagline: "Every machine is a chain of kinematic pairs; invention can be systematic.",
        summary:
          "Reuleaux, director of the Berlin Gewerbeakademie, analysed machines into kinematic pairs (joints) and chains and proposed a symbolic notation for them, hoping to make invention a science. He had over 800 teaching models made, many now at Cornell. As German judge at the Philadelphia Centennial Exhibition of 1876 he called German goods 'cheap and bad', prompting reform of German industry.",
        repliesTo: [
          { id: "eng-leonardo", note: "Completes the analysis of machines into elements that the Renaissance began." },
          { id: "eng-ecole", note: "Continues Monge's program of classifying mechanisms." },
        ],
      },
      {
        id: "eng-edison-tesla",
        title: "The Electric Power System and the War of the Currents",
        author: "Thomas Edison; Nikola Tesla and George Westinghouse",
        year: "1876 – 1896",
        era: "eng-victorian",
        tradition: "electrical",
        tagline: "From the invention factory to the grid: generation, distribution, lamps, meters.",
        summary:
          "Edison's Menlo Park laboratory (1876) was the first industrial research laboratory. He designed not just a lamp but a whole system, opening the Pearl Street station in New York in 1882 with direct current. Tesla's alternating-current induction motor (1888), bought by Westinghouse, allowed power to be transmitted far at high voltage; after the 'war of the currents', AC won with the Niagara Falls power plant (1895–96). Electrification transformed factories and homes over the next half century.",
        repliesTo: [
          { id: "eng-brunel", note: "Edison began as a telegraph operator; the Great Eastern's Atlantic cable had shown electrical engineering at global scale." },
          { id: "eng-bessemer", note: "Part of the same 'second industrial revolution' of steel, chemicals and electricity." },
        ],
      },
      {
        id: "eng-benz",
        title: "The Motorwagen and the Internal Combustion Engine",
        author: "Karl Benz; Nikolaus Otto, Gottlieb Daimler and Wilhelm Maybach",
        year: "1876 – 1886",
        era: "eng-victorian",
        tradition: "power",
        tagline: "A light engine burning fuel inside the cylinder puts power on the road.",
        summary:
          "Otto's four-stroke gas engine (1876) made internal combustion practical. Daimler and Maybach built a light, fast-running petrol engine (1885), and Benz patented his three-wheeled Motorwagen in January 1886, generally considered the first true automobile; Bertha Benz's 106-kilometre drive in 1888 proved it. Diesel's compression-ignition engine followed in 1897.",
        repliesTo: [
          { id: "eng-carnot", note: "Diesel set out explicitly to approach the Carnot efficiency; the internal combustion engine follows the thermodynamic analysis of heat engines." },
          { id: "eng-stephenson", note: "Replaces the steam locomotive's boiler with a compact engine for personal transport." },
        ],
      },
      {
        id: "eng-eiffel",
        title: "The Eiffel Tower",
        author: "Gustave Eiffel, Maurice Koechlin & Émile Nouguier",
        year: "1887 – 1889",
        era: "eng-victorian",
        tradition: "civil",
        tagline: "A 300-metre iron lattice shaped by the calculation of wind loads.",
        summary:
          "Built for the 1889 World's Fair, the tower was designed by engineers of Eiffel's firm, whose curving profile followed their calculation of wind forces. About 18,000 prefabricated wrought-iron parts were assembled in just over two years. Artists protested it as useless and monstrous; it was the tallest structure in the world until 1930 and the emblem of engineering as an art.",
        repliesTo: [
          { id: "eng-rankine", note: "Applies the structural analysis of the engineering-science tradition to an unprecedented height." },
          { id: "eng-brunel", note: "The heroic iron construction of the Victorian age reaches its symbol." },
        ],
      },

      // ── Flight, Mass Production and Feedback ──
      {
        id: "eng-wright",
        title: "The Wright Flyer",
        author: "Wilbur & Orville Wright",
        year: "1903",
        era: "eng-modern",
        tradition: "mechanical",
        tagline: "Powered, controlled flight, achieved by testing wings in a wind tunnel.",
        summary:
          "Finding the published lift data wrong, the Wrights built a wind tunnel in 1901 and tested some two hundred wing shapes. They solved control in three axes with wing warping and a movable rudder, designed efficient propellers as rotating wings, and built their own light engine. On 17 December 1903 at Kitty Hawk they made the first powered, controlled flights. Their method, systematic testing of components, was as important as the aircraft.",
        repliesTo: [
          { id: "eng-benz", note: "Depends on a light petrol engine of the kind the automobile had produced." },
          { id: "eng-smeaton", note: "Their tests revised Smeaton's coefficient for air pressure." },
        ],
        repliesToExternal: ["Otto Lilienthal's gliders and Octave Chanute's Progress in Flying Machines (1894)"],
      },
      {
        id: "eng-prandtl",
        title: "The Boundary Layer",
        author: "Ludwig Prandtl",
        year: "1904",
        era: "eng-modern",
        tradition: "science",
        tagline: "Friction acts only in a thin layer near the surface: aerodynamics becomes calculable.",
        summary:
          "In an eight-page paper at the 1904 International Congress of Mathematicians, Prandtl showed that viscosity matters only in a thin boundary layer next to a body, so the flow outside can be treated as frictionless. This reconciled theory with experiment and explained drag and stall. His Göttingen institute and wind tunnels, and his students such as Theodore von Kármán, made aerodynamics a science.",
        repliesTo: [
          { id: "eng-navier", note: "Makes the Navier–Stokes equations tractable for engineering." },
          { id: "eng-wright", note: "Supplies the theory behind what the Wrights had found by experiment." },
        ],
      },
      {
        id: "eng-taylor-ford",
        title: "Scientific Management and the Moving Assembly Line",
        author: "Frederick Winslow Taylor; Henry Ford",
        year: "1911 / 1913",
        era: "eng-modern",
        tradition: "production",
        tagline: "Time the task, standardize the motion, bring the work to the worker.",
        summary:
          "Taylor, an engineer and president of the American Society of Mechanical Engineers, argued in The Principles of Scientific Management that every task has one best way, found by timing and study, and that planning should be taken from workers and given to engineers. At Highland Park in 1913 Ford's engineers introduced the moving assembly line, cutting the time to assemble a Model T chassis from about twelve hours to about an hour and a half; the five-dollar day (1914) followed. 'Fordism' became the model of twentieth-century industry.",
        repliesTo: [
          { id: "eng-maudslay", note: "Interchangeable parts and machine tools make continuous assembly possible." },
          { id: "eng-bessemer", note: "Mass-produced steel feeds the mass-produced car." },
        ],
      },
      {
        id: "eng-feedback",
        title: "Feedback Amplifiers and Stability Theory",
        author: "Harold Black, Harry Nyquist & Hendrik Bode (Bell Labs)",
        year: "1927 – 1945",
        era: "eng-modern",
        tradition: "electrical",
        tagline: "Feed part of the output back, inverted, and the amplifier becomes stable and exact.",
        summary:
          "Long-distance telephone lines needed amplifiers that did not distort. In 1927, on a ferry to work, Black conceived the negative feedback amplifier, trading gain for accuracy. Nyquist's criterion (1932) showed when a feedback loop would oscillate, and Bode's Network Analysis and Feedback Amplifier Design (1945) gave engineers methods of design. These, with wartime work on gun directors and radar, created modern control engineering and influenced Wiener's cybernetics.",
        repliesTo: [
          { id: "eng-maxwell-governors", note: "Generalizes the stability analysis that Maxwell began with governors." },
          { id: "eng-edison-tesla", note: "Grows out of the Bell telephone network's electrical engineering." },
        ],
      },
      {
        id: "eng-tacoma",
        title: "The Collapse of the Tacoma Narrows Bridge",
        author: "Leon Moisseiff (designer); Theodore von Kármán's investigation",
        year: "1940",
        era: "eng-modern",
        tradition: "civil",
        tagline: "A slender bridge twists itself apart in a moderate wind, on film.",
        summary:
          "Four months after opening, the elegant, very slender Tacoma Narrows suspension bridge began twisting in a 64 km/h wind and collapsed on 7 November 1940, filmed throughout. The failure, due to aeroelastic flutter, showed that bridge decks must be designed for dynamic wind effects, not just static loads. Since then major bridges have been tested in wind tunnels, and the film is shown to engineering students everywhere.",
        repliesTo: [
          { id: "eng-prandtl", note: "Brings aerodynamics, through von Kármán, into civil engineering." },
          { id: "eng-eiffel", note: "Where Eiffel designed for static wind load, Tacoma shows the danger of dynamic effects." },
        ],
      },
      {
        id: "eng-manhattan",
        title: "Big Science and Systems Engineering: the Radiation Laboratory and the Manhattan Project",
        author: "Vannevar Bush, Leslie Groves, J. Robert Oppenheimer and the wartime laboratories",
        year: "1940 – 1945",
        era: "eng-modern",
        tradition: "production",
        tagline: "Science, industry and the state organized to build new technologies in a few years.",
        summary:
          "In the Second World War, Bush's Office of Scientific Research and Development organized American science for war. MIT's Radiation Laboratory developed microwave radar; the Manhattan Project, under General Groves and Oppenheimer, employed some 130,000 people to build reactors, isotope-separation plants and the atomic bomb in under three years. The methods of managing huge, interdependent technical programs were codified after the war as 'systems engineering', used for missiles, Apollo and much else.",
        repliesTo: [
          { id: "eng-taylor-ford", note: "Applies industrial organization to research and development." },
          { id: "eng-feedback", note: "Radar and fire control drew on the Bell Labs feedback theory." },
        ],
      },
      {
        id: "eng-edvac",
        title: "First Draft of a Report on the EDVAC and the ENIAC",
        author: "John von Neumann; J. Presper Eckert & John Mauchly",
        year: "1945",
        era: "eng-modern",
        tradition: "computing",
        tagline: "The stored-program computer: instructions and data in the same memory.",
        summary:
          "Eckert and Mauchly's ENIAC, finished in 1945, was a programmable electronic computer whose programs were set by plugboards. Von Neumann's draft report on its successor described a machine that stores its program in memory alongside its data, with a processing unit, control unit, memory and input/output. The 'von Neumann architecture' was first run on the Manchester Baby in June 1948 and remains the design of nearly all computers.",
        repliesTo: [
          { id: "eng-babbage", note: "Achieves electronically the general-purpose computer Babbage had conceived mechanically." },
          { id: "eng-manhattan", note: "Von Neumann's work on the bomb's calculations drew him to computing." },
        ],
      },

      // ── Transistors, Systems and Software ──
      {
        id: "eng-transistor",
        title: "The Transistor",
        author: "John Bardeen, Walter Brattain & William Shockley",
        year: "1947",
        era: "eng-postwar",
        tradition: "electrical",
        tagline: "A solid-state switch and amplifier replaces the vacuum tube.",
        summary:
          "At Bell Labs in December 1947 Bardeen and Brattain built the point-contact transistor from germanium; Shockley designed the more practical junction transistor in 1948. Transistors were smaller, cooler, cheaper and more reliable than vacuum tubes. The three shared the 1956 Nobel Prize. Shockley's move to California to found a company in 1956 began Silicon Valley, after eight of his staff left to found Fairchild Semiconductor.",
        repliesTo: [
          { id: "eng-feedback", note: "Bell Labs sought a better amplifier and switch for the telephone network." },
          { id: "eng-edvac", note: "Replaces the unreliable vacuum tubes of the first computers." },
        ],
      },
      {
        id: "eng-integrated-circuit",
        title: "The Integrated Circuit",
        author: "Jack Kilby; Robert Noyce and Jean Hoerni",
        year: "1958 – 1959",
        era: "eng-postwar",
        tradition: "electrical",
        tagline: "A whole circuit on one piece of silicon.",
        summary:
          "Kilby at Texas Instruments built a circuit on a single chip of germanium in September 1958. At Fairchild, Hoerni's planar process (1959) protected transistors under a layer of oxide, and Noyce used it to make integrated circuits with metal connections laid on top, which could be made photographically in large batches. The Apollo guidance computer and Minuteman missiles were the first big customers. Kilby received the Nobel Prize in 2000.",
        repliesTo: [
          { id: "eng-transistor", note: "Puts many transistors and their connections on one chip." },
        ],
      },
      {
        id: "eng-moore",
        title: "Cramming More Components onto Integrated Circuits (Moore's Law)",
        author: "Gordon Moore",
        year: "1965",
        era: "eng-postwar",
        tradition: "electrical",
        tagline: "The number of components on a chip will double every year (later: every two years).",
        summary:
          "Asked by Electronics magazine to predict the future, Fairchild's director of research plotted the components per chip and projected that the most economical number would double each year; in 1975, as a co-founder of Intel, he revised it to every two years. The industry then planned its roadmaps around the prediction, which held for about fifty years and made computing millions of times cheaper.",
        repliesTo: [
          { id: "eng-integrated-circuit", note: "Extrapolates the growth of the integrated circuit." },
        ],
      },
      {
        id: "eng-software-crisis",
        title: "The Software Crisis: 'Software Engineering' and Structured Programming",
        author: "The NATO Garmisch Conference; Edsger Dijkstra",
        year: "1968",
        era: "eng-postwar",
        tradition: "computing",
        tagline: "Software must become an engineering discipline; the go-to statement is harmful.",
        summary:
          "As large software projects such as IBM's OS/360 overran and failed, a NATO conference in Garmisch in October 1968 called for 'software engineering', choosing the provocative term to demand the discipline of established engineering. In the same year Dijkstra's letter 'Go To Statement Considered Harmful' launched structured programming, arguing that programs must be written so that their correctness can be reasoned about.",
        repliesTo: [
          { id: "eng-edvac", note: "Stored-program computers made software the dominant cost and risk." },
          { id: "eng-manhattan", note: "Seeks for software the methods that systems engineering brought to hardware." },
        ],
      },
      {
        id: "eng-apollo",
        title: "The Apollo Guidance Computer and Its Software",
        author: "Margaret Hamilton and the MIT Instrumentation Laboratory",
        year: "1969",
        era: "eng-postwar",
        tradition: "computing",
        tagline: "Software that could shed lesser tasks and still land on the Moon.",
        summary:
          "The Apollo Guidance Computer, one of the first computers built from integrated circuits, ran software written at MIT under Hamilton, who led its flight software team. During Apollo 11's descent the computer was overloaded and raised the '1202' and '1201' alarms, but its priority scheduling discarded low-priority tasks and kept guiding the landing. Hamilton was among the first to insist on calling the work 'software engineering', and received the Presidential Medal of Freedom in 2016.",
        repliesTo: [
          { id: "eng-integrated-circuit", note: "Was one of the first large users of integrated circuits." },
          { id: "eng-software-crisis", note: "Shows software engineering with error detection and recovery, under the highest stakes." },
          { id: "eng-manhattan", note: "Apollo is the largest application of systems engineering." },
        ],
      },
      {
        id: "eng-cerf-kahn",
        title: "A Protocol for Packet Network Intercommunication (TCP/IP)",
        author: "Vint Cerf & Robert Kahn",
        year: "1974",
        era: "eng-postwar",
        tradition: "computing",
        tagline: "A common protocol that lets any network connect to any other: the internet.",
        summary:
          "Building on the packet switching of Paul Baran and Donald Davies and on the ARPANET (1969), Cerf and Kahn designed a protocol by which different networks could exchange packets through gateways, with the hosts at the ends responsible for reliability. Split into TCP and IP, it became the ARPANET's standard on 1 January 1983. Its end-to-end design, keeping the network simple and putting intelligence at the edges, allowed the internet to scale.",
        repliesTo: [
          { id: "eng-edvac", note: "Connects the computers built on the stored-program model." },
        ],
        repliesToExternal: ["Paul Baran's distributed communications (1964) and Donald Davies's packet switching (1965)"],
      },
      {
        id: "eng-brooks",
        title: "The Mythical Man-Month",
        author: "Fred Brooks",
        year: "1975",
        era: "eng-postwar",
        tradition: "computing",
        tagline: "Adding people to a late software project makes it later.",
        summary:
          "Drawing on his management of IBM's OS/360, Brooks explained why software projects slip: communication costs grow with team size, so people and months are not interchangeable. He stressed the conceptual integrity of a design and planning to throw one version away. 'No Silver Bullet' (1986) argued that no single technique would bring an order-of-magnitude improvement. The book is still among the most read in software engineering.",
        repliesTo: [
          { id: "eng-software-crisis", note: "Explains the software crisis from inside the project the conference worried about." },
          { id: "eng-taylor-ford", note: "Shows why software cannot be managed like an assembly line." },
        ],
      },
      {
        id: "eng-ohno",
        title: "The Toyota Production System",
        author: "Taiichi Ohno; W. Edwards Deming",
        year: "1950 / 1978",
        era: "eng-postwar",
        tradition: "production",
        tagline: "Just in time, and stop the line when something goes wrong.",
        summary:
          "In postwar Toyota Ohno built a system to make cars in small batches without waste: parts produced just in time, pulled by kanban cards, and 'automation with a human touch' (jidoka), in which any worker could stop the line to fix a problem at its root. Deming's lectures in Japan from 1950 had taught statistical quality control. Ohno's book appeared in 1978, and The Machine That Changed the World (1990) named the approach 'lean production', which spread to manufacturing, healthcare and software.",
        repliesTo: [
          { id: "eng-taylor-ford", note: "Answers Ford's mass production with flexible, waste-free flow." },
        ],
      },
      {
        id: "eng-mead-conway",
        title: "Introduction to VLSI Systems",
        author: "Carver Mead & Lynn Conway",
        year: "1980",
        era: "eng-postwar",
        tradition: "electrical",
        tagline: "Chip design separated from chip fabrication: anyone can design a chip.",
        summary:
          "Mead and Conway introduced simplified, scalable design rules that let engineers and students design very-large-scale integrated circuits without knowing the details of a fabrication process, and organized multi-project wafers (MPC79) on which many designs were made together. Their 'Mead–Conway revolution' led to electronic design automation, fabless chip companies, and foundries such as TSMC (1987) that make chips designed by others.",
        repliesTo: [
          { id: "eng-moore", note: "Makes it possible to design chips at the complexity Moore's law delivered." },
        ],
      },
      {
        id: "eng-challenger",
        title: "Normal Accidents and the Challenger Disaster",
        author: "Charles Perrow; Richard Feynman; Diane Vaughan",
        year: "1984 / 1986",
        era: "eng-postwar",
        tradition: "production",
        tagline: "For a successful technology, reality must take precedence over public relations.",
        summary:
          "After Three Mile Island, Perrow's Normal Accidents (1984) argued that in tightly coupled, complex systems accidents are inevitable. On 28 January 1986 the shuttle Challenger broke apart when O-ring seals failed in cold weather, despite engineers' warnings the night before. Feynman, on the Rogers Commission, showed the O-ring's loss of resilience with a glass of ice water and found that managers rated the risk of failure a thousand times lower than engineers did. Vaughan's study (1996) named the 'normalization of deviance'.",
        repliesTo: [
          { id: "eng-apollo", note: "NASA's systems engineering, which landed Apollo, failed under schedule pressure." },
          { id: "eng-tacoma", note: "Another failure that changed how engineers think about risk." },
        ],
      },
      {
        id: "eng-berners-lee",
        title: "Information Management: A Proposal (the World Wide Web)",
        author: "Tim Berners-Lee",
        year: "1989",
        era: "eng-postwar",
        tradition: "computing",
        tagline: "Hypertext on the internet: URLs, HTTP and HTML.",
        summary:
          "At CERN Berners-Lee proposed a system of linked documents to manage information across the laboratory. By the end of 1990 he had written the first browser and server, with the URL, the HTTP protocol and the HTML language. CERN released the technology royalty-free in April 1993, and the graphical Mosaic browser that year made the web a mass medium. He founded the World Wide Web Consortium (1994) to keep its standards open.",
        repliesTo: [
          { id: "eng-cerf-kahn", note: "Runs on top of the internet's TCP/IP." },
        ],
        repliesToExternal: ["Ted Nelson's hypertext and Douglas Engelbart's oNLine System (1968)"],
      },

      // ── Open Source, Platforms and AI ──
      {
        id: "eng-linux",
        title: "Linux and The Cathedral and the Bazaar",
        author: "Linus Torvalds; Eric S. Raymond",
        year: "1991 / 1997",
        era: "eng-later",
        tradition: "computing",
        tagline: "'Given enough eyeballs, all bugs are shallow': software built in the open.",
        summary:
          "In August 1991 the Finnish student Torvalds announced a free operating-system kernel, 'just a hobby'. Combined with the GNU tools and developed by thousands of volunteers over the internet, Linux came to run most of the world's servers, supercomputers and, through Android, phones. Raymond's essay contrasted the 'cathedral' of closed development with the open 'bazaar' and persuaded Netscape to release its browser's source code (1998); 'open source' became an engineering method.",
        repliesTo: [
          { id: "eng-brooks", note: "Raymond argues the bazaar escapes Brooks's law because debugging can be parallelized." },
          { id: "eng-cerf-kahn", note: "Made possible by collaboration over the internet." },
        ],
        repliesToExternal: ["Richard Stallman's GNU Project (1983) and Unix"],
      },
      {
        id: "eng-agile",
        title: "The Agile Manifesto",
        author: "Kent Beck, Martin Fowler, Ward Cunningham and 14 others",
        year: "2001",
        era: "eng-later",
        tradition: "computing",
        tagline: "Working software over comprehensive documentation; responding to change over following a plan.",
        summary:
          "Seventeen developers meeting at Snowbird, Utah, wrote four values and twelve principles favouring short iterations, close collaboration with customers and adaptation over big up-front plans ('waterfall'). Drawing on Extreme Programming, Scrum and lean production, agile methods became the dominant way of organizing software work, later extended by DevOps and continuous delivery.",
        repliesTo: [
          { id: "eng-brooks", note: "Builds on Brooks's advice to plan to throw one away and grow software incrementally." },
          { id: "eng-ohno", note: "Borrows lean production's small batches and continuous improvement." },
          { id: "eng-software-crisis", note: "Rejects the heavyweight engineering model that the 1968 conference inspired." },
        ],
      },
      {
        id: "eng-mapreduce",
        title: "The Google File System and MapReduce",
        author: "Jeffrey Dean, Sanjay Ghemawat and Google engineers",
        year: "2003 / 2004",
        era: "eng-later",
        tradition: "computing",
        tagline: "Thousands of cheap, failing machines made to work as one computer.",
        summary:
          "To index the web, Google built systems that assume hardware will fail. GFS (2003) stored files across thousands of commodity disks with replication, and MapReduce (2004) let programmers express computations that the system split across machines and restarted when nodes died. The open-source Hadoop (2006) copied them, starting the 'big data' industry; 'warehouse-scale computing' became the basis of cloud computing.",
        repliesTo: [
          { id: "eng-linux", note: "Runs on clusters of commodity Linux machines." },
          { id: "eng-berners-lee", note: "Built to index and serve the web." },
        ],
      },
      {
        id: "eng-iphone",
        title: "The iPhone",
        author: "Apple (Steve Jobs, Tony Fadell, Scott Forstall and teams)",
        year: "2007",
        era: "eng-later",
        tradition: "electrical",
        tagline: "A multi-touch computer in the pocket, and with the App Store, a platform.",
        summary:
          "Announced in January 2007, the iPhone replaced keyboards with a capacitive multi-touch glass screen and ran a full operating system, integrating cellular radio, sensors and a web browser. The App Store (2008) opened it to outside developers, and Google's Android followed. Within a decade the smartphone was the world's main computer, built on low-power ARM chips made by foundries such as TSMC.",
        repliesTo: [
          { id: "eng-moore", note: "Decades of Moore's law put a computer in a phone." },
          { id: "eng-mead-conway", note: "Its custom chips are designed by Apple and made by a foundry." },
          { id: "eng-berners-lee", note: "Brought the full web to mobile devices." },
        ],
      },
      {
        id: "eng-falcon9",
        title: "Reusable Rockets: the Falcon 9 Landing",
        author: "SpaceX",
        year: "2015",
        era: "eng-later",
        tradition: "power",
        tagline: "An orbital booster flies back and lands, and launch costs fall.",
        summary:
          "On 21 December 2015 the first stage of a Falcon 9 rocket returned and landed upright at Cape Canaveral after sending satellites to orbit; boosters were reflown from 2017. Iterating quickly through test failures rather than designing everything in advance, SpaceX cut launch costs sharply and by the 2020s carried most of the world's mass to orbit, including the Starlink constellation.",
        repliesTo: [
          { id: "eng-apollo", note: "Rejects the expendable-rocket model of Apollo-era spaceflight." },
          { id: "eng-agile", note: "Brings software-style rapid iteration to aerospace hardware." },
        ],
      },
      {
        id: "eng-transformer",
        title: "Attention Is All You Need (the Transformer)",
        author: "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Łukasz Kaiser & Illia Polosukhin",
        year: "2017",
        era: "eng-later",
        tradition: "computing",
        tagline: "A neural network built from attention alone, which scales with hardware.",
        summary:
          "Eight Google researchers replaced the recurrent networks used for translation with an architecture based entirely on attention, which relates every word in a sequence to every other and can be trained in parallel on GPUs. The Transformer became the basis of BERT, GPT and nearly all large language models, and of models for images, proteins and code. Scaling it on warehouse-scale clusters produced ChatGPT (2022) and the AI boom.",
        repliesTo: [
          { id: "eng-mapreduce", note: "Depends on the warehouse-scale computing infrastructure built for the web." },
          { id: "eng-moore", note: "Designed for the massively parallel chips that Moore's law delivered." },
        ],
        repliesToExternal: ["Deep learning (AlexNet, 2012) and Bahdanau, Cho and Bengio's attention mechanism (2014)"],
      },
      {
        id: "eng-euv",
        title: "Extreme Ultraviolet Lithography",
        author: "ASML, with Zeiss, Trumpf and the EUV LLC consortium",
        year: "2019",
        era: "eng-later",
        tradition: "electrical",
        tagline: "Light from tin droplets vaporized 50,000 times a second prints the smallest features ever made.",
        summary:
          "After more than two decades of research, ASML's EUV scanners entered volume chip production in 2019. They generate 13.5-nanometre light by hitting tiny droplets of molten tin with a laser tens of thousands of times a second, and focus it with mirrors from Zeiss polished to near-atomic smoothness. Each machine costs well over $150 million, and ASML is the only maker, which made it a central point of the technology rivalry between the United States and China.",
        repliesTo: [
          { id: "eng-moore", note: "Keeps Moore's law going at nanometre scale." },
          { id: "eng-mead-conway", note: "Serves the foundries that make chips for fabless designers." },
        ],
      },
    ],
  });
})();

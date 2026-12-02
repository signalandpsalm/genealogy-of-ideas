(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "science-mathematics",
    name: "History of Science & Mathematics",
    shortName: "Science & Math",
    color: "#0284c7",
    soft: "#e0f2fe",
    subtitle:
      "How mathematical proof, empirical experiment, and scientific revolutions evolved from Greek geometry, Chinese and Indian computation, and Islamic optics to relativity, quantum mechanics, genomics, and AI.",
    emptyIntro:
      "Pick any landmark theorem, treatise, or scientific breakthrough to trace how mathematics, physics, chemistry, biology, and computing built on and overturned one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:science-mathematics",
      progress: "ptree_progress_v1:science-mathematics",
    },
    traditions: [
      { id: "mathematics", label: "Pure Mathematics & Logic", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "physics-astronomy", label: "Physics & Astronomy", color: "#0284c7", soft: "#e0f2fe" },
      { id: "chemistry-earth", label: "Chemistry & Earth Science", color: "#b45309", soft: "#fef3c7" },
      { id: "biology-medicine", label: "Biology & Medicine", color: "#15803d", soft: "#dcfce7" },
      { id: "computing-complexity", label: "Computing, Info & Complexity", color: "#6d28d9", soft: "#ede9fe" },
      { id: "non-western-method", label: "Islamic, Asian & Method", color: "#0f766e", soft: "#ccfbf1" },
    ],
    eras: [
      { id: "sci-antiquity", label: "Greek Proof, Medicine & Cosmology", period: "c. 530 BC – 200 AD", universalEra: "antiquity-roots" },
      { id: "sci-medieval", label: "Chinese, Indian & Islamic Science", period: "1st – 17th c.", universalEra: "medieval" },
      { id: "sci-revolution", label: "The Scientific Revolution", period: "1543 – 1687", universalEra: "early-modern" },
      { id: "sci-enlightenment", label: "Analysis, Chemistry & Deep Time", period: "1735 – 1831", universalEra: "revolution-idealism" },
      { id: "sci-19c", label: "Fields, Evolution & Rigor", period: "1824 – 1900", universalEra: "radical-19c" },
      { id: "sci-20c", label: "Relativity, Quanta, Gödel & DNA", period: "1900 – 1962", universalEra: "twentieth-century" },
      { id: "sci-modern", label: "Complexity, Genomics & AI", period: "1963 – Present", universalEra: "later" },
    ],
    corePath: [
      "sci-pythagoras",
      "sci-euclid",
      "sci-archimedes",
      "sci-al-khwarizmi",
      "sci-ibn-al-haytham",
      "sci-copernicus",
      "sci-galileo",
      "sci-newton-leibniz",
      "sci-lavoisier",
      "sci-gauss",
      "sci-faraday-maxwell",
      "sci-darwin-wallace",
      "sci-einstein",
      "sci-quantum-mechanics",
      "sci-godel",
      "sci-turing-church",
      "sci-dna-double-helix",
      "sci-deep-learning-alphafold",
    ],
    books: [
      // === ERA 1: GREEK PROOF, MEDICINE & COSMOLOGY (7) ===
      {
        id: "sci-pythagoras",
        title: "Pythagorean Harmonics & Incommensurables",
        author: "Pythagoras & the Pythagoreans",
        year: "c. 530 – 450 BC",
        era: "sci-antiquity",
        universalEra: "antiquity-roots",
        tradition: "mathematics",
        tagline: "Number ratios govern musical consonance, and the diagonal of a square proves irrational magnitudes exist.",
        summary:
          "Linking arithmetic ratios to vibrating strings and discovering that √2 cannot be written as a ratio of integers, the Pythagoreans launched deductive mathematics and mathematical physics.",
        repliesTo: [],
      },
      {
        id: "sci-hippocrates",
        title: "Hippocratic Corpus (On the Sacred Disease)",
        author: "Hippocrates of Kos & School",
        year: "c. 400 BC",
        era: "sci-antiquity",
        universalEra: "antiquity-roots",
        tradition: "biology-medicine",
        tagline: "Rejects divine possession: epilepsy and all illnesses have natural, observable physical causes.",
        summary:
          "Replacing temple magic with clinical bedside observation, case histories, and humoral balance, the Hippocratic writers established medicine as a naturalistic craft.",
        repliesTo: [
          {
            id: "sci-pythagoras",
            note: "Adapts Pythagorean balance and harmony of opposites into clinical humoral physiology.",
          },
        ],
      },
      {
        id: "sci-aristotle",
        title: "Physics, Posterior Analytics & History of Animals",
        author: "Aristotle",
        year: "c. 340 – 322 BC",
        era: "sci-antiquity",
        universalEra: "antiquity-roots",
        tradition: "biology-medicine",
        tagline: "Codifies syllogistic demonstration, four causes, geocentric physics, and comparative marine biology.",
        summary:
          "Aristotle built an encyclopedic natural philosophy combining deductive logic with systematic empirical dissection of hundreds of animal species.",
        repliesTo: [
          {
            id: "sci-pythagoras",
            note: "Counters Pythagorean number-ontology by grounding physics in qualitative substances and four causes.",
          },
        ],
      },
      {
        id: "sci-euclid",
        title: "Elements (Stoicheia)",
        author: "Euclid of Alexandria",
        year: "c. 300 BC",
        era: "sci-antiquity",
        universalEra: "antiquity-roots",
        tradition: "mathematics",
        tagline: "Derives 465 propositions of geometry and number theory from five postulates and five common notions.",
        summary:
          "Euclid's axiomatic method—including the proof of infinitely many primes and Eudoxus's theory of proportions—served as the gold standard of mathematical rigor for two millennia.",
        repliesTo: [
          {
            id: "sci-pythagoras",
            note: "Absorbs Pythagorean geometry and the irrationality of √2 into an axiomatic deductive edifice.",
          },
          {
            id: "sci-aristotle",
            note: "Realizes Aristotle's Posterior Analytics ideal of demonstrative science from first principles.",
          },
        ],
      },
      {
        id: "sci-archimedes",
        title: "On Floating Bodies, The Method & Sand Reckoner",
        author: "Archimedes of Syracuse",
        year: "c. 250 – 212 BC",
        era: "sci-antiquity",
        universalEra: "antiquity-roots",
        tradition: "physics-astronomy",
        tagline: "Fuses mechanical equilibrium with exhaustion proofs, prefiguring integral calculus and hydrostatics.",
        summary:
          "Archimedes used levers, centers of gravity, and infinitesimal slicing ('the Method') to compute areas and volumes, then proved them rigorously via Euclid's method of exhaustion.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Extends Euclidean geometry to curved surfaces, hydrostatics, and proto-integral calculus.",
          },
        ],
      },
      {
        id: "sci-ptolemy",
        title: "Almagest (Mathematike Syntaxis)",
        author: "Claudius Ptolemy",
        year: "c. 150 AD",
        era: "sci-antiquity",
        universalEra: "classical-late",
        tradition: "physics-astronomy",
        tagline: "Geocentric epicycles and equants predict planetary longitudes with unprecedented trigonometric precision.",
        summary:
          "Building on Hipparchus's chord tables, Ptolemy created a complete mathematical model of the heavens that remained authoritative across Islamic and European astronomy for 1,400 years.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Applies Euclidean spherical geometry and trigonometric chords to planetary motion.",
          },
          {
            id: "sci-aristotle",
            note: "Preserves Aristotelian geocentrism while prioritizing mathematical prediction ('saving the appearances').",
          },
        ],
      },
      {
        id: "sci-galen",
        title: "On the Natural Faculties & Anatomical Procedures",
        author: "Galen of Pergamon",
        year: "c. 170 AD",
        era: "sci-antiquity",
        universalEra: "classical-late",
        tradition: "biology-medicine",
        tagline: "Synthesizes Hippocratic humors with anatomical vivisection into a millennium-long medical canon.",
        summary:
          "Through animal dissections and physiological experiments on nerves and arteries, Galen mapped organ systems and blood flow within a teleological Aristotelian framework.",
        repliesTo: [
          {
            id: "sci-hippocrates",
            note: "Systematizes Hippocratic humoral pathology with experimental anatomy.",
          },
          {
            id: "sci-aristotle",
            note: "Adopts Aristotelian teleology ('Nature does nothing in vain') to explain organ design.",
          },
        ],
      },

      // === ERA 2: CHINESE, INDIAN & ISLAMIC SCIENCE (7) ===
      {
        id: "sci-nine-chapters",
        title: "The Nine Chapters on the Mathematical Art (Jiuzhang Suanshu)",
        author: "Han Mathematicians & Liu Hui",
        year: "c. 100 BC – 263 AD",
        era: "sci-medieval",
        universalEra: "classical-late",
        tradition: "non-western-method",
        tagline: "Solves linear systems via Gaussian elimination, negative numbers, and Liu Hui's π algorithm.",
        summary:
          "Organized around 246 practical problems in surveying, taxation, and engineering, the Nine Chapters introduced matrix reduction and negative-number arithmetic centuries before Europe.",
        repliesTo: [],
        repliesToExternal: [
          {
            title: "Oracle-bone & counting-rod arithmetic",
            note: "Systematizes centuries of Han and pre-Han practical surveying and decimal rod-calculus.",
          },
        ],
      },
      {
        id: "sci-aryabhata-brahmagupta",
        title: "Āryabhaṭīya & Brāhmasphuṭasiddhānta",
        author: "Āryabhaṭa & Brahmagupta",
        year: "499 / 628 AD",
        era: "sci-medieval",
        universalEra: "early-medieval",
        tradition: "non-western-method",
        tagline: "Codifies decimal place-value zero, rules for negative numbers, sine tables, and Diophantine equations.",
        summary:
          "Āryabhaṭa computed π and modeled Earth's axial rotation, while Brahmagupta gave the first explicit arithmetic rules for zero and negative quantities.",
        repliesTo: [],
        repliesToExternal: [
          {
            title: "Śulba Sūtras & Siddhānta astronomy",
            note: "Formalizes Indian decimal place-value notation, zero, and trigonometric sine tables.",
          },
        ],
      },
      {
        id: "sci-al-khwarizmi",
        title: "Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala",
        author: "Muhammad ibn Musa al-Khwarizmi",
        year: "c. 820 AD",
        era: "sci-medieval",
        universalEra: "early-medieval",
        tradition: "mathematics",
        tagline: "Founds algebra (al-jabr) as an independent discipline and transmits Hindu-Arabic numerals ('algorithm').",
        summary:
          "Working at Baghdad's House of Wisdom, al-Khwarizmi gave general symbolic-rhetorical procedures for linear and quadratic equations and popularized decimal positional arithmetic.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "Transmits Indian decimal numerals and zero into Arabic and ultimately European mathematics.",
          },
          {
            id: "sci-euclid",
            note: "Justifies algebraic balancing rules with Euclidean geometric area proofs.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-ibn-al-haytham",
        title: "Book of Optics (Kitab al-Manazir)",
        author: "Ibn al-Haytham (Alhazen)",
        year: "c. 1021",
        era: "sci-medieval",
        universalEra: "medieval",
        tradition: "non-western-method",
        tagline: "Proves vision occurs by light rays entering the eye using controlled camera-obscura experiments.",
        summary:
          "Refuting Greek extramission theories, Ibn al-Haytham pioneered controlled experimental verification (i'tibar) and geometric optics, profoundly shaping Roger Bacon and Kepler.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Overturns Ptolemy's visual-ray extramission theory through dark-chamber experiments.",
            cross: false,
          },
          {
            id: "sci-euclid",
            note: "Replaces Euclid's geometric ray-from-eye optics with physical intromission of light.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-shen-kuo",
        title: "Dream Pool Essays (Mengxi Bitan)",
        author: "Shen Kuo (沈括)",
        year: "1088",
        era: "sci-medieval",
        universalEra: "medieval",
        tradition: "non-western-method",
        tagline: "Documents magnetic compass declination, fossil-based geological uplift, and movable-type printing.",
        summary:
          "Song polymath Shen Kuo inferred ancient climate shifts from bamboo fossils in dry northern cliffs and distinguished true north from magnetic north.",
        repliesTo: [
          {
            id: "sci-nine-chapters",
            note: "Extends Chinese quantitative mensuration to cartography, optics, and Song-era natural science.",
          },
        ],
      },
      {
        id: "sci-madhava-kerala",
        title: "Infinite Series for π, Sine & Cosine",
        author: "Mādhava of Sangamagrāma & the Kerala School",
        year: "c. 1400 – 1530",
        era: "sci-medieval",
        universalEra: "medieval",
        tradition: "mathematics",
        tagline: "Discovers power-series expansions for π/4, sin x, and cos x two centuries before Gregory and Leibniz.",
        summary:
          "Using clever remainder terms and finite-difference ideas, Mādhava and Nīlakaṇṭha derived convergent infinite series for trigonometric functions and π.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "Pushes Aryabhata's sine tables into infinite-series analysis.",
          },
        ],
      },
      {
        id: "sci-seki-takakazu",
        title: "Wasan: Determinants & Circle Principle (Enri)",
        author: "Seki Takakazu (関孝和)",
        year: "1674 – 1683",
        era: "sci-medieval",
        universalEra: "early-modern",
        tradition: "mathematics",
        tagline: "Independently invents matrix determinants, resultants, and Bernoulli numbers in Edo Japan.",
        summary:
          "Advancing Japanese mathematics (wasan) beyond counting-rod algebra, Seki introduced written symbolic notation for multivariable polynomials and determinants before Leibniz published.",
        repliesTo: [
          {
            id: "sci-nine-chapters",
            note: "Generalizes Chinese counting-rod linear elimination into general determinants and polynomial elimination.",
          },
        ],
      },

      // === ERA 3: THE SCIENTIFIC REVOLUTION (9) ===
      {
        id: "sci-copernicus",
        title: "De revolutionibus orbium coelestium",
        author: "Nicolaus Copernicus",
        year: "1543",
        era: "sci-revolution",
        universalEra: "renaissance-reformation",
        tradition: "physics-astronomy",
        tagline: "Places the Sun at the center of the planetary system, turning Earth into a moving planet.",
        summary:
          "To eliminate Ptolemy's equant and unify planetary retrograde loops, Copernicus proposed a heliocentric cosmos that triggered the Scientific Revolution.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Replaces Ptolemy's Earth-centered equant model with a heliocentric system.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-vesalius",
        title: "De humani corporis fabrica",
        author: "Andreas Vesalius",
        year: "1543",
        era: "sci-revolution",
        universalEra: "renaissance-reformation",
        tradition: "biology-medicine",
        tagline: "Direct human dissection corrects over 200 anatomical errors in Galen's canon.",
        summary:
          "Published the same year as Copernicus's De revolutionibus, Vesalius's richly illustrated atlas established empirical human dissection over textual authority.",
        repliesTo: [
          {
            id: "sci-galen",
            note: "Exposes Galen's reliance on ape and pig anatomy through direct human dissection.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-kepler",
        title: "Astronomia Nova & Harmonices Mundi",
        author: "Johannes Kepler",
        year: "1609 / 1619",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "physics-astronomy",
        tagline: "Discovers planets move in ellipses—not circles—obeying three exact mathematical laws.",
        summary:
          "Using Tycho Brahe's observations of Mars, Kepler abandoned two millennia of circular-orbit dogma and sought physical forces emanating from the Sun.",
        repliesTo: [
          {
            id: "sci-copernicus",
            note: "Replaces Copernican circular epicycles with elliptical orbits and quantitative planetary laws.",
          },
        ],
      },
      {
        id: "sci-bacon",
        title: "Novum Organum",
        author: "Francis Bacon",
        year: "1620",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "non-western-method",
        tagline: "Champions inductive experimental tables and collaborative science to master nature.",
        summary:
          "Warning against 'idols of the mind,' Bacon outlined an inductive method of systematic observation and negative instances to replace sterile scholastic syllogisms.",
        repliesTo: [
          {
            id: "sci-ibn-al-haytham",
            note: "Institutionalizes experimental testing into a programmatic philosophy of scientific method.",
            cross: false,
          },
          {
            id: "sci-aristotle",
            note: "Explicitly challenges Aristotle's deductive Organon with a 'New Organon' of induction.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-harvey",
        title: "De Motu Cordis (On the Motion of the Heart and Blood)",
        author: "William Harvey",
        year: "1628",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "biology-medicine",
        tagline: "Proves quantitatively that the heart is a muscular pump circulating blood in a closed loop.",
        summary:
          "Calculating that the heart pumps far more blood per hour than food could ever supply, Harvey overturned Galenic ebb-and-flow physiology.",
        repliesTo: [
          {
            id: "sci-vesalius",
            note: "Extends Vesalian anatomical observation into quantitative experimental physiology.",
          },
        ],
      },
      {
        id: "sci-galileo",
        title: "Sidereus Nuncius & Two New Sciences",
        author: "Galileo Galilei",
        year: "1610 / 1638",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "physics-astronomy",
        tagline: "Turns the telescope skyward and discovers the law of falling bodies (d ∝ t²) and inertia.",
        summary:
          "Observing Jupiter's moons and Venus's phases, Galileo demolished Aristotelian celestial perfection and mathematized terrestrial kinematics in the 'language of mathematics.'",
        repliesTo: [
          {
            id: "sci-copernicus",
            note: "Supplies telescopic proof for heliocentrism and refutes Aristotelian objections to Earth's motion.",
          },
          {
            id: "sci-archimedes",
            note: "Revives Archimedean mathematical mechanics against qualitative Aristotelian physics.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-descartes-fermat",
        title: "La Géométrie & Analytic Geometry",
        author: "René Descartes & Pierre de Fermat",
        year: "1637",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "mathematics",
        tagline: "Unifies algebra and geometry via coordinate axes, turning curves into equations.",
        summary:
          "Independently, Descartes and Fermat mapped geometric curves onto algebraic equations in (x, y), while Fermat also seeded modern number theory and probability with Pascal.",
        repliesTo: [
          {
            id: "sci-al-khwarizmi",
            note: "Fuses symbolic algebra with coordinate geometry, liberating equations from geometric diagrams.",
            cross: false,
          },
          {
            id: "sci-euclid",
            note: "Translates classical Euclidean loci into algebraic equations.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-boyle-hooke",
        title: "The Sceptical Chymist & Micrographia",
        author: "Robert Boyle & Robert Hooke",
        year: "1661 / 1665",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "chemistry-earth",
        tagline: "Establishes corpuscular chemistry, Boyle's gas law, and the microscopic discovery of biological 'cells.'",
        summary:
          "Pioneering the Royal Society's experimental air-pump and compound microscope, Boyle dismantled the four Aristotelian elements while Hooke revealed cork 'cells' and insect anatomy.",
        repliesTo: [
          {
            id: "sci-bacon",
            note: "Turns Bacon's experimental program into Royal Society laboratory practice.",
          },
          {
            id: "sci-galileo",
            note: "Extends Galilean instrumentation from telescopes to air-pumps and microscopes.",
          },
        ],
      },
      {
        id: "sci-newton-leibniz",
        title: "Principia Mathematica & Calculus",
        author: "Isaac Newton & Gottfried Wilhelm Leibniz",
        year: "1684 – 1687",
        era: "sci-revolution",
        universalEra: "early-modern",
        tradition: "physics-astronomy",
        tagline: "Unifies terrestrial and celestial mechanics via three laws of motion, universal gravitation, and calculus.",
        summary:
          "Newton's Principia derived Kepler's ellipses from an inverse-square gravity law, while Newton (fluxions) and Leibniz (dx/dy differentials) independently created infinitesimal calculus.",
        repliesTo: [
          {
            id: "sci-galileo",
            note: "Synthesizes Galilean inertia and falling bodies into universal laws of motion.",
          },
          {
            id: "sci-kepler",
            note: "Explains Kepler's three empirical planetary laws from inverse-square universal gravitation.",
          },
          {
            id: "sci-descartes-fermat",
            note: "Builds calculus upon Cartesian analytic geometry and Fermat's tangent methods.",
          },
        ],
      },

      // === ERA 4: ANALYSIS, CHEMISTRY & DEEP TIME (7) ===
      {
        id: "sci-linnaeus",
        title: "Systema Naturae",
        author: "Carl Linnaeus",
        year: "1735 / 1758",
        era: "sci-enlightenment",
        universalEra: "early-modern",
        tradition: "biology-medicine",
        tagline: "Establishes binomial nomenclature (Homo sapiens) and nested taxonomic hierarchy.",
        summary:
          "Classifying thousands of plants and animals by shared morphology and genus-species names, Linnaeus gave biology a universal global naming system.",
        repliesTo: [
          {
            id: "sci-boyle-hooke",
            note: "Extends Royal Society natural history into a rigorous global classification grid.",
            cross: false,
          },
          {
            id: "sci-aristotle",
            note: "Replaces Aristotle's unstandardized biological groupings with strict nested binomial taxa.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-euler",
        title: "Introductio in analysin infinitorum & Graph Theory",
        author: "Leonhard Euler",
        year: "1736 / 1748",
        era: "sci-enlightenment",
        universalEra: "early-modern",
        tradition: "mathematics",
        tagline: "Makes functions central to analysis, derives e^(iπ)+1=0, and invents graph theory (Königsberg bridges).",
        summary:
          "Euler unified trigonometry, exponentials, and complex numbers, solved the Basel problem, and founded topology and graph theory.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Transforms Leibnizian calculus into modern function-centered mathematical analysis.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-lavoisier",
        title: "Traité Élémentaire de Chimie",
        author: "Antoine-Laurent & Marie-Anne Lavoisier",
        year: "1789",
        era: "sci-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "chemistry-earth",
        tagline: "Overthrows phlogiston with oxygen combustion, conservation of mass, and modern chemical nomenclature.",
        summary:
          "Weighing reactants in sealed vessels, the Lavoisiers proved combustion combines oxygen and defined elements operationally as substances not yet decomposed.",
        repliesTo: [
          {
            id: "sci-boyle-hooke",
            note: "Fulfills Boyle's break with alchemy by quantifying mass conservation and modern elements.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-hutton-lyell",
        title: "Theory of the Earth & Principles of Geology",
        author: "James Hutton & Charles Lyell",
        year: "1788 / 1830",
        era: "sci-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "chemistry-earth",
        tagline: "Discovers 'deep time' and uniformitarianism: slow erosion and uplift explain Earth's crust.",
        summary:
          "Seeing 'no vestige of a beginning, no prospect of an end' in Siccar Point's unconformity, Hutton and Lyell gave Darwin the vast timescale evolution required.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Applies quantitative physical and chemical processes to Earth's strata and deep history.",
          },
        ],
      },
      {
        id: "sci-gauss",
        title: "Disquisitiones Arithmeticae",
        author: "Carl Friedrich Gauss",
        year: "1801",
        era: "sci-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "mathematics",
        tagline: "Systematizes modular arithmetic, quadratic reciprocity, and intrinsic differential geometry.",
        summary:
          "At 24, Gauss transformed number theory into a unified discipline, later proving the Theorema Egregium that curvature belongs to a surface itself—laying the path to curved spacetime.",
        repliesTo: [
          {
            id: "sci-euler",
            note: "Proves conjectures of Euler and Fermat with rigorous modular congruences.",
          },
          {
            id: "sci-euclid",
            note: "Privately discovers non-Euclidean geometry and intrinsic surface curvature.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-dalton",
        title: "A New System of Chemical Philosophy",
        author: "John Dalton",
        year: "1808",
        era: "sci-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "chemistry-earth",
        tagline: "Revives atomism quantitatively: each element consists of atoms with characteristic relative weights.",
        summary:
          "Explaining fixed-proportion combining ratios in gases and oxides, Dalton turned speculative ancient atomism into a testable chemical bookkeeping system.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Explains Lavoisier's mass conservation and fixed proportions via discrete atomic weights.",
          },
        ],
      },
      {
        id: "sci-laplace-fourier",
        title: "Mécanique Céleste & Analytic Theory of Heat",
        author: "Pierre-Simon Laplace & Joseph Fourier",
        year: "1799 / 1822",
        era: "sci-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "physics-astronomy",
        tagline: "Perfects Newtonian determinism and probability while Fourier series decompose any wave into sines.",
        summary:
          "Laplace showed planetary perturbations stabilize over time and formalized Bayesian probability; Fourier modeled heat flow by representing arbitrary functions as trigonometric sums.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Extends Newtonian mechanics to solar-system stability and partial differential equations.",
            cross: false,
          },
          {
            id: "sci-euler",
            note: "Expands Euler's trigonometric series into Fourier analysis of heat and waves.",
          },
        ],
      },

      // === ERA 5: FIELDS, EVOLUTION & RIGOR (10) ===
      {
        id: "sci-faraday-maxwell",
        title: "Experimental Researches & Treatise on Electricity and Magnetism",
        author: "Michael Faraday & James Clerk Maxwell",
        year: "1831 / 1873",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "physics-astronomy",
        tagline: "Replaces action-at-a-distance with physical fields, proving light is an electromagnetic wave.",
        summary:
          "Faraday's lines of force and electromagnetic induction were translated by Maxwell into four field equations unifying electricity, magnetism, and optics.",
        repliesTo: [
          {
            id: "sci-laplace-fourier",
            note: "Shifts physics from Newtonian action-at-a-distance particles to continuous vector fields.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-lobachevsky-riemann",
        title: "Non-Euclidean & Riemannian Geometry",
        author: "Nikolai Lobachevsky, János Bolyai & Bernhard Riemann",
        year: "1829 / 1854",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "mathematics",
        tagline: "Drops Euclid's parallel postulate and generalizes geometry to n-dimensional curved manifolds.",
        summary:
          "Showing consistent hyperbolic spaces exist without Euclid's fifth postulate, Riemann then defined metric tensors on curved manifolds—the mathematical bedrock of general relativity.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Generalizes Gauss's intrinsic surface curvature to curved manifolds of arbitrary dimension.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-galois",
        title: "Galois Theory & Group Symmetry",
        author: "Évariste Galois",
        year: "1832 / 1846",
        era: "sci-19c",
        universalEra: "revolution-idealism",
        tradition: "mathematics",
        tagline: "Proves quintic equations lack radical formulas by inventing group theory and symmetry.",
        summary:
          "Written on the eve of his fatal duel, Galois's memoir shifted algebra from solving specific equations to studying abstract group symmetries and field extensions.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Generalizes Gauss's cyclotomic equation methods into abstract group theory.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-carnot-boltzmann",
        title: "Thermodynamics & Statistical Mechanics (S = k log W)",
        author: "Sadi Carnot, Rudolf Clausius & Ludwig Boltzmann",
        year: "1824 / 1865 / 1877",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "physics-astronomy",
        tagline: "Introduces entropy, the arrow of time, and probability as the micro-origin of heat.",
        summary:
          "Tracing heat-engine efficiency limits, Clausius coined entropy while Boltzmann derived the Second Law statistically from molecular microstates.",
        repliesTo: [
          {
            id: "sci-laplace-fourier",
            note: "Explains Fourier's irreversible heat flow via statistical mechanics and entropy.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-darwin-wallace",
        title: "On the Origin of Species",
        author: "Charles Darwin & Alfred Russel Wallace",
        year: "1858 / 1859",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "biology-medicine",
        tagline: "Explains biological adaptation and common descent without teleology through natural selection.",
        summary:
          "Synthesizing Galapagos biogeography, Malthusian population pressure, and Lyell's deep time, Darwin and Wallace showed heritable variation plus differential survival drives all life's diversity.",
        repliesTo: [
          {
            id: "sci-hutton-lyell",
            note: "Relies on Lyell's uniformitarian deep time for gradual natural selection to operate.",
            cross: false,
          },
          {
            id: "sci-linnaeus",
            note: "Reinterprets Linnaeus's nested hierarchy as a literal branching tree of common descent.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-pasteur-koch",
        title: "Germ Theory of Disease & Koch's Postulates",
        author: "Louis Pasteur & Robert Koch",
        year: "1861 / 1876",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "biology-medicine",
        tagline: "Refutes spontaneous generation and proves specific microbes cause specific infectious diseases.",
        summary:
          "Pasteur's swan-neck flasks and vaccines paired with Koch's pure-culture postulates to transform surgery, sanitation, and modern medicine.",
        repliesTo: [
          {
            id: "sci-darwin-wallace",
            note: "Extends evolutionary continuity by refuting spontaneous generation of microbes.",
          },
          {
            id: "sci-harvey",
            note: "Joins Harvey's experimental physiology with microbiology to ground modern medicine.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-mendel",
        title: "Experiments on Plant Hybridization",
        author: "Gregor Mendel",
        year: "1866",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "biology-medicine",
        tagline: "Discovers discrete particulate inheritance (genes) obeying statistical laws of segregation.",
        summary:
          "Crossing 28,000 pea plants, Mendel solved Darwin's biggest puzzle—showing traits do not blend away, but pass on as discrete dominant and recessive factors.",
        repliesTo: [
          {
            id: "sci-darwin-wallace",
            note: "Supplies the missing particulate mechanism of heredity needed to sustain natural selection.",
          },
        ],
      },
      {
        id: "sci-mendeleev",
        title: "The Periodic Table of Elements",
        author: "Dmitri Mendeleev",
        year: "1869",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "chemistry-earth",
        tagline: "Arranges elements by atomic weight and valence, boldly leaving gaps to predict undiscovered elements.",
        summary:
          "Mendeleev's periodic law predicted the exact properties of gallium, scandium, and germanium before their discovery, turning chemistry into a predictive science.",
        repliesTo: [
          {
            id: "sci-dalton",
            note: "Organizes Dalton's atomic weights into recurring periodic chemical families.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-cantor-frege",
        title: "Set Theory & Begriffsschrift (Foundations of Logic)",
        author: "Georg Cantor & Gottlob Frege",
        year: "1874 / 1879",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "mathematics",
        tagline: "Proves infinities come in different sizes (diagonal argument) and creates modern predicate logic.",
        summary:
          "Cantor showed real numbers outnumber integers, while Frege invented quantifiers and formal proof to reduce arithmetic to pure logic.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Defies Gauss's warning against 'completed infinities' by building transfinite set theory.",
            cross: false,
          },
          {
            id: "sci-galois",
            note: "Extends abstract structural rigor from algebraic groups to sets and formal logic.",
          },
        ],
      },
      {
        id: "sci-poincare-hilbert",
        title: "Topology, Chaos & Hilbert's 23 Problems",
        author: "Henri Poincaré & David Hilbert",
        year: "1890 / 1900",
        era: "sci-19c",
        universalEra: "radical-19c",
        tradition: "mathematics",
        tagline: "Discovers sensitive dependence in the three-body problem while Hilbert sets the 20th-century axiomatic agenda.",
        summary:
          "Poincaré founded algebraic topology and deterministic chaos; Hilbert axiomatized geometry and challenged mathematicians to prove mathematics complete and consistent.",
        repliesTo: [
          {
            id: "sci-lobachevsky-riemann",
            note: "Advances geometric manifolds into algebraic topology and Hilbert's foundations of geometry.",
          },
          {
            id: "sci-cantor-frege",
            note: "Adopts Cantorian set theory as the formalist bedrock ('Cantor's paradise').",
          },
        ],
      },

      // === ERA 6: RELATIVITY, QUANTA, GÖDEL & DNA (10) ===
      {
        id: "sci-einstein",
        title: "Special & General Relativity (Annus Mirabilis & 1915)",
        author: "Albert Einstein",
        year: "1905 / 1915",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "physics-astronomy",
        tagline: "Unifies space and time via constant light speed, then explains gravity as curved spacetime.",
        summary:
          "Resolving Maxwell-Newton clashes, Einstein replaced absolute space and Newtonian force with E = mc² and gravitational field equations on a Riemannian spacetime manifold.",
        repliesTo: [
          {
            id: "sci-faraday-maxwell",
            note: "Elevates the constancy of Maxwell's speed of light into a universal principle of spacetime.",
            cross: false,
          },
          {
            id: "sci-lobachevsky-riemann",
            note: "Uses Riemannian curved-manifold geometry as the physical fabric of gravitation.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-noether",
        title: "Noether's Theorem & Abstract Algebra",
        author: "Emmy Noether",
        year: "1918 / 1921",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "mathematics",
        tagline: "Every differentiable symmetry of nature corresponds to an exact conservation law.",
        summary:
          "Noether proved conservation of energy, momentum, and charge flow directly from spacetime and gauge symmetries, while also founding modern ring and ideal theory.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Solves energy-conservation puzzles in Einstein's general relativity via symmetry invariance.",
          },
          {
            id: "sci-galois",
            note: "Elevates Galois's symmetry groups into the deepest organizing principle of physics and algebra.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-quantum-mechanics",
        title: "Quantum Mechanics (Planck, Bohr, Heisenberg, Schrödinger, Dirac)",
        author: "Max Planck, Niels Bohr, Werner Heisenberg, Erwin Schrödinger & Paul Dirac",
        year: "1900 / 1925–1928",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "physics-astronomy",
        tagline: "Replaces classical determinism with quantized energy, wavefunctions, uncertainty, and antimatter.",
        summary:
          "Starting from Planck's blackbody quanta and Einstein's photons, quantum mechanics rebuilt atomic physics and chemistry around probability amplitudes and non-commuting observables.",
        repliesTo: [
          {
            id: "sci-carnot-boltzmann",
            note: "Resolves blackbody radiation paradoxes born at the intersection of thermodynamics and electromagnetism.",
            cross: false,
          },
          {
            id: "sci-einstein",
            note: "Extends Einstein's light-quantum hypothesis while clashing with him over indeterminism.",
          },
        ],
      },
      {
        id: "sci-godel",
        title: "On Formally Undecidable Propositions (Incompleteness Theorems)",
        author: "Kurt Gödel",
        year: "1931",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "mathematics",
        tagline: "Any consistent formal system strong enough for arithmetic contains true statements it cannot prove.",
        summary:
          "Encoding logic inside arithmetic via Gödel numbering, Gödel shattered Hilbert's dream of a complete, self-verifying axiomatic foundation for all mathematics.",
        repliesTo: [
          {
            id: "sci-cantor-frege",
            note: "Adapts Cantorian diagonalization into self-referential arithmetical sentences.",
            cross: false,
          },
          {
            id: "sci-poincare-hilbert",
            note: "Refutes Hilbert's formalist completeness program from within.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-modern-synthesis",
        title: "The Modern Evolutionary Synthesis",
        author: "Ronald Fisher, J. B. S. Haldane, Sewall Wright & Theodosius Dobzhansky",
        year: "1930 / 1937",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "biology-medicine",
        tagline: "Fuses Darwinian natural selection with Mendelian genetics through population mathematics.",
        summary:
          "Modeling gene frequencies, drift, and mutation mathematically, the Modern Synthesis proved microevolutionary Mendelian genetics accounts for macroevolutionary adaptation.",
        repliesTo: [
          {
            id: "sci-darwin-wallace",
            note: "Places Darwinian natural selection on a rigorous statistical foundation.",
            cross: false,
          },
          {
            id: "sci-mendel",
            note: "Reconciles discrete Mendelian genetics with continuous Darwinian variation.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-turing-church",
        title: "On Computable Numbers & Lambda Calculus",
        author: "Alan Turing & Alonzo Church",
        year: "1936",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "computing-complexity",
        tagline: "Defines effective computation via the universal Turing machine and proves the Halting Problem unsolvable.",
        summary:
          "Answering Hilbert's Entscheidungsproblem negatively, Turing and Church independently formalized algorithms—creating the theoretical blueprint for stored-program computers.",
        repliesTo: [
          {
            id: "sci-godel",
            note: "Translates Gödelian undecidability into the impossibility of a general halting oracle.",
          },
        ],
      },
      {
        id: "sci-shannon-info",
        title: "A Mathematical Theory of Communication",
        author: "Claude E. Shannon",
        year: "1948",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "computing-complexity",
        tagline: "Quantifies information in bits (entropy) and proves error-free transmission up to channel capacity.",
        summary:
          "Separating information from semantic meaning, Shannon unified digital switching circuits, data compression, and noisy-channel coding.",
        repliesTo: [
          {
            id: "sci-turing-church",
            note: "Operationalizes discrete symbolic computation into statistical signal transmission.",
          },
          {
            id: "sci-carnot-boltzmann",
            note: "Adopts Boltzmann's statistical entropy formula H = −Σ p log p for information uncertainty.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-dna-double-helix",
        title: "Molecular Structure of Nucleic Acids (DNA Double Helix)",
        author: "Rosalind Franklin, Maurice Wilkins, James Watson & Francis Crick",
        year: "1953",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "biology-medicine",
        tagline: "Base-paired double-helix structure immediately reveals how genetic information copies itself.",
        summary:
          "Built on Rosalind Franklin's Photo 51 X-ray diffraction and Chargaff's ratios, the DNA model inaugurated molecular biology and the genetic code.",
        repliesTo: [
          {
            id: "sci-modern-synthesis",
            note: "Identifies the physical molecular substrate behind abstract Mendelian-Darwinian genes.",
          },
          {
            id: "sci-mendeleev",
            note: "Applies structural chemical bonding to explain biological heredity.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-grothendieck",
        title: "Éléments de géométrie algébrique (Schemes & Topos Theory)",
        author: "Alexander Grothendieck",
        year: "1960 – 1967",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "mathematics",
        tagline: "Rebuilds algebraic geometry around category theory, sheaves, and schemes, unifying number theory and topology.",
        summary:
          "Abstracting spaces into functors and sheaves, Grothendieck's framework solved the Weil conjectures and reshaped pure mathematics.",
        repliesTo: [
          {
            id: "sci-noether",
            note: "Turns Noether's commutative rings into geometric spaces ('schemes').",
          },
          {
            id: "sci-poincare-hilbert",
            note: "Lifts Poincaré's topology into cohomological machinery for arithmetic.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-popper-kuhn",
        title: "Logic of Scientific Discovery & Structure of Scientific Revolutions",
        author: "Karl Popper & Thomas S. Kuhn",
        year: "1934 / 1962",
        era: "sci-20c",
        universalEra: "twentieth-century",
        tradition: "non-western-method",
        tagline: "Falsifiability versus paradigm shifts: how science actually tests and overturns worldviews.",
        summary:
          "Inspired by Einstein's eclipse test, Popper defined science by bold falsifiable conjectures; Kuhn replied that normal science works within paradigms until anomalies trigger revolutions.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Takes Einstein's overthrow of Newton as the prime case study of scientific demarcation and revolution.",
          },
          {
            id: "sci-bacon",
            note: "Dismantles Baconian naive inductivism with falsificationism and historical paradigm shifts.",
            cross: true,
          },
        ],
      },

      // === ERA 7: COMPLEXITY, GENOMICS & AI (6) ===
      {
        id: "sci-plate-tectonics",
        title: "Plate Tectonics & Continental Drift",
        author: "Alfred Wegener, Marie Tharp, Harry Hess & Tuzo Wilson",
        year: "1912 / 1963 – 1968",
        era: "sci-modern",
        universalEra: "twentieth-century",
        tradition: "chemistry-earth",
        tagline: "Seafloor spreading and lithospheric plates unify earthquakes, volcanoes, and continental drift.",
        summary:
          "Validated by Marie Tharp's ocean-floor rift maps and magnetic-stripe reversals, plate tectonics completed a Kuhnian revolution in Earth sciences.",
        repliesTo: [
          {
            id: "sci-popper-kuhn",
            note: "Serves as a textbook 20th-century paradigm shift overturning fixed-continent geology.",
            cross: false,
          },
          {
            id: "sci-hutton-lyell",
            note: "Supplies the global horizontal engine behind Lyell's vertical crustal uplift.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-standard-model",
        title: "The Standard Model of Particle Physics & QED",
        author: "Richard Feynman, Murray Gell-Mann, Steven Weinberg & Abdus Salam",
        year: "1948 / 1964 – 1973",
        era: "sci-modern",
        universalEra: "twentieth-century",
        tradition: "physics-astronomy",
        tagline: "Gauge symmetries unite electromagnetism, the weak force, and quarks into one quantum field theory.",
        summary:
          "Renormalized quantum field theory and SU(3)×SU(2)×U(1) gauge symmetry predicted the W/Z bosons, top quark, and Higgs boson with astonishing precision.",
        repliesTo: [
          {
            id: "sci-quantum-mechanics",
            note: "Relativizes quantum mechanics into quantized fields and Feynman diagrams.",
            cross: false,
          },
          {
            id: "sci-noether",
            note: "Uses local gauge symmetries—direct heirs of Noether's theorem—to generate fundamental forces.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-chaos-fractals",
        title: "Deterministic Chaos, Fractals & Computational Complexity (P vs NP)",
        author: "Edward Lorenz, Benoit Mandelbrot & Stephen Cook",
        year: "1963 / 1971 / 1975",
        era: "sci-modern",
        universalEra: "later",
        tradition: "computing-complexity",
        tagline: "Simple equations generate unpredictable chaos, self-similar fractals, and intractable NP-complete problems.",
        summary:
          "Lorenz's butterfly attractor, Mandelbrot's fractal geometry, and Cook's NP-completeness proved that deterministic laws do not imply easy long-range prediction.",
        repliesTo: [
          {
            id: "sci-turing-church",
            note: "Refines computability into time-complexity classes (P vs NP) and computational irreducibility.",
            cross: false,
          },
          {
            id: "sci-poincare-hilbert",
            note: "Revives Poincaré's three-body chaos with digital simulation and fractal geometry.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-wiles-perelman",
        title: "Fermat's Last Theorem & the Poincaré Conjecture",
        author: "Andrew Wiles & Grigori Perelman",
        year: "1995 / 2003",
        era: "sci-modern",
        universalEra: "later",
        tradition: "mathematics",
        tagline: "Resolves centuries-old pillars of number theory and 3-manifold topology via modularity and Ricci flow.",
        summary:
          "Wiles proved Fermat's Last Theorem by linking elliptic curves to modular forms; Perelman used Hamilton's Ricci flow with surgery to prove Poincaré's century-old conjecture.",
        repliesTo: [
          {
            id: "sci-grothendieck",
            note: "Deploys modern scheme-theoretic and Galois-representation tools descended from Grothendieck.",
            cross: false,
          },
          {
            id: "sci-poincare-hilbert",
            note: "Settles Poincaré's 1904 topological conjecture using geometric analysis.",
            cross: true,
          },
        ],
      },
      {
        id: "sci-crispr-genomics",
        title: "Human Genome Project & CRISPR-Cas9 Gene Editing",
        author: "International Consortium, Jennifer Doudna & Emmanuelle Charpentier",
        year: "2003 / 2012",
        era: "sci-modern",
        universalEra: "later",
        tradition: "biology-medicine",
        tagline: "Reads the three-billion-letter human genome and turns bacterial immunity into programmable DNA editing.",
        summary:
          "Moving biology from reading DNA sequences to writing them with RNA-guided Cas9 scissors, genomics fused molecular biology with high-throughput computation.",
        repliesTo: [
          {
            id: "sci-dna-double-helix",
            note: "Advances Watson-Crick-Franklin's base-pairing code from structure to programmable genome editing.",
            cross: false,
          },
        ],
      },
      {
        id: "sci-deep-learning-alphafold",
        title: "Deep Learning & AlphaFold Protein Structure Prediction",
        author: "Geoffrey Hinton, Yann LeCun, Demis Hassabis & John Jumper",
        year: "2012 / 2020 – 2024",
        era: "sci-modern",
        universalEra: "later",
        tradition: "computing-complexity",
        tagline: "Neural networks solve the 50-year protein-folding problem, turning AI into a primary engine of scientific discovery.",
        summary:
          "Scaling backpropagation and attention architectures onto biological sequence data, AlphaFold predicted 200+ million protein structures, inaugurating AI-accelerated science.",
        repliesTo: [
          {
            id: "sci-shannon-info",
            note: "Scales statistical information processing and cross-entropy optimization into deep neural models.",
            cross: false,
          },
          {
            id: "sci-dna-double-helix",
            note: "Bridges 1D genetic/amino-acid sequences to 3D molecular protein folding.",
            cross: false,
          },
        ],
      },
    ],
  });
})();

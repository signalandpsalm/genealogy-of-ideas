(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "mathematics",
    name: "Mathematics & Statistics",
    shortName: "Mathematics",
    color: "#1e3a8a",
    soft: "#dbeafe",
    subtitle: "How proof, number, space and chance were understood, from Babylonian tables and Euclid to probability, set theory, incompleteness and modern geometry.",
    emptyIntro: "Pick a theorem, treatise or method to see which problem it inherited and what later mathematics did with it.",
    storageKeys: {
      books: "ptree_custom_books_v1:mathematics",
      progress: "ptree_progress_v1:mathematics"
    },
    traditions: [
      {
        id: "number-algebra",
        label: "Number & Algebra",
        color: "#1d4ed8",
        soft: "#dbeafe"
      },
      {
        id: "geometry-topology",
        label: "Geometry & Topology",
        color: "#0f766e",
        soft: "#ccfbf1"
      },
      {
        id: "analysis",
        label: "Analysis & Calculus",
        color: "#b45309",
        soft: "#fef3c7"
      },
      {
        id: "foundations",
        label: "Foundations & Computation",
        color: "#6d28d9",
        soft: "#ede9fe"
      },
      {
        id: "probability-statistics",
        label: "Probability & Statistics",
        color: "#be123c",
        soft: "#ffe4e6"
      }
    ],
    eras: [
      {
        id: "math-antiquity-roots",
        label: "Ancient Foundations",
        period: "to c. 100 BC",
        universalEra: "antiquity-roots"
      },
      {
        id: "math-classical-late",
        label: "Han, Rome & Late Antiquity",
        period: "c. 100 BC – 524 AD",
        universalEra: "classical-late"
      },
      {
        id: "math-early-medieval",
        label: "India, Tang & the Abbasid World",
        period: "524 – 900",
        universalEra: "early-medieval"
      },
      {
        id: "math-medieval",
        label: "Medieval Learning",
        period: "900 – 1450",
        universalEra: "medieval"
      },
      {
        id: "math-renaissance-reformation",
        label: "Renaissance",
        period: "1450 – 1620",
        universalEra: "renaissance-reformation"
      },
      {
        id: "math-early-modern",
        label: "The Scientific Revolution",
        period: "1620 – 1775",
        universalEra: "early-modern"
      },
      {
        id: "math-revolution-idealism",
        label: "Enlightenment & Revolution",
        period: "1775 – 1840",
        universalEra: "revolution-idealism"
      },
      {
        id: "math-radical-19c",
        label: "The 19th Century",
        period: "1840 – 1899",
        universalEra: "radical-19c"
      },
      {
        id: "math-twentieth-century",
        label: "The 20th Century",
        period: "1900 – 1989",
        universalEra: "twentieth-century"
      },
      {
        id: "math-later",
        label: "Since 1990",
        period: "1990 – Present",
        universalEra: "later"
      }
    ],
    corePath: [
      "math-old-babylonian",
      "sci-euclid",
      "sci-nine-chapters",
      "sci-al-khwarizmi",
      "sci-descartes-fermat",
      "math-pascal-fermat",
      "sci-euler",
      "sci-gauss",
      "sci-lobachevsky-riemann",
      "sci-cantor-frege",
      "sci-noether",
      "sci-godel"
    ],
    books: [
      {
        id: "math-old-babylonian",
        title: "Plimpton 322, YBC 7289 and the scribal problem texts",
        author: "Old Babylonian scribes",
        year: "c. 1800 – 1600 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "number-algebra",
        tagline: "Clay tablets solve quadratic problems, list Pythagorean triples and give the square root of 2 to about six decimal places.",
        summary: "Scribal schools taught reckoning in base 60 with tables of reciprocals and worked problems. The purpose of Plimpton 322 is still debated; many historians now read it as a teacher's aid rather than research in number theory.",
        repliesTo: []
      },
      {
        id: "math-rhind",
        title: "The Rhind Mathematical Papyrus",
        author: "Ahmes (scribe)",
        year: "c. 1550 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "number-algebra",
        tagline: "An Egyptian scribe's collection of 80-odd worked problems on fractions, areas, volumes and the sharing of bread and beer.",
        summary: "Ahmes says he copied an older text. It works with sums of unit fractions and finds the area of a circle by a rule equivalent to taking pi as about 3.16.",
        repliesTo: []
      },
      {
        id: "math-sulba-sutras",
        title: "The Śulba Sūtras",
        author: "Baudhāyana, Āpastamba, Kātyāyana & others",
        year: "c. 800 – 200 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "geometry-topology",
        tagline: "Rules for laying out Vedic fire altars with cords, including a general statement of the Pythagorean theorem.",
        summary: "The texts show how to turn one figure into another of equal area and give a close approximation to the square root of 2. They state rules for ritual builders rather than proofs.",
        repliesTo: []
      },
      {
        id: "sci-pythagoras",
        title: "Pythagorean Harmonics & Incommensurables",
        author: "Pythagoras & the Pythagoreans",
        year: "c. 530 – 450 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "number-algebra",
        tagline: "Number ratios govern musical consonance, and the diagonal of a square proves irrational magnitudes exist.",
        summary: "The school linked musical intervals to ratios of whole numbers. Later Greek writers credit Pythagoreans with finding that √2 cannot be written as such a ratio, though the discoverer and date are uncertain.",
        repliesTo: [
          {
            id: "math-old-babylonian",
            note: "The right-triangle relation was known in Mesopotamia more than a thousand years earlier; ancient stories of Pythagoras studying there cannot be confirmed.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "sci-euclid",
        title: "Elements (Stoicheia)",
        author: "Euclid of Alexandria",
        year: "c. 300 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "geometry-topology",
        tagline: "Derives 465 propositions of geometry and number theory from five postulates and five common notions.",
        summary: "Euclid's axiomatic method—including the proof of infinitely many primes and Eudoxus's theory of proportions—served as the gold standard of mathematical rigor for two millennia.",
        repliesTo: [
          {
            id: "sci-pythagoras",
            note: "Gathers results on numbers and incommensurable lines that ancient writers ascribe to the Pythagoreans into one deductive order.",
            cross: false
          },
          {
            id: "math-rhind",
            note: "Greek writers traced geometry to Egypt, but the Elements replaces worked cases with general proofs; direct use of Egyptian texts is not documented.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "math-apollonius",
        title: "Conics",
        author: "Apollonius of Perga",
        year: "c. 200 BC",
        era: "math-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "geometry-topology",
        tagline: "Derives the ellipse, parabola and hyperbola from one double cone and gives the curves the names still used.",
        summary: "Eight books, of which seven survive (four in Greek, three only in Arabic), treat tangents, diameters and the shortest lines to a conic.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Builds on the deductive method of the Elements and says that Euclid's treatment of one conic locus problem was incomplete.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-nine-chapters",
        title: "The Nine Chapters on the Mathematical Art (Jiuzhang Suanshu)",
        author: "Han Mathematicians & Liu Hui",
        year: "c. 100 BC – 263 AD",
        era: "math-classical-late",
        universalEra: "classical-late",
        tradition: "number-algebra",
        tagline: "Solves linear systems via Gaussian elimination, negative numbers, and Liu Hui's π algorithm.",
        summary: "Organized around 246 practical problems in surveying, taxation, and engineering, the Nine Chapters introduced matrix reduction and negative-number arithmetic centuries before Europe.",
        repliesTo: [],
        repliesToExternal: [
          "Counting-rod arithmetic, and earlier bamboo texts such as the Suan shu shu (c. 186 BC)"
        ]
      },
      {
        id: "math-diophantus",
        title: "Arithmetica",
        author: "Diophantus of Alexandria",
        year: "c. 250",
        era: "math-classical-late",
        universalEra: "classical-late",
        tradition: "number-algebra",
        tagline: "A collection of problems asking for rational solutions of equations, written with an abbreviated notation for the unknown and its powers.",
        summary: "Of thirteen books, six survive in Greek and four more were found in an Arabic translation in the twentieth century. Diophantus solves particular numerical cases by methods that often generalise.",
        repliesTo: [
          {
            id: "math-old-babylonian",
            note: "Shares many problem types with the Babylonian scribal tradition; historians suspect continuity, but no direct route is documented.",
            cross: false,
            kind: "parallel"
          },
          {
            id: "sci-euclid",
            note: "Treats numbers through problems and equations, unlike the geometric number theory of Euclid's Books VII to IX.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-hypatia",
        title: "The Alexandrian Editions and Commentaries",
        author: "Theon of Alexandria & Hypatia",
        year: "c. 360 – 415",
        era: "math-classical-late",
        universalEra: "classical-late",
        tradition: "geometry-topology",
        tagline: "Father and daughter edited, corrected and taught the Greek mathematical classics at the end of antiquity.",
        summary: "Theon's edition of the Elements was the basis of nearly all later copies. Hypatia is credited with commentaries on Diophantus and Apollonius, now lost, and with work on the text of the Almagest.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Theon's revised text of the Elements became the version from which almost all surviving manuscripts descend.",
            cross: false,
            kind: "reception"
          },
          {
            id: "math-diophantus",
            note: "The Suda reports that Hypatia wrote a commentary on Diophantus; it does not survive.",
            cross: false,
            kind: "reception"
          },
          {
            id: "math-apollonius",
            note: "The same source credits her with a commentary on the Conics.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "sci-aryabhata-brahmagupta",
        title: "Āryabhaṭīya & Brāhmasphuṭasiddhānta",
        author: "Āryabhaṭa & Brahmagupta",
        year: "499 / 628 AD",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "Sets out place-value calculation, tables of sines, indeterminate equations and rules for zero and negative numbers.",
        summary: "Āryabhaṭa computed π and modeled Earth's axial rotation, while Brahmagupta gave the first explicit arithmetic rules for zero and negative quantities.",
        repliesTo: [
          {
            id: "math-sulba-sutras",
            note: "Continues an Indian tradition of rules in short verses; the older altar geometry already used the Pythagorean theorem.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Siddhānta astronomy with Greek elements"
        ]
      },
      {
        id: "math-ten-canons",
        title: "The Ten Computational Canons (Suanjing shi shu)",
        author: "Li Chunfeng and colleagues",
        year: "656",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "The Tang court fixes and annotates a set of older mathematical texts as the syllabus for its state mathematics school.",
        summary: "Li Chunfeng's team edited the Nine Chapters, the Zhoubi, Master Sun's Mathematical Classic and others. Master Sun's book holds the earliest known remainder problem of the kind now called the Chinese remainder theorem.",
        repliesTo: [
          {
            id: "sci-nine-chapters",
            note: "Makes the Nine Chapters with Liu Hui's commentary a set text and adds further explanations, including Zu Geng's volume of the sphere.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "math-alcuin",
        title: "Propositiones ad acuendos juvenes (Problems to Sharpen the Young)",
        author: "Alcuin of York (attributed)",
        year: "c. 800",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "The oldest known Latin collection of recreational problems, including the wolf, goat and cabbage crossing a river.",
        summary: "About fifty short puzzles with answers circulated in Carolingian schools. The attribution to Alcuin is probable but not certain.",
        repliesTo: [],
        repliesToExternal: [
          "Roman surveying manuals and older riddle traditions"
        ]
      },
      {
        id: "sci-al-khwarizmi",
        title: "Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala",
        author: "Muhammad ibn Musa al-Khwarizmi",
        year: "c. 820 AD",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "Founds algebra (al-jabr) as an independent discipline and transmits Hindu-Arabic numerals ('algorithm').",
        summary: "Working in Baghdad under al-Maʾmūn, al-Khwārizmī gave general procedures in words for linear and quadratic equations. His separate book on Indian reckoning spread decimal arithmetic, and its Latin title gave the word algorithm.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "His book on Hindu reckoning explains the Indian decimal numerals and zero to Arabic readers.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "sci-euclid",
            note: "Justifies his rules with geometric figures; historians debate how much these owe to Euclid.",
            cross: false
          },
          {
            id: "math-old-babylonian",
            note: "His cut-and-paste proofs resemble Babylonian procedures; a practical surveyors' tradition may link them.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "math-mahavira",
        title: "Gaṇitasārasaṅgraha (Compendium of the Essence of Mathematics)",
        author: "Mahāvīra",
        year: "c. 850",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "A Jain scholar in southern India writes a textbook devoted to mathematics alone, separate from astronomy.",
        summary: "It covers fractions, combinations, equations and measurement, gives a general rule for the number of combinations, and says that a negative number has no square root.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "Extends and corrects the arithmetic of Brahmagupta, including a different (also mistaken) rule for division by zero.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-thabit",
        title: "On Amicable Numbers and the Revision of Euclid",
        author: "Thābit ibn Qurra",
        year: "c. 870 – 901",
        era: "math-early-medieval",
        universalEra: "early-medieval",
        tradition: "number-algebra",
        tagline: "Gives the first general rule for finding pairs of amicable numbers and puts Greek geometry into accurate Arabic.",
        summary: "Working in Baghdad, Thābit revised Isḥāq ibn Ḥunayn's translation of the Elements, translated Archimedes and Apollonius, and wrote two attempted proofs of the parallel postulate.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Revises the Arabic Elements, extends its number theory to amicable numbers, and tries to prove its parallel postulate.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-al-khwarizmi",
            note: "Proves the rules for quadratic equations directly from propositions in Euclid instead of from cut-and-paste figures.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-apollonius",
            note: "His translation preserves Books V to VII of the Conics, which are lost in Greek.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "math-al-karaji",
        title: "Al-Fakhrī and The Dazzling Book on Algebra",
        author: "al-Karajī & al-Samawʾal",
        year: "c. 1010 – 1150",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "number-algebra",
        tagline: "Frees algebra from geometry by calculating with powers of the unknown as if they were numbers.",
        summary: "Al-Karajī worked out the arithmetic of polynomials and the triangle of binomial coefficients. Al-Samawʾal, who preserved that triangle, added negative powers and long division of polynomials.",
        repliesTo: [
          {
            id: "sci-al-khwarizmi",
            note: "Extends the algebra of quadratics, by way of Abū Kāmil, to an arithmetic of any powers of the unknown.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-diophantus",
            note: "Takes problems and methods from the Arabic translation of the Arithmetica.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "math-khayyam",
        title: "Treatise on Algebra & Commentary on the Difficulties of Euclid",
        author: "ʿUmar Khayyām",
        year: "c. 1070 – 1077",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "number-algebra",
        tagline: "Classifies the cubic equations and solves each type by intersecting conic sections.",
        summary: "Khayyām said that he had not found numerical solutions for cubics and hoped a successor would. In his commentary on Euclid he examined a quadrilateral with two equal upright sides in order to test the parallel postulate.",
        repliesTo: [
          {
            id: "math-thabit",
            note: "Khayyam continued the Arabic study of Euclid's parallel postulate to which Thābit had contributed."
          },
          {
            id: "sci-al-khwarizmi",
            note: "Extends the classification of equations from the quadratic to the cubic.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-apollonius",
            note: "Uses the properties of conics from Apollonius to construct the roots.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "sci-euclid",
            note: "Criticises earlier attempts to prove the parallel postulate and rebuilds the theory of ratio.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-bhaskara",
        title: "Līlāvatī & Bījagaṇita",
        author: "Bhāskara II (Bhāskarācārya)",
        year: "1150",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "number-algebra",
        tagline: "Textbooks of arithmetic and algebra in verse that became the standard in India for centuries.",
        summary: "The Bījagaṇita gives a reliable cyclic method for whole-number solutions of equations such as 61x² + 1 = y². The Līlāvatī was translated into Persian at Akbar's court in 1587.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "Systematises Brahmagupta's work on zero, negatives and indeterminate equations, and completes his method for equations of the type Nx² + 1 = y².",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-qin-jiushao",
        title: "Mathematical Treatise in Nine Sections (Shushu jiuzhang)",
        author: "Qin Jiushao",
        year: "1247",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "number-algebra",
        tagline: "States a general procedure for simultaneous remainder problems and solves equations of high degree numerically.",
        summary: "Its 81 problems on calendars, surveying, taxes and military supply include one that leads to an equation of the tenth degree. The remainder method was not matched in Europe until Euler and Gauss.",
        repliesTo: [
          {
            id: "math-ten-canons",
            note: "Turns the single remainder problem in Master Sun's classic into a general method.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-nine-chapters",
            note: "Keeps the nine-part problem format and extends its root extraction to equations of any degree.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-tusi",
        title: "Treatise on the Quadrilateral & Discussion of Parallel Lines",
        author: "Naṣīr al-Dīn al-Ṭūsī",
        year: "c. 1250 – 1260",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "geometry-topology",
        tagline: "Treats plane and spherical trigonometry as a subject of its own, not as a tool of astronomy.",
        summary: "The treatise sets out the sine law for plane and spherical triangles. A separate work reviews and extends earlier attempts to prove Euclid's parallel postulate.",
        repliesTo: [
          {
            id: "math-khayyam",
            note: "Examines Khayyām's argument about parallels and builds his own on the same quadrilateral.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-euclid",
            note: "Edits the Elements in Arabic and tries to derive its fifth postulate from the others.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "math-zhu-shijie",
        title: "Introduction to Computational Studies & Jade Mirror of the Four Unknowns",
        author: "Zhu Shijie",
        year: "1299 / 1303",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "number-algebra",
        tagline: "Handles polynomial equations in up to four unknowns on the counting board.",
        summary: "The Jade Mirror opens with the triangle of binomial coefficients, which Zhu calls an old method, and gives formulas for sums of series. The Introduction, lost in China for a time, was reprinted in Korea and studied in Japan.",
        repliesTo: [
          {
            id: "sci-nine-chapters",
            note: "Extends its elimination procedure from linear systems to polynomial ones.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Li Ye's method of the celestial element (1248)",
          "Yang Hui's works (1261 – 1275)"
        ]
      },
      {
        id: "sci-madhava-kerala",
        title: "Infinite Series for π, Sine & Cosine",
        author: "Mādhava of Sangamagrāma & the Kerala School",
        year: "c. 1400 – 1530",
        era: "math-medieval",
        universalEra: "medieval",
        tradition: "analysis",
        tagline: "Discovers power-series expansions for π/4, sin x, and cos x two centuries before Gregory and Leibniz.",
        summary: "Using clever remainder terms and finite-difference ideas, Mādhava and Nīlakaṇṭha derived convergent infinite series for trigonometric functions and π.",
        repliesTo: [
          {
            id: "sci-aryabhata-brahmagupta",
            note: "Works within Āryabhaṭa's astronomy and replaces his sine table with series that give far more exact values.",
            cross: false
          },
          {
            id: "math-bhaskara",
            note: "Kerala scholars commented on the Līlāvatī and extended its geometry of the circle.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-cardano",
        title: "Ars Magna & L'Algebra",
        author: "Girolamo Cardano; Rafael Bombelli",
        year: "1545 / 1572",
        era: "math-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "number-algebra",
        tagline: "Publishes the solution of cubic and quartic equations, then learns to calculate with square roots of negative numbers.",
        summary: "Cardano printed methods found by Scipione del Ferro, Tartaglia and Ferrari, which led to a bitter quarrel with Tartaglia. Bombelli showed that the formula gives real roots even when it passes through imaginary quantities.",
        repliesTo: [
          {
            id: "sci-al-khwarizmi",
            note: "Opens by crediting the origin of algebra to al-Khwārizmī and goes beyond his quadratics to equations of the third and fourth degree.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-diophantus",
            note: "Bombelli read a manuscript of Diophantus in Rome and put many of its problems in his book.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "math-khayyam",
            note: "Finds the algebraic solution of the cubic that Khayyām had left open; there is no sign that the Italians knew his treatise.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "math-viete",
        title: "In artem analyticem isagoge (Introduction to the Analytic Art)",
        author: "François Viète",
        year: "1591",
        era: "math-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "number-algebra",
        tagline: "Uses letters for known as well as unknown quantities, so that a formula can state a whole class of problems.",
        summary: "Viète presented his symbolic method as the recovery of a Greek art of analysis. Vowels stood for unknowns and consonants for given quantities.",
        repliesTo: [
          {
            id: "math-diophantus",
            note: "Reworks Diophantus' problems and argues that the Greeks had concealed a general method behind them.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-cardano",
            note: "Gives general symbolic form to the study of equations that Cardano had handled case by case.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Pappus of Alexandria on analysis"
        ]
      },
      {
        id: "math-xu-guangqi",
        title: "Jihe yuanben (The Elements in Chinese)",
        author: "Xu Guangqi & Matteo Ricci",
        year: "1607",
        era: "math-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "geometry-topology",
        tagline: "The first six books of Euclid appear in Chinese and create much of the geometrical vocabulary still used there.",
        summary: "The court scholar Xu and the Jesuit Ricci worked from Clavius' Latin edition. Xu valued the certainty of its proofs; the remaining books followed only in 1857.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Translates Books I to VI from the Latin edition of Christopher Clavius.",
            cross: false,
            kind: "reception"
          },
          {
            id: "sci-nine-chapters",
            note: "Xu then rewrote traditional right-triangle methods with Euclidean proofs, judging that the old texts gave rules without reasons.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "sci-descartes-fermat",
        title: "La Géométrie & Analytic Geometry",
        author: "René Descartes & Pierre de Fermat",
        year: "1637",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "geometry-topology",
        tagline: "Unifies algebra and geometry via coordinate axes, turning curves into equations.",
        summary: "Independently, Descartes and Fermat mapped geometric curves onto algebraic equations in (x, y), while Fermat also seeded modern number theory and probability with Pascal.",
        repliesTo: [
          {
            id: "math-viete",
            note: "Fermat used Viète's notation directly; Descartes gave symbolic algebra the form still in use.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-apollonius",
            note: "Fermat began by restoring a lost work of Apollonius, and Descartes tested his method on a locus problem reported from him.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-diophantus",
            note: "Fermat wrote his notes on number theory, including the Last Theorem, in the margins of Diophantus.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-al-khwarizmi",
            note: "Relies on the algebra of equations that reached Europe through Latin translations from Arabic.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "sci-euclid",
            note: "Turns the geometric loci of the Greek tradition into equations.",
            cross: false
          }
        ]
      },
      {
        id: "math-pascal-fermat",
        title: "The Problem of Points and On Reasoning in Games of Chance",
        author: "Blaise Pascal, Pierre de Fermat & Christiaan Huygens",
        year: "1654 / 1657",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "probability-statistics",
        tagline: "Works out how to divide the stakes of an interrupted game, which gives a way to calculate expectation.",
        summary: "Pascal and Fermat solved the problem in letters in 1654. Huygens heard of it and published the first printed treatise on probability in 1657.",
        repliesTo: [
          {
            id: "math-cardano",
            note: "Cardano had already counted equally likely dice throws in a manuscript printed only in 1663, so the letters could not draw on it.",
            cross: false,
            kind: "parallel"
          }
        ],
        repliesToExternal: [
          "Pacioli and Tartaglia on the division of stakes"
        ]
      },
      {
        id: "sci-seki-takakazu",
        title: "Wasan: Determinants & Circle Principle (Enri)",
        author: "Seki Takakazu (関孝和)",
        year: "1674 – 1683",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "number-algebra",
        tagline: "Independently invents matrix determinants, resultants, and Bernoulli numbers in Edo Japan.",
        summary: "Advancing Japanese mathematics (wasan) beyond counting-rod algebra, Seki introduced written symbolic notation for multivariable polynomials and determinants before Leibniz published.",
        repliesTo: [
          {
            id: "math-zhu-shijie",
            note: "Japanese mathematicians learned the method of the celestial element from Zhu's Introduction, and Seki turned it into written algebra.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-nine-chapters",
            note: "Generalises the elimination of unknowns that goes back to the Nine Chapters.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "math-bernoulli",
        title: "Ars Conjectandi & The Doctrine of Chances",
        author: "Jacob Bernoulli; Abraham de Moivre",
        year: "1713 / 1733",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "probability-statistics",
        tagline: "Proves that observed frequencies settle near the true probability as trials multiply, and finds the bell-shaped curve that measures the error.",
        summary: "Bernoulli's law of large numbers was published after his death. De Moivre sharpened it in 1733 with an approximation to the binomial that is now called the normal distribution.",
        repliesTo: [
          {
            id: "math-pascal-fermat",
            note: "Reprints Huygens' treatise with a commentary and moves from games of chance to judging unknown probabilities from data.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-euler",
        title: "Introductio in analysin infinitorum & Graph Theory",
        author: "Leonhard Euler",
        year: "1736 / 1748",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "analysis",
        tagline: "Makes functions central to analysis, derives e^(iπ)+1=0, and invents graph theory (Königsberg bridges).",
        summary: "Euler unified trigonometry, exponentials, and complex numbers, solved the Basel problem, and founded topology and graph theory.",
        repliesTo: [
          {
            id: "sci-descartes-fermat",
            note: "Takes up Fermat's unproved claims about numbers and proves several; treats curves as graphs of functions.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-bernoulli",
            note: "Solves the problem of summing the reciprocals of the squares, on which Jacob Bernoulli had asked for help.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Goldbach's letters on Fermat's number theory",
          "Leibniz's wish for a geometry of position"
        ]
      },
      {
        id: "math-agnesi",
        title: "Instituzioni analitiche (Analytical Institutions)",
        author: "Maria Gaetana Agnesi",
        year: "1748",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "analysis",
        tagline: "A clear two-volume textbook that leads Italian readers from algebra through differential and integral calculus.",
        summary: "It was one of the first surveys to join algebra, analytic geometry and calculus. It was translated into French and English, and Agnesi was named to a chair at Bologna, which she did not take up.",
        repliesTo: [
          {
            id: "sci-descartes-fermat",
            note: "Begins from Cartesian geometry and treats curves by their equations.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Leibniz's differential calculus and Newton's fluxions"
        ]
      },
      {
        id: "math-bayes",
        title: "An Essay towards Solving a Problem in the Doctrine of Chances",
        author: "Thomas Bayes, edited by Richard Price",
        year: "1763",
        era: "math-early-modern",
        universalEra: "early-modern",
        tradition: "probability-statistics",
        tagline: "Asks how probable a cause is, given the events observed, and answers with a rule for updating belief from evidence.",
        summary: "Bayes left the essay unpublished; his friend Price edited it and sent it to the Royal Society. It received little attention until Laplace reached the same principle independently.",
        repliesTo: [
          {
            id: "math-bernoulli",
            note: "Turns the question round: Bernoulli and de Moivre reason from known chances to outcomes, Bayes from outcomes to unknown chances.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-gauss",
        title: "Disquisitiones Arithmeticae",
        author: "Carl Friedrich Gauss",
        year: "1801",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "number-algebra",
        tagline: "Systematizes modular arithmetic, quadratic reciprocity, and intrinsic differential geometry.",
        summary: "At 24, Gauss transformed number theory into a unified discipline, later proving the Theorema Egregium that curvature belongs to a surface itself—laying the path to curved spacetime.",
        repliesTo: [
          {
            id: "sci-euler",
            note: "Proves the law of quadratic reciprocity, which Euler had found but not demonstrated.",
            cross: false
          },
          {
            id: "sci-euclid",
            note: "Gives the first new constructible regular polygon since antiquity (17 sides), and privately doubts the parallel postulate.",
            cross: false
          },
          {
            id: "math-qin-jiushao",
            note: "Gives a general solution of simultaneous congruences that matches Qin's, reached without knowledge of it.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "math-laplace-probability",
        title: "Théorie analytique des probabilités & Philosophical Essay on Probabilities",
        author: "Pierre-Simon Laplace",
        year: "1812 / 1814",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "probability-statistics",
        tagline: "Unites games, errors of measurement, births and testimony under one mathematical theory of probability.",
        summary: "Laplace gave the general form of the inverse method and an early central limit theorem. The popular Essay contains his picture of an intellect that could calculate the whole future.",
        repliesTo: [
          {
            id: "math-bayes",
            note: "Found the inverse principle independently in 1774, gave it general form, and later acknowledged Bayes.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-bernoulli",
            note: "Extends de Moivre's normal approximation from coin tosses to sums of many small errors.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-germain",
        title: "Memoir on Elastic Surfaces & Letters on Fermat's Last Theorem",
        author: "Sophie Germain",
        year: "1816 / c. 1819",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "number-algebra",
        tagline: "Wins the Paris Academy's prize on vibrating plates and makes the first general attack on Fermat's Last Theorem.",
        summary: "Barred from the École polytechnique, Germain at first wrote under the name of Monsieur Le Blanc. Her theorem covers one case of Fermat's claim for a whole class of exponents.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Studied the Disquisitiones, corresponded with Gauss about it, and used congruences in her plan for Fermat's theorem.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-euler",
            note: "Builds on Euler's treatment of vibrating rods to find an equation for plates; Lagrange corrected her first version.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-cauchy",
        title: "Cours d'analyse",
        author: "Augustin-Louis Cauchy",
        year: "1821",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "analysis",
        tagline: "Rebuilds calculus on the idea of a limit and asks when an infinite series really has a sum.",
        summary: "Written for engineering students at the École polytechnique, it defined continuity and convergence and refused arguments drawn only from the generality of algebra.",
        repliesTo: [
          {
            id: "sci-euler",
            note: "Rejects the free use of divergent series and formal algebra that had been common in eighteenth-century analysis.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-galois",
        title: "Galois Theory & Group Symmetry",
        author: "Évariste Galois",
        year: "1832 / 1846",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "number-algebra",
        tagline: "Proves quintic equations lack radical formulas by inventing group theory and symmetry.",
        summary: "Written on the eve of his fatal duel, Galois's memoir shifted algebra from solving specific equations to studying abstract group symmetries and field extensions.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Generalises Gauss's treatment of the equations for dividing the circle.",
            cross: false
          },
          {
            id: "math-cardano",
            note: "Explains why the formulas found for the third and fourth degree have no counterpart for the fifth and above.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Lagrange on permutations of roots (1770 – 1771)",
          "Abel's proof on the quintic (1824)"
        ]
      },
      {
        id: "math-quetelet",
        title: "Sur l'homme et le développement de ses facultés (A Treatise on Man)",
        author: "Adolphe Quetelet",
        year: "1835",
        era: "math-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "probability-statistics",
        tagline: "Applies the astronomers' curve of errors to people and invents the statistical 'average man'.",
        summary: "Quetelet saw stable yearly rates of crime, marriage and suicide as evidence of social laws. Critics objected that he made individual choice disappear into averages.",
        repliesTo: [
          {
            id: "math-laplace-probability",
            note: "Takes the error law he had learned in Paris from observatories and uses it to describe human populations.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "sci-lobachevsky-riemann",
        title: "Non-Euclidean & Riemannian Geometry",
        author: "Nikolai Lobachevsky, János Bolyai & Bernhard Riemann",
        year: "1829 / 1854",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "geometry-topology",
        tagline: "Drops Euclid's parallel postulate and generalizes geometry to n-dimensional curved manifolds.",
        summary: "Showing consistent hyperbolic spaces exist without Euclid's fifth postulate, Riemann then defined metric tensors on curved manifolds—the mathematical bedrock of general relativity.",
        repliesTo: [
          {
            id: "sci-gauss",
            note: "Riemann generalises Gauss's intrinsic curvature of surfaces to spaces of any dimension.",
            cross: false
          },
          {
            id: "sci-euclid",
            note: "Lobachevsky and Bolyai deny the parallel postulate and obtain a consistent geometry.",
            cross: false
          },
          {
            id: "math-tusi",
            note: "The attempts of Khayyām and al-Ṭūsī to prove the postulate, known in part to Wallis and Saccheri, had already met theorems of the new geometry; direct influence is not shown.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "math-weierstrass-dedekind",
        title: "Berlin Lectures on Analysis & Continuity and Irrational Numbers",
        author: "Karl Weierstrass & Richard Dedekind",
        year: "1861 – 1872",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "analysis",
        tagline: "Replaces intuition about motion and lines with inequalities and an exact definition of the real numbers.",
        summary: "Weierstrass taught the epsilon-delta style and exhibited a continuous curve with no tangent at any point. Dedekind defined each real number as a cut in the rationals.",
        repliesTo: [
          {
            id: "math-cauchy",
            note: "Removes the remaining appeals to motion and the infinitely small from Cauchy's definitions.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-euclid",
            note: "Dedekind compared his cuts with the theory of proportion in Euclid's Book V and explained how they differ.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "sci-cantor-frege",
        title: "Set Theory & Begriffsschrift (Foundations of Logic)",
        author: "Georg Cantor & Gottlob Frege",
        year: "1874 / 1879",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "foundations",
        tagline: "Proves infinities come in different sizes (diagonal argument) and creates modern predicate logic.",
        summary: "Cantor showed real numbers outnumber integers, while Frege invented quantifiers and formal proof to reduce arithmetic to pure logic.",
        repliesTo: [
          {
            id: "math-weierstrass-dedekind",
            note: "Cantor studied under Weierstrass, defined the real numbers in the same year as Dedekind, and discussed infinite sets with him by letter.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-gauss",
            note: "Defends completed infinite sets against the view, which he quotes from Gauss, that infinity is only a manner of speaking.",
            cross: false
          }
        ]
      },
      {
        id: "math-kovalevskaya",
        title: "On Partial Differential Equations & On the Rotation of a Solid Body",
        author: "Sofya Kovalevskaya",
        year: "1875 / 1888",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "analysis",
        tagline: "Proves when a partial differential equation has a unique solution, then finds a new solvable case of the spinning top.",
        summary: "Refused admission to lectures in Berlin, Kovalevskaya studied privately with Weierstrass. The work on rotation won the Prix Bordin, and she became a full professor in Stockholm.",
        repliesTo: [
          {
            id: "math-cauchy",
            note: "Generalises Cauchy's existence result; the theorem bears both names.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-euler",
            note: "Adds a third solvable case of the rotating rigid body to those of Euler and Lagrange.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-weierstrass-dedekind",
            note: "Uses the power-series methods taught by Weierstrass.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-galton",
        title: "Regression towards Mediocrity & Natural Inheritance",
        author: "Francis Galton",
        year: "1886 / 1889",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "probability-statistics",
        tagline: "Measures how two quantities vary together and discovers that extreme parents tend to have less extreme children.",
        summary: "Galton introduced regression and correlation from data on the heights of families and the sizes of sweet peas. He meant them to serve eugenics, a term he coined for a programme that later justified grave abuses.",
        repliesTo: [
          {
            id: "math-quetelet",
            note: "Adopts Quetelet's normal curve but cares about the spread and the exceptional cases, not the average man.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-poincare-hilbert",
        title: "Topology, Chaos & Hilbert's 23 Problems",
        author: "Henri Poincaré & David Hilbert",
        year: "1890 / 1900",
        era: "math-radical-19c",
        universalEra: "radical-19c",
        tradition: "geometry-topology",
        tagline: "Discovers sensitive dependence in the three-body problem while Hilbert sets the 20th-century axiomatic agenda.",
        summary: "Poincaré founded algebraic topology and deterministic chaos; Hilbert axiomatized geometry and challenged mathematicians to prove mathematics complete and consistent.",
        repliesTo: [
          {
            id: "sci-lobachevsky-riemann",
            note: "Poincaré gives models of hyperbolic geometry; Hilbert puts geometry on independent axioms.",
            cross: false
          },
          {
            id: "sci-cantor-frege",
            note: "Hilbert places Cantor's continuum problem first in his list.",
            cross: false
          },
          {
            id: "sci-euclid",
            note: "Hilbert's Foundations of Geometry repairs the gaps in Euclid's axioms.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-pearson",
        title: "On the Criterion … (the Chi-Squared Test)",
        author: "Karl Pearson",
        year: "1900",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "probability-statistics",
        tagline: "Gives a general test of whether observed counts could plausibly have come from a proposed law.",
        summary: "Pearson also set the standard formula for correlation and founded the journal Biometrika with Weldon and Galton. He was a leading advocate of eugenics.",
        repliesTo: [
          {
            id: "math-galton",
            note: "Puts Galton's correlation into general mathematical form and continues his biometric programme.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-quetelet",
            note: "Shows that many data sets do not follow the normal curve that Quetelet had assumed.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-ramanujan",
        title: "Letters to Hardy, the Partition Function and the Lost Notebook",
        author: "Srinivasa Ramanujan",
        year: "1913 – 1920",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "number-algebra",
        tagline: "A self-taught clerk in Madras sends G. H. Hardy pages of new formulas and changes the study of partitions and series.",
        summary: "Working with Hardy in Cambridge, Ramanujan found an astonishingly exact formula for the number of partitions of an integer. Later mathematicians spent decades proving the results in his notebooks.",
        repliesTo: [
          {
            id: "sci-euler",
            note: "Takes further Euler's generating function for partitions.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "G. S. Carr's Synopsis of Pure Mathematics"
        ]
      },
      {
        id: "math-hausdorff",
        title: "Grundzüge der Mengenlehre (Principles of Set Theory)",
        author: "Felix Hausdorff",
        year: "1914",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "geometry-topology",
        tagline: "Defines a space by neighbourhoods of points, without distances, and so founds general topology.",
        summary: "The book became the standard text on sets and spaces. Hausdorff, who was Jewish, died by suicide with his wife and her sister in 1942 when facing deportation to a camp.",
        repliesTo: [
          {
            id: "sci-cantor-frege",
            note: "Develops Cantor's theory of sets and dedicates the book to him.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-lobachevsky-riemann",
            note: "Keeps from Riemann the idea of a space as a set of points with added structure, but drops measurement.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-noether",
        title: "Noether's Theorem & Abstract Algebra",
        author: "Emmy Noether",
        year: "1918 / 1921",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "number-algebra",
        tagline: "Every differentiable symmetry of nature corresponds to an exact conservation law.",
        summary: "Noether proved conservation of energy, momentum, and charge flow directly from spacetime and gauge symmetries, while also founding modern ring and ideal theory.",
        repliesTo: [
          {
            id: "math-weierstrass-dedekind",
            note: "Develops the theory of ideals from Dedekind and told students that it was all already in him.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-galois",
            note: "Studies groups and their structure in the abstract, without tying them to a particular equation.",
            cross: false
          },
          {
            id: "sci-poincare-hilbert",
            note: "Her conservation theorem answered a question that Hilbert and Klein had raised about energy in general relativity.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-fisher",
        title: "Statistical Methods for Research Workers & The Design of Experiments",
        author: "R. A. Fisher",
        year: "1925 / 1935",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "probability-statistics",
        tagline: "Turns statistics into a working method for scientists: significance tests, analysis of variance and randomised experiments.",
        summary: "The methods grew out of crop trials at Rothamsted. Fisher used the example of a lady tasting tea to show how randomisation makes a test valid.",
        repliesTo: [
          {
            id: "math-pearson",
            note: "Corrects Pearson's use of the chi-squared test and replaces large-sample methods with exact ones for small samples.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-bayes",
            note: "Rejects the use of prior probabilities and looks for an inference that does without them.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "W. S. Gosset ('Student'), The Probable Error of a Mean (1908)"
        ]
      },
      {
        id: "sci-godel",
        title: "On Formally Undecidable Propositions (Incompleteness Theorems)",
        author: "Kurt Gödel",
        year: "1931",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "foundations",
        tagline: "Any consistent formal system strong enough for arithmetic contains true statements it cannot prove.",
        summary: "Encoding logic inside arithmetic via Gödel numbering, Gödel shattered Hilbert's dream of a complete, self-verifying axiomatic foundation for all mathematics.",
        repliesTo: [
          {
            id: "sci-cantor-frege",
            note: "Adapts Cantorian diagonalization into self-referential arithmetical sentences.",
            cross: false
          },
          {
            id: "sci-poincare-hilbert",
            note: "Refutes Hilbert's formalist completeness program from within.",
            cross: false
          }
        ]
      },
      {
        id: "math-neyman-pearson",
        title: "On the Problem of the Most Efficient Tests of Statistical Hypotheses",
        author: "Jerzy Neyman & Egon Pearson",
        year: "1933",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "probability-statistics",
        tagline: "Recasts testing as a decision between two hypotheses with controlled rates of two kinds of error.",
        summary: "The theory brought in power and the alternative hypothesis. Fisher attacked it as suited to factory inspection rather than to science, and textbooks later blended the two approaches.",
        repliesTo: [
          {
            id: "math-fisher",
            note: "Seeks a mathematical reason for choosing one of Fisher's tests over another, and drops his idea of evidence from a single experiment.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-kolmogorov",
        title: "Grundbegriffe der Wahrscheinlichkeitsrechnung (Foundations of the Theory of Probability)",
        author: "Andrey Kolmogorov",
        year: "1933",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "probability-statistics",
        tagline: "Sets probability on a few axioms by treating events as sets and probability as a measure.",
        summary: "The short German monograph made probability a branch of modern analysis and gave exact definitions of conditional expectation and random processes.",
        repliesTo: [
          {
            id: "sci-poincare-hilbert",
            note: "Answers part of Hilbert's sixth problem, which had asked for axioms of probability.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-bernoulli",
            note: "Places the law of large numbers in an axiomatic theory.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-cantor-frege",
            note: "Describes events in the language of sets that Cantor introduced.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Lebesgue's theory of measure (1902)"
        ]
      },
      {
        id: "sci-turing-church",
        title: "On Computable Numbers & Lambda Calculus",
        author: "Alan Turing & Alonzo Church",
        year: "1936",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "foundations",
        tagline: "Defines effective computation via the universal Turing machine and proves the Halting Problem unsolvable.",
        summary: "Answering Hilbert's Entscheidungsproblem negatively, Turing and Church independently formalized algorithms—creating the theoretical blueprint for stored-program computers.",
        repliesTo: [
          {
            id: "sci-godel",
            note: "Translates Gödelian undecidability into the impossibility of a general halting oracle.",
            cross: false
          }
        ]
      },
      {
        id: "math-category-theory",
        title: "General Theory of Natural Equivalences",
        author: "Samuel Eilenberg & Saunders Mac Lane",
        year: "1945",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "foundations",
        tagline: "Introduces categories, functors and natural transformations to say exactly when a construction involves no arbitrary choices.",
        summary: "The authors needed the language to compare theories in algebraic topology. It later became a general framework for algebra, geometry and parts of computer science.",
        repliesTo: [
          {
            id: "sci-noether",
            note: "Mac Lane credited Noether's emphasis on homomorphisms; categories make maps as basic as objects.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "sci-poincare-hilbert",
            note: "Supplies the language for passing from Poincaré's topological spaces to algebraic groups.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-shannon-info",
        title: "A Mathematical Theory of Communication",
        author: "Claude E. Shannon",
        year: "1948",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "probability-statistics",
        tagline: "Quantifies information in bits (entropy) and proves error-free transmission up to channel capacity.",
        summary: "Separating information from semantic meaning, Shannon unified digital switching circuits, data compression, and noisy-channel coding.",
        repliesTo: [
          {
            id: "sci-turing-church",
            note: "Shannon and Turing met at Bell Labs in 1943; the theories of computation and of communication grew up side by side.",
            cross: false,
            kind: "parallel"
          },
          {
            id: "math-kolmogorov",
            note: "Uses probability theory for random sources; Kolmogorov later made Shannon's entropy rigorous and carried it into dynamics.",
            cross: false,
            kind: "parallel"
          }
        ],
        repliesToExternal: [
          "Harry Nyquist (1924) and Ralph Hartley (1928) on transmission",
          "A. A. Markov's chains"
        ]
      },
      {
        id: "sci-grothendieck",
        title: "Éléments de géométrie algébrique (Schemes & Topos Theory)",
        author: "Alexander Grothendieck",
        year: "1960 – 1967",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "geometry-topology",
        tagline: "Rebuilds algebraic geometry around category theory, sheaves, and schemes, unifying number theory and topology.",
        summary: "Grothendieck redefined geometric spaces through functors and sheaves. The framework yielded most of the Weil conjectures; Pierre Deligne proved the last of them in 1974.",
        repliesTo: [
          {
            id: "sci-noether",
            note: "Turns commutative rings, the subject Noether had reorganised, into geometric spaces called schemes.",
            cross: false
          },
          {
            id: "math-category-theory",
            note: "Writes algebraic geometry in the language of categories and functors.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "math-hausdorff",
            note: "Generalises the notion of topology itself, replacing open sets by coverings.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-poincare-hilbert",
            note: "Builds a counterpart of Poincaré's homology for equations over finite fields.",
            cross: false
          }
        ]
      },
      {
        id: "math-thurston",
        title: "Three-Dimensional Manifolds, Kleinian Groups and Hyperbolic Geometry",
        author: "William Thurston",
        year: "1982",
        era: "math-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "geometry-topology",
        tagline: "Conjectures that every closed three-dimensional space can be cut into pieces that each carry one of eight geometries.",
        summary: "Thurston proved the claim for a large class of spaces and changed how topologists work by relying on geometric pictures. The full conjecture contains the Poincaré conjecture.",
        repliesTo: [
          {
            id: "sci-lobachevsky-riemann",
            note: "Shows that hyperbolic geometry is the commonest geometry of three-dimensional spaces.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-poincare-hilbert",
            note: "Puts Poincaré's question about the three-sphere inside a complete classification.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-chaos-fractals",
        title: "Deterministic Chaos, Fractals & Computational Complexity (P vs NP)",
        author: "Edward Lorenz, Benoit Mandelbrot & Stephen Cook",
        year: "1963 / 1971 / 1975",
        era: "math-later",
        universalEra: "later",
        tradition: "analysis",
        tagline: "Simple equations generate unpredictable chaos, self-similar fractals, and intractable NP-complete problems.",
        summary: "Lorenz's butterfly attractor, Mandelbrot's fractal geometry, and Cook's NP-completeness proved that deterministic laws do not imply easy long-range prediction.",
        repliesTo: [
          {
            id: "sci-turing-church",
            note: "Refines computability into time-complexity classes (P vs NP) and computational irreducibility.",
            cross: false
          },
          {
            id: "sci-poincare-hilbert",
            note: "Revives Poincaré's three-body chaos with digital simulation and fractal geometry.",
            cross: true
          }
        ]
      },
      {
        id: "math-ethnomathematics",
        title: "Ethnomathematics: A Multicultural View of Mathematical Ideas",
        author: "Ubiratan D'Ambrosio; Marcia Ascher",
        year: "1985 / 1991",
        era: "math-later",
        universalEra: "later",
        tradition: "foundations",
        tagline: "Studies the mathematical ideas in sand drawings, kinship systems, games and knotted cords of peoples without a written mathematics.",
        summary: "D'Ambrosio proposed the programme in Brazil and Ascher's 1991 book gave it detailed cases. Critics ask whether calling these practices mathematics imposes an outside category on them.",
        repliesTo: [
          {
            id: "sci-euclid",
            note: "Questions histories that measure all mathematics by the Greek deductive model.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Claudia Zaslavsky, Africa Counts (1973)"
        ]
      },
      {
        id: "sci-wiles-perelman",
        title: "Fermat's Last Theorem & the Poincaré Conjecture",
        author: "Andrew Wiles & Grigori Perelman",
        year: "1995 / 2003",
        era: "math-later",
        universalEra: "later",
        tradition: "geometry-topology",
        tagline: "Resolves centuries-old pillars of number theory and 3-manifold topology via modularity and Ricci flow.",
        summary: "Wiles proved Fermat's Last Theorem by linking elliptic curves to modular forms; Perelman used Hamilton's Ricci flow with surgery to prove Poincaré's century-old conjecture.",
        repliesTo: [
          {
            id: "math-germain",
            note: "Germain's theorem was the first general advance on Fermat's Last Theorem, which Wiles finally proved."
          },
          {
            id: "sci-grothendieck",
            note: "Wiles relies on schemes and Galois representations.",
            cross: false
          },
          {
            id: "sci-descartes-fermat",
            note: "Proves the claim that Fermat had written in the margin of his Diophantus.",
            cross: false,
            kind: "development"
          },
          {
            id: "math-thurston",
            note: "Perelman proves Thurston's full geometrization conjecture, using Hamilton's Ricci flow.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-poincare-hilbert",
            note: "Settles Poincaré's 1904 question about the three-sphere.",
            cross: false
          }
        ]
      },
      {
        id: "math-mirzakhani",
        title: "Simple Geodesics and Volumes of Moduli Spaces",
        author: "Maryam Mirzakhani",
        year: "2004 – 2014",
        era: "math-later",
        universalEra: "later",
        tradition: "geometry-topology",
        tagline: "Counts the closed loops that do not cross themselves on curved surfaces by finding volumes of the space of all such surfaces.",
        summary: "Her doctoral thesis also gave a new proof of a conjecture of Witten's. In 2014 she became the first woman and the first Iranian to receive the Fields Medal.",
        repliesTo: [
          {
            id: "math-thurston",
            note: "Studies the space of hyperbolic surfaces with tools that Thurston developed, including measured laminations and earthquakes.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-lobachevsky-riemann",
            note: "Works on Riemann's moduli of surfaces using hyperbolic geometry.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "math-asa-pvalues",
        title: "The ASA Statement on p-Values: Context, Process, and Purpose",
        author: "Ronald Wasserstein & Nicole Lazar, for the American Statistical Association",
        year: "2016",
        era: "math-later",
        universalEra: "later",
        tradition: "probability-statistics",
        tagline: "A professional society warns that a p-value does not measure the truth of a hypothesis or the size of an effect.",
        summary: "Its six principles responded to misuse of the 0.05 threshold and to failed replications. Statisticians still disagree on whether to reform significance testing or abandon it.",
        repliesTo: [
          {
            id: "math-fisher",
            note: "Challenges the mechanical use of the significance tests that Fisher's handbooks spread.",
            cross: false,
            kind: "reception"
          },
          {
            id: "math-neyman-pearson",
            note: "Notes the confusion that comes from mixing Fisher's tests with the decision rules of Neyman and Pearson.",
            cross: false,
            kind: "reception"
          },
          {
            id: "math-bayes",
            note: "Lists Bayesian methods among the approaches that can supplement or replace p-values.",
            cross: false,
            kind: "reception"
          }
        ]
      }
    ]
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "computer-science",
    name: "Computer Science & AI",
    shortName: "CS & AI",
    color: "#0891b2",
    soft: "#cffafe",
    subtitle:
      "How formal algorithms, Boolean logic, and stored-program machines evolved into Unix, complexity theory, the Web, deep learning, Transformers, and agentic AI.",
    emptyIntro:
      "Pick any algorithm, system, language, or AI milestone to trace how computer scientists and engineers reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:computer-science",
      progress: "ptree_progress_v1:computer-science",
    },
    traditions: [
      { id: "theory-algorithms", label: "Algorithms, Logic & Complexity", color: "#4338ca", soft: "#e0e7ff" },
      { id: "systems-arch", label: "Architecture, OS & Distributed Systems", color: "#0891b2", soft: "#cffafe" },
      { id: "languages-software", label: "Languages, Compilers & Software Craft", color: "#0f766e", soft: "#ccfbf1" },
      { id: "symbolic-ai", label: "Cybernetics, Symbolic AI & Search", color: "#b45309", soft: "#fef3c7" },
      { id: "neural-ml", label: "Connectionism, Deep Learning & RL", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "llms-agents", label: "Transformers, Scaling & AI Alignment", color: "#be123c", soft: "#ffe4e6" },
    ],
    eras: [
      { id: "cs-mechanizing-reason", label: "Algorithms, Logic & Mechanical Engines", period: "c. 820 – 1943", universalEra: "early-medieval" },
      { id: "cs-stored-program-ai", label: "Stored-Program Machines, Compilers & Early AI", period: "1943 – 1970", universalEra: "twentieth-century" },
      { id: "cs-foundations-systems", label: "Unix, Complexity, Relational Data & GUI", period: "1968 – 1983", universalEra: "twentieth-century" },
      { id: "cs-pc-net-connectionism", label: "Open Source, Expert Systems, Backprop & The Web", period: "1976 – 1998", universalEra: "twentieth-century" },
      { id: "cs-web-scale-ml", label: "Web Scale, Statistical ML, GPUs & ImageNet", period: "1994 – 2009", universalEra: "later" },
      { id: "cs-deep-learning-cloud", label: "Deep Learning Revolution, Cloud Native & Transformers", period: "2012 – 2019", universalEra: "later" },
      { id: "cs-foundation-agents", label: "Scaling Laws, Foundation Models & Agentic AI", period: "2020 – Present", universalEra: "later" },
    ],
    corePath: [
      "cs-al-khwarizmi",
      "cs-babbage-lovelace",
      "cs-boole",
      "cs-godel-church-turing",
      "cs-shannon-switching",
      "cs-von-neumann",
      "cs-turing-imitation",
      "cs-dartmouth-ai",
      "cs-lisp",
      "cs-unix-c",
      "cs-cook-levin-np",
      "cs-smalltalk-alto",
      "cs-tcp-ip",
      "cs-backprop",
      "cs-www-http",
      "cs-cuda-gpgpu",
      "cs-alexnet",
      "cs-alphago",
      "cs-transformer",
      "cs-rlhf-chatgpt",
      "cs-test-time-reasoning",
      "cs-agentic-coding",
    ],
    books: [
      // === ERA 1: ALGORITHMS, LOGIC & MECHANICAL ENGINES (9) ===
      {
        id: "cs-al-khwarizmi",
        title: "Compendious Book on Calculation & Algorithms",
        author: "Muḥammad ibn Mūsā al-Khwārizmī",
        year: "c. 820",
        era: "cs-mechanizing-reason",
        universalEra: "early-medieval",
        tradition: "theory-algorithms",
        tagline: "Codifies step-by-step symbolic procedures (al-jabr), giving computing the very word 'algorithm.'",
        summary:
          "Working at Baghdad's House of Wisdom, al-Khwārizmī turned arithmetic and equation-solving into generalizable, rule-bound step-by-step procedures.",
        repliesTo: [],
      },
      {
        id: "cs-leibniz-binary",
        title: "Binary Arithmetic & Stepped Reckoner",
        author: "Gottfried Wilhelm Leibniz",
        year: "1679 / 1703",
        era: "cs-mechanizing-reason",
        universalEra: "early-modern",
        tradition: "theory-algorithms",
        tagline: "Reduces all numbers to 0 and 1 and dreams of a mechanical 'calculus ratiocinator' to settle reason by calculation.",
        summary:
          "Leibniz built a four-operation mechanical calculator and proved binary arithmetic could encode logic and calculation uniformly.",
        repliesTo: [
          {
            id: "cs-al-khwarizmi",
            note: "Formalizes step-by-step calculation into base-2 arithmetic and mechanical gears.",
          },
        ],
      },
      {
        id: "cs-jacquard",
        title: "The Jacquard Punched-Card Loom",
        author: "Joseph Marie Jacquard",
        year: "1804",
        era: "cs-mechanizing-reason",
        universalEra: "revolution-idealism",
        tradition: "systems-arch",
        tagline: "Separates hardware from stored instructions by encoding silk-weaving patterns on linked punched cards.",
        summary:
          "Jacquard's binary hole/no-hole cards proved complex mechanical behavior could be reprogrammed externally without rebuilding the machine.",
        repliesTo: [
          {
            id: "cs-leibniz-binary",
            note: "Realizes binary hole/no-hole control in industrial textile hardware.",
          },
        ],
      },
      {
        id: "cs-babbage-lovelace",
        title: "The Analytical Engine & Note G",
        author: "Charles Babbage & Ada Lovelace",
        year: "1837 / 1843",
        era: "cs-mechanizing-reason",
        universalEra: "revolution-idealism",
        tradition: "theory-algorithms",
        tagline: "Designs a general-purpose programmable computer (mill, store, conditional branching) while Lovelace writes the first algorithm and sees symbol manipulation.",
        summary:
          "Babbage adapted Jacquard cards for arithmetic loops, and Lovelace saw the Engine could weave algebra, music, or any symbolic domain.",
        repliesTo: [
          {
            id: "cs-jacquard",
            note: "Adapts Jacquard's punched cards to control arithmetic operations and loops.",
          },
          {
            id: "cs-leibniz-binary",
            note: "Pursues Leibniz's dream of automated symbolic calculation in brass.",
          },
        ],
      },
      {
        id: "cs-boole",
        title: "The Laws of Thought (Boolean Algebra)",
        author: "George Boole",
        year: "1854",
        era: "cs-mechanizing-reason",
        universalEra: "radical-19c",
        tradition: "theory-algorithms",
        tagline: "Reduces Aristotelian logic to algebraic operations (AND, OR, NOT) over 0 and 1.",
        summary:
          "Boole turned logical inference into symbol manipulation, creating the mathematical language that later governed every digital circuit.",
        repliesTo: [
          {
            id: "cs-leibniz-binary",
            note: "Completes Leibniz's calculus of reason as a working algebra of truth values.",
          },
        ],
      },
      {
        id: "cs-hollerith",
        title: "Electromechanical Tabulating Machine",
        author: "Herman Hollerith",
        year: "1890",
        era: "cs-mechanizing-reason",
        universalEra: "radical-19c",
        tradition: "systems-arch",
        tagline: "Processes the 1890 US Census on punched cards with electrical relays, founding the tabulating-machine industry (IBM).",
        summary:
          "Hollerith proved mechanized data processing could tame national-scale statistics, establishing punched cards as computing's workhorse for 80 years.",
        repliesTo: [
          {
            id: "cs-jacquard",
            note: "Adapts punched cards from weaving looms to high-speed census data.",
          },
          {
            id: "cs-babbage-lovelace",
            note: "Brings automated punched-card calculation into practical electrical operation.",
          },
        ],
      },
      {
        id: "cs-godel-church-turing",
        title: "Incompleteness, Lambda Calculus & On Computable Numbers",
        author: "Kurt Gödel, Alonzo Church & Alan Turing",
        year: "1931 / 1936",
        era: "cs-mechanizing-reason",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Defines 'computation' mathematically (Turing machines & lambda calculus) while proving fundamental limits (Halting Problem & Incompleteness).",
        summary:
          "Answering Hilbert's Entscheidungsproblem, Church and Turing independently proved any computable function can run on one Universal Turing Machine.",
        repliesTo: [
          {
            id: "cs-boole",
            note: "Pushes symbolic logic to the universal formal foundations of computability.",
          },
          {
            id: "cs-babbage-lovelace",
            note: "Formalizes the stored-program universality Babbage and Lovelace intuited.",
          },
        ],
      },
      {
        id: "cs-shannon-switching",
        title: "Switching Circuits & Information Theory",
        author: "Claude E. Shannon",
        year: "1937 / 1948",
        era: "cs-mechanizing-reason",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Proves electrical switches implement Boolean algebra—and defines information entropy, bits, and channel capacity.",
        summary:
          "Shannon's master's thesis bridged abstract logic and physical hardware, while his 1948 paper quantified data compression and error correction.",
        repliesTo: [
          {
            id: "cs-boole",
            note: "Maps Boolean truth tables directly onto physical relay and electronic switches.",
          },
        ],
      },
      {
        id: "cs-zuse-colossus",
        title: "Z3, Colossus & ENIAC",
        author: "Konrad Zuse, Tommy Flowers & ENIAC Team",
        year: "1941 / 1943",
        era: "cs-mechanizing-reason",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Builds the first working programmable binary computer (Z3), codebreaking vacuum-tube Colossus, and high-speed ENIAC.",
        summary:
          "Wartime urgency turned relays and vacuum tubes into real electronic calculators operating thousands of times faster than mechanical gears.",
        repliesTo: [
          {
            id: "cs-babbage-lovelace",
            note: "Realizes general-purpose programmable calculation in electromechanical and vacuum-tube hardware.",
          },
          {
            id: "cs-shannon-switching",
            note: "Implements binary switching logic at electronic wartime speeds.",
          },
        ],
      },

      // === ERA 2: STORED-PROGRAM MACHINES, COMPILERS & EARLY AI (10) ===
      {
        id: "cs-mcculloch-pitts",
        title: "A Logical Calculus of Nervous Activity",
        author: "Warren McCulloch & Walter Pitts",
        year: "1943",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Models biological neurons as threshold logic gates—showing neural networks can compute any Turing-computable function.",
        summary:
          "Bridging neurophysiology and mathematical logic, McCulloch and Pitts seeded both digital logic design and artificial neural networks.",
        repliesTo: [
          {
            id: "cs-godel-church-turing",
            note: "Shows threshold neural nets possess universal Turing-machine expressive power.",
          },
          {
            id: "cs-shannon-switching",
            note: "Treats biological synapses as Boolean switching thresholds.",
          },
        ],
      },
      {
        id: "cs-von-neumann",
        title: "First Draft of a Report on the EDVAC",
        author: "John von Neumann (with Eckert & Mauchly)",
        year: "1945",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Codifies the 'von Neumann architecture'—storing programs and data together in unified addressable memory.",
        summary:
          "Rather than rewiring plugboards for each task, the stored-program design let software itself be loaded, modified, and executed from RAM.",
        repliesTo: [
          {
            id: "cs-godel-church-turing",
            note: "Translates Turing's universal stored-tape machine into practical electronic memory.",
          },
          {
            id: "cs-zuse-colossus",
            note: "Replaces ENIAC's manual plugboard rewiring with stored programs in memory.",
          },
          {
            id: "cs-mcculloch-pitts",
            note: "Uses McCulloch–Pitts threshold notation to specify digital logic units.",
          },
        ],
      },
      {
        id: "cs-turing-imitation",
        title: "Computing Machinery and Intelligence (The Turing Test)",
        author: "Alan Turing",
        year: "1950",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Replaces 'Can machines think?' with the Imitation Game—and anticipates machine learning via a 'child machine.'",
        summary:
          "Turing refuted nine classic objections to machine intelligence and proposed educating a blank-slate learning program rather than hand-coding an adult mind.",
        repliesTo: [
          {
            id: "cs-godel-church-turing",
            note: "Extends universal computation from mathematical decidability to conversational intelligence.",
          },
        ],
      },
      {
        id: "cs-hopper-fortran",
        title: "The First Compiler, COBOL & FORTRAN",
        author: "Grace Hopper & John Backus",
        year: "1952 / 1957",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Invents compilers so humans can write algebraic formulas and English-like business rules instead of raw machine hex.",
        summary:
          "Hopper's A-0/COBOL and Backus's optimizing FORTRAN compiler proved high-level languages could rival hand-tuned assembly.",
        repliesTo: [
          {
            id: "cs-von-neumann",
            note: "Automates translation from human notation into von Neumann machine instructions.",
          },
        ],
      },
      {
        id: "cs-dartmouth-ai",
        title: "The Dartmouth Workshop & Logic Theorist",
        author: "John McCarthy, Marvin Minsky, Allen Newell & Herbert Simon",
        year: "1956",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Coins 'Artificial Intelligence' and demonstrates Logic Theorist—proving Principia Mathematica theorems via heuristic symbol search.",
        summary:
          "The 1956 Dartmouth proposal launched AI as a discipline, betting on symbolic search, heuristics, and physical symbol systems.",
        repliesTo: [
          {
            id: "cs-turing-imitation",
            note: "Turns Turing's philosophical Imitation Game into an organized research program.",
          },
        ],
      },
      {
        id: "cs-rosenblatt-perceptron",
        title: "The Perceptron",
        author: "Frank Rosenblatt",
        year: "1957 / 1958",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "neural-ml",
        tagline: "Builds a trainable pattern-recognizing neural network that adjusts weights from examples rather than hand-written rules.",
        summary:
          "Pioneering statistical connectionism, Rosenblatt's Mark I Perceptron learned visual classifications directly from data.",
        repliesTo: [
          {
            id: "cs-mcculloch-pitts",
            note: "Adds weight-learning rules to McCulloch and Pitts's fixed threshold neurons.",
          },
        ],
      },
      {
        id: "cs-lisp",
        title: "Lisp (Recursive Functions of Symbolic Expressions)",
        author: "John McCarthy",
        year: "1958 / 1960",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Brings Church's lambda calculus, garbage collection, and 'code is data' (homoiconicity) into practical programming.",
        summary:
          "Designed for AI symbolic reasoning, Lisp introduced higher-order functions, recursion, and dynamic typing.",
        repliesTo: [
          {
            id: "cs-godel-church-turing",
            note: "Turns Alonzo Church's lambda calculus into an executable programming language.",
          },
          {
            id: "cs-dartmouth-ai",
            note: "Provides AI researchers with a native language for symbolic manipulation.",
          },
        ],
      },
      {
        id: "cs-algol-bnf",
        title: "ALGOL 60 & Backus–Naur Form (BNF)",
        author: "John Backus, Peter Naur & ALGOL 60 Committee",
        year: "1960",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Establishes lexical scoping, block structure, and formal context-free grammar syntax—becoming the ancestor of C, Pascal, and Java.",
        summary:
          "ALGOL 60 proved programming language design could be specified mathematically with BNF.",
        repliesTo: [
          {
            id: "cs-hopper-fortran",
            note: "Replaces FORTRAN's ad-hoc syntax with formal BNF grammar and lexical blocks.",
          },
        ],
      },
      {
        id: "cs-ibm360",
        title: "IBM System/360",
        author: "Gene Amdahl, Fred Brooks & IBM",
        year: "1964",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Separates Instruction Set Architecture (ISA) from hardware implementation—letting one software ecosystem span cheap to flagship machines.",
        summary:
          "Standardizing the 8-bit byte and backward-compatible ISA families, System/360 created modern computer architecture.",
        repliesTo: [
          {
            id: "cs-von-neumann",
            note: "Standardizes the von Neumann ISA across an entire compatible family of machines.",
          },
          {
            id: "cs-hollerith",
            note: "Completes IBM's leap from punched-card tabulators to unified electronic mainframes.",
          },
        ],
      },
      {
        id: "cs-eliza-shrdlu",
        title: "ELIZA & SHRDLU",
        author: "Joseph Weizenbaum & Terry Winograd",
        year: "1966 / 1970",
        era: "cs-stored-program-ai",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Exposes how easily pattern-matched chatbots fool humans (ELIZA) while showcasing deep micro-world language understanding (SHRDLU).",
        summary:
          "Weizenbaum was alarmed when users confided in ELIZA's simple script, while Winograd's block-world SHRDLU showed the promise—and fragility—of symbolic NLP.",
        repliesTo: [
          {
            id: "cs-turing-imitation",
            note: "Demonstrates both how shallow tricks pass casual Turing tests and how hard true grounding is.",
          },
          {
            id: "cs-lisp",
            note: "SHRDLU uses Lisp symbolic reasoning over a simulated blocks micro-world.",
          },
        ],
      },

      // === ERA 3: UNIX, COMPLEXITY, RELATIONAL DATA & GUI (11) ===
      {
        id: "cs-engelbart-demo",
        title: "The Mother of All Demos (NLS)",
        author: "Douglas Engelbart",
        year: "1968",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Demonstrates the mouse, hypertext links, video conferencing, and real-time collaborative editing to augment human intellect.",
        summary:
          "Rather than replacing humans with autonomous AI, Engelbart's 90-minute 1968 demo envisioned interactive computing as 'Intelligence Augmentation.'",
        repliesTo: [
          {
            id: "cs-dartmouth-ai",
            note: "Counters autonomous AI ambitions with human-in-the-loop 'Intelligence Augmentation.'",
          },
        ],
      },
      {
        id: "cs-dijkstra-structured",
        title: "Shortest Paths, Structured Programming & Hoare Logic",
        author: "Edsger W. Dijkstra & C. A. R. Hoare",
        year: "1968 / 1969",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Bans 'Go To Statement Considered Harmful' and introduces preconditions/postconditions to reason formally about programs.",
        summary:
          "Dijkstra and Hoare turned programming from ad-hoc spaghetti tricks into disciplined mathematical engineering.",
        repliesTo: [
          {
            id: "cs-algol-bnf",
            note: "Builds structured control flow and axiomatic verification atop ALGOL 60.",
          },
        ],
      },
      {
        id: "cs-knuth-taocp",
        title: "The Art of Computer Programming",
        author: "Donald E. Knuth",
        year: "1968–1973",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Establishes asymptotic analysis of algorithms (Big-O), data structures, and literate programming.",
        summary:
          "Knuth gave software engineers a rigorous mathematical toolkit for measuring time, space, sorting, and searching independent of hardware.",
        repliesTo: [
          {
            id: "cs-al-khwarizmi",
            note: "Transforms ancient algorithmic recipes into modern asymptotic complexity analysis.",
          },
        ],
      },
      {
        id: "cs-minsky-papert",
        title: "Perceptrons (and the First AI Winter)",
        author: "Marvin Minsky & Seymour Papert",
        year: "1969",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Proves single-layer perceptrons cannot compute XOR—halting neural-network funding for over a decade.",
        summary:
          "Highlighting the limits of linear separation, Minsky and Papert shifted AI almost entirely toward symbolic logic until multi-layer backpropagation arrived.",
        repliesTo: [
          {
            id: "cs-rosenblatt-perceptron",
            note: "Mathematically exposes single-layer perceptrons' inability to learn non-linear functions like XOR.",
          },
        ],
      },
      {
        id: "cs-unix-c",
        title: "Unix & the C Programming Language",
        author: "Ken Thompson & Dennis Ritchie",
        year: "1969 / 1972",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Pairs portable systems programming (C) with 'everything is a file,' pipes, and small composable tools (Unix).",
        summary:
          "Rewriting Unix in C broke the hardware lock-in of vendor mainframes, shaping Linux, macOS, and nearly all modern server infrastructure.",
        repliesTo: [
          {
            id: "cs-ibm360",
            note: "Replaces heavyweight vendor mainframes with a portable, minimalist OS.",
          },
          {
            id: "cs-algol-bnf",
            note: "Distills ALGOL-family block syntax into lean systems-level C.",
          },
        ],
      },
      {
        id: "cs-codd-sql",
        title: "A Relational Model of Data (and SQL)",
        author: "Edgar F. Codd",
        year: "1970",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Separates logical tables and relational algebra from physical disk pointers—birthing SQL and modern databases.",
        summary:
          "Codd's declarative queries let engineers ask *what* data they wanted rather than hand-coding fragile pointer traversals.",
        repliesTo: [
          {
            id: "cs-boole",
            note: "Applies set theory and predicate logic directly to enterprise data storage.",
          },
        ],
      },
      {
        id: "cs-cook-levin-np",
        title: "NP-Completeness (P vs NP)",
        author: "Stephen Cook, Leonid Levin & Richard Karp",
        year: "1971 / 1972",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Discovers the P vs NP barrier—showing thousands of optimization, routing, and SAT problems share one intractable core.",
        summary:
          "Cook, Levin, and Karp proved that solving one NP-complete problem fast would solve them all, grounding modern complexity theory.",
        repliesTo: [
          {
            id: "cs-godel-church-turing",
            note: "Refines abstract computability into polynomial-time tractability.",
          },
          {
            id: "cs-knuth-taocp",
            note: "Explains why certain algorithmic problems resist efficient polynomial solutions.",
          },
        ],
      },
      {
        id: "cs-smalltalk-alto",
        title: "The Xerox Alto, Smalltalk & Ethernet",
        author: "Alan Kay, Butler Lampson & Xerox PARC",
        year: "1972 / 1973",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Invents the personal workstation—bitmapped windows, overlapping GUI, laser printing, Ethernet, and pure object-oriented Smalltalk.",
        summary:
          "PARC unified Engelbart's interactivity and message-passing objects into the blueprint later commercialized by Apple Macintosh and Windows.",
        repliesTo: [
          {
            id: "cs-engelbart-demo",
            note: "Packages Engelbart's lab interactivity into a personal bitmapped desktop workstation.",
          },
          {
            id: "cs-lisp",
            note: "Alan Kay fuses Lisp-like dynamic malleability with Simula-style objects.",
          },
        ],
      },
      {
        id: "cs-brooks-mmm",
        title: "The Mythical Man-Month",
        author: "Frederick P. Brooks Jr.",
        year: "1975",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Observes 'adding manpower to a late software project makes it later' and distinguishes essential from accidental complexity.",
        summary:
          "Drawing on his leadership of IBM OS/360, Brooks founded empirical software engineering management.",
        repliesTo: [
          {
            id: "cs-ibm360",
            note: "Distills hard-won lessons from managing System/360's massive OS/360 software effort.",
          },
        ],
      },
      {
        id: "cs-diffie-rsa",
        title: "Public-Key Cryptography & RSA",
        author: "Whitfield Diffie, Martin Hellman, Rivest, Shamir & Adleman",
        year: "1976 / 1977",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "theory-algorithms",
        tagline: "Uses one-way computational hardness to let strangers exchange secrets and sign messages without sharing keys beforehand.",
        summary:
          "Turning complexity asymmetry into a lock, public-key cryptography made e-commerce, HTTPS, and digital signatures possible.",
        repliesTo: [
          {
            id: "cs-shannon-switching",
            note: "Moves Shannon's secret-key secrecy into asymmetric computational hardness.",
          },
          {
            id: "cs-cook-levin-np",
            note: "Exploits trapdoor computational hardness (factoring & discrete logs) as a security primitive.",
          },
        ],
      },
      {
        id: "cs-tcp-ip",
        title: "Packet Switching & TCP/IP",
        author: "Vint Cerf, Bob Kahn & ARPANET",
        year: "1974 / 1983",
        era: "cs-foundations-systems",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Connects incompatible networks via stateless packet routing and end-to-end reliable transport.",
        summary:
          "Keeping intelligence at the network edges rather than in central switches, TCP/IP enabled the global Internet.",
        repliesTo: [
          {
            id: "cs-unix-c",
            note: "BSD Unix's open sockets implementation helped spread TCP/IP globally.",
          },
        ],
      },

      // === ERA 4: OPEN SOURCE, EXPERT SYSTEMS, BACKPROP & THE WEB (11) ===
      {
        id: "cs-ml-types",
        title: "ML, Hindley–Milner Type Inference & Functional Purity",
        author: "Robin Milner, Luca Cardelli & Haskell Committee",
        year: "1978 / 1990",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Combines static type safety without verbose annotations (ML) and pure lazy functional programming (Haskell).",
        summary:
          "Grounded in Curry–Howard proofs-as-programs, ML and Haskell shaped modern type systems across Rust, Swift, and TypeScript.",
        repliesTo: [
          {
            id: "cs-lisp",
            note: "Adds static Hindley–Milner type safety to Lisp-style higher-order functions.",
          },
          {
            id: "cs-dijkstra-structured",
            note: "Encodes program invariants directly into static type systems.",
          },
        ],
      },
      {
        id: "cs-expert-systems",
        title: "Knowledge-Based Expert Systems",
        author: "Edward Feigenbaum & MYCIN",
        year: "1976 / 1982",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Encodes domain specialists' if-then rules into commercial AI—before brittle maintenance triggers the Second AI Winter.",
        summary:
          "Expert systems like MYCIN and XCON proved symbolic rules could solve narrow industrial tasks, yet collapsed under the 'knowledge-acquisition bottleneck.'",
        repliesTo: [
          {
            id: "cs-dartmouth-ai",
            note: "Pivots symbolic AI from general theorem proving to narrow domain rulebases.",
          },
        ],
      },
      {
        id: "cs-risc",
        title: "RISC (Reduced Instruction Set Computing)",
        author: "David Patterson & John Hennessy",
        year: "1980 / 1981",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "systems-arch",
        tagline: "Replaces bloated microcoded CISC instructions with simple, uniform, pipelined operations—powering ARM and modern chips.",
        summary:
          "Patterson and Hennessy showed quantitative compiler-aware hardware simplicity outperformed complex instructions.",
        repliesTo: [
          {
            id: "cs-ibm360",
            note: "Overturns CISC mainframe instruction complexity with lean pipelined load-store design.",
          },
        ],
      },
      {
        id: "cs-gnu-free-software",
        title: "GNU Project & the GPL (Copyleft)",
        author: "Richard Stallman",
        year: "1983 / 1989",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "languages-software",
        tagline: "Uses copyright law recursively ('copyleft') to guarantee users the four freedoms to run, study, modify, and share software.",
        summary:
          "Building GCC, Emacs, and the GNU toolchain, Stallman forged the ethical and legal foundation of free software.",
        repliesTo: [
          {
            id: "cs-unix-c",
            note: "Creates a free, non-proprietary clone of the Unix toolchain.",
          },
        ],
      },
      {
        id: "cs-backprop",
        title: "Learning Representations by Back-Propagating Errors",
        author: "David Rumelhart, Geoffrey Hinton & Ronald Williams",
        year: "1986",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "neural-ml",
        tagline: "Popularizes multi-layer chain-rule gradient descent—overcoming Minsky & Papert's XOR barrier.",
        summary:
          "Backpropagation allowed hidden layers to learn internal representations automatically, reviving connectionist AI.",
        repliesTo: [
          {
            id: "cs-minsky-papert",
            note: "Overcomes the single-layer XOR limitation by training hidden layers with chain-rule gradients.",
          },
        ],
      },
      {
        id: "cs-pearl-bayes",
        title: "Probabilistic Reasoning & Causality (Bayesian Networks)",
        author: "Judea Pearl",
        year: "1988 / 2000",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Replaces brittle boolean if-then rules with directed acyclic graphs of probability and formal causal do-calculus.",
        summary:
          "Pearl rescued AI reasoning from rigid logic by embracing uncertainty, belief propagation, and intervention.",
        repliesTo: [
          {
            id: "cs-expert-systems",
            note: "Solves rule-based expert systems' brittleness through principled probabilistic graphs.",
          },
        ],
      },
      {
        id: "cs-brooks-subsumption",
        title: "Intelligence Without Representation (Embodied Robotics)",
        author: "Rodney Brooks",
        year: "1986 / 1991",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "symbolic-ai",
        tagline: "Argues 'the world is its own best model'—building insect-like robots from reactive sensor-motor layers rather than world models.",
        summary:
          "Rebelling against slow symbolic planning, Brooks's subsumption architecture led to practical autonomous robots like Roomba.",
        repliesTo: [
          {
            id: "cs-eliza-shrdlu",
            note: "Rejects disembodied symbolic world-modeling in favor of reactive physical embodiment.",
          },
        ],
      },
      {
        id: "cs-lenet-cnn",
        title: "Convolutional Neural Networks (LeNet)",
        author: "Yann LeCun et al.",
        year: "1989 / 1998",
        era: "cs-pc-net-connectionism",
        universalEra: "twentieth-century",
        tradition: "neural-ml",
        tagline: "Bakes translation-invariant receptive fields into neural networks—reading handwritten checks at scale.",
        summary:
          "Inspired by visual cortex simple/complex cells, LeNet proved spatial weight sharing could learn features directly from raw pixels.",
        repliesTo: [
          {
            id: "cs-backprop",
            note: "Applies backpropagation directly to translation-invariant spatial convolutions.",
          },
        ],
      },
      {
        id: "cs-lamport-paxos",
        title: "Logical Clocks, Paxos & Distributed Consensus",
        author: "Leslie Lamport & Barbara Liskov",
        year: "1978 / 1989 / 1998",
        era: "cs-pc-net-connectionism",
        universalEra: "later",
        tradition: "systems-arch",
        tagline: "Solves how unreliable machines across a network agree on state order despite crashes and Byzantine faults.",
        summary:
          "Lamport's logical timestamps and Paxos (plus Liskov's PBFT) underpin every cloud database, Raft cluster, and blockchain.",
        repliesTo: [
          {
            id: "cs-tcp-ip",
            note: "Builds fault-tolerant consensus atop unreliable packet networks.",
          },
          {
            id: "cs-codd-sql",
            note: "Extends single-machine ACID consistency across distributed replicas.",
          },
        ],
      },
      {
        id: "cs-www-http",
        title: "HTTP, HTML & The World Wide Web",
        author: "Tim Berners-Lee",
        year: "1989 / 1991",
        era: "cs-pc-net-connectionism",
        universalEra: "later",
        tradition: "languages-software",
        tagline: "Marries hypertext, URLs, and stateless HTTP over TCP/IP—gifting the global web royalty-free to the public.",
        summary:
          "Built at CERN to link research documents, the Web turned the Internet into a universal, permissionless publishing platform.",
        repliesTo: [
          {
            id: "cs-tcp-ip",
            note: "Layers universal hypertext (HTTP/HTML) directly over TCP/IP.",
          },
          {
            id: "cs-engelbart-demo",
            note: "Realizes Engelbart's hypertext links at planetary scale.",
          },
        ],
      },
      {
        id: "cs-linux-open-source",
        title: "Linux Kernel & Open-Source Bazaar",
        author: "Linus Torvalds & Eric S. Raymond",
        year: "1991 / 1997",
        era: "cs-pc-net-connectionism",
        universalEra: "later",
        tradition: "systems-arch",
        tagline: "Combines Torvalds's Unix-like kernel with the GNU toolchain and distributed 'bazaar' collaboration to power the cloud.",
        summary:
          "Proving thousands of volunteer and corporate hackers could out-engineer closed cathedrals, Linux became the bedrock of servers, Android, and supercomputers.",
        repliesTo: [
          {
            id: "cs-gnu-free-software",
            note: "Pairs Torvalds's kernel with Stallman's GNU toolchain and GPL license.",
          },
          {
            id: "cs-brooks-mmm",
            note: "Challenges Brooks's communication-overhead law with modular internet-coordinated development.",
          },
        ],
      },

      // === ERA 5: WEB SCALE, STATISTICAL ML, GPUS & IMAGENET (10) ===
      {
        id: "cs-java-python-js",
        title: "Python, Java & JavaScript",
        author: "Guido van Rossum, James Gosling & Brendan Eich",
        year: "1991 / 1995",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "languages-software",
        tagline: "Defines modern developer ecosystems: readable glue/ML (Python), JVM enterprise portability (Java), and browser ubiquity (JavaScript).",
        summary:
          "Garbage-collected high-level languages traded raw C manual memory control for developer velocity, web interactivity, and scientific libraries.",
        repliesTo: [
          {
            id: "cs-unix-c",
            note: "Trades C's manual pointers for garbage-collected safety and rapid iteration.",
          },
          {
            id: "cs-www-http",
            note: "JavaScript turns static HTML pages into programmable web applications.",
          },
        ],
      },
      {
        id: "cs-svm-statml",
        title: "Support Vector Machines, Random Forests & Statistical Learning",
        author: "Vladimir Vapnik & Leo Breiman",
        year: "1995 / 2001",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Surpasses 1990s neural nets with convex kernel margins (SVMs) and ensemble decision trees (Random Forests).",
        summary:
          "Prioritizing mathematical generalization bounds over brittle non-convex neural optimization, statistical ML dominated the 2000s.",
        repliesTo: [
          {
            id: "cs-backprop",
            note: "Challenges non-convex neural nets with convex kernel margins and ensemble trees.",
          },
        ],
      },
      {
        id: "cs-deep-blue",
        title: "Deep Blue Defeats Garry Kasparov",
        author: "Feng-hsiung Hsu, Murray Campbell & IBM",
        year: "1997",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "symbolic-ai",
        tagline: "Topples the reigning human world chess champion using custom VLSI chips evaluating 200 million positions per second.",
        summary:
          "Deep Blue proved brute-force alpha-beta tree search on specialized silicon could defeat human grandmaster intuition—even without human-like understanding.",
        repliesTo: [
          {
            id: "cs-dartmouth-ai",
            note: "Realizes Newell, Simon, and Shannon's 1950s chess-search vision via custom VLSI speed.",
          },
        ],
      },
      {
        id: "cs-lstm",
        title: "Long Short-Term Memory (LSTM)",
        author: "Sepp Hochreiter & Jürgen Schmidhuber",
        year: "1997",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Solves the vanishing-gradient problem with gated memory cells, enabling neural networks to learn long sequences.",
        summary:
          "For nearly two decades before Transformers, LSTMs powered speech recognition, machine translation, and sequence modeling.",
        repliesTo: [
          {
            id: "cs-backprop",
            note: "Fixes backpropagation's vanishing gradients across long temporal sequences.",
          },
        ],
      },
      {
        id: "cs-rl-sutton-barto",
        title: "Reinforcement Learning: An Introduction",
        author: "Richard S. Sutton & Andrew G. Barto",
        year: "1998",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Codifies temporal-difference learning, Q-learning, and policy gradients—learning optimal behavior from reward signals alone.",
        summary:
          "Sutton and Barto unified dynamic programming and animal-learning psychology into the standard mathematical framework for sequential decision-making.",
        repliesTo: [
          {
            id: "cs-turing-imitation",
            note: "Formalizes Turing's 'pleasure-pain' reward-based education for child machines.",
          },
        ],
      },
      {
        id: "cs-pagerank-mapreduce",
        title: "PageRank, GFS & MapReduce",
        author: "Larry Page, Sergey Brin, Jeffrey Dean & Sanjay Ghemawat",
        year: "1998 / 2004",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "systems-arch",
        tagline: "Turns the Web's hyperlink graph into search authority (PageRank) and distributes petabyte indexing across commodity server clusters.",
        summary:
          "Instead of buying expensive supercomputers, Google built fault-tolerant distributed storage and parallel batch processing on thousands of cheap PCs.",
        repliesTo: [
          {
            id: "cs-www-http",
            note: "Indexes and ranks the exploding World Wide Web via link-graph authority.",
          },
          {
            id: "cs-lamport-paxos",
            note: "Scales fault-tolerant distributed storage across commodity data-center fleets.",
          },
        ],
      },
      {
        id: "cs-shor-quantum",
        title: "Quantum Algorithms (Shor's Factoring & Grover's Search)",
        author: "Peter Shor & Lov Grover",
        year: "1994 / 1996",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "theory-algorithms",
        tagline: "Shows quantum superposition and interference can factor large integers exponentially faster—threatening RSA.",
        summary:
          "Shor and Grover turned quantum mechanics from a physics curiosity into a concrete algorithmic threat and post-quantum cryptography driver.",
        repliesTo: [
          {
            id: "cs-diffie-rsa",
            note: "Demonstrates that quantum computers could break RSA and Diffie–Hellman.",
          },
          {
            id: "cs-cook-levin-np",
            note: "Explores complexity classes (BQP) beyond classical Turing machines.",
          },
        ],
      },
      {
        id: "cs-git-github",
        title: "Git & Distributed Social Coding",
        author: "Linus Torvalds & GitHub",
        year: "2005 / 2008",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "languages-software",
        tagline: "Turns source history into content-addressed Merkle DAGs and pull requests—scaling global collaborative software.",
        summary:
          "Created in days to manage Linux kernel patches, Git plus GitHub's pull-request workflow standardized open-source and enterprise engineering.",
        repliesTo: [
          {
            id: "cs-linux-open-source",
            note: "Built specifically to scale distributed Linux kernel patch collaboration.",
          },
        ],
      },
      {
        id: "cs-cuda-gpgpu",
        title: "CUDA & General-Purpose GPU Computing",
        author: "Ian Buck & NVIDIA",
        year: "2006 / 2007",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "systems-arch",
        tagline: "Opens massively parallel video-game shading silicon to general matrix math—creating deep learning's accidental hardware engine.",
        summary:
          "By letting researchers write C-like kernels for thousands of GPU cores, CUDA unlocked orders-of-magnitude speedups for dense linear algebra.",
        repliesTo: [
          {
            id: "cs-unix-c",
            note: "Exposes massively parallel GPU hardware through C-family CUDA kernels.",
          },
        ],
      },
      {
        id: "cs-imagenet",
        title: "ImageNet (Data-First Computer Vision)",
        author: "Fei-Fei Li et al.",
        year: "2009",
        era: "cs-web-scale-ml",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Proves scaling labeled data (14 million images, 20,000 categories) matters as much as clever hand-crafted vision algorithms.",
        summary:
          "ImageNet's annual benchmark created the crucible where deep convolutional networks dramatically outperformed classical vision.",
        repliesTo: [
          {
            id: "cs-svm-statml",
            note: "Shifts focus from hand-engineered features + SVMs to massive labeled datasets.",
          },
        ],
      },

      // === ERA 6: DEEP LEARNING REVOLUTION, CLOUD NATIVE & TRANSFORMERS (10) ===
      {
        id: "cs-alexnet",
        title: "AlexNet (ImageNet Breakthrough)",
        author: "Alex Krizhevsky, Ilya Sutskever & Geoffrey Hinton",
        year: "2012",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Trains an 8-layer CNN on two gaming GPUs with ReLU and dropout—halving ImageNet error and igniting the Deep Learning boom.",
        summary:
          "AlexNet vindicated decades of unfashionable connectionism overnight, triggering an industry-wide shift to end-to-end GPU-trained neural nets.",
        repliesTo: [
          {
            id: "cs-lenet-cnn",
            note: "Scales LeNet's convolutional architecture with ReLU activations and dropout.",
          },
          {
            id: "cs-cuda-gpgpu",
            note: "Uses NVIDIA CUDA GPUs to make deep neural training practical.",
          },
          {
            id: "cs-imagenet",
            note: "Shatters the ImageNet benchmark, beating classical vision pipelines.",
          },
        ],
      },
      {
        id: "cs-word2vec-seq2seq",
        title: "Word2Vec, Seq2Seq & Additive Attention",
        author: "Tomas Mikolov, Dzmitry Bahdanau, Kyunghyun Cho & Yoshua Bengio",
        year: "2013 / 2014",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Maps words into geometric vector spaces ('king − man + woman ≈ queen') and lets neural translators attend across sentences.",
        summary:
          "Dense embeddings and Bahdanau's soft attention mechanism bridged discrete language symbols and continuous differentiable computation.",
        repliesTo: [
          {
            id: "cs-lstm",
            note: "Pairs recurrent encoders/decoders with dynamic attention over source words.",
          },
          {
            id: "cs-alexnet",
            note: "Brings deep representation learning from vision into natural language.",
          },
        ],
      },
      {
        id: "cs-docker-k8s",
        title: "Containers & Cloud-Native Orchestration",
        author: "Solomon Hykes (Docker) & Google Borg / Kubernetes",
        year: "2013 / 2014",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "systems-arch",
        tagline: "Packages code and dependencies into lightweight Linux namespace containers scheduled declaratively across clouds.",
        summary:
          "Docker and Kubernetes standardized immutable cloud deployment, microservices, and elastic GPU/CPU clusters.",
        repliesTo: [
          {
            id: "cs-linux-open-source",
            note: "Builds lightweight containers directly atop Linux cgroups and namespaces.",
          },
          {
            id: "cs-pagerank-mapreduce",
            note: "Open-sources Google's Borg cluster-management lessons as Kubernetes.",
          },
        ],
      },
      {
        id: "cs-gans-diffusion",
        title: "GANs & Denoising Diffusion Models",
        author: "Ian Goodfellow; Jascha Sohl-Dickstein & Jonathan Ho",
        year: "2014 / 2020",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Turns neural networks into photorealistic image generators—first via adversarial games (GANs), then iterative noise reversal (Diffusion).",
        summary:
          "Generative modeling crossed from blurry toy digits to photorealistic synthesis, culminating in Stable Diffusion, Midjourney, and Sora.",
        repliesTo: [
          {
            id: "cs-alexnet",
            note: "Reverses deep CNN discrimination into high-resolution visual synthesis.",
          },
        ],
      },
      {
        id: "cs-rust-memory",
        title: "Rust (Ownership & Fearless Concurrency)",
        author: "Graydon Hoare & Mozilla",
        year: "2015",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "languages-software",
        tagline: "Eliminates whole classes of C/C++ memory-corruption and data-race bugs at compile time without a garbage collector.",
        summary:
          "Borrowing affine/linear type ideas from ML, Rust proved systems programming could achieve both C-level speed and static memory safety.",
        repliesTo: [
          {
            id: "cs-unix-c",
            note: "Solves C's decades-long legacy of buffer overflows and use-after-free bugs.",
          },
          {
            id: "cs-ml-types",
            note: "Adapts ML-family algebraic types and affine ownership tracking for systems code.",
          },
        ],
      },
      {
        id: "cs-alphago",
        title: "AlphaGo & AlphaZero",
        author: "David Silver, Demis Hassabis & DeepMind",
        year: "2016 / 2017",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Conquers Go—long thought immune to search—by fusing Monte Carlo tree search with deep self-play RL (Move 37).",
        summary:
          "AlphaZero went further, learning chess, shogi, and Go from scratch in hours with zero human game data.",
        repliesTo: [
          {
            id: "cs-deep-blue",
            note: "Replaces brute-force human-tuned evaluation with learned neural intuition + tree search.",
          },
          {
            id: "cs-rl-sutton-barto",
            note: "Scales reinforcement learning via deep self-play policy and value networks.",
          },
        ],
      },
      {
        id: "cs-transformer",
        title: "Attention Is All You Need (The Transformer)",
        author: "Ashish Vaswani, Noam Shazeer et al.",
        year: "2017",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Discards sequential recurrence entirely for parallelizable self-attention—unlocking massive GPU training scale.",
        summary:
          "By letting every token attend to every other token simultaneously, the Transformer became the universal backbone of modern AI.",
        repliesTo: [
          {
            id: "cs-word2vec-seq2seq",
            note: "Drops recurrent LSTMs to make Bahdanau-style attention the sole architecture.",
          },
          {
            id: "cs-cuda-gpgpu",
            note: "Designed specifically to parallelize matrix multiplications cleanly across GPUs/TPUs.",
          },
        ],
      },
      {
        id: "cs-bert-gpt",
        title: "BERT & GPT (Pretraining + Transfer Learning)",
        author: "Jacob Devlin & Alec Radford",
        year: "2018 / 2019",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Shows self-supervised next-token or masked prediction on raw internet text creates general-purpose language engines.",
        summary:
          "Replacing task-specific labeled datasets with unsupervised web-scale pretraining unified NLP under one paradigm.",
        repliesTo: [
          {
            id: "cs-transformer",
            note: "Scales Transformer encoders (BERT) and autoregressive decoders (GPT) via self-supervision.",
          },
        ],
      },
      {
        id: "cs-bitter-lesson",
        title: "The Bitter Lesson",
        author: "Richard S. Sutton",
        year: "2019",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Argues 70 years of AI prove general methods leveraging raw compute (search & learning) always beat clever human domain heuristics.",
        summary:
          "Sutton's short essay became the unofficial manifesto of the scaling era.",
        repliesTo: [
          {
            id: "cs-expert-systems",
            note: "Diagnoses why hand-crafted domain rules repeatedly lose to general learning.",
          },
          {
            id: "cs-alphago",
            note: "Cites AlphaZero's tabula-rasa self-play over human heuristics as prime proof.",
          },
        ],
      },
      {
        id: "cs-alignment-foundations",
        title: "Concrete Problems in AI Safety & Human Compatible",
        author: "Nick Bostrom, Dario Amodei, Chris Olah & Stuart Russell",
        year: "2014–2019",
        era: "cs-deep-learning-cloud",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Turns philosophical worries about superintelligence into concrete engineering problems: reward hacking, distributional shift, and corrigibility.",
        summary:
          "As deep learning accelerated, AI safety researchers formalized how misspecified objectives and goal misgeneralization could fail dangerously.",
        repliesTo: [
          {
            id: "cs-rl-sutton-barto",
            note: "Exposes reward hacking and Goodhart's Law in misspecified RL objectives.",
          },
        ],
      },

      // === ERA 7: SCALING LAWS, FOUNDATION MODELS & AGENTIC AI (11) ===
      {
        id: "cs-scaling-laws",
        title: "Neural Scaling Laws & Chinchilla Compute-Optimal Training",
        author: "Jared Kaplan et al. & Jordan Hoffmann et al.",
        year: "2020 / 2022",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Discovers smooth power-law predictability linking loss to parameters, tokens, and FLOPs—turning AI into an engineering science of scale.",
        summary:
          "Kaplan and DeepMind's Chinchilla showed larger models trained on proportional tokens reliably unlock capabilities before training even begins.",
        repliesTo: [
          {
            id: "cs-bert-gpt",
            note: "Measures predictable power-law gains across orders of magnitude of GPT scale.",
          },
          {
            id: "cs-bitter-lesson",
            note: "Quantifies Sutton's compute-scaling thesis into empirical power laws.",
          },
        ],
      },
      {
        id: "cs-gpt3-incontext",
        title: "GPT-3: Language Models Are Few-Shot Learners",
        author: "Tom Brown et al. (OpenAI)",
        year: "2020",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Reveals 'in-context learning'—a 175B-parameter model adapts to brand-new tasks from a few examples in its prompt alone.",
        summary:
          "Prompting replaced fine-tuning for many tasks, birthing foundation models and prompt engineering.",
        repliesTo: [
          {
            id: "cs-bert-gpt",
            note: "Scales GPT-2 100x to discover emergent few-shot in-context learning.",
          },
          {
            id: "cs-scaling-laws",
            note: "Puts neural scaling laws into practice at 175-billion-parameter scale.",
          },
        ],
      },
      {
        id: "cs-alphafold2",
        title: "AlphaFold 2 (AI for Science)",
        author: "John Jumper, Demis Hassabis & DeepMind",
        year: "2020 / 2021",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "neural-ml",
        tagline: "Solves the 50-year protein-folding grand challenge at atomic accuracy, inaugurating AI-accelerated scientific discovery.",
        summary:
          "Combining evolutionary sequence alignments with geometric equivariant attention, AlphaFold predicted structures for virtually all known proteins.",
        repliesTo: [
          {
            id: "cs-alexnet",
            note: "AlexNet's 2012 result, from Hinton's group, is the breakthrough from which Science dates the deep-learning era that led to AlphaFold.",
          },
          {
            id: "cs-alphago",
            note: "Redirects DeepMind's geometric deep learning from board games to structural biology.",
          },
          {
            id: "cs-transformer",
            note: "Adapts Evoformer attention blocks directly to 3D amino-acid geometry.",
          },
        ],
      },
      {
        id: "cs-rlhf-chatgpt",
        title: "InstructGPT, RLHF & ChatGPT",
        author: "Paul Christiano, Long Ouyang & OpenAI",
        year: "2022",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Uses Reinforcement Learning from Human Feedback (RLHF) to align raw next-token predictors into helpful conversational assistants.",
        summary:
          "Post-training preference alignment turned unpredictable autocomplete engines into ChatGPT, sparking the fastest technology adoption in history.",
        repliesTo: [
          {
            id: "cs-gpt3-incontext",
            note: "Aligns raw GPT-3 text completion to follow human instructions safely.",
          },
          {
            id: "cs-alignment-foundations",
            note: "Deploys Paul Christiano's human-preference RLHF alignment at global scale.",
          },
        ],
      },
      {
        id: "cs-open-weights-lora",
        title: "Parameter-Efficient Fine-Tuning & Frontier Open Weights",
        author: "Edward Hu (LoRA), Meta LLaMA & DeepSeek",
        year: "2021 / 2023–2025",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Democratizes frontier models via low-rank adapters (LoRA), Mixture-of-Experts efficiency, and downloadable open weights.",
        summary:
          "Breaking closed-API monopolies, LLaMA, Mistral, Qwen, and DeepSeek brought frontier performance onto local workstations and open research.",
        repliesTo: [
          {
            id: "cs-linux-open-source",
            note: "Brings open-source collaborative hacking into frontier AI weights and tooling.",
          },
          {
            id: "cs-gpt3-incontext",
            note: "Proves smaller, compute-optimal open-weight models can rival giant closed APIs.",
          },
        ],
      },
      {
        id: "cs-multimodal-world",
        title: "Unified Vision, Audio, Text & World Models",
        author: "CLIP, Native Multimodal Models & Video World Simulators",
        year: "2021–2025",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Fuses pixels, waveforms, 3D actions, and text inside unified token spaces—toward interactive world simulators.",
        summary:
          "Moving beyond text-only chat, native multimodal architectures see screens, hear voice emotion, and simulate physical dynamics.",
        repliesTo: [
          {
            id: "cs-gans-diffusion",
            note: "Integrates visual generation and diffusion into unified multimodal architectures.",
          },
          {
            id: "cs-rlhf-chatgpt",
            note: "Expands conversational assistants from text to real-time sight, voice, and video.",
          },
        ],
      },
      {
        id: "cs-mech-interp",
        title: "Mechanistic Interpretability & Scalable Oversight",
        author: "Chris Olah (Anthropic), Constitutional AI & Sparse Autoencoders",
        year: "2021–Present",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Reverse-engineers internal neural circuits into human-readable concepts while using AI-assisted constitutional feedback to scale oversight.",
        summary:
          "Treating neural weights like compiled binaries to be disassembled, mechanistic interpretability seeks to inspect deception and reasoning before deployment.",
        repliesTo: [
          {
            id: "cs-alignment-foundations",
            note: "Moves AI safety inside the black box via circuit analysis and Constitutional AI.",
          },
          {
            id: "cs-rlhf-chatgpt",
            note: "Supplements noisy human feedback with principle-driven AI oversight.",
          },
        ],
      },
      {
        id: "cs-formal-ai",
        title: "Neural Theorem Proving & Verified Code",
        author: "Lean, AlphaProof & Neuro-Symbolic Verification",
        year: "2022–Present",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "theory-algorithms",
        tagline: "Reunites neural intuition with formal proof checkers (Lean)—generating Olympiad math proofs and mathematically verified software.",
        summary:
          "Where probabilistic LLMs hallucinate, pairing them with deterministic proof assistants lets neural search explore proofs verified with 100% certainty.",
        repliesTo: [
          {
            id: "cs-dijkstra-structured",
            note: "Fulfills Dijkstra's dream of formally verified code using AI proof search.",
          },
          {
            id: "cs-alphago",
            note: "Applies AlphaZero-style tree search to formal mathematical proof states.",
          },
        ],
      },
      {
        id: "cs-test-time-reasoning",
        title: "Test-Time Compute & Reasoning Models",
        author: "Chain-of-Thought, Reinforcement-Learned Reasoning & DeepSeek-R1",
        year: "2024–2025",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Shifts scaling from training-only to 'thinking longer' at inference—using RL on verifiable math and code to learn self-correction.",
        summary:
          "Instead of blurting out an answer in one forward pass, reasoning models allocate variable test-time compute to backtrack, test hypotheses, and verify.",
        repliesTo: [
          {
            id: "cs-scaling-laws",
            note: "Adds a second scaling axis—test-time inference compute—beside pretraining scale.",
          },
          {
            id: "cs-alphago",
            note: "Reunites RL self-play and search with pretrained language models.",
          },
        ],
      },
      {
        id: "cs-agentic-coding",
        title: "Agentic Loops & AI-Native Software Engineering",
        author: "Tool Use, MCP & Autonomous Software Agents",
        year: "2024–Present",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Connects reasoning models to shells, browsers, editors, and test suites—shifting software from manual syntax writing to agent orchestration.",
        summary:
          "Equipped with standardized tool protocols and terminal sandboxes, models plan multi-file changes, run tests, inspect failures, and iterate autonomously.",
        repliesTo: [
          {
            id: "cs-test-time-reasoning",
            note: "Embeds test-time reasoning inside live edit-run-verify tool loops.",
          },
          {
            id: "cs-git-github",
            note: "Transforms repositories and CI pipelines into native workspaces for AI agents.",
          },
          {
            id: "cs-brooks-mmm",
            note: "Reshapes Brooks's software team coordination around human-agent orchestration.",
          },
        ],
      },
      {
        id: "cs-compute-governance",
        title: "Data-Center Gigawatts, Chips & Global AI Policy",
        author: "Sovereign Compute, AI Governance & The Energy Bottleneck",
        year: "2023–Present",
        era: "cs-foundation-agents",
        universalEra: "later",
        tradition: "llms-agents",
        tagline: "Turns semiconductor lithography, nuclear/grid power, and export controls into the decisive geopolitical bottleneck of computation.",
        summary:
          "As training runs approach gigawatt campuses, computer science collides directly with electrical grids, Taiwan chip fabs, and international treaties.",
        repliesTo: [
          {
            id: "cs-scaling-laws",
            note: "Follows exponential compute demand straight into physical power and silicon limits.",
          },
          {
            id: "cs-docker-k8s",
            note: "Scales cloud orchestration into planet-scale AI supercomputing clusters.",
          },
          {
            id: "cs-alignment-foundations",
            note: "Translates technical safety concerns into chip-level governance and international policy.",
          },
        ],
      },
    ],
  });
})();

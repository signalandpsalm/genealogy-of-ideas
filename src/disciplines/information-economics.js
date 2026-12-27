(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  // Helper: one reply link.
  function r(id, note) {
    return { id: id, note: note };
  }

  window.GenealogyDisciplines.push({
    id: "information-economics",
    name: "Information, Cryptography & Money",
    shortName: "Info & Crypto",
    color: "#4d7c0f",
    soft: "#ecfccb",
    subtitle:
      "An information strand running beside mainstream economics — ciphers, ledgers and computing meet the price system, and end in Bitcoin and crypto-economics",
    emptyIntro:
      "Economics has always run on information technology, from Fibonacci's numerals and Pacioli's ledger to Babbage, who was economist, computer designer and codebreaker at once. In the 20th century the three fields converged: Mises and Hayek made economics a problem of information, Turing and Shannon built computing and information theory partly out of wartime codebreaking, Hurwicz showed how to design institutions for people with private information, and Diffie–Hellman and RSA made trust between strangers a matter of mathematics. Satoshi joined them: a Pacioli-style ledger, secured by cryptography, kept honest by game theory — an answer to Menger's question of where money comes from. The open tension throughout is Lange's computer planning against Hayek's prices, still alive in Cockshott against the Austrians and CBDCs against Bitcoin.",
    storageKeys: {
      books: "ptree_custom_books_v1:information-economics",
      progress: "ptree_progress_v1:information-economics",
    },
    traditions: [
      { id: "econ", label: "Economics", color: "#15803d", soft: "#dcfce7" },
      { id: "money", label: "Money", color: "#a16207", soft: "#fef9c3" },
      { id: "info", label: "Information", color: "#0369a1", soft: "#e0f2fe" },
      { id: "compute", label: "Computation", color: "#4338ca", soft: "#e0e7ff" },
      { id: "crypto", label: "Cryptography", color: "#7c3aed", soft: "#ede9fe" },
      { id: "mechanism", label: "Games & Mechanisms", color: "#c2410c", soft: "#ffedd5" },
      { id: "critique", label: "Dissent & Critique", color: "#b91c1c", soft: "#fee2e2" },
    ],
    eras: [
      { id: "ciphers", label: "Ciphers and Numerals", period: "c. 50 BC – 1202", universalEra: "medieval" },
      { id: "renaissance", label: "Cipher Disks and Double Entry", period: "1467 – 1494", universalEra: "renaissance-reformation" },
      { id: "calculation", label: "Binary and the Invisible Hand", period: "1703 – 1776", universalEra: "early-modern" },
      { id: "machines", label: "Machines, Money & Systems", period: "1832 – 1892", universalEra: "radical-19c" },
      { id: "information-turn", label: "The Information Turn", period: "1917 – 1949", universalEra: "twentieth-century" },
      { id: "games", label: "Games, Mechanisms & Asymmetric Information", period: "1950 – 1973", universalEra: "twentieth-century" },
      { id: "public-key", label: "The Public-Key Revolution", period: "1976 – 1985", universalEra: "twentieth-century" },
      { id: "cypherpunks", label: "Cypherpunks and the Road to Bitcoin", period: "1990 – 1998", universalEra: "later" },
      { id: "bitcoin", label: "Bitcoin and After", period: "2006 – 2025", universalEra: "later" },
    ],
    corePath: [
      "info-pacioli",
      "info-menger",
      "info-mises",
      "info-lange",
      "info-hayek",
      "info-shannon",
      "info-diffie-hellman",
      "info-rsa",
      "info-merkle",
      "info-haber-stornetta",
      "info-dwork-naor",
      "info-back-dai",
      "info-satoshi",
      "info-ethereum",
    ],
    books: [
      // ── Ciphers and Numerals ──
      {
        id: "info-caesar",
        title: "The Caesar cipher",
        author: "Julius Caesar (as described by Suetonius)",
        year: "c. 50 BC",
        era: "ciphers",
        universalEra: "classical-late",
        tradition: "crypto",
        tagline: "Shift every letter three places, and an intercepted order means nothing to the enemy.",
        summary:
          "Suetonius reports that Caesar wrote confidential letters by replacing each letter with the one three places further on in the alphabet, D for A and so on. It is the simplest substitution cipher and the classic starting point of cryptography as a practice: a secret method protecting military orders that might be intercepted.",
        repliesToExternal: ["The need to send military orders that cannot be read if intercepted"],
        repliesTo: [],
      },
      {
        id: "info-al-kindi",
        title: "On Deciphering Cryptographic Messages",
        author: "Al-Kindī",
        year: "9th c.",
        era: "ciphers",
        universalEra: "early-medieval",
        tradition: "crypto",
        tagline: "Count how often each letter appears and the substitution cipher falls.",
        summary:
          "The Baghdad philosopher wrote the first known description of frequency analysis: in any language some letters occur far more often than others, so the most common symbol in a long ciphertext probably stands for the most common letter. It is the first systematic codebreaking method and an early use of statistics. The manuscript was rediscovered in an Istanbul archive in 1987.",
        repliesTo: [
          r("info-caesar", "Breaks every simple substitution cipher of the Caesar kind."),
        ],
      },
      {
        id: "info-fibonacci",
        title: "Liber Abaci",
        author: "Leonardo of Pisa (Fibonacci)",
        year: "1202",
        era: "ciphers",
        tradition: "info",
        tagline: "Hindu-Arabic numerals and commercial arithmetic for merchants: economics' first information technology.",
        summary:
          "A Pisan merchant's son who learned Arab arithmetic in North Africa brought the Hindu-Arabic numerals, with zero and place value, to Europe. Liber Abaci teaches merchants to calculate prices, interest, currency exchange and partnerships with them, far faster than Roman numerals and the counting board allowed. The rabbit problem that gives the Fibonacci sequence is one of its exercises.",
        repliesToExternal: ["Roman numerals and the counting board in commerce"],
        repliesTo: [],
      },

      // ── Cipher Disks and Double Entry ──
      {
        id: "info-alberti",
        title: "De componendis cifris (the cipher disk)",
        author: "Leon Battista Alberti",
        year: "c. 1467",
        era: "renaissance",
        tradition: "crypto",
        tagline: "Switch alphabets in the middle of the message, and letter counts reveal nothing.",
        summary:
          "The Renaissance architect invented the cipher disk, two concentric rings of letters, and with it the polyalphabetic cipher: the writer turns the disk every few words, so the same letter is enciphered in different ways and frequency analysis stops working. Alberti also described frequency analysis itself, rediscovered by the papal cipher secretaries; he did not know al-Kindī's treatise. Polyalphabetic ciphers dominated for four centuries.",
        repliesTo: [
          r("info-al-kindi", "Answers frequency analysis, the method al-Kindī first described, though Alberti knew it from Italian cipher offices."),
        ],
      },
      {
        id: "info-pacioli",
        title: "Summa de arithmetica (double-entry bookkeeping)",
        author: "Luca Pacioli",
        year: "1494",
        era: "renaissance",
        tradition: "info",
        tagline: "Record every transaction twice, as debit and credit, and the books check themselves.",
        summary:
          "A Franciscan mathematician and friend of Leonardo da Vinci printed the first full description of the Venetian merchants' method: each transaction is entered twice, as a debit in one account and a credit in another, so the books must balance and errors show up. The trusted ledger became the backbone of capitalism, and a distant ancestor of the blockchain.",
        repliesTo: [
          r("info-fibonacci", "Builds on the commercial arithmetic that Fibonacci's numerals made possible."),
        ],
      },

      // ── Binary and the Invisible Hand ──
      {
        id: "info-leibniz",
        title: "Explanation of Binary Arithmetic",
        author: "Gottfried Wilhelm Leibniz",
        year: "1703",
        era: "calculation",
        tradition: "compute",
        tagline: "Everything can be written in 0 and 1; one day disputes will be settled by saying 'let us calculate'.",
        summary:
          "Leibniz published his binary arithmetic, noting that the hexagrams of the Chinese I Ching, sent to him by the Jesuit Joachim Bouvet, seemed to follow the same pattern. He had also built a calculating machine, the stepped reckoner, and dreamed of a universal symbolic language in which reasoning would become calculation, so that two philosophers who disagreed could sit down and say: let us calculate.",
        repliesTo: [
          r("info-pacioli", "Carries the merchants' arithmetic toward mechanical calculation and a calculus of reasoning itself."),
        ],
      },
      {
        id: "info-smith",
        title: "The Wealth of Nations — the market as coordinator",
        author: "Adam Smith",
        year: "1776",
        era: "calculation",
        universalEra: "revolution-idealism",
        tradition: "econ",
        tagline: "Millions of people coordinate without any central planner.",
        summary:
          "Against the mercantilists, Smith shows how the division of labour and exchange let millions of strangers cooperate, each pursuing their own interest, led as if by an invisible hand. No one designs the outcome. Two centuries later Hayek and the information economists would read this as a distributed information system, in which prices carry knowledge that no single mind possesses.",
        repliesToExternal: ["Mercantilism"],
        repliesTo: [
          r("info-pacioli", "Moves from the merchant's ledger to the whole economy kept in order by exchange."),
        ],
      },

      // ── Machines, Money & Systems ──
      {
        id: "info-babbage",
        title: "On the Economy of Machinery / the Analytical Engine / breaking the Vigenère cipher",
        author: "Charles Babbage",
        year: "1832 / c. 1854",
        era: "machines",
        tradition: "compute",
        tagline: "One man joins all three fields: economist, designer of the first computer, and codebreaker.",
        summary:
          "Babbage wrote On the Economy of Machinery and Manufactures (1832), an analysis of the factory and the division of labour; designed the Analytical Engine, a programmable mechanical computer with punched cards borrowed from the Jacquard loom, for which Ada Lovelace wrote the first published program (1843); and around 1854 broke the Vigenère cipher, the polyalphabetic type descended from Alberti, though he never published the method.",
        repliesTo: [
          r("info-leibniz", "Builds the general-purpose calculating machine Leibniz imagined."),
          r("info-alberti", "Breaks the polyalphabetic Vigenère cipher, 'le chiffre indéchiffrable'."),
          r("info-smith", "Extends Smith's division of labour to the factory, and to mental labour itself."),
        ],
      },
      {
        id: "info-menger",
        title: "Principles of Economics / On the Origin of Money",
        author: "Carl Menger",
        year: "1871 / 1892",
        era: "machines",
        tradition: "money",
        tagline: "Money is not decreed by the state; it emerges as the most saleable good.",
        summary:
          "The founder of the Austrian school explains money without a lawgiver. In barter, traders accept goods that are easier to resell; the most saleable commodity, often a precious metal, gradually becomes the general medium of exchange, without anyone planning it. Bitcoin theorists later used the argument to explain how a new money could emerge from the market.",
        repliesToExternal: ["The theory that the state created money"],
        repliesTo: [
          r("info-smith", "Gives Smith's spontaneous order an account of how money itself arises."),
        ],
      },
      {
        id: "info-walras",
        title: "Elements of Pure Economics",
        author: "Léon Walras",
        year: "1874",
        era: "machines",
        tradition: "econ",
        tagline: "The whole economy is one system of simultaneous equations, solved by groping toward prices.",
        summary:
          "Walras treats all markets at once: supply and demand for every good depend on every price, giving a system of simultaneous equations. To explain how it is solved he imagines an auctioneer who calls out prices and adjusts them until every market clears (tâtonnement, 'groping'). The economy becomes, in effect, a computation, which is why later socialists thought a computer could perform it.",
        repliesToExternal: ["The classical economists' one-market-at-a-time reasoning, and Cournot's mathematics"],
        repliesTo: [
          r("info-smith", "Turns the invisible hand into a system of equations."),
        ],
      },
      {
        id: "info-kerckhoffs",
        title: "La cryptographie militaire",
        author: "Auguste Kerckhoffs",
        year: "1883",
        era: "machines",
        tradition: "crypto",
        tagline: "A cipher must stay secure even if the enemy knows everything about it except the key.",
        summary:
          "A Dutch-born linguist teaching in France set out principles for military ciphers in the telegraph age, the most famous being that a system must not depend on secrecy: it must stay secure even if it falls into enemy hands, with only the key kept secret. Kerckhoffs's principle is the basis of open, publicly reviewed cryptography, on which Bitcoin later relied.",
        repliesToExternal: ["Security through secrecy"],
        repliesTo: [
          r("info-babbage", "Draws the lesson of the Vigenère cipher's fall: secret methods get broken, so only the key should be secret."),
        ],
      },
      {
        id: "info-hollerith",
        title: "The punched-card tabulator (1890 US census)",
        author: "Herman Hollerith",
        year: "1890",
        era: "machines",
        tradition: "compute",
        tagline: "Count a nation by machine: the birth of data processing.",
        summary:
          "The 1880 US census had taken about eight years to tabulate by hand. Hollerith's electric tabulator read holes punched in cards, and the 1890 count was finished in a fraction of the time. His Tabulating Machine Company merged into the firm renamed IBM in 1924, and punched cards carried business and government data for most of the 20th century.",
        repliesToExternal: ["The impossibility of counting a nation by hand"],
        repliesTo: [
          r("info-babbage", "Turns the punched card, which Babbage took from the Jacquard loom, into an industry."),
        ],
      },

      // ── The Information Turn ──
      {
        id: "info-vernam",
        title: "The one-time pad",
        author: "Gilbert Vernam (with Joseph Mauborgne)",
        year: "1917",
        era: "information-turn",
        tradition: "crypto",
        tagline: "A random key as long as the message, used once, makes a cipher unbreakable.",
        summary:
          "An AT&T engineer built a teleprinter that combined each character of a message with a character from a key tape. The Army officer Joseph Mauborgne saw that if the key was truly random, as long as the message and never reused, the cipher could not be broken. The one-time pad is the only cipher proven perfectly secure, as Shannon later showed.",
        repliesTo: [
          r("info-alberti", "Takes the polyalphabetic idea to its limit: a new random alphabet for every letter."),
        ],
      },
      {
        id: "info-mises",
        title: "Economic Calculation in the Socialist Commonwealth",
        author: "Ludwig von Mises",
        year: "1920",
        era: "information-turn",
        tradition: "econ",
        tagline: "Without market prices for the means of production, planners cannot calculate.",
        summary:
          "Mises argued that a socialist economy without private ownership of the means of production would have no market prices for them, and so no way to compare the costs of different ways of producing things. Planners would be groping in the dark. The essay frames economics as a problem of information and calculation, and opened the socialist calculation debate.",
        repliesToExternal: ["Otto Neurath's plans for a moneyless, in-kind economy"],
        repliesTo: [
          r("info-menger", "Builds on Menger: only money prices, formed in exchange, make economic calculation possible."),
        ],
      },
      {
        id: "info-turing",
        title: "On Computable Numbers",
        author: "Alan Turing",
        year: "1936",
        era: "information-turn",
        tradition: "compute",
        tagline: "A universal machine defines what computation is, and shows some problems can never be computed.",
        summary:
          "To answer Hilbert's decision problem, whether a mechanical procedure can decide every mathematical statement, Turing imagined a simple machine reading and writing symbols on a tape, and a universal machine able to imitate any other. He proved that some problems, such as whether a program will halt, cannot be decided. The paper defines computation itself; Alonzo Church reached the same answer independently.",
        repliesToExternal: ["Hilbert's decision problem (Entscheidungsproblem)"],
        repliesTo: [
          r("info-leibniz", "Answers the heir of Leibniz's 'let us calculate': there are questions no machine can settle."),
        ],
      },
      {
        id: "info-lange",
        title: "On the Economic Theory of Socialism / The Computer and the Market",
        author: "Oskar Lange",
        year: "1936 – 1937 / 1967",
        era: "information-turn",
        tradition: "econ",
        tagline: "Planners can find the right prices by trial and error; later, a computer could solve the equations in seconds.",
        summary:
          "Lange answered Mises with Walras: a central planning board could set prices, watch for shortages and surpluses, and adjust them by trial and error, just like the Walrasian auctioneer. In 'The Computer and the Market' (1967) he went further: the equations of the economy could be fed into an electronic computer and solved in less than a second, making the market an old-fashioned calculating device.",
        repliesTo: [
          r("info-mises", "Replies that planners can simulate the market's price-setting."),
          r("info-walras", "Makes the planning board the Walrasian auctioneer."),
        ],
      },
      {
        id: "info-bletchley",
        title: "Breaking Enigma and Lorenz: the Bombe and Colossus",
        author: "Polish Cipher Bureau & Bletchley Park (Rejewski, Turing, Welchman, Tutte, Flowers)",
        year: "1932 – 1945",
        era: "information-turn",
        tradition: "crypto",
        tagline: "Codebreaking produces the first electronic computers: cryptography and computing are born together.",
        summary:
          "Polish mathematicians led by Marian Rejewski broke the German Enigma machine in 1932 and handed their methods to Britain and France in July 1939. At Bletchley Park, Turing and Welchman designed the electromechanical Bombe to find Enigma keys; Bill Tutte worked out the Lorenz teleprinter cipher, and Tommy Flowers built Colossus (1944), the first programmable electronic digital computer, to attack it. The work stayed secret until the 1970s.",
        repliesTo: [
          r("info-turing", "Turing applies the logic of machines to finding Enigma settings."),
          r("info-vernam", "The Lorenz machine was a Vernam cipher with a machine-made rather than truly random key, which is why it could be broken."),
        ],
      },
      {
        id: "info-von-neumann",
        title: "Theory of Games and Economic Behavior",
        author: "John von Neumann & Oskar Morgenstern",
        year: "1944",
        era: "information-turn",
        tradition: "mechanism",
        tagline: "Economics becomes strategic: each player must anticipate what the others will do.",
        summary:
          "A mathematician and an Austrian economist founded game theory: the formal study of situations in which each person's best choice depends on what others choose, from poker to markets to war. They also gave expected utility its axioms. Von Neumann went on to describe, in 1945, the stored-program architecture still used by almost every computer.",
        repliesTo: [
          r("info-walras", "Replaces Walras's anonymous price-takers with players who anticipate each other."),
        ],
      },
      {
        id: "info-hayek",
        title: "The Use of Knowledge in Society / Denationalisation of Money",
        author: "Friedrich Hayek",
        year: "1945 / 1976",
        era: "information-turn",
        tradition: "econ",
        tagline: "The price system is a 'system of telecommunications' carrying scattered knowledge no planner can gather; and money, too, could be competitive.",
        summary:
          "Hayek's 1945 essay is the founding text of information economics: the knowledge an economy runs on is scattered, local and often tacit, the 'knowledge of the particular circumstances of time and place', so it can never be handed to a central planner or a computer. Prices summarise it in a single number. In Denationalisation of Money (1976), the same year as Diffie–Hellman, he proposed ending the state monopoly on money and letting private currencies compete, decades before the tools to build one existed.",
        repliesTo: [
          r("info-lange", "Answers Lange: the data a planner would need does not exist in any one place."),
          r("info-mises", "Recasts Mises's calculation problem as a problem of dispersed knowledge."),
          r("info-menger", "Denationalisation extends Menger's market-born money to competition between currencies."),
        ],
      },
      {
        id: "info-shannon",
        title: "A Mathematical Theory of Communication / Communication Theory of Secrecy Systems",
        author: "Claude Shannon",
        year: "1948 / 1949",
        era: "information-turn",
        tradition: "info",
        tagline: "Information is measured in bits, and the one-time pad is perfectly secret.",
        summary:
          "Building on Nyquist and Hartley at Bell Labs, Shannon defined information as the reduction of uncertainty, measured in bits (entropy), and proved how much can be sent reliably over a noisy channel. His secrecy paper, a declassified version of a 1945 wartime report, treated cryptography mathematically and proved that the one-time pad is perfectly secure. Together they founded information theory and modern cryptography.",
        repliesToExternal: ["Nyquist's and Hartley's telegraph engineering"],
        repliesTo: [
          r("info-vernam", "Proves that the one-time pad gives perfect secrecy."),
          r("info-bletchley", "Met Turing at Bell Labs in 1943, while both worked on secret wartime communications."),
        ],
      },
      {
        id: "info-wiener",
        title: "Cybernetics",
        author: "Norbert Wiener",
        year: "1948",
        era: "information-turn",
        tradition: "info",
        tagline: "Feedback and control work the same way in animals, machines and societies.",
        summary:
          "From his wartime work on anti-aircraft prediction, Wiener developed a general science of control and communication: systems that steer themselves by feeding back information about their own performance, like a thermostat, a nervous system or an economy. He named Leibniz the patron saint of cybernetics. Its vocabulary of feedback and information flows shaped economic planning, management and early AI.",
        repliesToExternal: ["Wartime anti-aircraft fire control"],
        repliesTo: [
          r("info-leibniz", "Named Leibniz the patron saint of cybernetics, for his universal calculus and calculating machine."),
        ],
      },

      // ── Games, Mechanisms & Asymmetric Information ──
      {
        id: "info-nash",
        title: "Equilibrium Points in n-Person Games",
        author: "John Nash",
        year: "1950",
        era: "games",
        tradition: "mechanism",
        tagline: "An equilibrium is a set of strategies where no one gains by changing course alone.",
        summary:
          "A 21-year-old Princeton student generalised von Neumann's theory beyond zero-sum games: in any finite game there is at least one point where each player's strategy is the best reply to the others', so no one can do better by changing alone. The Nash equilibrium became the basic tool of economics, political science and biology, and of designing systems in which honest behaviour is the stable strategy.",
        repliesTo: [
          r("info-von-neumann", "Generalises von Neumann's zero-sum theory to every finite game."),
        ],
      },
      {
        id: "info-simon",
        title: "A Behavioral Model of Rational Choice / Logic Theorist",
        author: "Herbert Simon (with Allen Newell)",
        year: "1955 / 1956",
        era: "games",
        tradition: "econ",
        tagline: "People compute with limited capacity, so they look for good enough, not the best.",
        summary:
          "Simon rejected the all-knowing rational agent of economics: real people and organisations have limited information and computing power, so they 'satisfice', taking the first option that is good enough. In 1955–56, with Allen Newell and Cliff Shaw, he wrote Logic Theorist, a program that proved theorems from Principia Mathematica and is often called the first AI program. He won the 1978 Nobel prize in economics.",
        repliesTo: [
          r("info-von-neumann", "Rejects the perfectly calculating player of game theory and expected utility."),
          r("info-turing", "Treats the mind as a computer with limited capacity, and programs one."),
        ],
      },
      {
        id: "info-hurwicz",
        title: "Optimality and Informational Efficiency in Resource Allocation Processes",
        author: "Leonid Hurwicz",
        year: "1960 / 1972",
        era: "games",
        tradition: "mechanism",
        tagline: "When information is private, design institutions so that telling the truth is in each person's interest.",
        summary:
          "Hurwicz turned the socialist calculation debate into a general question: any economic system is a 'mechanism' that collects messages and produces outcomes, so which mechanisms work when each person holds private information and may lie? In 1972 he named the key condition, incentive compatibility: the rules should make truthful reporting each person's best strategy. Mechanism design won him, Maskin and Myerson the 2007 Nobel prize.",
        repliesTo: [
          r("info-hayek", "Formalises Hayek's dispersed knowledge as private information held by each agent."),
          r("info-lange", "Reframes the calculation debate: both plan and market are mechanisms to be compared."),
          r("info-nash", "Uses equilibrium to ask which rules make honesty a stable strategy."),
        ],
      },
      {
        id: "info-stigler-vickrey",
        title: "The Economics of Information / Counterspeculation, Auctions, and Competitive Sealed Tenders",
        author: "George Stigler & William Vickrey",
        year: "1961",
        era: "games",
        tradition: "info",
        tagline: "Searching for prices costs money; in a second-price auction, bidding your true value is best.",
        summary:
          "Two papers of the same year dropped the assumption of perfect information. Stigler showed that buyers must search to find low prices, and that searching has costs, which explains why prices for the same good differ. Vickrey showed that in a sealed auction where the highest bidder pays the second-highest bid, bidding one's true value is the best strategy, an early piece of mechanism design. Both later won Nobel prizes.",
        repliesTo: [
          r("info-hayek", "Stigler prices the search for the information that Hayek said markets distribute."),
          r("info-nash", "Vickrey uses game theory to design an auction in which honesty is the best strategy."),
        ],
      },
      {
        id: "info-arrow",
        title: "Economic Welfare and the Allocation of Resources for Invention",
        author: "Kenneth Arrow",
        year: "1962",
        era: "games",
        tradition: "info",
        tagline: "Information can be used by many at once and is hard to own, so markets produce too little of it.",
        summary:
          "Arrow argued that information is not an ordinary good. Once produced it can be used by many people at no extra cost, it is hard to stop others from copying, and a buyer cannot judge its value without already having it (Arrow's information paradox). Free markets will therefore underinvest in invention. The paper is the root of modern debates over patents, intellectual property and public funding of research.",
        repliesTo: [
          r("info-stigler-vickrey", "Goes beyond the cost of searching: information itself is a strange good."),
        ],
      },
      {
        id: "info-glushkov-beer",
        title: "OGAS (USSR) / Project Cybersyn (Chile)",
        author: "Viktor Glushkov & Stafford Beer",
        year: "1962 / 1971 – 1973",
        era: "games",
        tradition: "compute",
        tagline: "Nationwide computer networks to plan the economy in real time.",
        summary:
          "Lange's dream put into practice. The Soviet cyberneticist Glushkov proposed OGAS, a nationwide network of computer centres to plan the Soviet economy; it was never approved by the leadership. In Allende's Chile, the British cybernetician Stafford Beer built Cybersyn, which linked factories by telex to an operations room in Santiago; it helped the government through a 1972 truckers' strike and ended with the 1973 coup.",
        repliesTo: [
          r("info-lange", "Tries to build the computerised planning Lange imagined."),
          r("info-wiener", "Applies cybernetic feedback and control to running a national economy."),
        ],
      },
      {
        id: "info-akerlof-spence",
        title: "The Market for 'Lemons' / Job Market Signaling",
        author: "George Akerlof & Michael Spence",
        year: "1970 / 1973",
        era: "games",
        tradition: "info",
        tagline: "When sellers know more than buyers, markets can collapse; costly signals carry information.",
        summary:
          "Akerlof showed that if buyers cannot tell good used cars from bad ones ('lemons'), they will offer only an average price, good cars leave the market, and the market can unravel. The paper was rejected by three journals before it was published. Spence showed how a costly signal, such as a degree, can reveal hidden quality because it is cheaper for the able to obtain. They shared the 2001 Nobel prize with Joseph Stiglitz.",
        repliesTo: [
          r("info-stigler-vickrey", "Moves from the cost of searching to information that one side has and the other lacks."),
          r("info-arrow", "Builds on Arrow's account of information failures, especially in insurance and health care."),
        ],
      },

      // ── The Public-Key Revolution ──
      {
        id: "info-diffie-hellman",
        title: "New Directions in Cryptography",
        author: "Whitfield Diffie & Martin Hellman",
        year: "1976",
        era: "public-key",
        tradition: "crypto",
        tagline: "Two strangers can agree on a secret key over a public line: public-key cryptography.",
        summary:
          "Every cipher before had needed a key delivered in advance, by courier. Diffie and Hellman showed how two parties can agree on a shared secret while an eavesdropper hears every message, and proposed public-key systems with digital signatures. It made secure communication between strangers possible, and later the internet's commerce. British intelligence (Ellis, Cocks and Williamson at GCHQ) had found the idea secretly in 1969–74; it was declassified in 1997.",
        repliesToExternal: ["The key distribution problem"],
        repliesTo: [
          r("info-shannon", "Builds on Shannon's mathematical cryptography, but bases security on problems that are hard to compute."),
          r("info-kerckhoffs", "Takes Kerckhoffs's principle to its end: even the encryption key can be public."),
        ],
      },
      {
        id: "info-rsa",
        title: "RSA: A Method for Obtaining Digital Signatures and Public-Key Cryptosystems",
        author: "Ron Rivest, Adi Shamir & Leonard Adleman",
        year: "1977",
        era: "public-key",
        tradition: "crypto",
        tagline: "Encryption and signatures based on how hard it is to factor large numbers.",
        summary:
          "Three MIT researchers found a practical way to build what Diffie and Hellman had described: a public key anyone can use to encrypt or check a signature, and a private key, based on the fact that multiplying two large primes is easy but factoring the result is very hard. First announced in Martin Gardner's Scientific American column in 1977, RSA became the workhorse of secure communication. GCHQ's Clifford Cocks had found the same method secretly in 1973.",
        repliesTo: [
          r("info-diffie-hellman", "Implements Diffie and Hellman's public-key idea with encryption and signatures."),
        ],
      },
      {
        id: "info-merkle",
        title: "Merkle trees (hash trees)",
        author: "Ralph Merkle",
        year: "1979",
        era: "public-key",
        tradition: "crypto",
        tagline: "Hash data in pairs up to a single root, and anyone can verify one item without the whole set.",
        summary:
          "As a student Merkle had independently invented public-key agreement ('Merkle's puzzles'). His hash tree combines the cryptographic fingerprints of many items, pair by pair, into a single root, so that one item can be shown to belong to a large set with only a few hashes. Set out in his 1979 thesis and patent application, it later became a building block of every blockchain, and of file-sharing and version-control systems.",
        repliesTo: [
          r("info-diffie-hellman", "Merkle's puzzles anticipated Diffie–Hellman, and his trees made hash-based signatures practical."),
        ],
      },
      {
        id: "info-byzantine",
        title: "The Byzantine Generals Problem",
        author: "Leslie Lamport, Robert Shostak & Marshall Pease",
        year: "1982",
        era: "public-key",
        tradition: "compute",
        tagline: "How can a network agree on anything when some of its members are traitors?",
        summary:
          "Generals surrounding a city must agree to attack or retreat, sending messages by courier, but some generals may be traitors sending false messages. The paper proved that agreement is possible only if fewer than a third are traitors (without signed messages), and gave algorithms for it. Byzantine fault tolerance became the core problem of reliable distributed systems, the consensus problem Bitcoin would solve with economic incentives.",
        repliesToExternal: ["Fault-tolerant flight-control computers (NASA's SIFT project)"],
        repliesTo: [],
      },
      {
        id: "info-chaum",
        title: "Blind Signatures for Untraceable Payments / DigiCash",
        author: "David Chaum",
        year: "1982 – 1983",
        era: "public-key",
        tradition: "money",
        tagline: "Digital cash that the bank can sign without seeing whom it pays.",
        summary:
          "Chaum used RSA to create blind signatures: a bank can sign a digital coin without seeing its serial number, so it can later verify the coin but not trace who spent it. His company DigiCash launched eCash in the 1990s and went bankrupt in 1998; it failed partly because a central company still issued the money, the weakness later designs set out to remove.",
        repliesTo: [
          r("info-rsa", "Builds blind signatures on RSA's mathematics."),
        ],
      },
      {
        id: "info-zero-knowledge",
        title: "The Knowledge Complexity of Interactive Proof Systems",
        author: "Shafi Goldwasser, Silvio Micali & Charles Rackoff",
        year: "1985",
        era: "public-key",
        tradition: "crypto",
        tagline: "Prove that something is true without revealing anything else.",
        summary:
          "The paper defined zero-knowledge proofs: a way for one party to convince another that a statement is true (for example, that they know a password or that a transaction is valid) while revealing nothing beyond the fact that it is true. Goldwasser and Micali later won the Turing Award. Zero-knowledge proofs now underlie privacy coins such as Zcash and the 'zk-rollups' that scale Ethereum.",
        repliesTo: [
          r("info-diffie-hellman", "Builds on the complexity-based cryptography Diffie and Hellman opened."),
        ],
      },

      // ── Cypherpunks and the Road to Bitcoin ──
      {
        id: "info-ostrom",
        title: "Governing the Commons",
        author: "Elinor Ostrom",
        year: "1990",
        era: "cypherpunks",
        tradition: "mechanism",
        tagline: "Communities can design their own rules for shared resources, without state or market.",
        summary:
          "Against Garrett Hardin's 'tragedy of the commons', which left only privatisation or state control, Ostrom studied fisheries, forests, pastures and irrigation systems that communities had governed for centuries. She identified design principles, such as clear boundaries, local rule-making, monitoring and graduated sanctions, that let them avoid ruin. The first woman to win the Nobel prize in economics (2009), she became a reference point for blockchain governance and DAOs.",
        repliesToExternal: ["Garrett Hardin's 'Tragedy of the Commons' (1968)"],
        repliesTo: [
          r("info-nash", "Shows real communities escaping the prisoner's-dilemma traps game theory predicted for shared resources."),
        ],
      },
      {
        id: "info-haber-stornetta",
        title: "How to Time-Stamp a Digital Document",
        author: "Stuart Haber & W. Scott Stornetta",
        year: "1991",
        era: "cypherpunks",
        tradition: "crypto",
        tagline: "Chain each document's hash to the one before, and no one can backdate a record.",
        summary:
          "Two Bellcore researchers showed how to certify when a digital document was created without trusting any single authority: each time-stamp includes the hash of the previous one, forming a chain that cannot be altered without breaking every later link. Their company has printed the chain's latest hash in the New York Times every week since 1995. It is the blockchain before Bitcoin, and Satoshi's white paper cites their work three times.",
        repliesTo: [
          r("info-merkle", "Their follow-up paper (1993) batches documents into Merkle trees."),
        ],
      },
      {
        id: "info-zimmermann",
        title: "Pretty Good Privacy (PGP)",
        author: "Phil Zimmermann",
        year: "1991",
        era: "cypherpunks",
        tradition: "critique",
        tagline: "Strong encryption for everyone, against the state's monopoly on secrets.",
        summary:
          "Zimmermann released free public-key encryption software for e-mail, so that ordinary people could have the kind of cryptography that governments reserved for themselves. US authorities investigated him from 1993 to 1996 for exporting 'munitions', since strong cryptography was then classed as a weapon. In the 'crypto wars' that followed, federal courts in Bernstein (1996–99) and Junger (2000) treated source code as protected speech, and export rules were relaxed in 2000.",
        repliesTo: [
          r("info-rsa", "Puts RSA into free software for anyone, which also led to a patent dispute with RSA's owners."),
          r("info-diffie-hellman", "Brings public-key cryptography from the laboratory to ordinary users."),
        ],
      },
      {
        id: "info-dwork-naor",
        title: "Pricing via Processing or Combatting Junk Mail",
        author: "Cynthia Dwork & Moni Naor",
        year: "1992",
        era: "cypherpunks",
        tradition: "crypto",
        tagline: "Make every e-mail cost a little computation, and spam stops paying: the origin of proof of work.",
        summary:
          "An economic answer to spam built with cryptography: before sending a message, the sender's computer must solve a moderately hard puzzle that is easy to check. The cost is trivial for one letter but ruinous for millions. This is the first proof-of-work scheme, an idea that turns computation into a cost that others can verify.",
        repliesToExternal: ["Junk e-mail"],
        repliesTo: [
          r("info-diffie-hellman", "Uses the gap between hard-to-compute and easy-to-check that public-key cryptography exploits."),
        ],
      },
      {
        id: "info-cockshott",
        title: "Towards a New Socialism",
        author: "Paul Cockshott & Allin Cottrell",
        year: "1993",
        era: "cypherpunks",
        tradition: "compute",
        tagline: "Modern computers can do the planning Mises and Hayek said was impossible.",
        summary:
          "Two Scottish authors, a computer scientist and an economist, revived computer planning after the Soviet collapse. They argued that with modern computing and labour-time accounting, a democratic planned economy could compute production targets efficiently, and that the calculation argument had depended on the technology of the 1920s and 40s. Their work feeds today's debates about planning with big data and AI.",
        repliesTo: [
          r("info-lange", "Revives Lange's computer planning with modern hardware."),
          r("info-glushkov-beer", "Learns from OGAS and Cybersyn, which they argue failed for political, not technical, reasons."),
          r("info-hayek", "Argues that Hayek's knowledge problem can be met by computation and feedback."),
        ],
      },
      {
        id: "info-hughes",
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: "1993",
        era: "cypherpunks",
        tradition: "critique",
        tagline: "Privacy is necessary for an open society, and cypherpunks write code to defend it.",
        summary:
          "A co-founder of the cypherpunks mailing list argued that privacy in the electronic age cannot be expected from governments or corporations; people must defend it themselves with cryptography, anonymous systems and digital cash. 'Cypherpunks write code' became the movement's motto: build the tools rather than ask permission. The list was where many ideas behind Bitcoin were first discussed.",
        repliesTo: [
          r("info-chaum", "Takes Chaum's anonymous digital cash as a model."),
          r("info-zimmermann", "Celebrates PGP as the kind of code that defends privacy."),
        ],
      },
      {
        id: "info-shor",
        title: "Shor's algorithm",
        author: "Peter Shor",
        year: "1994",
        era: "cypherpunks",
        tradition: "compute",
        tagline: "A large quantum computer could factor big numbers quickly and break today's public-key cryptography.",
        summary:
          "Shor showed that a quantum computer could factor large numbers and compute discrete logarithms exponentially faster than any known classical method, breaking RSA, Diffie–Hellman and elliptic-curve cryptography. No machine large enough exists yet, but the algorithm is the long-term threat to most public-key systems, including Bitcoin's signatures.",
        repliesTo: [
          r("info-rsa", "Shows that a quantum computer could factor RSA's numbers efficiently."),
          r("info-turing", "Extends computation beyond Turing's classical machine to quantum mechanics."),
        ],
      },
      {
        id: "info-szabo",
        title: "Smart Contracts / Bit Gold",
        author: "Nick Szabo",
        year: "1994 – 1998",
        era: "cypherpunks",
        tradition: "mechanism",
        tagline: "Contracts enforced by code, and scarce digital gold made from proof of work.",
        summary:
          "A computer scientist and lawyer proposed smart contracts: agreements written into software that executes their terms automatically, as a vending machine does, reducing the need to trust the other party or the courts. In 1998 he designed bit gold, in which participants create scarce digital units by solving proof-of-work puzzles and chaining the results with time-stamps, the closest precursor of Bitcoin.",
        repliesTo: [
          r("info-hurwicz", "Makes mechanism design enforceable by code."),
          r("info-dwork-naor", "Bit gold turns costly computation into scarce digital value."),
          r("info-haber-stornetta", "Chains bit gold's units with secure time-stamps."),
        ],
      },
      {
        id: "info-back-dai",
        title: "Hashcash / b-money",
        author: "Adam Back & Wei Dai",
        year: "1997 / 1998",
        era: "cypherpunks",
        tradition: "money",
        tagline: "Working proof of work, and a design for money created and kept by a network.",
        summary:
          "Back's Hashcash (1997) was a working proof-of-work system for limiting spam; he devised it independently and later credited Dwork and Naor's priority. Wei Dai's b-money (1998) described an anonymous, distributed electronic cash in which money is created by solving computational problems and every participant keeps a record of who owns what. Satoshi's white paper cites both.",
        repliesTo: [
          r("info-dwork-naor", "Puts proof of work into working software."),
          r("info-chaum", "b-money drops Chaum's central issuer: money created and recorded by the network itself."),
        ],
      },
      {
        id: "info-shapiro-varian",
        title: "Information Rules",
        author: "Carl Shapiro & Hal Varian",
        year: "1998",
        era: "cypherpunks",
        tradition: "info",
        tagline: "Information goods cost almost nothing to copy; network effects and lock-in decide who wins.",
        summary:
          "Two Berkeley economists wrote a strategy guide for the network economy: information goods are costly to produce but almost free to copy, so they are priced by value, not cost; standards, network effects and switching costs let winners take most of a market. Varian joined Google in 2002 and became its chief economist, shaping the advertising auctions on which the company was built.",
        repliesTo: [
          r("info-arrow", "Turns Arrow's peculiar economics of information into business strategy."),
        ],
      },

      // ── Bitcoin and After ──
      {
        id: "info-benkler",
        title: "The Wealth of Networks",
        author: "Yochai Benkler",
        year: "2006",
        era: "bitcoin",
        tradition: "info",
        tagline: "Commons-based peer production, like Linux and Wikipedia, is a third way to organise work.",
        summary:
          "Coase had asked why some work is organised by firms and some by markets. Benkler added a third answer for the networked age: large numbers of volunteers coordinating through the internet, without prices or managers, to produce Linux, Wikipedia and much of the web's software. Cheap computers and communication, he argued, make this commons-based peer production efficient and a source of freedom.",
        repliesToExternal: ["Coase's choice between firm and market"],
        repliesTo: [
          r("info-ostrom", "Extends Ostrom's self-governing commons to information made by volunteers."),
          r("info-shapiro-varian", "Answers the proprietary network economy with an economy of sharing."),
        ],
      },
      {
        id: "info-satoshi",
        title: "Bitcoin: A Peer-to-Peer Electronic Cash System",
        author: "Satoshi Nakamoto",
        year: "2008",
        era: "bitcoin",
        tradition: "money",
        tagline: "A public ledger secured by cryptography and kept honest by incentives: money without an issuer.",
        summary:
          "Published in the middle of the 2008 financial crisis by an anonymous author, the nine-page paper combined time-stamped hash chains, Merkle trees, proof of work and public-key signatures into a ledger that anyone can check and no one controls. It solves the consensus problem with economic incentives: miners earn new coins by spending real resources, so cheating costs more than it pays. The first block (January 2009) quoted a Times headline on a second bank bailout.",
        repliesTo: [
          r("info-haber-stornetta", "Cites their time-stamping chain three times."),
          r("info-merkle", "Uses Merkle trees to compress the record of transactions."),
          r("info-back-dai", "Cites Hashcash for proof of work and b-money for distributed money."),
          r("info-byzantine", "Solves agreement among untrusted nodes with incentives rather than votes."),
          r("info-menger", "A cryptographic answer to Menger's question of how a money emerges."),
          r("info-hayek", "Builds the private, competing money that Hayek's Denationalisation proposed."),
          r("info-pacioli", "A ledger in Pacioli's tradition, kept by everyone and owned by no one."),
        ],
      },
      {
        id: "info-peercoin",
        title: "Peercoin (proof of stake)",
        author: "Sunny King & Scott Nadal",
        year: "2012",
        era: "bitcoin",
        tradition: "mechanism",
        tagline: "Secure the ledger with capital at risk instead of electricity.",
        summary:
          "Peercoin introduced proof of stake: the right to add blocks depends on the coins a participant holds and risks, not on computing power burned, cutting the energy cost of Bitcoin-style security. Critics argue it favours those who already hold coins. Ethereum moved from proof of work to proof of stake in September 2022.",
        repliesTo: [
          r("info-satoshi", "Replaces Bitcoin's energy-hungry proof of work with stake put at risk."),
        ],
      },
      {
        id: "info-ethereum",
        title: "Ethereum White Paper",
        author: "Vitalik Buterin",
        year: "2013",
        era: "bitcoin",
        tradition: "mechanism",
        tagline: "A general-purpose blockchain: mechanism design becomes programmable.",
        summary:
          "A 19-year-old programmer proposed a blockchain with a built-in programming language, so that anyone could write smart contracts and decentralised applications, from tokens to organisations (DAOs), rather than only send coins. Launched in 2015, Ethereum became the platform for most of crypto-economics, including stablecoins and decentralised finance.",
        repliesTo: [
          {
            id: "info-zero-knowledge",
            kind: "reception",
            note: "Zero-knowledge proofs later became a leading way to scale and shield Ethereum transactions."
          },
          r("info-szabo", "Builds Szabo's smart contracts into a general-purpose platform."),
          r("info-satoshi", "Generalises Bitcoin's ledger from money to arbitrary programs."),
        ],
      },
      {
        id: "info-weyl-posner",
        title: "Radical Markets",
        author: "E. Glen Weyl & Eric Posner",
        year: "2018",
        era: "bitcoin",
        tradition: "mechanism",
        tagline: "Quadratic voting and self-assessed property taxes: mechanism design for the whole society.",
        summary:
          "An economist and a legal scholar proposed redesigning basic institutions with auction theory: quadratic voting, in which casting more votes on one issue costs quadratically more; a self-assessed property tax under which owners must sell at the price they declare; and paying people for their data. Weyl developed quadratic funding of public goods with Buterin and Zoë Hitzig, and their ideas are used in crypto communities.",
        repliesTo: [
          r("info-stigler-vickrey", "Applies Vickrey's truth-revealing auctions to voting and property."),
          r("info-hurwicz", "Uses mechanism design to rebuild democracy and ownership."),
          r("info-ethereum", "Tested and adopted in Ethereum's communities, partly with Buterin."),
        ],
      },
      {
        id: "info-zuboff",
        title: "The Age of Surveillance Capitalism",
        author: "Shoshana Zuboff",
        year: "2019",
        era: "bitcoin",
        tradition: "critique",
        tagline: "Personal data is the raw material of a capitalism that predicts and shapes behaviour.",
        summary:
          "A Harvard business scholar argued that Google, then Facebook and others, discovered that the data people leave behind could be turned into predictions of their behaviour and sold, and then that behaviour could be nudged to make the predictions come true. She calls this power 'instrumentarian' and sees it as a threat to autonomy and democracy. Critics question how much these systems really control behaviour.",
        repliesTo: [
          r("info-shapiro-varian", "Answers Varian, whose writings on data-driven 'computer-mediated transactions' she quotes as the model's charter."),
        ],
      },
      {
        id: "info-cbdc-stablecoins",
        title: "CBDCs and stablecoins (Libra, the e-CNY, the GENIUS Act)",
        author: "Central banks, regulators and private issuers",
        year: "2019 – 2025",
        era: "bitcoin",
        tradition: "money",
        tagline: "The state replies to Bitcoin: Hayek's competition between currencies, with states as players.",
        summary:
          "Facebook's 2019 Libra project, a global currency backed by a basket of assets, alarmed central banks and was abandoned in 2022 under regulatory pressure. China began piloting its central bank digital currency, the e-CNY, in 2020, and many central banks studied their own. In July 2025 the United States passed the GENIUS Act, regulating dollar-backed stablecoins. Money is once again a competition, with states among the players.",
        repliesTo: [
          r("info-satoshi", "States answer privately issued digital money with their own."),
          r("info-hayek", "Turns Hayek's competition between currencies into a contest among states and platforms."),
          r("info-ethereum", "Most stablecoins run on Ethereum-style smart-contract platforms."),
        ],
      },
      {
        id: "info-nist-pq",
        title: "NIST Post-Quantum Cryptography Standards (FIPS 203–205)",
        author: "US National Institute of Standards and Technology",
        year: "2024",
        era: "bitcoin",
        tradition: "crypto",
        tagline: "New algorithms meant to survive quantum computers, and a long migration for everyone, blockchains included.",
        summary:
          "After an open competition begun in 2016, NIST published its first post-quantum standards in August 2024: algorithms based on lattices and hash functions that are believed to resist quantum attack. Governments, banks and software makers began a migration expected to take many years, and blockchains, whose signatures Shor's algorithm threatens, will eventually have to make the same move.",
        repliesTo: [
          r("info-shor", "Answers Shor's threat with cryptography quantum computers are not known to break."),
          r("info-merkle", "One of the new standards is a hash-based signature scheme in Merkle's tradition."),
        ],
      },
    ],
  });
})();

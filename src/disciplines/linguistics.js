(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "linguistics",
    name: "Linguistics & Semiotics",
    shortName: "Linguistics",
    color: "#0d9488",
    soft: "#ccfbf1",
    subtitle:
      "How the study of signs and speech evolved from cuneiform, Pāṇini's Sanskrit rules, and Greek sign theory through Arabic and Modistae grammars, comparative philology, Saussure, Chomsky, pragmatics, and neural language models.",
    emptyIntro:
      "Pick any script, grammar, semiotician, or linguistic turning point to trace how theories of language and meaning reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:linguistics",
      progress: "ptree_progress_v1:linguistics",
    },
    traditions: [
      { id: "scripts-grammars", label: "Scripts & Classical Grammars", color: "#0d9488", soft: "#ccfbf1" },
      { id: "comparative-historical", label: "Comparative & Historical Philology", color: "#b45309", soft: "#fef3c7" },
      { id: "structural-generative", label: "Structural & Generative Theory", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "semiotics-poststructural", label: "Semiotics & Poststructuralism", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "semantics-pragmatics", label: "Logic, Semantics & Pragmatics", color: "#be123c", soft: "#ffe4e6" },
      { id: "cognitive-computational", label: "Cognitive, Usage & Computational", color: "#15803d", soft: "#dcfce7" },
    ],
    eras: [
      { id: "ling-antiquity", label: "Scripts, Sanskrit Grammar & Ancient Philosophy", period: "c. 3200 – 150 BC", universalEra: "antiquity-roots" },
      { id: "ling-classical-late", label: "Classical Philology, Lexicons & Sphoṭa", period: "c. 100 BC – 500 AD", universalEra: "classical-late" },
      { id: "ling-medieval", label: "Arabic Grammar, Modistae & Featural Scripts", period: "c. 790 – 1446", universalEra: "medieval" },
      { id: "ling-early-modern", label: "Universal Grammar, Origin Debates & Comparative Philology", period: "1660 – 1836", universalEra: "early-modern" },
      { id: "ling-radical-19c", label: "Neogrammarians, Semiotics & Structural Foundations", period: "1867 – 1943", universalEra: "radical-19c" },
      { id: "ling-twentieth-century", label: "Generative Grammar, Pragmatics, Semiotics & Sociolinguistics", period: "1948 – 1979", universalEra: "twentieth-century" },
      { id: "ling-later", label: "Cognitive Linguistics, Usage-Based Theory & Large Language Models", period: "1980 – Present", universalEra: "later" },
    ],
    corePath: [
      "ling-cuneiform-hieroglyphs",
      "ling-phoenician-alphabet",
      "ling-panini-ashtadhyayi",
      "ling-plato-cratylus",
      "ling-aristotle-interpretation",
      "ling-bhartrhari-sphota",
      "ling-sibawayh-kitab",
      "ling-modistae-speculative",
      "ling-hangul-hunminjeongeum",
      "ling-port-royal",
      "ling-william-jones",
      "ling-humboldt-sprachgeist",
      "ling-peirce-semiotics",
      "ling-saussure-course",
      "ling-whorf-relativity",
      "ling-wittgenstein-investigations",
      "ling-chomsky-syntactic-structures",
      "ling-austin-speech-acts",
      "ling-labov-sociolinguistics",
      "ling-grice-implicature",
      "ling-lakoff-metaphor",
      "ling-tomasello-usage",
      "ling-word2vec-distributional",
      "ling-llm-linguistic-debates",
    ],
    books: [
      // === ERA 1: SCRIPTS, SANSKRIT GRAMMAR & ANCIENT PHILOSOPHY (7) ===
      {
        id: "ling-cuneiform-hieroglyphs",
        title: "Proto-Cuneiform & Egyptian Hieroglyphs",
        author: "Sumerian & Egyptian Scribes",
        year: "c. 3200–2600 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "scripts-grammars",
        tagline: "Crosses the threshold from pictographic accounting tokens to phonetic rebus writing—making spoken syllables visible.",
        summary:
          "By combining logograms, determinatives, and phonetic complements, Mesopotamian and Nile scribes detached graphic signs from depicted objects and anchored them to speech sounds.",
        repliesTo: [],
      },
      {
        id: "ling-phoenician-alphabet",
        title: "The Phoenician Abjad & Greek Vocalic Alphabet",
        author: "Levantine & Aegean Scribes",
        year: "c. 1050–800 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "scripts-grammars",
        tagline: "Distills hundreds of syllabic and logographic signs into two dozen phonemic letters, adding dedicated vowels in Greece.",
        summary:
          "Emerging from Proto-Sinaitic consonant signs, the Phoenician abjad democratized literacy across the Mediterranean; Greek adapters repurposed unused Semitic gutturals into vowel letters.",
        repliesTo: [
          {
            id: "ling-cuneiform-hieroglyphs",
            note: "Abstracts phonetic principles away from cumbersome logo-syllabic inventories into a compact linear alphabet.",
          },
        ],
      },
      {
        id: "ling-panini-ashtadhyayi",
        title: "Aṣṭādhyāyī (Eight Chapters)",
        author: "Pāṇini",
        year: "c. 5th–4th c. BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "scripts-grammars",
        tagline: "Encodes the entire morphology and phonology of Sanskrit in ~4,000 algebraic, rule-ordered sūtras.",
        summary:
          "Using metalinguistic variables (pratyāhāras), zero morphemes (lopa), and context-sensitive rewrite rules, Pāṇini built an explicit generative grammar unmatched for two millennia.",
        repliesTo: [],
      },
      {
        id: "ling-plato-cratylus",
        title: "Cratylus",
        author: "Plato",
        year: "c. 385 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "semiotics-poststructural",
        tagline: "Stages Western philosophy's founding debate: do names signify by nature (physis) or by social convention (nomos)?",
        summary:
          "Through Hermogenes, Cratylus, and Socrates, Plato tests sound symbolism against arbitrary convention, concluding that truth must be sought in things themselves rather than etymology.",
        repliesTo: [
          {
            id: "ling-phoenician-alphabet",
            note: "Reflects on spoken phonemes and written letters as conventional instruments for dividing reality.",
          },
        ],
      },
      {
        id: "ling-aristotle-interpretation",
        title: "On Interpretation (De Interpretatione)",
        author: "Aristotle",
        year: "c. 350–330 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "semantics-pragmatics",
        tagline: "Defines spoken words as conventional symbols of mental affections and splits sentences into noun (onoma) and verb (rhēma).",
        summary:
          "Aristotle grounds Western semantics in a triad of speech, mental impressions, and things, isolating declarative propositions as the sole bearers of truth and falsity.",
        repliesTo: [
          {
            id: "ling-plato-cratylus",
            note: "Resolves the Cratylus debate decisively in favor of conventional signification (kata synthēkēn).",
          },
        ],
      },
      {
        id: "ling-stoic-lekta",
        title: "Stoic Dialectic, Sign Theory & Lekta",
        author: "Zeno of Citium & Chrysippus",
        year: "c. 300–200 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "semiotics-poststructural",
        tagline: "Distinguishes the physical utterance (sēmainon), the incorporeal meaning (lekton), and the external referent (tynchanon).",
        summary:
          "The Stoics separated phonology, propositional semantics, and physical objects into a rigorous triadic semiotics while pioneering case grammar and tense-aspect distinctions.",
        repliesTo: [
          {
            id: "ling-aristotle-interpretation",
            note: "Inserts the incorporeal 'sayable' (lekton) between Aristotelian mental impressions and external things.",
          },
        ],
      },
      {
        id: "ling-patanjali-mahabhashya",
        title: "Mahābhāṣya (The Great Commentary)",
        author: "Patañjali",
        year: "c. 150 BC",
        era: "ling-antiquity",
        universalEra: "antiquity-roots",
        tradition: "scripts-grammars",
        tagline: "Defends and philosophically deepens Pāṇini's rules while introducing early concepts of sphoṭa and eternal speech.",
        summary:
          "Analyzing Kātyāyana's vārttikas on Pāṇini, Patañjali examined why grammar matters, how usage governs correctness, and how fleeting sounds convey stable meaning.",
        repliesTo: [
          {
            id: "ling-panini-ashtadhyayi",
            note: "Systematically tests, defends, and supplies semantic philosophy for Pāṇini's formal sūtras.",
          },
        ],
      },

      // === ERA 2: CLASSICAL PHILOLOGY, LEXICONS & SPHOTA (5) ===
      {
        id: "ling-dionysius-thrax",
        title: "Technē Grammatikē (The Art of Grammar)",
        author: "Dionysius Thrax",
        year: "c. 100 BC",
        era: "ling-classical-late",
        universalEra: "classical-late",
        tradition: "scripts-grammars",
        tagline: "Codifies the eight canonical parts of speech that anchored European school grammars for two thousand years.",
        summary:
          "Written in the Alexandrian philological tradition, this compact handbook classified noun, verb, participle, article, pronoun, preposition, adverb, and conjunction.",
        repliesTo: [
          {
            id: "ling-aristotle-interpretation",
            note: "Expands Aristotle's noun/verb dichotomy into a comprehensive morphological taxonomy.",
          },
          {
            id: "ling-stoic-lekta",
            note: "Adapts Stoic word-class and grammatical-accident categories for literary textual criticism.",
          },
        ],
      },
      {
        id: "ling-xu-shen-shuowen",
        title: "Shuowen Jiezi (Explaining Graphs and Analyzing Characters)",
        author: "Xu Shen",
        year: "100 AD",
        era: "ling-classical-late",
        universalEra: "classical-late",
        tradition: "scripts-grammars",
        tagline: "Organizes 9,353 Chinese characters under 540 semantic radicals and formalizes the Six Principles of Script (liùshū).",
        summary:
          "Xu Shen separated pictographs, simple ideographs, compound ideographs, phono-semantic compounds, and phonetic loans, founding Chinese etymology and lexicography.",
        repliesTo: [
          {
            id: "ling-cuneiform-hieroglyphs",
            note: "Independently systematizes logographic and phonetic-compound mechanisms for a non-alphabetic script.",
          },
        ],
      },
      {
        id: "ling-apollonius-dyscolus",
        title: "On Syntax (Peri Syntaxeos)",
        author: "Apollonius Dyscolus",
        year: "c. 150 AD",
        era: "ling-classical-late",
        universalEra: "classical-late",
        tradition: "structural-generative",
        tagline: "Shifts classical grammar from isolated word-forms to sentence-level dependency, agreement, and government.",
        summary:
          "Treating syntax as an ordered hierarchy analogous to phonology, Apollonius explained pronoun reference, verb valency, and case assignment—shaping Priscian and Latin syntax.",
        repliesTo: [
          {
            id: "ling-dionysius-thrax",
            note: "Moves beyond word-class morphology to construct a systematic theory of sentence construction.",
          },
          {
            id: "ling-stoic-lekta",
            note: "Connects Stoic predicate structures to concrete Greek agreement and case relations.",
          },
        ],
      },
      {
        id: "ling-augustine-signs",
        title: "De Magistro & De Doctrina Christiana",
        author: "Augustine of Hippo",
        year: "389–426 AD",
        era: "ling-classical-late",
        universalEra: "classical-late",
        tradition: "semiotics-poststructural",
        tagline: "Fuses biblical hermeneutics with Stoic dialectic to create medieval Europe's general theory of signs (signum vs. res).",
        summary:
          "Augustine distinguished natural signs (smoke indicating fire) from conventional given signs (words), arguing that signs prompt inner recognition rather than directly transferring truth.",
        repliesTo: [
          {
            id: "ling-plato-cratylus",
            note: "Reframes Plato's skepticism about learning things purely from words through interior illumination.",
          },
          {
            id: "ling-stoic-lekta",
            note: "Absorbs Stoic sign-inference theory into a Christian semiotics of scripture and memory.",
          },
        ],
      },
      {
        id: "ling-bhartrhari-sphota",
        title: "Vākyapadīya (On Sentences and Words)",
        author: "Bhartṛhari",
        year: "c. 450–500 AD",
        era: "ling-classical-late",
        universalEra: "classical-late",
        tradition: "semiotics-poststructural",
        tagline: "Proposes the sphoṭa doctrine: the sentence is an indivisible flash of holistic meaning, not a sum of isolated words.",
        summary:
          "Anticipating holism and speech-thought unity, Bhartṛhari argued that sequential sounds merely manifest a single pre-existing cognitive whole (vākyasphoṭa) in speaker and hearer.",
        repliesTo: [
          {
            id: "ling-panini-ashtadhyayi",
            note: "Interprets Pāṇini's analytical morpheme decomposition as an explanatory fiction serving sentence holism.",
          },
          {
            id: "ling-patanjali-mahabhashya",
            note: "Develops Patañjali's hints of sphoṭa into a full metaphysical philosophy of linguistic consciousness.",
          },
        ],
      },

      // === ERA 3: ARABIC GRAMMAR, MODISTAE & FEATURAL SCRIPTS (6) ===
      {
        id: "ling-isidore-etymologiae",
        title: "Etymologiae (The Etymologies)",
        author: "Isidore of Seville",
        year: "c. 625 – 636",
        era: "ling-medieval",
        universalEra: "early-medieval",
        tradition: "scripts-grammars",
        tagline: "An encyclopedia that explains things by explaining where their names come from.",
        summary: "Isidore, bishop of Seville, packed late Roman learning into twenty books, from grammar and law to animals, ships and tools. Many etymologies are fanciful, but the work was copied in almost every medieval library.",
        repliesTo: [
          {
            id: "ling-augustine-signs",
            note: "Takes the study of words as a help to reading Scripture, a programme Augustine had set out in On Christian Doctrine.",
            cross: false
          },
          {
            id: "ling-dionysius-thrax",
            kind: "inheritance",
            note: "Repeats, through Latin grammarians such as Donatus, the parts of speech first listed in the Greek handbook tradition.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Servius, Cassiodorus and the Latin grammarian Donatus"
        ]
      },
      {
        id: "ling-sibawayh-kitab",
        title: "Al-Kitāb (The Book of Arabic Grammar)",
        author: "Sībawayh",
        year: "c. 790",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "scripts-grammars",
        tagline: "Establishes Arabic syntax ('amal/government), morphophonology, and Bedouin fieldwork in the foundational monument of Islamic linguistics.",
        summary:
          "Drawing on empirical Bedouin speech and Qur'ānic recitation, Sībawayh mapped articulatory phonetics and syntactic case-assigning governors across over nine hundred pages.",
        repliesTo: [
          {
            id: "ling-dionysius-thrax",
            note: "Constructs an independent grammatical architecture centered on triconsonantal roots and syntactic government.",
          },
          {
            id: "ling-apollonius-dyscolus",
            note: "Parallels and surpasses Hellenistic dependency analysis through systematic 'amal (governance) theory.",
          },
        ],
      },
      {
        id: "ling-ibn-jinni",
        title: "Al-Khaṣā'iṣ & Dalā'il al-I'jāz (Arabic Phonosemantics & Naẓm)",
        author: "Ibn Jinnī & 'Abd al-Qāhir al-Jurjānī",
        year: "c. 990–1078",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "semantics-pragmatics",
        tagline: "Explores root etymology and proves that literary eloquence resides in syntactic construction (naẓm), not isolated words.",
        summary:
          "Ibn Jinnī probed the conventionality and sound-meaning symmetry of Arabic roots, while al-Jurjānī founded structural stylistics by showing how word order and context generate pragmatic meaning.",
        repliesTo: [
          {
            id: "ling-sibawayh-kitab",
            note: "Extends Sībawayh's grammatical categories into philosophical semantics, discourse order, and metaphor.",
          },
          {
            id: "ling-aristotle-interpretation",
            note: "Reworks propositions and predication to explain how syntactic arrangement shapes communicative intent.",
          },
        ],
      },
      {
        id: "ling-first-grammatical-treatise",
        title: "First Grammatical Treatise (Fyrsta málfræðiritgerðin)",
        author: "Anonymous Icelandic Grammarian",
        year: "c. 1150",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "structural-generative",
        tagline: "Invents minimal-pair commutation tests eight centuries before Prague phonology to reform Old Norse orthography.",
        summary:
          "To distinguish 36 Old Icelandic vowel qualities (oral vs. nasal, short vs. long), the First Grammarian systematically substituted single sounds in identical word frames.",
        repliesTo: [
          {
            id: "ling-dionysius-thrax",
            note: "Adapts Latin-Greek letter classifications to an empirical test of phonemic contrast.",
          },
          {
            id: "ling-phoenician-alphabet",
            note: "Extends the alphabetic principle by insisting on a strict one-to-one match between grapheme and distinctive sound.",
          },
        ],
      },
      {
        id: "ling-modistae-speculative",
        title: "Grammatica Speculativa (Modistae Speculative Grammar)",
        author: "Boethius of Dacia & Thomas of Erfurt",
        year: "c. 1270–1310",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "semantics-pragmatics",
        tagline: "Argues that grammar is one universal science across all tongues because modes of signifying mirror modes of being.",
        summary:
          "Scholastic Modistae linked modi essendi (reality), modi intelligendi (mind), and modi significandi (grammar), creating the medieval prototype of universal grammar.",
        repliesTo: [
          {
            id: "ling-aristotle-interpretation",
            note: "Synthesizes Aristotelian ontology and logic with grammatical categories as a deductive science.",
          },
          {
            id: "ling-apollonius-dyscolus",
            note: "Reinterprets classical dependency and construction rules (via Priscian) as universal semantic relations.",
          },
        ],
      },
      {
        id: "ling-dante-vulgari",
        title: "De Vulgari Eloquentia (On Eloquence in the Vernacular)",
        author: "Dante Alighieri",
        year: "c. 1302–1305",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "comparative-historical",
        tagline: "Maps the Romance dialect continuum from a common root and champions living vernaculars over fossilized Latin.",
        summary:
          "Classifying European languages by their words for 'yes' (oc, oïl, sì) and surveying fourteen Italian dialects, Dante pioneered historical dialectology and vernacular prestige.",
        repliesTo: [
          {
            id: "ling-augustine-signs",
            note: "Grounds human speech as a uniquely rational sign-system linking body and intellect.",
          },
          {
            id: "ling-modistae-speculative",
            note: "Rejects treating Latin as uniquely philosophical, arguing natural spoken mother tongues are primary.",
          },
        ],
      },
      {
        id: "ling-hangul-hunminjeongeum",
        title: "Hunminjeongeum (Hangul Featural Script)",
        author: "King Sejong the Great & Hall of Worthies",
        year: "1443–1446",
        era: "ling-medieval",
        universalEra: "medieval",
        tradition: "scripts-grammars",
        tagline: "Designs a featural alphabet whose consonant shapes depict vocal tract anatomy and whose vowel strokes encode Yin-Yang cosmology.",
        summary:
          "Explicitly engineered for universal literacy, Hangul pairs articulatory phonetics—graphically mirroring tongue, lips, and throat—with syllable-block composition.",
        repliesTo: [
          {
            id: "ling-xu-shen-shuowen",
            note: "Breaks away from Chinese logographic character memorization while retaining compact square syllable blocks.",
          },
          {
            id: "ling-panini-ashtadhyayi",
            note: "Draws on Indic and East Asian phonological traditions (rhyme tables and place-of-articulation series) to encode features visually.",
          },
        ],
      },

      // === ERA 4: UNIVERSAL GRAMMAR, ORIGIN DEBATES & COMPARATIVE PHILOLOGY (8) ===
      {
        id: "ling-port-royal",
        title: "Grammaire générale et raisonnée (Port-Royal Grammar)",
        author: "Antoine Arnauld & Claude Lancelot",
        year: "1660",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "semantics-pragmatics",
        tagline: "Traces surface sentences across languages back to universal Cartesian operations of judgment and mental propositions.",
        summary:
          "Analyzing embedded clauses (such as 'Invisible God created the visible world') as underlying propositions, the Port-Royal grammarians anticipated deep structure and transformational syntax.",
        repliesTo: [
          {
            id: "ling-modistae-speculative",
            note: "Replaces scholastic Aristotelian ontology with Cartesian rationalism as the basis for universal grammar.",
          },
          {
            id: "ling-aristotle-interpretation",
            note: "Maps subject-copula-predicate logic onto natural language syntax and relative clauses.",
          },
        ],
      },
      {
        id: "ling-locke-leibniz",
        title: "An Essay Concerning Human Understanding (Book III) & New Essays",
        author: "John Locke & Gottfried Wilhelm Leibniz",
        year: "1690–1704",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "semantics-pragmatics",
        tagline: "Debates whether words stand for private ideas acquired through experience or reveal innate conceptual roots and a universal calculus.",
        summary:
          "Locke coined 'sēmeiōtikē' for the doctrine of signs and warned against linguistic confusion; Leibniz replied with historical etymology and his dream of a formal characteristica universalis.",
        repliesTo: [
          {
            id: "ling-augustine-signs",
            note: "Secularizes sign theory into empiricist epistemology: words signify private ideas in the speaker's mind.",
          },
          {
            id: "ling-port-royal",
            note: "Locke disputes rationalist innateness while Leibniz extends Port-Royal logic toward symbolic calculation.",
          },
        ],
      },
      {
        id: "ling-herder-origin",
        title: "Treatise on the Origin of Language",
        author: "Johann Gottfried Herder",
        year: "1772",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "comparative-historical",
        tagline: "Argues that language is neither divinely gifted nor mere animal cries, but arises through human reflection (Besonnenheit).",
        summary:
          "Herder linked human reason, sensory attention, and cultural diversity, insisting that each people's language grows organically with its historical imagination.",
        repliesTo: [
          {
            id: "ling-plato-cratylus",
            note: "Reimagines natural motivation not as mystical correspondence, but as expressive human cognition.",
          },
          {
            id: "ling-locke-leibniz",
            note: "Rejects Locke's purely instrumental view of words as labels tagged onto pre-linguistic ideas.",
          },
        ],
      },
      {
        id: "ling-william-jones",
        title: "Third Anniversary Discourse (The Philologer's Passage)",
        author: "Sir William Jones",
        year: "1786",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "comparative-historical",
        tagline: "Declares that Sanskrit, Greek, and Latin share an affinity so exact they must have sprung from one common, lost ancestor.",
        summary:
          "Speaking to the Asiatic Society of Bengal, Jones catalyzed modern comparative philology by pointing to systematic grammatical and lexical parallels across Eurasia.",
        repliesTo: [
          {
            id: "ling-panini-ashtadhyayi",
            note: "Encounters Sanskrit's transparent root-and-affix structure preserved in the Pāṇinian grammatical tradition.",
          },
          {
            id: "ling-dante-vulgari",
            note: "Expands comparative family-tree intuition from Romance vernaculars to a transcontinental Indo-European family.",
          },
        ],
      },
      {
        id: "ling-bopp-rask",
        title: "On the Conjugation System of Sanskrit & Origin of Old Norse",
        author: "Franz Bopp & Rasmus Rask",
        year: "1816–1818",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "comparative-historical",
        tagline: "Turns Jones's hunch into rigorous method by comparing systematic inflectional paradigms and sound correspondences.",
        summary:
          "Rask proved that grammatical structure and core vocabulary outweigh random loanwords, while Bopp dissected verbal endings across Sanskrit, Greek, Latin, and Germanic.",
        repliesTo: [
          {
            id: "ling-william-jones",
            note: "Supplies the systematic morphological and phonological proof behind Jones's Indo-European hypothesis.",
          },
          {
            id: "ling-panini-ashtadhyayi",
            note: "Applies Pāṇinian root-and-suffix decomposition to reconstruct shared ancestral inflections.",
          },
        ],
      },
      {
        id: "ling-grimm-law",
        title: "Deutsche Grammatik (Grimm's Law / Lautverschiebung)",
        author: "Jacob Grimm",
        year: "1822",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "comparative-historical",
        tagline: "Demonstrates regular, chain-like consonant shifts separating Germanic from Sanskrit, Greek, and Latin.",
        summary:
          "Formulating the First Germanic Sound Shift (p→f, t→θ, k→h; b→p, d→t, g→k), Grimm showed that language change follows patterned historical laws rather than caprice.",
        repliesTo: [
          {
            id: "ling-bopp-rask",
            note: "Codifies and generalizes Rask's Germanic consonant correspondences into an iconic historical sound law.",
          },
          {
            id: "ling-william-jones",
            note: "Explains why related Indo-European cognates look systematically altered rather than identical.",
          },
        ],
      },
      {
        id: "ling-champollion-decipherment",
        title: "Lettre à M. Dacier & Decipherment of Hieroglyphs",
        author: "Jean-François Champollion",
        year: "1822",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "scripts-grammars",
        tagline: "Cracks Egyptian hieroglyphs via the Rosetta Stone and Coptic, proving they fuse phonetic signs with semantic determinatives.",
        summary:
          "Overturning centuries of mystical Renaissance allegorizing, Champollion unlocked three millennia of Egyptian texts and ignited the decipherment of cuneiform and lost scripts.",
        repliesTo: [
          {
            id: "ling-cuneiform-hieroglyphs",
            note: "Recovers the forgotten mixed phonetic-logographic grammar of ancient Egyptian writing.",
          },
          {
            id: "ling-william-jones",
            note: "Applies comparative philological rigor—using Coptic as a living descendant—to dead script decipherment.",
          },
        ],
      },
      {
        id: "ling-humboldt-sprachgeist",
        title: "On Language (Über die Verschiedenheit des menschlichen Sprachbaues)",
        author: "Wilhelm von Humboldt",
        year: "1836",
        era: "ling-early-modern",
        universalEra: "early-modern",
        tradition: "comparative-historical",
        tagline: "Defines language not as a finished product (ergon) but an active creative energy (energeia) embodying a people's worldview.",
        summary:
          "Introducing 'inner linguistic form' (innere Sprachform) and typological classification (isolating, agglutinative, fusional), Humboldt made linguistic diversity central to human thought.",
        repliesTo: [
          {
            id: "ling-herder-origin",
            note: "Elevates Herder's expressive origin thesis into a comparative philosophy of diverse linguistic worldviews (Weltansichten).",
          },
          {
            id: "ling-bopp-rask",
            note: "Shifts focus from historical genealogy alone toward synchronic typology and the creative infinite use of finite means.",
          },
        ],
      },

      // === ERA 5: NEOGRAMMARIANS, SEMIOTICS & STRUCTURAL FOUNDATIONS (10) ===
      {
        id: "ling-peirce-semiotics",
        title: "Semiotics & Sign Trichotomy (Icon, Index, Symbol)",
        author: "Charles Sanders Peirce",
        year: "1867–1903",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "semiotics-poststructural",
        tagline: "Founds pragmaticist semiotics on an endless triadic chain of representamen, object, and interpretant.",
        summary:
          "Peirce classified signs by their ground—resemblance (icon), causal or spatial contiguity (index), and habit or convention (symbol)—creating a general logic of all biological and cultural signification.",
        repliesTo: [
          {
            id: "ling-stoic-lekta",
            note: "Revives triadic sign logic, turning static meaning into a dynamic process of interpretation (semiosis).",
          },
          {
            id: "ling-locke-leibniz",
            note: "Fulfills Locke's call for 'sēmeiōtikē' while replacing mentalist ideas with public inferential habits.",
          },
        ],
      },
      {
        id: "ling-neogrammarians",
        title: "Morphologische Untersuchungen (Neogrammarian Manifesto)",
        author: "Hermann Osthoff & Karl Brugmann",
        year: "1878",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "comparative-historical",
        tagline: "Declares that phonetic sound laws operate blindly and without exceptions, leaving apparent irregularities to psychological analogy.",
        summary:
          "Building on Verner's Law, the Leipzig Junggrammatiker transformed historical linguistics into a rigorous predictive science of sound change and comparative reconstruction.",
        repliesTo: [
          {
            id: "ling-grimm-law",
            note: "Turns Grimm's historical shift patterns into the strict 'Ausnahmslosigkeit' (exceptionlessness) principle.",
          },
          {
            id: "ling-bopp-rask",
            note: "Refines comparative reconstruction by prioritizing living spoken dialects over idealized classical texts.",
          },
        ],
      },
      {
        id: "ling-frege-sense-reference",
        title: "Über Sinn und Bedeutung (On Sense and Reference)",
        author: "Gottlob Frege",
        year: "1892",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "semantics-pragmatics",
        tagline: "Splits meaning into reference (Bedeutung) and mode of presentation (Sinn), laying the bedrock of formal semantics.",
        summary:
          "Explaining why 'the Morning Star is the Evening Star' is informative, Frege introduced compositionality, truth-values as sentence referents, and predicate-argument logic.",
        repliesTo: [
          {
            id: "ling-port-royal",
            note: "Replaces traditional subject-predicate grammar with modern quantificational function-argument logic.",
          },
          {
            id: "ling-locke-leibniz",
            note: "Exorcises private psychological 'ideas' from meaning in favor of objective, shareable Sense (Sinn).",
          },
        ],
      },
      {
        id: "ling-ju-sigyeong",
        title: "Gugeo munbeop (A Grammar of the National Language) & Mal-ui sori",
        author: "Ju Si-gyeong",
        year: "1910 – 1914",
        era: "ling-radical-19c",
        universalEra: "twentieth-century",
        tradition: "scripts-grammars",
        tagline: "When a language rises, the nation rises: a teacher gives the old 'vulgar script' a grammar and a new name.",
        summary: "Ju analysed Korean sounds and sentences with terms coined from native Korean words and asked for a spelling that shows word roots. His pupils founded the society that fixed the spelling rules of 1933; the name Hangul is usually credited to him.",
        repliesTo: [
          {
            id: "ling-hangul-hunminjeongeum",
            note: "Goes back to King Sejong's script and its explanation of sounds to build a modern grammar and spelling.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The nationalist newspaper Tongnip Sinmun, for which he worked on spelling"
        ]
      },
      {
        id: "ling-saussure-course",
        title: "Course in General Linguistics (Cours de linguistique générale)",
        author: "Ferdinand de Saussure",
        year: "1916",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "structural-generative",
        tagline: "Revolutions linguistics by separating langue from parole, synchrony from diachrony, and defining the sign as differential.",
        summary:
          "Compiled from Geneva lecture notes, Saussure's Course argued that signifier and signified are arbitrarily bonded, deriving value solely from contrasts within a system.",
        repliesTo: [
          {
            id: "ling-neogrammarians",
            note: "Breaks with pure 19th-century historical atomism to establish synchronic system analysis as primary.",
          },
          {
            id: "ling-humboldt-sprachgeist",
            note: "Formalizes the intuition of language as an organic whole into an autonomous relational structure (langue).",
          },
        ],
      },
      {
        id: "ling-boas-sapir",
        title: "Handbook of American Indian Languages & Language",
        author: "Franz Boas & Edward Sapir",
        year: "1911–1921",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "cognitive-computational",
        tagline: "Documents Indigenous grammars on their own structural terms and reveals how grammatical categories channel habitual attention.",
        summary:
          "Rejecting Eurocentric evolutionary hierarchies, Boas and Sapir proved every language possesses a complete, unconscious phonetic and grammatical patterning ('psychological reality of the phoneme').",
        repliesTo: [
          {
            id: "ling-humboldt-sprachgeist",
            note: "Tests Humboldt's typological diversity empirically across previously unrecorded North American languages.",
          },
          {
            id: "ling-saussure-course",
            note: "Aligns synchronic structural description with cultural anthropology and unconscious psychological patterning.",
          },
        ],
      },
      {
        id: "ling-prague-school",
        title: "Theses of the Prague Linguistic Circle & Principles of Phonology",
        author: "Nikolai Trubetzkoy & Roman Jakobson",
        year: "1928–1939",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "structural-generative",
        tagline: "Breaks phonemes into bundles of binary distinctive features and pioneers markedness and functional sentence perspective.",
        summary:
          "Bridging Saussurean structure and communicative purpose, the Prague School explained phonological oppositions, neutralization, and the interplay of system and historical drift.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Applies Saussure's differential value principle directly to sound systems and reintegrates synchrony with diachrony.",
          },
          {
            id: "ling-first-grammatical-treatise",
            note: "Formalizes minimal-pair opposition into universal distinctive-feature theory and markedness.",
          },
        ],
      },
      {
        id: "ling-voloshinov-bakhtin",
        title: "Marxism and the Philosophy of Language & Dialogism",
        author: "V. N. Voloshinov & Mikhail Bakhtin",
        year: "1929",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "semiotics-poststructural",
        tagline: "Attacks abstract objectivism by treating the utterance—always addressed to another—as an arena of ideological struggle.",
        summary:
          "Countering Saussure's monologic langue, Bakhtin and Voloshinov emphasized heteroglossia, reported speech, and the social multi-accentuality of every living sign.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Critiques Saussure's separation of abstract langue from concrete social speech acts and historical dialogue.",
          },
          {
            id: "ling-humboldt-sprachgeist",
            note: "Reinterprets Humboldt's energeia as socially situated, polyphonic dialogue between speakers.",
          },
        ],
      },
      {
        id: "ling-bloomfield-structuralism",
        title: "Language (American Structuralism)",
        author: "Leonard Bloomfield",
        year: "1933",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "structural-generative",
        tagline: "Founds American distributionalism by insisting on observable behaviorist forms and immediate-constituent discovery procedures.",
        summary:
          "Suspicious of unobservable mentalism, Bloomfield built rigorous bottom-up methods for segmenting phonemes and morphemes that dominated US linguistics until Chomsky.",
        repliesTo: [
          {
            id: "ling-neogrammarians",
            note: "Carries Neogrammarian rigor into North American fieldwork (e.g., Algonquian sound-change reconstruction).",
          },
          {
            id: "ling-saussure-course",
            note: "Adapts synchronic structuralism into an anti-mentalist, purely distributional taxonomy.",
          },
        ],
      },
      {
        id: "ling-whorf-relativity",
        title: "Language, Thought, and Reality (Linguistic Relativity)",
        author: "Benjamin Lee Whorf",
        year: "1939–1941",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "cognitive-computational",
        tagline: "Argues that habitual grammatical structures—like Hopi aspect vs. Standard Average European tense—sculpt how speakers dissect experience.",
        summary:
          "Through studies of Hopi, Shawnee, and industrial fire-safety misunderstandings, Whorf formulated the linguistic relativity principle linking covert grammar (cryptotypes) to cognition.",
        repliesTo: [
          {
            id: "ling-boas-sapir",
            note: "Develops Sapir's insights into a concrete comparative hypothesis about grammar shaping habitual thought.",
          },
          {
            id: "ling-humboldt-sprachgeist",
            note: "Translates Humboldt's Weltansicht into an empirical linguistic-anthropological research program.",
          },
        ],
      },
      {
        id: "ling-hjelmslev-glossematics",
        title: "Prolegomena to a Theory of Language (Glossematics)",
        author: "Louis Hjelmslev",
        year: "1943",
        era: "ling-radical-19c",
        universalEra: "radical-19c",
        tradition: "structural-generative",
        tagline: "Pushes Saussurean algebra to its purest extreme, splitting both expression and content into form and substance.",
        summary:
          "The Copenhagen School's glossematics treated linguistics as an immanent calculus of pure relations, laying the formal foundation for Barthes's and Greimas's structural semiotics.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Formalizes Saussure's maxim that language is 'form, not substance' into a four-stratum semiotic matrix.",
          },
          {
            id: "ling-prague-school",
            note: "Abstracts Prague phonological commutation into a substance-free algebraic theory of all sign planes.",
          },
        ],
      },

      // === ERA 6: GENERATIVE GRAMMAR, PRAGMATICS, SEMIOTICS & SOCIOLINGUISTICS (15) ===
      {
        id: "ling-shannon-information",
        title: "A Mathematical Theory of Communication",
        author: "Claude E. Shannon & Warren Weaver",
        year: "1948",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "cognitive-computational",
        tagline: "Quantifies information entropy and statistical redundancy in English letter and word sequences using Markov chains.",
        summary:
          "Shannon defined information in bits as uncertainty reduction, modeling language statistically and launching computational linguistics and predictive text modeling.",
        repliesTo: [
          {
            id: "ling-prague-school",
            note: "Parallels Jakobson's binary distinctive-feature coding with binary bits and communication-channel noise.",
          },
          {
            id: "ling-bloomfield-structuralism",
            note: "Replaces deterministic distributional inventories with probabilistic n-gram transition estimates.",
          },
        ],
      },
      {
        id: "ling-wittgenstein-investigations",
        title: "Philosophical Investigations",
        author: "Ludwig Wittgenstein",
        year: "1953",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semantics-pragmatics",
        tagline: "Declares that 'the meaning of a word is its use in the language,' shattering picture theories with language-games and family resemblances.",
        summary:
          "Opening with a critique of Augustine's ostensive naming, Wittgenstein argued against private languages and fixed essences, grounding meaning in shared social forms of life.",
        repliesTo: [
          {
            id: "ling-augustine-signs",
            note: "Opens by dismantling Augustine's picture of language learning as merely attaching names to objects.",
          },
          {
            id: "ling-frege-sense-reference",
            note: "Abandons Fregean ideal logical exactness in favor of fuzzy family resemblances and ordinary rule-following.",
          },
        ],
      },
      {
        id: "ling-firth-contextual",
        title: "Papers in Linguistics & A Synopsis of Linguistic Theory",
        author: "J. R. Firth",
        year: "1957",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "cognitive-computational",
        tagline: "Founds British contextualism and prosodic phonology with the maxim: 'You shall know a word by the company it keeps.'",
        summary:
          "Rejecting mentalist essences, Firth located meaning in situational context and habitual collocations—planting the conceptual seed for corpus linguistics and distributional semantics.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Shifts focus from abstract mental langue to observable syntagmatic collocations in real contexts of situation.",
          },
          {
            id: "ling-wittgenstein-investigations",
            note: "Translates use-theory philosophy into an empirical lexical principle of collocational distribution.",
          },
        ],
      },
      {
        id: "ling-chomsky-syntactic-structures",
        title: "Syntactic Structures & Review of Skinner's Verbal Behavior",
        author: "Noam Chomsky",
        year: "1957–1959",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "structural-generative",
        tagline: "Proves finite-state Markov models cannot generate natural syntax and ignites the Cognitive Revolution with transformational grammar.",
        summary:
          "Using 'Colorless green ideas sleep furiously' to separate syntax from meaning and probability, Chomsky demolished behaviorist stimulus-response accounts of language acquisition.",
        repliesTo: [
          {
            id: "ling-bloomfield-structuralism",
            note: "Overthrows behaviorist anti-mentalism and inductive taxonomic discovery procedures in favor of formal generative rules.",
          },
          {
            id: "ling-panini-ashtadhyayi",
            note: "Revives explicit, ordered rule-governed generation of infinite linguistic expressions from finite primitives.",
          },
        ],
      },
      {
        id: "ling-jakobson-functions",
        title: "Linguistics and Poetics (Six Functions of Language)",
        author: "Roman Jakobson",
        year: "1960",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semiotics-poststructural",
        tagline: "Maps six communicative functions—including the poetic function—onto a unified model of addresser, code, message, and context.",
        summary:
          "Defining poeticity as projecting equivalence from selection onto combination, Jakobson linked Prague structuralism, aphasia studies (metaphor vs. metonymy), and literary semiotics.",
        repliesTo: [
          {
            id: "ling-prague-school",
            note: "Generalizes Prague functionalism into a comprehensive model of every speech event.",
          },
          {
            id: "ling-peirce-semiotics",
            note: "Integrates Peircean indexicality (shifters) and iconicity into structural linguistic analysis.",
          },
        ],
      },
      {
        id: "ling-austin-speech-acts",
        title: "How to Do Things with Words",
        author: "J. L. Austin",
        year: "1962",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semantics-pragmatics",
        tagline: "Shows that speaking is performing actions—promising, marrying, warning—measured by felicity rather than mere truth.",
        summary:
          "Dissolving the constative/performative divide, Austin distinguished locutionary meaning, illocutionary force, and perlocutionary effect, inaugurating modern pragmatics.",
        repliesTo: [
          {
            id: "ling-wittgenstein-investigations",
            note: "Systematizes Wittgenstein's diverse language-games into a taxonomy of illocutionary acts.",
          },
          {
            id: "ling-aristotle-interpretation",
            note: "Overturns Aristotle's focus on truth-evaluable assertions to account for promises, commands, and institutional acts.",
          },
        ],
      },
      {
        id: "ling-barthes-semiology",
        title: "Mythologies & Elements of Semiology",
        author: "Roland Barthes",
        year: "1957–1964",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semiotics-poststructural",
        tagline: "Turns Saussurean linguistics onto fashion, wrestling, and advertising, exposing how second-order connotation naturalizes ideology.",
        summary:
          "Reversing Saussure's hierarchy—arguing semiology is a part of linguistics—Barthes showed how cultural myths hijack ordinary linguistic signs to appear timeless and natural.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Fulfills Saussure's call for a general science of signs across non-linguistic media and mass culture.",
          },
          {
            id: "ling-hjelmslev-glossematics",
            note: "Borrows Hjelmslev's connotative semiotics to model bourgeois myth as a second-order sign system.",
          },
        ],
      },
      {
        id: "ling-chomsky-aspects-ug",
        title: "Aspects of the Theory of Syntax & Cartesian Linguistics",
        author: "Noam Chomsky",
        year: "1965–1966",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "structural-generative",
        tagline: "Separates innate competence from performance and posits Universal Grammar—a biological language faculty solving the poverty of the stimulus.",
        summary:
          "Introducing deep structure, surface structure, and the Standard Theory, Chomsky anchored syntax inside cognitive psychology and rationalist philosophy of mind.",
        repliesTo: [
          {
            id: "ling-chomsky-syntactic-structures",
            note: "Integrates semantics and lexicon into the Standard Theory while framing syntax as biological competence.",
          },
          {
            id: "ling-port-royal",
            note: "Explicitly claims the Port-Royal rationalist grammarians as precursors of deep structure and Universal Grammar.",
          },
        ],
      },
      {
        id: "ling-labov-sociolinguistics",
        title: "The Social Stratification of English in New York City",
        author: "William Labov",
        year: "1966",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "comparative-historical",
        tagline: "Proves that 'free variation' is orderly heterogeneity, turning department-store /r/ fieldwork into quantitative sociolinguistics.",
        summary:
          "Demonstrating that pronunciation varies systematically by class, style, and age, Labov revealed sound change in progress and defended African American Vernacular English's rule-governed logic.",
        repliesTo: [
          {
            id: "ling-neogrammarians",
            note: "Observes live, socially conditioned phonetic change in progress—resolving how sound laws spread across communities.",
          },
          {
            id: "ling-saussure-course",
            note: "Challenges Saussure's homogeneous ideal speaker-listener by showing variation is intrinsic to linguistic structure.",
          },
        ],
      },
      {
        id: "ling-derrida-grammatology",
        title: "Of Grammatology & Différance",
        author: "Jacques Derrida",
        year: "1967",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semiotics-poststructural",
        tagline: "Deconstructs Western 'phonocentrism' and shows that meaning is endlessly deferred along a chain of differential traces (différance).",
        summary:
          "Reading Plato, Rousseau, and Saussure against themselves, Derrida argued that arche-writing—the spacing and iterability of every mark—precedes and destabilizes pure spoken presence.",
        repliesTo: [
          {
            id: "ling-saussure-course",
            note: "Radicalizes Saussure's differential sign while attacking his privileging of living voice over writing.",
          },
          {
            id: "ling-plato-cratylus",
            note: "Uncovers the Platonic-Western tradition's subordination of written supplements to immediate logos.",
          },
        ],
      },
      {
        id: "ling-searle-speech-acts",
        title: "Speech Acts: An Essay in the Philosophy of Language",
        author: "John R. Searle",
        year: "1969",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semantics-pragmatics",
        tagline: "Codifies Austin's performatives into constitutive rules, propositional content vs. illocutionary force, and indirect speech acts.",
        summary:
          "Distinguishing regulative from constitutive rules and classifying five illocutionary types (assertives, directives, commissives, expressives, declarations), Searle linked pragmatics to intentionality.",
        repliesTo: [
          {
            id: "ling-austin-speech-acts",
            note: "Systematizes Austin's taxonomy into explicit necessary-and-sufficient felicity conditions.",
          },
          {
            id: "ling-wittgenstein-investigations",
            note: "Replaces open-ended game metaphors with formal constitutive rules for institutional speech acts.",
          },
        ],
      },
      {
        id: "ling-montague-semantics",
        title: "The Proper Treatment of Quantification in Ordinary English",
        author: "Richard Montague",
        year: "1970–1973",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semantics-pragmatics",
        tagline: "Declares 'no important theoretical difference between natural languages and formal languages,' founding model-theoretic semantics.",
        summary:
          "Applying typed lambda calculus and intensional possible-worlds logic to English phrases, Montague showed how syntactic trees map compositionally onto exact truth conditions.",
        repliesTo: [
          {
            id: "ling-frege-sense-reference",
            note: "Formalizes Frege's compositionality and Sense/Reference distinction as intensional possible-world functions.",
          },
          {
            id: "ling-chomsky-aspects-ug",
            note: "Challenges syntactic autonomy by proving English grammar can be paired directly with rigorous mathematical semantics.",
          },
        ],
      },
      {
        id: "ling-grice-implicature",
        title: "Logic and Conversation (Conversational Implicature)",
        author: "H. P. Grice",
        year: "1975",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semantics-pragmatics",
        tagline: "Explains how speakers mean far more than they literally say by cooperatively exploiting maxims of Quantity, Quality, Relation, and Manner.",
        summary:
          "Distinguishing sentence meaning from speaker meaning, Grice showed that irony, metaphor, and scalar inferences arise rationally when listeners infer why a maxim was flouted.",
        repliesTo: [
          {
            id: "ling-wittgenstein-investigations",
            note: "Reconciles ordinary-language flexibility with formal logic by separating truth-conditions from conversational maxims.",
          },
          {
            id: "ling-austin-speech-acts",
            note: "Supplies the rational inferential engine explaining how hearers recover indirect illocutionary intent.",
          },
        ],
      },
      {
        id: "ling-eco-semiotics",
        title: "A Theory of Semiotics",
        author: "Umberto Eco",
        year: "1976",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "semiotics-poststructural",
        tagline: "Unifies Peirce and Saussure in an encyclopedic model of cultural codes, famously defining semiotics as 'everything that can be used to lie.'",
        summary:
          "Replacing rigid dictionary definitions with an open, labyrinthine cultural encyclopedia, Eco analyzed code-invention, aesthetic texts, and the reader's interpretive role.",
        repliesTo: [
          {
            id: "ling-peirce-semiotics",
            note: "Synthesizes Peircean unlimited semiosis and interpretants with European code theory.",
          },
          {
            id: "ling-barthes-semiology",
            note: "Expands Barthesian cultural decoding into a comprehensive theory of sign production and the open text.",
          },
        ],
      },
      {
        id: "ling-rosch-prototypes",
        title: "Principles of Categorization (Prototype Theory)",
        author: "Eleanor Rosch",
        year: "1975–1978",
        era: "ling-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "cognitive-computational",
        tagline: "Shows human concepts and word meanings are graded around central prototypes ('robin' vs. 'ostrich') rather than crisp checklists.",
        summary:
          "Testing color terms and natural categories cross-culturally, Rosch demonstrated basic-level categorization and fuzzy boundaries, triggering the cognitive semantics movement.",
        repliesTo: [
          {
            id: "ling-wittgenstein-investigations",
            note: "Gives experimental psychological reality to Wittgenstein's family-resemblance critique of classical definitions.",
          },
          {
            id: "ling-whorf-relativity",
            note: "Tests perceptual salience vs. linguistic boundaries in color categorization across diverse cultures.",
          },
        ],
      },

      // === ERA 7: COGNITIVE LINGUISTICS, USAGE-BASED THEORY & LARGE LANGUAGE MODELS (12) ===
      {
        id: "ling-lakoff-metaphor",
        title: "Metaphors We Live By & Cognitive Linguistics",
        author: "George Lakoff & Mark Johnson",
        year: "1980–1987",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Argues that metaphor is not poetic decoration but the embodied conceptual scaffolding of everyday thought and grammar.",
        summary:
          "Mapping cross-domain projections like ARGUMENT IS WAR and embodied image schemas, Lakoff, Johnson, and Ronald Langacker rejected an autonomous syntax module separate from cognition.",
        repliesTo: [
          {
            id: "ling-rosch-prototypes",
            note: "Extends graded prototype categorization from lexical concepts to radial polysemy and grammatical constructions.",
          },
          {
            id: "ling-chomsky-aspects-ug",
            note: "Rejects autonomous, disembodied Universal Grammar in favor of embodied, experiential conceptual structure.",
          },
        ],
      },
      {
        id: "ling-stokoe-sign-linguistics",
        title: "Sign Language Universals & Visual-Spatial Grammar",
        author: "Wendy Sandler & Diane Lillo-Martin (building on William Stokoe)",
        year: "1995–2006",
        era: "ling-later",
        universalEra: "later",
        tradition: "scripts-grammars",
        tagline: "Establishes that signed languages possess full sublexical phonology, non-manual prosody, and spatial syntax equal to speech.",
        summary:
          "Extending William Stokoe's 1960 discovery of ASL cheremes, Sandler and Lillo-Martin compared dozens of sign languages—including young village sign languages—to separate modality effects from universal linguistic structure.",
        repliesTo: [
          {
            id: "ling-chomsky-aspects-ug",
            note: "Tests innate linguistic universals across a visual-manual modality completely independent of vocal acoustics.",
          },
          {
            id: "ling-saussure-course",
            note: "Demonstrates how iconic spatial metaphors and arbitrary structural contrasts coexist in signed grammar.",
          },
        ],
      },
      {
        id: "ling-fodor-pinker-modularity",
        title: "The Modularity of Mind & The Language Instinct",
        author: "Jerry Fodor & Steven Pinker",
        year: "1983–1994",
        era: "ling-later",
        universalEra: "later",
        tradition: "structural-generative",
        tagline: "Defends domain-specific linguistic modules and evolutionary nativism, framing grammar as an evolved mental 'instinct.'",
        summary:
          "Fodor modeled fast, informationally encapsulated input modules; Pinker synthesized generative grammar, creole genesis, and evolutionary psychology for a broad cognitive science audience.",
        repliesTo: [
          {
            id: "ling-chomsky-aspects-ug",
            note: "Links Chomskyan Universal Grammar to evolutionary adaptation and modular computational architecture.",
          },
          {
            id: "ling-montague-semantics",
            note: "Reinforces Fodor's compositional 'Language of Thought' (mentalese) alongside rule-based formal syntax.",
          },
        ],
      },
      {
        id: "ling-sperber-wilson-relevance",
        title: "Relevance: Communication and Cognition",
        author: "Dan Sperber & Deirdre Wilson",
        year: "1986",
        era: "ling-later",
        universalEra: "later",
        tradition: "semantics-pragmatics",
        tagline: "Reduces Grice's four maxims to a single cognitive trade-off: maximizing contextual effects while minimizing processing effort.",
        summary:
          "Relevance Theory bridged inferential pragmatics and cognitive psychology, showing how hearers bridge the gap between encoded word meaning and intended explicature.",
        repliesTo: [
          {
            id: "ling-grice-implicature",
            note: "Streamlines Grice's cooperative maxims into an automatic cognitive principle of optimal relevance.",
          },
          {
            id: "ling-fodor-pinker-modularity",
            note: "Posits a dedicated inferential comprehension mechanism operating over modularly decoded representations.",
          },
        ],
      },
      {
        id: "ling-corpora-treebank",
        title: "The Penn Treebank, WordNet & Empirical Corpus Linguistics",
        author: "Mitchell Marcus, George Miller & Geoffrey Leech",
        year: "1989–1993",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Builds massive syntactically parsed corpora and lexical graphs that shifted NLP from hand-crafted rules to statistical learning.",
        summary:
          "Annotated corpora and structured semantic networks allowed researchers to measure real-world syntactic frequencies, parse ambiguities, and train probabilistic parsers at scale.",
        repliesTo: [
          {
            id: "ling-firth-contextual",
            note: "Scales Firthian lexical collocation and real-usage study into machine-readable multi-million-word corpora.",
          },
          {
            id: "ling-shannon-information",
            note: "Supplies the annotated data needed to replace hand-written rules with statistical language models.",
          },
        ],
      },
      {
        id: "ling-goldberg-construction",
        title: "Constructions: A Construction Grammar Approach",
        author: "Adele Goldberg & Charles Fillmore",
        year: "1988–1995",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Dissolves the boundary between lexicon and syntax by treating all grammar as learned form-meaning pairings ('constructions').",
        summary:
          "Showing that argument-structure patterns like the ditransitive ('She sneezed the napkin off the table') carry meaning independently of verbs, Construction Grammar unified idioms and core syntax.",
        repliesTo: [
          {
            id: "ling-lakoff-metaphor",
            note: "Applies cognitive-linguistic form-meaning networks directly to clause-level argument structure.",
          },
          {
            id: "ling-chomsky-aspects-ug",
            note: "Replaces derivational transformations and empty projections with a uniform surface network of constructions.",
          },
        ],
      },
      {
        id: "ling-tomasello-usage",
        title: "Constructing a Language: A Usage-Based Theory of Language Acquisition",
        author: "Michael Tomasello",
        year: "2003",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Argues children acquire grammar without innate syntax—using shared intention-reading and statistical pattern-finding.",
        summary:
          "Documenting how toddlers generalize gradually from item-based verb islands to abstract schemas, Tomasello mounted the premier developmental challenge to Universal Grammar.",
        repliesTo: [
          {
            id: "ling-goldberg-construction",
            note: "Grounds adult construction inventories in child developmental trajectories from concrete formulas to abstractions.",
          },
          {
            id: "ling-chomsky-aspects-ug",
            note: "Directly counters the poverty-of-the-stimulus argument with socio-pragmatic joint attention and statistical learning.",
          },
        ],
      },
      {
        id: "ling-everett-recursion-debate",
        title: "Pirahã & The Recursion Debate",
        author: "Daniel Everett vs. Hauser, Chomsky & Fitch",
        year: "2002–2005",
        era: "ling-later",
        universalEra: "later",
        tradition: "structural-generative",
        tagline: "Clashes over whether syntactic recursion is the sole universal core of human language or a culturally variable tool.",
        summary:
          "After Hauser, Chomsky, and Fitch proposed recursion as the narrow language faculty, Everett's Pirahã fieldwork claimed an Amazonian language lacked embedded recursion, sparking intense cross-linguistic debate.",
        repliesTo: [
          {
            id: "ling-chomsky-aspects-ug",
            note: "Tests the Minimalist claim that recursive Merge defines the irreducible universal core of human grammar.",
          },
          {
            id: "ling-whorf-relativity",
            note: "Revives Whorfian questions by proposing that cultural immediacy constraints can shape syntactic limits.",
          },
        ],
      },
      {
        id: "ling-word2vec-distributional",
        title: "Distributed Representations of Words (Word2Vec)",
        author: "Tomas Mikolov, Peter Turney & Patrick Pantel",
        year: "2010–2013",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Compresses word co-occurrences into dense geometric vectors where semantic analogies emerge as linear algebra (king − man + woman ≈ queen).",
        summary:
          "Turning distributional hypotheses into neural embeddings, Word2Vec and GloVe demonstrated that rich relational semantics can be learned from raw unannotated text contexts alone.",
        repliesTo: [
          {
            id: "ling-firth-contextual",
            note: "Operationalizes 'you shall know a word by the company it keeps' as continuous vector-space geometry.",
          },
          {
            id: "ling-corpora-treebank",
            note: "Moves beyond discrete hand-annotated corpora to self-supervised learning over billions of raw tokens.",
          },
        ],
      },
      {
        id: "ling-transformers-attention",
        title: "Attention Is All You Need (Transformers & Contextual Embeddings)",
        author: "Ashish Vaswani et al. & Jacob Devlin",
        year: "2017–2018",
        era: "ling-later",
        universalEra: "later",
        tradition: "cognitive-computational",
        tagline: "Replaces static word vectors with self-attention layers that compute dynamic, context-sensitive meaning and long-range dependencies.",
        summary:
          "By allowing every token in a window to attend directly to every other token, Transformers (and BERT) captured polysemy, coreference, and hierarchical syntax without explicit grammar rules.",
        repliesTo: [
          {
            id: "ling-word2vec-distributional",
            note: "Replaces single context-free word vectors with deep, context-dependent token representations.",
          },
          {
            id: "ling-shannon-information",
            note: "Scales next-token probabilistic prediction to deep parallel self-attention architectures.",
          },
        ],
      },
      {
        id: "ling-llm-linguistic-debates",
        title: "Large Language Models & Linguistic Theory Debates",
        author: "Emily Bender, Alexander Koller, Steven Piantadosi & Noam Chomsky",
        year: "2020–Present",
        era: "ling-later",
        universalEra: "later",
        tradition: "structural-generative",
        tagline: "Splits linguistics: do LLMs refute innate Universal Grammar, or are 'stochastic parrots' missing grounded meaning and competence?",
        summary:
          "As billion-parameter Transformers master syntax and pragmatics from raw text, Piantadosi heralds a refutation of Chomskyan nativism, while Chomsky cites sample inefficiency and Bender & Koller argue form alone cannot yield communicative meaning.",
        repliesTo: [
          {
            id: "ling-transformers-attention",
            note: "Evaluates the theoretical implications of emergent grammatical and pragmatic competence in scaled Transformers.",
          },
          {
            id: "ling-chomsky-aspects-ug",
            note: "Reopens the poverty-of-the-stimulus debate: how much grammar can pure statistical induction recover?",
          },
          {
            id: "ling-tomasello-usage",
            note: "Contrasts token-prediction training against embodied human joint attention and communicative grounding.",
          },
        ],
      },
      {
        id: "ling-endangered-languages-decolonial",
        title: "Endangered Language Documentation & Decolonial Linguistics",
        author: "Ken Hale, Leanne Hinton & Indigenous Revitalization Movements",
        year: "1992–Present",
        era: "ling-later",
        universalEra: "later",
        tradition: "comparative-historical",
        tagline: "Shifts fieldwork from extractive data collection to community-led documentation, archiving, and reclamation of threatened languages.",
        summary:
          "Confronting the projected loss of half the world's ~7,000 languages, documentary linguists and Indigenous scholars pair digital audio-video archives with immersion nests and community sovereignty.",
        repliesTo: [
          {
            id: "ling-boas-sapir",
            note: "Transforms Boas and Sapir's salvage-ethnography preservation into collaborative, community-governed revitalization.",
          },
          {
            id: "ling-labov-sociolinguistics",
            note: "Applies sociolinguistic awareness of prestige, shift, and register to language policy and reclamation.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "philosophy",
    name: "Western Philosophy",
    shortName: "Western",
    color: "#4338ca",
    soft: "#e0e7ff",
    subtitle:
      "Each thinker answering the one before — from Thales & the Presocratics through Kant, Hegel, Nietzsche, Heidegger, and the Kyoto School crossing",
    emptyIntro:
      "The philosophical genealogy begins in Miletus with Thales asking what everything is made of, splits over change vs. permanence (Heraclitus & Parmenides), builds into Plato & Aristotle, merges with Christianity & Islamic thought, restarts with Descartes, and unfolds through Kant, Hegel, Nietzsche, and Heidegger.",
    storageKeys: {
      books: "ptree_custom_books_v1:philosophy",
      progress: "ptree_progress_v1:philosophy",
    },
    traditions: [
      {
        id: "nature",
        label: "Nature & Empiricism",
        color: "#0f766e",
        soft: "#ccfbf1",
      },
      {
        id: "reason",
        label: "Form, Reason & Logic",
        color: "#1d4ed8",
        soft: "#dbeafe",
      },
      {
        id: "faith",
        label: "Faith & Scholasticism",
        color: "#b45309",
        soft: "#fef3c7",
      },
      {
        id: "life",
        label: "Skepticism, Ethics & Existence",
        color: "#9d174d",
        soft: "#fce7f3",
      },
      {
        id: "crossing",
        label: "East–West Crossing",
        color: "#be123c",
        soft: "#ffe4e6",
      },
    ],
    eras: [
      { id: "presocratics", label: "Ancient Greece: The Presocratics", period: "c. 600 – 400 BC", universalEra: "antiquity-roots" },
      { id: "human-turn", label: "The Turn to the Human Being", period: "c. 450 – 399 BC", universalEra: "antiquity-roots" },
      { id: "system-builders", label: "The Great System-Builders", period: "c. 380 – 322 BC", universalEra: "antiquity-roots" },
      { id: "hellenistic", label: "Hellenistic Schools", period: "c. 300 – 150 BC", universalEra: "antiquity-roots" },
      { id: "rome", label: "Rome", period: "1st c. BC – 3rd c. AD", universalEra: "classical-late" },
      { id: "christian-antiquity", label: "Christianity Takes Over Philosophy", period: "400 – 524", universalEra: "classical-late" },
      { id: "islamic-jewish", label: "The Islamic and Jewish Link", period: "900 – 1200", universalEra: "medieval" },
      { id: "scholasticism", label: "Catholic Scholasticism", period: "1078 – 1347", universalEra: "medieval" },
      { id: "renaissance", label: "Renaissance", period: "1460 – 1620", universalEra: "renaissance-reformation" },
      { id: "early-modern", label: "Early Modern: Rationalists vs. Empiricists", period: "1641 – 1739", universalEra: "early-modern" },
      { id: "germans", label: "The Germans", period: "1781 – 1889", universalEra: "revolution-idealism" },
      { id: "twentieth-split", label: "The 20th Century & Kyoto Crossing", period: "1900 – 1960s", universalEra: "twentieth-century" },
      { id: "later", label: "Later Additions", period: "1928 – Present", universalEra: "later" },
    ],
    corePath: [
      "phil-thales",
      "phil-heraclitus",
      "phil-parmenides",
      "phil-plato",
      "phil-aristotle",
      "phil-augustine",
      "phil-aquinas",
      "phil-ockham",
      "phil-descartes",
      "phil-hume",
      "phil-kant",
      "phil-hegel",
      "phil-nietzsche",
      "phil-heidegger",
      "phil-kyoto-school",
    ],
    books: [
      // 1. Presocratics
      {
        id: "phil-thales",
        title: "First Principle: Water",
        author: "Thales of Miletus",
        year: "c. 585 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "Everything is water — nature explained without myths about gods.",
        summary:
          "First attempt to explain the cosmos through natural principles rather than mythological gods. By proposing water as the single underlying substance (arche), Thales inaugurates Western philosophy and natural inquiry.",
        repliesToExternal: ["Mythological explanations of nature"],
        repliesTo: [],
      },
      {
        id: "phil-anaximander",
        title: "The Apeiron (The Boundless)",
        author: "Anaximander",
        year: "c. 560 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "Water is only one opposite; the origin must be the boundless apeiron.",
        summary:
          "Replies to his teacher Thales: a particular element like water (wet) cannot generate its opposite (dry/fire). The true source must be an indefinite, boundless origin (apeiron) out of which opposites emerge and return.",
        repliesTo: [
          {
            id: "phil-thales",
            note: "Argues water is one pole of the wet/dry opposition and replaces it with the indefinite apeiron.",
          },
        ],
      },
      {
        id: "phil-anaximenes",
        title: "Air, Condensation & Rarefaction",
        author: "Anaximenes",
        year: "c. 545 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "The boundless is too vague; air transforms into everything by thickening and thinning.",
        summary:
          "Replies to Anaximander by restoring a concrete physical substance—air—while supplying a clear mechanical mechanism: rarefaction turns air into fire, and condensation turns it into wind, cloud, water, earth, and stone.",
        repliesTo: [
          {
            id: "phil-anaximander",
            note: "Rejects the vague apeiron for air and explains qualitative change via thickening and thinning.",
          },
        ],
      },
      {
        id: "phil-pythagoras",
        title: "All Is Number",
        author: "Pythagoras",
        year: "c. 530 BC",
        era: "presocratics",
        tradition: "reason",
        tagline: "Reality's foundation is mathematical harmony and number, not material stuff.",
        summary:
          "Answers materialist Milesian explanations from a completely different angle: the deep structure of the cosmos—seen in musical intervals and planetary ratios—is form, proportion, and number rather than water or air.",
        repliesTo: [
          {
            id: "phil-thales",
            note: "Shifts inquiry from underlying physical stuff to formal mathematical ratios and cosmic harmony.",
          },
        ],
      },
      {
        id: "phil-heraclitus",
        title: "Everything Flows (Logos & Flux)",
        author: "Heraclitus",
        year: "c. 500 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "Reality is ceaseless change held together by rational order, the logos.",
        summary:
          "Argues against the search for one static underlying substance. You cannot step into the same river twice: reality is perpetual tension and flux, governed beneath the surface by an intelligible rational law, the logos.",
        repliesTo: [
          {
            id: "phil-anaximenes",
            note: "Rejects the search for a single static material substrate in favor of dynamic flux and tension.",
          },
        ],
      },
      {
        id: "phil-parmenides",
        title: "On Nature (The Way of Truth)",
        author: "Parmenides",
        year: "c. 475 BC",
        era: "presocratics",
        tradition: "reason",
        tagline: "Change is impossible; Being is one and eternal, and the senses deceive us.",
        summary:
          "Replies directly to Heraclitus with rigorous deductive logic: what is cannot come from what is not, nor pass into non-being. Therefore Being is unchanging, indivisible, and eternal, and sensory change is mere illusion.",
        repliesTo: [
          {
            id: "phil-heraclitus",
            note: "Counters Heraclitean flux by arguing change requires 'non-being' and is logically impossible.",
          },
        ],
      },
      {
        id: "phil-zeno-elea",
        title: "Paradoxes of Motion",
        author: "Zeno of Elea",
        year: "c. 450 BC",
        era: "presocratics",
        tradition: "reason",
        tagline: "Achilles and the tortoise, and the flying arrow — motion makes no logical sense.",
        summary:
          "Defends his teacher Parmenides against common-sense ridicule by turning logic against pluralism and motion. His paradoxes (Achilles and the tortoise, the dichotomy, the arrow) aim to show that assuming motion or plurality leads to absurdity.",
        repliesTo: [
          {
            id: "phil-parmenides",
            note: "Defends Parmenides's monism by using reductio ad absurdum paradoxes against motion and plurality.",
          },
        ],
      },
      {
        id: "phil-empedocles",
        title: "Four Elements, Love & Strife",
        author: "Empedocles",
        year: "c. 450 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "Saves change after Parmenides with four eternal roots moved by Love and Strife.",
        summary:
          "Accepts Parmenides's rule that nothing comes from nothing, yet rescues sensory change: earth, water, air, and fire are eternal and unchanging, while apparent birth and decay are merely their mixing and separating under Love and Strife.",
        repliesTo: [
          {
            id: "phil-parmenides",
            note: "Preserves Parmenidean permanence in four eternal elements while explaining change as mixture.",
          },
        ],
      },
      {
        id: "phil-anaxagoras",
        title: "Nous (Cosmic Mind) & Seeds",
        author: "Anaxagoras",
        year: "c. 450 BC",
        era: "presocratics",
        tradition: "reason",
        tagline: "Everything contains a share of everything, ordered into cosmos by Nous (Mind).",
        summary:
          "Replies to Parmenides by proposing infinitely divisible 'seeds' that never perish, only rearrange. Crucially introduces Nous (Mind)—an unmixed, knowing cosmic intelligence—as the originating force that sets matter rotating into order.",
        repliesTo: [
          {
            id: "phil-parmenides",
            note: "Saves change without creation ex nihilo via enduring 'seeds' ordered by cosmic Mind (Nous).",
          },
        ],
      },
      {
        id: "phil-democritus",
        title: "Atoms and the Void",
        author: "Democritus",
        year: "c. 420 BC",
        era: "presocratics",
        tradition: "nature",
        tagline: "Indivisible atoms move in empty void; atoms never change, only their arrangement.",
        summary:
          "The most decisive physical reply to Parmenides: breaks Parmenidean Being into countless microscopic, eternal, uncuttable 'atoms' moving through 'the void' (non-being). All change and qualities reduce to atomic collisions and configurations.",
        repliesTo: [
          {
            id: "phil-parmenides",
            note: "Grants each atom Parmenidean permanence while admitting the void so atoms can move and rearrange.",
          },
        ],
      },

      // 2. The Turn to the Human Being
      {
        id: "phil-sophists",
        title: "Man Is the Measure",
        author: "The Sophists (Protagoras & Gorgias)",
        year: "c. 450 – 420 BC",
        era: "human-turn",
        tradition: "life",
        tagline: "Truth is relative to human perception; what matters in the city is persuasion.",
        summary:
          "Replies to the deadlock of Presocratic nature-theories (flux vs. static Being). Protagoras declares 'Man is the measure of all things,' turning philosophy from cosmos to human convention, rhetoric, and practical political skill.",
        repliesTo: [
          {
            id: "phil-parmenides",
            note: "Abandons metaphysical absolutes after Eleatic vs. Ionian cosmologies seemed to cancel each other out.",
          },
          {
            id: "phil-heraclitus",
            note: "Extends perceptual flux into moral and epistemological relativism.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-socrates",
        title: "The Examined Life & Elenchus",
        author: "Socrates",
        year: "c. 430 – 399 BC",
        era: "human-turn",
        tradition: "life",
        tagline: "Know thyself; real knowledge of virtue is possible, and we do not have it yet.",
        summary:
          "Replies to the Sophists' relativism and mercenary rhetoric. Through relentless cross-examination (the Socratic method), Socrates exposes false certainty, insists that the unexamined life is not worth living, and searches for universal definitions of virtue.",
        repliesTo: [
          {
            id: "phil-sophists",
            note: "Rejects Sophistic relativism and persuasion-for-hire in favor of genuine moral truth and self-knowledge.",
          },
        ],
      },

      // 3. The Great System-Builders
      {
        id: "phil-plato",
        title: "Theory of Forms & Republic",
        author: "Plato",
        year: "c. 380 – 347 BC",
        era: "system-builders",
        tradition: "reason",
        tagline: "The sensory world flows (Heraclitus), but unchanging Forms (Parmenides) anchor truth.",
        summary:
          "Synthesizes the entire Greek tradition while answering the Sophists and avenging Socrates. Concedes to Heraclitus that physical things constantly change, but grounds objective knowledge and justice in eternal, intelligible Forms (illustrated by the Allegory of the Cave).",
        repliesTo: [
          {
            id: "phil-socrates",
            note: "Founds the Academy to defend Socrates's search for universal definitions of virtue and justice.",
          },
          {
            id: "phil-heraclitus",
            note: "Accepts that the sensible world of becoming is in perpetual flux and therefore cannot be the object of knowledge.",
            cross: true,
          },
          {
            id: "phil-parmenides",
            note: "Transfers Parmenidean eternal, unchanging Being onto the intelligible realm of Forms.",
            cross: true,
          },
          {
            id: "phil-sophists",
            note: "Refutes Protagorean relativism by grounding morality and knowledge in objective Forms.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-aristotle",
        title: "Metaphysics, Organon & Nicomachean Ethics",
        author: "Aristotle",
        year: "c. 340 – 322 BC",
        era: "system-builders",
        tradition: "reason",
        tagline: "Form exists inside matter; logic, the four causes, virtue ethics, and biology.",
        summary:
          "Replies to Plato, his teacher of 20 years. Rejects a separate heaven of Forms—form is immanent inside concrete substances. Establishes formal logic, the four causes, empirical biology, and virtue ethics aimed at human flourishing (eudaimonia).",
        repliesTo: [
          {
            id: "phil-plato",
            note: "Pulls Plato's transcendent Forms back down into concrete matter and develops systematic logic and empirical science.",
          },
        ],
      },

      // 4. Hellenistic Schools
      {
        id: "phil-epicurus",
        title: "Letter to Menoeceus (Atomism & Ataraxia)",
        author: "Epicurus",
        year: "c. 306 BC",
        era: "hellenistic",
        tradition: "nature",
        tagline: "We are only atoms; death is nothing to us; seek simple pleasures and peace of mind.",
        summary:
          "Adapts Democritus's atomism to a practical therapy for life after the fall of the Greek polis. Since soul and body disperse into atoms at death, there is no afterlife to fear; happiness is freedom from pain and anxiety (ataraxia) in quiet friendship.",
        repliesTo: [
          {
            id: "phil-democritus",
            note: "Revives Democritean atomism (adding an atomic 'swerve' for freedom) as the foundation for peace of mind.",
            cross: false,
          },
          {
            id: "phil-aristotle",
            note: "Shifts focus from civic virtue in the polis to private withdrawal and freedom from fear.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-stoics",
        title: "Stoicism (Logos, Virtue & Acceptance)",
        author: "Zeno of Citium (Early Stoa)",
        year: "c. 300 BC",
        era: "hellenistic",
        tradition: "life",
        tagline: "The cosmos is rational; virtue is the sole good; accept what you cannot control.",
        summary:
          "Builds on Heraclitus's logos against Epicurean withdrawal and hedonism. Teaches that a rational providence pervades nature, that virtue alone suffices for happiness, and that emotional peace comes from distinguishing what is up to us from what is not.",
        repliesTo: [
          {
            id: "phil-epicurus",
            note: "Opposes Epicurean pleasure-seeking and random atomism with duty, providence, and cosmic rationality.",
          },
          {
            id: "phil-heraclitus",
            note: "Revives Heraclitus's fire and logos as the rational ordering principle of the universe.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-pyrrho",
        title: "Pyrrhonism & Academic Skepticism",
        author: "Pyrrho of Elis & Carneades",
        year: "c. 300 – 150 BC",
        era: "hellenistic",
        tradition: "life",
        tagline: "Suspend judgment on all dogmas; tranquility follows from letting go of certainty.",
        summary:
          "Replies to the Stoics and every dogmatic school claiming certain knowledge. By balancing equally strong arguments on both sides of any question, Skeptics practice epoche (suspension of judgment), discovering that peace of mind arrives when the quest for certainty ends.",
        repliesTo: [
          {
            id: "phil-stoics",
            note: "Attacks the Stoic claim to infallible sensory 'cataleptic impressions' and cosmic certainty.",
          },
          {
            id: "phil-epicurus",
            note: "Challenges Epicurean trust in the infallibility of sensations and atomic dogma.",
          },
          {
            id: "phil-plato",
            note: "Carneades extends the Academy's skeptical turn, begun by Arcesilaus, reviving Socratic questioning against dogmatic systems.",
            cross: true,
          },
        ],
      },

      // 5. Rome
      {
        id: "phil-lucretius",
        title: "On the Nature of Things (De Rerum Natura)",
        author: "Lucretius",
        year: "c. 55 BC",
        era: "rome",
        tradition: "nature",
        tagline: "Epicurean atomism rendered into Latin poetry to dispel religious terror.",
        summary:
          "Translates and amplifies Epicurus into dazzling Latin verse. Argues that natural phenomena obey atomic laws rather than vengeful gods, liberating human beings from superstition and the dread of death.",
        repliesTo: [
          {
            id: "phil-epicurus",
            note: "Systematizes and poeticizes Epicurus's atomic physics and anti-superstition ethics for Roman readers.",
          },
        ],
      },
      {
        id: "phil-cicero",
        title: "Academica, De Finibus & De Officiis",
        author: "Marcus Tullius Cicero",
        year: "c. 45 – 43 BC",
        era: "rome",
        tradition: "reason",
        tagline: "Forged Western philosophical Latin and transmitted Greek debates to Europe.",
        summary:
          "Translates Greek philosophy into Latin, coining foundational terms like qualitas and moralis. Weighing Stoic duty against Epicurean pleasure from an Academic Skeptic stance, Cicero became the primary conduit through which medieval and Renaissance Europe knew Greek thought.",
        repliesTo: [
          {
            id: "phil-pyrrho",
            note: "Adopts moderate Academic Skepticism—weighing competing schools by probability rather than dogma.",
          },
          {
            id: "phil-stoics",
            note: "Adopts Stoic civic duty and natural law while debating Stoic metaphysics in Latin dialogues.",
          },
          {
            id: "phil-plato",
            note: "Translates and preserves Platonic dialogues and political-ethical ideals for the Latin West.",
            cross: true,
          },
          {
            id: "phil-aristotle",
            note: "Transmits Peripatetic logic, rhetoric, and ethics into Roman literary culture.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-roman-stoics",
        title: "Letters, Discourses & Meditations",
        author: "Seneca, Epictetus & Marcus Aurelius",
        year: "1st – 2nd c. AD",
        era: "rome",
        tradition: "life",
        tagline: "Stoicism lived as daily spiritual exercise — from an enslaved teacher to an emperor.",
        summary:
          "Transforms early Greek Stoicism into intensely personal Roman moral practice: Seneca's letters on time and anger, the former slave Epictetus's handbook on the dichotomy of control, and Emperor Marcus Aurelius's private Meditations.",
        repliesTo: [
          {
            id: "phil-stoics",
            note: "Turns Zeno's cosmic philosophy into practical daily exercises of self-mastery and resilience.",
          },
          {
            id: "phil-cicero",
            note: "Continues Cicero's Roman adaptation of Stoic duty (officia) under the Empire.",
          },
        ],
      },
      {
        id: "phil-sextus",
        title: "Outlines of Pyrrhonism",
        author: "Sextus Empiricus",
        year: "c. 200 AD",
        era: "rome",
        tradition: "life",
        tagline: "Compendium of skeptical arguments whose rediscovery shook the Renaissance.",
        summary:
          "Systematically compiles every Pyrrhonian argument against logic, physics, ethics, and criteria of truth. Largely forgotten in the medieval West, its 16th-century Latin translation sparked Europe's modern crisis of doubt.",
        repliesTo: [
          {
            id: "phil-pyrrho",
            note: "Preserves and codifies Pyrrho's and Aenesidemus's modes of suspending judgment against all dogmatists.",
          },
        ],
      },
      {
        id: "phil-plotinus",
        title: "Enneads (Neoplatonism)",
        author: "Plotinus",
        year: "c. 270 AD",
        era: "rome",
        tradition: "reason",
        tagline: "Everything emanates from the transcendent One; the mystical summit of Platonism.",
        summary:
          "Reworks Plato into an ascending spiritual hierarchy: from the ineffable One emanates Intellect (Nous), then Soul, then the material world. Neoplatonism profoundly shaped Christian, Islamic, and Jewish theology for over a millennium.",
        repliesTo: [
          {
            id: "phil-plato",
            note: "Expands Plato's Form of the Good into a systematic cosmology of emanation from the One.",
            cross: false,
          },
          {
            id: "phil-aristotle",
            note: "Absorbs Aristotle's self-thinking Intellect while placing the One above Being and thought.",
            cross: true,
          },
        ],
      },

      // 6. Christianity Takes Over Philosophy
      {
        id: "phil-augustine",
        title: "Confessions & Against the Academics",
        author: "Augustine of Hippo",
        year: "c. 386 – 400",
        era: "christian-antiquity",
        tradition: "faith",
        tagline: "Si fallor, sum ('if I am mistaken, I exist') — Neoplatonism meets Scripture.",
        summary:
          "Synthesizes Plotinus's Neoplatonism with the Bible against Skeptics and Manichaeans. Argues that God is supreme Good and evil is merely a privation of good—and refutes total doubt with 'Si fallor, sum,' anticipating Descartes's cogito by 1,200 years.",
        repliesToExternal: ["The Bible", "Manichaeism"],
        repliesTo: [
          {
            id: "phil-plotinus",
            note: "Adapts Neoplatonic ascent to the Christian God while replacing impersonal emanation with creation.",
          },
          {
            id: "phil-sextus",
            note: "Answers ancient skepticism with 'Si fallor, sum'—even doubting proves the doubter exists.",
          },
          {
            id: "phil-cicero",
            note: "Inspired to seek wisdom by Cicero's Hortensius while overcoming Cicero's Academic skepticism.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-boethius",
        title: "Consolation of Philosophy & Porphyry Commentaries",
        author: "Boethius",
        year: "524",
        era: "christian-antiquity",
        tradition: "faith",
        tagline: "Passed Aristotle's logic to the Middle Ages and sparked the problem of universals.",
        summary:
          "Written in prison awaiting execution, the Consolation reconciles human free will with divine foreknowledge. Equally fateful were his translations and commentaries on Aristotle's logic and Porphyry, which posed the medieval question: are universals real things or mere words?",
        repliesToExternal: ["Porphyry's Isagoge"],
        repliesTo: [
          {
            id: "phil-augustine",
            note: "Extends Augustine's Christian-philosophical synthesis of providence, time, and eternity.",
          },
          {
            id: "phil-aristotle",
            note: "Preserves Aristotle's logical works (Organon) in Latin for the early Middle Ages.",
            cross: true,
          },
          {
            id: "phil-plotinus",
            note: "Draws on Neoplatonic cosmology in Philosophy's consolation on true happiness.",
            cross: true,
          },
        ],
      },

      // 7. The Islamic and Jewish Link
      {
        id: "phil-farabi-avicenna",
        title: "Book of Healing & Floating Man",
        author: "Al-Farabi & Avicenna (Ibn Sina)",
        year: "c. 940 – 1037",
        era: "islamic-jewish",
        tradition: "reason",
        tagline: "Essence vs. existence and the 'floating man' argument for the immaterial soul.",
        summary:
          "Preserved and creatively transformed Aristotle and Neoplatonism in the Islamic world. Avicenna distinguishes a thing's essence (what it is) from its existence (that it is), proves a Necessary Existent, and uses the 'floating man' thought experiment to argue for self-awareness independent of the body.",
        repliesTo: [
          {
            id: "phil-aristotle",
            note: "Extends Aristotle's metaphysics by separating contingent essence from Necessary Existence.",
            cross: false,
          },
          {
            id: "phil-plotinus",
            note: "Integrates Neoplatonic emanation hierarchy into Islamic metaphysics.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-ghazali",
        title: "The Incoherence of the Philosophers",
        author: "Al-Ghazali",
        year: "c. 1095",
        era: "islamic-jewish",
        tradition: "faith",
        tagline: "Argues Aristotelian metaphysics contradicts revelation and causal necessity fails.",
        summary:
          "Replies sharply to Al-Farabi and Avicenna. Exposes 20 points where Hellenic metaphysics clashes with Islamic faith (eternity of the world, denial of bodily resurrection) and challenges necessary causation, arguing God directly wills every event.",
        repliesTo: [
          {
            id: "phil-farabi-avicenna",
            note: "Critiques Avicenna's Aristotelian-Neoplatonic system as internally inconsistent and incompatible with faith.",
          },
        ],
      },
      {
        id: "phil-averroes",
        title: "The Incoherence of the Incoherence",
        author: "Averroes (Ibn Rushd)",
        year: "c. 1180",
        era: "islamic-jewish",
        tradition: "reason",
        tagline: "Defends Aristotle against Al-Ghazali; his commentaries brought Aristotle back to Europe.",
        summary:
          "Point-by-point rebuttal of Al-Ghazali arguing that demonstrative philosophy and scripture express the same truth in different idioms. Translated into Latin, Averroes's massive commentaries earned him the title 'The Commentator' and ignited Europe's Aristotelian revival.",
        repliesTo: [
          {
            id: "phil-ghazali",
            note: "Refutes Al-Ghazali's attack on philosophy and necessary natural causation.",
          },
          {
            id: "phil-aristotle",
            note: "Produces the authoritative line-by-line commentaries that restored Aristotle to Western Europe.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-maimonides",
        title: "The Guide for the Perplexed",
        author: "Moses Maimonides",
        year: "c. 1190",
        era: "islamic-jewish",
        tradition: "faith",
        tagline: "Reconciles Aristotelian philosophy with Jewish scripture via negative theology.",
        summary:
          "Addresses Jewish thinkers torn between biblical revelation and Aristotelian science. Argues that Scripture speaks in human analogies while God's true essence can only be approached by saying what God is not, harmonizing reason and Torah.",
        repliesToExternal: ["Hebrew scripture"],
        repliesTo: [
          {
            id: "phil-farabi-avicenna",
            note: "Adopts Avicennian and Farabian metaphysics while setting strict limits on human knowledge of God.",
          },
          {
            id: "phil-averroes",
            note: "Parallel Andalusian effort to harmonize Aristotle with revealed law without sacrificing revelation.",
          },
          {
            id: "phil-aristotle",
            note: "Accepts Aristotle on the sublunar world while defending creation against eternalism.",
            cross: true,
          },
        ],
      },

      // 8. Catholic Scholasticism
      {
        id: "phil-anselm",
        title: "Proslogion (Ontological Argument)",
        author: "Anselm of Canterbury",
        year: "1078",
        era: "scholasticism",
        tradition: "faith",
        tagline: "Faith seeking understanding: God is 'that than which nothing greater can be conceived.'",
        summary:
          "Recasts Augustine's 'believe in order to understand' as 'faith seeking understanding.' Formulates the famous ontological argument: even the Fool understands the concept of a maximally great being, and since existing in reality is greater than existing only in the mind, God must exist.",
        repliesTo: [
          {
            id: "phil-augustine",
            note: "Carries forward Augustine's 'believe in order to understand' using pure conceptual analysis.",
            cross: false,
          },
        ],
      },
      {
        id: "phil-abelard",
        title: "Glosses on Porphyry & Sic et Non",
        author: "Peter Abelard",
        year: "c. 1120",
        era: "scholasticism",
        tradition: "reason",
        tagline: "Universals are concepts abstracted by the mind from real individual things.",
        summary:
          "Takes up Boethius's unresolved problem of universals. Rejecting both extreme realism (universals as separate things) and pure vocalism, Abelard proposes conceptualism: universals are meaningful mental concepts formed by noticing real likenesses among individuals.",
        repliesToExternal: ["William of Champeaux (realism)"],
        repliesTo: [
          {
            id: "phil-boethius",
            note: "Directly answers the problem of universals raised in Boethius's commentary on Porphyry.",
            cross: false,
          },
        ],
      },
      {
        id: "phil-aquinas",
        title: "Summa Theologica (The Five Ways)",
        author: "Thomas Aquinas",
        year: "1270s",
        era: "scholasticism",
        tradition: "faith",
        tagline: "Faith and reason agree; rejects Anselm and proves God from the world via the Five Ways.",
        summary:
          "Answers the Latin Averroists' alleged 'double truth' and baptizes the newly recovered Aristotle inside Catholic theology. Grace perfects nature rather than destroying it; rejecting Anselm's purely conceptual proof, Aquinas argues from motion, causality, and contingency in the world.",
        repliesTo: [
          {
            id: "phil-averroes",
            note: "Engages Averroes deeply on Aristotle while rejecting Averroes's doctrine of a single collective intellect.",
          },
          {
            id: "phil-anselm",
            note: "Rejects Anselm's ontological proof in favor of empirical Five Ways starting from sensory effects.",
          },
          {
            id: "phil-aristotle",
            note: "Synthesizes Aristotelian metaphysics and ethics with Christian revelation.",
            cross: true,
          },
          {
            id: "phil-augustine",
            note: "Harmonizes Augustinian theology with Aristotelian natural philosophy.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-scotus",
        title: "Ordinatio (Univocity & Haecceitas)",
        author: "John Duns Scotus",
        year: "c. 1300",
        era: "scholasticism",
        tradition: "faith",
        tagline: "'Being' applies univocally to God and creatures; each thing has its own 'thisness'.",
        summary:
          "Replies to Aquinas's doctrine of analogy: unless 'being' and 'good' mean the same basic thing when said of God and humans, theology falls into equivocation. Also introduces haecceitas ('thisness') as what makes each individual uniquely this individual.",
        repliesTo: [
          {
            id: "phil-aquinas",
            note: "Replaces Aquinas's analogical predication with univocity of being and emphasizes divine will.",
          },
        ],
      },
      {
        id: "phil-ockham",
        title: "Summa Logicae (Ockham's Razor & Nominalism)",
        author: "William of Ockham",
        year: "c. 1323",
        era: "scholasticism",
        tradition: "nature",
        tagline: "Do not multiply entities beyond necessity; universals are only names.",
        summary:
          "Turns Ockham's Razor against Scotus's subtle distinctions and medieval realism: only individual things exist, and universals are mere names or signs (nominalism). By dismantling necessary medieval essences, Ockham unintentionally cleared the ground for empirical modern science.",
        repliesTo: [
          {
            id: "phil-scotus",
            note: "Cuts away Scotus's formal distinctions and common natures as unnecessary metaphysical clutter.",
          },
          {
            id: "phil-abelard",
            note: "Pushes conceptualism toward full nominalism—only singular things exist in reality.",
            cross: true,
          },
        ],
      },

      // 9. Renaissance
      {
        id: "phil-ficino-pico",
        title: "Platonic Theology & Oration on the Dignity of Man",
        author: "Marsilio Ficino & Pico della Mirandola",
        year: "1474 – 1486",
        era: "renaissance",
        tradition: "reason",
        tagline: "Renaissance revival of Plato against Scholasticism; humans freely shape their own nature.",
        summary:
          "Translates Plato's complete works into Latin and leads a humanist rebellion against dry Scholastic Aristotelianism. Pico's Oration celebrates humanity as the 'chameleon' creature without a fixed slot, free to degenerate into beast or ascend toward the divine.",
        repliesTo: [
          {
            id: "phil-aquinas",
            note: "Rebels against dry university Scholasticism in favor of humanist eloquence and Platonic ascent.",
          },
          {
            id: "phil-plato",
            note: "Translates the complete Greek Plato into Latin for the first time in the West.",
            cross: true,
          },
          {
            id: "phil-plotinus",
            note: "Revives Neoplatonic mysticism and Hermetic harmony alongside Plato.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-montaigne",
        title: "Essays ('Que sais-je?')",
        author: "Michel de Montaigne",
        year: "1580",
        era: "renaissance",
        tradition: "life",
        tagline: "Revives ancient skepticism amid religious wars: 'What do I know?'",
        summary:
          "Turns the newly printed Sextus Empiricus against the violent dogmatism of Europe's Wars of Religion. In the Apology for Raymond Sebond, Montaigne humbles human reason—asking 'Que sais-je?'—and invents the personal essay to study the shifting self.",
        repliesTo: [
          {
            id: "phil-sextus",
            note: "Revives Pyrrhonian skepticism in early modern Europe to puncture dogmatic certainty.",
            cross: false,
          },
          {
            id: "phil-ockham",
            note: "Shares nominalist distrust of grand metaphysical systems and turns inward to concrete experience.",
            cross: true,
          },
          {
            id: "phil-roman-stoics",
            note: "Engages Seneca and Roman Stoic self-examination alongside Pyrrhonian doubt.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-bacon",
        title: "Novum Organum",
        author: "Francis Bacon",
        year: "1620",
        era: "renaissance",
        tradition: "nature",
        tagline: "Replaces Aristotle's Organon with a new method of experiment and induction.",
        summary:
          "Explicitly challenges Aristotle's logic ('Old Organon') as barren word-spinning that proves nothing new. Proposes dismantling mental 'idols' and building knowledge slowly from systematic observation, controlled experiment, and inductive tables—making knowledge power over nature.",
        repliesTo: [
          {
            id: "phil-ockham",
            note: "Follows through on nominalism's turn toward concrete particulars via organized experiment.",
          },
          {
            id: "phil-aristotle",
            note: "Title directly announces a 'New Organon' to replace Aristotle's deductive syllogistic logic.",
            cross: true,
          },
        ],
      },

      // 10. Early Modern: Rationalists vs. Empiricists
      {
        id: "phil-descartes",
        title: "Meditations on First Philosophy",
        author: "René Descartes",
        year: "1641",
        era: "early-modern",
        tradition: "reason",
        tagline: "Radical doubt leaves one certainty: 'I think, therefore I am'; mind-body dualism.",
        summary:
          "Answers Montaigne's skepticism and Scholastic physics by pushing doubt to its absolute limit (even an evil demon). Discovers the unshakeable cogito, rebuilds certainty through clear and distinct ideas, and splits reality into thinking mind and extended matter.",
        repliesTo: [
          {
            id: "phil-montaigne",
            note: "Defeats Montaigne's skepticism by turning radical doubt against itself to find the indubitable cogito.",
          },
          {
            id: "phil-aquinas",
            note: "Replaces Scholastic substantial forms with mechanistic physics and mathematical certainty.",
            cross: true,
          },
          {
            id: "phil-aristotle",
            note: "Overturns Aristotelian physics and qualitative causes with mechanistic extension.",
            cross: true,
          },
          {
            id: "phil-augustine",
            note: "Echoes Augustine's 'Si fallor, sum' as the starting point of modern epistemology.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-pascal",
        title: "Pensées",
        author: "Blaise Pascal",
        year: "1670",
        era: "early-modern",
        tradition: "faith",
        tagline: "'The heart has its reasons which reason does not know'; the wager against Cartesian rationalism.",
        summary:
          "Counters Descartes's confidence in geometric reason with the paradox of human greatness and wretchedness. Argues that faith and first principles belong to the 'heart' rather than pure deduction, formulating Pascal's Wager and anticipating existentialism.",
        repliesTo: [
          {
            id: "phil-descartes",
            note: "Critiques the sufficiency of Cartesian mathematical reason for knowing God and human existence.",
            cross: false,
          },
          {
            id: "phil-montaigne",
            note: "Engages Montaigne's skepticism deeply while turning human doubt toward the need for grace.",
            cross: false,
          },
        ],
      },
      {
        id: "phil-spinoza",
        title: "Ethics",
        author: "Baruch Spinoza",
        year: "1677",
        era: "early-modern",
        tradition: "reason",
        tagline: "Rejects Cartesian dualism: one infinite substance — God or Nature (Deus sive Natura).",
        summary:
          "Exposes the fatal flaw in Descartes's two-substance dualism (how can immaterial mind interact with physical body?). Demonstrated geometrically, Spinoza argues there can only be one infinite substance—God or Nature—with thought and extension as two of its attributes.",
        repliesTo: [
          {
            id: "phil-descartes",
            note: "Solves Descartes's mind-body interaction problem by collapsing all reality into a single substance.",
          },
        ],
      },
      {
        id: "phil-locke",
        title: "An Essay Concerning Human Understanding",
        author: "John Locke",
        year: "1689",
        era: "early-modern",
        tradition: "nature",
        tagline: "No innate ideas; the mind begins as a blank slate (tabula rasa) written by experience.",
        summary:
          "Replies to Descartes's rationalism and innate principles. Argues the mind starts as 'white paper' (tabula rasa) furnished solely by sensation and reflection, founding modern British empiricism and setting modest limits on human knowledge.",
        repliesTo: [
          {
            id: "phil-descartes",
            note: "Refutes Cartesian innate ideas—all concepts trace back to sensory experience and reflection.",
          },
          {
            id: "phil-bacon",
            note: "Applies Baconian observational humility to the workings of the human mind itself.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-leibniz",
        title: "New Essays on Human Understanding & Monadology",
        author: "Gottfried Wilhelm Leibniz",
        year: "1704 / 1714",
        era: "early-modern",
        tradition: "reason",
        tagline: "Point-by-point reply to Locke; reality consists of monads in the best possible world.",
        summary:
          "Replies chapter by chapter to Locke ('nothing is in the intellect that was not first in the senses—except the intellect itself'), while revising Descartes and Spinoza. Proposes an infinite plurality of immaterial force-centers (monads) synchronized by pre-established harmony.",
        repliesTo: [
          {
            id: "phil-locke",
            note: "Direct chapter-by-chapter rebuttal defending innate capacities against Locke's blank slate.",
          },
          {
            id: "phil-descartes",
            note: "Critiques Descartes's equation of matter with mere passive extension and his interactionism.",
          },
          {
            id: "phil-spinoza",
            note: "Resists Spinoza's strict necessitarianism with possible worlds and divine choice of the best.",
          },
        ],
      },
      {
        id: "phil-berkeley",
        title: "Treatise Concerning the Principles of Human Knowledge",
        author: "George Berkeley",
        year: "1710",
        era: "early-modern",
        tradition: "life",
        tagline: "No unknowable material substratum; 'to be is to be perceived' (esse est percipi).",
        summary:
          "Replies to Locke's distinction between primary qualities in matter and secondary qualities in the mind. Shows that if we only ever know ideas, an invisible 'material substance' is empty nonsense—reality consists solely of minds and the ideas perceived by them and God.",
        repliesTo: [
          {
            id: "phil-locke",
            note: "Attacks Locke's 'material substratum' and primary/secondary quality split as inconsistent empiricism.",
          },
        ],
      },
      {
        id: "phil-hume",
        title: "A Treatise of Human Nature",
        author: "David Hume",
        year: "1739",
        era: "early-modern",
        tradition: "nature",
        tagline: "Causation is custom, the self is a bundle of perceptions, and reason serves passion.",
        summary:
          "Pushes Locke and Berkeley's empiricism to its radical skeptical conclusion. Neither necessary causal connection nor an enduring 'self' can be found in experience—causality is mere mental habit, the self is a bundle of perceptions, and 'reason is, and ought only to be the slave of the passions.'",
        repliesTo: [
          {
            id: "phil-berkeley",
            note: "Applies Berkeley's critique of material substance equally against spiritual substance and the 'self'.",
          },
          {
            id: "phil-locke",
            note: "Radicalizes Locke's empiricism until causation, induction, and substance dissolve into custom.",
          },
          {
            id: "phil-descartes",
            note: "Dismantles Cartesian rationalist certainty and substantial selfhood.",
            cross: false,
          },
        ],
      },
      {
        id: "phil-rousseau",
        title: "Discourse on the Sciences and Arts & Emile",
        author: "Jean-Jacques Rousseau",
        year: "1750 / 1762",
        era: "early-modern",
        tradition: "life",
        tagline: "Civilization corrupts natural goodness; freedom as self-given law — the thinker who 'set Kant right'.",
        summary:
          "Challenges Enlightenment optimism by arguing that arts, sciences, and social vanity corrupt natural human goodness. Defines moral freedom as obedience to a law we prescribe to ourselves—a breakthrough Kant credited with 'setting him right.'",
        repliesToExternal: ["Enlightenment faith in progress"],
        repliesTo: [
          {
            id: "phil-locke",
            note: "Reworks Lockean education and human nature against shallow social vanity.",
            cross: false,
          },
          {
            id: "phil-descartes",
            note: "Replaces cool rationalist detachment with conscience, sentiment, and moral autonomy.",
            cross: false,
          },
        ],
      },

      // 11. The Germans
      {
        id: "phil-kant",
        title: "Critique of Pure Reason",
        author: "Immanuel Kant",
        year: "1781",
        era: "germans",
        tradition: "reason",
        tagline: "Hume woke me from dogmatic slumber; mind structures appearances, not things-in-themselves.",
        summary:
          "Synthesizes rationalism and empiricism to rescue science and morality from Humean skepticism. Space, time, and categories like causation are a priori frameworks the mind imposes on experience—meaning we know phenomena as they appear, never the noumenal thing-in-itself.",
        repliesTo: [
          {
            id: "phil-hume",
            note: "Answers Hume's challenge to causality via synthetic a priori categories that make experience possible.",
          },
          {
            id: "phil-rousseau",
            note: "Kant said Rousseau 'set him right'—inspiring moral autonomy and dignity of self-given law.",
            cross: false,
          },
          {
            id: "phil-leibniz",
            note: "Rebukes Leibnizian dogmatic metaphysics for trying to know reality beyond possible experience.",
          },
        ],
      },
      {
        id: "phil-fichte",
        title: "Science of Knowledge (Wissenschaftslehre)",
        author: "Johann Gottlieb Fichte",
        year: "1794",
        era: "germans",
        tradition: "reason",
        tagline: "Eliminates the unknowable thing-in-itself; the active 'I' posits itself and the world.",
        summary:
          "Replies to Kant's awkward residual 'thing-in-itself' (which seemed to cause sensations without fitting Kant's own causal category). Eliminates the thing-in-itself altogether: all experience unfolds from the free, self-positing activity of the Ego (Ich).",
        repliesTo: [
          {
            id: "phil-kant",
            note: "Removes Kant's unknowable thing-in-itself so philosophy rests on a single principle: the self-positing I.",
          },
        ],
      },
      {
        id: "phil-schelling",
        title: "System of Transcendental Idealism",
        author: "F.W.J. Schelling",
        year: "1800",
        era: "germans",
        tradition: "reason",
        tagline: "Nature is not merely posited by the Ego; nature and spirit are one Absolute.",
        summary:
          "Replies to Fichte's reduction of nature to a mere obstacle ('Not-I') for human striving. Argues that nature itself is unconscious spirit and spirit is nature become conscious—both expressions of a single underlying Absolute.",
        repliesTo: [
          {
            id: "phil-fichte",
            note: "Elevates nature from a passive 'Not-I' into a dynamic counterpart united with spirit in the Absolute.",
          },
        ],
      },
      {
        id: "phil-hegel",
        title: "Phenomenology of Spirit",
        author: "G.W.F. Hegel",
        year: "1807",
        era: "germans",
        tradition: "reason",
        tagline: "Reality is Spirit realizing itself through dialectical history; the real is the rational.",
        summary:
          "Replies to Kant's dualisms, Fichte's endless striving, and Schelling's undifferentiated Absolute (mocked as 'the night in which all cows are black'). Traces consciousness through historical contradictions and dialectical overcoming to Absolute Knowing.",
        repliesTo: [
          {
            id: "phil-schelling",
            note: "Mocks Schelling's static Absolute as 'the night in which all cows are black' and replaces it with dialectical development.",
          },
          {
            id: "phil-fichte",
            note: "Overcomes Fichte's subjectivism and endless 'ought' through historical reconciliation.",
          },
          {
            id: "phil-kant",
            note: "Rejects Kant's boundary between appearance and thing-in-itself as an artificial barrier to reason.",
          },
          {
            id: "phil-rousseau",
            note: "Builds on Rousseau's self-legislating freedom while embedding it in historical institutions.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-schopenhauer",
        title: "The World as Will and Representation",
        author: "Arthur Schopenhauer",
        year: "1818",
        era: "germans",
        tradition: "life",
        tagline: "The thing-in-itself is blind, striving Will; life is suffering (drawing on Buddhism).",
        summary:
          "Builds directly on Kant's appearance/thing-in-itself split while fiercely despising Hegel's rationalism. Identifies the thing-in-itself as blind, irrational Will—an endless craving that guarantees suffering unless quieted through art or ascetic renunciation inspired by Buddhism and the Upanishads.",
        repliesToExternal: ["Upanishads", "Buddhism"],
        repliesTo: [
          {
            id: "phil-kant",
            note: "Identifies Kant's unknowable thing-in-itself directly with blind, irrational Will felt from within.",
          },
          {
            id: "phil-hegel",
            note: "Fiercely attacks Hegelian optimism and historical progress as charlatanry masking irrational suffering.",
          },
        ],
      },
      {
        id: "phil-kierkegaard",
        title: "Concluding Unscientific Postscript & Fear and Trembling",
        author: "Søren Kierkegaard",
        year: "1843 – 1846",
        era: "germans",
        universalEra: "radical-19c",
        tradition: "life",
        tagline: "A system cannot contain the existing individual; truth is subjectivity and a leap of faith.",
        summary:
          "Replies to Hegel's claim to have captured all reality inside an objective philosophical system. Insists that the living, choosing individual cannot be dissolved into World-Spirit; faith requires a personal 'leap' into passion and subjectivity—founding existentialism.",
        repliesTo: [
          {
            id: "phil-hegel",
            note: "Attacks Hegel's all-encompassing system for forgetting the concrete existing individual who must choose.",
          },
          {
            id: "phil-pascal",
            note: "Inherits Pascal's 'reasons of the heart' and existential leap against pure rationalism.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-feuerbach",
        title: "The Essence of Christianity",
        author: "Ludwig Feuerbach",
        year: "1841",
        era: "germans",
        universalEra: "radical-19c",
        tradition: "nature",
        tagline: "Turns Hegel against religion: God is humanity projecting its own essence outward.",
        summary:
          "Inverts Hegelian theology into anthropology. Rather than God creating humanity, alienated humans project their own highest qualities—love, wisdom, power—onto an imaginary cosmic screen called 'God.' Theology is really disguised human self-knowledge.",
        repliesToExternal: ["Christianity"],
        repliesTo: [
          {
            id: "phil-hegel",
            note: "Inverts Hegel's Absolute Spirit back into concrete sensory human nature and human projection.",
          },
        ],
      },
      {
        id: "phil-marx",
        title: "Theses on Feuerbach & German Ideology",
        author: "Karl Marx",
        year: "1845",
        era: "germans",
        universalEra: "radical-19c",
        tradition: "nature",
        tagline: "'The philosophers have only interpreted the world … the point is to change it.'",
        summary:
          "Replies to both Hegel's idealism and Feuerbach's merely contemplative materialism. Transforms Hegelian dialectic into historical materialism rooted in labor and class struggle—famously declaring in the 11th Thesis on Feuerbach that philosophy must transform material reality.",
        repliesTo: [
          {
            id: "phil-feuerbach",
            note: "Critiques Feuerbach for analyzing religious alienation in the abstract instead of revolutionizing the social conditions behind it.",
          },
          {
            id: "phil-hegel",
            note: "Stands Hegel's dialectic 'on its feet'—material production drives history, not Spirit.",
          },
        ],
      },
      {
        id: "phil-nietzsche",
        title: "Beyond Good and Evil & Genealogy of Morals",
        author: "Friedrich Nietzsche",
        year: "1886 – 1887",
        era: "germans",
        universalEra: "radical-19c",
        tradition: "life",
        tagline: "'God is dead'; turns against Schopenhauer's pessimism, Plato, and Christianity to affirm life.",
        summary:
          "Begins as a disciple of Schopenhauer, then rebels against his life-denying pessimism—attacking Plato and Christianity together ('Christianity is Platonism for the people'). Diagnoses nihilism ('God is dead') and calls for a revaluation of all values, will to power, and amor fati.",
        repliesToExternal: ["Christianity"],
        repliesTo: [
          {
            id: "phil-schopenhauer",
            note: "Adopts Schopenhauer's critique of reason while inverting life-denial into life-affirming will to power.",
          },
          {
            id: "phil-plato",
            note: "Attacks Plato's split between a 'true world' of Forms and this earthly world as life-slandering.",
            cross: true,
          },
          {
            id: "phil-augustine",
            note: "Targets Christian otherworldliness and moral guilt as 'Platonism for the people'.",
            cross: true,
          },
        ],
      },

      // 12. The 20th-Century Split
      {
        id: "phil-husserl",
        title: "Logical Investigations & Ideas (Phenomenology)",
        author: "Edmund Husserl",
        year: "1900 – 1913",
        era: "twentieth-split",
        tradition: "reason",
        tagline: "'To the things themselves!' — describe consciousness rigorously as it presents itself.",
        summary:
          "Answers 19th-century psychologism and Descartes's representationalism by founding phenomenology. By bracketing assumptions about external reality (epoche), philosophy rigorously describes the intentional structures of lived consciousness.",
        repliesToExternal: ["Psychologism"],
        repliesTo: [
          {
            id: "phil-descartes",
            note: "Radicalizes Cartesian first-person certainty into intentional phenomenology ('consciousness is always consciousness of something').",
            cross: false,
          },
          {
            id: "phil-kant",
            note: "Extends Kant's transcendental turn into a descriptive science of lived experience.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-heidegger",
        title: "Being and Time",
        author: "Martin Heidegger",
        year: "1927",
        era: "twentieth-split",
        tradition: "life",
        tagline: "Western philosophy forgot the question of Being — return to the Presocratics.",
        summary:
          "Replies to his teacher Husserl (replacing detached consciousness with Dasein—being-in-the-world) and indicts the entire metaphysical tradition since Plato for confusing Being with mere beings. Looks back past Plato to the Presocratics—Anaximander, Heraclitus, Parmenides—looping philosophy back to its start.",
        repliesTo: [
          {
            id: "phil-husserl",
            note: "Shifts Husserl's phenomenology from detached transcendental consciousness to engaged human existence (Dasein).",
          },
          {
            id: "phil-plato",
            note: "Charges Plato with initiating Western metaphysics' 'forgetting of Being' as static presence.",
            cross: true,
          },
          {
            id: "phil-anaximander",
            note: "Returns to the earliest Presocratic fragments to recover the original mystery of Being.",
            cross: true,
          },
          {
            id: "phil-heraclitus",
            note: "Reinterprets Heraclitean logos and unconcealment (aletheia) prior to Plato.",
            cross: true,
          },
          {
            id: "phil-parmenides",
            note: "Revisits Parmenides's unity of thinking and Being as the dawn of Western ontology.",
            cross: true,
          },
          {
            id: "phil-nietzsche",
            note: "Reads Nietzsche as the culmination of Western metaphysics of the will.",
            cross: true,
          },
          {
            id: "phil-kierkegaard",
            note: "Draws heavily on Kierkegaard's anxiety, temporality, and authentic individual existence.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-kyoto-school",
        title: "An Inquiry into the Good (善の研究) & Religion and Nothingness",
        author: "Kyoto School (Nishida Kitarō, Nishitani Keiji)",
        year: "1911 – 1960s",
        era: "twentieth-split",
        tradition: "crossing",
        tagline: "Answers German philosophy from Zen: pure experience and absolute nothingness — the main East–West crossing.",
        summary:
          "Confronts Kant, Hegel, Nietzsche, and Heidegger (with whom Nishitani studied) from Zen Buddhism and Mahāyāna thought. Replaces Western substance and subject-object splits with 'pure experience' and 'absolute nothingness' (mu / śūnyatā)—forming the decisive bridge between Eastern and Western philosophy.",
        repliesToExternal: ["Zen Buddhism", "William James"],
        repliesTo: [
          {
            id: "phil-heidegger",
            note: "Nishitani studied under Heidegger and answers Being-toward-nothingness with Zen śūnyatā.",
            cross: false,
          },
          {
            id: "phil-kant",
            note: "Overcomes Kant's subject–object split through pre-reflective pure experience.",
            cross: true,
          },
          {
            id: "phil-hegel",
            note: "Transforms Hegelian dialectic into the logic of place (basho) and self-identity of contradictories.",
            cross: true,
          },
          {
            id: "phil-nietzsche",
            note: "Engages Nietzsche's European nihilism to pass through it into absolute nothingness.",
            cross: true,
          },
        ],
      },
      {
        id: "phil-frege-wittgenstein",
        title: "Begriffsschrift, Tractatus & Philosophical Investigations",
        author: "Gottlob Frege & Ludwig Wittgenstein",
        year: "1879 – 1953",
        era: "twentieth-split",
        tradition: "reason",
        tagline: "Philosophy as analysis of logic and language; later Wittgenstein replies to his own Tractatus.",
        summary:
          "Takes the opposite fork from Continental phenomenology. Frege invents modern mathematical logic; Wittgenstein's Tractatus (1921) models language as logical picturing, then his Philosophical Investigations (1953) turns against the Tractatus to treat meaning as ordinary 'language-games'—anchoring the analytic tradition.",
        repliesToExternal: ["Bertrand Russell"],
        repliesTo: [
          {
            id: "phil-kant",
            note: "Frege rejects Kant's claim that arithmetic rests on intuition, grounding logic independently of psychology.",
            cross: false,
          },
          {
            id: "phil-hume",
            note: "Wittgenstein inherits Hume's sharp boundary on meaningful empirical and logical claims.",
            cross: true,
          },
          {
            id: "phil-aristotle",
            note: "Frege's predicate logic replaces Aristotelian syllogistic logic after more than two millennia.",
            cross: true,
          },
        ],
      },
    ],
  });
})();

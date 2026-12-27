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
      {
        id: "critique",
        label: "Critique, Structure & Difference",
        color: "#0e7490",
        soft: "#cffafe",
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
      { id: "twentieth-split", label: "The 20th Century & Kyoto Crossing", period: "1900 – 1961", universalEra: "twentieth-century" },
      { id: "phil-postwar", label: "Structure, Language and Its Critics", period: "1966 – 1989", universalEra: "twentieth-century" },
      { id: "later", label: "Since 1990: Mind, Gender and Realism", period: "1990 – Present", universalEra: "later" },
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
        id: "phil-al-kindi",
        title: "On First Philosophy (Fī al-Falsafa al-Ūlā)",
        author: "al-Kindī",
        year: "c. 833 – 842",
        era: "islamic-jewish",
        universalEra: "early-medieval",
        tradition: "reason",
        tagline: "We should not be ashamed to take the truth from wherever it comes, even from distant nations.",
        summary: "Written for the caliph al-Muʿtaṣim, the treatise defends Greek philosophy in Arabic and argues, against Aristotle, that the world had a beginning and that God is the True One.",
        repliesTo: [
          {
            id: "phil-aristotle",
            note: "Takes metaphysics as knowledge of the first cause from Aristotle but rejects the eternity of the world.",
            cross: true
          },
          {
            id: "phil-plotinus",
            note: "Its account of the One draws on Neoplatonic texts translated in his circle, among them the paraphrase of Plotinus known as the Theology of Aristotle.",
            cross: false
          }
        ],
        repliesToExternal: [
          "John Philoponus's arguments against an eternal world"
        ]
      },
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
            id: "phil-al-kindi",
            note: "Al-Farabi and Avicenna continued the project of Greek philosophy in Arabic that al-Kindī had begun."
          },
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
        id: "phil-eriugena",
        title: "Periphyseon (On the Division of Nature)",
        author: "John Scottus Eriugena",
        year: "c. 862 – 866",
        era: "scholasticism",
        universalEra: "early-medieval",
        tradition: "faith",
        tagline: "Nature includes everything that is and is not: God goes out into creatures, and all things return to God.",
        summary: "The Irish scholar at the court of Charles the Bald knew Greek and built a complete system from Christian Neoplatonism. The book was condemned in 1225 for pantheism, long after his death.",
        repliesTo: [
          {
            id: "phil-augustine",
            note: "Tries to bring Augustine into agreement with the Greek fathers, above all on creation and return.",
            cross: false
          },
          {
            id: "phil-plotinus",
            note: "Takes over the Neoplatonic pattern of going out and return, known to him through Pseudo-Dionysius and Maximus.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Pseudo-Dionysius and Maximus the Confessor, both of whom he translated into Latin"
        ]
      },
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
            id: "phil-lucretius",
            note: "Montaigne annotated a copy of Lucretius heavily and quotes him throughout the Essays."
          },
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
      {
        id: "phil-pragmatism",
        title: "Pragmatism: How to Make Our Ideas Clear, Pragmatism, Experience and Nature",
        author: "Charles S. Peirce, William James & John Dewey",
        year: "1878 / 1907 / 1925",
        era: "twentieth-split",
        tradition: "nature",
        tagline: "The meaning of an idea is its practical consequences; truth is what works out in experience.",
        summary:
          "Peirce proposed that our conception of an object is the sum of its conceivable practical effects. James popularized pragmatism as a theory of truth, ideas being true insofar as they prove themselves in experience, and Dewey turned it into a philosophy of inquiry, education and democracy that rejected the quest for certainty. America's first original philosophy, it was revived by Rorty, Putnam and Brandom.",
        repliesTo: [
          { id: "phil-kant", note: "Peirce took the word 'pragmatic' from Kant." },
          { id: "phil-hume", note: "Continues the empiricist tradition but makes experience active and experimental." },
          { id: "phil-hegel", note: "Dewey began as a Hegelian and kept his historicism without the Absolute." },
        ],
      },
      {
        id: "phil-bergson",
        title: "Creative Evolution",
        author: "Henri Bergson",
        year: "1907",
        era: "twentieth-split",
        tradition: "life",
        tagline: "Life as an inventive vital impulse, grasped by intuition, not intellect.",
        summary:
          "Bergson contrasted lived duration with the spatialized, measured time of science, and in Creative Evolution described evolution as the work of an élan vital that creates genuinely new forms. The intellect cuts reality into static pieces for use; intuition grasps it as flow. Enormously famous before 1914, winner of the 1927 Nobel Prize in Literature, he was eclipsed after his 1922 debate with Einstein but revived by Deleuze.",
        repliesTo: [
          { id: "phil-kant", note: "Rejects Kant's view that time is a form of intuition like space." },
          { id: "phil-schopenhauer", note: "Like Schopenhauer, finds a creative force beneath the world of representation." },
        ],
      },
      {
        id: "phil-russell",
        title: "On Denoting and The Problems of Philosophy",
        author: "Bertrand Russell",
        year: "1905 / 1912",
        era: "twentieth-split",
        tradition: "reason",
        tagline: "'The present King of France is bald': analysis dissolves philosophical puzzles.",
        summary:
          "Russell's theory of descriptions showed that phrases like 'the present King of France' are not names but disguised quantified claims, so a sentence can be meaningful even though nothing answers to the description. Ramsey called it a paradigm of philosophy. With his break from British idealism and his logical atomism, it founded analytic philosophy, and The Problems of Philosophy (1912) became its most read introduction.",
        repliesTo: [
          { id: "phil-frege-wittgenstein", note: "Answers Frege's account of sense and reference and taught the young Wittgenstein." },
          { id: "phil-hume", note: "Continues British empiricism with the tools of modern logic." },
          { id: "phil-hegel", note: "Breaks with the British Hegelians (Bradley) who dominated Cambridge and Oxford." },
        ],
      },
      {
        id: "phil-vienna-circle",
        title: "The Scientific World-Conception: the Vienna Circle and Logical Positivism",
        author: "Moritz Schlick, Rudolf Carnap, Otto Neurath; A. J. Ayer",
        year: "1928 / 1929 / 1936",
        era: "twentieth-split",
        tradition: "nature",
        tagline: "A statement is meaningful only if it can be verified; metaphysics is nonsense.",
        summary:
          "Meeting in Vienna from 1924, scientists and philosophers inspired by Wittgenstein's Tractatus and Einstein's physics issued a manifesto in 1929. Carnap's Logical Structure of the World (1928) tried to construct all knowledge from experience with logic. The verification principle declared metaphysics meaningless, a view Ayer's Language, Truth and Logic (1936) brought to the English-speaking world. Scattered by Nazism, its members shaped American philosophy of science.",
        repliesTo: [
          { id: "phil-frege-wittgenstein", note: "Reads the Tractatus as a charter for scientific philosophy." },
          { id: "phil-hume", note: "Hume's fork, commit metaphysics to the flames, is their program." },
          { id: "phil-heidegger", note: "Carnap's 1932 essay made Heidegger's 'the nothing itself nothings' the example of meaningless metaphysics." },
        ],
      },
      {
        id: "phil-sartre",
        title: "Being and Nothingness and Existentialism Is a Humanism",
        author: "Jean-Paul Sartre",
        year: "1943 / 1946",
        era: "twentieth-split",
        tradition: "life",
        tagline: "Existence precedes essence: we are condemned to be free.",
        summary:
          "Sartre analysed consciousness as a nothingness that separates itself from the world of things, and human beings as radically free and responsible for what they make of themselves; to deny it is bad faith. His 1945 lecture made existentialism a postwar movement. He later tried to join it to Marxism (Critique of Dialectical Reason, 1960), was the most famous intellectual of his day, and refused the Nobel Prize in 1964.",
        repliesTo: [
          { id: "phil-heidegger", note: "Recasts Heidegger's analysis of existence as a philosophy of freedom." },
          { id: "phil-husserl", note: "Uses Husserl's phenomenology of consciousness." },
          { id: "phil-kierkegaard", note: "Secularizes Kierkegaard's anguish and choice." },
        ],
      },
      {
        id: "phil-merleau-ponty",
        title: "Phenomenology of Perception",
        author: "Maurice Merleau-Ponty",
        year: "1945",
        era: "twentieth-split",
        tradition: "life",
        tagline: "We are not minds in bodies: the lived body perceives and knows the world.",
        summary:
          "Merleau-Ponty argued that perception is not the mind interpreting sensations but the lived body's skilled engagement with the world, prior to the split between subject and object. Using cases from psychology and neurology, such as phantom limbs and brain-injured patients, he showed how habits and the body schema shape experience. His work became a source for embodied and enactive cognitive science.",
        repliesTo: [
          { id: "phil-husserl", note: "Develops Husserl's late phenomenology of the lived world." },
          { id: "phil-descartes", note: "Rejects the Cartesian split of mind and body." },
          { id: "phil-sartre", note: "Answers Sartre's absolute freedom with the situated, embodied subject." },
        ],
      },
      {
        id: "phil-beauvoir",
        title: "The Second Sex",
        author: "Simone de Beauvoir",
        year: "1949",
        era: "twentieth-split",
        tradition: "life",
        tagline: "One is not born, but rather becomes, a woman.",
        summary:
          "Beauvoir asked what a woman is and answered that, in a world defined by men, woman has been made the Other, the inessential to man's essential. Using existentialist philosophy, history, biology, psychoanalysis and literature, she showed how femininity is produced by upbringing and situation, not nature. Placed on the Vatican's Index, it became the founding text of second-wave feminism.",
        repliesTo: [
          { id: "phil-sartre", note: "Applies existentialist freedom and bad faith to the situation of women." },
          { id: "phil-hegel", note: "Uses Hegel's master–slave dialectic to analyse woman as the Other." },
        ],
      },
      {
        id: "phil-quine",
        title: "Two Dogmas of Empiricism",
        author: "W. V. O. Quine",
        year: "1951",
        era: "twentieth-split",
        tradition: "nature",
        tagline: "No statement is immune to revision; there is no sharp line between analytic and synthetic.",
        summary:
          "Quine attacked two pillars of logical positivism: the distinction between truths of meaning and truths of fact, and the idea that each statement can be tested on its own. Our beliefs face experience as a 'web' and can be adjusted anywhere, even logic. Later he argued for 'naturalized epistemology', philosophy continuous with science. It is often counted as the most important paper of 20th-century analytic philosophy.",
        repliesTo: [
          { id: "phil-vienna-circle", note: "Attacks Carnap's analytic–synthetic distinction and verificationism." },
          { id: "phil-kant", note: "Rejects Kant's distinction between analytic and synthetic judgments." },
        ],
      },
      {
        id: "phil-anscombe",
        title: "Modern Moral Philosophy and Intention",
        author: "G. E. M. Anscombe",
        year: "1957 / 1958",
        era: "twentieth-split",
        tradition: "life",
        tagline: "Moral 'ought' has lost its sense; go back to virtue and the philosophy of psychology.",
        summary:
          "Wittgenstein's student and translator argued that the modern moral 'ought' is a survival of divine-law ethics without the lawgiver, and that philosophers should stop doing ethics until they had an adequate philosophy of action and psychology, which her Intention supplied. She coined the word 'consequentialism' and attacked it. The paper started the revival of Aristotelian virtue ethics carried on by Foot, MacIntyre and others.",
        repliesTo: [
          { id: "phil-aristotle", note: "Points ethics back to Aristotle's virtues." },
          { id: "phil-frege-wittgenstein", note: "Applies Wittgenstein's methods to action and intention." },
          { id: "phil-kant", note: "Rejects Kantian moral law as a remnant of divine-law ethics." },
        ],
      },
      {
        id: "phil-gadamer",
        title: "Truth and Method",
        author: "Hans-Georg Gadamer",
        year: "1960",
        era: "twentieth-split",
        tradition: "life",
        tagline: "Understanding is a fusion of horizons; prejudice is its condition, not its enemy.",
        summary:
          "Heidegger's student argued that understanding a text, artwork or tradition is not a method but an event in which the interpreter's horizon and the text's meet and merge. We understand through 'prejudices' (pre-judgments) inherited from tradition, which can be tested but never wholly escaped. His philosophical hermeneutics was challenged by Habermas, who saw in it too much deference to tradition.",
        repliesTo: [
          { id: "phil-heidegger", note: "Develops Heidegger's account of understanding as part of existence." },
          { id: "phil-hegel", note: "Takes up Hegel's historical consciousness." },
        ],
      },
      {
        id: "phil-levinas",
        title: "Totality and Infinity",
        author: "Emmanuel Levinas",
        year: "1961",
        era: "twentieth-split",
        tradition: "faith",
        tagline: "Ethics is first philosophy: the face of the Other commands 'Do not kill'.",
        summary:
          "A Lithuanian-born Jew whose family was murdered in the Holocaust, Levinas argued that Western philosophy, Heidegger's included, reduced the other person to the same, absorbing difference into a totality. The face of the other person breaks through this, making an infinite ethical demand before any knowledge or choice. His thought, drawing also on the Talmud, shaped Derrida and later ethics and theology.",
        repliesTo: [
          { id: "phil-heidegger", note: "Rejects Heidegger's priority of being over the ethical relation." },
          { id: "phil-husserl", note: "Studied with Husserl and brought phenomenology to France." },
        ],
      },
      {
        id: "phil-adorno-negative",
        title: "Negative Dialectics",
        author: "Theodor W. Adorno",
        year: "1966",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Thought must respect the non-identical that concepts leave out; after Auschwitz, no system.",
        summary:
          "Adorno turned dialectics against Hegel's drive to reconcile everything in a system. Concepts always miss the particular, and a philosophy that claims the whole is true serves domination. After Auschwitz, metaphysics must be done in solidarity with suffering. The book is the philosophical summa of the Frankfurt School.",
        repliesTo: [
          { id: "phil-hegel", note: "Turns Hegel's dialectic against its own totality: 'the whole is the false'." },
          { id: "phil-heidegger", note: "Attacks Heidegger's ontology as the 'jargon of authenticity'." },
          { id: "phil-marx", note: "Keeps Marx's critique of exchange, without faith in revolution." },
        ],
      },
      {
        id: "phil-foucault",
        title: "The Order of Things",
        author: "Michel Foucault",
        year: "1966",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Each age has its episteme; 'man' is a recent invention that may soon be erased.",
        summary:
          "Foucault's 'archaeology of the human sciences' argued that the Renaissance, the classical age and modernity each had an unconscious order of knowledge, an episteme, that determined what could be said in natural history, grammar and economics. Man as both knowing subject and object of knowledge appeared only around 1800 and might vanish 'like a face drawn in sand'. The book made him famous and was read as the manifesto of structuralism.",
        repliesTo: [
          { id: "phil-kant", note: "Locates the birth of 'man' in Kant's question 'What is man?'." },
          { id: "phil-nietzsche", note: "Takes Nietzsche's genealogy and death of God to the death of man." },
        ],
      },
      {
        id: "phil-derrida",
        title: "Of Grammatology",
        author: "Jacques Derrida",
        year: "1967",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Deconstruction: Western thought privileges speech and presence; writing undoes it.",
        summary:
          "Derrida argued that Western metaphysics, from Plato to Rousseau to Saussure, privileges speech, presence and origin while treating writing as a mere supplement. Reading texts closely, he showed that their oppositions (speech/writing, nature/culture) depend on what they exclude, and coined différance for the play of difference and deferral that produces meaning. 'Deconstruction' spread through literature departments, especially in America.",
        repliesTo: [
          { id: "phil-heidegger", note: "Radicalizes Heidegger's destruction of metaphysics." },
          { id: "phil-husserl", note: "His early work deconstructs Husserl's theory of signs." },
          { id: "phil-rousseau", note: "Most of the book reads Rousseau's essay on the origin of languages." },
          { id: "phil-plato", note: "'Plato's Pharmacy' (1968) reads the Phaedrus' myth of writing." },
        ],
      },
      {
        id: "phil-deleuze",
        title: "Difference and Repetition",
        author: "Gilles Deleuze",
        year: "1968",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Difference comes first; identity is its effect.",
        summary:
          "Deleuze argued that philosophy since Plato had subordinated difference to identity and representation. He proposed a philosophy of pure difference and repetition that produces the new, drawing on a counter-tradition of Spinoza, Hume, Nietzsche and Bergson. With Guattari he went on to Anti-Oedipus (1972) and A Thousand Plateaus (1980), which made him a central figure of French theory.",
        repliesTo: [
          { id: "phil-bergson", note: "Revives Bergson's philosophy of duration and creative difference." },
          { id: "phil-nietzsche", note: "Reads the eternal return as the repetition of difference." },
          { id: "phil-spinoza", note: "Takes Spinoza's single, expressive substance as a model." },
          { id: "phil-hegel", note: "Rejects Hegel's dialectic, which reduces difference to contradiction." },
        ],
      },
      {
        id: "phil-kripke",
        title: "Naming and Necessity",
        author: "Saul Kripke",
        year: "1970 / 1980",
        era: "phil-postwar",
        tradition: "reason",
        tagline: "Names are rigid designators, and some necessary truths are known only by experience.",
        summary:
          "In three Princeton lectures Kripke argued against Frege and Russell that proper names are not disguised descriptions but refer through a causal chain back to an initial 'baptism', and pick out the same object in every possible world. Hence 'water is H₂O' is necessary though discovered empirically. The lectures revived metaphysics, essences and modality in analytic philosophy.",
        repliesTo: [
          { id: "phil-russell", note: "Rejects Russell's view that names are abbreviated descriptions." },
          { id: "phil-frege-wittgenstein", note: "Rejects Frege's account of the sense of names." },
          { id: "phil-quine", note: "Restores the essences and necessities that Quine had banished." },
        ],
      },
      {
        id: "phil-singer",
        title: "Famine, Affluence, and Morality and Animal Liberation",
        author: "Peter Singer",
        year: "1972 / 1975",
        era: "phil-postwar",
        tradition: "life",
        tagline: "If you can prevent something bad without sacrificing anything comparable, you ought to.",
        summary:
          "Writing during the Bangladesh famine, Singer argued that distance makes no moral difference: we are as obliged to save starving strangers as a child drowning in front of us, which demands far more giving than we practise. Animal Liberation argued that the capacity to suffer, not species, determines moral consideration, and condemned factory farming as 'speciesism'. It launched the modern animal rights movement and later effective altruism.",
        repliesTo: [
          { id: "phil-hume", note: "Utilitarian ethics in the line of Bentham, who asked of animals 'can they suffer?'." },
          { id: "phil-anscombe", note: "Defends the consequentialism Anscombe attacked." },
        ],
        repliesToExternal: ["Jeremy Bentham and Henry Sidgwick"],
      },
      {
        id: "phil-nagel",
        title: "What Is It Like to Be a Bat?",
        author: "Thomas Nagel",
        year: "1974",
        era: "phil-postwar",
        tradition: "reason",
        tagline: "Physical science cannot capture the subjective character of experience.",
        summary:
          "Nagel argued that an organism has conscious states only if there is something it is like to be that organism, and that this subjective point of view, such as a bat's sonar experience, cannot be captured by any objective, physical description. The paper put consciousness back at the centre of philosophy of mind against reductive materialism, and led to the debates about the 'hard problem'.",
        repliesTo: [
          { id: "phil-descartes", note: "Revives the problem of subjectivity Descartes raised, without his dualism." },
          { id: "phil-vienna-circle", note: "Against the physicalism that grew out of logical empiricism." },
        ],
      },
      {
        id: "phil-rorty",
        title: "Philosophy and the Mirror of Nature",
        author: "Richard Rorty",
        year: "1979",
        era: "phil-postwar",
        tradition: "nature",
        tagline: "Knowledge is not a mirror of reality; philosophy should become conversation.",
        summary:
          "Rorty argued that modern philosophy since Descartes and Kant was built on the image of the mind as a mirror of nature, and that Quine, Sellars, Wittgenstein, Heidegger and Dewey had together undermined it. Without foundations, philosophy should give up epistemology for edifying conversation. The book revived pragmatism and was read as an American bridge to continental thought.",
        repliesTo: [
          { id: "phil-quine", note: "Uses Quine's attack on analyticity to undo epistemology." },
          { id: "phil-pragmatism", note: "Revives Dewey's pragmatism." },
          { id: "phil-descartes", note: "Traces the mirror image of the mind to Descartes." },
        ],
      },
      {
        id: "phil-lyotard",
        title: "The Postmodern Condition: A Report on Knowledge",
        author: "Jean-François Lyotard",
        year: "1979",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Postmodernism is incredulity toward metanarratives.",
        summary:
          "Commissioned by Quebec's universities council as a report on knowledge in computerized societies, the book argued that the grand narratives that legitimated modern knowledge, the emancipation of humanity and the progress of Spirit, had lost credibility. Knowledge is now legitimated by performance and split into incommensurable 'language games'. It gave the word 'postmodern' its philosophical meaning.",
        repliesTo: [
          { id: "phil-hegel", note: "Declares Hegel's narrative of Spirit no longer credible." },
          { id: "phil-frege-wittgenstein", note: "Borrows Wittgenstein's language games." },
          { id: "phil-foucault", note: "Shares Foucault's suspicion of the Enlightenment's story of man." },
        ],
      },
      {
        id: "phil-searle",
        title: "Minds, Brains, and Programs (the Chinese Room)",
        author: "John Searle",
        year: "1980",
        era: "phil-postwar",
        tradition: "reason",
        tagline: "Manipulating symbols by rules is not understanding them.",
        summary:
          "Searle imagined himself in a room following a rulebook for answering Chinese questions with Chinese symbols. Though his answers might be indistinguishable from a native speaker's, he would understand nothing, so running a program cannot by itself produce understanding. Syntax is not semantics. The thought experiment became the most debated argument against 'strong AI' and returned to prominence with large language models.",
        repliesTo: [
          { id: "phil-nagel", note: "Like Nagel, insists that mind cannot be reduced to function." },
          { id: "phil-descartes", note: "Takes up Descartes's argument that a machine could not really use language." },
        ],
        repliesToExternal: ["Alan Turing's imitation game (1950)"],
      },
      {
        id: "phil-parfit",
        title: "Reasons and Persons",
        author: "Derek Parfit",
        year: "1984",
        era: "phil-postwar",
        tradition: "life",
        tagline: "Personal identity is not what matters, and we owe much to future people.",
        summary:
          "With thought experiments about teleportation and divided brains, Parfit argued that personal identity is nothing over and above psychological continuity, and is not what matters in survival; seeing this made him less concerned about his own death. He also posed the non-identity problem and the 'repugnant conclusion' about future generations, founding population ethics. It shaped later work on climate ethics and longtermism.",
        repliesTo: [
          { id: "phil-locke", note: "Develops Locke's memory account of personal identity." },
          { id: "phil-hume", note: "Defends a reductionist, Humean view of the self." },
          { id: "phil-singer", note: "Shares the impartial consequentialism of the utilitarian tradition." },
        ],
      },
      {
        id: "phil-badiou",
        title: "Being and Event",
        author: "Alain Badiou",
        year: "1988",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Mathematics is ontology; truth begins in an event and continues in fidelity to it.",
        summary:
          "Badiou identified ontology with set theory: being is pure multiplicity. Truths arise from events that the existing situation cannot count (a revolution, a scientific discovery, a love, an artistic break) and are carried on by subjects who remain faithful to them. Against postmodern relativism, he defended universal truth and militant politics; his Saint Paul (1997) took the apostle as a model of fidelity.",
        repliesTo: [
          { id: "phil-plato", note: "Calls for a return to Plato against the anti-Platonism of his generation." },
          { id: "phil-lyotard", note: "Rejects the end of grand narratives and of truth." },
          { id: "phil-heidegger", note: "Replaces Heidegger's poetic ontology with mathematics." },
        ],
      },
      {
        id: "phil-zizek",
        title: "The Sublime Object of Ideology",
        author: "Slavoj Žižek",
        year: "1989",
        era: "phil-postwar",
        tradition: "critique",
        tagline: "Ideology is not false consciousness but the fantasy that structures reality.",
        summary:
          "Žižek's first book in English read Hegel through Lacan to argue that ideology works even when people see through it: they know very well what they are doing, but they do it anyway. Ideology is a fantasy that covers a traumatic gap in reality. Published the year the Berlin Wall fell, it made the Slovenian philosopher a celebrity of theory, known for explaining philosophy through films and jokes.",
        repliesTo: [
          { id: "phil-hegel", note: "Reads Hegel as a philosopher of radical negativity." },
          { id: "phil-marx", note: "Reworks Marx's commodity fetishism as ideological fantasy." },
        ],
        repliesToExternal: ["Jacques Lacan's psychoanalysis"],
      },
      {
        id: "phil-butler",
        title: "Gender Trouble",
        author: "Judith Butler",
        year: "1990",
        era: "later",
        tradition: "critique",
        tagline: "Gender is performative: produced by repeated acts, not expressing an inner essence.",
        summary:
          "Butler argued that not only gender but the apparently natural sex beneath it are produced by repeated acts and norms, the 'heterosexual matrix', rather than being an essence that behaviour expresses. Subversive repetitions such as drag can expose this. Combining Foucault, Derrida, psychoanalysis and Beauvoir, it became a founding text of queer theory and is one of the most cited works of the humanities.",
        repliesTo: [
          { id: "phil-beauvoir", note: "Radicalizes Beauvoir's 'one becomes a woman' to the body itself." },
          { id: "phil-foucault", note: "Applies Foucault's analysis of power producing subjects." },
          { id: "phil-derrida", note: "Draws on Derrida's account of iterability and citation." },
        ],
        repliesToExternal: ["J. L. Austin's speech-act theory of performatives (1955)"],
      },
      {
        id: "phil-consciousness",
        title: "Consciousness Explained and The Conscious Mind",
        author: "Daniel Dennett; David Chalmers",
        year: "1991 / 1996",
        era: "later",
        tradition: "nature",
        tagline: "Is there a hard problem of consciousness, or only an illusion of one?",
        summary:
          "Dennett argued that there is no inner theatre where experience comes together; the brain produces 'multiple drafts', and the felt qualities of experience are not what they seem. Chalmers replied (1995, 1996) that explaining how the brain processes information leaves a 'hard problem': why any of it is experienced at all, as shown by the conceivability of zombies. The debate between them organized consciousness studies and the question whether AI systems could be conscious.",
        repliesTo: [
          {
            id: "phil-kripke",
            note: "Chalmers uses Kripke's account of necessity to argue against identifying mind with brain."
          },
          { id: "phil-nagel", note: "Chalmers develops Nagel's argument; Dennett rejects it." },
          { id: "phil-searle", note: "Dennett was Searle's sharpest critic over the Chinese Room." },
          { id: "phil-descartes", note: "Dennett attacks the 'Cartesian theatre'; Chalmers revives a form of dualism." },
        ],
      },
      {
        id: "phil-speculative-realism",
        title: "After Finitude and Speculative Realism",
        author: "Quentin Meillassoux; Graham Harman, Ray Brassier, Iain Hamilton Grant",
        year: "2006 / 2007",
        era: "later",
        tradition: "nature",
        tagline: "Escape 'correlationism': think a world that does not depend on us.",
        summary:
          "Meillassoux argued that philosophy since Kant has been trapped in 'correlationism', the view that we can only know the correlation of thought and being, and so cannot make sense of scientific statements about times before any life. He defended the absolute contingency of everything. A 2007 workshop at Goldsmiths gathered him with Harman's object-oriented ontology and others as 'speculative realism', which spread through art theory and the internet.",
        repliesTo: [
          { id: "phil-kant", note: "Calls Kant's Copernican revolution a 'Ptolemaic counter-revolution'." },
          { id: "phil-badiou", note: "Meillassoux was Badiou's student and uses his mathematical ontology." },
          { id: "phil-hume", note: "Radicalizes Hume's problem of causation into absolute contingency." },
        ],
      },
      {
        id: "phil-effective-altruism",
        title: "Doing Good Better and What We Owe the Future",
        author: "William MacAskill; Toby Ord",
        year: "2015 / 2020 / 2022",
        era: "later",
        tradition: "life",
        tagline: "Use evidence and reason to do the most good, including for the far future.",
        summary:
          "Oxford philosophers MacAskill and Ord founded effective altruism, applying Singer's argument with charity evaluation and career advice. Ord's The Precipice (2020) and MacAskill's What We Owe the Future (2022) argued for 'longtermism': because vastly more people may live in the future, reducing existential risks such as pandemics and misaligned AI is a moral priority. The movement gained billions in funding and influence on AI policy, and was badly damaged by the collapse of its donor Sam Bankman-Fried's FTX in 2022.",
        repliesTo: [
          { id: "phil-singer", note: "Turns Singer's argument about the drowning child into a movement." },
          { id: "phil-parfit", note: "Builds longtermism on Parfit's population ethics." },
        ],
      },
    ],
  });
})();

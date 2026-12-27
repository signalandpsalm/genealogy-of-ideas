(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  // Helper: one reply link.
  function r(id, note) {
    return { id: id, note: note };
  }

  window.GenealogyDisciplines.push({
    id: "psychology",
    name: "Psychology",
    shortName: "Psychology",
    color: "#a21caf",
    soft: "#fae8ff",
    subtitle:
      "From the soul to the predicting brain — how each school of psychology answers the last: philosophy, medicine, the laboratory, the couch, the Skinner box, the computer, and the replication crisis",
    emptyIntro:
      "Psychology starts as the philosophy of the soul (Plato, Aristotle, the Abhidharma) and the medicine of the humours (Hippocrates, Galen). Kant declared it could never be a science; Fechner, Wundt and Ebbinghaus answered by measuring it. Then the schools fought — psychoanalysis against behaviourism, Gestalt and the humanists against both, the cognitive revolution against Skinner — until the replication crisis turned psychology's methods on itself, and predictive processing came back to Helmholtz's unconscious inference.",
    storageKeys: {
      books: "ptree_custom_books_v1:psychology",
      progress: "ptree_progress_v1:psychology",
    },
    traditions: [
      { id: "soul", label: "Soul & Mind", color: "#7c3aed", soft: "#ede9fe" },
      { id: "brain", label: "Body & Brain", color: "#b91c1c", soft: "#fee2e2" },
      { id: "empirical", label: "Association & Experiment", color: "#0369a1", soft: "#e0f2fe" },
      { id: "depth", label: "Depth Psychology", color: "#9d174d", soft: "#fce7f3" },
      { id: "behavioral", label: "Behaviourism", color: "#a16207", soft: "#fef9c3" },
      { id: "cognitive", label: "Cognition & Development", color: "#0f766e", soft: "#ccfbf1" },
      { id: "humanist", label: "Humanist & Existential", color: "#15803d", soft: "#dcfce7" },
      { id: "social", label: "Social & Evolutionary", color: "#c2410c", soft: "#ffedd5" },
      { id: "critique", label: "Critics", color: "#374151", soft: "#e5e7eb" },
      { id: "japanese", label: "Japan", color: "#4338ca", soft: "#e0e7ff" },
    ],
    eras: [
      { id: "ancient", label: "The Soul and the Humours", period: "c. 400 BC – c. 200 AD", universalEra: "antiquity-roots" },
      { id: "medieval", label: "Memory, Will & the Inner Senses", period: "397 – 1271", universalEra: "medieval" },
      { id: "early-modern", label: "Passions, Mechanism & Association", period: "1649 – 1749", universalEra: "early-modern" },
      { id: "measure", label: "Can the Mind Be a Science?", period: "1786 – 1824", universalEra: "revolution-idealism" },
      { id: "laboratory", label: "Nerves, Numbers & the First Laboratory", period: "1850 – 1890", universalEra: "radical-19c" },
      { id: "schools", label: "The Rival Schools", period: "1900 – 1938", universalEra: "twentieth-century" },
      { id: "postwar", label: "Humanists, Cognitivists & Critics", period: "1943 – 1980", universalEra: "twentieth-century" },
      { id: "later", label: "Brain, Evolution & the Replication Crisis", period: "1992 – Present", universalEra: "later" },
    ],
    corePath: [
      "psy-plato",
      "psy-aristotle",
      "psy-descartes",
      "psy-locke",
      "psy-hume",
      "psy-kant",
      "psy-fechner",
      "psy-wundt",
      "psy-james",
      "psy-charcot-janet",
      "psy-freud",
      "psy-pavlov",
      "psy-watson",
      "psy-skinner",
      "psy-cognitive-revolution",
      "psy-kahneman-tversky",
      "psy-friston-clark",
    ],
    books: [
      // ── The Soul and the Humours ──
      {
        id: "psy-hippocrates",
        title: "On the Sacred Disease / On the Nature of Man",
        author: "Hippocrates & the Hippocratic writers",
        year: "c. 400 BC",
        era: "ancient",
        tradition: "brain",
        tagline: "Madness and epilepsy are diseases of the brain, not visitations of the gods.",
        summary:
          "The Hippocratic writers take the mind away from the gods. On the Sacred Disease argues that epilepsy is no more divine than any other illness, and that it is through the brain that we think, see, feel joy and grief, and go mad. On the Nature of Man explains health as a balance of four humours (blood, phlegm, yellow bile and black bile), the theory that ruled medicine and ideas of temperament for two thousand years.",
        repliesToExternal: ["Temple healing and the belief that epilepsy is sent by the gods"],
        repliesTo: [],
      },
      {
        id: "psy-plato",
        title: "Republic IV / Phaedrus — the divided soul",
        author: "Plato",
        year: "c. 375 – 370 BC",
        era: "ancient",
        tradition: "soul",
        tagline: "The soul has three parts, reason, spirit and appetite, like a charioteer driving two horses.",
        summary:
          "Plato gives psychology its first model of inner conflict. Because we can want to drink and refuse at the same moment, the soul must have parts: reason, spirit (thumos) and appetite (Republic IV). The Phaedrus pictures reason as a charioteer steering a noble horse and an unruly one, and the Timaeus houses the three parts in the head, chest and belly. A healthy soul, like a just city, is one in which each part does its own work.",
        repliesTo: [
          r("psy-hippocrates", "The Phaedrus praises Hippocrates' method of understanding a part through the nature of the whole, and applies it to the soul."),
        ],
      },
      {
        id: "psy-aristotle",
        title: "On the Soul / On Memory and Recollection",
        author: "Aristotle",
        year: "c. 350 BC",
        era: "ancient",
        tradition: "soul",
        tagline: "The soul is the form of a living body, and memory moves by likeness, contrast and nearness.",
        summary:
          "Psychology's first textbook. The soul is not a separate thing lodged in the body but its form, the way it is alive: nourishing itself in plants, sensing and moving in animals, reasoning in humans. The mind begins like a writing tablet on which nothing is yet written. In On Memory, recollection runs from one thing to another by likeness, opposition or nearness, the first statement of the laws of association.",
        repliesTo: [
          r("psy-plato", "Rejects a soul made of parts that could exist apart from the body."),
        ],
      },
      {
        id: "psy-abhidharma",
        title: "Abhidharma — the analysis of mind without a self",
        author: "Buddhist Abhidharma schools (to Vasubandhu's Abhidharmakośa)",
        year: "c. 250 BC – 400 AD",
        era: "ancient",
        tradition: "soul",
        tagline: "There is no self behind experience, only a stream of momentary mental events that can be catalogued.",
        summary:
          "The Buddhist scholastics turn the Buddha's teaching into a systematic psychology. Experience is broken down into momentary events (dharmas): moments of consciousness accompanied by mental factors such as contact, feeling, perception, intention and attention, each wholesome or unwholesome. The Theravāda lists fifty-two mental factors, and Vasubandhu's Abhidharmakośa (4th–5th century) sums up the northern schools. A psychology without a soul, it was taken up again by Francisco Varela and mindfulness research in the late 20th century.",
        repliesToExternal: ["The Upanishadic doctrine of an eternal self (ātman)"],
        repliesTo: [],
      },
      {
        id: "psy-galen",
        title: "On the Doctrines of Hippocrates and Plato",
        author: "Galen of Pergamon",
        year: "c. 162 – 176 AD",
        era: "ancient",
        universalEra: "classical-late",
        tradition: "brain",
        tagline: "Cut the nerve and the squealing pig falls silent: the brain, not the heart, is in command.",
        summary:
          "The great physician of imperial Rome joins Hippocratic medicine to Plato's soul. Against the Stoics and Aristotle, who put the ruling part of the soul in the heart, Galen showed in public dissections that cutting the laryngeal nerves silences an animal, and that the brain controls movement and voice. He placed Plato's reason, spirit and appetite in the brain, heart and liver, and his temperaments, mixtures of the four humours, lasted into the 18th century.",
        repliesTo: [
          r("psy-hippocrates", "Builds the four humours into a theory of temperament and disease."),
          r("psy-plato", "Locates Plato's three parts of the soul in the brain, heart and liver."),
          r("psy-aristotle", "Refutes Aristotle's heart-centred view by vivisection."),
        ],
      },

      // ── Memory, Will & the Inner Senses ──
      {
        id: "psy-augustine",
        title: "Confessions, Book X — memory and the divided will",
        author: "Augustine of Hippo",
        year: "397 – 400",
        era: "medieval",
        universalEra: "classical-late",
        tradition: "soul",
        tagline: "I have become a question to myself: introspection explores the vast palaces of memory.",
        summary:
          "Augustine invents the inward turn. Confessions Book X walks through 'the fields and vast palaces of memory', where images, skills, emotions and even forgetting are stored; Book VIII describes a will at war with itself, wanting and not wanting at once. On the Trinity analyses the mind as memory, understanding and will, and he anticipates Descartes: if I am mistaken, I exist.",
        repliesTo: [
          r("psy-plato", "Turns Platonic recollection inward: truth is found by searching memory, lit by God."),
        ],
      },
      {
        id: "psy-avicenna",
        title: "The Book of the Soul (in The Healing) / Canon of Medicine",
        author: "Avicenna (Ibn Sīnā)",
        year: "c. 1020 – 1027",
        era: "medieval",
        tradition: "brain",
        tagline: "Five inner senses in the brain's ventricles, and the sheep that flees a wolf it has never met.",
        summary:
          "Avicenna joins Aristotle's soul to Galen's brain. Between the outer senses and the intellect he places five internal senses (common sense, retentive imagination, compositive imagination, estimation and memory), each in a region of the brain's ventricles. Estimation (wahm) explains how a sheep perceives a wolf as dangerous without being taught. His Canon of Medicine, a university textbook in Europe into the 17th century, also treats lovesickness and melancholy as illnesses.",
        repliesTo: [
          r("psy-aristotle", "Expands On the Soul's faculties into a detailed system of inner senses."),
          r("psy-galen", "Places the faculties in the brain's ventricles, following Galenic anatomy."),
        ],
      },
      {
        id: "psy-aquinas",
        title: "Summa Theologiae — the powers of the soul and the passions",
        author: "Thomas Aquinas",
        year: "1266 – 1271",
        era: "medieval",
        tradition: "soul",
        tagline: "One soul with many powers, and eleven passions sorted into desire and struggle.",
        summary:
          "The medieval synthesis of faculty psychology. The human soul is the single form of the body, acting through vegetative, sensing, appetitive and intellectual powers. Following Avicenna, Aquinas includes inner senses, renaming estimation in humans the 'cogitative' power. His treatise on the passions sorts eleven emotions into those of desire (love, hatred, desire, aversion, joy, sorrow) and those of struggle against difficulty (hope, despair, fear, daring, anger).",
        repliesTo: [
          r("psy-aristotle", "Builds on On the Soul, on which he wrote a commentary."),
          r("psy-avicenna", "Takes over the inner senses, turning estimation into the human 'cogitative' power."),
          r("psy-augustine", "Reconciles Augustine's inward will with Aristotle's powers of the soul."),
        ],
      },

      // ── Passions, Mechanism & Association ──
      {
        id: "psy-descartes",
        title: "The Passions of the Soul / Treatise on Man",
        author: "René Descartes",
        year: "1649",
        era: "early-modern",
        tradition: "soul",
        tagline: "The body is a machine; the passions are its motions, felt by the mind through the pineal gland.",
        summary:
          "Descartes splits psychology in two. The body is a hydraulic machine whose 'animal spirits' flow through the nerves and produce automatic responses, an early sketch of the reflex, while the thinking mind meets it at the pineal gland. The Passions of the Soul, which grew out of his letters with Princess Elisabeth of Bohemia, reduces the emotions to six primitive passions (wonder, love, hatred, desire, joy and sadness) and shows how habit can retrain them.",
        repliesTo: [
          r("psy-aquinas", "Rejects the scholastic split of the appetite into desire and struggle, and the many powers of the soul."),
          r("psy-galen", "Keeps Galen's animal spirits in the nerves but turns them into pure mechanism."),
        ],
      },
      {
        id: "psy-hobbes",
        title: "Leviathan, Part I — sense, imagination and trains of thought",
        author: "Thomas Hobbes",
        year: "1651",
        era: "early-modern",
        tradition: "empirical",
        tagline: "Thought is matter in motion: imagination is decaying sense, and ideas follow one another in trains.",
        summary:
          "Hobbes makes the mind fully mechanical. Sensation is motion pressed on the sense organs; imagination is 'decaying sense'; thinking is a 'train of thoughts', either wandering or steered by a desire; and every passion is an endeavour toward or away from something. Laughter is 'sudden glory'. These opening chapters start the British line of associationist psychology.",
        repliesTo: [
          r("psy-descartes", "His objections to the Meditations (1641) argue that thinking is a motion of the body, not a separate substance."),
          r("psy-aristotle", "Mocks the scholastic doctrine that objects send 'species' into the senses."),
        ],
      },
      {
        id: "psy-spinoza",
        title: "Ethics, Part III — the origin and nature of the affects",
        author: "Baruch Spinoza",
        year: "1677",
        era: "early-modern",
        tradition: "soul",
        tagline: "Everything strives to persist in its being; joy and sadness are that striving rising and falling.",
        summary:
          "Spinoza promises to treat human emotions as if they were lines, planes and bodies. Each thing strives (conatus) to persevere in its being; desire is that striving made conscious, joy its increase and sadness its decrease, and every other emotion, from love and hatred to hope and fear, is built from these three. Freedom comes not from willpower over the passions but from understanding their causes. Damasio later called him a forerunner of the neuroscience of emotion.",
        repliesTo: [
          r("psy-descartes", "The preface to Part III rejects Descartes's claim that the will can master the passions."),
          r("psy-hobbes", "Builds on Hobbes's 'endeavour' as the striving beneath every emotion."),
        ],
      },
      {
        id: "psy-locke",
        title: "An Essay Concerning Human Understanding — the association of ideas",
        author: "John Locke",
        year: "1689 / 1700",
        era: "early-modern",
        tradition: "empirical",
        tagline: "The mind starts as white paper; ideas joined by chance or custom explain our strange fears.",
        summary:
          "There are no innate ideas: the mind begins as 'white paper' and gets all its materials from sensation and reflection. In the fourth edition (1700) Locke added a chapter, 'Of the Association of Ideas', on how ideas joined by chance or custom stick together and distort reasoning, like the child who fears the dark because a maid told stories of goblins. The name and the problem passed to Hume, Hartley and, in the end, behaviourism.",
        repliesTo: [
          r("psy-descartes", "Denies Descartes's innate ideas: all knowledge comes from experience."),
          r("psy-aristotle", "Revives Aristotle's blank writing tablet against the innatists."),
        ],
      },
      {
        id: "psy-hume",
        title: "A Treatise of Human Nature",
        author: "David Hume",
        year: "1739 – 1740",
        era: "early-modern",
        tradition: "empirical",
        tagline: "Association is the mind's gravity; the self is a bundle of perceptions; reason is the slave of the passions.",
        summary:
          "Hume sets out to be the Newton of the mind. Ideas are faint copies of impressions, joined by three principles of association (resemblance, contiguity, and cause and effect) that work like a kind of attraction. Looking inward he finds no self, only a bundle of perceptions; belief in causes is habit; and reason is, and ought only to be, the slave of the passions.",
        repliesTo: [
          r("psy-locke", "Turns Locke's occasional association into the master principle of the mind."),
          r("psy-descartes", "Finds no thinking substance when he looks within, only a bundle of perceptions."),
        ],
      },
      {
        id: "psy-hartley",
        title: "Observations on Man",
        author: "David Hartley",
        year: "1749",
        era: "early-modern",
        tradition: "empirical",
        tagline: "Association rides on vibrations in the nerves; every complex feeling is built from simple sensations.",
        summary:
          "A physician turns association into a physiological system. Sensations are vibrations travelling along the nerves to the brain, leaving smaller 'vibratiuncles' that become ideas; by repeated pairing, simple sensations combine into complex ideas, emotions, and even moral and religious feelings. Hartley credited the idea to the clergyman John Gay. Joseph Priestley popularised him, and associationism ran from him through James Mill to the behaviourists.",
        repliesToExternal: ["Newton's vibrating aether (Opticks, Queries)"],
        repliesTo: [
          r("psy-locke", "Takes Locke's association of ideas and makes it the whole of mental life."),
        ],
      },

      // ── Can the Mind Be a Science? ──
      {
        id: "psy-kant",
        title: "Metaphysical Foundations of Natural Science / Anthropology from a Pragmatic Point of View",
        author: "Immanuel Kant",
        year: "1786 / 1798",
        era: "measure",
        tradition: "soul",
        tagline: "Psychology can never be a natural science: inner sense cannot be measured or experimented on.",
        summary:
          "Kant issues the verdict that 19th-century psychology spent a century overturning. Inner experience has only one dimension, time, so mathematics gets no grip on it; its contents cannot be separated and recombined in experiments; and observing oneself changes what is observed. Empirical psychology can be a descriptive natural history, never a science. The Critique of Pure Reason (1781) had already dismissed the proofs of a soul-substance as fallacies (the Paralogisms).",
        repliesTo: [
          r("psy-hume", "Accepts that introspection finds no substantial self, but grounds experience in the mind's own forms."),
          r("psy-descartes", "The Paralogisms refute the claim that the thinking 'I' is a simple, immortal substance."),
        ],
      },
      {
        id: "psy-gall",
        title: "Anatomy and Physiology of the Nervous System (organology)",
        author: "Franz Joseph Gall",
        year: "1810 – 1819",
        era: "measure",
        tradition: "brain",
        tagline: "The mind is a set of faculties, each with its own organ in the cortex, readable on the skull.",
        summary:
          "A Viennese physician argues that the brain is the organ of the mind and is made of some twenty-seven organs, one per faculty, from language and colour to cunning and love of offspring, whose size shapes the skull. His collaborator Spurzheim popularised the system as 'phrenology', which became a fashionable pseudoscience of reading bumps on the head. Wrong in its details, Gall was right that functions are localised in the cortex.",
        repliesTo: [
          r("psy-avicenna", "Moves the faculties out of the brain's ventricles and into the cortex."),
          r("psy-aquinas", "Turns the philosophers' powers of the soul into organs of the brain."),
        ],
      },
      {
        id: "psy-herbart",
        title: "Textbook of Psychology / Psychology as a Science",
        author: "Johann Friedrich Herbart",
        year: "1816 / 1824",
        era: "measure",
        tradition: "empirical",
        tagline: "Ideas are forces that push one another above and below a threshold of consciousness.",
        summary:
          "Kant's successor at Königsberg accepts that psychology cannot experiment, but insists it can be mathematical. Ideas behave like forces, strengthening or inhibiting one another; those pushed down sink below a 'threshold of consciousness' and wait to return. His dynamics of ideas fed Fechner's threshold, the teaching methods of 19th-century schools, and the idea of a repressed unconscious.",
        repliesTo: [
          r("psy-kant", "Answers Kant: psychology can be mathematical even if it cannot be experimental."),
          r("psy-locke", "Recasts association as a mechanics of competing ideas."),
        ],
      },
      {
        id: "psy-flourens",
        title: "Experimental Researches on the Nervous System",
        author: "Pierre Flourens",
        year: "1824",
        era: "measure",
        tradition: "brain",
        tagline: "Remove parts of a pigeon's brain and see what is lost: the cerebrum works as a whole.",
        summary:
          "A French physiologist answers phrenology with the scalpel. By removing parts of the brain in pigeons and other animals, Flourens showed that the cerebellum coordinates movement and the medulla keeps the animal alive, but that losing part of the cerebral hemispheres weakens all mental functions together rather than one at a time. He concluded that the cortex acts as a whole, a doctrine that held until Broca.",
        repliesTo: [
          r("psy-gall", "Refutes phrenology's separate organs by ablation experiments."),
        ],
      },

      // ── Nerves, Numbers & the First Laboratory ──
      {
        id: "psy-helmholtz",
        title: "Speed of the Nerve Impulse / Handbook of Physiological Optics",
        author: "Hermann von Helmholtz",
        year: "1850 / 1856 – 1867",
        era: "laboratory",
        tradition: "brain",
        tagline: "Nerve signals take time, and perception is an unconscious inference from sensation.",
        summary:
          "In 1850 Helmholtz measured the speed of the nerve impulse in a frog's leg at about 30 metres per second, a few years after his teacher Johannes Müller had suggested it might never be measured: the mind takes time. His Physiological Optics argued that what we see is not simply given by the senses but reached by 'unconscious inference', the brain's best guess from ambiguous signals. Predictive-processing theorists today claim him as their ancestor.",
        repliesTo: [
          r("psy-kant", "Turns Kant's mind-structured experience into an empirical theory of perception as inference."),
        ],
      },
      {
        id: "psy-fechner",
        title: "Elements of Psychophysics",
        author: "Gustav Theodor Fechner",
        year: "1860",
        era: "laboratory",
        tradition: "empirical",
        tagline: "Sensation grows with the logarithm of the stimulus: the mind can be measured after all.",
        summary:
          "A physicist who wanted to prove that mind and matter are two sides of one reality found a way to measure sensation. Building on Ernst Weber's finding that the just-noticeable difference is a constant fraction of a stimulus, Fechner derived that sensation grows with the logarithm of its intensity, and devised methods for measuring thresholds that are still in use. The day he said the idea came to him, 22 October 1850, is celebrated as Fechner Day.",
        repliesTo: [
          r("psy-kant", "Refutes Kant's verdict by giving inner experience a mathematics."),
          r("psy-herbart", "Gives Herbart's threshold of consciousness an experimental measure."),
        ],
      },
      {
        id: "psy-broca-wernicke",
        title: "The Localization of Speech (Broca's and Wernicke's areas)",
        author: "Paul Broca & Carl Wernicke",
        year: "1861 / 1874",
        era: "laboratory",
        tradition: "brain",
        tagline: "Damage one spot in the left brain and speech is lost; damage another and it loses its meaning.",
        summary:
          "In 1861 Broca examined the brain of a patient known as 'Tan', who understood speech but could say only one syllable, and found a lesion in the left frontal lobe; by 1865 he concluded that we speak with the left hemisphere. In 1874 Wernicke described patients with damage further back who spoke fluently but meaninglessly and could not understand others. Together they proved that mental functions can be localised, the founding fact of neuropsychology.",
        repliesTo: [
          r("psy-flourens", "Overturns the doctrine that the cortex works only as a whole."),
          r("psy-gall", "Vindicates localisation, without the skull bumps."),
        ],
      },
      {
        id: "psy-darwin",
        title: "The Expression of the Emotions in Man and Animals",
        author: "Charles Darwin",
        year: "1872",
        era: "laboratory",
        tradition: "social",
        tagline: "Our smiles, sneers and frowns are evolved, shared with animals, and understood across cultures.",
        summary:
          "Darwin brings evolution to the mind. Facial expressions are not God-given signs of a uniquely human soul but inherited habits, like the sneer that once bared the teeth for biting, shared with other animals. He sent questionnaires to missionaries and colonists around the world to show that expressions are recognised across cultures, and used Duchenne's photographs of faces moved by electric current. The book founded the study of emotion, revived by Paul Ekman a century later.",
        repliesToExternal: ["Charles Bell's Anatomy and Philosophy of Expression, which held that human facial muscles were created for expression"],
        repliesTo: [],
      },
      {
        id: "psy-wundt",
        title: "Principles of Physiological Psychology / the Leipzig laboratory",
        author: "Wilhelm Wundt",
        year: "1874 / 1879",
        era: "laboratory",
        tradition: "empirical",
        tagline: "Psychology becomes an experimental science, with its own laboratory, journal and students.",
        summary:
          "The conventional birth of psychology as a science of its own. Wundt, who had been Helmholtz's assistant, wrote its first textbook and in 1879 opened a laboratory in Leipzig where trained observers reported their experience under controlled conditions: reaction times, sensations, attention. Students from Cattell and Hall to Kraepelin and Titchener spread the model worldwide. He held that language, culture and the higher mental processes needed a separate, non-experimental 'folk psychology'.",
        repliesTo: [
          r("psy-fechner", "Builds the new science on psychophysical measurement."),
          r("psy-helmholtz", "Worked as Helmholtz's assistant and took over his experimental physiology of the senses."),
        ],
      },
      {
        id: "psy-charcot-janet",
        title: "Hysteria and Hypnosis at the Salpêtrière / Psychological Automatism",
        author: "Jean-Martin Charcot & Pierre Janet",
        year: "1878 – 1889",
        era: "laboratory",
        tradition: "depth",
        tagline: "Hysteria is a real illness, and part of the mind can split off and act on its own.",
        summary:
          "At the Salpêtrière in Paris, the neurologist Charcot made hysteria respectable by treating it as a disorder of the nervous system and demonstrating it, theatrically, under hypnosis before audiences that included the young Freud. His student Janet, in Psychological Automatism (1889), explained it by dissociation: traumatic memories become 'subconscious fixed ideas' split off from awareness. Bernheim's school at Nancy argued that Charcot's hypnotic phenomena were produced by suggestion, and Charcot's own student Babinski later agreed.",
        repliesToExternal: ["Mesmerism and James Braid's hypnotism"],
        repliesTo: [],
      },
      {
        id: "psy-ebbinghaus",
        title: "On Memory",
        author: "Hermann Ebbinghaus",
        year: "1885",
        era: "laboratory",
        tradition: "empirical",
        tagline: "Memorise nonsense syllables and chart the forgetting curve: higher mental processes can be tested too.",
        summary:
          "Working alone and testing himself, Ebbinghaus memorised thousands of lists of nonsense syllables, so that meaning would not interfere, and timed how long relearning took. He found the forgetting curve, steep at first and then levelling off, and the benefit of spacing practice out. He thereby did what Wundt thought could not be done: put a higher mental process under experimental control.",
        repliesTo: [
          r("psy-fechner", "Inspired by a second-hand copy of the Elements of Psychophysics, applies its methods to memory."),
          r("psy-wundt", "Shows that memory, which Wundt thought beyond the reach of experiment, can be measured."),
        ],
      },
      {
        id: "psy-james",
        title: "The Principles of Psychology",
        author: "William James",
        year: "1890",
        era: "laboratory",
        tradition: "empirical",
        tagline: "Consciousness is a stream, not a chain of elements; we feel afraid because we run.",
        summary:
          "Twelve years in the writing, the book that made psychology American. Consciousness is a continuous, personal, selective stream, not a mosaic of Wundtian elements; habit is the 'enormous fly-wheel of society'; and in the James–Lange theory, emotion is the feeling of bodily changes: we do not run because we are afraid, we are afraid because we run. His functionalism asks what the mind is for, in Darwin's sense.",
        repliesTo: [
          r("psy-wundt", "Rejects breaking consciousness into elements: it is a stream."),
          r("psy-darwin", "Asks what consciousness and habit are for, treating the mind as an adaptation."),
          r("psy-hume", "Answers Hume's bundle of perceptions with the felt continuity of the stream."),
        ],
      },

      // ── The Rival Schools ──
      {
        id: "psy-freud",
        title: "The Interpretation of Dreams / The Ego and the Id",
        author: "Sigmund Freud",
        year: "1900 / 1923",
        era: "schools",
        tradition: "depth",
        tagline: "The unconscious shapes our dreams, slips and symptoms; the mind is a battle of id, ego and superego.",
        summary:
          "After studying with Charcot and writing Studies on Hysteria (1895) with Breuer, Freud founded psychoanalysis. The Interpretation of Dreams (1900) treats dreams as disguised fulfilments of repressed wishes, 'the royal road to the unconscious', and introduces the Oedipus complex. After the First World War he rebuilt the theory: Beyond the Pleasure Principle (1920) adds a death drive, and The Ego and the Id (1923) divides the mind into id, ego and superego. Its scientific status has been disputed ever since.",
        repliesTo: [
          r("psy-charcot-janet", "Studied with Charcot in 1885–86 and turned hysteria and hypnosis into the talking cure."),
          r("psy-herbart", "Takes over the idea of ideas repressed below the threshold of consciousness, which he met in a Herbartian school textbook."),
        ],
      },
      {
        id: "psy-pavlov",
        title: "Conditioned Reflexes",
        author: "Ivan Pavlov",
        year: "1903 / 1927",
        era: "schools",
        tradition: "behavioral",
        tagline: "Pair a signal with food often enough and the signal alone makes a dog salivate.",
        summary:
          "A physiologist who won the 1904 Nobel Prize for work on digestion noticed that his dogs salivated before the food arrived, at the sight of the attendant. He turned these 'psychic secretions' into a science of conditioned reflexes: a neutral signal paired with food comes to trigger salivation, fades if no longer paired, and spreads to similar signals. He insisted on purely physiological description, refusing to speculate about the dogs' minds, the model behaviourism adopted. The famous bell was one signal among many; he mostly used metronomes and buzzers.",
        repliesToExternal: ["Ivan Sechenov's Reflexes of the Brain (1863)"],
        repliesTo: [
          r("psy-descartes", "Opens his lectures by crediting Descartes with the idea of the reflex, now extended to the brain's higher activity."),
        ],
      },
      {
        id: "psy-binet",
        title: "The Binet–Simon Intelligence Scale",
        author: "Alfred Binet & Théodore Simon",
        year: "1905",
        era: "schools",
        tradition: "empirical",
        tagline: "Measure judgement, not reaction times: a test to find the children who need help at school.",
        summary:
          "Asked by the French government to identify schoolchildren who needed special teaching, Binet and Simon built a scale of tasks of rising difficulty (naming objects, defining words, spotting absurdities), graded by the age at which most children pass them, which gave a 'mental age'. Binet warned that intelligence is not a fixed quantity and can be improved. In America, Goddard and Terman (the Stanford–Binet, 1916) turned it into a fixed IQ and a tool of eugenics.",
        repliesToExternal: ["Francis Galton's anthropometric tests"],
        repliesTo: [
          r("psy-wundt", "Measures complex judgement directly, instead of the simple sensations and reaction times of the Wundtian laboratory."),
        ],
      },
      {
        id: "psy-adler",
        title: "Study of Organ Inferiority / The Neurotic Constitution",
        author: "Alfred Adler",
        year: "1907 / 1912",
        era: "schools",
        tradition: "depth",
        tagline: "Not sex but the striving to overcome inferiority drives us; health is social interest.",
        summary:
          "One of Freud's first circle, Adler broke with him in 1911. People are driven less by sexual instinct than by the effort to make up for felt inferiority, bodily or social, and each person forms a 'style of life' aimed at a fictional goal of superiority. Health is social interest (Gemeinschaftsgefühl). His 'individual psychology' gave us the inferiority complex and the study of birth order, and ran on through Frankl, Maslow and Ellis.",
        repliesTo: [
          r("psy-freud", "Rejects the primacy of sexuality and breaks with Freud in 1911."),
        ],
      },
      {
        id: "psy-jung",
        title: "Psychology of the Unconscious / Psychological Types",
        author: "Carl Gustav Jung",
        year: "1912 / 1921",
        era: "schools",
        tradition: "depth",
        tagline: "Beneath the personal unconscious lies a collective one, full of archetypes; people are introverts or extraverts.",
        summary:
          "Freud's chosen heir broke with him over Transformations and Symbols of the Libido (1911–12), which read libido as general psychic energy and found mythic patterns in a patient's fantasies. Jung went on to describe a collective unconscious of inherited archetypes, such as the shadow, the anima and the wise old man, and individuation as the lifelong integration of the self. Psychological Types (1921) introduced introversion and extraversion, later the basis of the Myers–Briggs test.",
        repliesTo: [
          r("psy-freud", "Rejects Freud's sexual libido and purely personal unconscious, ending their friendship in 1913."),
        ],
      },
      {
        id: "psy-gestalt",
        title: "Gestalt Psychology (the phi phenomenon / The Mentality of Apes)",
        author: "Max Wertheimer, Wolfgang Köhler & Kurt Koffka",
        year: "1912 / 1917",
        era: "schools",
        tradition: "cognitive",
        tagline: "The whole is different from the sum of its parts: we perceive forms, not bundles of sensations.",
        summary:
          "Wertheimer's 1912 paper on apparent motion, in which two lights flashed in turn look like one light moving, showed that perception delivers wholes that no element contains. The Gestalt school worked out laws of grouping (proximity, similarity, closure), and Köhler, stranded on Tenerife during the First World War, watched chimpanzees solve problems by sudden insight, stacking boxes to reach bananas. Its émigrés carried it to America after 1933, where it fed social and cognitive psychology.",
        repliesToExternal: ["Thorndike's trial-and-error learning"],
        repliesTo: [
          r("psy-wundt", "Attacks the Wundtian analysis of experience into elements."),
        ],
      },
      {
        id: "psy-watson",
        title: "Psychology as the Behaviorist Views It",
        author: "John B. Watson",
        year: "1913",
        era: "schools",
        tradition: "behavioral",
        tagline: "Psychology is the science of behaviour, its goal prediction and control; consciousness is out.",
        summary:
          "Watson's behaviourist manifesto declared that psychology should drop introspection and consciousness and study only observable behaviour, as a natural science whose goal is predicting and controlling it. He soon adopted Pavlov's conditioning, and in the 'Little Albert' study (1920) conditioned an infant to fear a white rat, an experiment now seen as unethical and poorly done. He left academia for advertising after a scandal.",
        repliesTo: [
          r("psy-wundt", "Throws out introspection, the method of the Wundtian laboratory."),
          r("psy-pavlov", "Adopts the conditioned reflex as the unit of learning."),
          r("psy-james", "Rejects James's study of consciousness as unscientific."),
        ],
      },
      {
        id: "psy-morita",
        title: "Morita Therapy (森田療法) — 『神経質ノ本態及療法』",
        author: "Morita Shōma (森田正馬)",
        year: "1919 / 1928",
        era: "schools",
        tradition: "japanese",
        tagline: "Accept anxiety as it is (arugamama) and do what needs doing; fighting the feeling feeds it.",
        summary:
          "A psychiatrist at Tokyo's Jikei medical school developed a treatment for shinkeishitsu, an anxious, perfectionist nervousness. Patients begin with a week of isolated bed rest, then move to light and then heavier work, keeping a diary. The aim is not to remove anxiety but to stop fighting it: accept feelings as they are (arugamama) and act on one's purpose. Morita set his method against psychoanalysis in debates with the Freudian Marui Kiyoyasu; it is still practised and resembles later acceptance-based therapies.",
        repliesTo: [
          r("psy-freud", "Rejects digging for hidden causes, and debated the Freudian Marui Kiyoyasu in the 1920s and 30s."),
        ],
      },
      {
        id: "psy-piaget",
        title: "The Language and Thought of the Child / The Origins of Intelligence in Children",
        author: "Jean Piaget",
        year: "1923 / 1936",
        era: "schools",
        tradition: "cognitive",
        tagline: "Children are not small adults: they build knowledge in stages, from action to abstract thought.",
        summary:
          "While standardising intelligence tests in Paris, the young Swiss biologist became fascinated by children's wrong answers, which showed consistent ways of thinking. He went on to describe stages (sensorimotor, preoperational, concrete operational and formal operational) through which children construct concepts such as object permanence and conservation by acting on the world. His 'genetic epistemology' answers Kant's question about the categories by showing how they develop.",
        repliesTo: [
          r("psy-binet", "Worked in the laboratory Binet had founded, under Simon, and turned children's wrong answers into a theory."),
          r("psy-kant", "Gives Kant's categories a developmental history: they are constructed, not given."),
        ],
      },
      {
        id: "psy-anna-freud-klein",
        title: "The Ego and the Mechanisms of Defence vs. Kleinian object relations",
        author: "Anna Freud vs. Melanie Klein",
        year: "1932 – 1946",
        era: "schools",
        tradition: "depth",
        tagline: "Freud's heirs split: strengthen the ego's defences, or dig into the infant's earliest fantasies.",
        summary:
          "After Freud's death in London in 1939, his daughter Anna and Melanie Klein fought over the British Psychoanalytical Society. Anna Freud's The Ego and the Mechanisms of Defence (1936) catalogued defences such as repression, projection and identification with the aggressor, and grounded child analysis in education; Klein, analysing children through play, traced envy, guilt and the splitting of 'good' and 'bad' objects back to the first months of life. The Controversial Discussions (1941–45) ended in a truce of separate training groups.",
        repliesTo: [
          r("psy-freud", "Both build on Freud's late theory of id, ego and superego, in opposite directions."),
        ],
      },
      {
        id: "psy-vygotsky",
        title: "Thought and Language (Мышление и речь)",
        author: "Lev Vygotsky",
        year: "1934",
        era: "schools",
        tradition: "cognitive",
        tagline: "Higher thinking starts between people and moves inside: learning leads development.",
        summary:
          "Published in the year Vygotsky died of tuberculosis at 37. Higher mental functions such as speech, memory and reasoning first appear in social interaction, mediated by tools and signs, and are then internalised; a child's private speech is thought on its way inward. The zone of proximal development is the gap between what a child can do alone and what it can do with help. Sidelined in the Soviet Union for two decades, his work became influential in the West from the 1960s.",
        repliesTo: [
          r("psy-piaget", "Criticises Piaget's account of egocentric speech: it is social speech turning inward, not a stage that fades."),
          r("psy-pavlov", "Argues against reducing consciousness to reflexes, as Soviet reflexology did."),
        ],
      },
      {
        id: "psy-skinner",
        title: "The Behavior of Organisms / Science and Human Behavior",
        author: "B. F. Skinner",
        year: "1938 / 1953",
        era: "schools",
        tradition: "behavioral",
        tagline: "Behaviour is shaped by its consequences: reinforce it and it recurs.",
        summary:
          "Skinner separated Pavlov's reflexes, triggered by stimuli, from operant behaviour, which is shaped by what follows it. In the 'Skinner box' he showed how schedules of reinforcement control the rate at which a rat presses a lever or a pigeon pecks, and how complex behaviour can be shaped step by step. He extended the analysis to language in Verbal Behavior (1957) and to society in the utopian novel Walden Two (1948) and Beyond Freedom and Dignity (1971).",
        repliesTo: [
          r("psy-watson", "Radicalises Watson's behaviourism, while counting private events as behaviour too."),
          r("psy-pavlov", "Separates operant learning from Pavlov's respondent conditioning."),
        ],
      },

      // ── Humanists, Cognitivists & Critics ──
      {
        id: "psy-maslow",
        title: "A Theory of Human Motivation / Motivation and Personality",
        author: "Abraham Maslow",
        year: "1943 / 1954",
        era: "postwar",
        tradition: "humanist",
        tagline: "Needs come in a hierarchy, from food and safety to love, esteem and self-actualisation.",
        summary:
          "Maslow proposed that human motives form a hierarchy: physiological needs, safety, love and belonging, esteem, and at the top self-actualisation, becoming all one can be. Rather than studying the sick, he studied healthy, creative people such as Lincoln and Eleanor Roosevelt, and called humanistic psychology a 'third force' against psychoanalysis and behaviourism. The famous pyramid was drawn by later writers, and the strict ordering of needs has weak empirical support.",
        repliesTo: [
          r("psy-freud", "Studies healthy, growing people instead of building psychology from neurosis."),
          r("psy-skinner", "Rejects behaviourism's picture of people as shaped entirely from outside."),
          r("psy-adler", "Attended Adler's seminars in New York and kept his emphasis on striving and social interest."),
        ],
      },
      {
        id: "psy-frankl",
        title: "Man's Search for Meaning",
        author: "Viktor Frankl",
        year: "1946",
        era: "postwar",
        tradition: "humanist",
        tagline: "Even in Auschwitz the last freedom is to choose one's attitude; the deepest drive is the will to meaning.",
        summary:
          "A Viennese psychiatrist describes surviving Theresienstadt, Auschwitz and two Dachau subcamps; the Holocaust killed his wife, parents and brother. Prisoners who held on to a meaning, such as a person, a task or an unfinished work, were more likely to endure. His logotherapy, the 'third Viennese school', holds that the primary human drive is neither Freud's will to pleasure nor Adler's will to power but a will to meaning, which can be found even in unavoidable suffering.",
        repliesTo: [
          r("psy-freud", "Replaces Freud's will to pleasure with a will to meaning."),
          r("psy-adler", "Was expelled from Adler's circle in 1927, and sets meaning against the will to power."),
        ],
      },
      {
        id: "psy-lacan",
        title: "The Mirror Stage / The Rome Discourse",
        author: "Jacques Lacan",
        year: "1949 / 1953",
        era: "postwar",
        tradition: "depth",
        tagline: "The ego is an image we mistake for ourselves; the unconscious is structured like a language.",
        summary:
          "Lacan's 'return to Freud' attacks the ego psychology that dominated after the war. In the mirror stage an infant recognises itself in the mirror and takes on a unified image that it is not, so the ego is built on misrecognition. The Rome Discourse (1953) reads the unconscious through Saussure's linguistics: it is structured like a language, and desire is the desire of the Other. Struck off the international association's list of training analysts in 1963, partly over his variable-length sessions, he founded his own school.",
        repliesTo: [
          r("psy-freud", "Calls for a return to Freud's texts, read through linguistics."),
          r("psy-anna-freud-klein", "Attacks the ego psychology descended from Anna Freud, which aimed to strengthen the ego."),
        ],
      },
      {
        id: "psy-rogers",
        title: "Client-Centered Therapy / On Becoming a Person",
        author: "Carl Rogers",
        year: "1951 / 1961",
        era: "postwar",
        tradition: "humanist",
        tagline: "The client, not the expert, knows the way: offer empathy, genuineness and unconditional positive regard.",
        summary:
          "Rogers made therapy a relationship between equals. Given empathy, genuineness and unconditional positive regard, clients move toward self-acceptance and growth; the therapist reflects rather than interprets. He was among the first to record therapy sessions and study their outcomes scientifically. In a famous 1956 debate with Skinner he defended human choice against behavioural control, and his ideas shaped counselling, teaching and the encounter-group movement.",
        repliesTo: [
          r("psy-freud", "Rejects the analyst as expert interpreter of a hidden unconscious."),
          r("psy-skinner", "Debated Skinner in 1956 on whether human behaviour should be controlled."),
        ],
      },
      {
        id: "psy-social-obedience",
        title: "Conformity, Obedience and the Prison Experiment",
        author: "Solomon Asch, Stanley Milgram & Philip Zimbardo",
        year: "1951 / 1963 / 1971",
        era: "postwar",
        tradition: "social",
        tagline: "Ordinary people will deny their own eyes to fit in, and obey orders to hurt a stranger.",
        summary:
          "Three experiments made the situation, not character, the centre of social psychology. Asch's subjects often went along with a group's plainly wrong judgements of line length (1951). Milgram, who began in 1961 while the Eichmann trial was under way, found that about two-thirds of his subjects gave what they believed were dangerous shocks when told to (1963). Zimbardo's Stanford Prison Experiment (1971) was stopped after six days; later research showed the guards had been coached, and it is now widely regarded as showing little.",
        repliesToExternal: ["The question of how ordinary people took part in the Holocaust"],
        repliesTo: [
          r("psy-gestalt", "Asch, trained in Gestalt psychology, studies how a group shapes what a person perceives."),
        ],
      },
      {
        id: "psy-cognitive-revolution",
        title: "The Cognitive Revolution (Chomsky's review of Skinner)",
        author: "Noam Chomsky, George Miller & Ulric Neisser",
        year: "1956 – 1967",
        era: "postwar",
        tradition: "cognitive",
        tagline: "The mind is an information processor, and behaviourism cannot explain language.",
        summary:
          "Psychology turned back to the mind. Miller's 'The Magical Number Seven, Plus or Minus Two' (1956) measured the limits of short-term memory; Chomsky's 1959 review of Skinner's Verbal Behavior argued that children produce sentences they have never heard, which reinforcement cannot explain, so language needs an inborn structure. Neisser's Cognitive Psychology (1967) named the new field, which modelled the mind on the computer: input, storage, processing, output.",
        repliesTo: [
          r("psy-skinner", "Chomsky's review takes apart Verbal Behavior's account of language."),
          r("psy-descartes", "Chomsky's Cartesian Linguistics (1966) claims Descartes's innate, creative mind against the empiricists."),
        ],
      },
      {
        id: "psy-ellis-beck",
        title: "Rational Emotive Therapy / Cognitive Therapy of Depression",
        author: "Albert Ellis & Aaron T. Beck",
        year: "1957 / 1979",
        era: "postwar",
        tradition: "cognitive",
        tagline: "It is not events but what we tell ourselves about them that disturbs us, so change the thoughts.",
        summary:
          "Two psychoanalysts lost faith in the couch. Ellis's rational emotive therapy (from 1955) taught that emotional distress comes from irrational beliefs, such as 'I must be loved by everyone', which can be disputed. Beck, testing Freud's theory of depression, found instead automatic negative thoughts about oneself, the world and the future, and built cognitive therapy on correcting them. Merged with behaviour therapy, CBT became the most tested form of psychotherapy.",
        repliesTo: [
          r("psy-freud", "Both trained as psychoanalysts and turned from hidden causes to conscious thoughts."),
          r("psy-skinner", "Merged with behaviour therapy into cognitive-behavioural therapy."),
        ],
      },
      {
        id: "psy-anti-psychiatry",
        title: "Anti-Psychiatry (The Divided Self / The Myth of Mental Illness / History of Madness)",
        author: "R. D. Laing, Thomas Szasz & Michel Foucault",
        year: "1960 – 1961",
        era: "postwar",
        tradition: "critique",
        tagline: "'Mental illness' is a label society uses to confine the deviant, not a disease like any other.",
        summary:
          "Within two years, three books challenged psychiatry itself. Laing's The Divided Self (1960) read schizophrenia as an understandable response to unlivable situations; Szasz's The Myth of Mental Illness (1961) called mental illnesses problems in living, not diseases, and involuntary commitment coercion; Foucault's History of Madness (1961) traced how the age of reason locked up the mad. With Goffman's Asylums (1961) they fed the closing of the asylums, though critics say they romanticised severe illness. Szasz, a libertarian, rejected the label 'anti-psychiatry', coined by David Cooper in 1967.",
        repliesTo: [
          r("psy-charcot-janet", "Szasz takes Charcot's hysterics as his model case of an illness shaped by medical authority."),
        ],
      },
      {
        id: "psy-bowlby",
        title: "Attachment and Loss, Vol. 1: Attachment",
        author: "John Bowlby (with Mary Ainsworth)",
        year: "1969",
        era: "postwar",
        tradition: "cognitive",
        tagline: "Infants are built to seek a secure base; separation and loss shape the rest of a life.",
        summary:
          "A psychoanalyst trained under Klein's supervision, Bowlby insisted that real separations, not fantasies, damage children, as his 1951 report for the World Health Organization on homeless children argued. Drawing on Lorenz's imprinting and Harlow's monkeys, he proposed an evolved attachment system that keeps infants close to a caregiver as a secure base. Mary Ainsworth's Strange Situation (1970s) sorted infants into securely and insecurely attached, a framework still central to developmental psychology.",
        repliesTo: [
          r("psy-anna-freud-klein", "Rejects Klein's focus on inner fantasy for the effects of real separation and loss."),
          r("psy-darwin", "Treats attachment as an evolved behavioural system, like the instincts of other animals."),
        ],
      },
      {
        id: "psy-doi-kawai",
        title: "The Anatomy of Dependence (『甘えの構造』) / Jungian analysis in Japan",
        author: "Doi Takeo (土居健郎) & Kawai Hayao (河合隼雄)",
        year: "1971 / 1976",
        era: "postwar",
        tradition: "japanese",
        tagline: "Amae, the wish to be indulged by another, is a key to the Japanese mind that Western psychology has no word for.",
        summary:
          "Doi, a psychiatrist trained in psychoanalysis in the United States, noticed that Japanese has an everyday word, amae, for the wish to depend on another's indulgence, which English lacks; in 『甘えの構造』 (1971) he made it a key to Japanese social life and a challenge to Western ideals of independence. Kawai Hayao, the first Japanese Jungian analyst, trained in Zurich, introduced sandplay therapy (箱庭療法) and in 『母性社会日本の病理』 (1976) described Japan as a 'maternal' society.",
        repliesTo: [
          r("psy-freud", "Doi rethinks Freudian theory from the Japanese experience of dependence."),
          r("psy-jung", "Kawai brings Jungian analysis to Japan and reads Japanese myths and fairy tales through it."),
          r("psy-morita", "Continues the search for a psychology fitted to Japanese life that Morita began."),
        ],
      },
      {
        id: "psy-rosenhan",
        title: "On Being Sane in Insane Places",
        author: "David Rosenhan",
        year: "1973",
        era: "postwar",
        tradition: "critique",
        tagline: "Sane pseudopatients were admitted and labelled schizophrenic, or so the famous study claimed.",
        summary:
          "Published in Science, the study reported that eight healthy people who said they heard a voice saying 'thud' were admitted to psychiatric hospitals, most were diagnosed with schizophrenia, and they were kept for an average of 19 days although they acted normally. It became a classic argument against psychiatric diagnosis. Susannah Cahalan's The Great Pretender (2019) found that Rosenhan's records do not match the paper, that he dropped a pseudopatient whose experience did not fit, and that some pseudopatients may never have existed.",
        repliesTo: [
          r("psy-anti-psychiatry", "Seemed to give the anti-psychiatry critique experimental proof."),
        ],
      },
      {
        id: "psy-kahneman-tversky",
        title: "Judgment under Uncertainty / Prospect Theory",
        author: "Daniel Kahneman & Amos Tversky",
        year: "1974 / 1979",
        era: "postwar",
        tradition: "cognitive",
        tagline: "Judgement runs on shortcuts that produce predictable biases, and losses loom larger than gains.",
        summary:
          "Two Israeli psychologists showed that people judge probabilities with mental shortcuts (representativeness, availability, anchoring) that lead to systematic errors, even in experts (Science, 1974). Prospect theory (1979) described choice under risk as it actually happens: outcomes are judged as gains or losses from a reference point, and losses are felt about twice as strongly. Kahneman won the 2002 Nobel Prize in economics, Tversky having died in 1996; Thinking, Fast and Slow (2011) popularised the two-system picture.",
        repliesToExternal: ["The rational actor of economics"],
        repliesTo: [
          r("psy-cognitive-revolution", "Studies the limits of the human information processor in judgement and choice."),
        ],
      },
      {
        id: "psy-wilson",
        title: "Sociobiology: The New Synthesis / On Human Nature",
        author: "E. O. Wilson",
        year: "1975 / 1978",
        era: "postwar",
        tradition: "social",
        tagline: "Social behaviour, human behaviour included, is shaped by natural selection.",
        summary:
          "An expert on ants extended evolutionary biology to all social behaviour, and in his last chapter to humans: altruism, aggression, sex roles and religion have evolved functions. The book provoked fierce criticism from Harvard colleagues such as Stephen Jay Gould and Richard Lewontin, who saw genetic determinism with political dangers, and protesters poured water on Wilson at a scientific meeting in 1978. On Human Nature won a Pulitzer Prize.",
        repliesTo: [
          r("psy-darwin", "Applies natural selection to social behaviour, as Darwin had begun to do with the emotions."),
        ],
      },
      {
        id: "psy-dsm-iii",
        title: "DSM-III (Diagnostic and Statistical Manual of Mental Disorders, 3rd edition)",
        author: "American Psychiatric Association (task force chaired by Robert Spitzer)",
        year: "1980",
        era: "postwar",
        tradition: "brain",
        tagline: "Diagnose by explicit checklists of symptoms, not by theories of hidden causes.",
        summary:
          "Stung by studies showing that psychiatrists often disagreed on diagnoses, and by attacks like Rosenhan's, the American Psychiatric Association rebuilt its manual. DSM-III defined each disorder by explicit criteria, so many symptoms for so long, and claimed to be neutral about causes, dropping psychoanalytic 'neurosis' as an organising idea. Agreement between clinicians improved and research and drug trials standardised around it; critics argue it turned checklists into things and widened the reach of diagnosis.",
        repliesTo: [
          r("psy-rosenhan", "Answers the reliability crisis Rosenhan dramatised with explicit criteria."),
          r("psy-freud", "Drops psychoanalytic explanations of disorder in favour of neutral description."),
          r("psy-anti-psychiatry", "Re-establishes psychiatric diagnosis as a medical, criteria-based practice."),
        ],
      },

      // ── Brain, Evolution & the Replication Crisis ──
      {
        id: "psy-evolutionary-psych",
        title: "The Adapted Mind / How the Mind Works / The Blank Slate",
        author: "John Tooby, Leda Cosmides & Steven Pinker",
        year: "1992 / 1997 / 2002",
        era: "later",
        tradition: "social",
        tagline: "The mind is a set of evolved computational adaptations to the problems of our hunter-gatherer ancestors.",
        summary:
          "In The Adapted Mind (1992, edited with Jerome Barkow), Tooby and Cosmides attacked the 'Standard Social Science Model' of an endlessly malleable mind and proposed many specialised mental mechanisms designed by selection, such as one for detecting cheaters in social exchange. Pinker popularised the programme in How the Mind Works (1997) and argued in The Blank Slate (2002) that denying human nature is a moral and scientific mistake. Critics doubt the testability of its evolutionary stories and its strong claims about mental modules.",
        repliesTo: [
          r("psy-wilson", "Turns sociobiology into a psychology of evolved mental mechanisms."),
          r("psy-cognitive-revolution", "Joins the computational theory of mind to natural selection."),
          r("psy-locke", "The Blank Slate attacks Locke's white paper, along with the noble savage and the ghost in the machine."),
        ],
      },
      {
        id: "psy-damasio",
        title: "Descartes' Error",
        author: "Antonio Damasio",
        year: "1994",
        era: "later",
        tradition: "brain",
        tagline: "Without emotion reason fails: bodily 'somatic markers' guide good decisions.",
        summary:
          "Damasio studied people with damage to the ventromedial prefrontal cortex, like the 19th-century railway foreman Phineas Gage and a modern patient, 'Elliot', who kept their intelligence but lost the ability to make sensible decisions in life. His somatic marker hypothesis holds that emotions, felt as states of the body, tag options as good or bad and make practical reason possible. Descartes's error was to separate mind from body and reason from feeling.",
        repliesTo: [
          r("psy-descartes", "Argues against Descartes's split between the reasoning mind and the feeling body."),
          r("psy-james", "Revives James's idea that emotions are felt changes in the body."),
          r("psy-spinoza", "Looking for Spinoza (2003) takes Spinoza as the forerunner of his view."),
        ],
      },
      {
        id: "psy-seligman",
        title: "Learned Helplessness / Positive Psychology",
        author: "Martin Seligman",
        year: "1967 / 1998",
        era: "later",
        tradition: "humanist",
        tagline: "Study what makes life go well, not only what goes wrong.",
        summary:
          "Seligman first became known for learned helplessness: dogs given shocks they could not escape later stopped trying to escape at all (1967), a model for depression. As president of the American Psychological Association in 1998 he launched positive psychology, the scientific study of well-being, strengths and optimism. The field grew into an industry, and critics question some of its measures and programmes. The 2015 Hoffman Report examined how his helplessness research was used by the psychologists who designed the CIA's 'enhanced interrogation'; Seligman says he did not know of it.",
        repliesTo: [
          r("psy-maslow", "Revives the humanistic focus on growth, with experimental methods."),
          r("psy-ellis-beck", "Learned optimism borrows cognitive therapy's techniques for disputing negative thoughts."),
        ],
      },
      {
        id: "psy-peterson",
        title: "Maps of Meaning / 12 Rules for Life",
        author: "Jordan Peterson",
        year: "1999 / 2018",
        era: "later",
        tradition: "depth",
        tagline: "Myths map how to face chaos; take responsibility and meaning follows. A contested public figure.",
        summary:
          "A clinical psychologist and personality researcher at the University of Toronto, Peterson argued in Maps of Meaning (1999), drawing on Jung, myth and the Bible, that stories encode how to confront the unknown. 12 Rules for Life (2018) turned this into self-help that sold millions, after he became famous in 2016 for opposing a Canadian bill adding gender identity to human-rights law, which he said would compel speech. Admirers credit him with giving young men purpose; critics among psychologists and philosophers fault his scholarship and his political claims.",
        repliesTo: [
          r("psy-jung", "Reads myths and archetypes in Jung's manner as maps for living."),
          r("psy-frankl", "Takes meaning and responsibility as the answer to suffering, citing Frankl."),
        ],
      },
      {
        id: "psy-haidt",
        title: "The Emotional Dog and Its Rational Tail / The Righteous Mind / The Anxious Generation",
        author: "Jonathan Haidt",
        year: "2001 / 2012 / 2024",
        era: "later",
        tradition: "social",
        tagline: "Moral intuition comes first and reasoning follows; liberals and conservatives draw on different moral foundations.",
        summary:
          "Haidt's social intuitionist model holds that moral judgements are fast intuitions, and that reasoning mostly comes afterwards to justify them: the rider serves the elephant. Moral foundations theory proposes several intuitive foundations, such as care, fairness, loyalty, authority and sanctity, with liberty added later; The Righteous Mind (2012) argued that American liberals rely mainly on care and fairness while conservatives draw on all of them. Some of his findings have been contested in replication and cross-cultural studies. The Anxious Generation (2024) blamed smartphones and social media for a rise in adolescent anxiety and depression after about 2012; it became a global best seller and drove school phone bans, while researchers such as Candice Odgers disputed the causal evidence.",
        repliesTo: [
          r("psy-hume", "Takes Hume's 'reason is the slave of the passions' as his model."),
          r("psy-kahneman-tversky", "Applies the two-system picture of fast intuition and slow reasoning to morality."),
          r("psy-evolutionary-psych", "Treats the moral foundations as evolved intuitions."),
        ],
      },
      {
        id: "psy-friston-clark",
        title: "The Free-Energy Principle / Surfing Uncertainty",
        author: "Karl Friston & Andy Clark",
        year: "2010 / 2016",
        era: "later",
        tradition: "brain",
        tagline: "The brain is a prediction machine: perception is controlled guessing, corrected by error.",
        summary:
          "Predictive processing pictures the brain not as a passive receiver but as a hierarchy of predictions about incoming signals, revised whenever prediction errors arrive. Friston's free-energy principle (2010) generalises this into the claim that all living systems act to minimise surprise; the philosopher Andy Clark's Surfing Uncertainty (2016) works it into a theory of perception, action and mind. Supporters see a unifying theory; critics say the principle is so general that it is hard to test.",
        repliesTo: [
          r("psy-helmholtz", "Explicitly revives Helmholtz's perception as unconscious inference."),
          r("psy-cognitive-revolution", "Replaces the input–processing–output model with prediction from the top down."),
        ],
      },
      {
        id: "psy-replication",
        title: "The Replication Crisis",
        author: "Simmons, Nelson & Simonsohn; the Open Science Collaboration",
        year: "2011 – 2015",
        era: "later",
        tradition: "critique",
        tagline: "When psychology repeated its famous studies, fewer than half held up.",
        summary:
          "In 2011 a leading journal published Daryl Bem's experiments claiming evidence of precognition using standard methods, and Simmons, Nelson and Simonsohn showed how flexible analysis can make almost anything look significant. In 2012 Kahneman warned of a 'train wreck' looming in social priming research. When the Open Science Collaboration repeated 100 published studies (2015), only about 36 per cent gave significant results again. Ego depletion, power posing and many priming effects weakened or failed; preregistration and open data became the reform.",
        repliesTo: [
          r("psy-social-obedience", "Exposed weaknesses in classic social psychology, including the Stanford Prison Experiment."),
          r("psy-kahneman-tversky", "Kahneman's 2012 open letter warned of a coming 'train wreck' in priming research."),
        ],
      },
      {
        id: "psy-mindfulness",
        title: "Full Catastrophe Living and Mindfulness-Based Therapy",
        author: "Jon Kabat-Zinn; Zindel Segal, Mark Williams & John Teasdale",
        year: "1990 / 2002",
        era: "later",
        tradition: "cognitive",
        tagline: "Buddhist meditation, stripped of religion, becomes a clinical method.",
        summary:
          "Kabat-Zinn, a molecular biologist and Zen practitioner, founded an eight-week Mindfulness-Based Stress Reduction course at the University of Massachusetts in 1979 and described it in Full Catastrophe Living (1990). Segal, Williams and Teasdale combined it with cognitive therapy to prevent relapse in depression (2002), and Britain's NICE recommended it. Mindfulness spread into hospitals, schools, the military and corporations, and was criticized as 'McMindfulness' for detaching meditation from ethics.",
        repliesTo: [
          { id: "psy-ellis-beck", note: "Joins meditation to cognitive therapy: observing thoughts instead of disputing them." },
          { id: "psy-rogers", note: "Shares the humanist emphasis on non-judgmental acceptance." },
        ],
        repliesToExternal: ["Buddhist vipassanā and Zen practice"],
      },
      {
        id: "psy-psychedelic-renaissance",
        title: "The Psychedelic Renaissance",
        author: "Roland Griffiths, Robin Carhart-Harris and others; Michael Pollan",
        year: "2006 / 2018",
        era: "later",
        tradition: "brain",
        tagline: "Banned drugs return as treatments for depression, addiction and fear of death.",
        summary:
          "After decades in which research was all but impossible, a 2006 Johns Hopkins study found that psilocybin occasioned mystical experiences that volunteers rated among the most meaningful of their lives. Trials followed for depression, addiction and end-of-life anxiety; the US Food and Drug Administration gave psilocybin therapy 'breakthrough' status in 2018–19, and Pollan's How to Change Your Mind (2018) brought it to a mass audience. Setbacks such as the FDA's 2024 rejection of MDMA therapy showed the evidence was still contested.",
        repliesTo: [
          { id: "psy-james", note: "Takes up James's interest in altered states and mystical experience." },
          { id: "psy-dsm-iii", note: "Offers treatments for the diagnostic categories psychiatry built after DSM-III." },
        ],
        repliesToExternal: ["Timothy Leary, Stanislav Grof and the 1950s–60s LSD research"],
      },
      {
        id: "psy-dsm-5-rdoc",
        title: "DSM-5 and the Research Domain Criteria",
        author: "American Psychiatric Association; Thomas Insel and the US National Institute of Mental Health",
        year: "2013",
        era: "later",
        tradition: "brain",
        tagline: "Psychiatry's manual is revised, and its main funder declares it scientifically invalid.",
        summary:
          "The fifth edition of the DSM (2013) replaced the multiaxial system and changed categories such as autism spectrum disorder and grief, amid criticism that it widened diagnosis. Weeks before its release, NIMH director Insel announced that the agency would no longer orient research to DSM categories, which describe symptoms rather than causes, and would fund work along its Research Domain Criteria, dimensions of brain and behaviour from genes to circuits. The split framed the debate over what mental disorders are.",
        repliesTo: [
          { id: "psy-dsm-iii", note: "Revises the descriptive system DSM-III created." },
          { id: "psy-anti-psychiatry", note: "Revives questions about the validity of psychiatric categories." },
        ],
      },
      {
        id: "psy-van-der-kolk",
        title: "The Body Keeps the Score",
        author: "Bessel van der Kolk",
        year: "2014",
        era: "later",
        tradition: "brain",
        tagline: "Trauma is stored in the body and the brain's alarm systems, not only in memory.",
        summary:
          "The Dutch-born psychiatrist, who had helped define post-traumatic stress disorder, argued that trauma reshapes the brain and body, leaving survivors in a state of threat that talk therapy alone cannot reach, and recommended body-based treatments such as yoga, EMDR and neurofeedback. The book spent years on best-seller lists and made 'trauma' a central concept of popular psychology; critics questioned some of its neuroscience and the broadening of the term.",
        repliesTo: [
          {
            id: "psy-bowlby",
            note: "Van der Kolk places broken attachment at the centre of childhood trauma."
          },
          { id: "psy-dsm-iii", note: "PTSD entered psychiatry's manual with DSM-III in 1980." },
          { id: "psy-freud", note: "Returns to the early question of trauma and memory that Freud and Janet raised." },
          { id: "psy-damasio", note: "Like Damasio, grounds emotion and selfhood in the body." },
        ],
      },
      {
        id: "psy-feldman-barrett",
        title: "How Emotions Are Made",
        author: "Lisa Feldman Barrett",
        year: "2017",
        era: "later",
        tradition: "brain",
        tagline: "Emotions are not triggered reflexes but predictions the brain constructs.",
        summary:
          "Against the 'classical view' that a few basic emotions are hard-wired circuits with universal facial expressions, Barrett argued that the brain constructs emotions from bodily sensations, concepts and context, as predictions about what the body needs. Her theory of constructed emotion, built on predictive processing, challenged Paul Ekman's basic emotions and the emotion-recognition technology based on them.",
        repliesTo: [
          { id: "psy-friston-clark", note: "Applies predictive processing to emotion." },
          { id: "psy-damasio", note: "Builds on the role of the body in feeling, but rejects fixed emotion circuits." },
          { id: "psy-james", note: "Revives James's view that emotion follows bodily change." },
        ],
        repliesToExternal: ["Paul Ekman's basic emotions"],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  // Helper: one reply link with its kind —
  //   borrowing   = taken over through documented contact between cultures
  //   inheritance = descended from a common ancestor, reconstructed by comparison
  //   parallel    = a similar story with no demonstrated connection
  //   development = developed within the same tradition
  //   reception   = a later retelling or adaptation
  function r(id, kind, note) {
    return { id: id, kind: kind, note: note };
  }

  window.GenealogyDisciplines.push({
    id: "mythology",
    name: "Mythology: The Myths Themselves",
    shortName: "Mythology",
    color: "#0e7490",
    soft: "#cffafe",
    subtitle:
      "The myths themselves, dated by earliest attestation — each arrow says whether a story was borrowed through contact, inherited from a common ancestor, or is only a parallel",
    emptyIntro:
      "Three kinds of line run through this genealogy. Borrowing with documented contact: Mesopotamia to Canaan and Israel (the flood, the battle with the sea, the infant in a basket), the Hurrians and Hittites to Hesiod, and Phoenician and Egyptian channels to Greece and Rome (Adonis, Serapis, Cybele, Isis). Inheritance from a common source: the Indo-European Sky Father, Dawn goddess, divine twins and dragon-slayer, in the Rigveda, the Hittite Illuyanka, Greek, Roman and Norse myth. Parallels without a demonstrated link: Orpheus and Izanagi; Puruṣa, Ymir and Pangu. In the East, Chinese cosmology and Buddhism were the carriers: the Nihon shoki borrows from the Huainanzi, and Sun Wukong is assembled from Indian, Chinese and Daoist lines. Rome and the Alexander legend carried the western lines into medieval Europe and Islam; Grimm, Wagner, Tolkien, Marvel and Dragon Ball are the modern reception.",
    storageKeys: {
      books: "ptree_custom_books_v1:mythology",
      progress: "ptree_progress_v1:mythology",
    },
    traditions: [
      { id: "reconstructed", label: "Reconstructed", color: "#57534e", soft: "#e7e5e4" },
      { id: "mesopotamia", label: "Mesopotamia & Anatolia", color: "#b45309", soft: "#fef3c7" },
      { id: "egypt", label: "Egypt", color: "#a16207", soft: "#fef9c3" },
      { id: "semitic", label: "Levant & Arabia", color: "#9f1239", soft: "#ffe4e6" },
      { id: "indo-iranian", label: "India & Iran", color: "#c2410c", soft: "#ffedd5" },
      { id: "greco-roman", label: "Greece & Rome", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "northern", label: "Germanic & Celtic", color: "#0f766e", soft: "#ccfbf1" },
      { id: "chinese", label: "China", color: "#b91c1c", soft: "#fee2e2" },
      { id: "japan-korea", label: "Japan & Korea", color: "#7c3aed", soft: "#ede9fe" },
      { id: "reception", label: "Modern Reception", color: "#475569", soft: "#e2e8f0" },
    ],
    eras: [
      { id: "prehistory", label: "Before Writing (Reconstructed)", period: "c. 15,000 – 2500 BC", universalEra: "antiquity-roots" },
      { id: "first-writing", label: "Mesopotamia, Egypt and the First Written Myths", period: "c. 2600 – 1000 BC", universalEra: "antiquity-roots" },
      { id: "first-millennium", label: "The First Millennium BC: Greece, Israel, Iran, India, China", period: "c. 1000 – 139 BC", universalEra: "antiquity-roots" },
      { id: "empire", label: "Rome and the Empire", period: "29 BC – AD 300", universalEra: "classical-late" },
      { id: "middle-ages", label: "Late Antiquity to the Middle Ages", period: "610 – 1281", universalEra: "medieval" },
      { id: "reception", label: "Reception: The Myths Come Back", period: "1592 – 2024", universalEra: "twentieth-century" },
    ],
    corePath: [
      "myth-pie",
      "myth-sumerian",
      "myth-atrahasis",
      "myth-gilgamesh-sb",
      "myth-genesis",
      "myth-hittite",
      "myth-homer-hesiod",
      "myth-rigveda",
      "myth-edda",
      "myth-huainanzi",
      "myth-kojiki",
      "myth-journey-west",
      "myth-wukong-reception",
    ],
    books: [
      // ── Before Writing (Reconstructed) ──
      {
        id: "myth-paleolithic",
        title: "The Paleolithic substrate: the Cosmic Hunt and the Earth-Diver",
        author: "Reconstruction (Michael Witzel, Julien d'Huy and others)",
        year: "c. 15,000 BC or earlier (hypothesis)",
        era: "prehistory",
        tradition: "reconstructed",
        tagline: "Some stories may share a common ancestor older than farming. Contested; low confidence.",
        summary:
          "Comparative and phylogenetic studies propose that a few widespread stories descend from very old common ancestors: the Cosmic Hunt, in which a hunted animal becomes a constellation such as the Great Bear, and the Earth-Diver, in which an animal dives to bring up the mud that becomes the land. Witzel groups much of Eurasian and American myth into one 'Laurasian' family. The method and especially the dates are strongly contested, and nothing here is attested in writing.",
        repliesToExternal: ["Comparative and phylogenetic analysis of the world's mythologies"],
        repliesTo: [],
      },
      {
        id: "myth-pie",
        title: "Proto-Indo-European myth",
        author: "Reconstruction from the Indo-European languages",
        year: "c. 4500 – 2500 BC",
        era: "prehistory",
        tradition: "reconstructed",
        tagline: "A Sky Father, a Dawn goddess, divine twins, and a hero who kills a serpent.",
        summary:
          "Comparison of the Indo-European languages reconstructs a shared core: a Sky Father (Greek Zeus patēr, Latin Iuppiter, Vedic Dyaus pitā), a Dawn goddess (Eōs, Aurora, Uṣas), divine twins on horseback (the Aśvins, the Dioskouroi), and a poetic formula for a hero who slays a serpent, studied by Calvert Watkins in How to Kill a Dragon (1995). The reconstruction rests on language, not texts; the homeland (most often placed on the Pontic–Caspian steppe) and the dates are disputed.",
        repliesTo: [
          r("myth-paleolithic", "inheritance", "Some comparativists place it inside a much older Eurasian layer; the link is hypothetical."),
        ],
      },

      // ── Mesopotamia, Egypt and the First Written Myths ──
      {
        id: "myth-sumerian",
        title: "Sumerian god lists and creation myths",
        author: "Sumerian scribes",
        year: "c. 2600 BC (Fara god lists)",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "The oldest written pantheon, and humans made from clay to do the gods' work.",
        summary:
          "Tablets from Fara (Shuruppak) list the gods around 2600 BC: An of the sky, Enlil of the air, Enki of the fresh waters and wisdom, Inanna of love and war, the oldest written pantheon. Later Sumerian myths such as Enki and Ninmah (copies from about 1800 BC) tell how the gods, tired of digging canals, made humans out of clay to do the work for them.",
        repliesToExternal: ["The oral traditions of the Sumerian city-states"],
        repliesTo: [],
      },
      {
        id: "myth-pyramid-texts",
        title: "The Pyramid Texts",
        author: "Egyptian priests (pyramid of Unas)",
        year: "c. 2350 BC",
        era: "first-writing",
        tradition: "egypt",
        tagline: "The oldest Egyptian religious texts: creation at Heliopolis, Osiris, and the king's ascent to the sky.",
        summary:
          "Carved inside the pyramid of King Unas at Saqqara and later royal tombs, these spells are the oldest Egyptian religious writing. They allude to creation by Atum at Heliopolis, to the killing and revival of Osiris, and to the dead king climbing to the sky to join the sun god. They give the myths in fragments, never as one continuous story.",
        repliesToExternal: ["The solar cult of Heliopolis and royal funerary ritual"],
        repliesTo: [],
      },
      {
        id: "myth-enheduanna",
        title: "Hymns to Inanna (Nin-me-šara)",
        author: "Enheduanna",
        year: "c. 2285 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "The first named author in history writes myth as personal praise.",
        summary:
          "The daughter of Sargon of Akkad and high priestess of the moon god at Ur, Enheduanna is the earliest author known by name. Her hymns exalt Inanna as a terrifying and all-powerful goddess, joining the Sumerian Inanna to the Akkadian Ishtar, and speak in the first person of her own exile and restoration.",
        repliesTo: [
          r("myth-sumerian", "development", "Turns a goddess of the Sumerian pantheon into the object of personal devotion."),
        ],
      },
      {
        id: "myth-gilgamesh-sumerian",
        title: "The Sumerian Gilgamesh poems",
        author: "Sumerian scribes of the Ur III court",
        year: "c. 2100 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "Separate poems about a king of Uruk, later combined into an epic.",
        summary:
          "Gilgamesh, a king of Uruk who appears in the king lists, became the hero of separate Sumerian poems: his expedition against the forest guardian Huwawa, the Bull of Heaven, Enkidu's journey to the netherworld, and his own death. The kings of the Ur III dynasty claimed him as their brother, which helps explain why the poems were written down.",
        repliesTo: [
          r("myth-sumerian", "development", "A king from the Sumerian lists becomes a hero among the gods."),
        ],
      },
      {
        id: "myth-inanna-descent",
        title: "Inanna's Descent to the Netherworld",
        author: "Sumerian scribes",
        year: "c. 1900 – 1600 BC (copies)",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "The goddess passes seven gates, is stripped and killed, and comes back — if someone takes her place.",
        summary:
          "Inanna sets out for the underworld ruled by her sister Ereshkigal; at each of seven gates she must give up a garment or emblem of power, and she arrives naked and is killed and hung on a hook. Enki's creatures revive her, but the dead demand a substitute, and she hands over her husband Dumuzi, who in the end shares his time below with his sister. It is the oldest descent-and-return story.",
        repliesTo: [
          r("myth-enheduanna", "development", "Turns the cult of Inanna into a myth of death and return."),
        ],
      },
      {
        id: "myth-atrahasis",
        title: "Atrahasis and the Old Babylonian Gilgamesh",
        author: "Babylonian scribes (Atrahasis copied by Ipiq-Aya)",
        year: "c. 1800 – 1700 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "Humans are made, their noise keeps Enlil awake, and he sends the flood — the first full flood story.",
        summary:
          "Atrahasis tells the history of humanity from the gods' strike against their labour to the creation of humans, whose growing noise drives Enlil to send plague, drought and finally a flood. Enki secretly warns the wise Atrahasis to build a boat and save life. In the same centuries the Sumerian Gilgamesh poems were combined into the first Babylonian epic of Gilgamesh.",
        repliesTo: [
          r("myth-gilgamesh-sumerian", "development", "Combines the separate Sumerian poems into one Babylonian epic."),
          r("myth-sumerian", "development", "Takes up the creation of humans from clay to do the gods' work."),
        ],
      },
      {
        id: "myth-hittite",
        title: "Illuyanka and the Kumarbi cycle (Kingship in Heaven)",
        author: "Hittite scribes, partly from Hurrian myth",
        year: "c. 1500 – 1200 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "The storm god kills a serpent, and a god castrates his father and is overthrown in turn.",
        summary:
          "In the Hittite Illuyanka myth, recited at a spring festival, the storm god is first beaten by a serpent and then kills it with help from a goddess and a human. In the Hurrian Kumarbi cycle, preserved in Hittite, the god Kumarbi bites off the genitals of his father Anu, swallows them, and becomes pregnant with the weather god Teshub, who overthrows him; Kumarbi then raises the stone monster Ullikummi against him.",
        repliesTo: [
          r("myth-pie", "inheritance", "The storm god's victory over a serpent continues the Indo-European dragon-slaying formula."),
          r("myth-sumerian", "borrowing", "The Hurrian cycle takes the Mesopotamian sky god Anu into its succession of kings in heaven."),
        ],
      },
      {
        id: "myth-rigveda",
        title: "The Rigveda",
        author: "Vedic poets (oral tradition)",
        year: "c. 1500 – 1200 BC (Mitanni treaty naming Vedic gods c. 1380 BC)",
        era: "first-writing",
        tradition: "indo-iranian",
        tagline: "Indra slays the serpent Vṛtra and frees the waters; the world is made from the sacrifice of the first man.",
        summary:
          "Composed orally and handed down with extraordinary precision long before it was written, the Rigveda praises Indra for killing the serpent Vṛtra and releasing the waters, and its Puruṣa hymn (10.90) describes the world and the social classes made from the sacrifice of a primordial man. A treaty of the Mitanni kingdom in Syria around 1380 BC names Mitra, Varuṇa, Indra and the Nāsatyas as witnesses, the earliest written trace of Vedic gods.",
        repliesTo: [
          r("myth-pie", "inheritance", "Indra's dragon-slaying and Dyaus Pitar, Uṣas and the Aśvins continue Indo-European myth."),
        ],
      },
      {
        id: "myth-baal",
        title: "The Baal Cycle",
        author: "Ugaritic scribes (Ilimilku)",
        year: "c. 1350 – 1200 BC",
        era: "first-writing",
        tradition: "semitic",
        tagline: "The storm god Baal defeats Sea and is swallowed by Death: the Canaanite combat myth.",
        summary:
          "Tablets from Ugarit on the Syrian coast tell how Baal, armed with clubs made by the craftsman god, defeats Yam (Sea) and becomes king, builds his palace, and is swallowed by Mot (Death) before his sister Anat brings him back. The cycle mentions Lotan, the twisting serpent with seven heads, whom the Hebrew Bible knows as Leviathan.",
        repliesToExternal: ["The Syrian storm god Hadad (Addu), who fought the Sea at Aleppo"],
        repliesTo: [
          r("myth-hittite", "parallel", "Another storm god against a serpent or sea power; the pattern runs across the Near East."),
        ],
      },
      {
        id: "myth-aten",
        title: "The Great Hymn to the Aten",
        author: "Akhenaten (attributed)",
        year: "c. 1350 BC",
        era: "first-writing",
        tradition: "egypt",
        tagline: "The sun disk alone created and sustains all life.",
        summary:
          "Carved in a tomb at Amarna during Akhenaten's religious revolution, the hymn praises the Aten, the visible sun disk, as the sole creator, who makes the chick break its shell and gives every land its water. Its resemblance to Psalm 104 is often noted, but direct dependence is contested.",
        repliesTo: [
          r("myth-pyramid-texts", "development", "Narrows the old solar theology of Heliopolis to the sun disk alone."),
        ],
      },
      {
        id: "myth-linear-b",
        title: "The Linear B tablets (Knossos and Pylos)",
        author: "Mycenaean palace scribes",
        year: "c. 1400 – 1200 BC",
        era: "first-writing",
        tradition: "greco-roman",
        tagline: "Zeus, Hera, Poseidon and probably Athena are named centuries before Homer.",
        summary:
          "Deciphered as an early form of Greek by Michael Ventris in 1952, the palace records list offerings to Zeus, Hera, Poseidon, Dionysus and a 'Mistress of Atana', probably Athena. They show that the core of the Greek pantheon was worshipped in the Bronze Age, centuries before Homer and Hesiod put it into poetry.",
        repliesTo: [
          r("myth-pie", "inheritance", "Zeus is the Indo-European Sky Father, already named in Mycenaean Greek."),
        ],
      },
      {
        id: "myth-gilgamesh-sb",
        title: "The Standard Babylonian Epic of Gilgamesh",
        author: "Sîn-lēqi-unninni (traditional editor)",
        year: "c. 1200 – 1000 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "A king seeks immortality and hears the story of the flood from its survivor.",
        summary:
          "The twelve-tablet version, 'He who saw the Deep', follows Gilgamesh and Enkidu against Humbaba and the Bull of Heaven, Enkidu's death, and the king's search for immortality. On Tablet XI the flood survivor Utnapishtim tells of the boat, the birds sent out to find land, and the sacrifice whose smell draws the gods 'like flies'. George Smith's reading of this tablet at the British Museum in 1872 caused a sensation because of its likeness to Genesis.",
        repliesTo: [
          r("myth-atrahasis", "development", "Tablet XI takes over Atrahasis's flood story, often almost word for word."),
        ],
      },
      {
        id: "myth-enuma-elish",
        title: "Enuma Elish",
        author: "Babylonian priests",
        year: "c. 1100 BC",
        era: "first-writing",
        tradition: "mesopotamia",
        tagline: "Marduk kills the sea monster Tiamat and builds the world from her body.",
        summary:
          "Recited at Babylon's New Year festival, the poem tells how the young god Marduk defeats Tiamat, the primeval salt sea, splits her body in two to form heaven and earth, and makes humans from the blood of her general Kingu; the gods then proclaim his fifty names. It raises Babylon's city god above the older gods of Sumer.",
        repliesTo: [
          r("myth-sumerian", "development", "Raises Marduk of Babylon above the old Sumerian gods."),
          r("myth-baal", "parallel", "Another storm god defeats the Sea; Thorkild Jacobsen argued the battle came to Babylon from the West Semitic storm god."),
        ],
      },

      // ── The First Millennium BC ──
      {
        id: "myth-avesta",
        title: "The Avesta: Yima's enclosure and the serpent Aži Dahāka",
        author: "Zoroastrian priests (Avestan texts)",
        year: "c. 1000 BC onward (dating disputed; manuscripts medieval)",
        era: "first-millennium",
        tradition: "indo-iranian",
        tagline: "Yima builds an enclosure to save life from a killing winter, and a three-headed serpent menaces the world.",
        summary:
          "The Zoroastrian scriptures, whose oldest hymns are attributed to Zarathustra and whose dates are much disputed (the oldest manuscripts are from the 13th century AD), tell how King Yima builds a walled enclosure to preserve the best people, animals and seeds through a deadly winter, an ark-like story. They describe the three-headed serpent Aži Dahāka and the cosmic war between the wise lord Ahura Mazda and the destructive spirit Angra Mainyu.",
        repliesTo: [
          r("myth-rigveda", "inheritance", "Yima is the Vedic Yama: both inherit an Indo-Iranian first king and lord of the dead."),
          r("myth-pie", "inheritance", "The three-headed serpent continues the Indo-European dragon."),
        ],
      },
      {
        id: "myth-homer-hesiod",
        title: "Iliad, Odyssey and Theogony",
        author: "Homer and Hesiod",
        year: "c. 750 – 700 BC",
        era: "first-millennium",
        tradition: "greco-roman",
        tagline: "The Greek gods put into poetry, with a succession myth that came from the East.",
        summary:
          "Homer's epics give the Olympian gods their characters; Hesiod's Theogony tells the generations from Chaos to the reign of Zeus. Its succession myth (Ouranos castrated by Kronos, Kronos overthrown by Zeus) follows the Hurrian Anu → Kumarbi → Teshub, and Zeus's battle with the monster Typhoeus follows the storm-god combat myth. Walter Burkert and M. L. West argued for Near Eastern borrowing in the 8th–7th centuries BC. Around 530 BC Xenophanes attacked Homer and Hesiod for giving the gods human vices.",
        repliesTo: [
          r("myth-hittite", "borrowing", "The succession Ouranos → Kronos → Zeus follows Anu → Kumarbi → Teshub, castration included."),
          r("myth-baal", "borrowing", "Later Greek writers set Zeus's fight with Typhon on Mount Kasios, the Zaphon where Baal had his palace."),
          r("myth-linear-b", "development", "Puts the Mycenaean gods of the tablets into epic poetry."),
        ],
      },
      {
        id: "myth-sargon",
        title: "The Sargon Birth Legend",
        author: "Neo-Assyrian scribes",
        year: "c. 700 BC",
        era: "first-millennium",
        tradition: "mesopotamia",
        tagline: "A future king is set adrift on the river in a reed basket and saved.",
        summary:
          "A Neo-Assyrian text has Sargon of Akkad, who had lived 1,500 years earlier, tell how his mother, a priestess, put him in a reed basket sealed with bitumen and set him on the Euphrates, where a water-drawer pulled him out and raised him. The motif of the exposed royal infant recurs in Moses (Exodus 2), Cyrus (Herodotus) and Romulus and Remus.",
        repliesToExternal: ["The royal propaganda of the Sargonid kings of Assyria"],
        repliesTo: [
          r("myth-enheduanna", "development", "Sargon of Akkad, Enheduanna's father, becomes the hero of legend."),
        ],
      },
      {
        id: "myth-manu",
        title: "Manu and the Fish (Śatapatha Brāhmaṇa)",
        author: "Vedic priests",
        year: "c. 700 BC",
        era: "first-millennium",
        tradition: "indo-iranian",
        tagline: "A fish warns Manu of the flood and tows his boat to safety.",
        summary:
          "In a Vedic ritual text, a small fish asks Manu to protect it, grows huge, warns him of a coming flood, and tows his boat to a northern mountain; afterwards Manu's sacrifice produces a woman, and humanity descends from them. There is no divine punishment. In later Hinduism the fish becomes Matsya, the first avatar of Vishnu. Whether the story was borrowed from Mesopotamia or arose independently is contested.",
        repliesTo: [
          r("myth-atrahasis", "parallel", "A flood with a single survivor in a boat; borrowing from Mesopotamia is contested."),
          r("myth-rigveda", "development", "Manu is the Vedic first man and ancestor of humanity."),
        ],
      },
      {
        id: "myth-demeter-adonis",
        title: "The Homeric Hymn to Demeter, Orpheus and Adonis",
        author: "Greek poets (Sappho already mentions Adonis)",
        year: "c. 600 BC",
        era: "first-millennium",
        tradition: "greco-roman",
        tagline: "Persephone descends and returns; Adonis comes from the East.",
        summary:
          "The Hymn to Demeter tells how Hades carries off Persephone and how, having eaten pomegranate seeds below, she must spend part of each year there, the founding myth of the Eleusinian Mysteries. Orpheus, attested from the 6th century BC, goes down to bring back his wife; the version in which he loses her by looking back is later. Adonis, the young lover of Aphrodite mourned by women each year, came from Dumuzi/Tammuz by way of the Phoenicians: his name is the Semitic adon, 'lord'. Aphrodite's eastern roots in Ishtar and Astarte are widely argued.",
        repliesTo: [
          r("myth-inanna-descent", "borrowing", "Adonis comes from Dumuzi by way of the Phoenicians; Persephone's descent and return is only a parallel to Inanna's."),
          r("myth-homer-hesiod", "development", "Extends the Olympian gods of Homer and Hesiod with mystery cults."),
        ],
      },
      {
        id: "myth-genesis",
        title: "Genesis 1–11 (and Exodus 2)",
        author: "Israelite scribes (Priestly and non-Priestly sources)",
        year: "c. 550 – 450 BC (final form)",
        era: "first-millennium",
        tradition: "semitic",
        tagline: "Creation, Eden, the flood and Babel, told with Mesopotamian material and a single God.",
        summary:
          "Edited into its final form during and after the Babylonian exile, the primeval history in Genesis has close Mesopotamian parallels: the flood in Genesis 6–9 follows the Atrahasis and Gilgamesh pattern (the boat, the birds, the sacrifice whose smell God receives), the deep (tehom) recalls Tiamat, and the Tower of Babel recalls Babylon's great ziggurat. Moses's birth in Exodus 2 resembles the Sargon legend. Scholars compare these texts as literature; this does not address their theological claims.",
        repliesTo: [
          r("myth-gilgamesh-sb", "borrowing", "The flood follows the Mesopotamian story closely: boat, birds, and the sacrifice afterwards."),
          r("myth-enuma-elish", "parallel", "The deep (tehom) recalls Tiamat, but Genesis 1 orders the waters without a battle; influence is debated."),
          r("myth-sargon", "parallel", "Moses in the basket resembles the Sargon legend; borrowing is often argued."),
        ],
      },
      {
        id: "myth-gun-yu",
        title: "Gun and Yu Tame the Flood (Shangshu; Heavenly Questions)",
        author: "Zhou and Warring States texts",
        year: "c. 5th – 3rd c. BC",
        era: "first-millennium",
        tradition: "chinese",
        tagline: "A great flood, not sent as punishment but managed by heroes.",
        summary:
          "Gun steals the self-growing soil of the Lord on High to dam the flood and is executed; his son Yu, born from his body, spends thirteen years dredging channels to lead the waters to the sea, and founds the Xia dynasty. Unlike the Mesopotamian and Biblical floods, the Chinese flood is a natural disaster to be engineered away, which reflects a different view of Heaven.",
        repliesToExternal: ["Early Chinese traditions of the sage kings"],
        repliesTo: [
          r("myth-atrahasis", "parallel", "A great flood like those of Mesopotamia and India, with no demonstrated connection."),
        ],
      },
      {
        id: "myth-herodotus",
        title: "Histories, Book II (interpretatio graeca)",
        author: "Herodotus",
        year: "c. 430 BC",
        era: "first-millennium",
        tradition: "greco-roman",
        tagline: "Foreign gods are the Greek gods under other names.",
        summary:
          "Herodotus identifies Egyptian gods with Greek ones (Osiris with Dionysus, Isis with Demeter), claims that the Greeks took many of their gods from Egypt, and says that Homer and Hesiod gave the Greeks their theogony. This method of translating gods across cultures, interpretatio graeca, carried myths between peoples for centuries. His story of the infant Cyrus, exposed and saved, repeats the Sargon pattern.",
        repliesTo: [
          r("myth-homer-hesiod", "development", "Says Homer and Hesiod gave the Greeks their gods, and maps foreign gods onto them."),
          r("myth-pyramid-texts", "borrowing", "Identifies Osiris with Dionysus and Isis with Demeter, and claims Greek gods came from Egypt."),
          r("myth-sargon", "parallel", "The exposed infant Cyrus repeats the pattern of the Sargon legend."),
        ],
      },
      {
        id: "myth-indian-epics",
        title: "Mahabharata and Ramayana",
        author: "Vyāsa and Vālmīki (traditional)",
        year: "c. 400 BC – AD 400",
        era: "first-millennium",
        tradition: "indo-iranian",
        tagline: "The great epics, with the Bhagavad Gita and the monkey hero Hanuman.",
        summary:
          "Composed over many centuries, the Mahabharata (which contains the Bhagavad Gita) tells the war between the Pandavas and Kauravas, and the Ramayana tells how Rama recovers his wife Sita from the demon king Ravana with the help of Hanuman, son of the wind god, who leaps the sea to Lanka. Vedic gods give way to Vishnu and Shiva. Hanuman has been proposed as a model for Sun Wukong, a claim that remains contested.",
        repliesTo: [
          r("myth-rigveda", "development", "Builds the great epics on Vedic gods and heroes, as Indra gives way to Vishnu and Shiva."),
          r("myth-manu", "development", "The Mahabharata retells Manu's flood and the fish."),
        ],
      },
      {
        id: "myth-serapis",
        title: "Serapis",
        author: "Ptolemy I and his advisers (Manetho, Timotheus)",
        year: "c. 300 BC",
        era: "first-millennium",
        tradition: "egypt",
        tagline: "A god invented to unite Greek and Egyptian subjects.",
        summary:
          "Ptolemy I promoted a new god for Alexandria, joining Osiris and the sacred Apis bull of Memphis (Osiris-Apis) with the bearded image of a Greek Zeus or Hades, to give his Greek and Egyptian subjects a shared cult. The Serapeum of Alexandria became one of the great temples of antiquity, and the cult of Serapis and Isis spread across the Mediterranean.",
        repliesTo: [
          r("myth-pyramid-texts", "borrowing", "Joins Osiris and the Apis bull to the image of a Greek god."),
          r("myth-herodotus", "development", "Puts into cult the identification of Egyptian and Greek gods that Herodotus described."),
        ],
      },
      {
        id: "myth-shan-hai-jing",
        title: "Shan Hai Jing (Classic of Mountains and Seas)",
        author: "Anonymous compilers",
        year: "c. 4th c. BC – 1st c. AD",
        era: "first-millennium",
        tradition: "chinese",
        tagline: "A geography of gods and monsters, including the Queen Mother of the West.",
        summary:
          "Compiled over several centuries, the book describes the mountains and seas of a mythic world, room by room, with their strange peoples, monsters and gods. Its Queen Mother of the West has a leopard's tail and tiger's teeth; later she becomes the elegant goddess whose garden grows the peaches of immortality. It also has Kuafu chasing the sun and the bird Jingwei filling the sea.",
        repliesTo: [
          r("myth-gun-yu", "development", "Places the flood heroes among the gods and monsters of a mythic geography."),
        ],
      },
      {
        id: "myth-berossus-manetho",
        title: "Babyloniaca and Aegyptiaca",
        author: "Berossus and Manetho",
        year: "c. 290 – 280 BC",
        era: "first-millennium",
        tradition: "mesopotamia",
        tagline: "Native priests write the myths and histories of Babylon and Egypt in Greek.",
        summary:
          "Berossus, a priest of Marduk, wrote a history of Babylon in Greek for the Seleucid king, preserving the fish-man Oannes who taught humans civilisation and a flood hero called Xisouthros, the Sumerian Ziusudra. Manetho, an Egyptian priest, did the same for Egypt; his division of the kings into dynasties is still used. Both survive only in quotations by later writers.",
        repliesTo: [
          r("myth-gilgamesh-sb", "development", "Retells the Mesopotamian flood, with Xisouthros as its hero, for Greek readers."),
          r("myth-herodotus", "development", "Answers Greek accounts of the East with native priests' histories in Greek."),
        ],
      },
      {
        id: "myth-cybele-isis-mithras",
        title: "Cybele, Isis and Mithras in Rome",
        author: "The Roman state and cult communities",
        year: "204 BC onward",
        era: "first-millennium",
        tradition: "greco-roman",
        tagline: "Rome imports foreign gods: the Great Mother, Isis and a 'Persian' Mithras.",
        summary:
          "During the war with Hannibal, Rome brought the sacred stone of Cybele, the Great Mother, from Pessinus in Phrygia (204 BC). Under the empire the cults of Isis and Mithras spread widely. Mithraism used the name of the Iranian god Mithra and Persian trappings, but most scholars now see it as a new Roman creation rather than a Persian cult carried west.",
        repliesTo: [
          r("myth-hittite", "borrowing", "Cybele descends from Anatolian mother-goddess cults (the Hittite and Luwian Kubaba)."),
          r("myth-serapis", "borrowing", "The cults of Isis and Serapis spread from Ptolemaic Egypt to Rome."),
          r("myth-avesta", "borrowing", "Takes the Iranian god Mithra's name and Persian dress, but the mysteries are a Roman creation."),
        ],
      },
      {
        id: "myth-huainanzi",
        title: "Huainanzi",
        author: "Liu An and the scholars of his court",
        year: "139 BC",
        era: "first-millennium",
        tradition: "chinese",
        tagline: "Nüwa mends the sky, Hou Yi shoots down the suns, and Chang'e flies to the moon.",
        summary:
          "Presented to the emperor in 139 BC, this compendium of cosmology and statecraft collects the great Chinese myths: Nüwa patching the broken sky with stones of five colours, the archer Hou Yi shooting down nine of ten suns, and his wife Chang'e taking the elixir of immortality from the Queen Mother of the West and flying to the moon. It describes heaven and earth as once unformed and undivided. A passage quoted by later commentators has Yu's son Qi born from a stone, perhaps a distant ancestor of Wukong's stone birth (interpretive).",
        repliesTo: [
          r("myth-shan-hai-jing", "development", "Gathers the scattered myths of the Shan Hai Jing into a cosmology."),
          r("myth-gun-yu", "development", "Retells Yu's flood work, and the stone birth of his son Qi."),
        ],
      },

      // ── Rome and the Empire ──
      {
        id: "myth-virgil-livy",
        title: "The Aeneid and Ab Urbe Condita: Rome's foundation myths",
        author: "Virgil and Livy",
        year: "29 BC – AD 17",
        era: "empire",
        tradition: "greco-roman",
        tagline: "Trojan Aeneas is grafted onto Romulus and Remus, and the Greek gods take Latin names.",
        summary:
          "Virgil makes the Trojan prince Aeneas, a minor figure in the Iliad, the ancestor of Rome and of Augustus, while Livy retells Romulus and Remus, abandoned on the Tiber and nursed by a she-wolf. Greek gods appear under Latin names (Zeus as Jupiter, Hera as Juno). Georges Dumézil argued that Rome preserved older Indo-European patterns, such as the triad Jupiter–Mars–Quirinus; the thesis is contested.",
        repliesTo: [
          r("myth-homer-hesiod", "borrowing", "Takes Aeneas from the Iliad and the Greek gods under Latin names."),
          r("myth-pie", "inheritance", "Jupiter (Iuppiter, 'Sky Father') continues the Indo-European god; Dumézil's further claims are contested."),
          r("myth-sargon", "parallel", "Romulus and Remus set adrift on the river repeat the exposed-infant pattern."),
        ],
      },
      {
        id: "myth-ovid",
        title: "Metamorphoses",
        author: "Ovid",
        year: "AD 8",
        era: "empire",
        tradition: "greco-roman",
        tagline: "About 250 Greek myths of transformation, the main channel to medieval and Renaissance Europe.",
        summary:
          "Finished as Augustus sent him into exile, Ovid's poem runs from chaos to the deification of Julius Caesar through some 250 myths of transformation: Daphne, Narcissus, Pyramus and Thisbe, Orpheus. It became the Latin reservoir of Greek myth and the main way it reached medieval and Renaissance Europe, from the moralised Ovids of the Middle Ages to Shakespeare and Titian.",
        repliesTo: [
          r("myth-homer-hesiod", "borrowing", "Retells the Greek myths in Latin."),
          r("myth-virgil-livy", "development", "Ends with Caesar's deification, answering Virgil's Augustan epic."),
        ],
      },
      {
        id: "myth-tacitus",
        title: "Germania",
        author: "Tacitus",
        year: "AD 98",
        era: "empire",
        tradition: "northern",
        tagline: "The earliest outside account of Germanic gods, under Roman names.",
        summary:
          "Tacitus reports that the Germans worship Mercury above all (taken to be Wodan), and also Hercules and Mars (usually taken as Donar/Thor and Tiw), and describes the procession of the earth goddess Nerthus. This interpretatio romana is the earliest testimony on Germanic religion, written centuries before the Norse sources.",
        repliesTo: [
          r("myth-herodotus", "development", "Applies the Roman version of Herodotus's translation of gods to the Germans."),
          r("myth-pie", "inheritance", "Tiw (the Norse Týr) continues the Indo-European Sky Father."),
        ],
      },
      {
        id: "myth-plutarch",
        title: "On Isis and Osiris",
        author: "Plutarch",
        year: "c. AD 100 – 120",
        era: "empire",
        tradition: "egypt",
        tagline: "The only continuous ancient telling of the Osiris myth, in Greek.",
        summary:
          "A Greek priest at Delphi tells how Set (whom he calls Typhon) tricks Osiris into a chest and throws it into the Nile, how Isis finds it at Byblos, how Set cuts the body into fourteen pieces, and how Isis gathers them and conceives Horus. Egyptian texts give the myth only in fragments; Plutarch's version, read through Platonic philosophy, is the one later Europe knew.",
        repliesTo: [
          r("myth-pyramid-texts", "borrowing", "Tells in Greek, as one story, the Osiris myth that Egyptian texts give only in pieces."),
          r("myth-herodotus", "development", "Continues the Greek reading of Egyptian gods, now through Plato."),
        ],
      },
      {
        id: "myth-fuxi-nuwa",
        title: "Fuxi and Nüwa",
        author: "Han tomb reliefs; Tang texts (Li Rong, Duyi zhi)",
        year: "c. AD 150 (reliefs); 9th c. (flood tale)",
        era: "empire",
        tradition: "chinese",
        tagline: "Brother and sister with entwined serpent tails repopulate the world after a flood.",
        summary:
          "Han tomb reliefs show Fuxi and Nüwa as a couple with human bodies and entwined serpent tails, holding a carpenter's square and compass. A Tang text tells of a brother and sister who alone survive a flood and, after asking Heaven for a sign, marry and repopulate the world, a story also told among the Miao and Yao peoples.",
        repliesTo: [
          r("myth-huainanzi", "development", "Pairs the Huainanzi's Nüwa with Fuxi as the first couple."),
          r("myth-atrahasis", "parallel", "Another flood with survivors who restart humanity; no connection is shown."),
        ],
      },
      {
        id: "myth-pangu",
        title: "Pangu",
        author: "Xu Zheng (Sanwu liji; Wuyun linian ji)",
        year: "c. AD 220 – 265",
        era: "empire",
        tradition: "chinese",
        tagline: "A giant grows inside the cosmic egg, separates heaven and earth, and his body becomes the world.",
        summary:
          "Written down in the Three Kingdoms period, Pangu is born inside a cosmic egg and grows for eighteen thousand years, pushing heaven and earth apart; when he dies, his breath becomes the wind, his eyes the sun and moon, his body the mountains and his blood the rivers. Whether this shares an origin with Puruṣa, Ymir and Tiamat or arose independently is disputed; southern minority or Indian influence has been proposed.",
        repliesTo: [
          r("myth-huainanzi", "development", "Puts a first being into the Huainanzi's undivided cosmic beginning."),
          r("myth-rigveda", "parallel", "A giant whose body becomes the world, like Puruṣa; Indian influence is proposed, not shown."),
          r("myth-enuma-elish", "parallel", "Like Tiamat's body, Pangu's becomes heaven and earth; no connection is demonstrated."),
        ],
      },
      {
        id: "myth-alexander",
        title: "The Alexander Romance",
        author: "Pseudo-Callisthenes",
        year: "c. AD 300",
        era: "empire",
        tradition: "greco-roman",
        tagline: "Alexander travels to the land of darkness in search of the Water of Life.",
        summary:
          "A Hellenistic novel turns the conqueror into a hero of wonders: he explores the depths of the sea and the sky, reaches the land of darkness, and misses the Water of Life that his cook finds by chance. Translated and expanded in Syriac, Armenian, Arabic, Persian, Ethiopic and medieval Latin and vernaculars, it became one of the most widespread stories of the premodern world.",
        repliesTo: [
          r("myth-gilgamesh-sb", "parallel", "The quest for the Water of Life parallels Gilgamesh's search for immortality; a link is argued, not shown."),
          r("myth-herodotus", "development", "Builds on Greek wonder-tales of the far East."),
        ],
      },

      // ── Late Antiquity to the Middle Ages ──
      {
        id: "myth-quran",
        title: "The Qur'an",
        author: "Revealed to Muhammad (in Islamic belief); compiled under Uthman",
        year: "c. 610 – 632",
        era: "middle-ages",
        universalEra: "early-medieval",
        tradition: "semitic",
        tagline: "Biblical, Arabian and late antique stories retold and reshaped.",
        summary:
          "The Qur'an retells and reshapes stories of Adam, Noah's flood, Abraham and Moses, alongside Arabian and late antique material: Dhul-Qarnayn, 'the two-horned', who builds a wall against Gog and Magog, and the angels Harut and Marut who teach sorcery in Babylon. Scholars trace its relation to earlier texts; Muslims regard it as revelation.",
        repliesTo: [
          r("myth-genesis", "development", "Retells and reshapes Biblical stories, from Adam and Noah's flood to Moses."),
          r("myth-alexander", "borrowing", "Most medieval commentators identified Dhul-Qarnayn with Alexander; the Syriac Alexander legend is a widely discussed source."),
        ],
      },
      {
        id: "myth-kojiki",
        title: "Kojiki and Nihon shoki (『古事記』『日本書紀』)",
        author: "Ō no Yasumaro; Prince Toneri and the court compilers",
        year: "712 / 720",
        era: "middle-ages",
        universalEra: "early-medieval",
        tradition: "japan-korea",
        tagline: "Japan's creation, from the egg-shaped chaos to Izanagi, Amaterasu and Susanoo's serpent.",
        summary:
          "The Kojiki (712) and the Nihon shoki (720) set down the age of the gods to legitimise the imperial line. The Nihon shoki's opening borrows Chinese cosmology: heaven and earth once unseparated, like an egg. Izanagi follows his dead wife Izanami to Yomi and loses her when he looks at her, like Orpheus. Susanoo kills the eight-headed serpent Yamata no Orochi and finds the sword Kusanagi, one of the imperial regalia.",
        repliesTo: [
          r("myth-huainanzi", "borrowing", "The Nihon shoki's opening borrows the Huainanzi's undivided beginning."),
          r("myth-pangu", "borrowing", "Its egg-like chaos comes from Xu Zheng's Sanwu liji, the source of the Pangu story."),
          r("myth-demeter-adonis", "parallel", "Izanagi loses Izanami by looking back, like Orpheus; no connection is shown."),
          r("myth-hittite", "parallel", "Susanoo's killing of the eight-headed serpent repeats the dragon-slayer pattern; no link is shown."),
        ],
      },
      {
        id: "myth-wuzhiqi",
        title: "Wuzhiqi and the Tang ape tales",
        author: "Li Gongzuo (attributed), Gu Yuedu jing",
        year: "c. 820",
        era: "middle-ages",
        universalEra: "early-medieval",
        tradition: "chinese",
        tagline: "Yu chains a monstrous water-ape under a mountain: a candidate ancestor of Sun Wukong.",
        summary:
          "A Tang tale describes Wuzhiqi, a water monster shaped like an ape, stronger than nine elephants, whom Yu the flood-tamer chained beneath a mountain. In the 1920s Lu Xun argued that Wukong descends from Wuzhiqi, while Hu Shi argued for the Indian Hanuman; the question remains open.",
        repliesTo: [
          r("myth-shan-hai-jing", "development", "A water monster in the manner of the Shan Hai Jing."),
          r("myth-gun-yu", "development", "Yu, the tamer of the flood, chains the ape under a mountain."),
        ],
      },
      {
        id: "myth-shahnameh",
        title: "Shahnameh (The Book of Kings)",
        author: "Ferdowsi",
        year: "1010",
        era: "middle-ages",
        tradition: "indo-iranian",
        tagline: "The Avestan Yima and serpent become Jamshid and the snake-shouldered tyrant Zahhak.",
        summary:
          "In some fifty thousand couplets of Persian, Ferdowsi tells the history of Iran's kings from creation to the Arab conquest. Yima becomes the glorious king Jamshid, and the serpent Aži Dahāka becomes Zahhak, a tyrant with snakes growing from his shoulders that must be fed human brains. Written under Islam, it preserved Persian language and memory.",
        repliesTo: [
          r("myth-avesta", "development", "Rewrites the Avesta's Yima and Aži Dahāka as kings of Iran's mythic past."),
        ],
      },
      {
        id: "myth-irish-welsh",
        title: "Lebor Gabála Érenn and the Mabinogion",
        author: "Irish and Welsh monastic scribes",
        year: "c. 1100 (Irish); Welsh tales c. 1050 – 1120",
        era: "middle-ages",
        tradition: "northern",
        tagline: "Celtic gods, preserved only by Christian scribes, recast as ancient kings and invaders.",
        summary:
          "The Book of the Taking of Ireland fits Ireland's past into Biblical history from Noah's flood onward, with successive invasions including the Tuatha Dé Danann, the old gods recast as a people. The Welsh tales later called the Mabinogion (manuscripts c. 1350–1410) preserve figures such as Rhiannon and Lleu. Both survive only through Christian scribes.",
        repliesTo: [
          r("myth-genesis", "borrowing", "Fits the Irish past into Biblical history, from the flood onward."),
          r("myth-pie", "inheritance", "Gods such as Lugh and Nuada go back to Celtic gods (Lugus, Nodons) with Indo-European roots."),
        ],
      },
      {
        id: "myth-edda",
        title: "The Prose Edda and the Poetic Edda",
        author: "Snorri Sturluson; the Codex Regius",
        year: "c. 1220 / c. 1270",
        era: "middle-ages",
        tradition: "northern",
        tagline: "Norse myth written down after conversion: Ymir, Odin on the tree, Thor and the serpent, Ragnarök.",
        summary:
          "Snorri Sturluson's handbook for poets (c. 1220) and the poems of the Codex Regius (c. 1270) record Norse myth two centuries after Iceland's conversion: the world made from the body of the giant Ymir, Odin hanging nine nights on the tree to win the runes, Thor fishing for the Midgard serpent, and Ragnarök. Snorri's Prologue explains the gods as men who came from Asia and Troy.",
        repliesTo: [
          r("myth-pie", "inheritance", "Thor against the serpent continues the dragon-slaying formula; Týr goes back to the Sky Father."),
          r("myth-tacitus", "development", "Gives voice to the Germanic gods Tacitus had described from outside."),
          r("myth-virgil-livy", "borrowing", "Snorri derives the gods from Troy, as Virgil derived the Romans."),
          r("myth-rigveda", "parallel", "Ymir's dismembered body becomes the world like Puruṣa's; Indo-European inheritance has been argued (Bruce Lincoln) but is not established."),
        ],
      },
      {
        id: "myth-samguk-yusa",
        title: "Samguk yusa: the Dangun myth (『三國遺事』)",
        author: "Iryeon",
        year: "c. 1281",
        era: "middle-ages",
        tradition: "japan-korea",
        tagline: "The son of heaven and a bear who became a woman found the first Korean kingdom.",
        summary:
          "Compiled by a Buddhist monk during the Mongol domination, the book records how Hwanung, son of the Lord of Heaven, descends to Mount Taebaek; a bear that endures twenty-one days in a cave eating only mugwort and garlic becomes a woman and bears him Dangun, who founds Gojoseon, traditionally in 2333 BC.",
        repliesToExternal: ["Korean founding traditions and Buddhist historiography under Mongol rule"],
        repliesTo: [
          r("myth-kojiki", "parallel", "Like the Kojiki, ties the founding of a kingdom to descent from heaven; no link is shown."),
        ],
      },

      // ── Reception: The Myths Come Back ──
      {
        id: "myth-journey-west",
        title: "Journey to the West (『西遊記』)",
        author: "Wu Cheng'en (attributed)",
        year: "1592",
        era: "reception",
        universalEra: "renaissance-reformation",
        tradition: "chinese",
        tagline: "Sun Wukong, born from a stone, wrecks the Heavenly Court and is pinned under a mountain by the Buddha.",
        summary:
          "The novel turns the monk Xuanzang's real pilgrimage to India (629–645) into an adventure. Sun Wukong is born from a stone, learns Daoist arts, eats the Queen Mother of the West's peaches of immortality, throws the celestial bureaucracy into chaos, and is trapped under a mountain by the Buddha for five hundred years before escorting the monk. He is the clearest case of a figure assembled from several lines: an Indian monkey hero (contested), the Tang water-ape, the stone birth, Daoist heaven and Buddhist pilgrimage.",
        repliesTo: [
          r("myth-indian-epics", "parallel", "Hanuman as a model for Wukong was proposed by Hu Shi and remains contested."),
          r("myth-wuzhiqi", "development", "The water-ape chained under a mountain is the other proposed ancestor."),
          r("myth-huainanzi", "development", "Takes the stone birth and the Queen Mother of the West's peaches from older Chinese myth."),
        ],
      },
      {
        id: "myth-grimm",
        title: "Deutsche Mythologie",
        author: "Jacob Grimm",
        year: "1835",
        era: "reception",
        universalEra: "revolution-idealism",
        tradition: "reception",
        tagline: "A German mythology reconstructed from folk custom and the Eddas.",
        summary:
          "After the fairy tales he collected with his brother Wilhelm (from 1812), Jacob Grimm reconstructed the religion of the ancient Germans from folk customs, place names, charms and the Norse Eddas. The book founded the scholarly study of Germanic myth and fed the Romantic nationalism that followed.",
        repliesTo: [
          r("myth-edda", "reception", "Reconstructs a German mythology largely from the Norse Eddas."),
          r("myth-tacitus", "reception", "Uses Tacitus's Germania as a cornerstone."),
        ],
      },
      {
        id: "myth-wagner",
        title: "Der Ring des Nibelungen",
        author: "Richard Wagner",
        year: "1876",
        era: "reception",
        universalEra: "radical-19c",
        tradition: "reception",
        tagline: "Norse myth becomes a national myth in four operas.",
        summary:
          "First performed complete at Bayreuth in 1876, the four operas tell of Wotan, the gold stolen from the Rhine, the ring that corrupts its owners, Siegfried and Brünnhilde, and the twilight of the gods. Wagner was openly antisemitic, and the Nazi regime later made Bayreuth and his works part of its own national myth.",
        repliesTo: [
          r("myth-edda", "reception", "Builds the cycle on the Eddas and the Völsunga saga, with the German Nibelungenlied."),
          r("myth-grimm", "reception", "Draws on Grimm's reconstruction of Germanic myth."),
        ],
      },
      {
        id: "myth-tolkien",
        title: "The Hobbit and The Lord of the Rings",
        author: "J. R. R. Tolkien",
        year: "1937 / 1954 – 1955",
        era: "reception",
        tradition: "reception",
        tagline: "An Oxford philologist builds a mythology from Beowulf and the Eddas.",
        summary:
          "A scholar of Old English and Old Norse, Tolkien took the names of Thorin's dwarves, and Gandalf's, from the list of dwarves in the Völuspá, and his dragon, barrow and ring motifs from Beowulf and the sagas. He rejected comparisons with Wagner's ring. His books became the template of modern fantasy.",
        repliesToExternal: ["Beowulf, on which he gave a famous lecture in 1936"],
        repliesTo: [
          r("myth-edda", "reception", "Takes the dwarf names, and Gandalf's, from the Völuspá."),
        ],
      },
      {
        id: "myth-marvel-thor",
        title: "Thor (Marvel Comics)",
        author: "Stan Lee, Larry Lieber and Jack Kirby",
        year: "1962",
        era: "reception",
        tradition: "reception",
        tagline: "The Norse gods become American superheroes.",
        summary:
          "Introduced in Journey into Mystery no. 83 (1962), Marvel's Thor turned the Eddic Thor, Odin and Loki into superheroes, and from 2011 the Marvel films carried them to a global audience that mostly knows Norse myth in this form.",
        repliesTo: [
          r("myth-edda", "reception", "Turns the Eddic gods into comic-book heroes."),
        ],
      },
      {
        id: "myth-wukong-reception",
        title: "Dragon Ball and Black Myth: Wukong",
        author: "Toriyama Akira (鳥山明); Game Science",
        year: "1984 / 2024",
        era: "reception",
        tradition: "reception",
        tagline: "The Monkey King in manga, anime and a global video game.",
        summary:
          "Toriyama's Dragon Ball began in 1984 as a loose retelling of Journey to the West, with the boy Son Goku (孫悟空) and his growing staff, and became one of the most influential manga and anime in the world. The Chinese studio Game Science's Black Myth: Wukong (2024), set after the novel, became one of the best-selling games of its year.",
        repliesTo: [
          r("myth-journey-west", "reception", "Both start from Journey to the West."),
        ],
      },
    ],
  });
})();

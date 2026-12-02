(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "occultism",
    name: "Occultism & Esotericism",
    shortName: "Occultism",
    color: "#6b21a8",
    soft: "#f3e8ff",
    subtitle:
      "Western esotericism as philosophy's shadow: from Pythagoras, Gnosis and Hermes through Kabbalah, Renaissance magic, Theosophy and Traditionalism, with East Asian parallels",
    emptyIntro:
      "Historians call it the 'rejected knowledge' of the West. Occultism keeps claiming a secret wisdom older than philosophy, and scholarship keeps disproving its history (Casaubon dating the Hermetica, the royal commission debunking Mesmer). Even so it keeps feeding the mainstream: Böhme to Hegel, Swedenborg to Kant, mesmerism to hypnosis, alchemy to Jung, and through Guénon, Evola and Schuon back to politics.",
    storageKeys: {
      books: "ptree_custom_books_v1:occultism",
      progress: "ptree_progress_v1:occultism",
    },
    traditions: [
      { id: "mystic-platonic", label: "Platonic, Gnostic & Mystical", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "hermetic", label: "Hermetic & Alchemical", color: "#b45309", soft: "#fef3c7" },
      { id: "kabbalah", label: "Kabbalah", color: "#0f766e", soft: "#ccfbf1" },
      { id: "magic", label: "Magic & Astrology", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "movements", label: "Societies & Movements", color: "#be123c", soft: "#ffe4e6" },
      { id: "critics", label: "Critics & Scholars", color: "#334155", soft: "#e2e8f0" },
      { id: "traditionalism", label: "Traditionalism", color: "#4d7c0f", soft: "#ecfccb" },
      { id: "east-asia", label: "East Asia", color: "#b91c1c", soft: "#fee2e2" },
    ],
    eras: [
      {
        id: "greek-roots",
        label: "Ancient Roots: Greece",
        period: "c. 530 – 360 BC",
        universalEra: "antiquity-roots",
      },
      {
        id: "late-antique",
        label: "Late Antiquity: Gnosis, Hermes & Theurgy",
        period: "2nd – 5th c. AD",
        universalEra: "classical-late",
      },
      {
        id: "jewish-islamic",
        label: "Jewish & Islamic Streams",
        period: "c. 3rd – 16th c.",
        universalEra: "medieval",
      },
      {
        id: "renaissance",
        label: "Renaissance Revival",
        period: "1463 – 1690s",
        universalEra: "renaissance-reformation",
      },
      {
        id: "enlightenment",
        label: "Enlightenment: Seers, Lodges & Magnetism",
        period: "1717 – 1784",
        universalEra: "early-modern",
      },
      {
        id: "occultism-19c",
        label: "19th-Century Occultism",
        period: "1848 – 1913",
        universalEra: "radical-19c",
      },
      {
        id: "twentieth",
        label: "The 20th Century: Traditionalists, Witches & the New Age",
        period: "1927 – 1980",
        universalEra: "twentieth-century",
      },
      {
        id: "east-asia",
        label: "East Asian Parallel",
        period: "c. 7th – 13th c.",
        universalEra: "medieval",
      },
      {
        id: "later",
        label: "Since 1990: Esotericism in the Academy",
        period: "1990 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "occ-pythagoreans",
      "occ-timaeus",
      "occ-hermetica",
      "occ-ficino",
      "occ-pico",
      "occ-agrippa",
      "occ-casaubon",
      "occ-levi",
      "occ-blavatsky",
      "occ-golden-dawn",
      "occ-guenon",
      "occ-yates",
    ],
    books: [
      // 1. Ancient roots: Greece
      {
        id: "occ-pythagoreans",
        title: "The Pythagorean Brotherhood: Sacred Number & Transmigration",
        author: "Pythagoras of Samos & his school",
        year: "c. 530 BC",
        era: "greek-roots",
        tradition: "mystic-platonic",
        tagline:
          "Numbers are sacred realities, souls migrate between bodies, and wisdom is kept inside a sworn brotherhood.",
        summary:
          "At Croton in southern Italy, Pythagoras founded a community bound by vows of silence, dietary rules and shared property. It taught that number and harmonic ratio are the hidden structure of the cosmos, and that the soul is immortal and reborn in new bodies (metempsychosis). Because the school kept its teachings secret and its founder wrote nothing, later traditions of hidden knowledge, from the Neoplatonists to Renaissance magi and Freemasons, could all claim Pythagoras as their ancestor.",
        repliesToExternal: ["Orphic mystery religion", "Homeric religion"],
        repliesTo: [],
      },
      {
        id: "occ-timaeus",
        title: "Timaeus",
        author: "Plato",
        year: "c. 360 BC",
        era: "greek-roots",
        tradition: "mystic-platonic",
        tagline:
          "A good craftsman-god (the demiurge) shapes the cosmos after eternal Forms and gives it a world soul.",
        summary:
          "Plato's only cosmological dialogue is voiced by Timaeus of Locri, a Pythagorean astronomer. It describes the demiurge ordering chaotic matter by mathematical proportion, a living world soul animating the heavens, and the human body as a small copy of the cosmos. Esotericists drew on this text more than on any other philosophical work: it supplied the world soul, the analogy of macrocosm and microcosm, and a ladder of beings between the divine and matter.",
        repliesTo: [
          {
            id: "occ-pythagoreans",
            note: "Builds the cosmos from Pythagorean number, harmony and geometric solids, spoken by a Pythagorean.",
          },
        ],
      },

      // 2. Late antiquity: Gnosis, Hermes & theurgy
      {
        id: "occ-gnostics",
        title: "Nag Hammadi Texts (Apocryphon of John, Gospel of Truth)",
        author: "Gnostic teachers (Valentinians, Sethians)",
        year: "2nd c. AD",
        era: "late-antique",
        tradition: "mystic-platonic",
        tagline:
          "The demiurge is ignorant or evil, the material world is a prison, and salvation comes through secret knowledge (gnōsis).",
        summary:
          "Gnostic Christians reversed the Timaeus. The craftsman of the world is not good but a blind, arrogant lesser god, and matter is a prison for sparks of divine light. Only those who receive gnōsis, knowledge of their true origin, can return to the true God beyond. The movement was known mainly through its opponents until 1945, when a buried library of Coptic codices was found at Nag Hammadi in Egypt.",
        repliesToExternal: ["Orthodox Christianity", "Genesis creation account"],
        repliesTo: [
          {
            id: "occ-timaeus",
            note: "Turns Plato's good craftsman into an ignorant or malicious demiurge who traps souls in matter.",
          },
        ],
      },
      {
        id: "occ-plotinus-gnostics",
        title: "Against the Gnostics (Ennead II.9)",
        author: "Plotinus",
        year: "c. 265 AD",
        era: "late-antique",
        tradition: "mystic-platonic",
        tagline:
          "The cosmos is beautiful, not a prison: despising the world insults the One that produced it.",
        summary:
          "Plotinus, himself a mystic who sought union with the One, wrote this treatise against Gnostics attending his circle in Rome. He argued that the world soul and the visible cosmos are a faithful image of the intelligible world, so contempt for them is ingratitude and bad philosophy, and that the Gnostics' private revelations and elaborate heavens add nothing to Plato. The attack marks the line later Platonists drew between philosophical mysticism and secret revelation.",
        repliesTo: [
          {
            id: "occ-gnostics",
            note: "Attacks the Gnostic contempt for the cosmos and their claim to a private revelation.",
          },
          {
            id: "occ-timaeus",
            note: "Defends Plato's good demiurge and beautiful world soul.",
          },
        ],
      },
      {
        id: "occ-hermetica",
        title: "Corpus Hermeticum (Poimandres) & Asclepius",
        author: "Attributed to Hermes Trismegistus",
        year: "2nd – 3rd c. AD",
        era: "late-antique",
        tradition: "hermetic",
        tagline:
          "The human mind is divine in origin and can ascend back to God through knowledge.",
        summary:
          "A collection of Greek dialogues written in Roman Egypt and attributed to 'thrice-great Hermes', a fusion of the Greek Hermes and the Egyptian Thoth. In the Poimandres, divine Mind reveals how the cosmos and humanity came forth and how the soul climbs back through the planetary spheres. The Latin Asclepius adds a famous passage on Egyptian priests animating statues with divine powers. 'Hermeticism' is named after these texts.",
        repliesToExternal: ["Egyptian temple religion", "Stoic cosmology"],
        repliesTo: [
          {
            id: "occ-timaeus",
            note: "Recasts Platonic cosmology (demiurge, world soul, planetary spheres) as revelation from an Egyptian sage.",
          },
        ],
      },
      {
        id: "occ-iamblichus",
        title: "On the Mysteries (De Mysteriis)",
        author: "Iamblichus of Chalcis",
        year: "c. 300 AD",
        era: "late-antique",
        tradition: "mystic-platonic",
        tagline:
          "Ritual (theurgy) unites the soul with the gods in a way that thinking alone never can.",
        summary:
          "Written under the persona of an Egyptian priest, Abamon, as a reply to Porphyry's Letter to Anebo, which had asked how rites and invocations could possibly move the gods. Iamblichus argues that the soul has descended wholly into the body, so reason alone cannot lift it: the gods themselves gave the symbols and rites through which they act. His defense of theurgy shaped later Neoplatonism, the Christian sacramental hierarchy of Pseudo-Dionysius, and Renaissance magic.",
        repliesToExternal: ["Porphyry, Letter to Anebo"],
        repliesTo: [
          {
            id: "occ-plotinus-gnostics",
            note: "Rejects Plotinus's view that part of the soul never descends and can reach the One by contemplation alone.",
          },
          {
            id: "occ-hermetica",
            note: "Appeals to the books of Hermes as Egyptian sacred lore behind the rites.",
          },
        ],
      },
      {
        id: "occ-ptolemy",
        title: "Tetrabiblos",
        author: "Claudius Ptolemy",
        year: "c. 150 AD",
        era: "late-antique",
        tradition: "magic",
        tagline:
          "Astrology made systematic: the heavens shape earthly affairs through natural physical influence.",
        summary:
          "The great astronomer of Alexandria wrote this four-book companion to his Almagest. Where the Almagest calculates where the planets are, the Tetrabiblos explains what they do to climate, nations, temperament and fortune, treating celestial influence as a natural force rather than a demonic or divine one. It remained the standard textbook of astrology in the Islamic world and Europe for some 1,500 years.",
        repliesToExternal: ["Babylonian astral omens", "Aristotle's physics of the heavens"],
        repliesTo: [
          {
            id: "occ-timaeus",
            note: "Grounds astrology in the Platonic picture of a living, ordered heaven that governs the world below.",
          },
        ],
      },
      {
        id: "occ-augustine-demons",
        title: "City of God, Books 8–10",
        author: "Augustine of Hippo",
        year: "c. 417",
        era: "late-antique",
        tradition: "critics",
        tagline:
          "The wonders of Hermes and the pagan theurgists are the work of demons, not gods.",
        summary:
          "In the middle of his great apology Augustine turns from Rome's politics to its religion. He quotes the Asclepius passage on animating statues and condemns it as demon worship, and he rejects Porphyry's hope that theurgic rites could purify the soul: only Christ, the one true mediator, can. For roughly a thousand years this verdict fixed the Church's position on magic and divination.",
        repliesTo: [
          {
            id: "occ-hermetica",
            note: "Quotes and condemns the Asclepius on Egyptian priests animating statues.",
          },
          {
            id: "occ-iamblichus",
            note: "Rejects the Neoplatonic theurgy Porphyry had debated: rites cannot purify the soul.",
          },
        ],
      },

      // 3. Jewish and Islamic streams
      {
        id: "occ-sefer-yetzirah",
        title: "Sefer Yetzirah (Book of Creation)",
        author: "Anonymous (traditionally ascribed to Abraham)",
        year: "c. 3rd – 6th c.",
        era: "jewish-islamic",
        universalEra: "classical-late",
        tradition: "kabbalah",
        tagline:
          "God created the world through the 22 letters of the Hebrew alphabet and 10 primordial numbers (sefirot).",
        summary:
          "A short, enigmatic Hebrew text that describes creation as God engraving and combining the letters of the alphabet together with ten sefirot, here meaning primordial numbers or dimensions of space. Its letter-mysticism, and the very word sefirot, became the foundation on which medieval Kabbalah was built.",
        repliesToExternal: ["Genesis 1: creation by divine speech", "Pythagorean number speculation"],
        repliesTo: [],
      },
      {
        id: "occ-zohar",
        title: "Zohar (The Book of Splendor)",
        author: "Moses de León (attributed to Shimon bar Yochai)",
        year: "c. 1280s",
        era: "jewish-islamic",
        tradition: "kabbalah",
        tagline:
          "God's hidden infinity (Ein Sof) flows into creation through ten sefirot, divine attributes linked in a living structure.",
        summary:
          "Written in Castile in an archaic Aramaic and presented as the teachings of a second-century rabbi, the Zohar is a vast mystical commentary on the Torah. It turns the sefirot into ten aspects of God (Wisdom, Understanding, Mercy, Judgment, Beauty, the feminine Shekhinah and others) whose harmony human deeds can strengthen or disturb. It became the central text of Kabbalah.",
        repliesToExternal: ["Rabbinic Torah commentary"],
        repliesTo: [
          {
            id: "occ-sefer-yetzirah",
            note: "Turns the Sefer Yetzirah's ten numbers into ten living attributes of God.",
          },
        ],
      },
      {
        id: "occ-luria",
        title: "Lurianic Kabbalah (recorded in Etz Chaim)",
        author: "Isaac Luria (via Hayyim Vital)",
        year: "1569 – 1572",
        era: "jewish-islamic",
        universalEra: "renaissance-reformation",
        tradition: "kabbalah",
        tagline:
          "God withdrew to make room for the world (tzimtzum), the divine vessels shattered, and humans repair the world (tikkun).",
        summary:
          "In Safed, in the Galilee, two generations after the expulsion of the Jews from Spain, Luria taught a new myth of creation that his disciple Hayyim Vital wrote down. The infinite God first contracts himself; the light poured into vessels that shattered, scattering holy sparks into exile among the husks of evil. Every commandment performed with right intention lifts sparks and helps mend the cosmos. It reshaped later Jewish mysticism, messianism and Hasidism.",
        repliesTo: [
          {
            id: "occ-zohar",
            note: "Reworks the Zohar's sefirot into a drama of contraction, shattering and repair.",
          },
        ],
      },
      {
        id: "occ-arabic-alchemy",
        title: "The Jabirian Corpus, the Emerald Tablet & the Picatrix",
        author: "Jābir ibn Ḥayyān (attributed) & Arabic Hermetists",
        year: "8th – 11th c.",
        era: "jewish-islamic",
        universalEra: "early-medieval",
        tradition: "hermetic",
        tagline:
          "'As above, so below': Arabic alchemy and astral magic, later Europe's manuals of transmutation and talismans.",
        summary:
          "The large body of works under Jābir's name treated metals as compounds of sulphur and mercury, with balance and number as the key to transmuting them. The Emerald Tablet, a terse Hermetic text first known in Arabic, gives the maxim that what is above corresponds to what is below. The Picatrix (Ghāyat al-Ḥakīm, 10th–11th c.) compiled astral magic for making talismans; translated at the court of Alfonso X of Castile, it became Europe's manual of image magic.",
        repliesTo: [
          {
            id: "occ-hermetica",
            note: "Carries the legend of Hermes into Arabic and adds the Emerald Tablet's 'as above, so below'.",
          },
          {
            id: "occ-ptolemy",
            note: "Builds talismanic magic on Ptolemaic astrology's planetary influences.",
          },
        ],
      },

      // 4. Renaissance revival
      {
        id: "occ-ficino",
        title: "Pimander (Latin Corpus Hermeticum) & Three Books on Life",
        author: "Marsilio Ficino",
        year: "1463 / 1489",
        era: "renaissance",
        tradition: "hermetic",
        tagline:
          "Hermes before Plato: a Christian 'natural magic' that draws down celestial influences through music, images and spirit.",
        summary:
          "When a manuscript of the Hermetica reached Florence, Cosimo de' Medici had Ficino set Plato aside and translate it first, because Hermes was believed to be older than Moses, the head of an 'ancient theology' (prisca theologia) leading to Christ. In De vita (1489) Ficino developed a natural magic: the world spirit carries planetary influences, which the scholar can attract with music, scents and images to cure melancholy. He made Hermeticism respectable in Renaissance Christianity.",
        repliesTo: [
          {
            id: "occ-hermetica",
            note: "Translates the Hermetica first, believing Hermes predates Moses and Plato.",
          },
          {
            id: "occ-arabic-alchemy",
            note: "Adapts the Picatrix's talismanic astrology into a cautious natural magic.",
          },
          {
            id: "occ-augustine-demons",
            note: "Insists his magic works through natural cosmic spirit, not the demons Augustine condemned.",
          },
        ],
      },
      {
        id: "occ-pico",
        title: "900 Theses (Conclusiones)",
        author: "Giovanni Pico della Mirandola",
        year: "1486",
        era: "renaissance",
        tradition: "kabbalah",
        tagline:
          "Magic and Kabbalah prove the divinity of Christ: the beginning of Christian Kabbalah.",
        summary:
          "The 23-year-old Pico proposed to defend 900 theses drawn from every philosophy and religion in a public debate in Rome, with the Oration on the Dignity of Man as his opening speech. One of them: no science gives more certainty of Christ's divinity than magic and Kabbalah. Pope Innocent VIII condemned thirteen theses and the debate never took place, but Pico had launched Christian Kabbalah and the idea of one concordant wisdom behind all traditions.",
        repliesTo: [
          {
            id: "occ-ficino",
            note: "Extends Ficino's ancient theology to include Jewish Kabbalah.",
          },
          {
            id: "occ-zohar",
            note: "Reads the Kabbalistic sefirot and letter-mysticism as hidden Christian truth.",
          },
        ],
      },
      {
        id: "occ-agrippa",
        title: "Three Books of Occult Philosophy",
        author: "Heinrich Cornelius Agrippa",
        year: "1533",
        era: "renaissance",
        tradition: "magic",
        tagline:
          "The encyclopedia of Renaissance magic: natural, celestial and ceremonial magic in three ascending worlds.",
        summary:
          "Agrippa organized all of Renaissance magic into one system. Book I covers the elemental world (occult virtues, sympathies), Book II the celestial (number, harmony, astrology, talismans), and Book III the divine (Kabbalah, angels, sacred names, ceremonial magic). Between drafting it around 1510 and publishing it he wrote On the Uncertainty and Vanity of the Sciences (1526), a skeptical attack on all learning, magic included.",
        repliesTo: [
          {
            id: "occ-ficino",
            note: "Systematizes Ficino's natural and astral magic.",
          },
          {
            id: "occ-pico",
            note: "Builds Pico's Christian Kabbalah into ceremonial magic.",
          },
        ],
      },
      {
        id: "occ-paracelsus",
        title: "Paragranum & Opus Paramirum",
        author: "Paracelsus (Theophrastus von Hohenheim)",
        year: "1530 – 1531",
        era: "renaissance",
        tradition: "hermetic",
        tagline:
          "Alchemy becomes medicine: disease is chemical, and the human body is a small copy of the cosmos.",
        summary:
          "The Swiss physician publicly burned a copy of Avicenna's Canon and attacked Galen's doctrine of the four humors. He taught that illnesses have specific chemical causes and need specific mineral remedies, that each person is a microcosm of heaven and earth, and that salt, sulphur and mercury are the three principles of matter. His chemical medicine fed both modern pharmacology and later Hermetic mysticism.",
        repliesToExternal: ["Galen's humoral medicine", "Avicenna's Canon of Medicine"],
        repliesTo: [
          {
            id: "occ-arabic-alchemy",
            note: "Turns Jabirian sulphur–mercury alchemy into chemical medicine, adding salt as a third principle.",
          },
        ],
      },
      {
        id: "occ-bruno",
        title: "On the Infinite Universe and Worlds & The Expulsion of the Triumphant Beast",
        author: "Giordano Bruno",
        year: "1584",
        era: "renaissance",
        tradition: "hermetic",
        tagline:
          "Hermeticism becomes cosmology: an infinite universe of countless worlds, animated by a divine world soul.",
        summary:
          "The former Dominican fused Copernicus's sun-centred system with Hermetic and Neoplatonic ideas, arguing that an infinite God must produce an infinite universe of inhabited worlds, all animated by a world soul. He presented the Egyptian religion of the Hermetica as a truer wisdom than Christianity. The Roman Inquisition burned him in the Campo de' Fiori in 1600.",
        repliesToExternal: ["Copernicus, On the Revolutions (1543)", "Aristotle's finite cosmos"],
        repliesTo: [
          {
            id: "occ-ficino",
            note: "Radicalizes Ficino's Hermetic revival into a religion of Egypt.",
          },
          {
            id: "occ-agrippa",
            note: "Draws his magic of images and memory from Agrippa's system.",
          },
        ],
      },
      {
        id: "occ-dee",
        title: "Monas Hieroglyphica & the Angelic Diaries",
        author: "John Dee",
        year: "1564 / 1582 – 1589",
        era: "renaissance",
        tradition: "magic",
        tagline:
          "An Elizabethan mathematician seeks angelic knowledge and records 'Enochian', a supposed language of angels.",
        summary:
          "Dee was a leading English mathematician, adviser to navigators and astrologer to Elizabeth I. His Monas Hieroglyphica (1564) compressed cosmos and alchemy into a single symbol. From 1582, working with the scryer Edward Kelley, he recorded conversations with angels who dictated tables and calls in 'Enochian'. The diaries, published in 1659 to discredit him, later became central to the Golden Dawn's magic.",
        repliesTo: [
          {
            id: "occ-agrippa",
            note: "Pushes Agrippa's third, ceremonial book toward direct communication with angels.",
          },
        ],
      },
      {
        id: "occ-casaubon",
        title: "De rebus sacris et ecclesiasticis exercitationes XVI",
        author: "Isaac Casaubon",
        year: "1614",
        era: "renaissance",
        tradition: "critics",
        tagline:
          "Philology dates the Hermetica after Christ, ending the belief that Hermes was an ancient Egyptian sage.",
        summary:
          "In a critique of the Catholic historian Baronius, the Huguenot scholar showed from vocabulary, style and borrowed Christian and Platonic ideas that the Corpus Hermeticum was written in the Christian era, not in pharaonic Egypt before Moses. The 'ancient theology' that had made Hermes a prophet of Christ never fully recovered, even though Hermetic thought itself lived on.",
        repliesTo: [
          {
            id: "occ-hermetica",
            note: "Proves the Hermetica were written after Christ, not in ancient Egypt.",
          },
          {
            id: "occ-ficino",
            note: "Undercuts the Renaissance belief that Hermes was older than Moses.",
          },
        ],
      },
      {
        id: "occ-rosicrucians",
        title: "Fama Fraternitatis & Confessio Fraternitatis",
        author: "Anonymous (Tübingen circle of Johann Valentin Andreae)",
        year: "1614 – 1616",
        era: "renaissance",
        tradition: "movements",
        tagline:
          "Manifestos announce a secret brotherhood of sages who will reform knowledge, religion and society.",
        summary:
          "These anonymous German pamphlets told of Christian Rosenkreutz, a medieval adept whose tomb had been opened, and invited the learned to join his invisible fraternity in a general reformation of the whole world. No such order could be found, but the manifestos set off a European controversy: the English physician Robert Fludd defended them, while Kepler and Marin Mersenne attacked Fludd's mystical science.",
        repliesTo: [
          {
            id: "occ-paracelsus",
            note: "Proclaims a Paracelsian reform of medicine and of all knowledge.",
          },
          {
            id: "occ-dee",
            note: "The Chymical Wedding (1616) carries the symbol of Dee's Monas Hieroglyphica.",
          },
        ],
      },
      {
        id: "occ-bohme",
        title: "Aurora & Mysterium Magnum",
        author: "Jakob Böhme",
        year: "1612 – 1623",
        era: "renaissance",
        tradition: "mystic-platonic",
        tagline:
          "God emerges from a groundless abyss (Ungrund) through inner conflict: the source of German speculative mysticism.",
        summary:
          "A shoemaker from Görlitz, Böhme described visions in which God begins as a groundless Ungrund and comes to reveal himself through the tension of opposites, wrath and love, darkness and light. Evil belongs to this process of divine self-manifestation. Through Franz von Baader his ideas passed into German Idealism: Schelling built on them in his essay on human freedom, and Hegel called Böhme the first German philosopher.",
        repliesToExternal: ["Lutheran orthodoxy"],
        repliesTo: [
          {
            id: "occ-paracelsus",
            note: "Takes Paracelsian salt, sulphur and mercury as stages of God's self-birth.",
          },
        ],
      },
      {
        id: "occ-newton",
        title: "Alchemical Manuscripts & Observations upon the Prophecies",
        author: "Isaac Newton",
        year: "1669 – 1690s",
        era: "renaissance",
        universalEra: "early-modern",
        tradition: "hermetic",
        tagline:
          "The founder of modern physics spent more time on alchemy and biblical prophecy than on physics.",
        summary:
          "Newton left about a million words on alchemy, including his own translation of and commentary on the Emerald Tablet, and more still on biblical chronology and prophecy. After buying a large part of these papers at auction in 1936, John Maynard Keynes concluded that Newton was not the first of the age of reason but 'the last of the magicians'. Historians now treat his alchemy and his physics as parts of one search for the hidden forces God placed in nature.",
        repliesTo: [
          {
            id: "occ-arabic-alchemy",
            note: "Translated and annotated the Emerald Tablet.",
          },
        ],
      },

      // 5. Enlightenment
      {
        id: "occ-swedenborg",
        title: "Arcana Coelestia & Heaven and Hell",
        author: "Emanuel Swedenborg",
        year: "1749 – 1758",
        era: "enlightenment",
        tradition: "mystic-platonic",
        tagline:
          "A scientist reports conversations with angels and teaches the 'correspondence' of spiritual and natural worlds.",
        summary:
          "Swedenborg was an accomplished Swedish mining engineer and natural philosopher until a crisis in 1744–45, after which he said the Lord had opened his sight to the spiritual world. In the Arcana Coelestia and Heaven and Hell he mapped heaven, hell and the afterlife in detail and taught that every natural thing corresponds to a spiritual reality. Reports of his clairvoyance, such as seeing a Stockholm fire from Gothenburg in 1759, made him famous across Europe.",
        repliesToExternal: ["Cartesian mechanism", "Lutheran orthodoxy"],
        repliesTo: [],
      },
      {
        id: "occ-kant-dreams",
        title: "Dreams of a Spirit-Seer, Elucidated by Dreams of Metaphysics",
        author: "Immanuel Kant",
        year: "1766",
        era: "enlightenment",
        tradition: "critics",
        tagline:
          "Visions of spirits and the metaphysics of the schools are equally beyond the limits of possible experience.",
        summary:
          "Kant paid for Swedenborg's eight-volume Arcana and found it full of nonsense. His ironic reply sets Swedenborg's spirit-seeing beside the rationalist metaphysics of Leibniz and Wolff: both build worlds that experience can never check. Working out why such claims cannot count as knowledge pushed Kant toward the limits of reason he drew fifteen years later in the Critique of Pure Reason.",
        repliesTo: [
          {
            id: "occ-swedenborg",
            note: "Examines Swedenborg's visions and concludes they cannot count as knowledge.",
          },
        ],
      },
      {
        id: "occ-freemasonry",
        title: "The Constitutions of the Free-Masons & Martinism",
        author: "Grand Lodge of London; Martinez de Pasqually & Louis-Claude de Saint-Martin",
        year: "1717 / 1723 – 1790s",
        era: "enlightenment",
        tradition: "movements",
        tagline:
          "Initiatic brotherhoods: the social structure that carried esotericism through the age of reason.",
        summary:
          "The founding of the Grand Lodge of London in 1717 and Anderson's Constitutions (1723) turned stonemasons' guild lore into a network of lodges with secret initiations, symbolic degrees and a moral, deist vocabulary. 'High degree' systems soon added Rosicrucian, Templar and Kabbalistic layers. In France, Martinez de Pasqually's Élus Coëns and Saint-Martin's Martinism taught a Christian theurgy of the soul's reintegration with God.",
        repliesTo: [
          {
            id: "occ-rosicrucians",
            note: "Absorbs the Rosicrucian dream of a secret fraternity into its higher degrees.",
          },
        ],
      },
      {
        id: "occ-mesmer",
        title: "Mémoire sur la découverte du magnétisme animal",
        author: "Franz Anton Mesmer",
        year: "1779 / 1784",
        era: "enlightenment",
        universalEra: "revolution-idealism",
        tradition: "movements",
        tagline:
          "An invisible magnetic fluid heals the body: debunked by a royal commission, but the root of hypnosis.",
        summary:
          "Mesmer claimed that a universal fluid flows through all bodies, that blockages cause illness, and that a magnetizer can cure them with passes of the hands, producing dramatic 'crises' in patients. In 1784 a French royal commission that included Benjamin Franklin and Antoine Lavoisier tested the claims and put the effects down to imagination. Yet his followers discovered the trance of 'magnetic sleep', the root of hypnosis and of later occult ideas of subtle forces.",
        repliesToExternal: ["Newton's universal gravitation"],
        repliesTo: [
          {
            id: "occ-paracelsus",
            note: "Revives the Paracelsian tradition of magnetic cures and planetary influence on the body.",
          },
        ],
      },

      // 6. 19th-century occultism
      {
        id: "occ-levi",
        title: "Dogme et rituel de la haute magie",
        author: "Éliphas Lévi (Alphonse-Louis Constant)",
        year: "1854 – 1856",
        era: "occultism-19c",
        tradition: "magic",
        tagline:
          "Modern occultism is born: magic as a science of the 'astral light', with the Tarot keyed to Kabbalah.",
        summary:
          "A former seminarian and radical socialist, Constant reinvented himself as Éliphas Lévi and presented magic as a hidden science that Enlightenment rationalism had suppressed. He called the universal agent of magic the 'astral light', a reworking of Mesmer's fluid, and matched the 22 Tarot trumps to the 22 Hebrew letters. Much of modern occult vocabulary spread from his books.",
        repliesToExternal: ["Enlightenment rationalism"],
        repliesTo: [
          {
            id: "occ-mesmer",
            note: "Recasts Mesmer's magnetic fluid as the 'astral light' wielded by the magus.",
          },
          {
            id: "occ-agrippa",
            note: "Revives Renaissance ceremonial magic as a rational hidden science.",
          },
          {
            id: "occ-sefer-yetzirah",
            note: "Keys the 22 Tarot trumps to the 22 Hebrew letters of the Sefer Yetzirah.",
          },
        ],
      },
      {
        id: "occ-spiritualism",
        title: "The Hydesville Rappings & the Spiritualist Movement",
        author: "The Fox sisters, Andrew Jackson Davis & others",
        year: "1848",
        era: "occultism-19c",
        tradition: "movements",
        tagline:
          "Talking with the dead becomes a mass movement of séances, mediums and table-rapping.",
        summary:
          "In Hydesville, New York, the young Kate and Margaret Fox claimed to communicate with a spirit through knocking sounds. Within a decade séances spread across America and Europe, promising empirical proof of survival after death. Spiritualism drew on Swedenborg's spirit world and on mesmeric trance. In 1888 Margaret confessed to producing the raps by cracking her toe joints, though she later recanted.",
        repliesTo: [
          {
            id: "occ-swedenborg",
            note: "Turns Swedenborg's visionary spirit world into public séances.",
          },
          {
            id: "occ-mesmer",
            note: "Uses the mesmeric trance as the medium's state.",
          },
        ],
      },
      {
        id: "occ-blavatsky",
        title: "The Secret Doctrine",
        author: "Helena Petrovna Blavatsky",
        year: "1888",
        era: "occultism-19c",
        tradition: "movements",
        tagline:
          "One ancient wisdom behind all religions: Theosophy brings Hindu and Buddhist ideas into Western esotericism.",
        summary:
          "Co-founder of the Theosophical Society (New York, 1875), Blavatsky claimed to transmit the teachings of hidden Masters in Tibet. The Secret Doctrine sets a vast spiritual evolution of cosmic cycles and 'root races' against Darwin's materialist evolution, and dismisses the séance spirits of Spiritualism as empty astral shells. With the society's move to Adyar, India, and its adoption of karma and reincarnation, Theosophy carried Hindu and Buddhist ideas into the West.",
        repliesToExternal: ["Darwin, On the Origin of Species", "Scientific materialism"],
        repliesTo: [
          {
            id: "occ-spiritualism",
            note: "Dismisses séance 'spirits' as astral shells and claims a higher, Eastern wisdom.",
          },
          {
            id: "occ-levi",
            note: "Draws heavily on Lévi's occult vocabulary and his astral light.",
          },
        ],
      },
      {
        id: "occ-golden-dawn",
        title: "Hermetic Order of the Golden Dawn: Rituals & Knowledge Lectures",
        author: "W. W. Westcott, S. L. MacGregor Mathers & W. R. Woodman",
        year: "1888",
        era: "occultism-19c",
        tradition: "magic",
        tagline:
          "Lévi, Kabbalah, Tarot, astrology, Enochian and Egyptian imagery fused into one system of ritual initiation.",
        summary:
          "Founded in London by three Freemasons on the basis of a mysterious cipher manuscript, the Golden Dawn ranked initiates in grades mapped onto the Kabbalistic Tree of Life. Its curriculum combined Lévi's Tarot attributions, astrology, geomancy, Dee's Enochian system and Egyptian god-forms, with an inner Rosicrucian order for practical magic. Members included W. B. Yeats and Aleister Crowley, and it set the template for most modern Western ritual magic.",
        repliesTo: [
          {
            id: "occ-levi",
            note: "Builds its Tarot and Kabbalah system on Lévi's correspondences.",
          },
          {
            id: "occ-freemasonry",
            note: "Founded by Freemasons on the model of Masonic grades and initiations.",
          },
          {
            id: "occ-dee",
            note: "Revives Dee's Enochian angel magic as its highest practical work.",
          },
          {
            id: "occ-blavatsky",
            note: "Offers a Western, Kabbalistic path beside Theosophy's turn to the East.",
          },
        ],
      },
      {
        id: "occ-crowley",
        title: "The Book of the Law (Liber AL vel Legis)",
        author: "Aleister Crowley",
        year: "1904",
        era: "occultism-19c",
        universalEra: "twentieth-century",
        tradition: "magic",
        tagline:
          "Thelema: 'Do what thou wilt shall be the whole of the Law', a new aeon replacing Christian morality.",
        summary:
          "In Cairo, Crowley said a being named Aiwass dictated this short text to him over three days. It announces the end of the Christian 'Aeon of Osiris' and the dawn of the 'Aeon of Horus', in which each person must find and do their True Will. A former Golden Dawn initiate who had fallen out with its leaders, Crowley built his religion of Thelema on its ritual system, in a strongly Nietzschean spirit of self-overcoming and revaluation of values.",
        repliesToExternal: ["Christian morality"],
        repliesTo: [
          {
            id: "occ-golden-dawn",
            note: "Breaks with the Golden Dawn and reorganizes its magic around a new law.",
          },
        ],
      },
      {
        id: "occ-steiner",
        title: "Theosophy (1904) & the Anthroposophical Society",
        author: "Rudolf Steiner",
        year: "1904 – 1913",
        era: "occultism-19c",
        universalEra: "twentieth-century",
        tradition: "movements",
        tagline:
          "A Christ-centred 'spiritual science' that split from Theosophy over its Eastern turn and drew on Goethe.",
        summary:
          "A Goethe scholar who became head of the German section of the Theosophical Society, Steiner broke away in 1912–13 when Annie Besant's circle proclaimed the young Jiddu Krishnamurti the coming World Teacher. His Anthroposophy puts the Christ event at the centre of cosmic evolution and presents clairvoyant research as a 'spiritual science' modelled on Goethe's way of seeing nature. Waldorf schools, biodynamic farming and anthroposophic medicine grew out of it.",
        repliesToExternal: ["Goethe's science of nature"],
        repliesTo: [
          {
            id: "occ-blavatsky",
            note: "Leaves Theosophy over its Eastern turn and returns to Christianity and Goethe.",
          },
        ],
      },
      {
        id: "occ-gurdjieff",
        title: "The Fourth Way (In Search of the Miraculous)",
        author: "G. I. Gurdjieff & P. D. Ouspensky",
        year: "1915 – 1949",
        era: "occultism-19c",
        universalEra: "twentieth-century",
        tradition: "movements",
        tagline:
          "Humans are machines asleep; only conscious, intentional work on oneself can wake them up.",
        summary:
          "Gurdjieff, an Armenian-Greek teacher who said he had learned from hidden brotherhoods in Central Asia, taught that ordinary people live mechanically, in a waking sleep, without a unified self. Instead of the paths of the fakir, monk or yogi, his 'Fourth Way' works in ordinary life through self-observation, sacred dances and deliberate effort. Ouspensky, who met him in Moscow in 1915, set out the system in In Search of the Miraculous (published 1949).",
        repliesTo: [
          {
            id: "occ-blavatsky",
            note: "Ouspensky came from Theosophical circles; the Fourth Way replaces doctrine about hidden Masters with practical work on oneself.",
          },
        ],
      },

      // 7. 20th century: critics and scholars
      {
        id: "occ-guenon",
        title: "The Crisis of the Modern World",
        author: "René Guénon",
        year: "1927",
        era: "twentieth",
        tradition: "traditionalism",
        tagline:
          "One primordial Tradition lies behind all true religions, and the modern West has lost it.",
        summary:
          "Guénon had passed through French occultist and Martinist circles before turning on them: Theosophy: History of a Pseudo-Religion (1921) and The Spiritist Error (1923) dismissed modern occultism as a counterfeit of real tradition. The Crisis of the Modern World argues that the West, since the Renaissance, has sunk into materialism, individualism and the rule of quantity, cutting itself off from a primordial metaphysical Tradition best preserved in Hindu Vedanta and Islamic Sufism. He moved to Cairo in 1930 and lived as a Muslim. This is the root of Traditionalism.",
        repliesToExternal: ["Modernity and the idea of progress"],
        repliesTo: [
          {
            id: "occ-blavatsky",
            note: "Attacks Theosophy as a 'pseudo-religion' that distorts Eastern doctrine.",
          },
          {
            id: "occ-spiritualism",
            note: "Dismisses Spiritism in The Spiritist Error (1923).",
          },
        ],
      },
      {
        id: "occ-evola",
        title: "Revolt Against the Modern World",
        author: "Julius Evola",
        year: "1934",
        era: "twentieth",
        tradition: "traditionalism",
        tagline:
          "A darker Guénon: an aristocratic, warrior 'Tradition' set against democracy, equality and the modern world.",
        summary:
          "Evola, an Italian painter, mountaineer and esotericist, took over Guénon's framework but put the warrior and royal caste above Guénon's contemplative priesthood. Revolt describes a primordial, solar and hierarchical civilization degenerating into the modern 'dark age' (Kali Yuga) of democracy, materialism and mass society. He sought influence within Italian Fascism and later Nazi circles while criticizing both from the right, and he remains influential on the far right today.",
        repliesTo: [
          {
            id: "occ-guenon",
            note: "Adopts Guénon's Tradition but ranks the warrior above the priest.",
          },
        ],
      },
      {
        id: "occ-schuon",
        title: "The Transcendent Unity of Religions",
        author: "Frithjof Schuon",
        year: "1948",
        era: "twentieth",
        tradition: "traditionalism",
        tagline:
          "All revealed religions share one esoteric core: perennialism, lived through a Sufi order.",
        summary:
          "A Swiss-German follower of Guénon, Schuon was initiated into the Alawiyya Sufi order in Algeria in 1932 and led his own branch (later called the Maryamiyya) from Lausanne and, after 1980, Bloomington, Indiana. He taught that religions differ in outward form but meet in a single esoteric truth. This is the Olavo de Carvalho connection: the Brazilian polemicist belonged to Schuon's order in the 1980s before breaking away, and Traditionalism remained a root of his thought.",
        repliesTo: [
          {
            id: "occ-guenon",
            note: "Continues Guénon's perennialism, but as the head of a working Sufi order.",
          },
        ],
      },
      {
        id: "occ-jung",
        title: "Psychology and Alchemy",
        author: "Carl Gustav Jung",
        year: "1944",
        era: "twentieth",
        tradition: "hermetic",
        tagline:
          "Alchemy wasn't failed chemistry but a map of the psyche's journey toward wholeness.",
        summary:
          "After breaking with Freud in 1913, Jung developed a psychology of the collective unconscious and its archetypes. Comparing his patients' dreams with the images in Renaissance alchemical treatises, he argued that the alchemists had projected the process of individuation onto their retorts: the great work of turning lead into gold is the integration of the self. Much of Jung's symbolism came from Gnostic, Hermetic and alchemical sources, and his books fed the 20th-century revival of interest in them.",
        repliesToExternal: ["Freud's psychoanalysis"],
        repliesTo: [
          {
            id: "occ-paracelsus",
            note: "Wrote on Paracelsus and reads alchemy's operations as stages of the psyche.",
          },
          {
            id: "occ-gnostics",
            note: "Treats the Gnostics as early explorers of the unconscious.",
          },
        ],
      },
      {
        id: "occ-yates",
        title: "Giordano Bruno and the Hermetic Tradition",
        author: "Frances A. Yates",
        year: "1964",
        era: "twentieth",
        tradition: "critics",
        tagline:
          "Hermetic magic helped prepare the Scientific Revolution: the founding book of esotericism as an academic field.",
        summary:
          "Working at the Warburg Institute in London, Yates traced the Renaissance Hermetic tradition from Ficino and Pico through Agrippa to Bruno, whom she read as a Hermetic magus rather than a martyr of modern science. Her thesis that Hermeticism's active, operative attitude toward nature helped prepare the Scientific Revolution was much criticized, but it made the subject respectable. Antoine Faivre and Wouter Hanegraaff built on it to establish Western esotericism as a university field.",
        repliesTo: [
          {
            id: "occ-bruno",
            note: "Reinterprets Bruno as a Hermetic magus rather than a scientific martyr.",
          },
          {
            id: "occ-casaubon",
            note: "Takes Casaubon's 1614 dating as the end point of the Renaissance Hermetic tradition.",
          },
        ],
      },

      // 8. East Asian parallel: the esoteric never pushed out of the mainstream
      {
        id: "occ-neidan",
        title: "Neidan (Internal Alchemy): the Zhong–Lü Texts & Wuzhen pian",
        author: "Daoist adepts (Zhongli Quan, Lü Dongbin, Zhang Boduan)",
        year: "c. 8th – 11th c.",
        era: "east-asia",
        tradition: "east-asia",
        tagline:
          "The furnace is the body: Daoist alchemy turns inward, refining essence, breath and spirit into an immortal embryo.",
        summary:
          "After several Tang emperors died from elixirs of mercury and lead, Daoists turned the language of laboratory alchemy (waidan) inward. In neidan the body is the furnace and cauldron, and meditation and breathing refine essence (jing), vital energy (qi) and spirit (shen) into an 'immortal embryo'. Zhang Boduan's Wuzhen pian (1075) became its classic. Unlike alchemy in the West, it was never pushed outside mainstream religion.",
        repliesToExternal: ["Laboratory elixir alchemy (waidan)"],
        repliesTo: [],
      },
      {
        id: "occ-onmyodo",
        title: "Onmyōdō (The Way of Yin and Yang)",
        author: "Abe no Seimei & the Bureau of Yin-Yang (Onmyōryō)",
        year: "c. 10th – 11th c.",
        era: "east-asia",
        tradition: "east-asia",
        tagline:
          "Yin–yang divination, calendars and ritual protection as an official office of the Japanese court.",
        summary:
          "Chinese yin–yang and five-phase cosmology reached Japan with Buddhism and was institutionalized in the court's Bureau of Yin-Yang (Onmyōryō) in the 7th century. Its diviners read omens, made calendars, chose auspicious directions and performed rites against malevolent spirits; Abe no Seimei (921–1005) became its legendary master. Its taboos on directions and days shaped Heian court life: an esoteric art that served the state instead of opposing it.",
        repliesToExternal: ["Chinese yin–yang and five-phase cosmology"],
        repliesTo: [],
      },
      {
        id: "occ-shugendo",
        title: "Shugendō (Mountain Asceticism)",
        author: "En no Gyōja (legendary founder) & the yamabushi",
        year: "7th c. – Kamakura period",
        era: "east-asia",
        tradition: "east-asia",
        tagline:
          "Mountain ascetics fuse kami worship, esoteric Buddhism and Daoist practice to gain spiritual power.",
        summary:
          "Shugendō traces itself to the 7th-century wonder-worker En no Gyōja and took organized form in the Heian and Kamakura periods. Its yamabushi ('those who lie in the mountains') undergo austerities on sacred peaks such as Ōmine and Haguro, including fasting, cold-water purification and ritual mountain walks, to gain powers of healing and exorcism. It fused native mountain cults with the ritual of Shingon and Tendai esoteric Buddhism (mikkyō) and with Daoist techniques.",
        repliesToExternal: ["Native kami mountain cults"],
        repliesTo: [],
      },
      {
        id: "occ-gardner",
        title: "Witchcraft Today and the Birth of Wicca",
        author: "Gerald Gardner (with Doreen Valiente)",
        year: "1954",
        era: "twentieth",
        tradition: "movements",
        tagline: "A retired civil servant presents a surviving witch religion, and founds one.",
        summary:
          "After England repealed its Witchcraft Act in 1951, Gardner published Witchcraft Today, claiming to describe an ancient pagan witch cult that had survived in secret, as Margaret Murray had theorized. Its rituals of the Goddess and the Horned God drew on ceremonial magic, Freemasonry and Crowley, and Doreen Valiente rewrote much of the liturgy. Wicca spread through Britain and the US and became the largest new religion of modern Paganism.",
        repliesTo: [
          { id: "occ-crowley", note: "Borrowed passages from Crowley, whom he had met in 1947." },
          { id: "occ-golden-dawn", note: "Builds its circle rituals from Golden Dawn ceremonial magic." },
        ],
        repliesToExternal: ["Margaret Murray, The Witch-Cult in Western Europe (1921)"],
      },
      {
        id: "occ-lavey",
        title: "The Satanic Bible",
        author: "Anton Szandor LaVey",
        year: "1969",
        era: "twentieth",
        tradition: "magic",
        tagline: "Satan as a symbol of the carnal self: an atheist religion of indulgence.",
        summary:
          "LaVey founded the Church of Satan in San Francisco in 1966 and set out its creed in The Satanic Bible, which sold over a million copies. Satan stands not for a being but for human pride, desire and rebellion against Christian morality; ritual is psychodrama. It shaped later Satanism, heavy metal imagery and, in a different direction, the political Satanic Temple (2013).",
        repliesTo: [
          { id: "occ-crowley", note: "Draws on Crowley's 'Do what thou wilt' and ceremonial style." },
        ],
        repliesToExternal: ["Ayn Rand and Friedrich Nietzsche"],
      },
      {
        id: "occ-chaos-magic",
        title: "Liber Null and Chaos Magic",
        author: "Peter J. Carroll and Ray Sherwin (after Austin Osman Spare)",
        year: "1978",
        era: "twentieth",
        tradition: "magic",
        tagline: "Belief is a tool: use any system, then drop it.",
        summary:
          "Carroll and Sherwin, founders of the Illuminates of Thanateros, stripped magic of fixed doctrine. Following the artist Austin Osman Spare's sigils, they taught that belief itself is a technique: the magician adopts and discards paradigms (gods, fictional characters, scientific models) for their results. Chaos magic became the dominant style of postmodern occultism, influencing Grant Morrison's comics and online 'meme magic'.",
        repliesTo: [
          { id: "occ-crowley", note: "Keeps Crowley's experimental magic without his religion of Thelema." },
          { id: "occ-golden-dawn", note: "Abandons the Golden Dawn's grand correspondences for results." },
        ],
      },
      {
        id: "occ-new-age",
        title: "The New Age: Esalen, Findhorn and The Aquarian Conspiracy",
        author: "Esalen Institute; Findhorn community; Marilyn Ferguson",
        year: "1962 – 1980",
        era: "twentieth",
        tradition: "movements",
        tagline: "A coming Age of Aquarius of personal transformation and holistic consciousness.",
        summary:
          "The Esalen Institute in California (1962) and the Findhorn community in Scotland (1962) became centres of a movement blending Theosophy, Eastern religion, humanistic psychology, channelling and holistic healing. Marilyn Ferguson's best seller The Aquarian Conspiracy (1980) described a leaderless network transforming society through personal change. The New Age became a vast market of spirituality and shaped 'spiritual but not religious' culture.",
        repliesTo: [
          { id: "occ-blavatsky", note: "Inherits Theosophy's synthesis of Eastern religion and occultism, and its expectation of a new age." },
          { id: "occ-jung", note: "Draws on Jung's psychology of archetypes and individuation." },
          { id: "occ-gurdjieff", note: "Takes up Gurdjieff's 'work' on consciousness." },
        ],
      },
      {
        id: "occ-western-esotericism",
        title: "Western Esotericism as an Academic Field",
        author: "Antoine Faivre; Wouter J. Hanegraaff",
        year: "1992 / 2012",
        era: "later",
        tradition: "critics",
        tagline: "Esotericism studied as the 'rejected knowledge' of Western culture.",
        summary:
          "Faivre, holder of a chair in the history of esoteric currents at the Sorbonne, defined Western esotericism by characteristics such as correspondences, living nature, imagination and transmutation (1992). Hanegraaff, first holder of an Amsterdam chair (1999), argued in Esotericism and the Academy (2012) that esotericism is the 'rejected knowledge' that Protestant and Enlightenment polemics excluded from respectable culture. Their work made the field a recognized academic discipline.",
        repliesTo: [
          { id: "occ-yates", note: "Builds on Yates's Hermetic tradition while criticizing her grand narrative." },
          { id: "occ-casaubon", note: "Studies how Casaubon and later critics drew the line that excluded esotericism." },
        ],
      },
      {
        id: "occ-myth-disenchantment",
        title: "The Myth of Disenchantment",
        author: "Jason Ā. Josephson-Storm",
        year: "2017",
        era: "later",
        tradition: "critics",
        tagline: "Modernity was never disenchanted: its founders were steeped in magic and spirits.",
        summary:
          "Josephson-Storm argued that the story of modernity as the loss of magic is a myth: belief in spirits and magic remained widespread, and the theorists of disenchantment themselves, from Max Weber, who moved in esoteric circles at Ascona, to Freud and the early anthropologists, were closely involved with occultism. The book changed how scholars of religion and social theory understand secularization.",
        repliesTo: [
          { id: "occ-western-esotericism", note: "Extends the study of 'rejected knowledge' into the history of social theory." },
          { id: "occ-spiritualism", note: "Shows how spiritualism and psychical research ran through modern science." },
        ],
        repliesToExternal: ["Max Weber's 'disenchantment of the world' (1917)"],
      },
    ],
  });
})();

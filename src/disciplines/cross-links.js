(function () {
  "use strict";

  // The shared timeline used by the combined views (ALL, Philosophy). Periods are
  // contiguous: every year from the earliest roots to the present falls in one era.
  // Each discipline maps its own eras here via `universalEra`; a single book can
  // override that with its own `universalEra` when its date falls elsewhere.
  window.GenealogyUniversalEras = [
    { id: "antiquity-roots", label: "Antiquity: Foundations", period: "to c. 100 BC" },
    { id: "classical-late", label: "Rome & Late Antiquity", period: "c. 100 BC – 524 AD" },
    { id: "early-medieval", label: "Byzantium, Islam & the Early Middle Ages", period: "524 – 900" },
    { id: "medieval", label: "Medieval, Islamic, Jewish & Scholastic", period: "900 – 1450" },
    { id: "renaissance-reformation", label: "Renaissance & Reformation", period: "1450 – 1620" },
    { id: "early-modern", label: "Early Modern: Contract, Reason & Experience", period: "1620 – 1775" },
    { id: "revolution-idealism", label: "Revolutions & German Idealism", period: "1775 – 1840" },
    { id: "radical-19c", label: "19th-Century Radical Critics", period: "1840 – 1899" },
    { id: "twentieth-century", label: "The 20th Century", period: "1900 – 1989" },
    { id: "later", label: "Since 1990", period: "1990 – Present" },
  ];

  window.GenealogyCrossLinks = [
    {
      from: "phil-plato",
      to: "plato-republic",
      kind: "same-work",
      note: "Plato's Theory of Forms directly anchors the philosopher-king ideal city of the Republic.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "aristotle-politics",
      note: "Aristotle's Politics applies his immanent ethics, telos, and empirical method to the polis.",
      cross: false,
    },
    {
      from: "bible",
      to: "phil-augustine",
      note: "Augustine synthesizes biblical revelation with Neoplatonism in his Confessions and epistemology.",
      cross: false,
    },
    {
      from: "phil-augustine",
      to: "augustine-city-of-god",
      note: "City of God extends Augustine's theology of sin and grace into a critique of earthly politics.",
      cross: false,
    },
    {
      from: "bible",
      to: "phil-maimonides",
      note: "Maimonides harmonizes Jewish Scripture with Aristotelian metaphysics via negative theology.",
      cross: true,
    },
    {
      from: "phil-aquinas",
      to: "aquinas-summa",
      kind: "same-work",
      note: "Aquinas's Summa metaphysics and natural law ground his political teaching in On Kingship.",
      cross: false,
    },
    {
      from: "phil-bacon",
      to: "hobbes-leviathan",
      note: "Hobbes (once Bacon's secretary) adapts new scientific materialism into a geometric theory of the state.",
      cross: false,
    },
    {
      from: "phil-descartes",
      to: "hobbes-leviathan",
      note: "Hobbes answers Cartesian mind-body dualism with thoroughgoing mechanistic materialism.",
      cross: false,
    },
    {
      from: "hobbes-leviathan",
      to: "phil-spinoza",
      note: "Spinoza engages Hobbes's sovereign power and conatus in building his Ethics and political freedom.",
      cross: false,
    },
    {
      from: "phil-locke",
      to: "locke-two-treatises",
      note: "Locke's empiricist denial of innate authority parallels his rejection of patriarchal divine right.",
      cross: false,
    },
    {
      from: "phil-spinoza",
      to: "rousseau-social-contract",
      note: "Rousseau draws on Spinoza's democratic freedom and immanent civic unity for the general will.",
      cross: false,
    },
    {
      from: "rousseau-social-contract",
      to: "phil-kant",
      note: "Kant credits Rousseau with teaching him moral autonomy and the dignity of universal self-legislation.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "hegel-philosophy-of-right",
      note: "Hegel's Philosophy of Right critiques Kantian abstract moral duty as empty without ethical institutions.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "hegel-philosophy-of-right",
      note: "Philosophy of Right applies the Phenomenology's dialectical Spirit to law, civil society, and the state.",
      cross: false,
    },
    {
      from: "bible",
      to: "phil-kierkegaard",
      note: "Kierkegaard appeals to Abraham's biblical faith (Fear and Trembling) against Hegelian rationalism.",
      cross: true,
    },
    {
      from: "phil-marx",
      to: "marx-capital",
      note: "The Theses on Feuerbach launch Marx's political critique of capitalism, ideology, and the state.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "nietzsche-genealogy",
      kind: "same-work",
      note: "Nietzsche's transvaluation of values directly targets egalitarian democracy and socialist morality.",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "arendt-human-condition",
      note: "Arendt transforms Heidegger's existential ontology of Dasein into public political plurality and action.",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "strauss-notes",
      note: "Strauss confronts Heideggerian historicism by recovering the permanent tension between Jerusalem and Athens.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "rawls-justice",
      note: "Rawls adapts Kantian autonomy and universalizability into the 'veil of ignorance' contract.",
      cross: true,
    },
    {
      from: "bible",
      to: "phil-pascal",
      note: "Pascal contrasts the biblical God of Abraham, Isaac, and Jacob against Descartes's God of the philosophers.",
      cross: true,
    },
    {
      from: "phil-rousseau",
      to: "rousseau-social-contract",
      note: "Rousseau's critique of corrupting civilization in the First Discourse and Emile feeds directly into The Social Contract.",
      cross: false,
    },
    {
      from: "world-upanishads",
      to: "phil-schopenhauer",
      note: "Schopenhauer was the first major Western philosopher to draw directly on the Upanishads to interpret the thing-in-itself.",
      cross: true,
    },
    {
      from: "world-buddha",
      to: "phil-schopenhauer",
      note: "Schopenhauer draws deeply on Buddhist dukkha and release from craving in The World as Will and Representation.",
      cross: true,
    },
    {
      from: "phil-farabi-avicenna",
      to: "world-suhrawardi",
      note: "Suhrawardī replies to Avicenna's Peripatetic Aristotelianism with Illuminationist 'knowledge by presence.'",
      cross: false,
    },
    {
      from: "phil-ghazali",
      to: "world-ibn-arabi",
      note: "Ibn 'Arabī builds on Al-Ghazali's turn toward mystical interiority to articulate the Unity of Being.",
      cross: false,
    },
    {
      from: "phil-averroes",
      to: "world-ibn-khaldun",
      note: "Ibn Khaldūn moves beyond Averroes and classical idealized history to found empirical sociology ('ilm al-'umrān).",
      cross: false,
    },
    {
      from: "aristotle-politics",
      to: "world-ibn-khaldun",
      note: "Ibn Khaldūn echoes Aristotle's 'political animal' while grounding dynasties in group solidarity (asabiyyah).",
      cross: true,
    },
    {
      from: "phil-farabi-avicenna",
      to: "world-mulla-sadra",
      note: "Mullā Ṣadrā synthesizes Avicenna's essence–existence distinction into the primacy and motion of existence.",
      cross: true,
    },
    {
      from: "phil-kant",
      to: "world-mou-zongsan",
      note: "Mou Zongsan answers Kant's Critique of Pure Reason from Wang Yangming's Confucian moral intellectual intuition.",
      cross: true,
    },
    {
      from: "phil-kant",
      to: "world-nishida",
      note: "Nishida Kitarō confronts Kant's subject–object split with pre-reflective pure experience.",
      cross: true,
    },
    {
      from: "phil-hegel",
      to: "world-nishida",
      note: "Nishida engages Hegelian dialectic to develop his logic of basho (place of absolute nothingness).",
      cross: true,
    },
    {
      from: "phil-heidegger",
      to: "world-watsuji",
      note: "Watsuji Tetsurō replies to Heidegger's Being and Time by replacing solitary temporality with human 'betweenness' (aidagara) and climate.",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "world-nishitani",
      note: "Nishitani Keiji studied under Heidegger and replies to Western Being-toward-nothingness with Zen emptiness.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "world-nishitani",
      note: "Nishitani answers Nietzsche's diagnosis of European nihilism by passing through it into Buddhist śūnyatā.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "world-iqbal",
      note: "Muhammad Iqbal engages Nietzsche's creative affirmation alongside Islamic thought to forge dynamic selfhood (khudi).",
      cross: false,
    },
    {
      from: "world-nishida",
      to: "phil-kyoto-school",
      kind: "same-work",
      note: "Nishida's An Inquiry into the Good and logic of basho form the philosophical core of the Kyoto School crossing.",
      cross: false,
    },
    {
      from: "world-nishitani",
      to: "phil-kyoto-school",
      kind: "same-work",
      note: "Nishitani's Religion and Nothingness completes the Kyoto School's East–West encounter with German philosophy.",
      cross: false,
    },
    {
      from: "weber-vocation",
      to: "world-maruyama",
      note: "Maruyama Masao draws on Weberian rationalization and modernity to analyze Tokugawa political thought.",
      cross: false,
    },
    {
      from: "hobbes-leviathan",
      to: "world-maruyama",
      note: "Maruyama compares Ogyū Sorai's shift from natural order to political invention (sakui) with Hobbes's modern state.",
      cross: true,
    },
    {
      from: "world-laozi",
      to: "war-laozi",
      kind: "same-work",
      note: "Laozi's Daodejing applies wu wei and yielding like water directly against military glorification.",
      cross: false,
    },
    {
      from: "world-gita",
      to: "war-gita",
      kind: "same-work",
      note: "The Bhagavad Gītā's karma-yoga duty without attachment directly underpins its battlefield warrior ethic.",
      cross: false,
    },
    {
      from: "phil-heraclitus",
      to: "war-heraclitus",
      kind: "same-work",
      note: "Heraclitus's logos and dynamic tension manifest as 'war (polemos) is the father of all things.'",
      cross: false,
    },
    {
      from: "phil-plato",
      to: "war-plato",
      kind: "same-work",
      note: "Plato's psychology of reason, spirit (thumos), and Forms defines guardian courage in Laches and Republic.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "war-aristotle",
      kind: "same-work",
      note: "Aristotle's Nicomachean doctrine of virtue as the mean frames battlefield courage.",
      cross: false,
    },
    {
      from: "phil-roman-stoics",
      to: "war-stoic-soldiers",
      kind: "same-work",
      note: "Epictetus and Marcus Aurelius turn Stoic physics and the dichotomy of control into a soldier's campaign discipline.",
      cross: false,
    },
    {
      from: "augustine-city-of-god",
      to: "war-augustine",
      kind: "same-work",
      note: "City of God's realism about sin and earthly peace grounds Augustine's Just War criteria.",
      cross: false,
    },
    {
      from: "aquinas-summa",
      to: "war-aquinas",
      kind: "same-work",
      note: "Aquinas integrates Just War rules into natural law and Christian political ethics in the Summa.",
      cross: false,
    },
    {
      from: "world-chinese-buddhism",
      to: "war-zen-samurai",
      note: "Chinese Chan directness travels to Kamakura Japan and becomes the samurai's mental training for death.",
      cross: false,
    },
    {
      from: "world-dogen",
      to: "war-takuan",
      note: "Zen non-attachment and immediacy echo in Takuan Sōhō's 'unfettered mind' for swordsmen.",
      cross: true,
    },
    {
      from: "world-zhu-xi",
      to: "war-yamaga-soko",
      note: "Yamaga Sokō adapts Neo-Confucian moral cultivation into peacetime samurai ethics (shidō).",
      cross: true,
    },
    {
      from: "phil-nietzsche",
      to: "war-nietzsche",
      note: "Nietzsche's master morality and affirmation of struggle anchor his warrior ideal.",
      cross: false,
    },
    {
      from: "war-junger",
      to: "schmitt-political",
      note: "Ernst Jünger's existential total-war circle deeply intersected with Carl Schmitt's friend–enemy politics.",
      cross: false,
    },
    {
      from: "war-clausewitz",
      to: "schmitt-political",
      note: "Schmitt adapts Clausewitz's 'continuation of politics' into his theory of the partisan and friend/enemy.",
      cross: true,
    },
    {
      from: "marx-capital",
      to: "war-mao",
      note: "Mao embeds historical materialism and peasant class mobilization into protracted guerrilla strategy.",
      cross: false,
    },
    {
      from: "theo-hebrew-bible",
      to: "bible",
      note: "The Hebrew Bible's prophetic covenant and kingship warnings (1 Samuel 8) anchor the Jerusalem root of political theory.",
      cross: false,
    },
    {
      from: "phil-stoics",
      to: "theo-john",
      note: "The Gospel of John adapts the Greek Stoic and Philonic Logos ('In the beginning was the Word... and the Word became flesh').",
      cross: false,
    },
    {
      from: "phil-plotinus",
      to: "theo-pseudo-dionysius",
      note: "Pseudo-Dionysius brings Neoplatonic negative theology and cosmic hierarchy into Eastern Christian mysticism.",
      cross: false,
    },
    {
      from: "phil-augustine",
      to: "theo-augustine-pelagius",
      note: "Augustine's philosophical conversion and theology of the will ground his anti-Pelagian doctrine of grace.",
      cross: false,
    },
    {
      from: "theo-augustine-pelagius",
      to: "augustine-city-of-god",
      note: "Augustine's theology of original sin and grace shapes City of God's view of politics as a consequence of sin.",
      cross: false,
    },
    {
      from: "phil-anselm",
      to: "theo-anselm",
      note: "Anselm applies the Proslogion's 'faith seeking understanding' rigor to atonement in Cur Deus Homo.",
      cross: false,
    },
    {
      from: "phil-abelard",
      to: "theo-abelard",
      note: "Abelard brings Sic et Non dialectical questioning into his moral-influence reading of the cross.",
      cross: false,
    },
    {
      from: "phil-aquinas",
      to: "theo-aquinas",
      kind: "same-work",
      note: "Aquinas's Aristotelian metaphysics and Five Ways directly undergird the Summa Theologiae.",
      cross: false,
    },
    {
      from: "theo-aquinas",
      to: "aquinas-summa",
      kind: "same-work",
      note: "Aquinas's theology of grace perfecting nature grounds his political doctrine of natural law and kingship.",
      cross: false,
    },
    {
      from: "theo-luther",
      to: "luther-secular-authority",
      note: "Luther's Reformation doctrine of justification by faith alone directly generates his two-kingdoms political treatise.",
      cross: false,
    },
    {
      from: "theo-jansenius-pascal",
      to: "phil-pascal",
      note: "Pascal's Pensées and Provincial Letters share the same Port-Royal Augustinian critique of rationalism and Jesuit casuistry.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "theo-enlightenment",
      note: "Hume's empirical critique of miracles and natural religion poses the sharpest philosophical challenge to revelation.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "theo-enlightenment",
      note: "Kant's Religion Within the Boundaries of Mere Reason reduces dogma to moral duty.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "theo-david-strauss",
      note: "David Strauss applies Hegel's dialectical philosophy of spirit directly to reinterpret the Gospels as myth.",
      cross: false,
    },
    {
      from: "phil-kierkegaard",
      to: "theo-kierkegaard",
      note: "Kierkegaard's existential subjectivity directly drives his theological attack on comfortable Danish 'Christendom.'",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "theo-bultmann",
      note: "Rudolf Bultmann draws on his Marburg colleague Heidegger's Being and Time to demythologize the New Testament.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "theo-gutierrez",
      note: "Gustavo Gutiérrez employs Marxist structural social analysis to articulate God's 'preferential option for the poor.'",
      cross: false,
    },
    {
      from: "world-honen-shinran",
      to: "theo-endo",
      note: "Endō Shūsaku engages Japanese Pure Land grace for the weak (tariki) alongside Christian mercy in Silence.",
      cross: true,
    },
    {
      from: "theo-eckhart",
      to: "world-nishitani",
      note: "Nishitani's Religion and Nothingness repeatedly reads Eckhart's 'ground' and the 'desert of the Godhead' beside Zen emptiness.",
      cross: true,
    },

    // Occultism & Western esotericism: philosophy's shadow and its replies
    {
      from: "phil-pythagoras",
      to: "occ-pythagoreans",
      note: "The same Pythagoras, seen from his secret side: the sworn brotherhood and transmigration of souls that later hidden-knowledge traditions claimed.",
      cross: false,
    },
    {
      from: "phil-plato",
      to: "occ-timaeus",
      note: "Plato's Theory of Forms supplies the eternal models after which the Timaeus's demiurge shapes the cosmos.",
      cross: false,
    },
    {
      from: "phil-plotinus",
      to: "occ-plotinus-gnostics",
      kind: "same-work",
      note: "Ennead II.9 turns Plotinus's system of the One, Intellect and Soul against the Gnostics in his own circle.",
      cross: false,
    },
    {
      from: "augustine-city-of-god",
      to: "occ-augustine-demons",
      kind: "same-work",
      note: "The same City of God: in Books 8–10 Augustine turns from Rome's politics to its religion and condemns Hermetic and theurgic magic.",
      cross: false,
    },
    {
      from: "occ-gnostics",
      to: "theo-irenaeus",
      note: "Irenaeus's Against Heresies is the main early Christian refutation of the Gnostic demiurge and secret gnōsis.",
      cross: false,
    },
    {
      from: "occ-iamblichus",
      to: "theo-pseudo-dionysius",
      note: "Pseudo-Dionysius turns Neoplatonic theurgy into the sacramental 'hierurgy' of the Church's hierarchy.",
      cross: false,
    },
    {
      from: "phil-maimonides",
      to: "occ-zohar",
      note: "Kabbalah answered Maimonides' rationalism: where he made God's attributes purely negative, the Zohar made them a living structure of sefirot.",
      cross: false,
    },
    {
      from: "occ-ficino",
      to: "phil-ficino-pico",
      note: "Ficino translated the Hermetica before Plato, framing his whole Platonic revival as one 'ancient theology'.",
      cross: false,
    },
    {
      from: "occ-pico",
      to: "phil-ficino-pico",
      note: "Pico's Oration on the Dignity of Man was written as the opening speech for the debate on his 900 Theses.",
      cross: false,
    },
    {
      from: "occ-bohme",
      to: "phil-schelling",
      note: "Schelling took up Böhme's groundless ground (Ungrund) and God's dark nature, most fully in his essay on human freedom (1809).",
      cross: true,
    },
    {
      from: "occ-bohme",
      to: "phil-hegel",
      note: "Hegel called Böhme the first German philosopher; God's self-division and return in the dialectic echoes Böhme's theogony.",
      cross: true,
    },
    {
      from: "occ-kant-dreams",
      to: "phil-kant",
      note: "Dreams of a Spirit-Seer marks Kant's turn toward the limits of reason he later drew in the Critique of Pure Reason.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "occ-crowley",
      note: "Crowley's Thelema takes up Nietzsche's attack on Christian morality and his ideal of self-overcoming.",
      cross: false,
    },
    {
      from: "nietzsche-genealogy",
      to: "occ-evola",
      note: "Evola's aristocratic attack on equality and democracy builds on Nietzsche's master and slave morality.",
      cross: false,
    },
    {
      from: "world-upanishads",
      to: "occ-blavatsky",
      note: "Theosophy recasts Vedantic ideas (karma, reincarnation, a universal Self) for Western seekers.",
      cross: true,
    },
    {
      from: "world-shankara",
      to: "occ-guenon",
      note: "Guénon held Shankara's Advaita Vedanta to be the purest surviving metaphysics (Man and His Becoming according to the Vedānta, 1925).",
      cross: true,
    },
    {
      from: "world-ibn-arabi",
      to: "occ-schuon",
      note: "Schuon's perennialism reads Ibn Arabi's unity of being through the Sufi order he led.",
      cross: true,
    },
    {
      from: "world-laozi",
      to: "occ-neidan",
      note: "Internal alchemy reads the Daodejing's return to the root and embracing of the One as a bodily practice.",
      cross: true,
    },
    {
      from: "world-i-ching",
      to: "occ-neidan",
      note: "Neidan maps the stages of inner refinement onto the trigrams and hexagrams of the Book of Changes.",
      cross: true,
    },
    {
      from: "world-i-ching",
      to: "occ-onmyodo",
      note: "Onmyōdō's divination applies the yin–yang and five-phase cosmology rooted in the Book of Changes.",
      cross: true,
    },
    {
      from: "world-kukai",
      to: "occ-shugendo",
      note: "Shugendō absorbed the mantras, mudrās and mandalas of Kūkai's Shingon esoteric Buddhism (mikkyō).",
      cross: false,
    },

    // Economics: the same founding texts read for value, money and markets
    {
      from: "plato-republic",
      to: "econ-plato",
      kind: "same-work",
      note: "The same Republic: Book II builds the first city from the division of labor before turning to justice.",
      cross: false,
    },
    {
      from: "aristotle-politics",
      to: "econ-aristotle",
      kind: "same-work",
      note: "The same Politics: Book I's household, property and money-making ground economic morality.",
      cross: false,
    },
    {
      from: "war-kautilya",
      to: "econ-kautilya",
      kind: "same-work",
      note: "The same Arthashastra: its statecraft of war rests on a full treasury, taxes and state monopolies.",
      cross: false,
    },
    {
      from: "world-han-feizi",
      to: "econ-salt-iron",
      note: "The officials defending the salt and iron monopolies argued in the Legalist tradition of Han Feizi.",
      cross: false,
    },
    {
      from: "world-dong-zhongshu",
      to: "econ-salt-iron",
      note: "The Confucian literati in the debate spoke for the state Confucianism Dong Zhongshu had established.",
      cross: false,
    },
    {
      from: "aquinas-summa",
      to: "econ-aquinas",
      kind: "same-work",
      note: "The same Summa: the natural law behind Aquinas's politics also sets the just price and forbids usury.",
      cross: false,
    },
    {
      from: "world-ibn-khaldun",
      to: "econ-ibn-khaldun",
      kind: "same-work",
      note: "The same Muqaddimah: the cycle of asabiyyah and dynasties is also a cycle of taxes and enterprise.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "econ-hume",
      note: "The same Hume: the empiricist who doubted causation also showed that hoarding gold defeats itself.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "econ-marx",
      kind: "same-work",
      note: "The same Capital: the political chain reads it as revolution, the economic chain as the labor theory's endpoint.",
      cross: false,
    },
    {
      from: "world-confucius",
      to: "econ-shibusawa",
      note: "Shibusawa built his business ethics on the Analects: 'the Analects and the abacus'.",
      cross: true,
    },
    {
      from: "world-hayashi-razan",
      to: "econ-ishida",
      note: "Ishida Baigan answered the Neo-Confucian class order Hayashi Razan had made Tokugawa orthodoxy.",
      cross: false,
    },
    {
      from: "rawls-justice",
      to: "econ-sen",
      note: "Sen's 'Equality of What?' (1979) replies to Rawls's primary goods with capabilities.",
      cross: false,
    },
    {
      from: "econ-keynes",
      to: "lib-hayek-serfdom",
      note: "The Road to Serfdom answers the planning mood that Keynes's General Theory had helped legitimize.",
      cross: false,
    },

    // Economics and Libertarianism: the market line read twice
    {
      from: "econ-salamanca",
      to: "lib-salamanca",
      kind: "same-work",
      note: "The same Salamancans: economists cite their price and money theory, libertarians their natural law.",
      cross: false,
    },
    {
      from: "econ-physiocrats",
      to: "lib-turgot",
      note: "Turgot worked close to the Physiocrats and turned their laissez-faire into reforms as minister.",
      cross: false,
    },
    {
      from: "econ-cantillon",
      to: "lib-cantillon",
      kind: "same-work",
      note: "The same Essai: the first economic treatise is also the Austrians' founding account of the market process.",
      cross: false,
    },
    {
      from: "econ-smith",
      to: "lib-smith",
      kind: "same-work",
      note: "The same Wealth of Nations: economics' founding book is also the libertarians' case for natural liberty.",
      cross: false,
    },
    {
      from: "lib-godwin",
      to: "econ-malthus",
      note: "Malthus wrote the Essay on Population to refute Godwin's hope that reason would end want.",
      cross: false,
    },
    {
      from: "econ-say",
      to: "lib-say",
      kind: "same-work",
      note: "The same Treatise: Say's Law in economics, the entrepreneur-centered liberalism of Bastiat and Molinari here.",
      cross: false,
    },
    {
      from: "lib-menger",
      to: "econ-marginalists",
      kind: "same-work",
      note: "Menger's Principles is one of the three simultaneous discoveries of marginal utility.",
      cross: false,
    },
    {
      from: "lib-bohm-bawerk",
      to: "econ-bohm-bawerk",
      note: "Capital and Interest (1884) laid the time-preference theory he turned against Marx in 1896.",
      cross: false,
    },
    {
      from: "econ-mises",
      to: "lib-mises",
      kind: "same-work",
      note: "The same Mises: the calculation argument is one pillar of the system Human Action completes.",
      cross: false,
    },
    {
      from: "lib-hayek-serfdom",
      to: "econ-hayek",
      note: "A year after The Road to Serfdom, Hayek gave its economic core: prices as a system of dispersed knowledge.",
      cross: false,
    },
    {
      from: "econ-hayek",
      to: "lib-hayek-denationalisation",
      note: "The knowledge argument extended to money itself: let currencies compete.",
      cross: false,
    },
    {
      from: "lib-milton-friedman",
      to: "econ-friedman",
      note: "The same Friedman: the public case of Capitalism and Freedom, the technical case of A Monetary History.",
      cross: false,
    },

    // Libertarianism and Political Science
    {
      from: "locke-two-treatises",
      to: "lib-locke",
      kind: "same-work",
      note: "The same Second Treatise, read as the charter of self-ownership and homesteading.",
      cross: false,
    },
    {
      from: "burke-reflections",
      to: "lib-godwin",
      note: "Political Justice belongs to the pamphlet war Burke's Reflections set off, and rejects government altogether.",
      cross: false,
    },
    {
      from: "lib-jefferson-paine",
      to: "paine-rights-of-man",
      note: "The author of Common Sense answers Burke fifteen years later in Rights of Man.",
      cross: false,
    },
    {
      from: "nozick-anarchy",
      to: "lib-nozick",
      kind: "same-work",
      note: "The same book: Part II answers Rawls, Part I answers the anarchists.",
      cross: false,
    },

    // Accelerationism, technology & the singularity
    {
      from: "phil-parmenides",
      to: "acc-parmenides-gorgias",
      kind: "same-work",
      note: "The same Parmenides: his way of truth versus mortal opinion is the first doubt about the world of the senses.",
      cross: false,
    },
    {
      from: "phil-sophists",
      to: "acc-parmenides-gorgias",
      note: "Gorgias, the Sophist, turns Parmenides into radical skepticism in On Not-Being.",
      cross: false,
    },
    {
      from: "phil-plato",
      to: "acc-plato-cave",
      kind: "same-work",
      note: "The same Plato: the Cave is the image of his theory of Forms.",
      cross: false,
    },
    {
      from: "world-buddha",
      to: "acc-buddha",
      kind: "same-work",
      note: "The same Buddha: suffering and craving, read here as the root of the singularity of experience.",
      cross: false,
    },
    {
      from: "phil-epicurus",
      to: "acc-epicurus",
      kind: "same-work",
      note: "The same Epicurus: his hedonism is the ancestor of every pleasure machine.",
      cross: false,
    },
    {
      from: "phil-bacon",
      to: "acc-bacon",
      kind: "same-work",
      note: "The same Bacon: the new logic of the Novum Organum aims at power over nature.",
      cross: false,
    },
    {
      from: "phil-descartes",
      to: "acc-descartes",
      kind: "same-work",
      note: "The same Descartes: the evil demon and the animal-machine come from the Meditations and the Discourse.",
      cross: false,
    },
    {
      from: "phil-spinoza",
      to: "acc-spinoza",
      kind: "same-work",
      note: "The same Ethics: one substance, and freedom as understanding necessity.",
      cross: false,
    },
    {
      from: "econ-smith",
      to: "acc-smith-watt",
      kind: "same-work",
      note: "The same Wealth of Nations, read here as the start of the industrial machine.",
      cross: false,
    },
    {
      from: "occ-agrippa",
      to: "acc-frankenstein",
      note: "Victor Frankenstein begins by devouring Agrippa, Paracelsus and Albertus Magnus before turning to modern science.",
      cross: true,
    },
    {
      from: "phil-schopenhauer",
      to: "acc-schopenhauer",
      kind: "same-work",
      note: "The same World as Will and Representation.",
      cross: false,
    },
    {
      from: "econ-ricardo",
      to: "acc-marx-free-trade",
      note: "The free trade Ricardo argued for against the Corn Laws is the free trade Marx endorses for revolutionary reasons.",
      cross: false,
    },
    {
      from: "acc-marx-machines",
      to: "econ-marx",
      note: "The Grundrisse notebooks were the workshop for Capital.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "acc-nietzsche",
      kind: "same-work",
      note: "The same Nietzsche: will to power affirmed against Schopenhauer.",
      cross: false,
    },
    {
      from: "weber-vocation",
      to: "acc-weber",
      kind: "same-work",
      note: "The same Weber: the Protestant Ethic's iron cage of rationalization.",
      cross: false,
    },
    {
      from: "war-junger",
      to: "acc-junger",
      note: "The soldier of Storm of Steel becomes the theorist of the Worker and total mobilization.",
      cross: false,
    },
    {
      from: "econ-schumpeter",
      to: "acc-schumpeter",
      kind: "same-work",
      note: "The same Schumpeter: creative destruction as the engine of capitalist acceleration.",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "acc-heidegger",
      note: "The same Heidegger: the forgetting of Being culminates in technological enframing.",
      cross: false,
    },
    {
      from: "acc-teilhard",
      to: "theo-rahner-delubac",
      note: "Henri de Lubac defended his fellow Jesuit Teilhard's orthodoxy in three books.",
      cross: false,
    },
    {
      from: "nozick-anarchy",
      to: "acc-nozick-machine",
      kind: "same-work",
      note: "The experience machine appears in the same book, Anarchy, State, and Utopia.",
      cross: false,
    },
    {
      from: "world-dogen",
      to: "acc-mori",
      note: "Mori's claim that robots have Buddha-nature echoes Dōgen's teaching that all existence is Buddha-nature.",
      cross: true,
    },
    {
      from: "lib-hoppe",
      to: "acc-yarvin",
      note: "Moldbug's neocameralism draws on Hoppe's case for monarchy over democracy.",
      cross: false,
    },
    {
      from: "lib-satoshi",
      to: "acc-dacc",
      note: "Ethereum's co-founder brings the cypherpunk line into the AI debate.",
      cross: false,
    },

    // ── Political Science expansion: same thinkers in other sciences, and new bridges ──
    {
      from: "world-confucius",
      to: "confucius-analects",
      kind: "same-work",
      note: "The same Analects, read in Political Science for its theory of government.",
      cross: false,
    },
    {
      from: "world-mencius",
      to: "mencius-mandate",
      kind: "same-work",
      note: "Mencius's theory of human nature grounds his Mandate of Heaven.",
      cross: false,
    },
    {
      from: "world-han-feizi",
      to: "han-feizi",
      kind: "same-work",
      note: "The same Legalist classic, read in Political Science as statecraft.",
      cross: false,
    },
    {
      from: "kautilya-arthashastra",
      to: "econ-kautilya",
      kind: "same-work",
      note: "The same treatise: its books on the treasury, taxes and state enterprise.",
      cross: false,
    },
    {
      from: "kautilya-arthashastra",
      to: "war-kautilya",
      kind: "same-work",
      note: "The same treatise: its books on war, spies and the circle of states.",
      cross: false,
    },
    {
      from: "cicero-republic",
      to: "phil-cicero",
      note: "The natural law of On the Laws and the statesman of On the Republic lead to the ethics of public duty in On Duties (44 BC).",
      cross: false,
    },
    {
      from: "phil-cicero",
      to: "machiavelli-prince",
      note: "The Prince's fox and lion (ch. 18) turns Cicero's On Duties upside down: Cicero called force and fraud beastly and unworthy of a man.",
      cross: true,
    },
    {
      from: "phil-farabi-avicenna",
      to: "farabi-virtuous-city",
      note: "The Virtuous City applies al-Fārābī's Neoplatonic cosmos to politics: the first ruler mirrors the First Cause.",
      cross: false,
    },
    {
      from: "world-ibn-khaldun",
      to: "ibn-khaldun-asabiyya",
      kind: "same-work",
      note: "The same Muqaddimah, read in Political Science for group feeling and the cycle of dynasties.",
      cross: false,
    },
    {
      from: "ibn-khaldun-asabiyya",
      to: "econ-ibn-khaldun",
      kind: "same-work",
      note: "The dynastic cycle drives his economics: taxes rise as a dynasty ages and kill the incentive to produce.",
      cross: false,
    },
    {
      from: "lib-grotius",
      to: "grotius-war-peace",
      kind: "same-work",
      note: "The same book: Libertarianism reads its natural rights, Political Science its law of nations and just war.",
      cross: false,
    },
    {
      from: "spinoza-ttp",
      to: "phil-spinoza",
      note: "Spinoza set the Ethics aside in 1665 to write the Treatise (1670), whose view of power and freedom the finished Ethics grounds in God or Nature.",
      cross: false,
    },
    {
      from: "world-zhu-xi",
      to: "sorai-seidan",
      note: "Sorai rejects Zhu Xi's natural Principle (li), the shogunate's orthodoxy, as the basis of social order.",
      cross: true,
    },
    {
      from: "world-jinsai-sorai",
      to: "sorai-seidan",
      note: "Sorai's Ancient Learning philology grounds the reforms of his Discourse on Government.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "hume-original-contract",
      note: "Book III of the Treatise already explains justice and allegiance as conventions, not contracts.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "kant-perpetual-peace",
      note: "The moral autonomy of the critical philosophy grounds the republican constitution.",
      cross: false,
    },
    {
      from: "occ-freemasonry",
      to: "maistre-considerations",
      note: "Before the Revolution de Maistre was a Freemason of the Rectified Scottish Rite, steeped in Saint-Martin's Martinism, and wrote a memorandum for the Wilhelmsbad convent (1782).",
      cross: false,
    },
    {
      from: "maistre-considerations",
      to: "theo-vatican-i",
      note: "De Maistre's On the Pope (1819) became a charter of the ultramontanes who won papal infallibility in 1870.",
      cross: false,
    },
    {
      from: "lib-jefferson-paine",
      to: "federalist-papers",
      note: "Jefferson called The Federalist the best commentary on the principles of government ever written.",
      cross: false,
    },
    {
      from: "federalist-papers",
      to: "lib-spooner",
      note: "Spooner answers that the Constitution the Federalist defended binds no one who never signed it.",
      cross: false,
    },
    {
      from: "federalist-papers",
      to: "econ-public-choice",
      note: "Buchanan and Tullock recast Madison's constitutional design—factions, checks and balances—as economics.",
      cross: true,
    },
    {
      from: "proudhon-property",
      to: "lib-tucker",
      note: "Tucker translated What Is Property? (1876) and called his anarchism Proudhonian.",
      cross: false,
    },
    {
      from: "proudhon-property",
      to: "lib-bastiat",
      note: "Bastiat and Proudhon debated whether interest on capital is legitimate in a public exchange of letters (1849–50).",
      cross: false,
    },
    {
      from: "econ-mill",
      to: "mill-liberty",
      note: "The Principles' chapter on the limits of government action foreshadows the harm principle.",
      cross: false,
    },
    {
      from: "lib-thoreau",
      to: "gandhi-hind-swaraj",
      note: "Gandhi read Civil Disobedience in South Africa and listed it among the sources of Hind Swaraj.",
      cross: false,
    },
    {
      from: "world-vivekananda-gandhi",
      to: "gandhi-hind-swaraj",
      note: "Hind Swaraj is the political manifesto of Gandhi's satyāgraha.",
      cross: false,
    },
    {
      from: "war-clausewitz",
      to: "lenin-state-revolution",
      note: "Lenin studied On War closely in 1915 and took from it that war is the continuation of politics.",
      cross: true,
    },
    {
      from: "lenin-state-revolution",
      to: "war-mao",
      note: "Mao's protracted people's war carries Lenin's party-led revolution into a peasant country.",
      cross: false,
    },
    {
      from: "lib-hayek-serfdom",
      to: "oakeshott-rationalism",
      note: "Oakeshott's verdict on The Road to Serfdom: a plan to resist all planning still belongs to the same rationalist style of politics.",
      cross: false,
    },
    {
      from: "lib-hayek-serfdom",
      to: "hayek-constitution",
      note: "The warning against planning becomes a positive theory of the rule of law.",
      cross: false,
    },
    {
      from: "econ-hayek",
      to: "hayek-constitution",
      note: "The knowledge problem is why general rules work better than commands.",
      cross: false,
    },
    {
      from: "world-maruyama",
      to: "maruyama-ultranationalism",
      note: "Maruyama's Tokugawa studies and his postwar essays form one search for Japanese political modernity.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "fanon-wretched",
      note: "Black Skin, White Masks rewrites the master–slave dialectic: the colonial master wants work, not recognition.",
      cross: true,
    },
    {
      from: "acc-deleuze-guattari",
      to: "foucault-discipline",
      note: "Foucault wrote the preface to the English Anti-Oedipus (1977), calling it an introduction to the non-fascist life.",
      cross: false,
    },
    {
      from: "fukuyama-end-history",
      to: "acc-kurzweil",
      note: "Fukuyama's Our Posthuman Future (2002) argued biotechnology could restart history, and he called transhumanism the world's most dangerous idea.",
      cross: false,
    },

    // ── Psychology: same thinkers in other sciences, and new bridges ──
    {
      from: "phil-plato",
      to: "psy-plato",
      kind: "same-work",
      note: "The Forms and the Cave stand behind the divided soul: reason is the part that can see them.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "psy-aristotle",
      note: "On the Soul applies Aristotle's form and matter to living things.",
      cross: false,
    },
    {
      from: "phil-augustine",
      to: "psy-augustine",
      kind: "same-work",
      note: "The same Confessions, read in Psychology for memory, introspection and the divided will.",
      cross: false,
    },
    {
      from: "phil-farabi-avicenna",
      to: "psy-avicenna",
      kind: "same-work",
      note: "The same Book of the Soul: Philosophy reads its Floating Man, Psychology its inner senses.",
      cross: false,
    },
    {
      from: "phil-aquinas",
      to: "psy-aquinas",
      kind: "same-work",
      note: "The same Summa, read in Psychology for the powers of the soul and the passions.",
      cross: false,
    },
    {
      from: "phil-descartes",
      to: "psy-descartes",
      note: "The Meditations' split between mind and body becomes the physiology of the Passions.",
      cross: false,
    },
    {
      from: "hobbes-leviathan",
      to: "psy-hobbes",
      kind: "same-work",
      note: "The same Leviathan: its political theory is built on the mechanical psychology of Part I.",
      cross: false,
    },
    {
      from: "phil-spinoza",
      to: "psy-spinoza",
      kind: "same-work",
      note: "The same Ethics, read in Psychology for its theory of the emotions.",
      cross: false,
    },
    {
      from: "phil-locke",
      to: "psy-locke",
      kind: "same-work",
      note: "The same Essay, read in Psychology for the blank slate and the association of ideas.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "psy-hume",
      kind: "same-work",
      note: "The same Treatise, read in Psychology for association and the bundle self.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "psy-kant",
      note: "The first Critique's attack on rational psychology leads to the verdict that psychology cannot be a science.",
      cross: false,
    },
    {
      from: "world-buddha",
      to: "psy-abhidharma",
      note: "The Abhidharma turns the Buddha's teaching of no-self into a catalogue of mental events.",
      cross: false,
    },
    {
      from: "psy-abhidharma",
      to: "world-vasubandhu",
      note: "Vasubandhu summed up the Abhidharma in his Abhidharmakośa before turning to Yogācāra's mind-only theory.",
      cross: false,
    },
    {
      from: "world-dogen",
      to: "psy-morita",
      note: "Morita's arugamama, accepting feelings as they are while doing what needs doing, is often compared to Zen practice, though Morita grounded it in medicine.",
      cross: true,
    },
    {
      from: "phil-roman-stoics",
      to: "psy-ellis-beck",
      note: "Ellis traced his method to Epictetus: people are disturbed not by things but by their judgements about them.",
      cross: true,
    },
    {
      from: "phil-nietzsche",
      to: "psy-frankl",
      note: "Frankl's motto comes from Nietzsche: whoever has a why to live can bear almost any how.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "psy-lacan",
      note: "Kojève's lectures on Hegel, which Lacan attended in the 1930s, shaped his account of desire as the desire for recognition.",
      cross: true,
    },
    {
      from: "occ-mesmer",
      to: "psy-charcot-janet",
      note: "Mesmer's animal magnetism became Braid's hypnotism, which Charcot brought into the neurology clinic.",
      cross: false,
    },
    {
      from: "psy-jung",
      to: "occ-jung",
      note: "Jung's later studies of alchemy (1944) read the collective unconscious into the Hermetic tradition.",
      cross: false,
    },
    {
      from: "psy-kahneman-tversky",
      to: "econ-kahneman",
      kind: "same-work",
      note: "The same prospect theory, read in Economics as the challenge to rational choice.",
      cross: false,
    },
    {
      from: "acc-turing",
      to: "psy-cognitive-revolution",
      note: "Turing's computing machine gave the cognitive revolution its model of the mind as information processing.",
      cross: false,
    },
    {
      from: "acc-wiener",
      to: "psy-cognitive-revolution",
      note: "Cybernetic feedback gave Miller, Galanter and Pribram their TOTE unit (1960), the cognitive answer to the reflex arc.",
      cross: false,
    },
    {
      from: "psy-anti-psychiatry",
      to: "foucault-discipline",
      note: "Foucault's History of Madness (1961) is the first of his histories of the institutions that shape the people they confine.",
      cross: false,
    },

    // ── Information, Cryptography & Money: same works in other sciences, and new bridges ──
    {
      from: "econ-smith",
      to: "info-smith",
      kind: "same-work",
      note: "The same Wealth of Nations, read here as a distributed information system.",
      cross: false,
    },
    {
      from: "econ-marginalists",
      to: "info-menger",
      kind: "same-work",
      note: "Menger's half of the marginal revolution; here his theory of how money emerges.",
      cross: false,
    },
    {
      from: "econ-marginalists",
      to: "info-walras",
      kind: "same-work",
      note: "Walras's half of the marginal revolution; here general equilibrium as a computation.",
      cross: false,
    },
    {
      from: "econ-mises",
      to: "info-mises",
      kind: "same-work",
      note: "The same essay, read here as the moment economics became a problem of information.",
      cross: false,
    },
    {
      from: "econ-lange",
      to: "info-lange",
      kind: "same-work",
      note: "The same reply to Mises, followed here to Lange's 1967 computer.",
      cross: false,
    },
    {
      from: "econ-hayek",
      to: "info-hayek",
      kind: "same-work",
      note: "The same essay, the founding text of information economics.",
      cross: false,
    },
    {
      from: "lib-hayek-denationalisation",
      to: "info-hayek",
      kind: "same-work",
      note: "Denationalisation of Money, the 1976 half of this entry, in the Libertarian chain.",
      cross: false,
    },
    {
      from: "acc-babbage",
      to: "info-babbage",
      kind: "same-work",
      note: "The same On the Economy of Machinery; here Babbage also builds computers and breaks ciphers.",
      cross: false,
    },
    {
      from: "info-leibniz",
      to: "phil-leibniz",
      note: "Leibniz's philosophy of monads and his binary arithmetic share the dream of a universal calculus.",
      cross: false,
    },
    {
      from: "info-turing",
      to: "acc-turing",
      note: "From the universal machine (1936) to the question of whether machines can think (1950).",
      cross: false,
    },
    {
      from: "acc-wiener",
      to: "info-wiener",
      kind: "same-work",
      note: "The same Cybernetics, read here as a theory of information and control.",
      cross: false,
    },
    {
      from: "econ-game-theory",
      to: "info-von-neumann",
      kind: "same-work",
      note: "The same Theory of Games, in Economics together with Nash.",
      cross: false,
    },
    {
      from: "econ-game-theory",
      to: "info-nash",
      kind: "same-work",
      note: "The same Nash equilibrium, in Economics together with von Neumann and Morgenstern.",
      cross: false,
    },
    {
      from: "econ-kahneman",
      to: "info-simon",
      kind: "same-work",
      note: "Simon's bounded rationality, which Economics pairs with Kahneman and Tversky.",
      cross: false,
    },
    {
      from: "econ-arrow-debreu",
      to: "info-arrow",
      note: "Arrow's general equilibrium (1954) assumed perfect information; his 1962 paper shows how information breaks it.",
      cross: false,
    },
    {
      from: "econ-new-keynesians",
      to: "info-akerlof-spence",
      kind: "same-work",
      note: "The same 'Market for Lemons', in Economics as a root of New Keynesian imperfect-information models.",
      cross: false,
    },
    {
      from: "econ-coase",
      to: "info-benkler",
      note: "Benkler's 'Coase's Penguin' (2002) adds peer production to Coase's choice between firm and market.",
      cross: false,
    },
    {
      from: "lib-chaum",
      to: "info-chaum",
      kind: "same-work",
      note: "The same blind signatures, in the Libertarian chain's cypherpunk line.",
      cross: false,
    },
    {
      from: "lib-hughes",
      to: "info-hughes",
      kind: "same-work",
      note: "The same Cypherpunk's Manifesto, in the Libertarian chain.",
      cross: false,
    },
    {
      from: "lib-proto-bitcoin",
      to: "info-szabo",
      kind: "same-work",
      note: "Szabo's bit gold, which the Libertarian chain groups with Back, Dai and Finney.",
      cross: false,
    },
    {
      from: "lib-proto-bitcoin",
      to: "info-back-dai",
      kind: "same-work",
      note: "Hashcash and b-money, which the Libertarian chain groups with Szabo and Finney.",
      cross: false,
    },
    {
      from: "lib-satoshi",
      to: "info-satoshi",
      kind: "same-work",
      note: "The same white paper, read in Libertarianism as sound money and here as cryptography plus game theory.",
      cross: false,
    },
    {
      from: "info-ethereum",
      to: "acc-dacc",
      note: "Ethereum's founder brings mechanism design into the AI debate with d/acc (2023).",
      cross: false,
    },
    {
      from: "psy-skinner",
      to: "info-zuboff",
      note: "Zuboff calls surveillance capitalism's power 'instrumentarian' and traces it to Skinner's behaviourism.",
      cross: false,
    },
    {
      from: "info-shannon",
      to: "psy-cognitive-revolution",
      note: "Miller measured the span of memory in Shannon's bits ('The Magical Number Seven', 1956).",
      cross: false,
    },

    // The Bible: individual whole books radiating into all 11 other sciences
    {
      from: "bib-1-samuel",
      to: "bible",
      kind: "same-work",
      note: "1 Samuel's warning on kings taxing and conscripting is one of the three core biblical anchors of Political Science.",
      cross: false,
    },
    {
      from: "bible",
      to: "bib-matthew",
      kind: "same-work",
      note: "Matthew's 'render unto Caesar' sets the distinction between earthly and divine obligation.",
      cross: false,
    },
    {
      from: "bible",
      to: "bib-romans",
      kind: "same-work",
      note: "Romans frames Christian subjection to governing authorities as ordained under God.",
      cross: false,
    },
    {
      from: "bib-genesis",
      to: "filmer-patriarcha",
      note: "Filmer bases his entire defense of divine-right monarchy on Adam's patriarchal rule in Genesis.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "locke-two-treatises",
      note: "Locke's First Treatise demolishes Filmer's Genesis reading line by line to ground natural equality.",
      cross: true,
    },
    {
      from: "bib-job",
      to: "hobbes-leviathan",
      note: "Hobbes takes the title 'Leviathan' directly from the terrifying sea-beast of Job.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "phil-maimonides",
      note: "Maimonides harmonizes Genesis creation and Hebrew Scripture with Aristotelian philosophy.",
      cross: true,
    },
    {
      from: "bib-romans",
      to: "phil-augustine",
      note: "Romans sparks Augustine's conversion and shapes his philosophy of the divided will and grace.",
      cross: false,
    },
    {
      from: "bib-genesis",
      to: "phil-kierkegaard",
      note: "Kierkegaard builds Fear and Trembling on Abraham's binding of Isaac in Genesis.",
      cross: true,
    },
    {
      from: "bib-matthew",
      to: "phil-nietzsche",
      note: "Nietzsche targets the Beatitudes and Sermon on the Mount as the archetype of 'slave morality.'",
      cross: true,
    },
    {
      from: "bib-exodus",
      to: "phil-pascal",
      note: "Pascal contrasts the God of Abraham, Isaac, and Jacob (Exodus) with the God of the philosophers.",
      cross: true,
    },
    {
      from: "bib-psalms",
      to: "world-zera-yacob",
      note: "Ethiopian rationalist Zera Yacob meditates on the Psalms while testing sectarian dogmas by reason.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "world-iqbal",
      note: "Muhammad Iqbal rereads the Adam narrative of Genesis alongside Qur'anic vicegerency as human creativity.",
      cross: true,
    },
    {
      from: "bib-john",
      to: "world-nishitani",
      note: "Nishitani engages Christian kenosis and Logos in dialogue with Buddhist śūnyatā.",
      cross: true,
    },
    {
      from: "bib-deuteronomy",
      to: "econ-aquinas",
      note: "Aquinas's prohibitions on usury and fraud draw directly on Deuteronomic lending and just-measure laws.",
      cross: true,
    },
    {
      from: "bib-1-samuel",
      to: "lib-locke",
      note: "1 Samuel's critique of royal extraction reinforces Lockean limits on state taxation and property.",
      cross: true,
    },
    {
      from: "bib-deuteronomy",
      to: "war-augustine",
      note: "Augustine wrestles with Deuteronomic warfare commands when formulating Just War limits.",
      cross: false,
    },
    {
      from: "bib-matthew",
      to: "war-aquinas",
      note: "Aquinas reconciles Matthew's 'turn the other cheek' with Just War duties of rulers.",
      cross: true,
    },
    {
      from: "bib-1-samuel",
      to: "war-bernard",
      note: "Bernard of Clairvaux draws on Davidic kingship and holy war imagery for the Templars.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "theo-hebrew-bible",
      note: "Genesis opens the Hebrew Bible's foundation of creation, fall, and covenant promise.",
      cross: false,
    },
    {
      from: "bib-matthew",
      to: "theo-gospels",
      kind: "same-work",
      note: "Matthew anchors the Synoptic Gospel proclamation of the Kingdom and Torah fulfillment.",
      cross: false,
    },
    {
      from: "bib-romans",
      to: "theo-paul",
      kind: "same-work",
      note: "Romans is Paul's fullest theological statement of justification by faith apart from works of the Law.",
      cross: false,
    },
    {
      from: "bib-john",
      to: "theo-john",
      kind: "same-work",
      note: "The Gospel of John bridges Jewish wisdom and Greek Logos philosophy in Christian theology.",
      cross: false,
    },
    {
      from: "bib-jeremiah",
      to: "theo-kitamori",
      note: "Kitamori Kazō builds his Theology of the Pain of God directly on Jeremiah's suffering divine heart.",
      cross: true,
    },
    {
      from: "bib-luke-acts",
      to: "theo-gutierrez",
      note: "Liberation theology draws heavily on Luke's 'good news to the poor' and Jubilee mission.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "occ-sefer-yetzirah",
      note: "Sefer Yetzirah models creation on the Hebrew letters and ten sefirot rooted in Genesis.",
      cross: false,
    },
    {
      from: "bib-genesis",
      to: "occ-zohar",
      note: "The Zohar unfolds as a mystical Kabbalistic commentary on Genesis and the Torah.",
      cross: true,
    },
    {
      from: "bib-ezekiel",
      to: "occ-luria",
      note: "Ezekiel's Merkabah chariot-throne vision underpins Lurianic and Jewish mystical speculation.",
      cross: true,
    },
    {
      from: "bib-john",
      to: "occ-gnostics",
      note: "Early Gnostics heavily reinterpreted John's Logos, light, and pneuma in Nag Hammadi texts.",
      cross: false,
    },
    {
      from: "bib-revelation",
      to: "acc-teilhard",
      note: "Teilhard's Omega Point transposes Revelation's cosmic consummation into evolutionary history.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "acc-butler",
      note: "Samuel Butler riffs on Genesis creation and Darwinian evolution to imagine self-evolving machines.",
      cross: true,
    },
    {
      from: "bib-romans",
      to: "psy-augustine",
      note: "Paul's inner conflict in Romans ('what I want to do, I do not do') anchors Augustine's divided will.",
      cross: false,
    },
    {
      from: "bib-job",
      to: "psy-jung",
      note: "Jung's Answer to Job reads Job's whirlwind encounter as a psychological transformation of the divine image.",
      cross: true,
    },
    {
      from: "bib-ecclesiastes",
      to: "psy-frankl",
      note: "Viktor Frankl's search for meaning confronts Ecclesiastes's abyss of vanity and suffering.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "psy-peterson",
      note: "Jordan Peterson interprets Genesis stories of chaos, order, and sacrifice as archetypal psychology.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "info-leibniz",
      note: "Leibniz saw binary arithmetic (1 and 0) as an emblem of Genesis creation out of nothing.",
      cross: true,
    },
    {
      from: "bib-leviticus",
      to: "info-ostrom",
      note: "Levitical commons and periodic Jubilee rules offer ancient institutional parallels to Ostrom's commons governance.",
      cross: true,
    },

    // Literature & Aesthetics bridges across sciences
    {
      from: "lit-homer",
      to: "war-homer",
      kind: "same-work",
      note: "Homer's Iliad anchors both Western epic poetics and the ancient Greek warrior code of honor.",
      cross: false,
    },
    {
      from: "phil-plato",
      to: "lit-plato",
      kind: "same-work",
      note: "Plato's Theory of Forms drives his critique of imitative poetry in Republic X and ascent to Beauty in the Symposium.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "lit-aristotle",
      note: "Aristotle's Poetics applies his hylomorphic realism and ethics to tragedy and mimesis.",
      cross: false,
    },
    {
      from: "bib-song-of-songs",
      to: "lit-dante",
      note: "Biblical bridal mysticism and Song of Songs imagery echo through Dante's Beatrice and Paradiso.",
      cross: true,
    },
    {
      from: "bib-genesis",
      to: "lit-milton",
      note: "Milton's Paradise Lost reimagines Genesis's Creation, Fall, and exile as English blank-verse epic.",
      cross: true,
    },
    {
      from: "lit-genji",
      to: "world-norinaga",
      note: "Motoori Norinaga builds his entire Kokugaku critique of Chinese rationalism on The Tale of Genji's mono no aware.",
      cross: true,
    },
    {
      from: "world-norinaga",
      to: "lit-norinaga-aware",
      note: "Norinaga's Kokugaku revival translates into his poetics defending literature's emotional autonomy.",
      cross: false,
    },
    {
      from: "lit-burke-sublime",
      to: "burke-reflections",
      note: "Burke's early aesthetics of awe, prejudice, and the Sublime foreshadows his conservative political sensibility.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "lit-kant-judgment",
      note: "Kant's Critique of the Power of Judgment completes the critical philosophy by bridging nature and freedom via taste.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "lit-hegel-aesthetics",
      note: "Hegel's Lectures on Aesthetics trace Spirit's historical self-unfolding through Symbolic, Classical, and Romantic art.",
      cross: false,
    },
    {
      from: "lit-shelley-gothic",
      to: "acc-frankenstein",
      kind: "same-work",
      note: "Mary Shelley's Gothic novel serves as both a literary milestone and a foundational critique of technological hubris.",
      cross: false,
    },
    {
      from: "lit-dostoevsky",
      to: "acc-dostoevsky",
      kind: "same-work",
      note: "Dostoevsky's Notes from Underground confronts utilitarian technological perfection in both literature and critique.",
      cross: false,
    },
    {
      from: "phil-schopenhauer",
      to: "lit-nietzsche-tragedy",
      note: "Nietzsche's Birth of Tragedy adapts Schopenhauer's blind Will and music into Dionysian affirmation.",
      cross: false,
    },
    {
      from: "lit-tragedians",
      to: "psy-freud",
      note: "Freud names the Oedipus complex directly after Sophocles's Oedipus Rex.",
      cross: true,
    },
    {
      from: "psy-freud",
      to: "lit-bloom",
      note: "Harold Bloom models poetic originality on Freudian Oedipal struggle between precursor and ephebe.",
      cross: false,
    },
    {
      from: "phil-heidegger",
      to: "lit-heidegger-art",
      note: "Heidegger extends Being and Time's question of Being into art as the unconcealment of World and Earth.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "lit-benjamin",
      note: "Walter Benjamin applies historical materialism to photography, cinema, and the shattering of aura.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "lit-adorno",
      note: "Adorno translates Marxist commodity fetishism into the Frankfurt School critique of the culture industry.",
      cross: false,
    },
    {
      from: "lit-mishima",
      to: "war-mishima",
      note: "Mishima's aesthetic obsession with beauty and death bridges his novels and his Hagakure bushidō essays.",
      cross: false,
    },
    {
      from: "lit-heidegger-art",
      to: "theo-balthasar",
      note: "Hans Urs von Balthasar engages Heideggerian aesthetics of glory and unconcealment in The Glory of the Lord.",
      cross: false,
    },
    {
      from: "bib-job",
      to: "lit-auerbach",
      note: "Auerbach contrasts biblical psychological depth (Job, Abraham) against Homeric foreground in Mimesis.",
      cross: true,
    },
    {
      from: "lit-borges",
      to: "acc-baudrillard",
      note: "Baudrillard opens Simulacra and Simulation with Borges's fable of the 1:1 map eclipsing territory.",
      cross: false,
    },
    {
      from: "lit-jameson",
      to: "acc-fisher",
      note: "Mark Fisher develops Jameson's postmodern waning of the future into Capitalist Realism.",
      cross: false,
    },
    {
      from: "lit-mishima",
      to: "theo-endo",
      note: "Postwar Japanese contemporaries Mishima and Endō Shūsaku pose rival responses to Western modernity and transcendence.",
      cross: false,
    },

    // === LAW & JURISPRUDENCE BRIDGES (20) ===
    {
      from: "bib-exodus",
      to: "law-aquinas",
      note: "Aquinas's Treatise on Law treats the Mosaic Covenant and Decalogue in Exodus as the exemplar of revealed divine law.",
      cross: true,
    },
    {
      from: "world-han-feizi",
      to: "law-tang-legalism",
      note: "Han Feizi's Legalist statecraft of uniform penal statutes (fa) is institutionalized—and tempered by Confucianism—in the Tang Code.",
      cross: true,
    },
    {
      from: "law-cicero",
      to: "phil-cicero",
      note: "De Legibus derives law from right reason in nature; Cicero's later dialogues and On Duties (44 BC) examine the Stoic ethics behind that idea.",
      cross: false,
    },
    {
      from: "cicero-republic",
      to: "law-cicero",
      kind: "same-work",
      note: "De Legibus serves as the legal sequel to De Re Publica, translating Cicero's constitutional commonwealth into statutory and natural law.",
      cross: false,
    },
    {
      from: "phil-aquinas",
      to: "law-aquinas",
      kind: "same-work",
      note: "Aquinas's Aristotelian metaphysics of essence and teleology provides the philosophical foundation for his four-tier Treatise on Law.",
      cross: false,
    },
    {
      from: "theo-aquinas",
      to: "law-aquinas",
      kind: "same-work",
      note: "The Summa Theologiae integrates eternal, natural, human, and divine law within Catholic sacramental and moral theology.",
      cross: false,
    },
    {
      from: "law-vitoria-suarez",
      to: "lib-salamanca",
      note: "Vitoria, whose lectures De Indis founded the School's law of nations, taught the Thomist natural law that later Salamancans applied to property, prices and money.",
      cross: false,
    },
    {
      from: "grotius-war-peace",
      to: "law-grotius",
      kind: "same-work",
      note: "Grotius's political treatise on sovereign states and just war stands simultaneously as the founding text of modern international law.",
      cross: false,
    },
    {
      from: "hobbes-leviathan",
      to: "law-hobbes-dialogue",
      note: "Hobbes applies Leviathan's sovereign-command theory directly against Sir Edward Coke's common-law constitutionalism.",
      cross: false,
    },
    {
      from: "montesquieu-spirit",
      to: "law-montesquieu",
      kind: "same-work",
      note: "The Spirit of the Laws bridges political theory and comparative jurisprudence through separated powers and legal sociology.",
      cross: false,
    },
    {
      from: "federalist-papers",
      to: "law-us-constitution-marbury",
      note: "Hamilton's Federalist No. 78 articulates the theory of constitutional supremacy and judicial review realized in Marbury v. Madison.",
      cross: false,
    },
    {
      from: "locke-two-treatises",
      to: "law-blackstone",
      note: "Blackstone adapts Lockean natural rights to life, liberty, and property into the foundational categories of English common law.",
      cross: false,
    },
    {
      from: "law-meiji-codes",
      to: "world-maruyama",
      note: "Maruyama Masao analyzes the authoritarian tensions of Meiji constitutionalism and imperial legalism in postwar Japanese thought.",
      cross: false,
    },
    {
      from: "law-schmitt",
      to: "schmitt-political",
      kind: "same-work",
      note: "Schmitt's friend-enemy criterion in The Concept of the Political extends his earlier sovereign-exception jurisprudence in Political Theology.",
      cross: false,
    },
    {
      from: "schmitt-political",
      to: "law-kelsen",
      note: "Kelsen's Pure Theory of Law defends normativist constitutionalism against Schmitt's existential political decisionism.",
      cross: false,
    },
    {
      from: "econ-coase",
      to: "law-posner",
      note: "Coase's transaction-cost theorem provides the analytical engine for Posner's Economic Analysis of Law.",
      cross: false,
    },
    {
      from: "lib-hayek-serfdom",
      to: "law-hayek",
      note: "Hayek expands The Road to Serfdom's Rule-of-Law warning into a full evolutionary jurisprudence of nomos versus thesis.",
      cross: false,
    },
    {
      from: "rawls-justice",
      to: "law-dworkin",
      note: "Dworkin translates Rawlsian egalitarian liberalism and constructive equilibrium into adjudicative 'law as integrity.'",
      cross: false,
    },
    {
      from: "info-szabo",
      to: "law-de-filippi-lex-cryptographia",
      note: "Nick Szabo's smart contracts become the technical subject of De Filippi and Wright's lex cryptographia.",
      cross: false,
    },

    // ── The Antichrist & Totalitarianism: same texts in other sciences, and new bridges ──
    {
      from: "bib-daniel",
      to: "anti-daniel",
      kind: "same-work",
      note: "The same Book of Daniel, read here for its persecuting king, the template of the Antichrist.",
      cross: false,
    },
    {
      from: "bib-revelation",
      to: "anti-revelation-13",
      kind: "same-work",
      note: "The same Revelation, read here for the beast and its mark.",
      cross: false,
    },
    {
      from: "theo-irenaeus",
      to: "anti-irenaeus",
      kind: "same-work",
      note: "The same Against Heresies; Book V gives the first full account of the Antichrist.",
      cross: false,
    },
    {
      from: "augustine-city-of-god",
      to: "anti-augustine",
      kind: "same-work",
      note: "The same City of God; Book XX is where Augustine admits he does not know what restrains the Antichrist.",
      cross: false,
    },
    {
      from: "theo-wycliffe-hus",
      to: "anti-wycliffe-hus",
      kind: "same-work",
      note: "The same Wycliffe and Hus, read here for naming the papacy the Antichrist.",
      cross: false,
    },
    {
      from: "theo-luther",
      to: "anti-luther",
      note: "The Reformation breakthrough of 1517–20 ends in the identification of the pope with the Antichrist.",
      cross: false,
    },
    {
      from: "theo-trent",
      to: "anti-ribera-bellarmine",
      note: "Bellarmine was the chief controversialist of the Church that Trent reformed.",
      cross: false,
    },
    {
      from: "maistre-considerations",
      to: "anti-maistre",
      kind: "same-work",
      note: "The same Considerations on France, read here for the 'satanic' Revolution.",
      cross: false,
    },
    {
      from: "acc-dostoevsky",
      to: "anti-dostoevsky",
      note: "The Underground Man's revolt against the Crystal Palace leads to the Grand Inquisitor's managed paradise.",
      cross: false,
    },
    {
      from: "phil-nietzsche",
      to: "anti-nietzsche",
      note: "The Genealogy of Morals' slave revolt becomes the full indictment of The Antichrist.",
      cross: false,
    },
    {
      from: "acc-huxley",
      to: "anti-dystopias",
      kind: "same-work",
      note: "The same Brave New World, read here as a secular Grand Inquisitor.",
      cross: false,
    },
    {
      from: "theo-barmen",
      to: "anti-barmen-barth",
      kind: "same-work",
      note: "The same Barmen Declaration, read here as the theological refusal of the total state.",
      cross: false,
    },
    {
      from: "schmitt-political",
      to: "anti-schmitt",
      note: "From Political Theology (1922) to the katechon of the Nomos of the Earth (1950).",
      cross: false,
    },
    {
      from: "arendt-human-condition",
      to: "anti-arendt",
      kind: "same-work",
      note: "The same Origins of Totalitarianism, read here beside the religious interpretations of the total state.",
      cross: false,
    },
    {
      from: "acc-ellul",
      to: "anti-ellul",
      note: "From The Technological Society (1954) to his reading of the beast as political power and propaganda.",
      cross: false,
    },
    {
      from: "war-clausewitz",
      to: "anti-girard",
      note: "Battling to the End (Achever Clausewitz) reads Clausewitz's escalation to extremes as an apocalyptic warning.",
      cross: true,
    },
    {
      from: "agamben-homo-sacer",
      to: "anti-agamben",
      note: "From the sovereign exception to the katechon: Agamben's long argument with Schmitt.",
      cross: false,
    },
    {
      from: "acc-yudkowsky",
      to: "anti-thiel",
      note: "Thiel was an early funder of Yudkowsky's Singularity Institute; two decades later he cites calls for a global halt to AI as the 'peace and safety' politics he fears.",
      cross: false,
    },
    {
      from: "acc-superintelligence",
      to: "anti-thiel",
      note: "Bostrom's case for global coordination against AI risk is one of the targets of Thiel's lectures.",
      cross: false,
    },
    {
      from: "lib-seasteading",
      to: "anti-thiel",
      note: "Thiel was an early funder of the Seasteading Institute and wrote 'The Education of a Libertarian' (2009), the background to the lectures' libertarian streak.",
      cross: false,
    },

    // === SOCIOLOGY & ANTHROPOLOGY BRIDGES (22) ===
    {
      from: "ibn-khaldun-asabiyya",
      to: "soc-ibn-khaldun",
      kind: "same-work",
      note: "Ibn Khaldūn's political theory of dynastic cycles and asabiyya simultaneously inaugurates empirical historical sociology (ilm al-umran).",
      cross: false,
    },
    {
      from: "world-ibn-khaldun",
      to: "soc-ibn-khaldun",
      kind: "same-work",
      note: "The Muqaddimah bridges Islamic philosophy of history and comparative sociology of nomad-urban solidarity.",
      cross: false,
    },
    {
      from: "montesquieu-spirit",
      to: "soc-vico-montesquieu",
      kind: "same-work",
      note: "Montesquieu's comparative institutionalism pairs with Vico's New Science as a founding pillar of proto-sociology.",
      cross: false,
    },
    {
      from: "rousseau-social-contract",
      to: "soc-rousseau-ferguson",
      kind: "same-work",
      note: "Rousseau's critique of social inequality feeds directly into Scottish Enlightenment theories of civil society.",
      cross: false,
    },
    {
      from: "tocqueville-democracy",
      to: "soc-tocqueville",
      kind: "same-work",
      note: "Democracy in America stands as both a political classic and a foundational work of comparative ethnographic sociology.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "soc-marx-engels",
      note: "Marx's critique of political economy anchors historical materialism in classical sociological theory.",
      cross: false,
    },
    {
      from: "lib-spencer",
      to: "soc-spencer",
      note: "Spencer's libertarian Social Statics evolves alongside his evolutionary Principles of Sociology.",
      cross: false,
    },
    {
      from: "econ-veblen",
      to: "soc-veblen",
      kind: "same-work",
      note: "Veblen's institutional economics doubles as a sociological ethnography of conspicuous consumption and status emulation.",
      cross: false,
    },
    {
      from: "weber-vocation",
      to: "soc-weber",
      kind: "same-work",
      note: "Weber's political essays on bureaucracy and vocation interlock with his interpretive sociology in Economy and Society.",
      cross: false,
    },
    {
      from: "soc-durkheim",
      to: "psy-social-obedience",
      note: "Durkheim's analysis of social integration and collective pressure anticipates experimental social psychology on conformity and obedience.",
      cross: false,
    },
    {
      from: "soc-mauss",
      to: "lit-girard",
      note: "Maussian gift reciprocity and sacrifice inform Girard's mimetic-desire and scapegoat anthropology of literature.",
      cross: false,
    },
    {
      from: "soc-levi-strauss",
      to: "lit-barthes",
      note: "Lévi-Strauss's structural anthropology catalyzes Roland Barthes's semiotic analysis of modern cultural mythologies.",
      cross: false,
    },
    {
      from: "soc-polanyi",
      to: "econ-institutions",
      note: "Polanyi's embeddedness thesis stands in productive dialogue with New Institutional Economics on how markets depend on social rules.",
      cross: false,
    },
    {
      from: "soc-geertz",
      to: "lit-said",
      note: "Geertz's interpretive reading of cultures intersects with Said's postcolonial critique of how the West represents the Orient.",
      cross: false,
    },
    {
      from: "habermas-public-sphere",
      to: "soc-habermas-soc",
      note: "Habermas's early public-sphere history matures into his systematic two-level Theory of Communicative Action.",
      cross: false,
    },
    {
      from: "foucault-discipline",
      to: "soc-bourdieu",
      note: "Foucault's microphysics of power and Bourdieu's symbolic violence offer rival French anatomies of embodied domination.",
      cross: false,
    },
    {
      from: "info-ostrom",
      to: "soc-scott",
      note: "Ostrom's self-governing commons and Scott's local metis both defend decentralized vernacular knowledge against top-down simplification.",
      cross: false,
    },
    {
      from: "soc-castells",
      to: "info-zuboff",
      note: "Castells's Network Society provides the structural backdrop for Zuboff's critique of behavioral data extraction in surveillance capitalism.",
      cross: false,
    },
    {
      from: "psy-haidt",
      to: "soc-henrich",
      note: "Haidt's moral foundations and Henrich's WEIRD psychology cross-fertilize around how cultural evolution shapes moral intuition.",
      cross: false,
    },

    // === MYTHOLOGY BRIDGES ===
    {
      from: "myth-atrahasis",
      to: "bib-genesis",
      kind: "borrowing",
      note: "Atrahasis and the Mesopotamian flood tablet (Gilgamesh XI) are the ancient Near Eastern backdrop behind the Genesis flood narrative.",
      cross: false,
    },
    {
      from: "myth-sargon",
      to: "bib-exodus",
      kind: "borrowing",
      note: "The Sargon Birth Legend—a baby set adrift in a reed basket sealed with pitch—parallels the Moses infancy story in Exodus 2.",
      cross: false,
    },
    {
      from: "myth-baal",
      to: "bib-psalms",
      kind: "borrowing",
      note: "Ugaritic Baal-cycle imagery of the storm-god riding the clouds and defeating the sea (Yam) echoes across the enthronement Psalms.",
      cross: false,
    },
    {
      from: "myth-genesis",
      to: "bib-genesis",
      kind: "same-work",
      note: "Genesis 1–11 stands in both comparative Near Eastern mythology and the canonical opening of The Bible.",
      cross: false,
    },
    {
      from: "myth-baal",
      to: "anti-daniel",
      kind: "borrowing",
      note: "Daniel 7's 'one like a son of man' coming on the clouds against sea-beasts adapts Canaanite Baal-over-Yam storm-god imagery.",
      cross: false,
    },
    {
      from: "myth-homer-hesiod",
      to: "lit-homer",
      kind: "same-work",
      note: "The Iliad and Odyssey bridge oral mythic tradition and the foundational epics of Western literature.",
      cross: false,
    },
    {
      from: "myth-homer-hesiod",
      to: "phil-plato",
      kind: "reception",
      note: "Plato's Republic critiques Homer and Hesiod's tales of quarreling gods in the name of philosophical theology.",
      cross: false,
    },
    {
      from: "myth-herodotus",
      to: "soc-herodotus",
      kind: "same-work",
      note: "Herodotus's interpretatio graeca compares Egyptian and Greek deities while inaugurating comparative ethnography.",
      cross: false,
    },
    {
      from: "myth-virgil-livy",
      to: "lit-virgil",
      kind: "same-work",
      note: "The Aeneid fuses Roman foundation myth with Augustan epic poetry.",
      cross: false,
    },
    {
      from: "myth-plutarch",
      to: "occ-hermetica",
      kind: "reception",
      note: "Plutarch's philosophical allegorizing of Isis and Osiris feeds Hellenistic Egyptian syncretism in the Corpus Hermeticum.",
      cross: false,
    },
    {
      from: "myth-ovid",
      to: "lit-dante",
      kind: "reception",
      note: "Dante treats Ovid's Metamorphoses as a primary classical storehouse of myth and poetic transformation in the Commedia.",
      cross: true,
    },
    {
      from: "myth-genesis",
      to: "lit-milton",
      kind: "reception",
      note: "Paradise Lost retells Genesis 1–3; its War in Heaven reaches the old combat-myth pattern through the Bible, since Enuma Elish was unknown until the 1870s.",
      cross: true,
    },
    {
      from: "myth-demeter-adonis",
      to: "soc-frazer",
      kind: "reception",
      note: "Frazer's The Golden Bough builds its comparative dying-and-rising god thesis around Demeter, Adonis, and Attis.",
      cross: true,
    },
    {
      from: "myth-kojiki",
      to: "soc-yanagita",
      kind: "reception",
      note: "Yanagita Kunio's Japanese folklore studies compare living rural oral traditions against the classical Kojiki and Nihon shoki.",
      cross: true,
    },
    {
      from: "myth-homer-hesiod",
      to: "psy-freud",
      kind: "reception",
      note: "Freud names his central complex after Oedipus and his life drive after Eros, Hesiod's primordial god; 'Thanatos' for the death drive was his followers' word.",
      cross: true,
    },
    {
      from: "myth-edda",
      to: "psy-jung",
      kind: "reception",
      note: "Jung read Norse and Germanic myth as archetypes of the collective unconscious; his essay 'Wotan' (1936) saw the god reawakening in Nazi Germany.",
      cross: true,
    },
    {
      from: "myth-pie",
      to: "soc-levi-strauss",
      kind: "reception",
      note: "Comparative mythology took two paths from here: Dumézil's Indo-European structures, and Lévi-Strauss's structural analysis of myth, mostly Amerindian, which took Dumézil as an example.",
      cross: true,
    },
    {
      from: "world-laozi",
      to: "myth-huainanzi",
      kind: "development",
      note: "The Huainanzi synthesizes Daoist cosmology from the Daodejing with Han-era Chinese creation and flood myths.",
      cross: false,
    },
    {
      from: "myth-aten",
      to: "bib-psalms",
      kind: "parallel",
      note: "Psalm 104 closely resembles the Great Hymn to the Aten; direct dependence is often argued but contested.",
      cross: false,
    },
    {
      from: "myth-baal",
      to: "bib-isaiah",
      kind: "borrowing",
      note: "Isaiah 27:1's Leviathan, 'the fleeing serpent, the twisting serpent', repeats the Ugaritic description of Lotan almost word for word.",
      cross: false,
    },
    {
      from: "myth-indian-epics",
      to: "world-gita",
      kind: "development",
      note: "The Bhagavad Gita is a book of the Mahabharata.",
      cross: false,
    },
    {
      from: "myth-rigveda",
      to: "world-upanishads",
      kind: "development",
      note: "The Upanishads close the Vedic corpus that begins with the Rigveda.",
      cross: false,
    },
    {
      from: "war-havamal",
      to: "myth-edda",
      kind: "development",
      note: "Hávamál, read in Warrior Philosophy for its ethic, is one of the poems of the Poetic Edda.",
      cross: false,
    },
    {
      from: "myth-kojiki",
      to: "world-norinaga",
      kind: "reception",
      note: "Motoori Norinaga spent over thirty years on the Kojikiden (1798), the commentary that made the Kojiki a national classic.",
      cross: true,
    },
    {
      from: "lit-nietzsche-tragedy",
      to: "myth-wagner",
      note: "The Birth of Tragedy (1872), dedicated to Wagner, hailed his music drama as the rebirth of tragic myth.",
      cross: false,
    },
    {
      from: "econ-hesiod",
      to: "myth-homer-hesiod",
      kind: "development",
      note: "The same Hesiod: Works and Days shares the Theogony's gods and its myth of Prometheus.",
      cross: false,
    },

    // === HISTORY OF SCIENCE & MATHEMATICS BRIDGES (22) ===
    {
      from: "phil-pythagoras",
      to: "sci-pythagoras",
      note: "Pythagorean metaphysics of number simultaneously launches Greek deductive geometry and mathematical harmonics.",
      cross: false,
    },
    {
      from: "psy-hippocrates",
      to: "bio-hippocrates",
      kind: "same-work",
      note: "The Hippocratic Corpus grounds both naturalistic humoral psychology and clinical medicine.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "sci-aristotle",
      note: "Aristotle's Posterior Analytics and Physics unite logical demonstration with biological and physical inquiry.",
      cross: false,
    },
    {
      from: "sci-al-khwarizmi",
      to: "info-fibonacci",
      note: "Fibonacci's Liber Abaci imports al-Khwarizmi's Hindu-Arabic numerals and algebra into European merchant arithmetic.",
      cross: false,
    },
    {
      from: "phil-bacon",
      to: "sci-bacon",
      kind: "same-work",
      note: "Novum Organum bridges early-modern epistemology and programmatic inductive experimental science.",
      cross: false,
    },
    {
      from: "sci-descartes-fermat",
      to: "phil-descartes",
      note: "Cartesian rationalism and Discourse on Method pair directly with La Géométrie's coordinate revolution.",
      cross: false,
    },
    {
      from: "sci-newton-leibniz",
      to: "occ-newton",
      note: "Alongside the Principia and calculus, Newton devoted decades to alchemical manuscripts and biblical prophecy.",
      cross: false,
    },
    {
      from: "sci-newton-leibniz",
      to: "info-leibniz",
      note: "Leibniz's differential calculus and binary arithmetic together anticipate symbolic computation.",
      cross: false,
    },
    {
      from: "sci-newton-leibniz",
      to: "phil-kant",
      note: "Kant's Critique of Pure Reason takes Newtonian physics and Euclidean geometry as synthetic a priori facts requiring explanation.",
      cross: false,
    },
    {
      from: "sci-euler",
      to: "info-babbage",
      note: "Analytical function theory and finite-difference tables motivated Babbage's Difference and Analytical Engines.",
      cross: true,
    },
    {
      from: "bio-darwin-wallace",
      to: "psy-darwin",
      note: "Darwin extended natural selection from On the Origin of Species directly into comparative psychology of emotion.",
      cross: false,
    },
    {
      from: "bio-darwin-wallace",
      to: "acc-butler",
      note: "Samuel Butler's 'Darwin Among the Machines' (1863) immediately applied Darwinian evolution to self-replicating machinery.",
      cross: false,
    },
    {
      from: "sci-carnot-boltzmann",
      to: "psy-helmholtz",
      note: "Helmholtz bridged thermodynamics (conservation of energy) with physiological measurement of nerve speed and perception.",
      cross: false,
    },
    {
      from: "sci-cantor-frege",
      to: "phil-frege-wittgenstein",
      kind: "same-work",
      note: "Frege's Begriffsschrift predicate logic launched both mathematical foundations and 20th-century analytic philosophy.",
      cross: false,
    },
    {
      from: "sci-turing-church",
      to: "info-turing",
      kind: "same-work",
      note: "Turing's 1936 universal machine theorem stands simultaneously as the foundation of computability theory and modern informatics.",
      cross: false,
    },
    {
      from: "sci-turing-church",
      to: "acc-turing",
      note: "From formal computability in 1936, Turing moved to machine intelligence and the imitation game in 1950.",
      cross: false,
    },
    {
      from: "sci-shannon-info",
      to: "info-shannon",
      kind: "same-work",
      note: "Shannon's 1948 information theory unifies statistical physics, digital communication, and modern cryptography.",
      cross: false,
    },
    {
      from: "sci-popper-kuhn",
      to: "popper-open-society",
      note: "Popper extended his anti-dogmatic falsificationism from scientific discovery directly into political philosophy.",
      cross: false,
    },
    {
      from: "sci-popper-kuhn",
      to: "soc-latour",
      note: "Kuhn's historical paradigms opened the door for Latour's sociological ethnography of laboratory science.",
      cross: false,
    },
    {
      from: "sci-quantum-mechanics",
      to: "info-shor",
      note: "Quantum superposition and interference later enabled Shor's polynomial-time factoring algorithm.",
      cross: false,
    },
    {
      from: "sci-godel",
      to: "acc-von-neumann",
      note: "Von Neumann witnessed Gödel's 1930 announcement and carried formal-systems thinking into computer architecture and the singularity.",
      cross: false,
    },

    // === LOGIC BRIDGES (10) ===
    {
      from: "phil-aristotle",
      to: "logic-aristotle",
      kind: "same-work",
      note: "Aristotle's Organon anchors both his wider philosophical system and two millennia of formal syllogistic logic.",
      cross: false,
    },
    {
      from: "sci-euclid",
      to: "logic-euclid",
      kind: "same-work",
      note: "Euclid's Elements serves simultaneously as the model of axiomatic mathematical proof and formal deductive structure.",
      cross: false,
    },
    {
      from: "phil-bacon",
      to: "logic-bacon",
      kind: "same-work",
      note: "Bacon's Novum Organum challenges Aristotelian syllogisms in both epistemology and inductive logic.",
      cross: false,
    },
    {
      from: "logic-leibniz",
      to: "info-leibniz",
      note: "Leibniz's binary arithmetic and Characteristica Universalis are twin halves of his dream of mechanized reasoning.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "logic-kant",
      kind: "same-work",
      note: "Kant's Critique of Pure Reason distinguishes transcendental logic from the formal general logic of his lectures.",
      cross: false,
    },
    {
      from: "sci-cantor-frege",
      to: "logic-frege",
      kind: "same-work",
      note: "Cantor's set theory and Frege's Begriffsschrift jointly launch modern mathematical logic and set-theoretic foundations.",
      cross: false,
    },
    {
      from: "logic-frege",
      to: "phil-frege-wittgenstein",
      kind: "same-work",
      note: "Frege's predicate logic and sense/reference distinction directly launch 20th-century analytic philosophy.",
      cross: false,
    },
    {
      from: "logic-wittgenstein",
      to: "phil-frege-wittgenstein",
      kind: "same-work",
      note: "The Tractatus Logico-Philosophicus turns truth-functional logic into a picture theory of language and metaphysics.",
      cross: false,
    },
    {
      from: "sci-godel",
      to: "logic-godel",
      kind: "same-work",
      note: "Gödel's completeness and incompleteness theorems stand at the center of both mathematical foundations and formal logic.",
      cross: false,
    },
    {
      from: "logic-godel",
      to: "sci-turing-church",
      note: "Gödelian undecidability directly framed the Entscheidungsproblem that Turing and Church resolved in 1936.",
      cross: false,
    },

    // === MEDIA THEORY BRIDGES (10) ===
    {
      from: "phil-plato",
      to: "media-plato-phaedrus",
      note: "Plato's Phaedrus myth of Theuth inaugurates Western media theory by warning that writing weakens living memory.",
      cross: false,
    },
    {
      from: "phil-aristotle",
      to: "media-aristotle-rhetoric",
      note: "Aristotle's Rhetoric systematizes persuasion, ethos, pathos, and logos as civic communication.",
      cross: false,
    },
    {
      from: "sci-shen-kuo",
      to: "media-movable-type",
      note: "Shen Kuo's Dream Pool Essays preserves the earliest eyewitness account of Bi Sheng's ceramic movable type.",
      cross: false,
    },
    {
      from: "media-milton",
      to: "lit-milton",
      note: "Milton's Areopagitica stands beside Paradise Lost as a landmark defense of unlicensed print.",
      cross: false,
    },
    {
      from: "lit-benjamin",
      to: "media-benjamin",
      kind: "same-work",
      note: "Benjamin's Work of Art essay bridges modernist aesthetics and media-technological reproducibility.",
      cross: false,
    },
    {
      from: "lit-adorno",
      to: "media-adorno",
      kind: "same-work",
      note: "Adorno and Horkheimer's Culture Industry chapter bridges critical aesthetics and mass-media critique.",
      cross: false,
    },
    {
      from: "info-shannon",
      to: "media-shannon-weaver",
      kind: "same-work",
      note: "Weaver popularized Shannon's mathematical theory of communication as the foundational sender-channel-receiver model of media.",
      cross: false,
    },
    {
      from: "media-mcluhan",
      to: "acc-baudrillard",
      note: "Baudrillard radicalized McLuhan's 'the medium is the message' into total simulation and hyperreality.",
      cross: false,
    },
    {
      from: "media-baudrillard",
      to: "acc-baudrillard",
      note: "Baudrillard's media essays on simulacra and the Gulf War feed directly into accelerationist hyperreality.",
      cross: false,
    },
    {
      from: "media-eisenstein",
      to: "soc-anderson",
      note: "Eisenstein's print-revolution history complements Benedict Anderson's account of print-capitalism forging imagined nations.",
      cross: false,
    },

    // === COMPARATIVE RELIGION BRIDGES (10) ===
    {
      from: "myth-quran",
      to: "rel-quran",
      kind: "same-work",
      note: "The Qur'an stands in both comparative Near Eastern narrative traditions and the canonical scripture of Islam.",
      cross: false,
    },
    {
      from: "myth-kojiki",
      to: "rel-kojiki",
      kind: "same-work",
      note: "Kojiki and Nihon Shoki function both as mythic chronicles and as foundational texts of Shinto ritual and cosmology.",
      cross: false,
    },
    {
      from: "law-shafii",
      to: "rel-hadith",
      note: "Al-Shāfiʿī's argument that authentic reports of the Prophet are a binding source of law came a generation before the great collections that sifted sound hadith from weak.",
      cross: false,
    },
    {
      from: "rel-biruni",
      to: "world-ibn-khaldun",
      note: "Al-Bīrūnī's non-polemical ethnography of Indian thought anticipates Ibn Khaldūn's comparative science of civilization.",
      cross: false,
    },
    {
      from: "world-laozi",
      to: "rel-daozang",
      note: "The Daodejing sits at the philosophical root of the vast Zhengtong Daozang ritual and alchemical canon.",
      cross: true,
    },
    {
      from: "rel-muller",
      to: "soc-frazer",
      note: "Max Müller's Sacred Books of the East and comparative philology set the stage for Frazer's comparative anthropology of religion.",
      cross: false,
    },
    {
      from: "rel-weber",
      to: "soc-weber",
      note: "Weber's Economic Ethics of the World Religions extends Economy and Society's comparative sociology to China, India, and Israel.",
      cross: false,
    },
    {
      from: "occ-jung",
      to: "rel-eliade",
      note: "Eliade and Jung collaborated at Eranos around sacred archetypes, symbols, and comparative mythology.",
      cross: false,
    },
    {
      from: "soc-geertz",
      to: "rel-asad",
      note: "Talal Asad's Genealogies of Religion directly critiques Geertz's universalizing symbolic definition of religion.",
      cross: false,
    },
    {
      from: "rel-boyer",
      to: "psy-haidt",
      note: "Boyer's cognitive science of religion converges with Haidt's evolutionary moral psychology of sacredness.",
      cross: false,
    },

    // === ENGINEERING BRIDGES (10) ===
    {
      from: "acc-babbage",
      to: "eng-babbage",
      note: "Babbage's mechanical Difference Engine pairs industrial manufacturing theory with precision Victorian engineering.",
      cross: false,
    },
    {
      from: "eng-carnot",
      to: "sci-carnot-boltzmann",
      note: "Carnot's practical analysis of steam-engine efficiency launched theoretical thermodynamics and statistical entropy.",
      cross: false,
    },
    {
      from: "sci-faraday-maxwell",
      to: "eng-edison-tesla",
      note: "Faraday's induction and Maxwell's equations powered Edison, Tesla, and Westinghouse's electrification of society.",
      cross: false,
    },
    {
      from: "sci-faraday-maxwell",
      to: "eng-maxwell-governors",
      note: "Maxwell's 'On Governors' turned steam-engine feedback into mathematical control theory.",
      cross: false,
    },
    {
      from: "eng-feedback",
      to: "info-wiener",
      note: "Bell Labs feedback-amplifier and wartime servomechanism theory directly informed Wiener's Cybernetics.",
      cross: false,
    },
    {
      from: "info-von-neumann",
      to: "eng-edvac",
      note: "The 1945 EDVAC report translated stored-program architecture into electronic computer engineering.",
      cross: false,
    },
    {
      from: "sci-quantum-mechanics",
      to: "eng-transistor",
      note: "Quantum semiconductor physics enabled Bardeen, Brattain, and Shockley's 1947 point-contact transistor.",
      cross: false,
    },
    {
      from: "eng-berners-lee",
      to: "soc-castells",
      note: "Berners-Lee's World Wide Web provided the hypertext infrastructure behind Castells's Network Society.",
      cross: false,
    },
    {
      from: "eng-cerf-kahn",
      to: "law-lessig",
      note: "TCP/IP's end-to-end packet architecture is the core technical layer analyzed in Lessig's 'Code is law.'",
      cross: false,
    },
    {
      from: "eng-transformer",
      to: "cs-alphafold2",
      note: "Attention-based Transformer engineering directly powered AlphaFold's protein-structure breakthroughs.",
      cross: false,
    },

    // === SCIENCE FICTION (BOOKS) BRIDGES (14) ===
    {
      from: "sci-kepler",
      to: "sf-kepler",
      note: "Kepler paired Astronomia Nova's orbital mechanics with Somnium, turning Copernican astronomy into the first hard-science lunar voyage.",
      cross: false,
    },
    {
      from: "acc-frankenstein",
      to: "sf-shelley",
      kind: "same-work",
      note: "Mary Shelley's Frankenstein stands at the root of both technological critique and modern science fiction.",
      cross: false,
    },
    {
      from: "bio-darwin-wallace",
      to: "sf-wells",
      note: "Darwinian natural selection and deep time directly shaped H. G. Wells's Eloi/Morlocks and Martian evolutionary dread.",
      cross: false,
    },
    {
      from: "acc-butler",
      to: "sf-capek",
      note: "Samuel Butler's 'Darwin Among the Machines' anticipated Karel Čapek's fear of engineered labor overtaking its creators.",
      cross: false,
    },
    {
      from: "sf-huxley",
      to: "anti-dystopias",
      kind: "same-work",
      note: "Brave New World anchors both literary dystopian SF and the 20th-century warning against painless totalitarianism.",
      cross: false,
    },
    {
      from: "sf-orwell",
      to: "anti-dystopias",
      kind: "same-work",
      note: "Nineteen Eighty-Four connects SF dystopia directly to political analysis of totalitarian surveillance.",
      cross: false,
    },
    {
      from: "phil-descartes",
      to: "sf-pkd",
      note: "Descartes's evil-demon skepticism becomes Philip K. Dick's signature premise of simulated memories and rigged worlds.",
      cross: true,
    },
    {
      from: "sf-le-guin-left-hand",
      to: "soc-geertz",
      note: "Geertzian interpretive anthropology parallels Ursula K. Le Guin's ethnographic approach to alien societies.",
      cross: false,
    },
    {
      from: "sf-heinlein-moon",
      to: "lib-nozick",
      note: "Heinlein's lunar frontier anarcho-capitalism resonates with Nozick's minimal-state thought experiments.",
      cross: false,
    },
    {
      from: "media-mcluhan",
      to: "sf-gibson",
      note: "McLuhan's 'global village' and electronic nervous system set the conceptual stage for Gibson's cyberspace.",
      cross: false,
    },
    {
      from: "sf-vinge",
      to: "acc-vinge",
      note: "Vernor Vinge dramatized his own Technological Singularity thesis inside A Fire Upon the Deep.",
      cross: false,
    },
    {
      from: "lit-borges",
      to: "sf-ted-chiang",
      note: "Borges's metaphysical fictions directly inspire Ted Chiang's crystalline philosophical SF stories.",
      cross: false,
    },
    {
      from: "econ-game-theory",
      to: "sf-liu-cixin",
      note: "Liu Cixin's Dark Forest theory applies Nash-equilibrium deterrence and asymmetric distrust to interstellar contact.",
      cross: false,
    },
    {
      from: "sf-liu-cixin",
      to: "lit-liu-cixin",
      kind: "same-work",
      note: "The Three-Body Problem stands simultaneously as global hard-SF milestone and modern Chinese literary landmark.",
      cross: false,
    },

    // === ROMANTICISM & URBAN ALIENATION BRIDGES (15) ===
    {
      from: "phil-rousseau",
      to: "rom-rousseau",
      note: "Rousseau's critique of artificial civilization grounds both his philosophy and Romantic solitary interiority.",
      cross: false,
    },
    {
      from: "lit-goethe",
      to: "rom-goethe",
      kind: "same-work",
      note: "The Sorrows of Young Werther stands in both literary aesthetics and the genealogy of modern romantic alienation.",
      cross: false,
    },
    {
      from: "lit-wordsworth-coleridge",
      to: "rom-wordsworth",
      kind: "same-work",
      note: "Lyrical Ballads bridges Romantic poetics and the critique of industrial 'getting and spending.'",
      cross: false,
    },
    {
      from: "acc-frankenstein",
      to: "rom-shelley",
      kind: "same-work",
      note: "Mary Shelley's Creature exposes both industrial Prometheanism and the agony of total social rejection.",
      cross: false,
    },
    {
      from: "phil-kierkegaard",
      to: "rom-kierkegaard",
      note: "Kierkegaard's existential philosophy directly dissects Romantic aestheticism and prescribes concrete commitment.",
      cross: false,
    },
    {
      from: "lit-balzac-flaubert",
      to: "rom-flaubert",
      kind: "same-work",
      note: "Madame Bovary bridges realist literary form and the critique of mass-printed Romantic illusions.",
      cross: false,
    },
    {
      from: "lit-baudelaire",
      to: "rom-baudelaire",
      kind: "same-work",
      note: "Baudelaire's flâneur and urban spleen bridge modernist aesthetics and the lived phenomenology of the metropolis.",
      cross: false,
    },
    {
      from: "acc-dostoevsky",
      to: "rom-underground",
      kind: "same-work",
      note: "Notes from Underground confronts both rationalist utopias and the bitter afterlife of the 1848 Petersburg dreamer.",
      cross: false,
    },
    {
      from: "lit-dostoevsky",
      to: "rom-karamazov-active-love",
      kind: "same-work",
      note: "The Brothers Karamazov's 'active love' is Dostoevsky's own direct reply to his White Nights dreamer and Underground Man.",
      cross: false,
    },
    {
      from: "soc-simmel",
      to: "rom-simmel",
      kind: "same-work",
      note: "Simmel's 'Metropolis and Mental Life' supplies the core sociological diagnosis of urban sensory overload and the blasé shell.",
      cross: false,
    },
    {
      from: "lit-kafka",
      to: "rom-kafka",
      kind: "same-work",
      note: "Kafka's clerks and trials bridge literary modernism and twentieth-century bureaucratic estrangement.",
      cross: false,
    },
    {
      from: "media-debord",
      to: "rom-debord",
      kind: "same-work",
      note: "Debord's Society of the Spectacle links media saturation to the loss of unmediated urban encounters.",
      cross: false,
    },
    {
      from: "sf-ballard",
      to: "rom-ballard",
      note: "Ballard's High-Rise turns brutalist urban isolation into both speculative fiction and architectural-psychological satire.",
      cross: false,
    },
    {
      from: "rom-jane-jacobs",
      to: "soc-scott",
      note: "James C. Scott explicitly builds Seeing Like a State's defense of local metis on Jane Jacobs's critique of Robert Moses.",
      cross: false,
    },
    {
      from: "lit-byung-chul-han",
      to: "rom-han-burnout",
      kind: "same-work",
      note: "Byung-Chul Han's Burnout Society bridges contemporary aesthetics and the critique of digital self-exploitation.",
      cross: false,
    },

    // ── Cinema & Visual Storytelling: bridges from Literature, Media, Philosophy, Psychology, Sci-Fi & Alienation ──
    {
      from: "lit-aristotle",
      to: "cin-griffith",
      note: "Classical Hollywood three-act structure and catharsis adapt Aristotle's Poetics into visual continuity.",
      cross: true,
    },
    {
      from: "lit-shklovsky",
      to: "cin-eisenstein",
      note: "Russian Formalist defamiliarization directly parallels Soviet montage's collision of shots to shock perception.",
      cross: false,
    },
    {
      from: "media-benjamin",
      to: "cin-bazin",
      note: "Benjamin's mechanical reproduction of aura frames Bazin's ontology of the photographic image.",
      cross: false,
    },
    {
      from: "cin-ford-hawks",
      to: "media-adorno",
      note: "Adorno and Horkheimer's Culture Industry targets the standardized Classical Hollywood studio system.",
      cross: false,
    },
    {
      from: "lit-zeami",
      to: "cin-ozu",
      note: "Ozu's restrained stillness and unspoken intervals translate Zeami's yūgen and Noh aesthetics into film.",
      cross: true,
    },
    {
      from: "psy-freud",
      to: "cin-hitchcock",
      note: "Hitchcock turns Freudian repression, dreamwork, and voyeurism into pure thriller suspense.",
      cross: false,
    },
    {
      from: "sf-clarke",
      to: "cin-kubrick",
      note: "Clarke and Kubrick co-developed 2001: A Space Odyssey simultaneously as novel and film.",
      cross: false,
    },
    {
      from: "sf-lem-solaris",
      to: "cin-tarkovsky",
      note: "Tarkovsky adapts Lem's Solaris, shifting its alien epistemology into earthly memory and guilt.",
      cross: false,
    },
    {
      from: "psy-lacan",
      to: "cin-mulvey",
      note: "Mulvey applies Lacanian mirror-stage identification and desire directly to Hollywood spectatorship.",
      cross: false,
    },
    {
      from: "sf-pkd",
      to: "cin-scott-bladerunner",
      note: "Blade Runner adapts Philip K. Dick's Do Androids Dream of Electric Sheep? into neon cyberpunk noir.",
      cross: false,
    },
    {
      from: "phil-deleuze",
      to: "cin-deleuze-cinema",
      note: "Deleuze extends his Bergsonian metaphysics of difference and time into his two-volume philosophy of cinema.",
      cross: false,
    },
    {
      from: "rom-debord",
      to: "cin-wachowskis-matrix",
      note: "The Matrix dramatizes Debord's society of the spectacle as a literal simulated world.",
      cross: false,
    },
    {
      from: "cin-wachowskis-matrix",
      to: "acc-matrix",
      kind: "same-work",
      note: "The same film, read in Cinema for bullet-time style and in Accelerationism as simulated experience.",
      cross: false,
    },
    {
      from: "rom-han-burnout",
      to: "cin-wenders-slow",
      note: "Slow cinema's contemplative attention answers Byung-Chul Han's diagnosis of hyperactive digital burnout.",
      cross: false,
    },

    // ── Play & Game Design: bridges from War, Economics, Sociology, Myth, Media, Psychology, Accelerationism & Cinema ──
    {
      from: "war-sun-tzu",
      to: "gd-go",
      note: "Go's encirclement, initiative, and positional sacrifice mirror Sun Tzu's indirect strategic calculus.",
      cross: false,
    },
    {
      from: "gd-kriegsspiel",
      to: "war-clausewitz",
      note: "The Reisswitz war game (1824) and On War (1832) come from the same Prussian army after Napoleon: the game trained officers in the chance and hidden information Clausewitz theorised.",
      cross: false,
    },
    {
      from: "econ-game-theory",
      to: "gd-diplomacy-avalon",
      note: "Diplomacy turns Cold War bargaining, alliances, and defection into a pure dice-free board game.",
      cross: false,
    },
    {
      from: "soc-goffman",
      to: "gd-caillois",
      note: "Goffman's dramaturgy of social roles parallels Caillois's mimicry and rule-bound play.",
      cross: false,
    },
    {
      from: "gd-huizinga",
      to: "soc-geertz",
      note: "Geertz takes the term 'deep play' from Bentham, but like Huizinga he reads a game, the Balinese cockfight, as a serious expression of its culture.",
      cross: false,
    },
    {
      from: "myth-tolkien",
      to: "gd-dnd",
      note: "Dungeons & Dragons turns Tolkien's races, quests, and worldbuilding into playable tabletop rules.",
      cross: false,
    },
    {
      from: "eng-transistor",
      to: "gd-spacewar-pong",
      note: "Solid-state electronics and CRT displays made real-time digital games like Spacewar! and Pong possible.",
      cross: false,
    },
    {
      from: "media-mcluhan",
      to: "gd-crawford",
      note: "Crawford extends media ecology by defining computer games as a distinct interactive medium.",
      cross: false,
    },
    {
      from: "lit-borges",
      to: "gd-ludology-debate",
      note: "Borges's 'Garden of Forking Paths' is the recurring literary touchstone of hypertext and ergodic ludology.",
      cross: false,
    },
    {
      from: "psy-skinner",
      to: "gd-wow",
      note: "World of Warcraft's loot drops and XP bars operationalize Skinner's variable-ratio reinforcement schedules.",
      cross: false,
    },
    {
      from: "gd-wow",
      to: "acc-sao",
      note: "Sword Art Online fictionalizes the persistent MMO society that World of Warcraft made a global reality.",
      cross: false,
    },
    {
      from: "gd-minecraft",
      to: "acc-chalmers",
      note: "Chalmers uses Minecraft's player-built virtual societies to argue digital worlds are genuinely real.",
      cross: false,
    },
    {
      from: "media-jenkins",
      to: "gd-fortnite-live-service",
      note: "Fortnite realizes Jenkins's convergence culture as an interactive cross-IP social venue.",
      cross: false,
    },
    {
      from: "cin-kurosawa",
      to: "gd-mgs-half-life",
      note: "Kurosawa's cinematic framing and kinetic tension directly inspired Kojima's 3D stealth direction.",
      cross: false,
    },
    {
      from: "cin-miyazaki",
      to: "gd-botw",
      note: "Breath of the Wild channels Studio Ghibli's windswept pastoral wonder and quiet atmosphere into open-world play.",
      cross: false,
    },

    // ── Anime & Manga: bridges across Mythology, Cinema, Games, Sci-Fi, Psychology, Alienation & Accelerationism ──
    {
      from: "myth-kojiki",
      to: "ani-choju-ukiyoe",
      note: "Japanese folkloric yōkai, kami, and woodblock visual culture feed the sequential brushwork of Chōjū-giga and Hokusai.",
      cross: false,
    },
    {
      from: "cin-murnau-lang",
      to: "ani-tezuka-manga",
      note: "Tezuka's manga Metropolis (1949) took its idea from a magazine image of Lang's film, which he said he had not yet seen.",
      cross: false,
    },
    {
      from: "sf-asimov-robots",
      to: "ani-tezuka-manga",
      note: "Astro Boy shares Asimov's empathetic Three Laws robot ethics in humanist manga form.",
      cross: false,
    },
    {
      from: "myth-journey-west",
      to: "ani-dragon-ball",
      note: "Toriyama launches Dragon Ball as a martial-arts parody of Sun Wukong's Journey to the West.",
      cross: true,
    },
    {
      from: "ani-dragon-ball",
      to: "myth-wukong-reception",
      note: "Dragon Ball's Son Goku is the most influential modern global reinvention of the Monkey King myth.",
      cross: false,
    },
    {
      from: "cin-miyazaki",
      to: "ani-takahata-ghibli",
      kind: "same-work",
      note: "The same Studio Ghibli milestone, tracked in world cinema and within the anime lineage alongside Takahata.",
      cross: false,
    },
    {
      from: "cin-otomo",
      to: "ani-akira",
      kind: "same-work",
      note: "The same Akira, tracked in global cinema history and as the peak of Bubble-era cel animation.",
      cross: false,
    },
    {
      from: "ani-berserk",
      to: "gd-dark-souls",
      note: "Hidetaka Miyazaki built Dark Souls's dark-fantasy silhouettes, cursed armor, and tragic atmosphere on Miura's Berserk.",
      cross: false,
    },
    {
      from: "acc-mori",
      to: "ani-ghost-in-the-shell",
      note: "Mori Masahiro's Uncanny Valley and robot-Buddha-nature frame Ghost in the Shell's cyborg identity crisis.",
      cross: false,
    },
    {
      from: "sf-gibson",
      to: "ani-ghost-in-the-shell",
      note: "Shirow and Oshii transpose Gibson's Neuromancer cyberspace into East Asian networked megacities.",
      cross: false,
    },
    {
      from: "psy-freud",
      to: "ani-evangelion",
      note: "Evangelion explicitly stages Freudian ego-boundaries, trauma, and the Hedgehog's Dilemma inside mecha combat.",
      cross: false,
    },
    {
      from: "cin-satoshi-kon",
      to: "ani-kon-satoshi",
      kind: "same-work",
      note: "The same Satoshi Kon, read in Cinema for match-cut editing and in Anime for late-night media-hysteria auteurs.",
      cross: false,
    },
    {
      from: "rom-saito-hikikomori",
      to: "ani-azuma-database",
      note: "Saitō Tamaki's clinical study of hikikomori and Hiroki Azuma's database otaku theory diagnose the same post-bubble withdrawal.",
      cross: false,
    },
    {
      from: "ani-sao-isekai",
      to: "acc-sao",
      kind: "same-work",
      note: "The same Sword Art Online, read in Anime as the isekai template and in Accelerationism as simulated experience.",
      cross: false,
    },
    {
      from: "ani-evangelion",
      to: "gd-nier-last-of-us",
      note: "Yoko Taro explicitly cites Evangelion's apocalyptic mecha trauma as a foundational influence on NieR: Automata.",
      cross: false,
    },
    {
      from: "gd-ultima-wizardry",
      to: "ani-dungeon-meshi",
      note: "Wizardry's classic Japanese dungeon-crawl reception directly shapes Delicious in Dungeon's party ecology.",
      cross: false,
    },
    {
      from: "psy-freud",
      to: "cin-bunuel-dali",
      note: "Buñuel and Dalí's Un Chien Andalou translates Freudian dream-association and repression directly into Surrealist cinema.",
      cross: false,
    },
    {
      from: "cin-disney-fleischer",
      to: "ani-tezuka-manga",
      note: "Tezuka explicitly adapted Disney's expressive large eyes and fluid framing into postwar Japanese story manga.",
      cross: false,
    },
    {
      from: "cin-king-hu-bruce-lee",
      to: "gd-street-fighter",
      note: "Bruce Lee and Hong Kong martial-arts cinema gave fighting games their visual archetype and frame-by-frame impact.",
      cross: false,
    },
    {
      from: "cin-carpenter-cronenberg",
      to: "gd-resident-evil-silent-hill",
      note: "Resident Evil and Silent Hill draw directly on Carpenter's synth dread and Cronenberg's mutating body horror.",
      cross: false,
    },
    {
      from: "cin-kieslowski-haneke",
      to: "gd-portal-bioshock",
      note: "BioShock's critique of obedient player violence echoes Haneke's Funny Games interrogation of spectator complicity.",
      cross: false,
    },
    {
      from: "gd-playing-cards",
      to: "econ-game-theory",
      note: "Von Neumann and Morgenstern built early game-theory minimax proofs directly on simplified Poker.",
      cross: true,
    },
    {
      from: "gd-ace-attorney-vn",
      to: "ani-clannad-key",
      note: "Key's branching visual novels crossed directly from PC adventure games into landmark Kyoto Animation anime.",
      cross: false,
    },
    {
      from: "gd-ace-attorney-vn",
      to: "ani-steins-gate",
      note: "Steins;Gate's anime adaptation translates 5pb.'s branching-timeline visual novel into prestige sci-fi TV.",
      cross: false,
    },
    {
      from: "ani-golgo-lone-wolf",
      to: "cin-tarantino",
      note: "Lone Wolf and Cub's operatic samurai framing directly shaped Tarantino's Kill Bill.",
      cross: false,
    },
    {
      from: "world-dogen",
      to: "ani-houseki-abyss",
      note: "Land of the Lustrous stages Buddhist impermanence and non-attachment across shattering crystalline bodies.",
      cross: true,
    },
    {
      from: "sf-gibson",
      to: "ani-cyberpunk-edgerunners",
      note: "Edgerunners brings Gibson's Neuromancer street-kid cybernetics full circle through Studio Trigger.",
      cross: false,
    },

    // ── Historical Records & Historiography: bridges across Bible, Politics, Sociology, Myth, Philosophy, Economics & Tech ──
    {
      from: "bib-1-2-kings",
      to: "hist-deuteronomistic",
      kind: "same-work",
      note: "The same Deuteronomistic books, read in The Bible as covenant theology and in Historiography as royal chronicle compilation.",
      cross: false,
    },
    {
      from: "soc-herodotus",
      to: "hist-herodotus",
      kind: "same-work",
      note: "The same Histories, read in Sociology for comparative ethnography and here as the birth of historical inquiry.",
      cross: false,
    },
    {
      from: "thucydides-war",
      to: "hist-thucydides",
      kind: "same-work",
      note: "The same Peloponnesian War, read in Political Science for realism and in Historiography for eyewitness evidence.",
      cross: false,
    },
    {
      from: "polybius-histories",
      to: "hist-polybius",
      kind: "same-work",
      note: "The same Histories, read in Political Science for the mixed constitution and here for universal history.",
      cross: false,
    },
    {
      from: "myth-virgil-livy",
      to: "hist-livy",
      kind: "same-work",
      note: "Livy's Ab Urbe Condita bridges Roman foundation myth and civic moral historiography.",
      cross: false,
    },
    {
      from: "myth-tacitus",
      to: "hist-tacitus",
      kind: "same-work",
      note: "Tacitus's Germania bridges ethnographic myth-making and his broader imperial Annals.",
      cross: false,
    },
    {
      from: "augustine-city-of-god",
      to: "hist-augustine-orosius",
      kind: "same-work",
      note: "The same City of God, which decouples Christian providence from Rome's earthly survival.",
      cross: false,
    },
    {
      from: "myth-kojiki",
      to: "hist-nihon-shoki",
      kind: "same-work",
      note: "Kojiki and Nihon Shoki bridge Yamato foundation myth and Japan's Six National Histories.",
      cross: false,
    },
    {
      from: "world-ibn-khaldun",
      to: "hist-ibn-khaldun",
      kind: "same-work",
      note: "The same Muqaddimah, read in World Philosophy for civilization theory and here as historical source criticism.",
      cross: false,
    },
    {
      from: "machiavelli-prince",
      to: "hist-machiavelli-guicciardini",
      note: "Machiavelli's Florentine Histories extends his Discourses on Livy into secular Renaissance historiography.",
      cross: false,
    },
    {
      from: "soc-vico-montesquieu",
      to: "hist-vico",
      kind: "same-work",
      note: "The same New Science, bridging comparative social theory and philosophy of history.",
      cross: false,
    },
    {
      from: "world-norinaga",
      to: "hist-norinaga-kokugaku",
      kind: "same-work",
      note: "Norinaga's Kojiki-den applies Tokugawa Kokugaku philology to ancient Japanese historical records.",
      cross: false,
    },
    {
      from: "phil-hegel",
      to: "hist-hegel-history",
      note: "Hegel's Lectures on the Philosophy of History extend Phenomenology of Spirit into world-historical dialectic.",
      cross: false,
    },
    {
      from: "marx-capital",
      to: "hist-marx-historical",
      note: "Marx's historical materialism in The German Ideology and Eighteenth Brumaire underpins Capital.",
      cross: false,
    },
    {
      from: "hist-spengler-toynbee",
      to: "acc-spengler",
      note: "Spengler's civilizational morphology links technological pessimism in Accelerationism to macro-historiography.",
      cross: false,
    },
    {
      from: "anti-lowith",
      to: "hist-lowith",
      kind: "same-work",
      note: "The same Meaning in History, diagnosing secular progress as disguised Christian eschatology.",
      cross: false,
    },
    {
      from: "hist-foucault-genealogy",
      to: "foucault-discipline",
      note: "Foucault's genealogical method turns archival ruptures into a critique of modern institutions.",
      cross: false,
    },
    {
      from: "soc-anderson",
      to: "hist-anderson-memory",
      kind: "same-work",
      note: "The same Imagined Communities, linking sociological nationalism to Pierre Nora's sites of memory.",
      cross: false,
    },
    {
      from: "fukuyama-end-history",
      to: "hist-fukuyama-huntington",
      kind: "same-work",
      note: "The post-1989 Fukuyama–Huntington debate bridges Political Science and macro-historiography.",
      cross: false,
    },
    {
      from: "soc-wallerstein",
      to: "hist-pomeranz-global",
      note: "Pomeranz's Great Divergence answers Wallerstein's Modern World-System with quantitative Eurasian comparisons.",
      cross: false,
    },

    // ── Computer Science & AI: bridges across Math, Logic, Engineering, Info, Accelerationism, Psychology, Media & Games ──
    {
      from: "sci-al-khwarizmi",
      to: "cs-al-khwarizmi",
      kind: "same-work",
      note: "The same al-Khwārizmī, read in Math for algebra and in CS for the step-by-step concept of an algorithm.",
      cross: false,
    },
    {
      from: "logic-leibniz",
      to: "cs-leibniz-binary",
      note: "Leibniz's Characteristica Universalis and binary arithmetic form the twin roots of symbolic computing.",
      cross: false,
    },
    {
      from: "eng-babbage",
      to: "cs-babbage-lovelace",
      note: "From Babbage's mechanical Difference Engine to the programmable Analytical Engine and Lovelace's Note G.",
      cross: false,
    },
    {
      from: "logic-boole",
      to: "cs-boole",
      kind: "same-work",
      note: "The same Laws of Thought, which turns formal logic into the algebra of digital circuits.",
      cross: false,
    },
    {
      from: "logic-church-turing",
      to: "cs-godel-church-turing",
      kind: "same-work",
      note: "The same Church–Turing thesis, founding both mathematical logic and theoretical computer science.",
      cross: false,
    },
    {
      from: "logic-shannon",
      to: "cs-shannon-switching",
      kind: "same-work",
      note: "Shannon's 1937 switching thesis bridges Boolean logic and digital circuit engineering.",
      cross: false,
    },
    {
      from: "eng-edvac",
      to: "cs-von-neumann",
      kind: "same-work",
      note: "The same EDVAC Report, read in Engineering as hardware design and in CS as stored-program architecture.",
      cross: false,
    },
    {
      from: "acc-turing",
      to: "cs-turing-imitation",
      kind: "same-work",
      note: "Turing's 1950 'Computing Machinery and Intelligence' anchors both AI and technological singularity debates.",
      cross: false,
    },
    {
      from: "psy-cognitive-revolution",
      to: "cs-dartmouth-ai",
      note: "The 1956 Dartmouth Workshop and the Cognitive Revolution co-launched computational models of mind.",
      cross: false,
    },
    {
      from: "media-bush",
      to: "cs-engelbart-demo",
      note: "Vannevar Bush's Memex directly inspired Douglas Engelbart's NLS hypertext and mouse.",
      cross: false,
    },
    {
      from: "info-diffie-hellman",
      to: "cs-diffie-rsa",
      kind: "same-work",
      note: "Public-key cryptography bridges information economics and algorithmic complexity.",
      cross: false,
    },
    {
      from: "eng-cerf-kahn",
      to: "cs-tcp-ip",
      kind: "same-work",
      note: "The same TCP/IP protocol, read in Engineering for packet hardware and in CS for layered internet architecture.",
      cross: false,
    },
    {
      from: "logic-curry-howard",
      to: "cs-ml-types",
      note: "The Curry–Howard correspondence turns logical proofs directly into ML and Haskell type systems.",
      cross: false,
    },
    {
      from: "info-byzantine",
      to: "cs-lamport-paxos",
      note: "Lamport's Byzantine Generals Problem leads straight into Paxos and distributed consensus.",
      cross: false,
    },
    {
      from: "eng-berners-lee",
      to: "cs-www-http",
      kind: "same-work",
      note: "The same CERN proposal, founding the World Wide Web's HTTP/HTML protocol stack.",
      cross: false,
    },
    {
      from: "eng-linux",
      to: "cs-linux-open-source",
      kind: "same-work",
      note: "Linux and the Bazaar model bridge systems engineering and collaborative software craft.",
      cross: false,
    },
    {
      from: "eng-mapreduce",
      to: "cs-pagerank-mapreduce",
      kind: "same-work",
      note: "Google's GFS and MapReduce link planet-scale systems engineering with distributed algorithms.",
      cross: false,
    },
    {
      from: "gd-doom",
      to: "cs-cuda-gpgpu",
      note: "Real-time 3D game rendering drove GPU parallelism before CUDA unlocked it for deep learning.",
      cross: false,
    },
    {
      from: "eng-transformer",
      to: "cs-transformer",
      kind: "same-work",
      note: "The same 'Attention Is All You Need' paper, read as AI systems engineering and core deep-learning architecture.",
      cross: false,
    },
    {
      from: "acc-superintelligence",
      to: "cs-alignment-foundations",
      note: "Bostrom's Superintelligence catalyzed concrete technical research in AI alignment and oversight.",
      cross: false,
    },
    {
      from: "logic-lean",
      to: "cs-formal-ai",
      note: "Lean and Mathlib unite interactive theorem proving with neural proof-search agents.",
      cross: false,
    },
    // ── 11 New Disciplines: Cross-Science Bridges (Music, Art, Linguistics, Bio/Med, Edu, Rhetoric, Horror/Lovecraft, Fantasy, Comics, Food/Ag, Geography) ──
    {
      from: "sci-pythagoras",
      to: "mus-pythagoras",
      kind: "same-work",
      note: "Pythagorean numerical ratios of vibrating strings link mathematics and musical harmonics.",
      cross: false,
    },
    {
      from: "lit-aristotle",
      to: "mus-sama-veda-natyasastra",
      note: "Bharata Muni's Nāṭyaśāstra parallels Aristotle's Poetics by codifying musical rāga and rasa theory.",
      cross: false,
    },
    {
      from: "mus-wagner",
      to: "lit-nietzsche-tragedy",
      note: "Nietzsche's Birth of Tragedy was forged in intense dialogue with Wagner's Gesamtkunstwerk.",
      cross: false,
    },
    {
      from: "myth-wagner",
      to: "mus-wagner",
      kind: "same-work",
      note: "The same Ring cycle, linking Germanic mythopoeia and operatic leitmotif drama.",
      cross: false,
    },
    {
      from: "mus-schoenberg",
      to: "media-adorno",
      note: "Adorno championed Schoenberg's twelve-tone serialism as resistance against the standardized Culture Industry.",
      cross: false,
    },
    {
      from: "cin-leone",
      to: "mus-morricone-williams",
      note: "Morricone's scores shaped Leone's operatic western pacing just as Williams defined New Hollywood myth.",
      cross: false,
    },
    {
      from: "gd-miyamoto-mario",
      to: "mus-kondo-uematsu",
      note: "Koji Kondo and Nobuo Uematsu turned console hardware limits into iconic interactive video-game music.",
      cross: false,
    },
    {
      from: "acc-fisher",
      to: "mus-streaming-ai",
      note: "Algorithmic streaming and generative audio exemplify Mark Fisher's diagnosis of recombinant capitalist culture.",
      cross: false,
    },
    {
      from: "cin-streaming-ai",
      to: "mus-streaming-ai",
      note: "Platform recommendation feeds and synthetic generation reshape both cinema and recorded music in parallel.",
      cross: false,
    },
    {
      from: "mus-beethoven",
      to: "lit-nietzsche-tragedy",
      note: "Beethoven's Ninth Symphony stood at the heart of Nietzsche's Dionysian aesthetics.",
      cross: false,
    },
    {
      from: "myth-homer-hesiod",
      to: "art-parthenon",
      note: "Phidias's Parthenon sculptures translate Homeric and Hesiodic Olympian myth into civic marble proportion.",
      cross: false,
    },
    {
      from: "eng-leonardo",
      to: "art-leonardo",
      note: "The same Leonardo da Vinci, uniting engineering notebooks with sfumato painting and anatomical observation.",
      cross: false,
    },
    {
      from: "phil-kant",
      to: "art-friedrich",
      note: "Caspar David Friedrich's solitary landscapes visualize Kantian and Burkean sublimity.",
      cross: false,
    },
    {
      from: "rom-rousseau",
      to: "art-friedrich",
      note: "Romantic inwardness in nature bridges Rousseau's solitary walker and Friedrich's meditative landscapes.",
      cross: true,
    },
    {
      from: "art-daguerre-photography",
      to: "media-benjamin",
      note: "Benjamin traced how Daguerre's photography shattered the traditional artwork's aura of unique presence.",
      cross: false,
    },
    {
      from: "rom-jane-jacobs",
      to: "art-jane-jacobs",
      kind: "same-work",
      note: "The same Death and Life of Great American Cities, linking urban alienation critique to architectural urbanism.",
      cross: false,
    },
    {
      from: "media-mcluhan",
      to: "art-warhol-pop",
      note: "Warhol's silkscreens dramatize McLuhan's electronic mass-media environment as fine art.",
      cross: false,
    },
    {
      from: "com-hokusai-manga",
      to: "art-ukiyoe",
      note: "Hokusai's woodblock sketchbooks and Edo prints bridge sequential manga and landscape ukiyo-e.",
      cross: false,
    },
    {
      from: "ani-choju-ukiyoe",
      to: "art-ukiyoe",
      note: "Sequential Japanese brushwork from Chōjū-giga feeds into Edo ukiyo-e print compositions.",
      cross: true,
    },
    {
      from: "art-william-morris",
      to: "fan-morris-well",
      note: "William Morris carried his Arts and Crafts medievalism directly into secondary-world prose fantasy.",
      cross: false,
    },
    {
      from: "phil-plato",
      to: "ling-plato-cratylus",
      note: "Plato's Cratylus launches Western philosophy of language by asking whether names fit things by nature or convention.",
      cross: false,
    },
    {
      from: "logic-aristotle",
      to: "ling-aristotle-interpretation",
      kind: "same-work",
      note: "De Interpretatione links Aristotelian syllogistic logic to truth-apt linguistic propositions.",
      cross: false,
    },
    {
      from: "logic-peirce",
      to: "ling-peirce-semiotics",
      note: "Peirce's formal logic and pragmatism ground his icon–index–symbol triadic semiotics.",
      cross: false,
    },
    {
      from: "phil-frege-wittgenstein",
      to: "ling-wittgenstein-investigations",
      kind: "same-work",
      note: "Philosophical Investigations turns logical atomism into ordinary-language 'language games.'",
      cross: false,
    },
    {
      from: "lit-barthes",
      to: "ling-barthes-semiology",
      kind: "same-work",
      note: "Barthes's Mythologies applies Saussurean semiology directly to literary and pop-cultural signs.",
      cross: false,
    },
    {
      from: "phil-derrida",
      to: "ling-derrida-grammatology",
      kind: "same-work",
      note: "Derrida's Of Grammatology deconstructs Saussure's privileging of speech over writing.",
      cross: false,
    },
    {
      from: "psy-cognitive-revolution",
      to: "ling-chomsky-syntactic-structures",
      note: "Chomsky's Syntactic Structures and review of Skinner catalyzed psychology's cognitive revolution.",
      cross: false,
    },
    {
      from: "cs-transformer",
      to: "ling-transformers-attention",
      kind: "same-work",
      note: "Attention Is All You Need turns continuous vector spaces into contextual linguistic computation.",
      cross: false,
    },
    {
      from: "cs-rlhf-chatgpt",
      to: "ling-llm-linguistic-debates",
      note: "Frontier LLMs reignite Chomsky vs. distributional empiricism over syntax, grounding, and meaning.",
      cross: false,
    },
    {
      from: "ling-saussure-course",
      to: "lit-barthes",
      note: "Saussure's structural linguistics supplied the foundational signifier–signified framework for Barthes.",
      cross: false,
    },
    {
      from: "sci-aristotle",
      to: "bio-aristotle",
      kind: "same-work",
      note: "Aristotle's History of Animals grounds comparative zoology alongside his Physics.",
      cross: false,
    },
    {
      from: "cs-alphafold2",
      to: "bio-alphafold-synbio",
      kind: "same-work",
      note: "AlphaFold 2 bridges frontier deep learning and structural molecular biology.",
      cross: false,
    },
    {
      from: "world-confucius",
      to: "edu-confucius-analects",
      kind: "same-work",
      note: "The same Analects, anchoring East Asian moral self-cultivation and civil-service learning.",
      cross: false,
    },
    {
      from: "phil-socrates",
      to: "edu-socrates-plato",
      note: "Socratic elenchus and Plato's Academy define Western dialogical paideia.",
      cross: false,
    },
    {
      from: "phil-rousseau",
      to: "edu-rousseau-emile",
      kind: "same-work",
      note: "The same Émile, linking Romantic naturalism to child-centered progressive pedagogy.",
      cross: false,
    },
    {
      from: "psy-piaget",
      to: "edu-piaget-constructivism",
      note: "Piaget's developmental stages transformed both psychology and constructivist schooling.",
      cross: false,
    },
    {
      from: "psy-vygotsky",
      to: "edu-vygotsky-zpd",
      note: "Vygotsky's Zone of Proximal Development bridges sociocultural psychology and classroom scaffolding.",
      cross: false,
    },
    {
      from: "psy-skinner",
      to: "edu-skinner-programmed",
      note: "Skinner's operant conditioning powered programmed instruction and early teaching machines.",
      cross: false,
    },
    {
      from: "cs-smalltalk-alto",
      to: "edu-papert-mindstorms",
      note: "Papert's Logo and Mindstorms grew alongside Alan Kay's vision of children's personal computing.",
      cross: false,
    },
    {
      from: "cs-rlhf-chatgpt",
      to: "edu-ai-tutoring",
      note: "Conversational LLMs revive Bloom's 2-Sigma individual-tutoring problem while disrupting essays.",
      cross: false,
    },
    {
      from: "edu-dewey-democracy",
      to: "phil-pragmatism",
      note: "Dewey's Democracy and Education operationalizes American pragmatism inside civic schooling.",
      cross: false,
    },
    {
      from: "media-plato-phaedrus",
      to: "rhet-plato-rhetoric",
      kind: "same-work",
      note: "Plato's Phaedrus and Gorgias debate philosophical dialectic against sophistic persuasion.",
      cross: false,
    },
    {
      from: "media-aristotle-rhetoric",
      to: "rhet-aristotle-rhetoric",
      kind: "same-work",
      note: "The same Rhetoric, grounding civic persuasion in ethos, pathos, and logos.",
      cross: false,
    },
    {
      from: "media-lippmann",
      to: "rhet-lippmann-public-opinion",
      kind: "same-work",
      note: "Lippmann's Public Opinion diagnoses manufactured consent in modern mass democracies.",
      cross: false,
    },
    {
      from: "media-bernays",
      to: "rhet-bernays-propaganda",
      kind: "same-work",
      note: "Bernays turned Freudian psychology and WWI propaganda into modern corporate public relations.",
      cross: false,
    },
    {
      from: "media-ellul",
      to: "rhet-ellul-propaganda",
      kind: "same-work",
      note: "Ellul's Propaganda links technological society to total sociological conditioning.",
      cross: false,
    },
    {
      from: "sf-orwell",
      to: "rhet-orwell-language",
      note: "Orwell's Newspeak and 'Politics and the English Language' dissect totalitarian linguistic control.",
      cross: false,
    },
    {
      from: "media-herman-chomsky",
      to: "rhet-herman-chomsky",
      kind: "same-work",
      note: "The same Manufacturing Consent, analyzing institutional media filters in democracies.",
      cross: false,
    },
    {
      from: "media-debord",
      to: "rhet-debord-spectacle",
      kind: "same-work",
      note: "Debord's Spectacle reframes modern persuasion as lived image-mediated passivity.",
      cross: false,
    },
    {
      from: "ling-lakoff-metaphor",
      to: "rhet-lakoff-framing",
      note: "Lakoff applies cognitive conceptual metaphor directly to political framing.",
      cross: false,
    },
    {
      from: "cs-rlhf-chatgpt",
      to: "rhet-ai-persuasion",
      note: "Generative AI enables personalized persuasion and synthetic consensus at internet scale.",
      cross: false,
    },
    {
      from: "lit-shelley-gothic",
      to: "hw-shelley-frankenstein",
      kind: "same-work",
      note: "Frankenstein bridges Romantic literature, science fiction, and modern Gothic horror.",
      cross: false,
    },
    {
      from: "rom-poe",
      to: "hw-poe-usher-heart",
      note: "Poe's urban and Gothic tales link Romantic alienation directly to psychological weird fiction.",
      cross: false,
    },
    {
      from: "psy-freud",
      to: "hw-freud-uncanny",
      note: "Freud's 'The Uncanny' supplies the psychoanalytic theory of repressed dread in Gothic fiction.",
      cross: false,
    },
    {
      from: "lit-kafka",
      to: "hw-kafka-metamorphosis",
      kind: "same-work",
      note: "Kafka's Metamorphosis bridges modernist literature and existential bureaucratic horror.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "lit-borges",
      note: "Borges dedicated 'There Are More Things' (1975) to Lovecraft's memory, though he called him an unwitting parodist of Poe.",
      cross: false,
    },
    {
      from: "acc-fisher",
      to: "rom-fisher",
      kind: "same-work",
      note: "The same Capitalist Realism, read in Accelerationism for the closed political horizon and in Romanticism for depression and lost futures.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "acc-land",
      note: "Nick Land and the CCRU weaponized Lovecraft's Cthulhu Mythos as hyperstitional accelerationism.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "cin-carpenter-cronenberg",
      note: "John Carpenter's Apocalypse Trilogy translates Lovecraftian cosmic dread onto cinema screens.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "gd-dark-souls",
      note: "FromSoftware's cosmic-horror trajectory from Dark Souls to Bloodborne draws straight from Lovecraft.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "ani-junji-ito",
      note: "Junji Ito's spirals and cosmic geometry explicitly inherit Lovecraftian unknowability.",
      cross: false,
    },
    {
      from: "cin-romero-horror",
      to: "hw-romero-dead",
      kind: "same-work",
      note: "Romero's Night of the Living Dead bridges postwar cinema and modern zombie survival horror.",
      cross: false,
    },
    {
      from: "gd-resident-evil-silent-hill",
      to: "hw-silent-hill-2",
      kind: "same-work",
      note: "Silent Hill 2 turns psychological trauma into interactive survival horror.",
      cross: false,
    },
    {
      from: "ani-berserk",
      to: "hw-bloodborne-cosmic",
      note: "Bloodborne fuses Berserk's gothic nightmare with Lovecraftian cosmic revelation.",
      cross: false,
    },
    {
      from: "acc-fisher",
      to: "hw-fisher-thacker",
      note: "Fisher and Thacker bring weird fiction directly into contemporary speculative philosophy.",
      cross: false,
    },
    {
      from: "lit-homer",
      to: "fan-beowulf",
      note: "Beowulf stands beside Homeric epic as a foundational heroic dragon-and-monster poem.",
      cross: true,
    },
    {
      from: "myth-journey-west",
      to: "fan-journey-west",
      kind: "same-work",
      note: "Wu Cheng'en's Journey to the West bridges Chinese folk-religious myth and epic quest fantasy.",
      cross: false,
    },
    {
      from: "fan-perrault-grimm",
      to: "myth-grimm",
      note: "The Brothers Grimm bridge comparative European mythology and the modern fairy-tale canon.",
      cross: false,
    },
    {
      from: "myth-tolkien",
      to: "fan-tolkien-lotr",
      kind: "same-work",
      note: "The same Lord of the Rings, tracked in Mythology as synthetic mythopoeia and here as modern fantasy's hinge.",
      cross: false,
    },
    {
      from: "gd-dnd",
      to: "fan-dnd-gygax",
      kind: "same-work",
      note: "Dungeons & Dragons turned Vance, Howard, and Tolkien into interactive tabletop fantasy rules.",
      cross: false,
    },
    {
      from: "sf-le-guin-left-hand",
      to: "fan-leguin-earthsea",
      note: "Le Guin brought Taoist balance and anthropological depth across both SF and Earthsea fantasy.",
      cross: false,
    },
    {
      from: "sf-gene-wolfe",
      to: "fan-wolfe-new-sun",
      kind: "same-work",
      note: "The Book of the New Sun straddles Jack Vance-inspired dying-earth fantasy and hard SF.",
      cross: false,
    },
    {
      from: "ani-miyazaki-lupin-nausicaa",
      to: "fan-ghibli-nausicaa",
      kind: "same-work",
      note: "Miyazaki's ecological mythopoeia bridges Japanese anime and global fantasy cinema.",
      cross: false,
    },
    {
      from: "ani-berserk",
      to: "fan-miura-berserk",
      kind: "same-work",
      note: "Berserk's monumental dark fantasy bridges seinen manga and Western/Japanese grimdark games.",
      cross: false,
    },
    {
      from: "gd-dark-souls",
      to: "fan-miyazaki-elden-ring",
      kind: "same-work",
      note: "Hidetaka Miyazaki and George R. R. Martin's Elden Ring bridges Soulsborne design and epic fantasy.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "fan-mieville-bas-lag",
      note: "China Miéville's Bas-Lag merges Lovecraftian weird fiction with urban political fantasy.",
      cross: false,
    },
    {
      from: "ani-choju-ukiyoe",
      to: "com-choju-giga",
      kind: "same-work",
      note: "Heian-era Chōjū-giga scrolls stand as a shared root of both Japanese manga and global sequential art.",
      cross: false,
    },
    {
      from: "ani-tezuka-manga",
      to: "com-tezuka",
      kind: "same-work",
      note: "Osamu Tezuka's cinematic manga grammar bridges Japanese anime/manga and world comics.",
      cross: false,
    },
    {
      from: "myth-marvel-thor",
      to: "com-marvel-silver",
      note: "Kirby and Lee's Silver Age Marvel fused Norse/heroic myth with serialized comic soap opera.",
      cross: false,
    },
    {
      from: "ani-akira",
      to: "com-akira",
      note: "Akira bridges Katsuhiro Ōtomo's landmark cyberpunk manga and global sequential art.",
      cross: false,
    },
    {
      from: "ani-dragon-ball",
      to: "com-dragon-ball",
      kind: "same-work",
      note: "Toriyama's Dragon Ball panel flow influenced both anime action and global comic creators.",
      cross: false,
    },
    {
      from: "ani-one-piece",
      to: "com-one-piece",
      kind: "same-work",
      note: "Oda's One Piece represents the global zenith of serialized sequential manga storytelling.",
      cross: false,
    },
    {
      from: "com-marvel-silver",
      to: "cin-spiderverse",
      note: "Spider-Verse translates Kirby-era halftone comic panels into stepped 3D animation.",
      cross: false,
    },
    {
      from: "com-watchmen",
      to: "cin-nolan",
      note: "Watchmen's deconstructionist superhero realism shaped 21st-century prestige comic-book cinema.",
      cross: false,
    },
    {
      from: "hist-royal-annals",
      to: "food-yale-culinary-tablets",
      note: "Mesopotamian cuneiform tablets preserve humanity's earliest written administrative and culinary recipes.",
      cross: false,
    },
    {
      from: "econ-malthus",
      to: "food-malthus",
      kind: "same-work",
      note: "Malthus's population-versus-harvest essay bridges classical political economy and agricultural history.",
      cross: false,
    },
    {
      from: "food-pasteurization-beeton",
      to: "bio-pasteur",
      note: "Pasteur's microbiology transformed fermentation, dairy safety, and industrial food preservation.",
      cross: false,
    },
    {
      from: "bio-carson",
      to: "food-carson-organic",
      kind: "same-work",
      note: "Rachel Carson's Silent Spring catalyzed the modern organic-farming and ecological-food movements.",
      cross: false,
    },
    {
      from: "food-borlaug-green-rev",
      to: "soc-scott",
      note: "James C. Scott's Seeing Like a State critiques monoculture high-modernist agriculture like the Green Revolution.",
      cross: false,
    },
    {
      from: "bio-crispr",
      to: "food-precision-ag",
      note: "CRISPR gene editing extends crop domestication into programmable molecular agriculture.",
      cross: false,
    },
    {
      from: "food-columbian-exchange",
      to: "hist-pomeranz-global",
      note: "New World calories (potatoes and maize) underpin Pomeranz's Great Divergence demographic shifts.",
      cross: true,
    },
    {
      from: "food-slow-food",
      to: "rom-murata-han-contemplative",
      note: "Slow Food's defense of unhurried meals and ritual echoes Byung-Chul Han's contemplative critique.",
      cross: false,
    },
    {
      from: "hist-herodotus",
      to: "geo-herodotus",
      kind: "same-work",
      note: "Herodotus's Histories joins ethnographic inquiry with continental Mediterranean geography.",
      cross: false,
    },
    {
      from: "sci-ptolemy",
      to: "geo-ptolemy",
      note: "Ptolemy's Geographia applied mathematical astronomy and coordinates directly to world mapping.",
      cross: false,
    },
    {
      from: "bio-humboldt",
      to: "geo-humboldt",
      kind: "same-work",
      note: "Alexander von Humboldt's isotherms and plant zones unite biogeography and physical geography.",
      cross: false,
    },
    {
      from: "geo-john-snow",
      to: "bio-john-snow",
      kind: "same-work",
      note: "John Snow's Broad Street cholera map founded both modern epidemiology and spatial GIS reasoning.",
      cross: false,
    },
    {
      from: "cs-www-http",
      to: "geo-google-osm",
      note: "Web protocols and open collaboration turned planetary cartography into live crowdsourced maps.",
      cross: false,
    },
    {
      from: "cs-multimodal-world",
      to: "geo-geoai-digital-earth",
      note: "Vision foundation models and satellite streams converge into real-time planetary Digital Twins.",
      cross: false,
    },
    {
      from: "geo-marie-tharp",
      to: "sci-plate-tectonics",
      note: "Tharp's maps of the ocean floor, with the rift valley of the Mid-Atlantic Ridge, became key evidence for seafloor spreading and plate tectonics.",
      cross: false,
    },
    // === SAME WORK & SAME THINKER, second pass ===
    // Joins entries for one work (kind "same-work") or one thinker listed under several subjects,
    // plus first links for entries that had none.
    // Isolated entries
    {
      from: "eng-imhotep",
      to: "art-egypt-canon",
      note: "Djoser's step pyramid at Saqqara began the pyramid age whose smooth-sided stone geometry culminates at Giza.",
      cross: false,
    },
    {
      from: "bio-charaka-sushruta",
      to: "food-ayurvedic-dietetics",
      kind: "same-work",
      note: "The same Charaka Samhita, read in Biology & Medicine for its system of internal medicine and in Food for its rules on diet, season and constitution.",
      cross: false,
    },
    {
      from: "law-hammurabi",
      to: "bib-exodus",
      kind: "parallel",
      note: "The goring-ox rules of Exodus 21 closely resemble Hammurabi's laws 250–252; whether by direct borrowing or a shared Near Eastern legal tradition is debated.",
      cross: false,
    },
    {
      from: "mus-sama-veda-natyasastra",
      to: "lit-bharata",
      kind: "same-work",
      note: "The same Nāṭyaśāstra, read in Music for its scales and rhythm and in Literature for the theory of rasa.",
      cross: false,
    },
    // Same work or same thinker, antiquity and Asia
    {
      from: "bio-galen",
      to: "food-ayurvedic-dietetics",
      note: "Galen also wrote on the powers of foodstuffs, so his humoral medicine treats cooking and diet as part of the physician's art.",
      cross: false,
    },
    {
      from: "phil-anaximander",
      to: "geo-anaximander-hecataeus",
      note: "The philosopher of the boundless is also credited by later Greek writers with the first Greek map of the inhabited world.",
      cross: false,
    },
    {
      from: "phil-parmenides",
      to: "logic-eleatics",
      kind: "same-work",
      note: "The same poem, read in Philosophy for its doctrine of unchanging Being and in Logic for its argument from reason alone.",
      cross: false,
    },
    {
      from: "phil-zeno-elea",
      to: "logic-eleatics",
      kind: "same-work",
      note: "The same paradoxes of motion, read in Philosophy as a defence of Parmenides and in Logic as early arguments by reduction to absurdity.",
      cross: false,
    },
    {
      from: "phil-sophists",
      to: "rhet-gorgias-sophists",
      note: "Protagoras's human measure and Gorgias's skepticism are the philosophical side of the art of persuasion the Sophists taught.",
      cross: false,
    },
    {
      from: "phil-sophists",
      to: "edu-sophists-isocrates",
      note: "The same Protagoras, followed here as a paid teacher who claimed that civic excellence can be taught.",
      cross: false,
    },
    {
      from: "edu-sophists-isocrates",
      to: "rhet-isocrates-against-sophists",
      kind: "same-work",
      note: "The same Against the Sophists, read in Education as the programme of a school and in Rhetoric as a defence of cultivated public speech.",
      cross: false,
    },
    {
      from: "plato-republic",
      to: "edu-socrates-plato",
      kind: "same-work",
      note: "The same Republic, read in Education for its lifelong curriculum of gymnastics, music, mathematics and dialectic.",
      cross: false,
    },
    {
      from: "aristotle-politics",
      to: "edu-aristotle-lyceum",
      kind: "same-work",
      note: "The same Politics, whose Book VIII argues that schooling should be public and common to all citizens.",
      cross: false,
    },
    {
      from: "bio-theophrastus",
      to: "food-archestratus-theophrastus",
      kind: "same-work",
      note: "The same Enquiry into Plants, read in Biology & Medicine as the start of botany and in Food for its crops and cultivation.",
      cross: false,
    },
    {
      from: "phil-stoics",
      to: "logic-stoics",
      note: "Logic was one of the three parts of Zeno's philosophy, with physics and ethics; Chrysippus built it into a full theory of inference.",
      cross: false,
    },
    {
      from: "logic-stoics",
      to: "ling-stoic-lekta",
      note: "The propositions of Chrysippus's logic are complete lekta, the 'sayables' that the Stoic theory of language sets apart from words and things.",
      cross: false,
    },
    {
      from: "myth-berossus-manetho",
      to: "hist-manetho-berossus",
      kind: "same-work",
      note: "The same two histories, read in Mythology for their flood hero and gods and in Historiography for their king lists and chronology.",
      cross: false,
    },
    {
      from: "hist-xenophon",
      to: "econ-xenophon",
      note: "The soldier-historian of the Anabasis carries his interest in leadership into the running of an estate in the Oeconomicus.",
      cross: false,
    },
    {
      from: "eng-archimedes",
      to: "sci-archimedes",
      note: "The lever is both a machine and a method: in The Method Archimedes balances figures on an imagined lever to discover areas and volumes.",
      cross: false,
    },
    {
      from: "media-acta-diurna",
      to: "hist-caesar-sallust",
      note: "The consul who ordered public business published in 59 BC soon shaped Rome's view of his own wars through the Commentaries.",
      cross: false,
    },
    {
      from: "info-caesar",
      to: "hist-plutarch-suetonius",
      note: "Caesar's cipher is known chiefly from Suetonius, who describes the three-letter shift in his Life of Julius Caesar.",
      cross: false,
    },
    {
      from: "rhet-cicero-de-oratore",
      to: "edu-cicero-artes",
      kind: "same-work",
      note: "The same De Oratore, read in Rhetoric for the orator's craft and in Education for the broad learning it demands.",
      cross: false,
    },
    {
      from: "rhet-cicero-de-oratore",
      to: "cicero-republic",
      note: "The learned orator-statesman of De Oratore (55 BC) is followed by the commonwealth he should serve in On the Republic, begun the next year.",
      cross: false,
    },
    {
      from: "art-vitruvius",
      to: "eng-vitruvius",
      kind: "same-work",
      note: "The same Ten Books, read in Visual Art for proportion and beauty and in Engineering for materials, water supply and machines.",
      cross: false,
    },
    {
      from: "lit-longinus",
      to: "rhet-longinus-sublime",
      kind: "same-work",
      note: "The same On the Sublime, read in Literature as aesthetics and in Rhetoric as a theory of overwhelming an audience.",
      cross: false,
    },
    {
      from: "edu-quintilian",
      to: "rhet-quintilian-institutio",
      kind: "same-work",
      note: "The same Institutio Oratoria, read in Education for its care of the young pupil and in Rhetoric for the complete orator's training.",
      cross: false,
    },
    {
      from: "edu-plutarch-moralia",
      to: "hist-plutarch-suetonius",
      note: "Plutarch's concern with forming character runs from the essays of the Moralia into the Parallel Lives, which study virtue and vice in great men.",
      cross: false,
    },
    {
      from: "edu-plutarch-moralia",
      to: "myth-plutarch",
      note: "Both belong to the collection called the Moralia, which joins practical essays on conduct with On Isis and Osiris.",
      cross: false,
    },
    {
      from: "sci-ptolemy",
      to: "occ-ptolemy",
      note: "The Tetrabiblos presents itself as the companion to the Almagest: first the motions of the heavens, then their supposed effects on earth.",
      cross: false,
    },
    {
      from: "occ-gnostics",
      to: "rel-nag-hammadi",
      kind: "same-work",
      note: "The same Nag Hammadi texts, read in Occultism as Gnostic teaching and in Comparative Religion as the find of 1945 that recovered them.",
      cross: true,
    },
    {
      from: "bib-dead-sea-scrolls",
      to: "rel-nag-hammadi",
      kind: "same-work",
      note: "The same Dead Sea Scrolls, read in The Bible for its text and in Comparative Religion beside the Nag Hammadi codices.",
      cross: false,
    },
    {
      from: "theo-hebrew-bible",
      to: "rel-tanakh",
      kind: "same-work",
      note: "The same scriptures, read in Christian Theology as the ground of its doctrine and in Comparative Religion as the canon of Judaism.",
      cross: false,
    },
    {
      from: "bib-john",
      to: "anti-john-letters",
      note: "The Johannine letters share the Gospel's language of light, truth and the Word made flesh, and call those who deny the last 'antichrists'.",
      cross: false,
    },
    {
      from: "myth-rigveda",
      to: "rel-vedas",
      kind: "same-work",
      note: "The same Rigveda, read in Mythology for Indra and the Puruṣa hymn and in Comparative Religion as the oldest of four Vedas used in ritual.",
      cross: false,
    },
    {
      from: "rel-upanishads",
      to: "world-upanishads",
      kind: "same-work",
      note: "The same Upaniṣads, read in Comparative Religion as scripture and in World Philosophy for the identity of self and brahman.",
      cross: false,
    },
    {
      from: "edu-vedic-gurukula",
      to: "world-upanishads",
      kind: "same-work",
      note: "The same Upaniṣads, read in Education for the dialogue of teacher and student in which they are set.",
      cross: false,
    },
    {
      from: "rel-gathas",
      to: "myth-avesta",
      kind: "same-work",
      note: "The same Avesta, read in Comparative Religion for Zarathustra's hymns and in Mythology for King Yima and the serpent Aži Dahāka.",
      cross: false,
    },
    {
      from: "rel-jainism",
      to: "world-mahavira",
      note: "The same Mahāvīra, whose teaching Comparative Religion follows into the Jain scriptures and World Philosophy into the many-sidedness of truth.",
      cross: false,
    },
    {
      from: "world-laozi",
      to: "rel-daodejing",
      kind: "same-work",
      note: "The same Daodejing, read in World Philosophy as a reply to Confucian order and in Comparative Religion as a scripture of Daoism.",
      cross: false,
    },
    {
      from: "world-zhuangzi",
      to: "rel-daodejing",
      kind: "same-work",
      note: "The same Zhuangzi, read in World Philosophy for its play of perspectives and in Comparative Religion as Daoist scripture.",
      cross: false,
    },
    {
      from: "world-mozi",
      to: "eng-mohists",
      kind: "same-work",
      note: "The same book of Mozi: its core chapters condemn offensive war, and its late chapters teach the engineering of city defence.",
      cross: false,
    },
    {
      from: "world-mencius",
      to: "edu-mencius-xunzi",
      note: "Mencius's belief that people are born with moral sprouts makes teaching a matter of patient cultivation.",
      cross: false,
    },
    {
      from: "world-xunzi",
      to: "edu-mencius-xunzi",
      note: "Xunzi's claim that human nature is bad makes teachers, ritual and long training indispensable.",
      cross: false,
    },
    {
      from: "world-school-of-names",
      to: "logic-names",
      kind: "same-work",
      note: "The same white-horse paradox, read in World Philosophy as a debate on names and reality and in Logic as an analysis of terms.",
      cross: false,
    },
    {
      from: "world-han-feizi",
      to: "rhet-guiguzi-hanfeizi",
      kind: "same-work",
      note: "The same Han Feizi, whose chapter 'The Difficulties of Persuasion' warns advisers how dangerous it is to counsel a ruler.",
      cross: false,
    },
    {
      from: "world-dong-zhongshu",
      to: "edu-taixue-han",
      note: "Dong Zhongshu's proposals to Emperor Wu led toward the Imperial Academy, where his Confucian learning became state schooling.",
      cross: false,
    },
    {
      from: "world-classical-indian",
      to: "logic-nyaya",
      kind: "same-work",
      note: "The same Nyāya Sūtra, read in World Philosophy as one of the classical schools and in Logic for its five-membered argument.",
      cross: false,
    },
    {
      from: "logic-nagarjuna",
      to: "world-nagarjuna",
      kind: "same-work",
      note: "The same Middle Way verses, read in Logic for the fourfold catuṣkoṭi and in World Philosophy for the doctrine of emptiness.",
      cross: false,
    },
    {
      from: "logic-dignaga",
      to: "world-dignaga-dharmakirti",
      kind: "same-work",
      note: "The same Pramāṇasamuccaya, read in Logic for the wheel of reasons and in World Philosophy for its theory of knowledge.",
      cross: false,
    },
    {
      from: "world-dignaga-dharmakirti",
      to: "logic-dharmakirti",
      kind: "same-work",
      note: "The same Pramāṇavārttika, read in World Philosophy for momentary particulars and exclusion and in Logic for what makes a reason valid.",
      cross: false,
    },
    {
      from: "world-gangesha",
      to: "logic-gangesa",
      kind: "same-work",
      note: "The same Tattvacintāmaṇi, read in World Philosophy as a renewal of Nyāya and in Logic for its exact analysis of pervasion.",
      cross: false,
    },
    // Late antiquity to the Renaissance
    {
      from: "phil-augustine",
      to: "edu-augustine-magistro",
      note: "De Magistro, a dialogue with his son Adeodatus soon after his conversion, applies Augustine's idea of inner truth to teaching.",
      cross: false,
    },
    {
      from: "edu-augustine-magistro",
      to: "ling-augustine-signs",
      kind: "same-work",
      note: "The same De Magistro, read in Education for the limits of teaching and in Linguistics for its theory of signs.",
      cross: false,
    },
    {
      from: "ling-augustine-signs",
      to: "rhet-augustine-doctrina",
      kind: "same-work",
      note: "The same De Doctrina Christiana: Linguistics reads its opening books on signs, Rhetoric its fourth book on preaching.",
      cross: false,
    },
    {
      from: "mus-aristoxenus-boethius",
      to: "edu-martianus-capella",
      note: "Boethius's De Institutione Musica served the medieval curriculum as the textbook for music, one of the four arts of the quadrivium.",
      cross: false,
    },
    {
      from: "edu-martianus-capella",
      to: "logic-boethius",
      note: "Boethius's translations of Aristotle and his own treatises gave the trivium its textbooks of logic.",
      cross: false,
    },
    {
      from: "logic-boethius",
      to: "phil-boethius",
      kind: "same-work",
      note: "The same commentaries on Porphyry, read in Logic as the transmission of Aristotle and in Philosophy for the question of universals.",
      cross: false,
    },
    {
      from: "art-hagia-sophia",
      to: "eng-hagia-sophia",
      kind: "same-work",
      note: "The same church, read in Visual Art for its light and mosaics and in Engineering for the dome carried on pendentives.",
      cross: false,
    },
    {
      from: "sci-al-khwarizmi",
      to: "geo-al-khwarizmi-biruni",
      note: "The author of the Algebra also revised Ptolemy's list of coordinates in his Kitāb Ṣūrat al-Arḍ.",
      cross: false,
    },
    {
      from: "geo-al-khwarizmi-biruni",
      to: "rel-biruni",
      note: "Al-Bīrūnī's years around Ghazni and the Punjab gave him both his mountain measurement of the Earth at Nandana and his study of Indian religion.",
      cross: false,
    },
    {
      from: "info-al-kindi",
      to: "mus-al-kindi-farabi",
      note: "The philosopher who counted letters to break ciphers also wrote some of the earliest Arabic treatises on music theory.",
      cross: false,
    },
    {
      from: "mus-al-kindi-farabi",
      to: "phil-farabi-avicenna",
      note: "The same al-Fārābī: his Great Book of Music treats music as a science with its own principles, as his philosophy asks of every science.",
      cross: false,
    },
    {
      from: "phil-farabi-avicenna",
      to: "logic-avicenna",
      kind: "same-work",
      note: "The same Book of Healing, read in Philosophy for its metaphysics and soul and in Logic for its modal and temporal syllogisms.",
      cross: false,
    },
    {
      from: "psy-avicenna",
      to: "bio-ibn-sina",
      kind: "same-work",
      note: "The same Canon of Medicine, read in Psychology for the inner senses and their seats in the brain and in Biology & Medicine as a clinical textbook.",
      cross: false,
    },
    {
      from: "geo-shen-kuo",
      to: "sci-shen-kuo",
      kind: "same-work",
      note: "The same Dream Pool Essays, read in Science for its natural observations and in Geography for the compass and relief maps.",
      cross: false,
    },
    {
      from: "phil-abelard",
      to: "logic-abelard",
      note: "Abelard's answer to the problem of universals rests on the account of words and propositions he works out in the Dialectica.",
      cross: false,
    },
    {
      from: "phil-abelard",
      to: "edu-scholasticism-aquinas",
      kind: "same-work",
      note: "The same Sic et Non, read in Education as a model of teaching by setting authorities against each other.",
      cross: false,
    },
    {
      from: "edu-scholasticism-aquinas",
      to: "theo-aquinas",
      note: "De Magistro is a classroom disputed question; the Summa trims the same form into short articles for beginners in theology.",
      cross: false,
    },
    {
      from: "bio-trotula-hildegard",
      to: "mus-hildegard-notre-dame",
      note: "The same Hildegard of Bingen, abbess, writer on healing plants and composer of the Ordo Virtutum.",
      cross: false,
    },
    {
      from: "rel-maimonides",
      to: "phil-maimonides",
      note: "The codifier of Jewish law opens the Mishneh Torah with God's unity and incorporeality, the themes the Guide takes up for readers troubled by philosophy.",
      cross: false,
    },
    {
      from: "war-llull",
      to: "logic-llull",
      note: "Llull, a former courtier, wrote his manual for knights about the time he began the Art, meant to win converts by argument rather than arms.",
      cross: false,
    },
    {
      from: "logic-llull",
      to: "rhet-scholastic-disputatio",
      kind: "same-work",
      note: "The same Llullian Art, read in Logic for its combining wheels and in Rhetoric as an instrument of missionary persuasion.",
      cross: false,
    },
    {
      from: "ling-dante-vulgari",
      to: "lit-dante",
      note: "The defence of the vernacular in De Vulgari Eloquentia is put into practice by the Commedia, though the poem draws on a wider range of styles.",
      cross: false,
    },
    {
      from: "logic-ockham",
      to: "phil-ockham",
      kind: "same-work",
      note: "The same Summa Logicae, read in Logic for its theory of terms and consequences and in Philosophy for nominalism.",
      cross: false,
    },
    {
      from: "eng-brunelleschi",
      to: "art-brunelleschi",
      kind: "same-work",
      note: "The same dome of Florence, read in Engineering for its double shell and hoists and in Visual Art beside the perspective panels.",
      cross: false,
    },
    {
      from: "art-alberti",
      to: "info-alberti",
      note: "The humanist who gave painters a geometric method for perspective later gave the papal secretariat a mechanical method for ciphers.",
      cross: false,
    },
    {
      from: "machiavelli-prince",
      to: "rhet-machiavelli-civic",
      kind: "same-work",
      note: "The same Prince and Discourses, read in Rhetoric for appearance, oratory and the staging of power.",
      cross: false,
    },
    {
      from: "rhet-erasmus-copia",
      to: "edu-erasmus-humanism",
      note: "De Copia, written for John Colet's new school at St Paul's, supplies the exercises in style that Erasmus's education calls for.",
      cross: false,
    },
    {
      from: "edu-erasmus-humanism",
      to: "theo-erasmus",
      note: "The languages Erasmus wanted taught in schools are the tools with which he edits and retranslates the New Testament.",
      cross: false,
    },
    {
      from: "theo-erasmus",
      to: "bib-erasmus-luther",
      kind: "same-work",
      note: "The same Greek New Testament, read in Christian Theology for its reforming aims and in The Bible as the text behind Luther's German version.",
      cross: false,
    },
    {
      from: "theo-luther",
      to: "bib-erasmus-luther",
      note: "Luther's appeal to Scripture alone leads to his German New Testament of 1522, which put the text in lay readers' hands.",
      cross: false,
    },
    {
      from: "theo-luther",
      to: "media-luther",
      kind: "same-work",
      note: "The same Ninety-Five Theses, followed here as a print event: their rapid reprinting taught Luther the power of cheap German pamphlets.",
      cross: false,
    },
    {
      from: "theo-luther",
      to: "edu-luther-melanchthon",
      note: "If every Christian must be able to read Scripture, towns must keep schools, for girls as well as boys.",
      cross: false,
    },
    {
      from: "media-luther",
      to: "rhet-reformation-pamphlets",
      kind: "same-work",
      note: "The same Reformation pamphlets, read in Media as a printing phenomenon and in Rhetoric for their polemical style and Cranach's images.",
      cross: false,
    },
    {
      from: "occ-paracelsus",
      to: "bio-paracelsus",
      kind: "same-work",
      note: "The same Opus Paramirum, read in Occultism for its cosmic correspondences and in Biology & Medicine for its chemical account of disease.",
      cross: false,
    },
    {
      from: "theo-trent",
      to: "media-index",
      note: "The council that reformed Catholic doctrine also commissioned the revised Index of 1564 and its rules for censoring books.",
      cross: false,
    },
    {
      from: "geo-aztec-inca-maps",
      to: "hist-florentine-codex",
      kind: "same-work",
      note: "The same chronicle by Guaman Poma, read in Geography for its map of the Andean world and in Historiography as Indigenous testimony.",
      cross: false,
    },
    {
      from: "phil-montaigne",
      to: "edu-montaigne-pedantry",
      kind: "same-work",
      note: "The same Essays: Philosophy reads their skepticism, Education the chapters on pedantry and the raising of children.",
      cross: false,
    },
    {
      from: "lit-shakespeare",
      to: "hw-jacobean-revenge",
      note: "Hamlet's ghost and delayed vengeance work within the revenge tragedy that Horror follows through Macbeth and Webster.",
      cross: false,
    },
    // Early modern to the Revolution
    {
      from: "sci-galileo",
      to: "eng-galileo",
      kind: "same-work",
      note: "The same Two New Sciences, read in Science for the mathematics of motion and in Engineering for the strength of beams.",
      cross: false,
    },
    {
      from: "rhet-milton-areopagitica",
      to: "media-milton",
      kind: "same-work",
      note: "The same Areopagitica, read in Rhetoric as a classical oration in print and in Media as an argument against prior censorship.",
      cross: false,
    },
    {
      from: "ling-port-royal",
      to: "logic-port-royal",
      note: "Arnauld's grammar of 1660 and logic of 1662 are companion works: one explains how language expresses thought, the other how to think well.",
      cross: false,
    },
    {
      from: "huang-zongxi",
      to: "hist-huang-zhang",
      note: "The critic of despotism in Waiting for the Dawn turned to preserving his fallen dynasty's thought in the Records of Ming Scholars.",
      cross: false,
    },
    {
      from: "bio-hooke",
      to: "sci-boyle-hooke",
      kind: "same-work",
      note: "The same Micrographia, read in Biology & Medicine for its 'cells' and in Science beside Boyle's experimental chemistry.",
      cross: false,
    },
    {
      from: "spinoza-ttp",
      to: "bib-spinoza",
      kind: "same-work",
      note: "The same Treatise, read in Political Science for freedom of thought and democracy and in The Bible for its historical criticism of Scripture.",
      cross: false,
    },
    {
      from: "phil-locke",
      to: "ling-locke-leibniz",
      kind: "same-work",
      note: "The same Essay, whose Book III on words Linguistics reads with Leibniz's chapter-by-chapter reply.",
      cross: false,
    },
    {
      from: "phil-leibniz",
      to: "ling-locke-leibniz",
      kind: "same-work",
      note: "The same New Essays, read in Philosophy for innate principles and in Linguistics for the reply to Locke on words.",
      cross: false,
    },
    {
      from: "rhet-locke-campbell",
      to: "phil-locke",
      kind: "same-work",
      note: "The same Essay, read in Rhetoric for its attack on figurative speech and in Philosophy for its theory of knowledge.",
      cross: false,
    },
    {
      from: "rhet-enlightenment-public",
      to: "media-spectator",
      kind: "same-work",
      note: "The same Spectator, read in Rhetoric for its polite essay style and in Media for the coffeehouse public it helped to form.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "rel-hume",
      note: "The Treatise's science of human nature is turned on belief itself: religion is traced to hope and fear, not to reason.",
      cross: false,
    },
    {
      from: "phil-hume",
      to: "hist-voltaire-hume",
      note: "The philosopher of custom and passion became famous in his own day as the historian of England.",
      cross: false,
    },
    {
      from: "lit-burke-sublime",
      to: "hw-beckford-vathek",
      kind: "same-work",
      note: "The same Enquiry, whose claim that terror is the source of the sublime Horror reads as a theory for the Gothic.",
      cross: false,
    },
    {
      from: "ling-herder-origin",
      to: "hist-herder",
      note: "The Treatise's view that language and people grow together becomes, in the Ideas, a history in which each culture has its own worth.",
      cross: false,
    },
    {
      from: "eng-watt",
      to: "acc-smith-watt",
      kind: "same-work",
      note: "The same Boulton and Watt engine, read in Engineering for the separate condenser and in Accelerationism as the start of the industrial machine.",
      cross: false,
    },
    {
      from: "lib-jefferson-paine",
      to: "rhet-paine-common-sense",
      kind: "same-work",
      note: "The same Common Sense, read in Libertarianism for its suspicion of government and in Rhetoric for its plain popular style.",
      cross: false,
    },
    {
      from: "lib-jefferson-paine",
      to: "media-free-press",
      note: "The author of the Declaration also became the press's best-known champion, preferring newspapers without a government to the reverse.",
      cross: false,
    },
    {
      from: "federalist-papers",
      to: "econ-hamilton-list",
      note: "Hamilton argued in The Federalist for an energetic national government, then as Treasury Secretary proposed that it foster industry.",
      cross: false,
    },
    {
      from: "burke-reflections",
      to: "rhet-burke-parliament",
      kind: "same-work",
      note: "The same Reflections, read in Political Science for its conservatism and in Rhetoric for its theatrical imagery.",
      cross: false,
    },
    {
      from: "wollstonecraft-rights-of-men",
      to: "edu-wollstonecraft-rights",
      note: "Two years after answering Burke on the rights of men, Wollstonecraft extended the argument to women and made equal education its condition.",
      cross: false,
    },
    // Nineteenth century
    {
      from: "rom-novalis-friedrich",
      to: "art-friedrich",
      kind: "same-work",
      note: "The same Wanderer, read in Romanticism as an image of solitary longing and in Visual Art as a landscape of the sublime.",
      cross: false,
    },
    {
      from: "hw-hoffmann-sandman",
      to: "rom-hoffmann",
      kind: "same-work",
      note: "The same Sandman, read in Horror for the uncanny and in Romanticism for a love projected onto an automaton.",
      cross: false,
    },
    {
      from: "ling-grimm-law",
      to: "myth-grimm",
      note: "Grimm's historical comparison of the Germanic languages gives him the method for reconstructing the Germans' lost religion.",
      cross: false,
    },
    {
      from: "tocqueville-democracy",
      to: "rhet-tocqueville-majority",
      kind: "same-work",
      note: "The same Democracy in America, read in Rhetoric for the pressure of majority opinion and the role of newspapers.",
      cross: false,
    },
    {
      from: "bib-strauss",
      to: "theo-david-strauss",
      kind: "same-work",
      note: "The same Life of Jesus, read in The Bible as Gospel criticism and in Christian Theology for its challenge to doctrine.",
      cross: false,
    },
    {
      from: "cs-babbage-lovelace",
      to: "acc-lovelace",
      kind: "same-work",
      note: "The same Notes, read in Computer Science as an early program and in Accelerationism for the question of what machines can originate.",
      cross: false,
    },
    {
      from: "eng-brunel",
      to: "art-turner",
      note: "Turner's painting shows a train on Brunel's Great Western Railway, crossing his bridge at Maidenhead.",
      cross: false,
    },
    {
      from: "logic-mill",
      to: "econ-mill",
      note: "The Logic's last book, on the method of the moral sciences, sets out how political economy can reason; the Principles apply it.",
      cross: false,
    },
    {
      from: "acc-marx-free-trade",
      to: "econ-marx",
      note: "The Brussels speech of January 1848 already judges trade by its effect on workers, the question Capital answers with a theory of surplus value.",
      cross: false,
    },
    {
      from: "art-william-morris",
      to: "rom-morris",
      note: "Morris's defence of handwork, practised in his workshops, becomes a socialist hope in News from Nowhere.",
      cross: false,
    },
    {
      from: "edu-spencer-worth",
      to: "soc-spencer",
      note: "The science that Spencer ranked first in education includes the study of society he later set out in his sociology.",
      cross: false,
    },
    {
      from: "logic-jevons",
      to: "econ-marginalists",
      note: "The logician who built a reasoning machine also argued that economics must be mathematical, and is one of its three founders of marginal utility.",
      cross: false,
    },
    {
      from: "lit-nietzsche-tragedy",
      to: "phil-nietzsche",
      note: "In 1886, the year of Beyond Good and Evil, Nietzsche reissued his first book with an 'Attempt at a Self-Criticism' of its Romanticism.",
      cross: false,
    },
    {
      from: "eng-edison-tesla",
      to: "mus-edison-phonograph",
      note: "The phonograph of 1877 came from Menlo Park, the laboratory where Edison went on to develop his lighting system.",
      cross: false,
    },
    {
      from: "cs-hollerith",
      to: "info-hollerith",
      kind: "same-work",
      note: "The same tabulator, read in Computer Science as data-processing hardware and in Information Economics for the census it made manageable.",
      cross: false,
    },
    {
      from: "ling-peirce-semiotics",
      to: "phil-pragmatism",
      note: "Peirce's theory of signs and his pragmatism both ask how a sign gets its meaning, in what it leads an interpreter to think or do.",
      cross: false,
    },
    {
      from: "psy-james",
      to: "phil-pragmatism",
      note: "The purposive, selective mind of the Principles prepares James's view that ideas are instruments, tested by where they lead.",
      cross: false,
    },
    {
      from: "psy-james",
      to: "rel-james",
      note: "The psychologist of the stream of consciousness turns to conversion, mysticism and the 'sick soul'.",
      cross: false,
    },
    {
      from: "hw-wilde-dorian-gray",
      to: "lit-wilde",
      kind: "same-work",
      note: "The same Dorian Gray, read in Horror as a tale of the double and in Literature as a test of art for art's sake.",
      cross: false,
    },
    {
      from: "rhet-le-bon-crowd",
      to: "media-le-bon",
      kind: "same-work",
      note: "The same book, read in Media for the suggestible mass audience and in Rhetoric for the techniques of leading it.",
      cross: false,
    },
    {
      from: "rhet-tarde-opinion",
      to: "media-tarde",
      kind: "same-work",
      note: "The same Opinion and the Crowd, read in Media for the newspaper public and in Rhetoric for conversation as the maker of opinion.",
      cross: false,
    },
    {
      from: "rom-durkheim",
      to: "soc-durkheim",
      kind: "same-work",
      note: "The same Suicide, read in Romanticism for anomie and isolation and in Sociology as a model of explaining social facts.",
      cross: false,
    },
    {
      from: "sf-wells",
      to: "hw-wells-moreau",
      note: "In the same years as The Time Machine, Wells turned evolution into horror with a scientist who carves animals into men.",
      cross: false,
    },
    {
      from: "rel-parliament",
      to: "world-vivekananda-gandhi",
      note: "Vivekananda's speeches at Chicago in 1893 opened his mission to present Vedānta as a philosophy for the modern world.",
      cross: false,
    },
    {
      from: "logic-cantor",
      to: "sci-cantor-frege",
      kind: "same-work",
      note: "The same set theory, read in Logic for the diagonal argument and in Science as a new foundation for mathematics.",
      cross: false,
    },
    {
      from: "logic-frege",
      to: "ling-frege-sense-reference",
      note: "The logic of function and argument leads Frege to ask why some identities are informative, and so to separate sense from reference.",
      cross: false,
    },
    {
      from: "sci-poincare-hilbert",
      to: "logic-hilbert",
      note: "The second of Hilbert's 1900 problems, the consistency of arithmetic, grows into the program Logic follows through the 1920s.",
      cross: false,
    },
    // Twentieth century: thought
    {
      from: "soc-dubois",
      to: "edu-washington-dubois",
      note: "The Souls of Black Folk contains Du Bois's public break with Booker T. Washington over the kind of education Black Americans needed.",
      cross: false,
    },
    {
      from: "soc-dubois",
      to: "hist-dubois-reconstruction",
      note: "The sociologist of the color line returns to the archive to show Black workers as makers of Reconstruction.",
      cross: false,
    },
    {
      from: "phil-russell",
      to: "logic-russell",
      note: "The theory of descriptions of 1905 is put to work in Principia Mathematica, where descriptive phrases are analysed away.",
      cross: false,
    },
    {
      from: "bib-schweitzer",
      to: "theo-schweitzer",
      kind: "same-work",
      note: "The same Quest, read in The Bible as a history of scholarship and in Christian Theology for its apocalyptic Jesus.",
      cross: false,
    },
    {
      from: "acc-marinetti",
      to: "art-futurism",
      kind: "same-work",
      note: "The same Futurist manifesto, read in Accelerationism for its worship of speed and in Visual Art as the programme of a movement.",
      cross: false,
    },
    {
      from: "acc-taylor",
      to: "eng-taylor-ford",
      kind: "same-work",
      note: "The same Principles of Scientific Management, read in Engineering together with Ford's assembly line.",
      cross: false,
    },
    {
      from: "ling-boas-sapir",
      to: "soc-boas",
      note: "Boas's grammars of American languages support his anthropology: each language, like each culture, must be described in its own terms.",
      cross: false,
    },
    {
      from: "occ-steiner",
      to: "edu-steiner-waldorf",
      note: "The Waldorf school's seven-year stages of childhood come from the picture of human development in Steiner's Anthroposophy.",
      cross: false,
    },
    {
      from: "geo-wegener",
      to: "sci-plate-tectonics",
      kind: "same-work",
      note: "The same theory of continental drift, read in Geography as a map argument and in Science as the forerunner of plate tectonics.",
      cross: true,
    },
    {
      from: "anti-dystopias",
      to: "sf-zamyatin",
      kind: "same-work",
      note: "The same We, read in Antichrist as a world state without God and in Science Fiction as the start of the modern dystopia.",
      cross: false,
    },
    {
      from: "media-lasswell",
      to: "rhet-lasswell-model",
      kind: "same-work",
      note: "The same study of wartime propaganda, read in Media for the who-says-what formula and in Rhetoric for the use of symbols.",
      cross: false,
    },
    {
      from: "cin-kuleshov-vertov",
      to: "rhet-soviet-agitprop",
      note: "Vertov showed and re-edited his films on the Civil War agit-trains before theorising the Kino-Eye.",
      cross: false,
    },
    {
      from: "hw-german-universal-gothic",
      to: "cin-wiene-caligari",
      kind: "same-work",
      note: "The same Cabinet of Dr. Caligari, read in Horror for its legacy to the genre and in Cinema for its painted sets.",
      cross: false,
    },
    {
      from: "hw-german-universal-gothic",
      to: "cin-murnau-lang",
      kind: "same-work",
      note: "The same Nosferatu, read in Horror as a vampire film and in Cinema for Murnau's use of camera and location.",
      cross: false,
    },
    {
      from: "hw-german-universal-gothic",
      to: "cin-universal-horror",
      kind: "same-work",
      note: "The same Universal monster films, read in Horror as heirs of Expressionism and in Cinema as a studio cycle.",
      cross: false,
    },
    {
      from: "hw-weird-tales-circle",
      to: "fan-howard-conan",
      note: "Howard's Conan stories first appeared in Weird Tales; Fantasy follows them into the sword-and-sorcery tradition.",
      cross: false,
    },
    {
      from: "hw-lovecraft-cosmicism",
      to: "fan-lovecraft-kadath",
      note: "The dream-quest novel uses the same invented gods as the horror tales, but as a landscape of wonder and longing.",
      cross: false,
    },
    {
      from: "ling-voloshinov-bakhtin",
      to: "lit-bakhtin",
      note: "The view that every utterance answers another underlies Bakhtin's reading of Dostoevsky as a novelist of many independent voices.",
      cross: false,
    },
    {
      from: "lit-benjamin",
      to: "rom-benjamin",
      note: "The Work of Art essay and the Arcades Project, on which Benjamin was then working, both ask how technology changes perception and the commodity world.",
      cross: false,
    },
    {
      from: "logic-godel",
      to: "cs-godel-church-turing",
      kind: "same-work",
      note: "The same incompleteness theorems, read in Logic for the limits of proof and in Computer Science beside the theory of computation.",
      cross: false,
    },
    {
      from: "sci-turing-church",
      to: "logic-church-turing",
      kind: "same-work",
      note: "The same results of 1936, read in Science for the idea of computation and in Logic as the negative answer to Hilbert's decision problem.",
      cross: false,
    },
    {
      from: "info-bletchley",
      to: "cs-zuse-colossus",
      kind: "same-work",
      note: "The same Colossus, read in Information Economics as a codebreaking machine and in Computer Science as an early electronic computer.",
      cross: false,
    },
    {
      from: "rom-sartre-camus",
      to: "phil-sartre",
      note: "The nausea Roquentin feels before bare existence in the novel of 1938 becomes a philosophy of freedom in Being and Nothingness.",
      cross: false,
    },
    {
      from: "anti-lewis",
      to: "fan-lewis-narnia",
      note: "The case for objective moral value argued in The Abolition of Man is told as story in Narnia.",
      cross: false,
    },
    {
      from: "eng-manhattan",
      to: "media-bush",
      note: "Bush, who had directed wartime research, asked in July 1945 what scientists should do next, and proposed tools for managing knowledge.",
      cross: false,
    },
    {
      from: "eng-edvac",
      to: "acc-von-neumann",
      note: "The author of the EDVAC report is the speaker in Ulam's recollection of technology accelerating toward a 'singularity'.",
      cross: false,
    },
    {
      from: "cs-shannon-switching",
      to: "sci-shannon-info",
      kind: "same-work",
      note: "The same Mathematical Theory of Communication, which Computer Science pairs with Shannon's earlier thesis on switching circuits.",
      cross: false,
    },
    {
      from: "info-shannon",
      to: "ling-shannon-information",
      kind: "same-work",
      note: "The same Mathematical Theory of Communication, read in Linguistics for its statistical model of language.",
      cross: false,
    },
    {
      from: "logic-quine",
      to: "phil-quine",
      note: "The doubts about necessity behind Quine's attack on modal logic also drive his rejection of analytic truth.",
      cross: false,
    },
    {
      from: "media-lazarsfeld",
      to: "rhet-lazarsfeld-hovland",
      kind: "same-work",
      note: "The same Personal Influence, read in Media for the two-step flow and in Rhetoric beside Hovland's persuasion experiments.",
      cross: false,
    },
    {
      from: "info-simon",
      to: "cs-dartmouth-ai",
      kind: "same-work",
      note: "The same Logic Theorist, read in Information Economics as a model of limited problem-solving and in Computer Science as an early AI program.",
      cross: false,
    },
    {
      from: "ambedkar-annihilation",
      to: "world-ambedkar-buddha",
      note: "Having argued that caste rests on Hindu scripture, Ambedkar twenty years later found a religion of equality in Buddhism.",
      cross: false,
    },
    {
      from: "acc-ellul",
      to: "media-ellul",
      note: "Ellul treats propaganda as one of the techniques described in The Technological Society, needed to fit people to a technical world.",
      cross: false,
    },
    {
      from: "rhet-barthes-mythologies",
      to: "ling-barthes-semiology",
      kind: "same-work",
      note: "The same Mythologies, read in Rhetoric for how images persuade and in Linguistics for myth as a second-order sign.",
      cross: false,
    },
    {
      from: "hw-bloch-hitchcock-psycho",
      to: "cin-romero-horror",
      kind: "same-work",
      note: "The same Psycho, which Horror reads with Bloch's novel and Cinema with Romero's Night of the Living Dead.",
      cross: false,
    },
    {
      from: "logic-kripke",
      to: "phil-kripke",
      note: "The possible worlds of Kripke's modal semantics become the setting for his claim that names refer to the same thing in every world.",
      cross: false,
    },
    {
      from: "habermas-public-sphere",
      to: "media-habermas",
      note: "Sixty years later Habermas asks what digital platforms do to the public sphere whose rise he had traced.",
      cross: false,
    },
    {
      from: "lit-girard",
      to: "anti-girard",
      note: "The rivalry of borrowed desire Girard found in novels grows into a theory of violence, scapegoats and the apocalypse.",
      cross: false,
    },
    {
      from: "ani-gekiga",
      to: "com-gekiga",
      kind: "same-work",
      note: "The same gekiga of Tatsumi and Shirato, read in Anime as a source of darker drama and in Comics for the magazine Garo.",
      cross: false,
    },
    {
      from: "media-mcluhan",
      to: "rhet-mcluhan-medium",
      kind: "same-work",
      note: "The same Understanding Media, read in Media for the medium as environment and in Rhetoric for its effect on persuasion.",
      cross: false,
    },
    {
      from: "lit-adorno",
      to: "phil-adorno-negative",
      note: "The critique of domination by concepts begun in Dialectic of Enlightenment is given its philosophical method in Negative Dialectics.",
      cross: false,
    },
    {
      from: "phil-foucault",
      to: "hist-foucault-genealogy",
      note: "The Archaeology of Knowledge explains the method Foucault had used in The Order of Things.",
      cross: false,
    },
    {
      from: "phil-deleuze",
      to: "acc-deleuze-guattari",
      note: "The productive difference of Deleuze's 1968 thesis becomes, with Guattari, a theory of desire as production.",
      cross: false,
    },
    {
      from: "eng-software-crisis",
      to: "cs-dijkstra-structured",
      note: "Dijkstra attended the Garmisch conference; structured programming was his answer to the unreliability it debated.",
      cross: false,
    },
    {
      from: "edu-freire-oppressed",
      to: "world-freire",
      kind: "same-work",
      note: "The same Pedagogy of the Oppressed, read in Education for its method and in World Philosophy for its idea of liberation.",
      cross: false,
    },
    {
      from: "ling-searle-speech-acts",
      to: "phil-searle",
      note: "The philosopher who tied speech acts to a speaker's intentions argues that a program following rules has none.",
      cross: false,
    },
    {
      from: "cs-minsky-papert",
      to: "edu-papert-mindstorms",
      note: "The same Papert: beside his work on what perceptrons cannot learn, he helped develop Logo to change how children learn.",
      cross: false,
    },
    {
      from: "com-lone-wolf",
      to: "ani-golgo-lone-wolf",
      kind: "same-work",
      note: "The same Lone Wolf and Cub, read in Comics for Kojima's page design and in Anime beside Golgo 13.",
      cross: false,
    },
    {
      from: "edu-bourdieu-reproduction",
      to: "soc-bourdieu",
      note: "The claim that schools reward inherited culture is widened in Distinction to taste and social class as a whole.",
      cross: false,
    },
    {
      from: "logic-cook",
      to: "cs-cook-levin-np",
      kind: "same-work",
      note: "The same theorem, read in Logic as a fact about satisfiability and in Computer Science as the basis of complexity theory.",
      cross: false,
    },
    {
      from: "cs-cook-levin-np",
      to: "sci-chaos-fractals",
      kind: "same-work",
      note: "The same NP-completeness result, which Science sets beside chaos and fractals as a limit on calculation.",
      cross: false,
    },
    {
      from: "rawls-justice",
      to: "law-rawls",
      kind: "same-work",
      note: "The same Theory of Justice, read in Law for how its principles pass into a constitution and legislation.",
      cross: false,
    },
    {
      from: "com-rose-versailles",
      to: "ani-lupin-shojo",
      kind: "same-work",
      note: "The same Rose of Versailles, read in Comics for its page design and in Anime beside Lupin III.",
      cross: false,
    },
    {
      from: "hw-umezu-drift",
      to: "ani-junji-ito",
      kind: "same-work",
      note: "The same Drifting Classroom, which Anime pairs with the work of Umezu's admirer Junji Ito.",
      cross: false,
    },
    {
      from: "ani-junji-ito",
      to: "hw-ito-uzumaki",
      kind: "same-work",
      note: "The same Uzumaki and Tomie, read in Anime beside their forerunner Umezu and in Horror for cosmic dread in everyday towns.",
      cross: false,
    },
    {
      from: "acc-lyotard",
      to: "phil-lyotard",
      note: "After the provocation of Libidinal Economy, Lyotard describes a knowledge without grand narratives, justified by performance.",
      cross: false,
    },
    {
      from: "eng-brooks",
      to: "cs-brooks-mmm",
      kind: "same-work",
      note: "The same Mythical Man-Month, read in Engineering for managing large projects and in Computer Science for software design.",
      cross: false,
    },
    {
      from: "psy-wilson",
      to: "bio-wilson-dawkins",
      kind: "same-work",
      note: "The same Sociobiology, read in Psychology for its claims about human nature and in Biology & Medicine for animal social behaviour.",
      cross: false,
    },
    {
      from: "bio-wilson-dawkins",
      to: "rhet-dawkins-memetics",
      kind: "same-work",
      note: "The same Selfish Gene: Rhetoric follows its last-chapter idea of the 'meme' into internet culture.",
      cross: false,
    },
    {
      from: "cs-diffie-rsa",
      to: "info-rsa",
      kind: "same-work",
      note: "The same RSA cryptosystem, read in Computer Science beside Diffie and Hellman and in Information Economics as a tool of digital trust.",
      cross: false,
    },
    {
      from: "cin-spielberg-lucas",
      to: "mus-morricone-williams",
      note: "John Williams wrote the scores for both Jaws and Star Wars, bringing leitmotif and full orchestra back to Hollywood.",
      cross: false,
    },
    {
      from: "hw-cronenberg-body",
      to: "cin-carpenter-cronenberg",
      kind: "same-work",
      note: "The same Videodrome, read in Horror for the mutating body and in Cinema for its view of television.",
      cross: false,
    },
    {
      from: "hw-carpenter-thing",
      to: "cin-carpenter-cronenberg",
      kind: "same-work",
      note: "The same Halloween and The Thing, read in Horror for the genre's fears and in Cinema for Carpenter's economy of means.",
      cross: false,
    },
    {
      from: "sf-gibson",
      to: "acc-gibson",
      kind: "same-work",
      note: "The same Neuromancer, read in Science Fiction as the arrival of cyberpunk and in Accelerationism for an AI plotting its own growth.",
      cross: false,
    },
    {
      from: "lit-morrison",
      to: "hw-morrison-beloved",
      kind: "same-work",
      note: "The same Beloved, read in Literature for its telling of slavery's memory and in Horror as a ghost story.",
      cross: false,
    },
    {
      from: "com-sandman",
      to: "fan-gaiman-sandman",
      kind: "same-work",
      note: "The same Sandman, read in Comics for what it did to the medium and in Fantasy for its myth-making.",
      cross: false,
    },
    {
      from: "lit-murakami-oe",
      to: "rom-murakami",
      note: "The same Murakami, set beside Ōe in Literature and read in Romanticism for the solitude of city life.",
      cross: false,
    },
    {
      from: "ling-fodor-pinker-modularity",
      to: "psy-evolutionary-psych",
      note: "Pinker carries his argument that language is an evolved instinct over to the mind as a whole.",
      cross: false,
    },
    // Since 1990
    {
      from: "phil-consciousness",
      to: "acc-chalmers",
      note: "The philosopher of the hard problem asks in Reality+ whether virtual worlds can be real places to live.",
      cross: false,
    },
    {
      from: "econ-institutions",
      to: "acemoglu-robinson-nations",
      kind: "same-work",
      note: "The same Why Nations Fail, read in Economics beside North's institutions and in Political Science for the politics of extraction.",
      cross: false,
    },
    {
      from: "hist-fukuyama-huntington",
      to: "huntington-clash",
      kind: "same-work",
      note: "The same Clash of Civilizations, which Historiography reads as one side of a debate with Fukuyama.",
      cross: false,
    },
    {
      from: "info-shor",
      to: "cs-shor-quantum",
      kind: "same-work",
      note: "The same algorithm, read in Information Economics as a threat to encryption and in Computer Science as a quantum speed-up.",
      cross: false,
    },
    {
      from: "hayek-constitution",
      to: "law-hayek",
      kind: "same-work",
      note: "The same Constitution of Liberty, read in Law together with Hayek's later defence of judge-made law.",
      cross: false,
    },
    {
      from: "acc-negri",
      to: "hardt-negri-empire",
      kind: "same-work",
      note: "The same Empire, read in Accelerationism beside Negri's Marx and in Political Science as a theory of sovereignty.",
      cross: false,
    },
    {
      from: "soc-putnam",
      to: "rom-putnam",
      kind: "same-work",
      note: "The same Bowling Alone, read in Sociology for social capital and in Romanticism as a portrait of loneliness.",
      cross: false,
    },
    {
      from: "hw-mieville-bas-lag",
      to: "fan-mieville-bas-lag",
      kind: "same-work",
      note: "The same Perdido Street Station, read in Horror as New Weird and in Fantasy as a break with Tolkien's pastoral.",
      cross: false,
    },
    {
      from: "media-azuma",
      to: "ani-azuma-database",
      kind: "same-work",
      note: "The same Otaku, read in Media as a theory of postmodern consumption and in Anime for the reuse of character types.",
      cross: false,
    },
    {
      from: "soc-rosa",
      to: "rom-rosa-resonance",
      kind: "same-work",
      note: "The same Resonance, read in Sociology as an answer to acceleration and in Romanticism as a cure for estrangement.",
      cross: false,
    },
    {
      from: "econ-thaler-nudge",
      to: "rhet-thaler-sunstein-nudge",
      kind: "same-work",
      note: "The same Nudge, read in Economics as policy for imperfect choosers and in Rhetoric as persuasion by design.",
      cross: false,
    },
    {
      from: "gd-dark-souls",
      to: "hw-bloodborne-cosmic",
      note: "Miyazaki carries the combat and hidden storytelling of Dark Souls into a Gothic city that turns out to be cosmic horror.",
      cross: false,
    },
    {
      from: "soc-graeber",
      to: "hist-graeber-wengrow",
      note: "Debt's challenge to the standard story of money is extended, with the archaeologist Wengrow, to the origins of inequality and the state.",
      cross: false,
    },
    {
      from: "ling-word2vec-distributional",
      to: "cs-word2vec-seq2seq",
      kind: "same-work",
      note: "The same Word2Vec, read in Linguistics as evidence that meaning follows use and in Computer Science as a step toward attention.",
      cross: false,
    },
    {
      from: "media-turkle",
      to: "rom-turkle",
      kind: "same-work",
      note: "The same Alone Together, read in Media for the effects of constant connection and in Romanticism for the loss of solitude and conversation.",
      cross: false,
    },
    {
      from: "hw-vandermeer-southern-reach",
      to: "sf-vandermeer",
      kind: "same-work",
      note: "The same Annihilation, read in Horror for the unknowable Area X and in Science Fiction for its ecology.",
      cross: false,
    },
    {
      from: "cs-alphago",
      to: "logic-alphaproof",
      note: "AlphaProof adapts the AlphaZero method of learning by search and reinforcement from board games to formal proofs in Lean.",
      cross: false,
    },
    {
      from: "media-tufekci",
      to: "rhet-tufekci-networked",
      kind: "same-work",
      note: "The same Twitter and Tear Gas, read in Media for movements without organization and in Rhetoric for the contest over attention.",
      cross: false,
    },
    {
      from: "cin-gerwig-peele",
      to: "hw-peele-get-out",
      kind: "same-work",
      note: "The same Get Out, read in Cinema beside Barbie and in Horror as the first of Peele's social allegories.",
      cross: false,
    },
    {
      from: "info-zuboff",
      to: "rhet-algorithmic-feeds",
      note: "Zuboff's account of behaviour being predicted and nudged for profit is applied in Rhetoric to feeds that amplify outrage.",
      cross: false,
    },
    {
      from: "sf-chambers",
      to: "fan-baldree-cozy",
      note: "Chambers, whose gentle science fiction asks what people need, is also named in Fantasy among the authors of the cozy turn.",
      cross: false,
    },
    {
      from: "ling-llm-linguistic-debates",
      to: "media-stochastic-parrots",
      note: "The 2020 argument by Bender and Koller that form alone does not give meaning underlies the 2021 paper's image of the parrot.",
      cross: false,
    },

    // === Science split into Mathematics, Physics, Chemistry and Public Health ===
    {
      from: "sci-pythagoras",
      to: "bio-hippocrates",
      note: "Adapts Pythagorean balance and harmony of opposites into clinical humoral physiology.",
      cross: false,
    },
    {
      from: "sci-pythagoras",
      to: "sci-aristotle",
      note: "Counters Pythagorean number-ontology by grounding physics in qualitative substances and four causes.",
      cross: false,
    },
    {
      from: "sci-aristotle",
      to: "sci-euclid",
      note: "Realizes Aristotle's Posterior Analytics ideal of demonstrative science from first principles.",
      cross: false,
    },
    {
      from: "sci-euclid",
      to: "sci-archimedes",
      note: "Extends Euclidean geometry to curved surfaces, hydrostatics, and proto-integral calculus.",
      cross: false,
    },
    {
      from: "sci-euclid",
      to: "sci-ptolemy",
      note: "Applies Euclidean spherical geometry and trigonometric chords to planetary motion.",
      cross: false,
    },
    {
      from: "sci-aristotle",
      to: "bio-galen",
      note: "Adopts Aristotelian teleology ('Nature does nothing in vain') to explain organ design.",
      cross: false,
    },
    {
      from: "sci-euclid",
      to: "sci-ibn-al-haytham",
      note: "Replaces Euclid's geometric ray-from-eye optics with physical intromission of light.",
      cross: true,
    },
    {
      from: "sci-nine-chapters",
      to: "sci-shen-kuo",
      note: "Extends Chinese quantitative mensuration to cartography, optics, and Song-era natural science.",
      cross: true,
    },
    {
      from: "sci-bacon",
      to: "sci-boyle-hooke",
      note: "Turns Bacon's experimental program into Royal Society laboratory practice.",
      cross: false,
    },
    {
      from: "sci-galileo",
      to: "sci-boyle-hooke",
      note: "Extends Galilean instrumentation from telescopes to air-pumps and microscopes.",
      cross: false,
    },
    {
      from: "sci-descartes-fermat",
      to: "sci-newton-leibniz",
      note: "Builds calculus upon Cartesian analytic geometry and Fermat's tangent methods.",
      cross: false,
    },
    {
      from: "sci-boyle-hooke",
      to: "bio-linnaeus",
      note: "Extends Royal Society natural history into a rigorous global classification grid.",
      cross: false,
    },
    {
      from: "sci-aristotle",
      to: "bio-linnaeus",
      note: "Replaces Aristotle's unstandardized biological groupings with strict nested binomial taxa.",
      cross: true,
    },
    {
      from: "sci-newton-leibniz",
      to: "sci-euler",
      note: "Transforms Leibnizian calculus into modern function-centered mathematical analysis.",
      cross: false,
    },
    {
      from: "sci-euler",
      to: "sci-laplace-fourier",
      note: "Expands Euler's trigonometric series into Fourier analysis of heat and waves.",
      cross: false,
    },
    {
      from: "sci-hutton-lyell",
      to: "bio-darwin-wallace",
      note: "Relies on Lyell's uniformitarian deep time for gradual natural selection to operate.",
      cross: false,
    },
    {
      from: "sci-lobachevsky-riemann",
      to: "sci-einstein",
      note: "Uses Riemannian curved-manifold geometry as the physical fabric of gravitation.",
      cross: false,
    },
    {
      from: "sci-einstein",
      to: "sci-noether",
      note: "Solves energy-conservation puzzles in Einstein's general relativity via symmetry invariance.",
      cross: false,
    },
    {
      from: "sci-carnot-boltzmann",
      to: "sci-shannon-info",
      note: "Adopts Boltzmann's statistical entropy formula H = −Σ p log p for information uncertainty.",
      cross: false,
    },
    {
      from: "sci-mendeleev",
      to: "bio-dna-helix",
      note: "Applies structural chemical bonding to explain biological heredity.",
      cross: false,
    },
    {
      from: "sci-popper-kuhn",
      to: "sci-plate-tectonics",
      note: "Serves as a textbook 20th-century paradigm shift overturning fixed-continent geology.",
      cross: false,
    },
    {
      from: "sci-noether",
      to: "sci-standard-model",
      note: "Uses local gauge symmetries—direct heirs of Noether's theorem—to generate fundamental forces.",
      cross: false,
    },
    {
      from: "sci-shannon-info",
      to: "cs-alphafold2",
      note: "Scales statistical information processing and cross-entropy optimization into deep neural models.",
      cross: false,
    },
    {
      from: "bio-dna-helix",
      to: "cs-alphafold2",
      note: "Bridges 1D genetic/amino-acid sequences to 3D molecular protein folding.",
      cross: false,
    },
    {
      from: "bio-al-razi",
      to: "bio-jenner",
      note: "Answers centuries of smallpox mortality documented since al-Razi with safe cross-protective immunization.",
      cross: true,
    },
    {
      from: "bio-lind",
      to: "bio-jenner",
      note: "Extends 18th-century empirical clinical testing into experimental human prophylaxis.",
      cross: false,
    },
    {
      from: "bio-lind",
      to: "bio-semmelweis",
      note: "Applies rigorous comparative ward statistics to identify and eliminate iatrogenic transmission.",
      cross: false,
    },
    {
      from: "bio-jenner",
      to: "bio-mrna-vaccines",
      note: "Replaces whole weakened viruses with pure genetic code instructing cells to display safe viral antigens.",
      cross: true,
    },
    {
      from: "bio-galen",
      to: "psy-galen",
      kind: "same-work",
      note: "The same physician: the anatomical works listed in Biology & Medicine underpin his argument that the brain commands the body.",
      cross: false,
    },

    // ---- Added December 2026: science ----
    {
      from: "math-old-babylonian",
      to: "phys-mul-apin",
      kind: "parallel",
      note: "Babylonian astronomical tables share the scribes’ base-sixty arithmetic. No use of these particular school tablets is known.",
      cross: false
    },
    {
      from: "math-rhind",
      to: "bio-egyptian-papyri",
      kind: "parallel",
      note: "Both Egyptian scribal traditions use measured fractions to divide quantities, in rations and in remedies.",
      cross: false
    },
    {
      from: "math-sulba-sutras",
      to: "phys-zhoubi",
      kind: "parallel",
      note: "Indian altar builders and Chinese surveyors both use right triangles to construct lengths. The texts do not establish transmission.",
      cross: false
    },
    {
      from: "math-apollonius",
      to: "sci-kepler",
      kind: "development",
      note: "Kepler identified the orbit of Mars with the ellipse studied in Greek conic geometry.",
      cross: true
    },
    {
      from: "sci-ptolemy",
      to: "math-hypatia",
      kind: "reception",
      note: "Theon credits his daughter Hypatia with revising the edition of Book III of his Almagest commentary.",
      cross: false
    },
    {
      from: "phys-zhoubi",
      to: "math-ten-canons",
      kind: "reception",
      note: "The Zhoubi became one of the texts in the official mathematical curriculum.",
      cross: false
    },
    {
      from: "math-ten-canons",
      to: "phys-yixing",
      kind: "parallel",
      note: "Tang court mathematics and the meridian survey both used shadow lengths to solve problems of distance.",
      cross: false
    },
    {
      from: "math-alcuin",
      to: "edu-alcuin-carolingian",
      kind: "parallel",
      note: "The puzzle collection illustrates the arithmetic taught in the circle of the Carolingian schools. Its attribution to Alcuin is uncertain.",
      cross: false
    },
    {
      from: "sci-ptolemy",
      to: "math-thabit",
      kind: "reception",
      note: "Thābit also revised the Arabic Almagest, applying the textual scholarship seen in his work on Euclid.",
      cross: false
    },
    {
      from: "math-bhaskara",
      to: "phys-nilakantha",
      kind: "inheritance",
      note: "Nīlakaṇṭha worked in the Sanskrit astronomical tradition in which Bhāskara’s arithmetic and algebra formed the opening parts of a larger astronomy treatise.",
      cross: false
    },
    {
      from: "math-tusi",
      to: "phys-maragha",
      kind: "development",
      note: "At Maragha, Ṭūsī applied the spherical trigonometry he had organized as a discipline to problems in astronomy.",
      cross: false
    },
    {
      from: "edu-ratio-studiorum",
      to: "math-xu-guangqi",
      kind: "inheritance",
      note: "Ricci brought the Jesuit geometry curriculum he learned from Clavius to his collaboration with Xu. The printed Ratio codified that teaching tradition.",
      cross: false
    },
    {
      from: "math-pascal-fermat",
      to: "phil-pascal",
      kind: "development",
      note: "Pascal’s wager applies reasoning about stakes and uncertain outcomes to the choice of religious commitment.",
      cross: false
    },
    {
      from: "math-bernoulli",
      to: "sci-carnot-boltzmann",
      kind: "parallel",
      note: "Boltzmann carries the counting of possible outcomes into physics by comparing how many microscopic arrangements yield each macroscopic state.",
      cross: true
    },
    {
      from: "sci-newton-leibniz",
      to: "math-agnesi",
      kind: "reception",
      note: "Agnesi teaches differential and integral calculus and explains the notation of both Newton and Leibniz.",
      cross: false
    },
    {
      from: "math-bayes",
      to: "cs-pearl-bayes",
      kind: "development",
      note: "Bayesian networks use conditional probabilities to update beliefs about unobserved causes when evidence arrives.",
      cross: true
    },
    {
      from: "sci-laplace-fourier",
      to: "math-laplace-probability",
      kind: "development",
      note: "Laplace brought problems of astronomical observation into his account of errors and the reliability of estimates.",
      cross: false
    },
    {
      from: "sci-newton-leibniz",
      to: "math-germain",
      kind: "inheritance",
      note: "Germain applied differential calculus to the bending and vibration of elastic plates.",
      cross: false
    },
    {
      from: "sci-newton-leibniz",
      to: "math-cauchy",
      kind: "development",
      note: "Cauchy rebuilt the calculus around limits and continuity to clarify when its operations are justified.",
      cross: false
    },
    {
      from: "math-quetelet",
      to: "bio-nightingale",
      kind: "reception",
      note: "Nightingale read and annotated Quetelet and used population statistics to argue that military deaths were preventable.",
      cross: false
    },
    {
      from: "sci-laplace-fourier",
      to: "math-kovalevskaya",
      kind: "development",
      note: "The heat equation gives a counterexample to unrestricted claims about analytic solutions of the initial value problem that Kovalevskaya studied.",
      cross: false
    },
    {
      from: "bio-darwin-wallace",
      to: "math-galton",
      kind: "reception",
      note: "Darwin’s account of variation led Galton to measure how strongly traits persist between generations.",
      cross: false
    },
    {
      from: "math-hausdorff",
      to: "phys-penrose-hawking",
      kind: "inheritance",
      note: "The space-time manifolds of global relativity use Hausdorff separation so distinct events have disjoint neighbourhoods.",
      cross: false
    },
    {
      from: "math-fisher",
      to: "bio-modern-synthesis",
      kind: "development",
      note: "Fisher brought the analysis of variation into his synthesis of Mendelian inheritance and natural selection.",
      cross: false
    },
    {
      from: "math-neyman-pearson",
      to: "geo-quantitative-revolution",
      kind: "inheritance",
      note: "Quantitative geographers used significance tests to compare observed spatial patterns with random models.",
      cross: false
    },
    {
      from: "math-kolmogorov",
      to: "cs-pearl-bayes",
      kind: "inheritance",
      note: "The joint distributions in Bayesian networks obey the probability axioms that Kolmogorov formalized.",
      cross: false
    },
    {
      from: "math-category-theory",
      to: "cs-ml-types",
      kind: "development",
      note: "Categorical semantics interprets types as objects and typed functions as arrows.",
      cross: false
    },
    {
      from: "sci-lobachevsky-riemann",
      to: "phys-penrose-hawking",
      kind: "inheritance",
      note: "Penrose and Hawking used the global geometry of curved space-time to prove geodesic incompleteness.",
      cross: false
    },
    {
      from: "math-ethnomathematics",
      to: "edu-oer-decolonizing",
      kind: "parallel",
      note: "Both ask whose knowledge enters the curriculum, here through mathematical practices outside academic institutions.",
      cross: false
    },
    {
      from: "phil-anaxagoras",
      to: "phys-aristarchus",
      kind: "parallel",
      note: "Anaxagoras explained lunar light by reflection. Aristarchus uses the geometry of a half-lit Moon to estimate distances.",
      cross: false
    },
    {
      from: "sci-euclid",
      to: "phys-aristarchus",
      kind: "inheritance",
      note: "The argument about the half Moon uses Euclidean comparisons of angles, triangles and ratios.",
      cross: false
    },
    {
      from: "phys-hipparchus",
      to: "geo-ptolemy",
      kind: "inheritance",
      note: "Ptolemy develops the use of astronomical observations to fix latitude and longitude advocated by Hipparchus.",
      cross: false
    },
    {
      from: "phys-zhang-heng-lingxian",
      to: "eng-zhang-heng",
      kind: "development",
      note: "Zhang’s armillary sphere gave mechanical form to the rotating heavens described in his cosmology.",
      cross: false
    },
    {
      from: "phil-aristotle",
      to: "phys-philoponus",
      kind: "reception",
      note: "Philoponus challenges Aristotle’s arguments for the eternity of motion and the heavens.",
      cross: true
    },
    {
      from: "sci-aryabhata-brahmagupta",
      to: "phys-varahamihira",
      kind: "parallel",
      note: "Āryabhaṭa and Varāhamihira give different computational systems for predicting the positions of the planets.",
      cross: false
    },
    {
      from: "chem-pliny",
      to: "phys-bede",
      kind: "reception",
      note: "Bede draws on Pliny’s account of the Moon and tides and adds observations from the English coast.",
      cross: false
    },
    {
      from: "phys-bede",
      to: "hist-bede",
      kind: "development",
      note: "Bede uses the chronology of the Christian era developed in his calendrical work to date events in the English church.",
      cross: false
    },
    {
      from: "geo-eratosthenes",
      to: "phys-yixing",
      kind: "parallel",
      note: "Both estimate the length of a terrestrial arc from observations at different latitudes. No transmission is established.",
      cross: true
    },
    {
      from: "sci-euclid",
      to: "phys-al-kindi-optics",
      kind: "inheritance",
      note: "Al-Kindī uses Euclidean demonstrations to examine how rays from the eye could account for vision.",
      cross: true
    },
    {
      from: "sci-aryabhata-brahmagupta",
      to: "phys-al-battani",
      kind: "inheritance",
      note: "Al-Battānī used sines transmitted from Indian astronomy in place of many Greek chord calculations.",
      cross: false
    },
    {
      from: "phys-al-sufi",
      to: "eng-su-song",
      kind: "parallel",
      note: "Both preserve star positions in illustrated catalogues, using different constellations and coordinate traditions.",
      cross: false
    },
    {
      from: "sci-euclid",
      to: "phys-al-farisi",
      kind: "inheritance",
      note: "Al-Fārisī traces rays through a sphere by geometric construction to distinguish the paths producing the two rainbows.",
      cross: true
    },
    {
      from: "sci-euclid",
      to: "phys-merton-oresme",
      kind: "inheritance",
      note: "Oresme compares triangular and rectangular areas to show why uniformly changing speed has the same effect as its mean.",
      cross: true
    },
    {
      from: "sci-madhava-kerala",
      to: "phys-nilakantha",
      kind: "inheritance",
      note: "Nīlakaṇṭha inherited Mādhava’s Kerala school of trigonometric calculation through his teacher Dāmodara.",
      cross: false
    },
    {
      from: "phys-tycho",
      to: "sf-kepler",
      kind: "reception",
      note: "Kepler’s lunar fiction sends its narrator to study with Tycho on the island of Ven.",
      cross: false
    },
    {
      from: "geo-shen-kuo",
      to: "phys-gilbert",
      kind: "parallel",
      note: "Shen describes a magnetized needle’s deviation from north. Gilbert later investigated variation using a spherical magnet.",
      cross: true
    },
    {
      from: "sci-boyle-hooke",
      to: "phys-newton-opticks",
      kind: "reception",
      note: "Newton answers Hooke’s account of colours in thin films with measurements of the rings between curved glass surfaces.",
      cross: false
    },
    {
      from: "occ-newton",
      to: "phys-newton-opticks",
      kind: "parallel",
      note: "Questions about attractions between particles recur in Newton’s chemical manuscripts and the later Queries of the Opticks.",
      cross: false
    },
    {
      from: "bio-galvani-bichat",
      to: "phys-oersted-ampere",
      kind: "reception",
      note: "Volta disputed Galvani’s explanation of animal electricity and built the pile that supplied steady currents for magnetic experiments.",
      cross: false
    },
    {
      from: "phys-oersted-ampere",
      to: "chem-davy",
      kind: "development",
      note: "Davy used a large voltaic battery to decompose molten alkalis and isolate potassium and sodium.",
      cross: false
    },
    {
      from: "chem-davy",
      to: "sci-faraday-maxwell",
      kind: "development",
      note: "Faraday turned the decomposition experiments he learned in Davy’s laboratory into quantitative laws of electrolysis.",
      cross: false
    },
    {
      from: "chem-marcet",
      to: "sci-faraday-maxwell",
      kind: "reception",
      note: "Faraday credited Marcet’s book with introducing him to chemistry while he worked as a bookbinder.",
      cross: false
    },
    {
      from: "chem-pneumatic",
      to: "phys-joule-helmholtz",
      kind: "parallel",
      note: "Black distinguished heat from temperature. Joule later measured how much work produces a given rise in temperature.",
      cross: true
    },
    {
      from: "phil-berkeley",
      to: "phys-mach",
      kind: "reception",
      note: "Mach cites Berkeley’s criticism of absolute motion in arguing that motion must be described relative to bodies.",
      cross: true
    },
    {
      from: "sci-mendeleev",
      to: "phys-curie",
      kind: "development",
      note: "The Curies separated radium by following radioactivity through fractions with the chemical behaviour of barium.",
      cross: false
    },
    {
      from: "phys-curie",
      to: "chem-holmes",
      kind: "development",
      note: "Radioactive decay provided a clock for dating minerals independently of models of the Earth’s cooling.",
      cross: false
    },
    {
      from: "phys-rutherford",
      to: "chem-moseley",
      kind: "development",
      note: "Moseley interpreted the ordering of X-ray frequencies as a sequence of charges on Rutherford’s nucleus.",
      cross: false
    },
    {
      from: "math-laplace-probability",
      to: "phys-leavitt-hubble",
      kind: "inheritance",
      note: "Hubble used least squares to fit a velocity–distance relation, drawing on the astronomical theory of observational errors.",
      cross: true
    },
    {
      from: "sci-mendeleev",
      to: "phys-payne-gaposchkin",
      kind: "development",
      note: "Payne used ionization theory to infer elemental abundances from stellar spectra instead of reading line strength as abundance directly.",
      cross: false
    },
    {
      from: "sci-lobachevsky-riemann",
      to: "phys-lemaitre",
      kind: "inheritance",
      note: "Lemaître represented space by a curved geometry whose scale changes with cosmic time.",
      cross: false
    },
    {
      from: "sci-euler",
      to: "phys-chandrasekhar",
      kind: "inheritance",
      note: "Chandrasekhar balanced pressure against gravity in a stellar fluid using the hydrostatic equations of classical fluid mechanics.",
      cross: true
    },
    {
      from: "phys-meitner",
      to: "eng-manhattan",
      kind: "development",
      note: "The explanation of fission supplied the physical mechanism for the project’s chain reactions.",
      cross: false
    },
    {
      from: "phys-epr-bell",
      to: "cs-shor-quantum",
      kind: "parallel",
      note: "Bell tests probe correlations beyond local hidden variables. Quantum algorithms use entangled states for a different purpose.",
      cross: false
    },
    {
      from: "sci-noether",
      to: "phys-wu",
      kind: "parallel",
      note: "Wu tests a discrete reflection symmetry. Noether’s conserved quantities concern continuous symmetries.",
      cross: false
    },
    {
      from: "food-yale-culinary-tablets",
      to: "chem-mesopotamian-recipes",
      kind: "parallel",
      note: "Cooks and perfumers both recorded sequences of operations on tablets, with ingredients specified before heating or mixing.",
      cross: false
    },
    {
      from: "phil-empedocles",
      to: "chem-aristotle-meteorology",
      kind: "reception",
      note: "Aristotle retains the four elements but rejects Empedocles’ claim that their identities are permanent.",
      cross: false
    },
    {
      from: "bio-theophrastus",
      to: "chem-theophrastus-stones",
      kind: "parallel",
      note: "Theophrastus compares minerals by visible properties and uses much as he compares plants in his botanical enquiry.",
      cross: false
    },
    {
      from: "bio-dioscorides",
      to: "chem-pliny",
      kind: "parallel",
      note: "Both record medicinal uses of minerals in the first century. Direct dependence is uncertain.",
      cross: false
    },
    {
      from: "chem-cantongqi",
      to: "occ-neidan",
      kind: "reception",
      note: "Internal alchemists read the poem’s lead and mercury as processes within the practitioner.",
      cross: true
    },
    {
      from: "chem-ge-hong",
      to: "occ-neidan",
      kind: "parallel",
      note: "Ge Hong’s material elixirs contrast with the later practice of refining an elixir inside the body.",
      cross: true
    },
    {
      from: "occ-hermetica",
      to: "chem-zosimos",
      kind: "reception",
      note: "Zosimos invokes Hermes in discussing spiritual purification alongside material transformations.",
      cross: false
    },
    {
      from: "occ-arabic-alchemy",
      to: "chem-jabir-seventy",
      kind: "reception",
      note: "The Seventy Books form one collection within the wider Jābirian corpus, concentrating on laboratory operations.",
      cross: false
    },
    {
      from: "chem-mappae-clavicula",
      to: "eng-villard",
      kind: "parallel",
      note: "Both transmit workshop knowledge, through written recipes in one case and annotated drawings in the other.",
      cross: false
    },
    {
      from: "chem-tang-gunpowder",
      to: "food-song-yingxing",
      kind: "inheritance",
      note: "Song’s account of military materials describes deliberate preparation of mixtures whose fire risk earlier alchemists had warned about.",
      cross: true
    },
    {
      from: "bio-al-razi",
      to: "chem-al-razi",
      kind: "parallel",
      note: "Al-Rāzī organizes observations for practitioners in both medicine and the laboratory, here classifying substances and equipment.",
      cross: false
    },
    {
      from: "phil-farabi-avicenna",
      to: "chem-ibn-sina-minerals",
      kind: "reception",
      note: "The mineral section of the Healing applies Avicenna’s distinction between substance and accidental qualities to the claims of transmutation.",
      cross: false
    },
    {
      from: "sci-archimedes",
      to: "chem-biruni-gems",
      kind: "inheritance",
      note: "Al-Bīrūnī compared the weights of equal volumes by measuring how much water different gems displaced.",
      cross: true
    },
    {
      from: "geo-al-khwarizmi-biruni",
      to: "chem-biruni-gems",
      kind: "parallel",
      note: "Al-Bīrūnī designed indirect measurements for both the radius of the Earth and the density of stones.",
      cross: false
    },
    {
      from: "chem-theophilus",
      to: "eng-villard",
      kind: "parallel",
      note: "Theophilus explains making stained glass while Villard draws the window tracery that held such glass in place.",
      cross: false
    },
    {
      from: "bio-charaka-sushruta",
      to: "chem-rasaratna",
      kind: "inheritance",
      note: "The handbook extends Ayurvedic pharmacy by giving detailed procedures for preparing mercury and other mineral remedies.",
      cross: true
    },
    {
      from: "chem-pseudo-geber",
      to: "occ-newton",
      kind: "reception",
      note: "Newton copied and studied Latin alchemical authorities including Geber in his investigations of metals.",
      cross: true
    },
    {
      from: "chem-biringuccio",
      to: "eng-agricola",
      kind: "reception",
      note: "Agricola knew Biringuccio’s printed account of metalworking and extended the illustrated treatment of furnaces and smelting.",
      cross: false
    },
    {
      from: "chem-agricola-fossils",
      to: "eng-agricola",
      kind: "development",
      note: "Agricola applies his classification of minerals to finding, working and processing ores.",
      cross: false
    },
    {
      from: "eng-agricola",
      to: "chem-ercker",
      kind: "inheritance",
      note: "Ercker expands the fire assays surveyed by Agricola into a specialist manual for assayers.",
      cross: false
    },
    {
      from: "eng-agricola",
      to: "chem-barba",
      kind: "parallel",
      note: "Barba describes mercury treatment of Andean silver ores where Agricola’s European examples emphasize smelting.",
      cross: false
    },
    {
      from: "bio-paracelsus",
      to: "chem-van-helmont",
      kind: "reception",
      note: "Van Helmont develops Paracelsian chemical medicine while disputing that fire reveals three original principles.",
      cross: false
    },
    {
      from: "chem-steno",
      to: "bio-cuvier",
      kind: "inheritance",
      note: "Cuvier used fossil anatomy and the order of rock layers to reconstruct successive extinct faunas.",
      cross: false
    },
    {
      from: "chem-avogadro",
      to: "sci-carnot-boltzmann",
      kind: "inheritance",
      note: "The molecular interpretation of gases made it possible to explain pressure in terms of the motion of individual molecules.",
      cross: false
    },
    {
      from: "bio-cuvier",
      to: "chem-smith-anning",
      kind: "reception",
      note: "Cuvier initially doubted Anning’s plesiosaur skeleton but accepted its anatomy after further examination.",
      cross: false
    },
    {
      from: "chem-wohler",
      to: "bio-pasteur",
      kind: "parallel",
      note: "Wöhler made an organic product outside the body. Pasteur later asked which chemical changes required living organisms.",
      cross: false
    },
    {
      from: "chem-agassiz",
      to: "bio-darwin-wallace",
      kind: "reception",
      note: "Darwin used glacial periods to explain the separation of related plants on distant mountains.",
      cross: false
    },
    {
      from: "chem-foote",
      to: "geo-climate-earth-system",
      kind: "parallel",
      note: "Foote compared warming in vessels of different gases. Earth system studies quantify atmospheric heating at planetary scale.",
      cross: true
    },
    {
      from: "chem-perkin",
      to: "bio-metchnikoff-ehrlich",
      kind: "inheritance",
      note: "Synthetic dyes gave Ehrlich selective stains that helped shape his search for compounds targeting specific pathogens.",
      cross: false
    },
    {
      from: "chem-kekule",
      to: "bio-penicillin",
      kind: "inheritance",
      note: "Determining penicillin’s structure required distinguishing possible ring arrangements under the valence rules of structural chemistry.",
      cross: false
    },
    {
      from: "sci-laplace-fourier",
      to: "chem-tyndall",
      kind: "development",
      note: "Tyndall tested which gases absorb the outgoing radiant heat central to Fourier’s account of terrestrial temperature.",
      cross: false
    },
    {
      from: "sci-laplace-fourier",
      to: "chem-kelvin-age",
      kind: "development",
      note: "Kelvin used Fourier’s heat equation to infer an age from the geothermal gradient.",
      cross: false
    },
    {
      from: "chem-arrhenius",
      to: "geo-climate-earth-system",
      kind: "inheritance",
      note: "Earth system models couple the warming from changes in carbon dioxide that Arrhenius calculated to oceans, ice and vegetation.",
      cross: true
    },
    {
      from: "eng-edison-tesla",
      to: "chem-bakelite",
      kind: "development",
      note: "Electrical equipment created demand for a mouldable insulator that resisted heat and moisture.",
      cross: false
    },
    {
      from: "food-haber-bosch",
      to: "chem-bosch-pressure",
      kind: "reception",
      note: "Bosch’s Nobel lecture explains the engineering changes that made industrial ammonia synthesis possible.",
      cross: false
    },
    {
      from: "sci-quantum-mechanics",
      to: "chem-pauling",
      kind: "development",
      note: "Pauling used quantum mechanics to explain covalent bonds as shared electron pairs and to compare resonance structures.",
      cross: false
    },
    {
      from: "bio-penicillin",
      to: "chem-hodgkin",
      kind: "development",
      note: "Hodgkin’s X-ray analysis resolved the disputed four-membered ring in the antibiotic isolated by the Oxford group.",
      cross: false
    },
    {
      from: "phys-curie",
      to: "chem-libby",
      kind: "inheritance",
      note: "Libby used the predictable decay of a radioactive isotope to date once-living matter.",
      cross: false
    },
    {
      from: "phys-rutherford",
      to: "chem-patterson",
      kind: "inheritance",
      note: "Patterson used lead produced by radioactive decay to compare meteorites and estimate the Earth’s age.",
      cross: false
    },
    {
      from: "bio-li-shizhen",
      to: "chem-tu-youyou",
      kind: "reception",
      note: "Tu’s search included Li’s materia medica, but the decisive hint about cold preparation came from Ge Hong.",
      cross: true
    },
    {
      from: "bio-cuvier",
      to: "chem-alvarez",
      kind: "parallel",
      note: "Cuvier read abrupt losses in the fossil record. Alvarez and colleagues tested an impact mechanism for one particular extinction.",
      cross: true
    },
    {
      from: "chem-lithium-ion",
      to: "eng-iphone",
      kind: "development",
      note: "Rechargeable lithium-ion cells supplied portable power for the touchscreen phone.",
      cross: false
    },
    {
      from: "bio-carson",
      to: "chem-green-chemistry",
      kind: "inheritance",
      note: "Green chemistry addresses hazards illustrated by persistent pesticides by designing products to break down after use.",
      cross: false
    },
    {
      from: "eng-transistor",
      to: "chem-graphene",
      kind: "development",
      note: "The graphene experiment used a gate voltage to control conduction in a carbon sheet, borrowing the field-effect transistor geometry.",
      cross: false
    },
    {
      from: "sci-euclid",
      to: "phys-huygens",
      kind: "inheritance",
      note: "Huygens proves properties of the cycloidal pendulum by geometric constructions and ratios in the Euclidean tradition.",
      cross: true
    },
    {
      from: "phil-leibniz",
      to: "phys-du-chatelet",
      kind: "reception",
      note: "Du Châtelet makes Leibniz’s principle of sufficient reason a starting point for her account of physical explanation.",
      cross: false
    },
    {
      from: "phys-young-fresnel",
      to: "psy-helmholtz",
      kind: "inheritance",
      note: "Helmholtz treated colour as a physiological response to light of different wavelengths, building on Young’s work in optics and vision.",
      cross: false
    },
    {
      from: "phys-mach",
      to: "phil-vienna-circle",
      kind: "reception",
      note: "The Vienna Circle manifesto names Mach as a precursor for his criticism of metaphysical assumptions in mechanics.",
      cross: false
    },
    {
      from: "phil-vienna-circle",
      to: "phys-lakatos-feyerabend",
      kind: "reception",
      note: "Lakatos and Feyerabend disputed the idea that rules about observation and confirmation could reconstruct scientific practice.",
      cross: false
    },
    {
      from: "psy-replication",
      to: "math-asa-pvalues",
      kind: "reception",
      note: "The ASA statement addresses the selective reporting and threshold chasing highlighted by the debate over replication in psychology.",
      cross: false
    },
    {
      from: "math-neyman-pearson",
      to: "phys-ligo",
      kind: "inheritance",
      note: "The matched filters used to search for a predicted waveform implement a likelihood-ratio test under a Gaussian noise model.",
      cross: false
    },
    {
      from: "math-bayes",
      to: "phys-ligo",
      kind: "development",
      note: "The collaboration used Bayesian inference to estimate the black holes’ masses and the distance to the merger from noisy signals.",
      cross: true
    },
    {
      from: "math-laplace-probability",
      to: "phys-accelerating-universe",
      kind: "inheritance",
      note: "The supernova team used likelihoods and prior assumptions to estimate the range of cosmological parameters compatible with the data.",
      cross: true
    },
    {
      from: "phys-maya-dresden",
      to: "math-ethnomathematics",
      kind: "parallel",
      note: "Calendar arithmetic in the Dresden Codex illustrates how a society can organize calculation around recurring astronomical events.",
      cross: true
    },
    {
      from: "math-weierstrass-dedekind",
      to: "logic-hilbert",
      kind: "inheritance",
      note: "Hilbert’s continuity axioms address how to ensure that a geometric line has no gaps of the kind Dedekind analyzed.",
      cross: false
    },
    {
      from: "phys-hipparchus",
      to: "math-khayyam",
      kind: "parallel",
      note: "Hipparchus measured the tropical year from equinoxes. Khayyam’s calendar commission also used observations of the spring equinox.",
      cross: true
    },
    {
      from: "math-zhu-shijie",
      to: "eng-babbage",
      kind: "parallel",
      note: "Zhu tabulates successive differences of polynomial sequences. Babbage later mechanized the same numerical operation independently.",
      cross: true
    },
    {
      from: "math-diophantus",
      to: "logic-hilbert",
      kind: "development",
      note: "Hilbert’s tenth problem asks for a general procedure to decide whether a polynomial equation has integer solutions.",
      cross: true
    },
    {
      from: "sci-quantum-mechanics",
      to: "math-mirzakhani",
      kind: "inheritance",
      note: "Mirzakhani’s volume recursion gave another proof of Witten’s conjecture connecting two-dimensional quantum gravity with intersection theory.",
      cross: false
    },
    {
      from: "phys-huygens",
      to: "chem-lehmann",
      kind: "inheritance",
      note: "Lehmann explained unexpected seismic arrivals by refraction at an inner boundary, applying wave optics to the Earth.",
      cross: true
    },
    {
      from: "phys-kirchhoff-huggins",
      to: "chem-moseley",
      kind: "development",
      note: "Moseley extended the identification of elements by characteristic spectral lines into the X-ray range.",
      cross: false
    },
    {
      from: "chem-pauling",
      to: "bio-dna-helix",
      kind: "inheritance",
      note: "Watson and Crick used bond lengths, angles and hydrogen bonding rules to test possible molecular models.",
      cross: false
    },
    {
      from: "chem-hodgkin",
      to: "bio-alphafold-synbio",
      kind: "inheritance",
      note: "Structures determined by crystallography supplied examples and tests for systems that predict how proteins fold.",
      cross: false
    },
    {
      from: "bio-paracelsus",
      to: "chem-stahl",
      kind: "parallel",
      note: "Paracelsus treated sulphur as the principle of combustibility. Stahl gave a different account of what combustible substances lose in fire.",
      cross: false
    },
    {
      from: "chem-leyden-papyri",
      to: "occ-arabic-alchemy",
      kind: "parallel",
      note: "Recipes for giving base metals the appearance of gold illuminate the distinction between imitation and transmutation debated in Arabic alchemy.",
      cross: false
    },
    {
      from: "sci-plate-tectonics",
      to: "geo-climate-earth-system",
      kind: "inheritance",
      note: "Earth system science incorporates the long carbon cycle in which subduction and volcanism return carbon from rocks to the atmosphere.",
      cross: false
    },
    {
      from: "geo-al-khwarizmi-biruni",
      to: "math-qin-jiushao",
      kind: "parallel",
      note: "Al-Bīrūnī and Qin both use right triangles to recover inaccessible distances from survey measurements. No contact is assumed.",
      cross: false
    },
    {
      from: "phys-bose",
      to: "math-kolmogorov",
      kind: "parallel",
      note: "Bose’s counting of quantum states illustrates how the choice of elementary outcomes matters when assigning probabilities.",
      cross: false
    },
    {
      from: "math-pearson",
      to: "bio-modern-synthesis",
      kind: "inheritance",
      note: "Population geneticists used Pearson’s chi-squared statistic to compare observed counts of offspring with expected Mendelian ratios.",
      cross: false
    },
    {
      from: "chem-fulhame",
      to: "art-daguerre-photography",
      kind: "parallel",
      note: "Fulhame used light to reduce metal salts on cloth. The later photographic processes fixed images by related reactions without a demonstrated line of borrowing.",
      cross: false
    },
    {
      from: "chem-vant-hoff",
      to: "bio-pasteur",
      kind: "development",
      note: "After separating mirror-image tartrate crystals, Pasteur showed that microbes could distinguish between the two forms.",
      cross: false
    },
    {
      from: "math-al-karaji",
      to: "cs-knuth-taocp",
      kind: "parallel",
      note: "Both describe long division of polynomials as an ordered sequence of coefficient operations. No direct transmission is claimed.",
      cross: true
    },
    {
      from: "math-mahavira",
      to: "cs-knuth-taocp",
      kind: "parallel",
      note: "Mahāvīra gives a product rule for counting combinations. Knuth analyzes how to compute binomial coefficients efficiently.",
      cross: true
    },
    {
      from: "sci-shannon-info",
      to: "phys-cmb",
      kind: "parallel",
      note: "Shannon models noise as a limit on communication. Penzias and Wilson traced excess noise in a satellite communications antenna to the sky.",
      cross: false
    },
    {
      from: "phys-young-fresnel",
      to: "eng-euv",
      kind: "inheritance",
      note: "Diffraction limits the detail that lithography can print, motivating the move to shorter wavelengths.",
      cross: true
    },
    {
      from: "sci-mendeleev",
      to: "phys-rubin",
      kind: "parallel",
      note: "The periodic table distinguishes elements by chemical properties. Rubin used a different signature of an element, the shift of its spectral lines, to trace motion in galaxies.",
      cross: false
    },
    {
      from: "bio-sanger",
      to: "chem-click",
      kind: "parallel",
      note: "Chain termination and bioorthogonal chemistry both exploit selective reactions to mark biological molecules, for reading DNA and for tracing cellular sugars respectively.",
      cross: false
    },
    {
      from: "occ-ptolemy",
      to: "math-cardano",
      kind: "reception",
      note: "Cardano published a commentary on the Tetrabiblos in 1554 alongside his career as an algebraist.",
      cross: true
    },
    {
      from: "math-viete",
      to: "logic-leibniz",
      kind: "inheritance",
      note: "Leibniz took algebra’s use of letters for general quantities as a model for a symbolic calculus of reasoning.",
      cross: false
    },
    {
      from: "chem-staudinger",
      to: "bio-dna-helix",
      kind: "inheritance",
      note: "The double helix treats DNA as two long covalently linked chains, an instance of the macromolecular structure championed by Staudinger.",
      cross: false
    },
    {
      from: "phys-michelson-morley",
      to: "phil-vienna-circle",
      kind: "reception",
      note: "Logical empiricists discussed the failure to detect ether drift when examining how experiments bear on the interpretation of relativity.",
      cross: false
    },
    {
      from: "math-thurston",
      to: "phys-accelerating-universe",
      kind: "parallel",
      note: "Hyperbolic space is one of Thurston’s model geometries. The supernova analysis compares cosmologies allowing negative, zero or positive spatial curvature, without assuming a particular global topology.",
      cross: false
    },
    {
      from: "phys-herschel",
      to: "math-quetelet",
      kind: "parallel",
      note: "Herschel estimates star density from sample fields. Quetelet, also an astronomer, uses samples of human measurements to characterize a population.",
      cross: false
    },
    {
      from: "math-ramanujan",
      to: "phys-bose",
      kind: "parallel",
      note: "Integer partitions count ways to distribute a fixed total among unordered parts. Bose likewise counts occupations of energy cells without labeling individual photons.",
      cross: false
    },

    // ---- Added December 2026: society ----
    {
      from: "bio-ibn-sina",
      to: "ph-ibn-al-khatib",
      kind: "inheritance",
      note: "Writes as a physician trained on Ibn Sina's Canon, and sets observed contagion beside its explanation of plague by corrupted air.",
      cross: false
    },
    {
      from: "ph-ragusa",
      to: "hw-danse-macabre",
      kind: "parallel",
      note: "The same recurring plague that produced isolation decrees produced the imagery of death leading every rank away.",
      cross: false
    },
    {
      from: "bio-hippocrates",
      to: "ph-ramazzini",
      kind: "development",
      note: "Adds a question to the Hippocratic physician's list for the patient: what is your occupation?",
      cross: true
    },
    {
      from: "bio-galen",
      to: "ph-fracastoro",
      note: "Keeps much of Galen's language of humours but gives contagion its own specific causes.",
      cross: true
    },
    {
      from: "ph-graunt",
      to: "econ-petty",
      kind: "development",
      note: "Petty, a friend of Graunt, extended the counting of births and deaths to a whole nation's wealth and people.",
      cross: false
    },
    {
      from: "ph-ibn-al-khatib",
      to: "world-ibn-khaldun",
      kind: "parallel",
      note: "Friend and rival at the courts of Granada and Fez; both lived through the Black Death, which Ibn Khaldun treats as a break in history.",
      cross: false
    },
    {
      from: "bio-al-razi",
      to: "ph-montagu",
      kind: "parallel",
      note: "Al-Razi separated smallpox from measles and noted that survivors do not catch it twice, the fact on which inoculation rests.",
      cross: true
    },
    {
      from: "ph-montagu",
      to: "bio-lind",
      kind: "parallel",
      note: "Boston's comparison of inoculated and uninfected townspeople is an earlier instance of the comparative medical trial that Lind made deliberate.",
      cross: false
    },
    {
      from: "ph-villerme",
      to: "marx-capital",
      kind: "borrowing",
      note: "Marx cites Villermé's survey among his evidence on the condition of textile workers.",
      cross: false
    },
    {
      from: "bio-koch",
      to: "ph-biggs",
      kind: "borrowing",
      note: "Biggs built the New York city laboratory on Koch's methods and his identification of the tuberculosis and cholera bacteria.",
      cross: false
    },
    {
      from: "bio-koch",
      to: "ph-pettenkofer",
      note: "Pettenkofer drank a cholera culture to show that Koch's bacillus alone could not cause an epidemic.",
      cross: false
    },
    {
      from: "bio-koch",
      to: "ph-flexner",
      kind: "borrowing",
      note: "Holds up the German laboratory medicine that Koch represented as the standard for American schools.",
      cross: false
    },
    {
      from: "bio-pasteur",
      to: "ph-cruz",
      kind: "borrowing",
      note: "Cruz trained at the Pasteur Institute in Paris and brought its methods to Rio.",
      cross: false
    },
    {
      from: "food-upton-sinclair",
      to: "ph-hamilton",
      kind: "parallel",
      note: "Both exposed Chicago's dangerous industries within a few years of each other, one by a novel, the other by clinical survey.",
      cross: false
    },
    {
      from: "soc-dubois",
      to: "ph-goldberger",
      kind: "parallel",
      note: "The Philadelphia Negro had already tied a group's illness to its living conditions and not to its nature.",
      cross: false
    },
    {
      from: "bio-lind",
      to: "ph-goldberger",
      kind: "parallel",
      note: "Another feared disease traced to diet by comparing what groups were fed.",
      cross: true
    },
    {
      from: "soc-dubois",
      to: "ph-marmot",
      kind: "reception",
      note: "Social epidemiologists read Du Bois's 1899 survey as an early study of health inequality.",
      cross: false
    },
    {
      from: "law-nuremberg-udhr",
      to: "ph-belmont",
      kind: "inheritance",
      note: "The Nuremberg doctors' trial produced the code of voluntary consent that the Belmont Report turned into American rules.",
      cross: false
    },
    {
      from: "law-nuremberg-udhr",
      to: "ph-alma-ata",
      kind: "development",
      note: "Rests on the postwar statement that health and medical care are human rights.",
      cross: false
    },
    {
      from: "law-nuremberg-udhr",
      to: "ph-tac",
      kind: "inheritance",
      note: "The South African bill of rights enforced here belongs to the line of socio-economic rights begun in 1948.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "ph-farmer",
      kind: "parallel",
      note: "Continues the analysis of illness as a product of colonial and economic domination.",
      cross: false
    },
    {
      from: "theo-cone",
      to: "ph-farmer",
      kind: "parallel",
      note: "Black and Latin American liberation theologies share the priority of the oppressed that Farmer turned into a rule for medicine.",
      cross: false
    },
    {
      from: "ph-doll-hill",
      to: "food-ultra-processed",
      kind: "development",
      note: "Research on diet and chronic disease uses the cohort methods proved on tobacco.",
      cross: false
    },
    {
      from: "cs-pearl-bayes",
      to: "ph-ebm",
      kind: "parallel",
      note: "Causal graphs offered epidemiology another way to reason from observation, beside the evidence hierarchy that ranks trials highest.",
      cross: false
    },
    {
      from: "bio-mrna-vaccines",
      to: "ph-covid",
      kind: "parallel",
      note: "The dispute took place weeks before the first mRNA vaccine results changed the choices available.",
      cross: false
    },
    {
      from: "ph-smallpox",
      to: "bio-mrna-vaccines",
      kind: "parallel",
      note: "The eradication programme set the model for global vaccine campaigns; the new platform met the harder problem of a fast-changing virus.",
      cross: false
    },
    {
      from: "ph-cochrane",
      to: "econ-banerjee-duflo",
      kind: "borrowing",
      note: "Brings to poverty programmes the randomized trial that medicine had made its standard of proof.",
      cross: false
    },
    {
      from: "econ-sen",
      to: "ph-farmer",
      kind: "development",
      note: "Sen wrote the foreword; both treat poverty as a loss of real freedoms, not only of income.",
      cross: false
    },
    {
      from: "bio-theophrastus",
      to: "eco-warming",
      kind: "parallel",
      note: "Theophrastus had sorted plants by the places they grow; Warming explains such groupings by measurable conditions.",
      cross: true
    },
    {
      from: "mencius-mandate",
      to: "eco-banzan",
      kind: "inheritance",
      note: "Banzan writes as a Confucian; Mencius's Ox Mountain, stripped by axes and grazing, was a standard image of ruined nature.",
      cross: true
    },
    {
      from: "eco-critias",
      to: "food-cato-columella",
      kind: "parallel",
      note: "Roman farm writers also worried over exhausted land; Columella blames bad husbandry, not an ageing earth.",
      cross: false
    },
    {
      from: "bio-ray",
      to: "eco-gilbert-white",
      kind: "inheritance",
      note: "White worked from Ray's natural history and shared his view that study of creatures honours their maker.",
      cross: true
    },
    {
      from: "eco-gilbert-white",
      to: "bio-darwin-wallace",
      kind: "inheritance",
      note: "Darwin read Selborne as a boy and later wrote his own book on earthworms.",
      cross: false
    },
    {
      from: "eco-oeconomia",
      to: "bio-darwin-wallace",
      note: "Darwin kept the phrase 'economy of nature' but replaced its divine balance with struggle and selection.",
      cross: true
    },
    {
      from: "bio-humboldt",
      to: "eco-warming",
      kind: "development",
      note: "Continues Humboldt's geography of vegetation with physiology and the study of local conditions.",
      cross: false
    },
    {
      from: "geo-humboldt",
      to: "eco-walden",
      kind: "inheritance",
      note: "Thoreau read Humboldt closely around 1850 and widened his local notes into a study of connected nature.",
      cross: false
    },
    {
      from: "geo-humboldt",
      to: "eco-marsh",
      kind: "inheritance",
      note: "Marsh knew Humboldt's writings on forests, climate and water and supplies the case that people can undo them.",
      cross: false
    },
    {
      from: "bio-haeckel",
      to: "eco-warming",
      kind: "inheritance",
      note: "Uses the name Haeckel had given in 1866 to the study of organisms' relations with their surroundings.",
      cross: false
    },
    {
      from: "eco-clements",
      to: "bio-tansley",
      note: "Tansley proposed 'ecosystem' in 1935 while attacking the organism language of Clements and his follower John Phillips.",
      cross: false
    },
    {
      from: "bio-tansley",
      to: "eco-lindeman",
      kind: "borrowing",
      note: "Adopts Tansley's ecosystem as the basic unit and measures its energy.",
      cross: false
    },
    {
      from: "eco-clements",
      to: "soc-chicago-school",
      kind: "borrowing",
      note: "Park and Burgess borrowed succession, invasion and dominance from plant ecology to describe city neighbourhoods.",
      cross: false
    },
    {
      from: "eco-pinchot",
      to: "bio-leopold",
      note: "Leopold began in Pinchot's Forest Service and came to reject seeing land only as a resource.",
      cross: false
    },
    {
      from: "eco-muir",
      to: "bio-leopold",
      kind: "development",
      note: "Extends concern for wild places into an ethic for the whole community of soil, water, plants and animals.",
      cross: false
    },
    {
      from: "bio-leopold",
      to: "eco-naess",
      kind: "inheritance",
      note: "Deep ecology takes over the step from human interests to the good of the living community.",
      cross: false
    },
    {
      from: "eco-vernadsky",
      to: "acc-teilhard",
      kind: "development",
      note: "Teilhard, Le Roy and Vernadsky met in 1920s Paris, where the word 'noosphere' took shape.",
      cross: false
    },
    {
      from: "econ-malthus",
      to: "eco-vogt-osborn",
      kind: "inheritance",
      note: "Restates the pressure of population on food as a limit set by soil.",
      cross: true
    },
    {
      from: "econ-malthus",
      to: "eco-ehrlich",
      kind: "inheritance",
      note: "Repeats the Malthusian argument for the age of global population growth.",
      cross: true
    },
    {
      from: "food-howard-balfour-soil",
      to: "eco-vogt-osborn",
      kind: "parallel",
      note: "Shares the interwar alarm over soil erosion raised by organic farming and Dust Bowl conservation.",
      cross: false
    },
    {
      from: "bio-carson",
      to: "eco-bookchin",
      kind: "parallel",
      note: "Both attacked pesticides in 1962, Bookchin in Our Synthetic Environment; he sought the cause in the social order.",
      cross: false
    },
    {
      from: "bio-carson",
      to: "eco-minamata",
      kind: "parallel",
      note: "Ishimure has often been compared with Carson; her book is about poisoned people and their speech more than about chemistry.",
      cross: false
    },
    {
      from: "bio-carson",
      to: "eco-naess",
      kind: "reception",
      note: "Næss dates the deep ecology movement from Silent Spring.",
      cross: false
    },
    {
      from: "bio-carson",
      to: "eco-oreskes",
      kind: "reception",
      note: "Shows how Carson was attacked again, decades after her death, over DDT and malaria.",
      cross: false
    },
    {
      from: "eco-callendar",
      to: "geo-climate-earth-system",
      kind: "development",
      note: "Satellite and Earth system programmes measure the warming Callendar first claimed to detect.",
      cross: false
    },
    {
      from: "geo-earthrise-landsat",
      to: "eco-gaia",
      kind: "parallel",
      note: "The view of Earth from space helped to make a single living planet imaginable; Lovelock's own idea came from work for NASA.",
      cross: false
    },
    {
      from: "bio-margulis",
      to: "eco-gaia",
      kind: "development",
      note: "Brings to Gaia the microbes whose cooperation she had made central to cell evolution.",
      cross: false
    },
    {
      from: "acc-wiener",
      to: "eco-gaia",
      kind: "borrowing",
      note: "Describes planetary regulation in the cybernetic language of feedback and homeostasis.",
      cross: false
    },
    {
      from: "food-borlaug-green-rev",
      to: "eco-shiva",
      note: "Argues that the new seeds took control, water and diversity away from peasants.",
      cross: false
    },
    {
      from: "eco-hardin",
      to: "info-ostrom",
      note: "Ostrom documents herders, fishers and irrigators who govern commons without the state or private title.",
      cross: false
    },
    {
      from: "econ-game-theory",
      to: "eco-hardin",
      kind: "parallel",
      note: "The commons became a standard example of a many-person prisoner's dilemma, though Hardin argued by a simple marginal calculation.",
      cross: false
    },
    {
      from: "gandhi-hind-swaraj",
      to: "eco-chipko",
      kind: "inheritance",
      note: "Its leaders came from Gandhian village work, and used nonviolent bodily resistance.",
      cross: false
    },
    {
      from: "eco-limits",
      to: "econ-climate",
      note: "Nordhaus was an early critic of the group's models; his own climate model puts prices and growth back in.",
      cross: false
    },
    {
      from: "eco-charney",
      to: "econ-climate",
      kind: "borrowing",
      note: "Economic models of climate take from this line the warming expected for a doubling of carbon dioxide.",
      cross: false
    },
    {
      from: "eco-anthropocene",
      to: "hist-chakrabarty",
      kind: "development",
      note: "Chakrabarty asks what becomes of human history once humanity is a geological agent.",
      cross: false
    },
    {
      from: "eco-anthropocene",
      to: "soc-tsing",
      kind: "development",
      note: "Follows a mushroom through ruined forests to see what lives on in the Anthropocene.",
      cross: false
    },
    {
      from: "soc-ontological-turn",
      to: "eco-kimmerer",
      kind: "parallel",
      note: "Anthropologists described peoples for whom plants and animals are persons; Kimmerer writes from inside such a tradition.",
      cross: false
    },
    {
      from: "eco-ipcc",
      to: "theo-laudato-si",
      kind: "development",
      note: "The encyclical accepts the scientific consensus on warming and joins it to the cry of the poor.",
      cross: false
    },
    {
      from: "eco-lynn-white",
      to: "theo-laudato-si",
      note: "Answers the charge that Genesis licenses domination: the text is to be read as a duty to till and keep.",
      cross: false
    },
    {
      from: "eco-planetary",
      to: "food-alt-proteins",
      kind: "borrowing",
      note: "The EAT–Lancet Commission used planetary boundaries to set limits for food production.",
      cross: false
    },
    {
      from: "eco-paris",
      to: "sf-ksr-ministry",
      kind: "development",
      note: "The novel imagines a body created under the Paris Agreement to speak for future generations.",
      cross: false
    },
    {
      from: "lib-hayek-serfdom",
      to: "eco-simon",
      kind: "parallel",
      note: "Shares the trust in prices and free people to find solutions; Hayek later wrote to Simon in praise of the book.",
      cross: false
    },
    {
      from: "marx-capital",
      to: "eco-saito",
      kind: "reception",
      note: "Rereads Capital through Marx's later notebooks on ecology and communes.",
      cross: true
    },
    {
      from: "soc-latour",
      to: "eco-ecomodernist",
      kind: "parallel",
      note: "Latour's call to 'love your monsters' was published by the same institute, but he criticized the manifesto.",
      cross: false
    },
    {
      from: "eco-bookchin",
      to: "rom-wendell-berry",
      kind: "parallel",
      note: "Both look to small scale and local responsibility, one from anarchism, the other from farming and religion.",
      cross: false
    },
    {
      from: "phil-descartes",
      to: "gen-barre",
      kind: "borrowing",
      note: "Poullain uses Cartesian doubt to examine inherited beliefs about women’s minds.",
      cross: false
    },
    {
      from: "edu-fenelon-astell",
      to: "gen-astell",
      kind: "development",
      note: "After Sor Juana’s defense of study and Astell’s proposal for women’s education, Astell examines the risks of marriage for an educated woman.",
      cross: false
    },
    {
      from: "gen-gouges",
      to: "edu-wollstonecraft-rights",
      kind: "parallel",
      note: "De Gouges demands equal citizenship in France while Wollstonecraft asks how education can prepare women to exercise it.",
      cross: false
    },
    {
      from: "lib-jefferson-paine",
      to: "gen-stanton",
      kind: "borrowing",
      note: "Stanton rewrites the Declaration of Independence to include women among those created equal.",
      cross: false
    },
    {
      from: "edu-wollstonecraft-rights",
      to: "gen-taylor",
      kind: "development",
      note: "Taylor extends the case for equal education to the freedom to choose a profession.",
      cross: false
    },
    {
      from: "gen-taylor",
      to: "mill-liberty",
      kind: "development",
      note: "John Stuart Mill develops the argument against legal subordination that Harriet Taylor Mill had advanced in print.",
      cross: false
    },
    {
      from: "mill-liberty",
      to: "gen-ward",
      kind: "parallel",
      note: "Ward defends separate political functions against the case for opening public life to women.",
      cross: false
    },
    {
      from: "lit-woolf",
      to: "gen-woolf",
      kind: "development",
      note: "Woolf returns to women’s exclusion from education to ask what educated women owe the peace movement.",
      cross: false
    },
    {
      from: "soc-mead-anthro",
      to: "gen-mead",
      kind: "development",
      note: "Mead expands her comparison of adolescence and custom into a study of socially patterned temperament.",
      cross: false
    },
    {
      from: "phil-beauvoir",
      to: "gen-friedan",
      kind: "reception",
      note: "Friedan brings Beauvoir’s discussion of domestic confinement to the American suburban household.",
      cross: false
    },
    {
      from: "phil-beauvoir",
      to: "gen-millett",
      kind: "development",
      note: "Millett follows Beauvoir in reading literary representations for their assumptions about women.",
      cross: false
    },
    {
      from: "acc-firestone",
      to: "gen-federici",
      kind: "parallel",
      note: "Firestone focuses on pregnancy and reproduction while Federici asks who pays for the daily work of sustaining a family.",
      cross: false
    },
    {
      from: "soc-marx-engels",
      to: "gen-rubin",
      kind: "reception",
      note: "Rubin revisits Engels’s account of the origins of women’s oppression to ask what an economic explanation leaves out.",
      cross: true
    },
    {
      from: "soc-levi-strauss",
      to: "gen-rubin",
      kind: "borrowing",
      note: "Rubin reads the exchange of women in kinship theory from the position of the people exchanged.",
      cross: false
    },
    {
      from: "psy-freud",
      to: "gen-rubin",
      kind: "reception",
      note: "Rubin reads psychoanalysis as an account of how children learn the demands of a kinship system.",
      cross: false
    },
    {
      from: "gen-rubin",
      to: "phil-butler",
      kind: "reception",
      note: "Butler questions the distinction between biological sex and social gender in Rubin’s early model.",
      cross: false
    },
    {
      from: "gen-combahee",
      to: "soc-collins",
      kind: "development",
      note: "Collins situates the collective’s organizing within a longer history of Black women producing social theory.",
      cross: false
    },
    {
      from: "gen-hooks",
      to: "edu-hooks-transgress",
      kind: "development",
      note: "hooks brings her critique of racial exclusion in feminism into the classroom.",
      cross: false
    },
    {
      from: "law-crenshaw",
      to: "gen-crenshaw",
      kind: "development",
      note: "Crenshaw extends her analysis of discrimination law to shelters, immigration status and violence.",
      cross: false
    },
    {
      from: "phil-butler",
      to: "gen-butler",
      kind: "development",
      note: "Butler returns to questions about bodily materiality raised by readers of Gender Trouble.",
      cross: false
    },
    {
      from: "rawls-justice",
      to: "gen-okin",
      kind: "reception",
      note: "Okin asks whether parties choosing principles of justice could accept a gendered division of unpaid care.",
      cross: false
    },
    {
      from: "lit-said",
      to: "gen-mohanty",
      kind: "borrowing",
      note: "Mohanty adapts the critique of Western authority over representations of other societies to feminist scholarship.",
      cross: false
    },
    {
      from: "gen-haraway",
      to: "acc-xenofeminism",
      kind: "inheritance",
      note: "The manifesto takes up the cyborg’s invitation to use technology to change gender relations.",
      cross: false
    },
    {
      from: "gen-mohanty",
      to: "eco-shiva",
      kind: "parallel",
      note: "Both question claims about development that obscure differences among women’s livelihoods.",
      cross: false
    },
    {
      from: "gen-davis",
      to: "soc-collins",
      kind: "development",
      note: "Collins draws on histories of slavery and labor to explain how controlling images shape Black women’s work.",
      cross: false
    },
    {
      from: "gen-rich",
      to: "phil-butler",
      kind: "development",
      note: "Butler examines how the presumption of heterosexuality makes certain gender identities appear natural.",
      cross: false
    },
    {
      from: "gen-mead",
      to: "phil-beauvoir",
      kind: "reception",
      note: "Beauvoir discusses Mead’s comparisons when weighing the force of biological explanations.",
      cross: false
    },

    // ---- Added December 2026: thought ----
    {
      from: "phil-democritus",
      to: "eth-democritus",
      kind: "same-work",
      note: "The same author's physics and ethics; how closely the two fit together is debated.",
      cross: false
    },
    {
      from: "eth-aristippus",
      to: "phil-epicurus",
      note: "Epicurus rejects the Cyrenaic stress on bodily pleasure in motion and prefers lasting freedom from pain.",
      cross: false
    },
    {
      from: "phil-socrates",
      to: "eth-aristippus",
      note: "Aristippus was a companion of Socrates, whose question of how to live he answered with pleasure.",
      cross: false
    },
    {
      from: "phil-aristotle",
      to: "eth-eudemian",
      kind: "same-work",
      note: "The two ethical treatises share three books and the same basic theory of virtue.",
      cross: false
    },
    {
      from: "bio-hippocrates",
      to: "eth-hippocratic-oath",
      kind: "inheritance",
      note: "The Oath was handed down within the Hippocratic collection.",
      cross: false
    },
    {
      from: "world-buddha",
      to: "eth-dhammapada",
      kind: "inheritance",
      note: "The verses are transmitted as sayings of the Buddha.",
      cross: false
    },
    {
      from: "world-mahavira",
      to: "eth-tattvartha",
      kind: "development",
      note: "Systematises the vows and metaphysics handed down from Mahāvīra.",
      cross: false
    },
    {
      from: "rel-jainism",
      to: "eth-hemachandra",
      kind: "inheritance",
      note: "Explains the vows of the Jain scriptures for lay followers.",
      cross: true
    },
    {
      from: "phil-stoics",
      to: "eth-hierocles",
      kind: "development",
      note: "Applies the early Stoic idea of natural attachment to widening social circles.",
      cross: false
    },
    {
      from: "eth-musonius",
      to: "phil-roman-stoics",
      kind: "inheritance",
      note: "Musonius taught Epictetus, whose Discourses recall his lessons.",
      cross: false
    },
    {
      from: "phil-cicero",
      to: "eth-ambrose",
      kind: "borrowing",
      note: "Follows the title, plan and vocabulary of Cicero's De officiis.",
      cross: false
    },
    {
      from: "world-nagarjuna",
      to: "eth-shantideva",
      kind: "inheritance",
      note: "Its ninth chapter defends the Madhyamaka view of emptiness that Nāgārjuna set out.",
      cross: false
    },
    {
      from: "eth-shantideva",
      to: "phil-parfit",
      kind: "parallel",
      note: "Parfit notes that the Buddha would have agreed with his view of the self; Śāntideva's similar argument about pain is a comparison made by later scholars.",
      cross: true
    },
    {
      from: "eth-miskawayh",
      to: "phil-ghazali",
      kind: "development",
      note: "Ghazālī knew Miskawayh's ethics while attacking the philosophers' metaphysics.",
      cross: false
    },
    {
      from: "phil-abelard",
      to: "eth-abelard",
      kind: "development",
      note: "Applies his dialectical method to sin and consent.",
      cross: false
    },
    {
      from: "phil-epicurus",
      to: "eth-valla",
      kind: "reception",
      note: "The dialogue's second speaker defends an Epicurean view of pleasure.",
      cross: true
    },
    {
      from: "phil-roman-stoics",
      to: "eth-lipsius",
      kind: "reception",
      note: "Adapts Seneca, whose works Lipsius later edited, for Christian readers.",
      cross: true
    },
    {
      from: "hobbes-leviathan",
      to: "eth-cudworth",
      note: "Cudworth opposes the view that right and wrong begin with command.",
      cross: false
    },
    {
      from: "phil-hume",
      to: "eth-hume",
      kind: "same-work",
      note: "Hume recast Book III of the Treatise, which he felt had failed in its manner of presentation.",
      cross: false
    },
    {
      from: "eth-mandeville",
      to: "econ-smith",
      kind: "development",
      note: "Smith rejected Mandeville's paradox as sophistry but gave self-interest a productive role in exchange.",
      cross: false
    },
    {
      from: "eth-smith",
      to: "econ-smith",
      note: "The same author's moral theory precedes his economics; how the two fit was later called 'Das Adam Smith Problem'.",
      cross: false
    },
    {
      from: "eth-kant-groundwork",
      to: "phil-schopenhauer",
      note: "Schopenhauer took much from Kant but rejected the imperative and later based morals on compassion.",
      cross: false
    },
    {
      from: "phil-kant",
      to: "eth-kant-groundwork",
      kind: "development",
      note: "Begins the moral philosophy for which the first Critique had cleared the ground.",
      cross: false
    },
    {
      from: "law-beccaria",
      to: "eth-bentham",
      kind: "borrowing",
      note: "Bentham credited Beccaria among the sources of the greatest-happiness principle.",
      cross: false
    },
    {
      from: "phil-hegel",
      to: "eth-bradley",
      kind: "borrowing",
      note: "Bradley uses Hegel's criticism of abstract morality in 'my station and its duties'.",
      cross: false
    },
    {
      from: "eth-guyau",
      to: "phil-nietzsche",
      kind: "reception",
      note: "Nietzsche read and annotated Guyau's Sketch.",
      cross: false
    },
    {
      from: "eth-mill",
      to: "econ-marshall",
      kind: "development",
      note: "Marshall came to economics through the ethical debates around Mill and Sidgwick.",
      cross: false
    },
    {
      from: "eth-moore",
      to: "phil-russell",
      kind: "reception",
      note: "Russell's early ethical writing followed Moore's Principia Ethica.",
      cross: false
    },
    {
      from: "phil-vienna-circle",
      to: "eth-stevenson",
      kind: "development",
      note: "Develops the emotive view of ethics that Ayer had stated briefly within logical positivism.",
      cross: false
    },
    {
      from: "phil-husserl",
      to: "eth-scheler",
      kind: "development",
      note: "Applies phenomenological description to values and feeling.",
      cross: false
    },
    {
      from: "phil-sartre",
      to: "eth-beauvoir",
      kind: "development",
      note: "Works out the ethics that Sartre had promised at the end of Being and Nothingness.",
      cross: false
    },
    {
      from: "eth-beauvoir",
      to: "phil-beauvoir",
      kind: "development",
      note: "The Second Sex applies the ethics of ambiguity to women's situation.",
      cross: false
    },
    {
      from: "eth-hare",
      to: "phil-anscombe",
      note: "Anscombe's attack on modern moral philosophy takes in Oxford moralists such as Hare.",
      cross: false
    },
    {
      from: "phil-anscombe",
      to: "eth-foot",
      kind: "development",
      note: "Foot, Anscombe's colleague at Somerville, also questioned the reduction of morality to outcomes.",
      cross: false
    },
    {
      from: "law-nuremberg-udhr",
      to: "eth-nuremberg-code",
      kind: "development",
      note: "The Code comes from a later American trial held under the same post-war effort at accountability.",
      cross: false
    },
    {
      from: "rom-weil",
      to: "eth-murdoch",
      kind: "borrowing",
      note: "Murdoch says she borrows the word 'attention' from Weil.",
      cross: false
    },
    {
      from: "war-augustine",
      to: "eth-walzer",
      kind: "development",
      note: "Recasts the old just war tradition in secular terms of rights.",
      cross: true
    },
    {
      from: "war-aquinas",
      to: "eth-walzer",
      kind: "development",
      note: "Keeps the medieval distinction between a just cause and just conduct while dropping its theology.",
      cross: true
    },
    {
      from: "cs-eliza-shrdlu",
      to: "eth-weizenbaum",
      kind: "development",
      note: "The author of ELIZA explains why people's trust in his program alarmed him.",
      cross: false
    },
    {
      from: "phil-heidegger",
      to: "eth-jonas",
      kind: "development",
      note: "Jonas, once Heidegger's student, answers his teacher's lack of an ethics.",
      cross: false
    },
    {
      from: "psy-piaget",
      to: "eth-kohlberg",
      kind: "development",
      note: "Extends Piaget's stages of moral judgement into adolescence and adulthood.",
      cross: false
    },
    {
      from: "phil-singer",
      to: "eth-regan",
      kind: "development",
      note: "Agrees that animals matter morally but replaces utility with rights.",
      cross: false
    },
    {
      from: "eth-gilligan",
      to: "psy-haidt",
      kind: "development",
      note: "Haidt's foundations count care as one moral concern among several, citing the debate Gilligan opened.",
      cross: false
    },
    {
      from: "lit-tragedians",
      to: "eth-nussbaum",
      kind: "reception",
      note: "Reads the tragedies as serious ethical thinking about luck and conflict.",
      cross: true
    },
    {
      from: "econ-sen",
      to: "eth-nussbaum",
      kind: "parallel",
      note: "The two later worked together on the capabilities approach; this earlier book supplies its Aristotelian side.",
      cross: false
    },
    {
      from: "psy-haidt",
      to: "eth-greene",
      kind: "parallel",
      note: "Both 2001 papers give emotion a leading part in moral judgement, one from psychology and one from brain imaging.",
      cross: false
    },
    {
      from: "phil-parfit",
      to: "eth-on-what-matters",
      kind: "development",
      note: "Continues the search for an impersonal ethics begun in Reasons and Persons.",
      cross: false
    },
    {
      from: "phil-effective-altruism",
      to: "eth-srinivasan",
      kind: "reception",
      note: "Reviews MacAskill's Doing Good Better and asks what it leaves out.",
      cross: false
    },
    {
      from: "rawls-justice",
      to: "eth-scanlon",
      kind: "development",
      note: "Applies a contract idea to personal morality without Rawls's veil of ignorance.",
      cross: false
    },
    {
      from: "cs-alignment-foundations",
      to: "eth-ai4people",
      kind: "parallel",
      note: "Technical safety work and governance principles address overlapping risks at different levels.",
      cross: false
    },
    {
      from: "eth-ai4people",
      to: "law-eu-ai-act",
      kind: "development",
      note: "Several authors advised the EU expert group whose ethics guidelines preceded the Act.",
      cross: false
    },
    {
      from: "war-autonomous",
      to: "eth-ai4people",
      kind: "parallel",
      note: "Both ask how human control can be kept when machines act on their own.",
      cross: false
    },
    {
      from: "afr-amenemope",
      to: "bib-proverbs",
      kind: "borrowing",
      note: "Most scholars think Proverbs 22:17–24:22 draws on Amenemope or a closely related source.",
      cross: false
    },
    {
      from: "edu-scribal-eduba",
      to: "afr-amenemope",
      kind: "inheritance",
      note: "Egyptian scribal pupils copied wisdom instructions as part of their training.",
      cross: false
    },
    {
      from: "myth-pyramid-texts",
      to: "afr-negative-confession",
      kind: "development",
      note: "The Book of the Dead grew from the royal Pyramid Texts by way of the Coffin Texts.",
      cross: false
    },
    {
      from: "afr-dispute-ba",
      to: "bib-ecclesiastes",
      kind: "parallel",
      note: "Both question the worth of life and of conventional hopes; no contact is documented.",
      cross: false
    },
    {
      from: "afr-dispute-ba",
      to: "bib-job",
      kind: "parallel",
      note: "Both are poems of argument by a suffering person; direct dependence is not shown.",
      cross: false
    },
    {
      from: "afr-eloquent-peasant",
      to: "law-hammurabi",
      kind: "parallel",
      note: "Both make a ruler answerable for protecting the weak, in neighbouring but separate traditions.",
      cross: false
    },
    {
      from: "bib-1-2-kings",
      to: "afr-kebra-nagast",
      kind: "reception",
      note: "Expands the brief story of the Queen of Sheba into Ethiopia's royal origin.",
      cross: true
    },
    {
      from: "lit-homer",
      to: "afr-sundiata",
      kind: "parallel",
      note: "Two oral epics often compared; there is no evidence of contact.",
      cross: true
    },
    {
      from: "afr-kebra-nagast",
      to: "world-zera-yacob",
      kind: "development",
      note: "The Hatata questions religious authority in the Christian kingdom whose identity the epic had expressed.",
      cross: true
    },
    {
      from: "world-zera-yacob",
      to: "afr-walda-heywat",
      kind: "inheritance",
      note: "Presented as the work of Zera Yacob's pupil, it repeats and applies his method; the authorship of both is disputed.",
      cross: false
    },
    {
      from: "phil-descartes",
      to: "afr-amo",
      kind: "development",
      note: "Amo argues that Descartes was wrong to give sensation to the mind.",
      cross: false
    },
    {
      from: "phil-aristotle",
      to: "afr-falasfa",
      kind: "reception",
      note: "Greek names and sayings reach Ge'ez through Arabic collections, often far from the original texts.",
      cross: true
    },
    {
      from: "ibn-khaldun-asabiyya",
      to: "afr-tarikh-sudan",
      kind: "parallel",
      note: "Both record the rulers of Mali; no use of Ibn Khaldūn by al-Saʿdī is claimed here.",
      cross: true
    },
    {
      from: "lib-jefferson-paine",
      to: "afr-walker",
      kind: "reception",
      note: "Walker quotes the Declaration of Independence back at white Americans.",
      cross: false
    },
    {
      from: "afr-douglass",
      to: "soc-dubois",
      kind: "inheritance",
      note: "Du Bois takes over Douglass's place as a leading voice and writes of the veil within which the freed still lived.",
      cross: false
    },
    {
      from: "afr-equiano",
      to: "lit-morrison",
      kind: "reception",
      note: "Beloved gives an inner life to what the early narratives, by convention, left unsaid.",
      cross: true
    },
    {
      from: "afr-firmin",
      to: "soc-boas",
      kind: "parallel",
      note: "Both use anthropology against racial ranking; Firmin came first, with no documented influence on Boas.",
      cross: false
    },
    {
      from: "edu-washington-dubois",
      to: "afr-woodson",
      kind: "development",
      note: "Woodson criticises both industrial and classical schooling for failing Black pupils.",
      cross: false
    },
    {
      from: "edu-washington-dubois",
      to: "afr-garvey",
      kind: "development",
      note: "Garvey came to the United States hoping to meet Washington, whose self-help he admired; he clashed bitterly with Du Bois.",
      cross: false
    },
    {
      from: "soc-dubois",
      to: "afr-casely-hayford",
      kind: "reception",
      note: "The novel discusses The Souls of Black Folk and doubts that Africans share its double consciousness.",
      cross: false
    },
    {
      from: "soc-dubois",
      to: "afr-gilroy",
      kind: "development",
      note: "Takes double consciousness as a key to Black life in the modern West.",
      cross: false
    },
    {
      from: "soc-malinowski",
      to: "afr-kenyatta",
      kind: "borrowing",
      note: "Written in Malinowski's seminar, it turns his method to the defence of its author's own people.",
      cross: false
    },
    {
      from: "afr-nardal",
      to: "world-negritude",
      kind: "development",
      note: "The Nardal sisters' salon and review prepared the ground on which Césaire, Senghor and Damas met.",
      cross: false
    },
    {
      from: "world-negritude",
      to: "afr-cesaire-discourse",
      kind: "development",
      note: "Césaire turns from the poetry of return to a direct political attack on empire.",
      cross: false
    },
    {
      from: "world-negritude",
      to: "afr-senghor-socialism",
      kind: "development",
      note: "Senghor applies his Negritude to economic policy.",
      cross: false
    },
    {
      from: "world-negritude",
      to: "afr-glissant",
      kind: "development",
      note: "Glissant shifts from an African essence to identities made in relation.",
      cross: false
    },
    {
      from: "afr-cesaire-discourse",
      to: "fanon-wretched",
      kind: "development",
      note: "Fanon, Césaire's former pupil, quotes the Discourse in Black Skin, White Masks.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "afr-biko",
      kind: "reception",
      note: "Black Consciousness draws on Fanon's analysis of inferiority and liberation.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "afr-wynter",
      kind: "development",
      note: "Uses Fanon's idea that human beings are made by society as well as by nature.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "afr-ngugi",
      kind: "development",
      note: "Applies Fanon's criticism of the colonised elite to literature and language.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "afr-mbembe-critique",
      kind: "development",
      note: "Returns to Fanon on race, violence and a new humanity.",
      cross: false
    },
    {
      from: "lenin-state-revolution",
      to: "afr-cabral",
      kind: "development",
      note: "Works within Marxist revolutionary theory but says that history began before class struggle.",
      cross: false
    },
    {
      from: "phil-marx",
      to: "afr-nkrumah",
      kind: "development",
      note: "Adapts materialism, while refusing to make atheism a requirement for Africans.",
      cross: false
    },
    {
      from: "world-ubuntu-tempels",
      to: "afr-kagame",
      kind: "development",
      note: "Tests Tempels's claims against the grammar of Kinyarwanda and corrects his method.",
      cross: false
    },
    {
      from: "world-ubuntu-tempels",
      to: "afr-cesaire-discourse",
      kind: "reception",
      note: "Césaire mocks Bantu Philosophy for respecting Bantu ideas while asking nothing about colonial exploitation.",
      cross: false
    },
    {
      from: "world-ubuntu-tempels",
      to: "afr-mbiti",
      kind: "development",
      note: "Mbiti acknowledges Tempels's opening but doubts that 'vital force' fits African thought in general.",
      cross: false
    },
    {
      from: "world-ubuntu-tempels",
      to: "afr-ramose",
      kind: "development",
      note: "Reclaims ubuntu as a philosophy stated by Africans rather than on their behalf.",
      cross: false
    },
    {
      from: "afr-kagame",
      to: "world-hountondji-wiredu",
      kind: "development",
      note: "Hountondji names Kagame among the authors of ethnophilosophy, even as he respects his learning.",
      cross: false
    },
    {
      from: "world-hountondji-wiredu",
      to: "afr-oruka",
      kind: "development",
      note: "Accepts the demand for individual, critical thinkers but finds them among people who do not write.",
      cross: false
    },
    {
      from: "world-nyerere",
      to: "afr-rodney",
      kind: "development",
      note: "Rodney taught in Nyerere's Tanzania and wrote amid its debates on self-reliance.",
      cross: false
    },
    {
      from: "marx-capital",
      to: "afr-robinson",
      kind: "development",
      note: "Argues that Marx left out the racial character of capitalism.",
      cross: true
    },
    {
      from: "hist-dubois-reconstruction",
      to: "afr-robinson",
      kind: "reception",
      note: "Reads Black Reconstruction as a recovery of the Black radical tradition.",
      cross: false
    },
    {
      from: "afr-clr-james",
      to: "hist-trouillot",
      kind: "development",
      note: "Trouillot's study of how the Haitian Revolution was silenced follows James's effort to restore it.",
      cross: false
    },
    {
      from: "afr-eric-williams",
      to: "soc-wallerstein",
      kind: "development",
      note: "Wallerstein's world-system includes the Caribbean slave plantations that Williams had tied to capitalism.",
      cross: false
    },
    {
      from: "lit-achebe",
      to: "afr-achebe-conrad",
      kind: "same-work",
      note: "States in criticism what the novel had shown in fiction: Africans as full persons.",
      cross: false
    },
    {
      from: "lit-achebe",
      to: "afr-ngugi",
      kind: "development",
      note: "Ngũgĩ, whose first novel Achebe had helped into print, rejects the choice of English.",
      cross: false
    },
    {
      from: "phil-foucault",
      to: "afr-mudimbe",
      kind: "borrowing",
      note: "Uses Foucault's archaeology to study how knowledge about Africa was formed.",
      cross: false
    },
    {
      from: "lit-said",
      to: "afr-mudimbe",
      kind: "parallel",
      note: "Does for writing on Africa something close to what Orientalism did for the Middle East.",
      cross: false
    },
    {
      from: "phil-quine",
      to: "afr-hallen-sodipo",
      kind: "borrowing",
      note: "Uses Quine's doubts about translation to question reports of African beliefs.",
      cross: false
    },
    {
      from: "phil-deleuze",
      to: "afr-glissant",
      kind: "borrowing",
      note: "Glissant and Deleuze shared ideas; the rhizome, from the later A Thousand Plateaus, becomes his image of relation.",
      cross: false
    },
    {
      from: "hist-herodotus",
      to: "afr-diop",
      kind: "reception",
      note: "Diop uses Herodotus's descriptions of the Egyptians as evidence.",
      cross: true
    },
    {
      from: "world-quijano",
      to: "afr-wynter",
      kind: "development",
      note: "Extends the coloniality of power to ideas of the human.",
      cross: false
    },
    {
      from: "world-mbembe",
      to: "afr-mbembe-critique",
      kind: "development",
      note: "Continues his earlier work on colonial power with a history of the idea of race.",
      cross: false
    },
    {
      from: "edu-freire-oppressed",
      to: "afr-biko",
      kind: "borrowing",
      note: "Biko and fellow students used Freire's literacy methods in community work.",
      cross: false
    },
    {
      from: "theo-cone",
      to: "afr-biko",
      kind: "reception",
      note: "American Black theology entered South African Black Consciousness circles in the early 1970s.",
      cross: false
    },
    {
      from: "law-vitoria-suarez",
      to: "lat-las-casas",
      kind: "development",
      note: "Las Casas shares the Salamanca theologians' view that Indians were true owners and rulers of their lands.",
      cross: false
    },
    {
      from: "aristotle-politics",
      to: "lat-sepulveda",
      kind: "borrowing",
      note: "Applies Aristotle's natural slavery to the peoples of the Americas.",
      cross: true
    },
    {
      from: "lat-las-casas",
      to: "theo-gutierrez",
      kind: "reception",
      note: "Gutiérrez treats Las Casas as a forerunner of the church's option for the poor and later wrote a major book on him.",
      cross: true
    },
    {
      from: "hist-florentine-codex",
      to: "lat-coloquios",
      kind: "same-work",
      note: "Sahagún and his Nahua colleagues made this text alongside the encyclopaedic work that became the Codex.",
      cross: false
    },
    {
      from: "hist-florentine-codex",
      to: "lat-huehuetlatolli",
      kind: "parallel",
      note: "Book VI of the Codex preserves the same kind of formal speeches.",
      cross: false
    },
    {
      from: "hist-florentine-codex",
      to: "lat-leon-portilla",
      kind: "reception",
      note: "The Codex and the materials gathered for it are his main evidence for Nahua thinkers.",
      cross: true
    },
    {
      from: "myth-genesis",
      to: "lat-popol-vuh",
      kind: "parallel",
      note: "The authors say they write under Christianity; whether Genesis shaped the opening is debated.",
      cross: true
    },
    {
      from: "food-milpa-nixtamal",
      to: "lat-popol-vuh",
      kind: "inheritance",
      note: "The people made of maize belong to a world built on the milpa field.",
      cross: true
    },
    {
      from: "lat-popol-vuh",
      to: "lit-marquez",
      kind: "parallel",
      note: "Both tell a people's origins as myth and history together; direct use is not documented here.",
      cross: true
    },
    {
      from: "phil-plato",
      to: "lat-inca-garcilaso",
      kind: "reception",
      note: "Garcilaso was formed by Renaissance Neoplatonism and had translated Leone Ebreo's Dialogues of Love.",
      cross: true
    },
    {
      from: "edu-fenelon-astell",
      to: "lat-sor-juana",
      kind: "same-work",
      note: "The Response defends in prose the right to study that the poem puts into practice.",
      cross: false
    },
    {
      from: "montesquieu-spirit",
      to: "lat-bolivar",
      kind: "reception",
      note: "At Angostura Bolívar cites Montesquieu: laws must suit the people for whom they are made.",
      cross: false
    },
    {
      from: "rousseau-social-contract",
      to: "lat-viscardo",
      kind: "development",
      note: "Uses the Enlightenment language of natural rights and broken contracts; the exact sources are mixed.",
      cross: false
    },
    {
      from: "edu-rousseau-emile",
      to: "lat-rodriguez",
      kind: "development",
      note: "Carries Rousseau's ideas on education into a plan for popular schools.",
      cross: false
    },
    {
      from: "tocqueville-democracy",
      to: "lat-sarmiento",
      kind: "reception",
      note: "Sarmiento wished for a Tocqueville to explain South America and tried to fill that place.",
      cross: false
    },
    {
      from: "edu-horace-mann",
      to: "lat-hostos",
      kind: "parallel",
      note: "Shares the faith in public teacher training that Horace Mann's reforms had spread.",
      cross: false
    },
    {
      from: "soc-comte",
      to: "lat-barreda",
      kind: "reception",
      note: "Barreda had heard Comte lecture in Paris and applied his stages to Mexico.",
      cross: false
    },
    {
      from: "lat-gonzalez-prada",
      to: "world-mariategui",
      kind: "inheritance",
      note: "Mariátegui honours González Prada as a forerunner but asks for a socialist programme on land.",
      cross: false
    },
    {
      from: "lat-matto",
      to: "world-mariategui",
      kind: "development",
      note: "Mariátegui's essay on the Indian question follows a debate that her novel had brought to a wide public.",
      cross: false
    },
    {
      from: "lit-shakespeare",
      to: "lat-rodo",
      kind: "borrowing",
      note: "Borrows Ariel, Caliban and Prospero from The Tempest.",
      cross: true
    },
    {
      from: "lit-shakespeare",
      to: "lat-retamar",
      kind: "reception",
      note: "Reads The Tempest from the side of the colonised Caliban.",
      cross: true
    },
    {
      from: "world-negritude",
      to: "lat-retamar",
      kind: "reception",
      note: "Césaire's own rewriting of The Tempest is among the Caribbean Calibans that Retamar follows.",
      cross: false
    },
    {
      from: "phil-nietzsche",
      to: "lat-rodo",
      kind: "reception",
      note: "Rodó discusses Nietzsche's superman and rejects its contempt for the weak.",
      cross: false
    },
    {
      from: "phil-montaigne",
      to: "lat-andrade",
      kind: "reception",
      note: "Turns Montaigne's reflections on Brazilian cannibals into a slogan of pride.",
      cross: true
    },
    {
      from: "psy-freud",
      to: "lat-andrade",
      kind: "reception",
      note: "Answers Totem and Taboo by calling for taboo to be turned into totem.",
      cross: false
    },
    {
      from: "soc-boas",
      to: "lat-freyre",
      kind: "inheritance",
      note: "Freyre studied at Columbia and credits Boas with teaching him to separate race from culture.",
      cross: false
    },
    {
      from: "soc-weber",
      to: "lat-buarque",
      kind: "borrowing",
      note: "Uses Weber's contrast between patrimonial and bureaucratic rule.",
      cross: false
    },
    {
      from: "soc-malinowski",
      to: "lat-ortiz",
      kind: "reception",
      note: "Malinowski wrote the introduction and welcomed the term transculturation.",
      cross: false
    },
    {
      from: "econ-ricardo",
      to: "lat-prebisch",
      kind: "development",
      note: "Argues that comparative advantage has not spread the gains of progress as promised.",
      cross: true
    },
    {
      from: "econ-keynes",
      to: "lat-prebisch",
      kind: "development",
      note: "Prebisch had written an introduction to Keynes and questioned leaving development to the market.",
      cross: false
    },
    {
      from: "lat-prebisch",
      to: "econ-washington-consensus",
      kind: "development",
      note: "The Consensus of 1989 turned away from the protected industry associated with Prebisch's commission.",
      cross: false
    },
    {
      from: "lat-frank",
      to: "soc-wallerstein",
      kind: "development",
      note: "World-systems analysis builds on the dependency writers' centre and periphery.",
      cross: false
    },
    {
      from: "lat-frank",
      to: "afr-rodney",
      kind: "development",
      note: "Rodney applies the dependency argument to Africa.",
      cross: false
    },
    {
      from: "lat-frank",
      to: "theo-gutierrez",
      kind: "borrowing",
      note: "Gutiérrez uses dependency theory to explain why he speaks of liberation rather than development.",
      cross: false
    },
    {
      from: "lat-cardoso-faletto",
      to: "theo-gutierrez",
      kind: "borrowing",
      note: "Draws on their social analysis of dependency.",
      cross: false
    },
    {
      from: "lat-salazar-bondy",
      to: "world-dussel",
      kind: "development",
      note: "Dussel's philosophy of liberation begins from Salazar Bondy's question about thinking under domination.",
      cross: false
    },
    {
      from: "lat-salazar-bondy",
      to: "edu-freire-oppressed",
      kind: "parallel",
      note: "Both describe a culture of domination in the same year; neither replies to the other.",
      cross: false
    },
    {
      from: "lat-zea",
      to: "world-dussel",
      kind: "development",
      note: "Dussel differs from Zea by stressing a break with Europe instead of Latin America's place in universal history.",
      cross: false
    },
    {
      from: "world-negritude",
      to: "lat-nascimento",
      kind: "reception",
      note: "Nascimento's Black Experimental Theatre took part in the wider Negritude movement.",
      cross: false
    },
    {
      from: "theo-gutierrez",
      to: "lat-menchu",
      kind: "reception",
      note: "Menchú describes reading the Bible in Catholic village groups shaped by liberation theology.",
      cross: false
    },
    {
      from: "theo-gutierrez",
      to: "lat-zapatistas",
      kind: "development",
      note: "Catholic work in the Chiapas diocese, influenced by liberation theology, helped to organise communities before the rising.",
      cross: false
    },
    {
      from: "lib-hayek-serfdom",
      to: "lat-de-soto",
      kind: "reception",
      note: "Hayek took part in the 1979 Lima conference from which de Soto's institute grew.",
      cross: false
    },
    {
      from: "popper-open-society",
      to: "lat-vargas-llosa",
      kind: "reception",
      note: "Vargas Llosa cites Popper as a main source of his liberalism and distrust of utopias.",
      cross: false
    },
    {
      from: "phil-foucault",
      to: "lat-escobar",
      kind: "borrowing",
      note: "Applies the analysis of discourse to the idea of development.",
      cross: false
    },
    {
      from: "phil-foucault",
      to: "lat-castro-gomez",
      kind: "borrowing",
      note: "Uses Foucault to study how 'Latin America' became an object of knowledge.",
      cross: false
    },
    {
      from: "phil-levinas",
      to: "lat-dussel-1492",
      kind: "borrowing",
      note: "Dussel takes from Levinas the idea of the Other whom the system cannot contain.",
      cross: false
    },
    {
      from: "habermas-public-sphere",
      to: "lat-dussel-1492",
      kind: "development",
      note: "Replies to Habermas's account of modernity, which leaves out Spain and the Americas.",
      cross: false
    },
    {
      from: "soc-levi-strauss",
      to: "lat-viveiros",
      kind: "reception",
      note: "Rereads Lévi-Strauss as a thinker already moving beyond structuralism.",
      cross: false
    },
    {
      from: "phil-deleuze",
      to: "lat-viveiros",
      kind: "borrowing",
      note: "Uses Deleuze's ideas of difference and becoming to describe Amazonian thought.",
      cross: false
    },
    {
      from: "soc-ontological-turn",
      to: "lat-viveiros",
      kind: "same-work",
      note: "The book gathers and extends his essays on perspectivism.",
      cross: false
    },
    {
      from: "soc-bourdieu",
      to: "lat-canclini",
      kind: "development",
      note: "Applies and questions Bourdieu's theory of culture in Latin American cities.",
      cross: false
    },
    {
      from: "law-rights-of-nature",
      to: "lat-buen-vivir",
      kind: "same-work",
      note: "Ecuador's constitution joins good living with rights for nature.",
      cross: false
    },
    {
      from: "world-quijano",
      to: "lat-rivera-cusicanqui",
      kind: "development",
      note: "Questions the academic use of coloniality, crediting older Bolivian and Andean criticism of internal colonialism.",
      cross: false
    },
    {
      from: "lat-anzaldua",
      to: "soc-collins",
      kind: "parallel",
      note: "Two accounts of knowledge from intersecting positions, published three years apart.",
      cross: false
    },
    {
      from: "afr-garvey",
      to: "lat-nascimento",
      kind: "inheritance",
      note: "Nascimento places Quilombismo within the Pan-African tradition that includes Garvey.",
      cross: false
    },
    {
      from: "afr-diop",
      to: "lat-nascimento",
      kind: "reception",
      note: "Uses Diop's work on African civilisation to support a Black Brazilian history.",
      cross: false
    },
    {
      from: "fanon-wretched",
      to: "lat-gonzalez",
      kind: "reception",
      note: "Draws on Fanon to explain racism's hold on the colonised mind.",
      cross: false
    },
    {
      from: "afr-senghor-socialism",
      to: "world-nyerere",
      kind: "parallel",
      note: "Two early African socialisms, one from Negritude and one from the village family.",
      cross: false
    },

    // ---- Added December 2026: more ----
    {
      from: "food-howard-balfour-soil",
      to: "rom-wendell-berry",
      note: "Berry names Albert Howard as a main source for treating health in soil, plant, animal and person as one subject.",
      cross: false
    },
    {
      from: "food-malthus",
      to: "eco-vogt-osborn",
      kind: "inheritance",
      note: "Vogt and Osborn restate the Malthusian warning for a world of eroded soils.",
      cross: true
    },
    {
      from: "food-malthus",
      to: "eco-ehrlich",
      kind: "inheritance",
      note: "Ehrlich opens his case with population outrunning the food supply.",
      cross: true
    },
    {
      from: "food-sugar-plantations",
      to: "lat-ortiz",
      note: "Ortiz tells Cuban history as a contest between plantation sugar and small-farm tobacco.",
      cross: true
    },
    {
      from: "food-sugar-plantations",
      to: "afr-eric-williams",
      note: "Williams traces capital for British industry to the slave-worked sugar islands.",
      cross: true
    },
    {
      from: "food-sugar-plantations",
      to: "lat-freyre",
      note: "Freyre explains colonial Brazilian society through the sugar estate and its great house.",
      cross: true
    },
    {
      from: "food-columbian-exchange",
      to: "hist-diamond-christian",
      note: "Diamond gives crops, animals and germs a central part in explaining the European conquest of the Americas.",
      cross: true
    },
    {
      from: "food-neolithic-domestication",
      to: "hist-graeber-wengrow",
      note: "Graeber and Wengrow dispute the story that farming led directly to hierarchy.",
      cross: true
    },
    {
      from: "food-neolithic-domestication",
      to: "hist-diamond-christian",
      note: "Diamond makes the uneven distribution of domesticable plants and animals the starting point of his argument.",
      cross: true
    },
    {
      from: "food-carson-organic",
      to: "eco-minamata",
      kind: "parallel",
      note: "Both show an industrial chemical moving up the food chain to people; the Japanese inquiry was independent.",
      cross: false
    },
    {
      from: "food-liebig",
      to: "eco-marsh",
      kind: "parallel",
      note: "Marsh cites agricultural chemistry in describing how cultivation exhausts and alters land.",
      cross: false
    },
    {
      from: "food-irish-famine",
      to: "econ-sen",
      note: "Sen's study of famines asks who could command food, a question the Irish case had made notorious.",
      cross: true
    },
    {
      from: "food-coffeehouses-chocolate",
      to: "habermas-public-sphere",
      note: "Habermas places the English coffeehouse among the first institutions of a critical public.",
      cross: true
    },
    {
      from: "food-slow-food",
      to: "rom-rosa-resonance",
      kind: "reception",
      note: "Rosa discusses slowness movements as answers to social acceleration.",
      cross: false
    },
    {
      from: "food-haber-bosch",
      to: "eco-planetary",
      note: "Reactive nitrogen from fertiliser is one of the boundaries the authors judge already crossed.",
      cross: false
    },
    {
      from: "food-via-campesina",
      to: "lat-buen-vivir",
      note: "Peasant and Indigenous movements shared the demand for food sovereignty that Ecuador wrote into its 2008 constitution.",
      cross: false
    },
    {
      from: "food-wet-rice-terracing",
      to: "world-watsuji",
      note: "Watsuji ties the monsoon climate and rice farming to habits of communal life.",
      cross: true
    },
    {
      from: "geo-hyecho",
      to: "rel-taisho",
      kind: "reception",
      note: "The Taishō canon printed Hyecho's travel record, recovered from the Dunhuang manuscripts.",
      cross: true
    },
    {
      from: "geo-mackinder",
      to: "anti-schmitt",
      note: "Schmitt's opposition of land and sea powers takes up Mackinder's geography.",
      cross: false
    },
    {
      from: "geo-mackinder",
      to: "morgenthau-politics-nations",
      note: "Morgenthau criticises geopolitics for making geography an absolute determinant of power, using Mackinder as his example.",
      cross: false
    },
    {
      from: "geo-waldseemuller-magellan",
      to: "lat-ogorman",
      note: "O'Gorman argues that the 1507 map and its text mark the moment 'America' was invented as an idea.",
      cross: true
    },
    {
      from: "geo-polynesian-wayfinding",
      to: "math-ethnomathematics",
      kind: "reception",
      note: "Studies of mathematics outside schools count star-path navigation among their examples.",
      cross: true
    },
    {
      from: "geo-davis-dokuchaev",
      to: "eco-vernadsky",
      note: "Vernadsky was Dokuchaev's student and built the biosphere on his study of soil as a living layer.",
      cross: true
    },
    {
      from: "geo-harrison-cook",
      to: "bio-humboldt",
      note: "Humboldt was inspired by Cook's voyages through his companion Georg Forster.",
      cross: true
    },
    {
      from: "geo-vidal-reclus",
      to: "hist-bloch-febvre",
      note: "Febvre defended Vidal's view that land offers possibilities and people choose among them.",
      cross: true
    },
    {
      from: "geo-anaximander-hecataeus",
      to: "hist-herodotus",
      note: "Herodotus used Hecataeus and mocked his tidy round map.",
      cross: false
    },
    {
      from: "geo-john-snow",
      to: "ph-rose",
      kind: "parallel",
      note: "Rose builds on epidemiology's habit, going back to Snow, of asking why a population is sick.",
      cross: true
    },
    {
      from: "art-goya",
      to: "cin-bunuel-dali",
      note: "Buñuel, an Aragonese like Goya, returned to his images of cruelty and dream throughout his work.",
      cross: false
    },
    {
      from: "art-bernini",
      to: "psy-lacan",
      kind: "reception",
      note: "Lacan discusses the Ecstasy of Saint Teresa in his seminar on feminine enjoyment.",
      cross: true
    },
    {
      from: "art-futurism",
      to: "cin-kuleshov-vertov",
      note: "Vertov read the Futurists before turning their machine rhythm into montage.",
      cross: false
    },
    {
      from: "art-futurism",
      to: "mus-schaeffer",
      note: "Russolo's Futurist 'art of noises' was a forerunner of building music from recorded sound.",
      cross: false
    },
    {
      from: "mus-stockhausen",
      to: "art-nam-june-paik",
      note: "Paik worked near Stockhausen at the Cologne electronic studio before his first television exhibition.",
      cross: false
    },
    {
      from: "mus-isang-yun",
      to: "art-nam-june-paik",
      kind: "parallel",
      note: "Both Korean artists made their names in West Germany's new-music scene around 1960.",
      cross: false
    },
    {
      from: "rel-lotus-sutra",
      to: "art-seokguram",
      note: "Bulguksa's twin pagodas stage the Lotus Sutra scene of two Buddhas seated together.",
      cross: false
    },
    {
      from: "rel-lotus-sutra",
      to: "art-borobudur",
      kind: "parallel",
      note: "Borobudur's reliefs follow Mahayana scriptures, chiefly the Gaṇḍavyūha, from the same broad literature.",
      cross: false
    },
    {
      from: "art-book-of-kells",
      to: "lit-joyce",
      note: "Joyce kept a facsimile and parodied its Tunc page in Finnegans Wake.",
      cross: true
    },
    {
      from: "art-mesopotamia-ziggurat",
      to: "myth-enuma-elish",
      note: "The poem ends with the gods building Babylon and its great temple tower for Marduk.",
      cross: false
    },
    {
      from: "art-kandinsky",
      to: "mus-schoenberg",
      note: "Kandinsky wrote to Schoenberg in 1911 after hearing his music, and the two compared their breaks with tradition.",
      cross: false
    },
    {
      from: "mus-ziryab",
      to: "lit-ibn-hazm",
      note: "Ibn Ḥazm describes the refined court culture of Córdoba that Ziryab had helped to form.",
      cross: false
    },
    {
      from: "mus-punk-postpunk",
      to: "sf-gibson",
      note: "Gibson has often described punk as part of the background to Neuromancer.",
      cross: false
    },
    {
      from: "mus-punk-postpunk",
      to: "com-love-rockets",
      note: "The Hernandez brothers set their stories in the Southern California punk scene.",
      cross: false
    },
    {
      from: "mus-punk-postpunk",
      to: "rom-fisher",
      note: "Fisher treats post-punk, Joy Division above all, as a lost popular modernism.",
      cross: false
    },
    {
      from: "mus-wagner",
      to: "thd-appia",
      note: "Appia developed his stage lighting and space from the problem of staging Wagner.",
      cross: false
    },
    {
      from: "mus-stravinsky",
      to: "thd-nijinsky",
      note: "Stravinsky's score was written for Nijinsky's Rite of Spring choreography in 1913.",
      cross: false
    },
    {
      from: "mus-debussy",
      to: "thd-nijinsky",
      note: "Nijinsky's Afternoon of a Faun was danced to Debussy's prelude.",
      cross: false
    },
    {
      from: "mus-tchaikovsky-nationalists",
      to: "thd-swan-lake",
      note: "Tchaikovsky wrote the score.",
      cross: false
    },
    {
      from: "mus-aretha-franklin",
      to: "afr-gilroy",
      note: "Gilroy treats Black Atlantic music as a form of thought about freedom and modernity.",
      cross: false
    },
    {
      from: "mus-bob-dylan",
      to: "com-watchmen",
      kind: "borrowing",
      note: "Moore builds chapter titles and scenes from Dylan's lyrics.",
      cross: false
    },
    {
      from: "mus-john-coltrane",
      to: "afr-gilroy",
      note: "Gilroy's argument uses jazz improvisation to describe a culture made across the Atlantic.",
      cross: false
    },
    {
      from: "mus-king-tubby",
      to: "afr-gilroy",
      note: "Jamaican sound-system music is among Gilroy's examples of culture that crosses the Atlantic.",
      cross: false
    },
    {
      from: "mus-pythagoras",
      to: "sci-kepler",
      note: "Kepler's Harmony of the World derives planetary motions from musical proportions.",
      cross: true
    },
    {
      from: "mus-zarlino-temperament",
      to: "sci-galileo",
      note: "Galileo's father Vincenzo tested Zarlino's theory with strings, an example of experiment close to home.",
      cross: false
    },
    {
      from: "fan-arabian-nights",
      to: "lit-borges",
      note: "Borges wrote essays on the Nights and borrowed their endless, nested storytelling.",
      cross: true
    },
    {
      from: "fan-journey-west",
      to: "com-dragon-ball",
      note: "Toriyama began Dragon Ball as a loose comic version of the novel.",
      cross: true
    },
    {
      from: "myth-irish-welsh",
      to: "fan-cooper-dark-rising",
      note: "Cooper's sequence draws on Arthurian and Welsh legend for its struggle of Light and Dark.",
      cross: true
    },
    {
      from: "lit-milton",
      to: "fan-pullman-his-dark",
      note: "Pullman takes his title and his sympathy for the rebels from Paradise Lost.",
      cross: true
    },
    {
      from: "com-sandman",
      to: "fan-gaiman-american-gods",
      note: "Gaiman's novel continues his interest in gods who live on belief.",
      cross: false
    },
    {
      from: "war-laozi",
      to: "fan-leguin-earthsea",
      note: "Le Guin, who later published her own version of the Daodejing, built Earthsea's magic on balance and restraint.",
      cross: true
    },
    {
      from: "gen-stanton",
      to: "com-wonder-woman",
      note: "Marston knew the suffrage movement well and gave his heroine its imagery of broken chains.",
      cross: false
    },
    {
      from: "com-uncle-scrooge",
      to: "cin-spielberg-lucas",
      note: "Spielberg and Lucas acknowledged Barks; the rolling-boulder scene echoes one of his duck adventures.",
      cross: false
    },
    {
      from: "com-claremont-xmen",
      to: "cin-mcu-franchise",
      note: "Long-running, interlocking comic storylines gave the film series its model.",
      cross: false
    },
    {
      from: "com-maus",
      to: "hist-oral-public",
      kind: "reception",
      note: "Maus became a standard example of oral history told in pictures.",
      cross: false
    },
    {
      from: "com-little-nemo",
      to: "cin-disney-fleischer",
      note: "McCay also pioneered the animated film.",
      cross: false
    },
    {
      from: "com-superman",
      to: "cin-mcu-franchise",
      note: "The costumed superhero he founded became the basis of the largest film series.",
      cross: false
    },
    {
      from: "ani-barefoot-gen",
      to: "com-maus",
      note: "Spiegelman wrote an introduction to the English edition, saying he read it while beginning Maus.",
      cross: false
    },
    {
      from: "marsilius-defensor-pacis",
      to: "theo-wycliffe-hus",
      note: "Papal condemnation of Wycliffe in 1377 accused him of repeating Marsilius's errors.",
      cross: false
    },
    {
      from: "marsilius-defensor-pacis",
      to: "theo-hooker",
      kind: "parallel",
      note: "An English version of 1535 made Marsilius useful to defenders of the royal church.",
      cross: false
    },
    {
      from: "more-utopia",
      to: "rom-morris",
      note: "Morris printed Utopia at his Kelmscott Press and wrote its foreword.",
      cross: true
    },
    {
      from: "kant-perpetual-peace",
      to: "law-rome-statute",
      kind: "parallel",
      note: "A permanent court for wrongs against humanity has often been defended in Kant's cosmopolitan terms.",
      cross: true
    },
    {
      from: "paine-rights-of-man",
      to: "afr-haiti",
      kind: "parallel",
      note: "The Haitian revolution pressed the language of the rights of man further than its European authors had.",
      cross: false
    },
    {
      from: "berlin-two-concepts",
      to: "eth-williams",
      note: "Williams, Berlin's friend and editor, shares his view that real values conflict.",
      cross: false
    },
    {
      from: "pateman-sexual-contract",
      to: "gen-okin",
      note: "Okin likewise shows that contract theories leave the family out of justice.",
      cross: false
    },
    {
      from: "phil-lucretius",
      to: "eth-valla",
      note: "Valla's dialogue gives an Epicurean speaker a serious hearing, drawing on the newly recovered poem.",
      cross: true
    },
    {
      from: "theo-pseudo-dionysius",
      to: "phil-eriugena",
      note: "Eriugena translated Dionysius from Greek and built his system on him.",
      cross: false
    },
    {
      from: "phil-eriugena",
      to: "theo-eckhart",
      kind: "parallel",
      note: "Eckhart shares Eriugena's negative theology, partly through the common source in Dionysius.",
      cross: false
    },
    {
      from: "phil-merleau-ponty",
      to: "cs-brooks-subsumption",
      kind: "parallel",
      note: "Embodied robotics and phenomenology both put bodily skill before inner representation; Brooks said he was not inspired by Continental philosophy.",
      cross: false
    },
    {
      from: "econ-methodenstreit",
      to: "rel-weber",
      note: "Weber's method grew out of the quarrel between theory and history in German economics.",
      cross: false
    },
    {
      from: "war-gita",
      to: "gandhi-hind-swaraj",
      note: "Gandhi read the Gītā as a lesson in selfless, non-violent action.",
      cross: true
    },
    {
      from: "war-stoic-soldiers",
      to: "psy-ellis-beck",
      note: "Ellis and Beck both named Stoic writers as forerunners of cognitive therapy.",
      cross: true
    },
    {
      from: "war-stoic-soldiers",
      to: "eth-lipsius",
      note: "Lipsius revives Stoic constancy for a Europe torn by civil war.",
      cross: true
    },
    {
      from: "war-schelling",
      to: "waltz-theory-international",
      note: "Both explain the relative stability of nuclear deterrence.",
      cross: false
    },
    {
      from: "theo-gregory-pastoral",
      to: "edu-alcuin-carolingian",
      note: "Alcuin recommended the Pastoral Rule to bishops of his circle.",
      cross: false
    },
    {
      from: "acc-schumpeter",
      to: "econ-mazzucato",
      note: "Mazzucato builds on Schumpeter's innovation economics and argues that the state is often the risk taker.",
      cross: false
    },
    {
      from: "acc-mumford",
      to: "eco-bookchin",
      note: "Bookchin's early writing on cities and technology draws on Mumford.",
      cross: false
    },
    {
      from: "psy-hartley",
      to: "lit-wordsworth-coleridge",
      note: "Wordsworth's preface uses the association of ideas, and Coleridge named his son after Hartley.",
      cross: false
    },
    {
      from: "psy-broca-wernicke",
      to: "ling-fodor-pinker-modularity",
      note: "Selective loss of speech after local brain damage is key evidence for a separate language faculty.",
      cross: true
    },
    {
      from: "psy-ebbinghaus",
      to: "edu-khan-moocs",
      kind: "inheritance",
      note: "Spaced review in learning software goes back to Ebbinghaus's forgetting curve.",
      cross: true
    },
    {
      from: "lit-beckett",
      to: "thd-lehmann",
      note: "Lehmann counts Beckett among those who loosened theatre from dramatic action.",
      cross: false
    },
    {
      from: "anti-maistre",
      to: "schmitt-political",
      note: "Schmitt's Political Theology praises Maistre as a thinker of decision and sovereignty.",
      cross: true
    },
    {
      from: "anti-arendt",
      to: "agamben-homo-sacer",
      note: "Agamben continues Arendt's analysis of the camp and of the person stripped of rights.",
      cross: false
    },
    {
      from: "myth-shahnameh",
      to: "world-suhrawardi",
      note: "Suhrawardi retells episodes of the Shahnameh as mystical allegories.",
      cross: false
    },
    {
      from: "myth-cybele-isis-mithras",
      to: "soc-frazer",
      note: "Frazer makes Attis and Isis central examples of dying and reviving gods.",
      cross: true
    },
    {
      from: "chem-libby",
      to: "hist-adna-digital",
      note: "Radiocarbon dates give ancient DNA studies their timeline.",
      cross: false
    },
    {
      from: "chem-patterson",
      to: "eco-oreskes",
      kind: "parallel",
      note: "Patterson's fight with the lead industry resembles the campaigns Oreskes and Conway document.",
      cross: false
    },
    {
      from: "ph-fracastoro",
      to: "bio-koch",
      kind: "parallel",
      note: "Fracastoro's seeds of contagion look like germs in hindsight, but Koch's proof rested on the microscope and culture.",
      cross: true
    },
    {
      from: "ph-surgeon-general",
      to: "eco-oreskes",
      note: "Oreskes and Conway begin their history of manufactured doubt with the tobacco industry's response.",
      cross: false
    },
    {
      from: "logic-port-royal",
      to: "ling-chomsky-aspects-ug",
      note: "Chomsky's Cartesian Linguistics claims the Port-Royal authors as forerunners.",
      cross: true
    },
    {
      from: "logic-girard",
      to: "cs-rust-memory",
      note: "Rust's ownership rules descend from linear types, which grew out of Girard's logic.",
      cross: false
    },
    {
      from: "media-noelle-neumann",
      to: "rhet-sunstein-echo",
      kind: "parallel",
      note: "Both study how the apparent opinion of others silences or hardens views.",
      cross: false
    },
    {
      from: "media-virilio",
      to: "acc-noys",
      kind: "parallel",
      note: "Noys names Virilio's writing on speed among the background to accelerationism.",
      cross: false
    },
    {
      from: "rel-shantideva",
      to: "eth-shantideva",
      kind: "same-work",
      note: "The same work, read here as scripture and there as ethics.",
      cross: false
    },
    {
      from: "rel-nag-hammadi",
      to: "occ-western-esotericism",
      note: "The new texts changed the study of Gnosticism on which historians of esotericism draw.",
      cross: false
    },
    {
      from: "jeong-yak-yong-mongmin",
      to: "eng-hwaseong",
      kind: "parallel",
      note: "The same scholar designed cranes for the fortress and wrote on honest local government.",
      cross: false
    },
    {
      from: "sf-octavia-butler",
      to: "afr-hartman",
      kind: "parallel",
      note: "Kindred and Hartman both ask how the present can meet the lives of the enslaved.",
      cross: false
    },
    {
      from: "rom-huysmans",
      to: "hw-wilde-dorian-gray",
      note: "The 'yellow book' that corrupts Dorian is modelled mainly on Against Nature.",
      cross: false
    },
    {
      from: "rom-hamsun",
      to: "lit-kafka",
      note: "Kafka read Hamsun, whose starving narrator anticipates his isolated figures.",
      cross: false
    },
    {
      from: "cin-sembene-rocha",
      to: "lat-schwarz",
      kind: "parallel",
      note: "Schwarz, like Rocha, asks what form suits a peripheral society.",
      cross: false
    },
    {
      from: "gd-modern-sports",
      to: "ani-slam-dunk",
      kind: "borrowing",
      note: "The manga turned basketball into a mass sport among Japanese schoolchildren.",
      cross: true
    },
    {
      from: "phys-bede",
      to: "hist-bede-reckoning",
      kind: "same-work",
      note: "The same work, treated there as astronomy and here as chronology.",
      cross: false
    },
    {
      from: "hist-norinaga-kokugaku",
      to: "world-maruyama",
      note: "Maruyama traces modern political thought in Japan through Sorai to Norinaga.",
      cross: true
    },
    {
      from: "cs-risc",
      to: "eng-iphone",
      note: "The iPhone's ARM processor belongs to the reduced-instruction family.",
      cross: false
    },
    {
      from: "ling-bhartrhari-sphota",
      to: "lit-anandavardhana",
      note: "Ānandavardhana builds his theory of poetic suggestion on the grammarians' sphoṭa.",
      cross: false
    },
    {
      from: "lit-anandavardhana",
      to: "thd-abhinavagupta",
      note: "Abhinavagupta wrote the great commentary on the Dhvanyāloka.",
      cross: false
    },
    {
      from: "ling-isidore-etymologiae",
      to: "geo-mappa-mundi",
      note: "The big wall maps draw much of their text and geography from Isidore.",
      cross: false
    },
    {
      from: "ling-champollion-decipherment",
      to: "afr-diop",
      note: "Diop's case for an African Egypt depends on reading its language, which decipherment made possible.",
      cross: true
    },
    {
      from: "ling-jakobson-functions",
      to: "soc-levi-strauss",
      kind: "parallel",
      note: "Jakobson's structural linguistics, which Lévi-Strauss met in New York, gave him his method.",
      cross: false
    },
    {
      from: "ling-derrida-grammatology",
      to: "gen-butler",
      note: "Butler's idea of citation and repetition draws on Derrida.",
      cross: false
    },
    {
      from: "bio-al-jahiz",
      to: "eco-ikhwan",
      kind: "parallel",
      note: "The Brethren's fable belongs to the Arabic animal literature that al-Jāḥiẓ had enriched.",
      cross: false
    },
    {
      from: "bio-cajal",
      to: "cs-mcculloch-pitts",
      note: "The model of separate, connected units presupposes Cajal's neuron doctrine.",
      cross: false
    },
    {
      from: "rhet-second-sophistic",
      to: "thd-lucian-dance",
      note: "Lucian was himself a product of this culture of display oratory.",
      cross: false
    },
    {
      from: "rhet-douglass-abolition",
      to: "gen-davis",
      note: "Davis recalls Douglass's support for women's suffrage and its later strain.",
      cross: true
    },
    {
      from: "rhet-chancery-pizan",
      to: "gen-pizan",
      kind: "same-work",
      note: "The same author continues the City of Ladies with practical advice on conduct and speech.",
      cross: false
    },
    {
      from: "eth-ibn-hazm",
      to: "lit-ibn-hazm",
      kind: "parallel",
      note: "The same author on character and on love.",
      cross: false
    },
    {
      from: "eth-hemachandra",
      to: "gandhi-hind-swaraj",
      kind: "parallel",
      note: "Gandhi's idea of non-violence owed much to the Jains of Gujarat, whose teaching Hemachandra had systematised.",
      cross: true
    },
    {
      from: "eth-abelard",
      to: "theo-abelard",
      kind: "parallel",
      note: "The same author's theology and ethics.",
      cross: false
    },
    {
      from: "eth-salt",
      to: "gandhi-hind-swaraj",
      note: "Salt's plea for vegetarianism made Gandhi a vegetarian by choice, as he tells in his autobiography.",
      cross: false
    },
    {
      from: "eth-schweitzer",
      to: "bio-carson",
      note: "Carson dedicated Silent Spring to Schweitzer.",
      cross: false
    },
    {
      from: "eth-beecher",
      to: "ph-beecher",
      kind: "same-work",
      note: "The same article, read as research ethics and as public health.",
      cross: false
    },
    {
      from: "afr-woodson",
      to: "edu-hooks-transgress",
      kind: "parallel",
      note: "Both ask what schooling does to Black students taught to look at themselves from outside.",
      cross: false
    },
    {
      from: "thd-behn",
      to: "gen-woolf",
      note: "Woolf had urged women to lay flowers on Behn's tomb for earning them the right to speak their minds.",
      cross: true
    },
    {
      from: "thd-beaumarchais",
      to: "mus-mozart",
      note: "Mozart and Da Ponte turned the play into an opera two years after its premiere.",
      cross: false
    },
    {
      from: "thd-strindberg",
      to: "cin-bergman",
      note: "Bergman staged Strindberg all his life and drew his chamber films from him.",
      cross: false
    },
    {
      from: "thd-pansori",
      to: "cin-im-kwon-taek",
      note: "Seopyeonje follows a family of pansori singers.",
      cross: true
    },
    {
      from: "thd-ngugi",
      to: "afr-ngugi",
      note: "Work on the play at Kamiriithu convinced Ngũgĩ to write in Gikuyu, the choice this book defends.",
      cross: false
    },
    {
      from: "lit-mishima",
      to: "thd-butoh",
      note: "Hijikata took the title Forbidden Colours from Mishima's novel.",
      cross: false
    },
    {
      from: "thd-beckett",
      to: "lit-beckett",
      kind: "same-work",
      note: "The same author's stage and prose works.",
      cross: false
    },
    {
      from: "bib-genesis",
      to: "sv-joseph",
      kind: "same-work",
      note: "The story of Joseph closes the book of Genesis.",
      cross: false
    },
    {
      from: "eco-walden",
      to: "sv-nearing",
      kind: "parallel",
      note: "The Nearings, like Thoreau, wrote a guide to living deliberately on little.",
      cross: false
    },
    {
      from: "eco-walden",
      to: "sv-krakauer",
      note: "McCandless read Thoreau closely, and Krakauer uses Walden to frame his search.",
      cross: true
    },
    {
      from: "hobbes-leviathan",
      to: "sv-lucifer",
      kind: "parallel",
      note: "The comet returns a modern country to something like Hobbes’s state of nature.",
      cross: true
    },
    {
      from: "bio-darwin-wallace",
      to: "sv-kropotkin",
      note: "Accepts natural selection but argues that cooperation is as important as competition.",
      cross: false
    },
    {
      from: "econ-malthus",
      to: "sv-kropotkin",
      note: "Denies that scarcity must set members of a species against each other.",
      cross: true
    },
    {
      from: "eco-limits",
      to: "sv-hopkins",
      note: "Takes a finite supply of oil as the reason for towns to plan for using less.",
      cross: false
    },
    {
      from: "psy-frankl",
      to: "sv-gonzales",
      kind: "parallel",
      note: "Shares Frankl’s point that a purpose helps people endure what they cannot change.",
      cross: false
    },
    {
      from: "sv-stewart",
      to: "hw-matheson-legend",
      kind: "parallel",
      note: "Matheson too leaves a man in an emptied California, but gives the world to its new inhabitants.",
      cross: false
    },
    {
      from: "sv-frank",
      to: "sf-miller-leibowitz",
      kind: "parallel",
      note: "Published in the same year: one novel follows a town for a year after the war, the other follows a monastery for centuries.",
      cross: false
    },
    {
      from: "sv-defoe",
      to: "gd-minecraft",
      kind: "parallel",
      note: "Crusoe’s cycle of gathering, making and building a shelter, as a game.",
      cross: true
    },
    {
      from: "sv-tappan",
      to: "lib-seasteading",
      kind: "parallel",
      note: "Both look for safety in leaving, one for the country town and the other for the sea.",
      cross: false
    },
    {
      from: "sv-kahn",
      to: "war-schelling",
      kind: "parallel",
      note: "Both worked on nuclear strategy around RAND; Schelling looked at bargaining before war, Kahn at what follows it.",
      cross: false
    },
    {
      from: "sf-octavia-butler",
      to: "sv-parable",
      note: "The same author moves from time travel and aliens to a collapse close to home.",
      cross: false
    },
    {
      from: "bib-septuagint",
      to: "theo-justin",
      note: "Argues from the Greek text of Isaiah that a virgin would bear a child, and accuses his Jewish partner's teachers of changing it.",
      cross: false
    },
    {
      from: "bib-septuagint",
      to: "theo-clement-origen",
      note: "Origen set the Greek versions beside the Hebrew in six columns, the Hexapla, to compare them.",
      cross: false
    },
    {
      from: "occ-timaeus",
      to: "theo-justin",
      kind: "reception",
      note: "Justin reads the cross into Plato's account of the world soul, and says Plato borrowed it from Moses.",
      cross: false
    },
    {
      from: "occ-gnostics",
      to: "theo-clement-origen",
      note: "Clement claims the name 'gnostic' for the mature Christian; Origen's commentary on John answers the Valentinian Heracleon.",
      cross: false
    },
    {
      from: "anti-john-letters",
      to: "theo-ignatius",
      kind: "parallel",
      note: "Both oppose people who deny that Christ came in the flesh.",
      cross: false
    },
    {
      from: "theo-tertullian",
      to: "thd-tertullian",
      kind: "parallel",
      note: "The same writer who parts Athens from Jerusalem tells Christians to stay away from the theatre.",
      cross: false
    },
    {
      from: "theo-marcion",
      to: "rel-christian-canon",
      note: "Marcion's short list of scriptures pushed other churches to say which books they accepted.",
      cross: false
    },
    {
      from: "theo-nicaea",
      to: "rel-christian-canon",
      kind: "development",
      note: "Athanasius, defender of Nicaea, later listed the 27 books of the New Testament.",
      cross: false
    },
    {
      from: "phil-plotinus",
      to: "theo-cappadocians",
      kind: "borrowing",
      note: "Basil and Gregory of Nyssa adapt Plotinus on the One and the soul's ascent, while rejecting ranks within God.",
      cross: false
    },
    {
      from: "eth-ambrose",
      to: "theo-augustine-pelagius",
      note: "Ambrose baptized Augustine, who quotes him as an authority on sin and grace against the Pelagians.",
      cross: false
    },
    {
      from: "rel-mani",
      to: "theo-augustine-pelagius",
      note: "Augustine had followed the Manichees for years; Julian of Eclanum said his doctrine of inherited sin was still theirs.",
      cross: false
    },
    {
      from: "theo-augustine-donatists",
      to: "war-augustine",
      kind: "development",
      note: "The Donatist conflict led Augustine to defend the use of force by rulers in a good cause.",
      cross: false
    },
    {
      from: "theo-nestorius",
      to: "rel-xian-stele",
      kind: "reception",
      note: "The Church of the East, which honours Nestorius and rejected his condemnation, carried Christianity to China.",
      cross: false
    },
    {
      from: "theo-benedict-rule",
      to: "edu-cassiodorus",
      kind: "parallel",
      note: "Two Italian monastic projects of the same decades: one a rule of prayer and work, the other a library and a plan of study.",
      cross: false
    },
    {
      from: "theo-benedict-rule",
      to: "mus-gregorian-chant",
      note: "The Rule orders the psalms for every hour of the day, the setting in which chant grew.",
      cross: false
    },
    {
      from: "theo-benedict-rule",
      to: "edu-alcuin-carolingian",
      kind: "reception",
      note: "The Carolingian reforms spread the Rule and expected monasteries to keep schools.",
      cross: false
    },
    {
      from: "theo-gregory-pastoral",
      to: "mus-gregorian-chant",
      kind: "reception",
      note: "The chant bears Gregory's name through a later legend that he composed it.",
      cross: false
    },
    {
      from: "theo-maximus",
      to: "phil-eriugena",
      kind: "borrowing",
      note: "Eriugena translated Maximus into Latin and took from him the return of all things to God.",
      cross: false
    },
    {
      from: "phil-maimonides",
      to: "theo-aquinas",
      note: "Aquinas answers Maimonides on whether we can say anything positive about God.",
      cross: false
    },
    {
      from: "phil-farabi-avicenna",
      to: "theo-aquinas",
      kind: "borrowing",
      note: "Aquinas takes over Avicenna's distinction between what a thing is and that it is.",
      cross: false
    },
    {
      from: "phil-averroes",
      to: "theo-bonaventure",
      note: "In his last years Bonaventure attacked Paris teachers who followed Averroes on a single intellect and an eternal world.",
      cross: false
    },
    {
      from: "phil-maimonides",
      to: "theo-eckhart",
      kind: "borrowing",
      note: "Eckhart quotes Maimonides often, above all on why names do not fit God.",
      cross: false
    },
    {
      from: "law-gratian",
      to: "theo-lombard",
      kind: "borrowing",
      note: "Both set conflicting authorities side by side and resolve them; Lombard also takes texts from Gratian.",
      cross: false
    },
    {
      from: "theo-lombard",
      to: "phil-scotus",
      note: "Scotus's Ordinatio is a commentary on Lombard's Sentences.",
      cross: false
    },
    {
      from: "theo-lombard",
      to: "phil-ockham",
      note: "Ockham too first set out his theology in lectures on the Sentences.",
      cross: false
    },
    {
      from: "anti-joachim",
      to: "theo-bonaventure",
      note: "As head of the Franciscans Bonaventure had to deal with friars who saw their order as the start of Joachim's age of the Spirit.",
      cross: false
    },
    {
      from: "theo-aquinas",
      to: "lit-dante",
      kind: "reception",
      note: "Dante puts Aquinas among the wise in the heaven of the Sun and lets him speak for the scholars.",
      cross: false
    },
    {
      from: "theo-bonaventure",
      to: "lit-dante",
      kind: "reception",
      note: "In the same heaven Bonaventure, a Franciscan, tells the life of Dominic, as Aquinas tells that of Francis.",
      cross: false
    },
    {
      from: "theo-eckhart",
      to: "rel-cusa",
      kind: "reception",
      note: "Cusa owned Eckhart's Latin works, wrote notes in them and defended him.",
      cross: false
    },
    {
      from: "theo-great-schism",
      to: "rel-cusa",
      note: "Cusa had sailed to Constantinople in 1437 to bring the Greeks to a council of reunion; the hope of one faith in many rites grew there.",
      cross: false
    },
    {
      from: "theo-eckhart",
      to: "phil-heidegger",
      kind: "borrowing",
      note: "Heidegger read Eckhart from his student days and later took over his word for letting be, Gelassenheit.",
      cross: true
    },
    {
      from: "theo-pseudo-dionysius",
      to: "phil-ficino-pico",
      kind: "reception",
      note: "Ficino translated Dionysius and saw in him the summit of Platonic theology.",
      cross: true
    },
    {
      from: "theo-erasmus",
      to: "more-utopia",
      note: "The Praise of Folly was written in More's house, and its Latin title plays on his name; Erasmus saw Utopia into print.",
      cross: false
    },
    {
      from: "theo-luther",
      to: "mus-bach",
      kind: "reception",
      note: "Bach set Luther's hymns throughout his life, and owned his collected works.",
      cross: false
    },
    {
      from: "theo-catholic-renewal",
      to: "rel-ricci",
      kind: "development",
      note: "Ricci belonged to the order Ignatius founded and used its habit of adapting to people and place.",
      cross: false
    },
    {
      from: "theo-catholic-renewal",
      to: "edu-ratio-studiorum",
      kind: "development",
      note: "The Jesuits turned Ignatius's ideal of ordered training into a plan for their schools.",
      cross: false
    },
    {
      from: "theo-catholic-renewal",
      to: "art-bernini",
      kind: "reception",
      note: "Bernini's sculpture shows the vision Teresa describes in her Life.",
      cross: false
    },
    {
      from: "theo-trent",
      to: "mus-palestrina",
      note: "The council asked that the words of the Mass be clear; a later legend says this Mass saved church polyphony.",
      cross: false
    },
    {
      from: "theo-arminius",
      to: "lit-milton",
      kind: "parallel",
      note: "Milton's God insists that people are free to stand or fall, close to Arminius and against strict predestination.",
      cross: false
    },
    {
      from: "theo-arminius",
      to: "law-grotius",
      note: "Grotius took the Arminian side, was jailed for it in 1619 and escaped in a book chest.",
      cross: false
    },
    {
      from: "theo-hooker",
      to: "locke-two-treatises",
      kind: "borrowing",
      note: "Locke quotes 'the judicious Hooker' on natural equality and government by consent.",
      cross: false
    },
    {
      from: "theo-calvin",
      to: "soc-weber",
      note: "Weber argues that anxiety over Calvin's predestination led believers to look for signs of grace in disciplined work.",
      cross: true
    },
    {
      from: "theo-pietism-wesley",
      to: "soc-weber",
      note: "Weber treats Pietism and Methodism beside Calvinism, and quotes Wesley's worry that piety makes people rich.",
      cross: true
    },
    {
      from: "occ-bohme",
      to: "theo-pietism-wesley",
      kind: "reception",
      note: "Many Pietists read Böhme for a religion of inner rebirth.",
      cross: false
    },
    {
      from: "theo-pietism-wesley",
      to: "phil-kant",
      note: "Kant went to a Pietist school and disliked its forced devotions.",
      cross: false
    },
    {
      from: "phil-locke",
      to: "theo-edwards",
      kind: "borrowing",
      note: "Edwards read Locke young, and describes grace as a new 'sense' of the heart.",
      cross: false
    },
    {
      from: "bib-spinoza",
      to: "theo-enlightenment",
      note: "Spinoza's denial of miracles and his plain historical reading of scripture prepared the deists' attack.",
      cross: false
    },
    {
      from: "rel-hume",
      to: "theo-enlightenment",
      note: "Hume adds a natural history of belief, born of fear and hope, to his case against miracles.",
      cross: false
    },
    {
      from: "phil-spinoza",
      to: "theo-schleiermacher",
      kind: "reception",
      note: "The Speeches praise 'the holy, rejected Spinoza' for his sense of the infinite.",
      cross: false
    },
    {
      from: "theo-edwards",
      to: "rel-james",
      kind: "reception",
      note: "James quotes Edwards on conversion and shares his test: look at the fruits.",
      cross: true
    },
    {
      from: "theo-schleiermacher",
      to: "phil-feuerbach",
      note: "If religion is feeling, says Feuerbach, then what it reveals is human feeling itself.",
      cross: false
    },
    {
      from: "theo-schleiermacher",
      to: "phil-gadamer",
      note: "Gadamer argues with Schleiermacher's idea that to understand a text is to recover its author's mind.",
      cross: true
    },
    {
      from: "theo-david-strauss",
      to: "phil-feuerbach",
      note: "Strauss's Life of Jesus split the Hegelians and opened the way for Feuerbach's more radical criticism.",
      cross: false
    },
    {
      from: "bib-luke-acts",
      to: "theo-pentecostalism",
      note: "The movement takes its name and its hope from the day of Pentecost in Acts 2.",
      cross: true
    },
    {
      from: "theo-pius-x",
      to: "acc-teilhard",
      note: "The climate that followed Pascendi explains why Teilhard's superiors kept his religious works from print.",
      cross: false
    },
    {
      from: "phil-kierkegaard",
      to: "theo-barth",
      kind: "inheritance",
      note: "Barth said that if he had a system, it was Kierkegaard's 'infinite qualitative distinction' between time and eternity.",
      cross: false
    },
    {
      from: "phil-feuerbach",
      to: "theo-barth",
      note: "Barth takes Feuerbach as the proof of where liberal theology leads: talk of God that is really talk of ourselves.",
      cross: false
    },
    {
      from: "rom-karamazov-active-love",
      to: "theo-barth",
      kind: "reception",
      note: "Barth and his friend Thurneysen read Dostoevsky as a witness to grace in the ruins of human goodness.",
      cross: false
    },
    {
      from: "schmitt-political",
      to: "theo-barmen",
      kind: "parallel",
      note: "Schmitt gave his learning to the Nazi state; Barmen denies that any state may become the total order of human life.",
      cross: false
    },
    {
      from: "phil-heidegger",
      to: "theo-tillich",
      kind: "borrowing",
      note: "Tillich taught beside Heidegger at Marburg and turned the question of being into a way of speaking of God.",
      cross: false
    },
    {
      from: "phil-heidegger",
      to: "theo-rahner-delubac",
      kind: "borrowing",
      note: "Rahner attended Heidegger's seminars and begins theology from the human being who asks about being.",
      cross: false
    },
    {
      from: "theo-rahner-delubac",
      to: "rel-nostra-aetate",
      kind: "development",
      note: "The council's openness to the modern world produced its declaration on other religions.",
      cross: false
    },
    {
      from: "edu-freire-oppressed",
      to: "theo-gutierrez",
      kind: "borrowing",
      note: "Gutiérrez takes Freire's idea of conscientization: the poor come to read, and change, their own situation.",
      cross: false
    },
    {
      from: "theo-gutierrez",
      to: "world-dussel",
      kind: "parallel",
      note: "Dussel's philosophy grew up in the same Latin American movement and starts, as it does, from the excluded.",
      cross: false
    },
    {
      from: "soc-dubois",
      to: "theo-cone",
      kind: "inheritance",
      note: "Du Bois's pages on the Black church and the spirituals stand behind Cone's claim that Black religion is a theology.",
      cross: false
    },
    {
      from: "thd-talchum",
      to: "theo-minjung",
      kind: "reception",
      note: "Minjung theologians saw in the mask dance the people's own way of laughing at power and working through han.",
      cross: true
    },
    {
      from: "anti-joachim",
      to: "theo-moltmann",
      kind: "reception",
      note: "Moltmann returns to Joachim's history in three ages, as a history of growing freedom, in his later work on the Trinity.",
      cross: true
    },
    {
      from: "rel-nag-hammadi",
      to: "theo-new-perspective",
      note: "Sanders used the Dead Sea Scrolls as evidence that Jews of the time trusted in grace.",
      cross: false
    },
    {
      from: "ling-wittgenstein-investigations",
      to: "theo-lindbeck",
      kind: "borrowing",
      note: "Lindbeck's 'grammar' of faith comes from Wittgenstein: meaning lies in use within a form of life.",
      cross: false
    },
    {
      from: "soc-geertz",
      to: "theo-lindbeck",
      kind: "borrowing",
      note: "Lindbeck borrows Geertz's account of religion as a cultural system.",
      cross: false
    },
    {
      from: "macintyre-after-virtue",
      to: "theo-hauerwas",
      kind: "borrowing",
      note: "Shares MacIntyre's view that virtues need a community with a story, and finds that community in the church.",
      cross: false
    },
    {
      from: "macintyre-after-virtue",
      to: "theo-milbank",
      note: "Milbank agrees with MacIntyre against liberalism, but says only Christian theology, not a general idea of virtue, can answer it.",
      cross: false
    },
    {
      from: "macintyre-after-virtue",
      to: "theo-benedict-option",
      kind: "borrowing",
      note: "The title comes from the book's last line, which waits for 'another, doubtless very different, St Benedict'.",
      cross: false
    },
    {
      from: "augustine-city-of-god",
      to: "theo-milbank",
      kind: "inheritance",
      note: "Milbank reads modern politics through Augustine's contrast of a city of peace and a city of domination.",
      cross: true
    },
    {
      from: "theo-anselm",
      to: "anti-girard",
      note: "Girard rejects readings of the cross as a payment God demands: it exposes human violence instead.",
      cross: true
    },
    {
      from: "theo-paul",
      to: "anti-agamben",
      note: "Agamben's The Time That Remains is a commentary on the opening words of Romans.",
      cross: true
    },
    {
      from: "war-nitobe",
      to: "theo-uchimura",
      kind: "parallel",
      note: "Classmates at Sapporo, both looked for a Christianity rooted in Japanese ethics; Uchimura wrote of Christianity grafted onto bushido.",
      cross: false
    },
    {
      from: "afr-mbiti",
      to: "theo-global-south",
      note: "Mbiti argued that African religion had prepared the way for the gospel, part of the shift Jenkins describes.",
      cross: false
    },
    {
      from: "rel-mani",
      to: "theo-pelagius",
      note: "Pelagius fought the Manichees' view that evil is part of our nature, and his followers said Augustine had kept it.",
      cross: false
    },
    {
      from: "theo-bernard",
      to: "war-bernard",
      kind: "parallel",
      note: "The preacher of love also wrote in praise of the Knights Templar.",
      cross: false
    },
    {
      from: "theo-bernard",
      to: "lit-dante",
      kind: "reception",
      note: "Bernard is Dante's last guide, and prays for him before the final vision of God.",
      cross: false
    },
    {
      from: "theo-julian",
      to: "gen-pizan",
      kind: "parallel",
      note: "Two women writing with authority around 1400, one from visions, the other from history and argument.",
      cross: false
    },
    {
      from: "burke-reflections",
      to: "theo-kuyper",
      kind: "parallel",
      note: "Kuyper's Anti-Revolutionary Party shared Burke's fear of rebuilding society on abstract reason.",
      cross: false
    },
    {
      from: "phil-pragmatism",
      to: "theo-niebuhr",
      note: "Niebuhr opens Moral Man against Dewey's trust that intelligence and education can solve social conflict.",
      cross: false
    },
    {
      from: "augustine-city-of-god",
      to: "theo-niebuhr",
      kind: "inheritance",
      note: "Niebuhr calls Augustine the first great realist in Western history.",
      cross: true
    },
    {
      from: "theo-niebuhr",
      to: "morgenthau-politics-nations",
      kind: "reception",
      note: "Morgenthau learned from Niebuhr to see the struggle for power as rooted in human nature.",
      cross: false
    },
  ];
})();

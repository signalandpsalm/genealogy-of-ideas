(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  // Helper: one reply link.
  function r(id, note) {
    return { id: id, note: note };
  }

  window.GenealogyDisciplines.push({
    id: "antichrist",
    name: "The Antichrist & Totalitarianism",
    shortName: "Antichrist",
    color: "#27272a",
    soft: "#e4e4e7",
    subtitle:
      "From a persecuting king and a false teacher to a counterfeit saviour who rules the whole world — and, after 1917, a way of reading totalitarianism",
    emptyIntro:
      "Two lines start in Scripture: the tyrant (Daniel's blasphemous king, Paul's man of lawlessness held back by 'what restrains', Revelation's beast) and the deceiver (the 'antichrists' of the letters of John). The Fathers fuse them into a single counterfeit Christ; the Middle Ages make the Roman Empire the restrainer and turn the beast into a weapon between pope and emperor; the Reformers name the papacy. Dostoevsky, Solovyov and Benson then imagine an Antichrist who rules by doing good, and the 20th century uses the figure — religiously or in secular terms — to read Nazism and communism, ending in Schmitt's katechon and its contemporary heirs.",
    storageKeys: {
      books: "ptree_custom_books_v1:antichrist",
      progress: "ptree_progress_v1:antichrist",
    },
    traditions: [
      { id: "biblical", label: "Scripture", color: "#b45309", soft: "#fef3c7" },
      { id: "patristic", label: "Church Fathers", color: "#9f1239", soft: "#ffe4e6" },
      { id: "medieval", label: "Medieval", color: "#6b21a8", soft: "#f3e8ff" },
      { id: "reformation", label: "Reformation & Counter-Reformation", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "literary", label: "Literature", color: "#0f766e", soft: "#ccfbf1" },
      { id: "political-theology", label: "Political Theology", color: "#991b1b", soft: "#fee2e2" },
      { id: "analysis", label: "Analysts of Totalitarianism", color: "#4338ca", soft: "#e0e7ff" },
      { id: "contemporary", label: "Contemporary", color: "#c2410c", soft: "#ffedd5" },
      { id: "critique", label: "Critics", color: "#374151", soft: "#e5e7eb" },
    ],
    eras: [
      { id: "scripture", label: "Scripture: The Tyrant and the Deceiver", period: "c. 165 BC – c. 110 AD", universalEra: "classical-late" },
      { id: "fathers", label: "The Church Fathers", period: "c. 180 – c. 420", universalEra: "classical-late" },
      { id: "medieval", label: "Empire, the Three Ages and the Beast", period: "c. 950 – 1239", universalEra: "medieval" },
      { id: "reformation", label: "The Pope as Antichrist", period: "c. 1380 – 1646", universalEra: "renaissance-reformation" },
      { id: "revolution", label: "Revolution and Its Prophets", period: "1797 – 1895", universalEra: "radical-19c" },
      { id: "humanitarian", label: "The Humanitarian Antichrist and the Dystopias", period: "1900 – 1949", universalEra: "twentieth-century" },
      { id: "totalitarian", label: "The Totalitarian Century", period: "1934 – 1957", universalEra: "twentieth-century" },
      { id: "rereadings", label: "Apocalypse Reread", period: "1975 – 2013", universalEra: "later" },
      { id: "contemporary", label: "The Contemporary Link", period: "2023 – 2025", universalEra: "later" },
    ],
    corePath: [
      "anti-daniel",
      "anti-2-thessalonians",
      "anti-revelation-13",
      "anti-irenaeus",
      "anti-augustine",
      "anti-adso",
      "anti-joachim",
      "anti-luther",
      "anti-dostoevsky",
      "anti-solovyov",
      "anti-schmitt",
      "anti-voegelin",
      "anti-thiel",
    ],
    books: [
      // ── Scripture ──
      {
        id: "anti-daniel",
        title: "Daniel 7–12",
        author: "The Book of Daniel",
        year: "c. 165 BC",
        era: "scripture",
        universalEra: "antiquity-roots",
        tradition: "biblical",
        tagline: "A blasphemous king attacks the faithful and sets up the 'abomination that makes desolate'.",
        summary:
          "Written during the persecution of the Jews by the Seleucid king Antiochus IV Epiphanes, who in 167 BC set up a pagan altar in the Jerusalem Temple. Daniel's visions show four beasts rising from the sea, a 'little horn' that speaks arrogantly against the Most High and wars against the saints, and a king who exalts himself above every god. This persecuting tyrant is the template of the Antichrist.",
        repliesToExternal: ["The persecution under Antiochus IV Epiphanes (167–164 BC)"],
        repliesTo: [],
      },
      {
        id: "anti-2-thessalonians",
        title: "2 Thessalonians 2 — the man of lawlessness and the katechon",
        author: "Paul (authorship disputed)",
        year: "c. 50 AD",
        era: "scripture",
        tradition: "biblical",
        tagline: "The man of lawlessness will be revealed once 'what restrains' him is taken away.",
        summary:
          "The letter warns that the day of the Lord will not come before a rebellion and the revelation of the 'man of lawlessness', who sets himself up in God's temple claiming to be God. For now something holds him back: 'what restrains' (to katechon) or 'the one who restrains' (ho katechon), until it is removed. Who or what this restrainer is became one of the great puzzles of political theology, from Augustine to Carl Schmitt.",
        repliesTo: [
          r("anti-daniel", "The man who exalts himself above every god and sits in the temple echoes Daniel's blasphemous king."),
        ],
      },
      {
        id: "anti-john-letters",
        title: "1 & 2 John — 'many antichrists'",
        author: "The Johannine letters",
        year: "c. 90 – 110",
        era: "scripture",
        tradition: "biblical",
        tagline: "The only place the word 'antichrist' appears: a false teaching, not a ruler.",
        summary:
          "Writing to communities split by dissenters who denied that Christ had come in the flesh, the author says: you have heard that antichrist is coming, and now many antichrists have come. The word appears only here (1 John 2 and 4, 2 John 7), and it means a deceiving spirit and its teachers, not a world ruler. From the start there are two lines, the tyrant and the deceiver.",
        repliesToExternal: ["Dissenters who denied that Christ had come in the flesh"],
        repliesTo: [
          r("anti-2-thessalonians", "Knows the expectation that 'antichrist is coming' and turns it into the false teachers already present."),
        ],
      },
      {
        id: "anti-revelation-13",
        title: "Revelation 13 — the beast and its mark",
        author: "John of Patmos",
        year: "c. 95",
        era: "scripture",
        tradition: "biblical",
        tagline: "A beast demands worship, and no one can buy or sell without its mark.",
        summary:
          "A beast rises from the sea with authority over every nation and blasphemes God; a second beast from the land makes the world worship the first, works signs, and forces everyone to take a mark without which no one can buy or sell. Its number is 666, often decoded as Nero Caesar. Written against Roman imperial power and the emperor cult, it is the most totalitarian image in the Bible.",
        repliesToExternal: ["Roman imperial power and the emperor cult"],
        repliesTo: [
          r("anti-daniel", "The beast from the sea combines the four beasts of Daniel 7."),
        ],
      },

      // ── The Church Fathers ──
      {
        id: "anti-irenaeus",
        title: "Against Heresies, Book V",
        author: "Irenaeus of Lyons",
        year: "c. 180",
        era: "fathers",
        tradition: "patristic",
        tagline: "The Antichrist will be one human tyrant who sums up all apostasy in himself.",
        summary:
          "Writing against the Gnostics, Irenaeus fuses Daniel, Paul and Revelation into one figure: a single man, a tyrant, who will recapitulate all the apostasy and wickedness since the beginning, reign for three and a half years and sit in the temple. He tries out names that add up to 666 but warns against certainty. His Antichrist is a coming political ruler, not a heresy.",
        repliesToExternal: ["The Gnostics"],
        repliesTo: [
          {
            id: "anti-john-letters",
            note: "Irenaeus joins John's antichrists to Paul's man of lawlessness in one figure."
          },
          r("anti-revelation-13", "Reads the beast and its number 666 as one future tyrant."),
          r("anti-2-thessalonians", "Identifies the man of lawlessness with the beast of Revelation."),
          r("anti-daniel", "Takes the length of the tyrant's reign from Daniel's 'time, times and half a time'."),
        ],
      },
      {
        id: "anti-hippolytus",
        title: "On Christ and Antichrist",
        author: "Hippolytus of Rome",
        year: "c. 200",
        era: "fathers",
        tradition: "patristic",
        tagline: "The Antichrist imitates Christ point by point: a counterfeit saviour.",
        summary:
          "The first treatise devoted to the Antichrist. Hippolytus argues that the deceiver will copy Christ in everything: Christ is a lion and so is he; Christ is a lamb and he will appear as one; Christ sent apostles and he will send false ones; Christ gathered the scattered and so will he. The idea of the Antichrist as a counterfeit Christ, attractive rather than monstrous, starts here.",
        repliesTo: [
          r("anti-irenaeus", "Builds on Irenaeus, his reputed teacher."),
          r("anti-revelation-13", "Reads the lamb-like second beast as the deceiver who imitates the Lamb."),
        ],
      },
      {
        id: "anti-augustine",
        title: "City of God, Book XX",
        author: "Augustine of Hippo",
        year: "c. 420",
        era: "fathers",
        tradition: "patristic",
        tagline: "The Antichrist belongs to the earthly city; as for 'what restrains', I confess I do not know.",
        summary:
          "Against date-setting and literal expectations of a thousand-year reign, Augustine reads the millennium as the age of the Church, and treats the Antichrist as the climax of the earthly city that runs through all history. On the restrainer of 2 Thessalonians he lists the guesses, including the Roman Empire, and frankly admits he does not know what Paul meant. He closes off easy political identifications for centuries, with limited success.",
        repliesToExternal: ["Date-setting and literal millennialism"],
        repliesTo: [
          r("anti-2-thessalonians", "Admits he does not know what 'restrains' means (XX.19)."),
          r("anti-revelation-13", "Reads Revelation spiritually, as the struggle of the two cities in every age."),
        ],
      },

      // ── Empire, the Three Ages and the Beast ──
      {
        id: "anti-adso",
        title: "Letter on the Origin and Time of the Antichrist",
        author: "Adso of Montier-en-Der",
        year: "c. 950",
        era: "medieval",
        tradition: "medieval",
        tagline: "As long as the Roman Empire lasts, the Antichrist cannot come.",
        summary:
          "Written for Queen Gerberga of West Francia, Adso's short 'life' of the Antichrist became the standard medieval account: born in Babylon of the tribe of Dan, he will rebuild the Temple and rule the world, an inverted life of Christ. He cannot come while the Roman Empire endures, now held by the Frankish kings; the last of them will lay down his crown in Jerusalem. This is the source of the empire-as-katechon idea.",
        repliesToExternal: ["Pseudo-Methodius' legend of the Last Roman Emperor"],
        repliesTo: [
          r("anti-2-thessalonians", "Makes the Roman Empire the power that restrains the man of lawlessness."),
          r("anti-hippolytus", "Writes the Antichrist's life as a point-by-point inversion of Christ's."),
        ],
      },
      {
        id: "anti-joachim",
        title: "The Three Ages (Exposition of the Apocalypse / Book of Figures)",
        author: "Joachim of Fiore",
        year: "c. 1190s",
        era: "medieval",
        tradition: "medieval",
        tagline: "History moves through three ages, of the Father, the Son and the Spirit, with a final Antichrist before the last.",
        summary:
          "A Calabrian abbot read Scripture as a key to history: an age of the Father (law), an age of the Son (grace) and a coming age of the Spirit (freedom), each with its own pattern of seven. His Book of Figures draws the seven-headed dragon of Revelation as the persecutors of history. Meeting Richard the Lionheart at Messina in 1190–91, he reportedly said the Antichrist was already born. Later radical and revolutionary movements inherited his timetable.",
        repliesTo: [
          r("anti-augustine", "Breaks Augustine's unchanging age of the Church into a progressive history with a third age to come."),
          r("anti-revelation-13", "Reads the dragon and beasts of Revelation as a map of the persecutions of history."),
        ],
      },
      {
        id: "anti-gregory-frederick",
        title: "Ascendit de mari bestia (Gregory IX against Frederick II)",
        author: "Pope Gregory IX & Emperor Frederick II",
        year: "1239",
        era: "medieval",
        tradition: "medieval",
        tagline: "The beast of Revelation becomes a weapon in the struggle between pope and emperor.",
        summary:
          "After excommunicating Frederick II again, Gregory IX issued an encyclical opening 'a beast has risen from the sea', casting the emperor as the beast of Revelation 13, full of blasphemy. Frederick's chancery answered by calling the pope the great dragon and the Antichrist. Frederick's admirers meanwhile hailed him as the Last Emperor of prophecy. From now on the Antichrist is a label rulers hurl at each other.",
        repliesTo: [
          r("anti-revelation-13", "Opens with Revelation 13:1 and applies the beast to a living emperor."),
          r("anti-adso", "Frederick's supporters cast him as the Last Emperor of the legend; the pope cast him as the beast."),
        ],
      },

      // ── The Pope as Antichrist ──
      {
        id: "anti-wycliffe-hus",
        title: "On Christ and His Adversary Antichrist / De Ecclesia",
        author: "John Wycliffe & Jan Hus",
        year: "c. 1380 – 1415",
        era: "reformation",
        universalEra: "medieval",
        tradition: "reformation",
        tagline: "A wealthy, power-seeking papacy is the Antichrist.",
        summary:
          "The Oxford theologian Wycliffe, attacking clerical wealth and papal power during the Great Schism, came to call the papacy the Antichrist and the true Church the community of the predestined. The Prague preacher Hus took up his ideas in De Ecclesia (1413) and was burned at the Council of Constance in 1415. The identification of the pope as Antichrist spread from them to the Reformation.",
        repliesTo: [
          r("anti-joachim", "Inherit the Spiritual Franciscans' Joachimite habit of finding the Antichrist inside a corrupt Church."),
          r("anti-gregory-frederick", "Turn the papacy's own weapon against the papacy."),
        ],
      },
      {
        id: "anti-luther",
        title: "Against the Execrable Bull of the Antichrist / Smalcald Articles (and the Westminster Confession)",
        author: "Martin Luther (and later Reformed confessions)",
        year: "1520 / 1537 / 1646",
        era: "reformation",
        tradition: "reformation",
        tagline: "The papacy itself is the Antichrist, sitting in the temple of God.",
        summary:
          "In 1520 Luther answered the bull threatening him with excommunication in a tract titled Against the Execrable Bull of the Antichrist, and burned the bull. The Smalcald Articles (1537) call the pope 'the very Antichrist' who sets himself above Christ, and the Westminster Confession (1646) calls him 'that Antichrist, that man of sin'. It became standard Protestant doctrine for three centuries.",
        repliesTo: [
          r("anti-wycliffe-hus", "Wrote in 1520 that 'we are all Hussites without knowing it'."),
          r("anti-2-thessalonians", "Reads the man of lawlessness sitting in God's temple as the pope ruling the Church."),
        ],
      },
      {
        id: "anti-ribera-bellarmine",
        title: "Commentary on the Apocalypse / Controversies (On the Roman Pontiff)",
        author: "Francisco Ribera & Robert Bellarmine",
        year: "1586 – 1593",
        era: "reformation",
        tradition: "reformation",
        tagline: "The Antichrist is a single individual still to come, so he cannot be the pope.",
        summary:
          "Two Jesuits answered the Protestants. Ribera's commentary on Revelation (1590) placed most of its prophecies in a short period just before the end, and Bellarmine's Controversies argued at length that the Antichrist will be one man, a Jew who reigns three and a half years, not an institution, and therefore not the papacy. This 'futurism' lives on, through later evangelical prophecy writers, in today's end-times fiction.",
        repliesTo: [
          r("anti-luther", "Answer the Protestant identification of the papacy with the Antichrist."),
          r("anti-irenaeus", "Return to the Fathers' single, future, individual Antichrist."),
        ],
      },

      // ── Revolution and Its Prophets ──
      {
        id: "anti-maistre",
        title: "Considerations on France",
        author: "Joseph de Maistre",
        year: "1797",
        era: "revolution",
        universalEra: "revolution-idealism",
        tradition: "political-theology",
        tagline: "There is something satanic about the French Revolution.",
        summary:
          "Written in exile in 1796 and published the next year, the book reads the Revolution as a providential punishment and declares that it has a 'satanic character' unlike anything seen before: an attempt to remake society, religion and man from nothing by human will. Counter-revolutionary Catholics went on to read modern revolutions in apocalyptic terms.",
        repliesToExternal: ["The French Revolution"],
        repliesTo: [
          r("anti-augustine", "Reads political catastrophe providentially, as Augustine read the fall of Rome."),
        ],
      },
      {
        id: "anti-dostoevsky",
        title: "The Grand Inquisitor (The Brothers Karamazov)",
        author: "Fyodor Dostoevsky",
        year: "1879",
        era: "revolution",
        tradition: "literary",
        tagline: "People will give up freedom for bread, and for miracle, mystery and authority.",
        summary:
          "In Ivan Karamazov's poem, Christ returns to 16th-century Seville and is arrested by the aged Grand Inquisitor, who tells him he was wrong to refuse the devil's three temptations. People cannot bear freedom; they want bread, and miracle, mystery and authority, and the Church has 'corrected' Christ's work by giving them these and ruling them for their own good. It is the template of benevolent totalitarianism.",
        repliesToExternal: ["The temptations of Christ in the wilderness", "Socialist utopias"],
        repliesTo: [
          r("anti-ribera-bellarmine", "Aims at the Counter-Reformation Church, which he saw as taking Caesar's sword in Christ's name."),
        ],
      },
      {
        id: "anti-nietzsche",
        title: "The Antichrist",
        author: "Friedrich Nietzsche",
        year: "1888 / 1895",
        era: "revolution",
        tradition: "critique",
        tagline: "To be 'Antichrist' is to reject a religion of slave morality — the word turned into a badge.",
        summary:
          "Written in 1888 and published in 1895, the title also means 'The Anti-Christian'. Nietzsche condemns Christianity, above all Paul's, as a revolt of the weak that turned pity and equality into virtues and poisoned the healthy instincts of life, and he calls for a revaluation of all values. He mentions Dostoevsky, whom he had discovered in 1887. Later writers, from Solovyov to Girard, answer him.",
        repliesToExternal: ["Christianity as slave morality"],
        repliesTo: [
          r("anti-dostoevsky", "Read Dostoevsky in 1887 and mentions him; both see modernity as Christianity's crisis, from opposite sides."),
        ],
      },

      // ── The Humanitarian Antichrist and the Dystopias ──
      {
        id: "anti-solovyov",
        title: "A Short Tale of the Antichrist (Three Conversations)",
        author: "Vladimir Solovyov",
        year: "1900",
        era: "humanitarian",
        tradition: "literary",
        tagline: "The Antichrist is a pacifist, philanthropist and genius who unites the world through peace and prosperity.",
        summary:
          "Finished months before his death, the tale imagines a brilliant young humanitarian, a vegetarian and pacifist, who writes a book on 'the open way to universal peace and prosperity', is elected president of a united Europe and then emperor of the world, and gives everyone bread and tolerance. Only a remnant of Orthodox, Catholics and Protestants refuse him. He deceives by doing good, not by cruelty.",
        repliesToExternal: ["Tolstoy's moral Christianity without Christ"],
        repliesTo: [
          r("anti-dostoevsky", "Dostoevsky's friend turns the Grand Inquisitor's benevolent rule into the Antichrist's world empire."),
          r("anti-nietzsche", "His Antichrist reads, interpretively, as an answer to Nietzsche's superman."),
        ],
      },
      {
        id: "anti-benson",
        title: "Lord of the World",
        author: "Robert Hugh Benson",
        year: "1907",
        era: "humanitarian",
        tradition: "literary",
        tagline: "A humanitarian politician brings world peace, a religion of Humanity, and euthanasia.",
        summary:
          "A Catholic convert's novel of the near future: Julian Felsenburgh, a mysterious American senator, ends a world war, becomes president of a united Europe and imposes a state religion of Humanity, with public euthanasia and the persecution of the last Christians. Pope Francis repeatedly recommended it as a picture of 'ideological colonisation'. The link to Solovyov is a parallel, not a documented influence.",
        repliesTo: [
          r("anti-solovyov", "Imagines, in parallel, an Antichrist who rules through peace and humanitarianism."),
          r("anti-ribera-bellarmine", "A Catholic futurist Antichrist: one man, still to come."),
        ],
      },
      {
        id: "anti-dystopias",
        title: "We / Brave New World / Nineteen Eighty-Four",
        author: "Yevgeny Zamyatin, Aldous Huxley & George Orwell",
        year: "1921 / 1932 / 1949",
        era: "humanitarian",
        tradition: "literary",
        tagline: "Secular Grand Inquisitors: total order, managed happiness, total surveillance.",
        summary:
          "Three novels imagine a world state without God that controls its citizens completely: Zamyatin's One State with its glass houses and the Benefactor, Huxley's World State that keeps people happy with conditioning and drugs, Orwell's Party that watches everyone and rewrites the past. Orwell reviewed We in 1946 and thought Huxley had borrowed from it. Their link to the Antichrist tradition is interpretive: they are secular versions of the Inquisitor's bargain.",
        repliesTo: [
          r("anti-dostoevsky", "Secularise the Grand Inquisitor's bargain of happiness for freedom."),
        ],
      },

      // ── The Totalitarian Century ──
      {
        id: "anti-barmen-barth",
        title: "The Barmen Declaration / Justification and Justice",
        author: "The Confessing Church (Karl Barth)",
        year: "1934 / 1938",
        era: "totalitarian",
        tradition: "political-theology",
        tagline: "The state must not become the single, total order of human life; the same state can become the beast.",
        summary:
          "In May 1934 the Confessing Church, in a declaration drafted mainly by Barth, rejected the Nazi-aligned 'German Christians' and the idea that the state could become 'the single and total order of human life'. In Justification and Justice (1938), written after his expulsion to Switzerland, Barth read Romans 13 and Revelation 13 together: the state ordained by God becomes the beast when it claims ultimate authority. It is the theological refusal of totalitarianism.",
        repliesToExternal: ["The 'German Christians' and the Nazi claim on the Church"],
        repliesTo: [
          r("anti-luther", "Breaks with the Lutheran habit of deferring to the state under Romans 13."),
          r("anti-revelation-13", "Reads the beast as the state that claims ultimate allegiance."),
        ],
      },
      {
        id: "anti-berdyaev",
        title: "The Origin of Russian Communism",
        author: "Nikolai Berdyaev",
        year: "1937",
        era: "totalitarian",
        tradition: "analysis",
        tagline: "Soviet communism is a counterfeit religion, heir to Russian messianism.",
        summary:
          "An exiled Russian philosopher, once a Marxist, argued that Bolshevism was not simply a Western import but a perverted form of Russian religious messianism: a faith with its own dogma, saints, church and kingdom of God on earth, demanding the whole person. He read it through Dostoevsky, about whom he had written a book, as the Grand Inquisitor's project realised.",
        repliesToExternal: ["Soviet communism"],
        repliesTo: [
          r("anti-dostoevsky", "Sees the Grand Inquisitor's project realised in Soviet communism."),
          r("anti-solovyov", "Continues the Russian religious philosophy of Solovyov, whose Antichrist he takes seriously."),
        ],
      },
      {
        id: "anti-lewis",
        title: "The Abolition of Man / That Hideous Strength",
        author: "C. S. Lewis",
        year: "1943 / 1945",
        era: "totalitarian",
        tradition: "literary",
        tagline: "Technocrats who 'condition' humanity for its own good, with a darker power behind them.",
        summary:
          "In The Abolition of Man Lewis warned that if values are treated as mere feelings, a class of 'Conditioners' will shape future generations as they please, and man's conquest of nature will become some men's conquest of others. That Hideous Strength turns this into a novel: a scientific institute, the N.I.C.E., plans to remake society 'for humanity's good', directed by demonic powers.",
        repliesToExternal: ["Technocratic planning and scientism (Wells, Haldane, Stapledon)"],
        repliesTo: [
          r("anti-dystopias", "Like Huxley's Controllers, his Conditioners manage humanity for its own good (interpretive)."),
        ],
      },
      {
        id: "anti-lowith",
        title: "Meaning in History",
        author: "Karl Löwith",
        year: "1949",
        era: "totalitarian",
        tradition: "analysis",
        tagline: "Modern philosophies of history are secularised eschatology.",
        summary:
          "A student of Heidegger who fled the Nazis traced the modern faith in history backwards, from Burckhardt, Marx, Hegel and the idea of progress to Joachim of Fiore, Augustine and the Bible. Belief that history moves toward a final fulfilment is Christian eschatology without God. The thesis connects the two halves of this chain: the Antichrist tradition and the ideologies of the 20th century.",
        repliesToExternal: ["Hegel's and Marx's philosophies of history"],
        repliesTo: [
          r("anti-joachim", "Finds in Joachim's three ages the origin of modern stage theories of history."),
          r("anti-augustine", "Contrasts Augustine's sober theology of history with its modern secular heirs."),
        ],
      },
      {
        id: "anti-voegelin",
        title: "The Political Religions / The New Science of Politics",
        author: "Eric Voegelin",
        year: "1938 / 1952",
        era: "totalitarian",
        tradition: "analysis",
        tagline: "Modern ideologies are Gnostic movements that try to bring the end of history about now.",
        summary:
          "The Political Religions, published in Vienna in 1938 just before he fled the Nazis, called National Socialism and communism this-worldly religions that put the sacred in the race or the class. The New Science of Politics (1952) went further: modern mass movements are Gnostic, claiming saving knowledge and trying to realise the end of history within history, the 'immanentisation of the eschaton', with Joachim's three ages reappearing as the Third Reich and Marx's final stage.",
        repliesToExternal: ["Nazism and communism"],
        repliesTo: [
          r("anti-joachim", "Traces the Third Reich and the classless society back to Joachim's third age."),
          r("anti-lowith", "Builds on Löwith's account of modern history as secularised eschatology."),
          r("anti-augustine", "Augustine had taken the sacred out of political history; the Gnostic movements put it back."),
        ],
      },
      {
        id: "anti-schmitt",
        title: "The Nomos of the Earth",
        author: "Carl Schmitt",
        year: "1950",
        era: "totalitarian",
        tradition: "political-theology",
        tagline: "A Christian order that holds back the end — the katechon — is the key to European law.",
        summary:
          "Schmitt reads the medieval Christian empire, following Adso, as the katechon of 2 Thessalonians: the power that restrains the coming of the Antichrist and so makes history and political order possible. European international law, he argues, inherited this restraining role and is now dissolving. Schmitt joined the Nazi Party in 1933, defended the 1934 Night of the Long Knives in print, and lost his party posts in 1936 after attacks from the SS, while keeping his professorship.",
        repliesTo: [
          r("anti-2-thessalonians", "Makes Paul's restrainer the central concept of his political theology of history."),
          r("anti-adso", "Takes over the medieval reading of the Christian empire as the katechon."),
        ],
      },
      {
        id: "anti-arendt",
        title: "The Origins of Totalitarianism",
        author: "Hannah Arendt",
        year: "1951",
        era: "totalitarian",
        tradition: "analysis",
        tagline: "Total domination and the camps are something new: a secular account of radical evil.",
        summary:
          "Arendt traced Nazism and Stalinism to antisemitism, imperialism and the break-up of class society into masses, and described a new form of rule aiming at total domination, with ideology, terror and the camps as laboratories for making human beings superfluous. She spoke of 'radical evil'. She gives in secular terms what the Antichrist tradition describes religiously, and she rejected readings of totalitarianism as a religious heresy.",
        repliesToExternal: ["Nazism and Stalinism"],
        repliesTo: [
          r("anti-voegelin", "Voegelin reviewed the book in 1953 and she replied, rejecting his reading of totalitarianism as a religious phenomenon."),
        ],
      },
      {
        id: "anti-talmon-cohn",
        title: "The Origins of Totalitarian Democracy / The Pursuit of the Millennium",
        author: "Jacob Talmon & Norman Cohn",
        year: "1952 / 1957",
        era: "totalitarian",
        tradition: "analysis",
        tagline: "Revolutionary messianism runs from medieval sects to modern totalitarian movements.",
        summary:
          "Talmon traced a 'totalitarian democracy', which believes in a single true social order to be imposed, from Rousseau through the Jacobins. Cohn followed medieval millenarian movements, from the crusading poor to the Anabaptists of Münster, whose dreams of a final purifying struggle he saw reappearing in Nazism and communism. Later historians have criticised Cohn's continuity thesis as overdrawn.",
        repliesTo: [
          r("anti-joachim", "Cohn follows the millenarian sects that inherited Joachim's expectation of a last age."),
          r("anti-lowith", "Turns Löwith's secularised eschatology into a social history of revolutionary movements."),
        ],
      },
      {
        id: "anti-cullmann",
        title: "The State in the New Testament",
        author: "Oscar Cullmann",
        year: "1956",
        era: "totalitarian",
        tradition: "political-theology",
        tagline: "Romans 13 and Revelation 13 describe the same state: as order, and as demonic claim.",
        summary:
          "A Lutheran New Testament scholar argued that the New Testament has one view of the state, not two contradictory ones. Christians owe it obedience as long as it stays within its limits (Romans 13); when it demands worship and total allegiance it becomes the beast (Revelation 13). The state is neither divine nor diabolical in itself, but can become either.",
        repliesTo: [
          r("anti-barmen-barth", "Builds on Barth's pairing of Romans 13 and Revelation 13."),
          r("anti-revelation-13", "Reads the beast as the state that oversteps its limits."),
        ],
      },

      // ── Apocalypse Reread ──
      {
        id: "anti-ellul",
        title: "Apocalypse: The Book of Revelation",
        author: "Jacques Ellul",
        year: "1975",
        era: "rereadings",
        universalEra: "twentieth-century",
        tradition: "political-theology",
        tagline: "The beast from the sea is political power; the beast from the land is propaganda.",
        summary:
          "A French Protestant sociologist and Barthian, author of The Technological Society and Propaganda, read Revelation 13 politically: the first beast is political power itself, which always tends to claim divine authority, and the second beast, which makes people worship it, is propaganda. His reading joins his critique of technique to the biblical warning against the total state.",
        repliesTo: [
          r("anti-revelation-13", "Reads the two beasts as political power and propaganda."),
          r("anti-barmen-barth", "Brings Barth's theology of the state into his sociology of power and technique."),
        ],
      },
      {
        id: "anti-girard",
        title: "I See Satan Fall Like Lightning / Battling to the End",
        author: "René Girard",
        year: "1999 / 2007",
        era: "rereadings",
        tradition: "political-theology",
        tagline: "Satan is the great imitator; the Antichrist is a parody of Christ that speaks the language of victims.",
        summary:
          "Girard's mimetic theory holds that human desire imitates others' desires, producing rivalry that societies resolve by uniting against a scapegoat; the Gospels expose this mechanism by siding with the innocent victim. In I See Satan Fall Like Lightning he describes the Antichrist as a movement that takes over Christianity's concern for victims and turns it against Christianity. Battling to the End reads Clausewitz's escalation to extremes as an apocalyptic warning. The exact Antichrist argument is partly interpretive.",
        repliesTo: [
          r("anti-nietzsche", "Answers Nietzsche, who saw Christianity's concern for victims as slave morality."),
          r("anti-hippolytus", "Renews the old idea of the Antichrist as a counterfeit that imitates Christ."),
        ],
      },
      {
        id: "anti-agamben",
        title: "The Time That Remains / The Mystery of Evil",
        author: "Giorgio Agamben",
        year: "2000 / 2013",
        era: "rereadings",
        tradition: "political-theology",
        tagline: "The katechon is not a power to be defended: Paul is read against Schmitt.",
        summary:
          "In The Time That Remains, a commentary on Paul, Agamben rejects Schmitt's view of the katechon as a good restraining power: every constituted power that delays the messianic end is katechontic, and none deserves theological blessing. The Mystery of Evil (2013) reads Pope Benedict XVI's resignation through 2 Thessalonians and the Church's relation to the end of time. The details of his argument are contested.",
        repliesTo: [
          r("anti-schmitt", "Disputes Schmitt's positive reading of the restraining power."),
          r("anti-2-thessalonians", "Rereads Paul's man of lawlessness and restrainer in messianic terms."),
        ],
      },

      // ── The Contemporary Link ──
      {
        id: "anti-thiel",
        title: "Lectures on the Antichrist and the katechon",
        author: "Peter Thiel",
        year: "2023 – 2025",
        era: "contemporary",
        tradition: "contemporary",
        tagline: "The Antichrist would come to power by preaching Armageddon and promising 'peace and safety' through a world state.",
        summary:
          "The co-founder of PayPal and Palantir, who studied under Girard at Stanford, began speaking in 2023 about the Antichrist, drawing on Schmitt's katechon and Girard. His thesis: a future Antichrist would take power by talking endlessly about Armageddon and existential risk, and promise 'peace and safety' (1 Thessalonians 5:3) through a one-world state that halts science. According to reports of the talks, he named advocates of global controls on AI or climate, such as Eliezer Yudkowsky, Nick Bostrom and Greta Thunberg, as examples. It culminated in a sold-out four-part lecture series in San Francisco in autumn 2025; Reason described the lectures as surprisingly libertarian.",
        repliesTo: [
          r("anti-girard", "Studied under Girard at Stanford and builds on his reading of the Antichrist as counterfeit."),
          r("anti-schmitt", "Takes up Schmitt's katechon, asking what restrains a homogenising world state."),
          r("anti-solovyov", "Like Solovyov's tale, imagines an Antichrist who rules by promising peace and prosperity."),
        ],
      },
      {
        id: "anti-thiel-critics",
        title: "Responses to Thiel's Antichrist",
        author: "Critics in the press (Jacobin, Fortune and others)",
        year: "2025",
        era: "contemporary",
        tradition: "critique",
        tagline: "A serious warning about technocratic overreach, or a way to deflect criticism of his own companies?",
        summary:
          "Commentators took the lectures seriously because of Thiel's wealth and political influence. The left-wing magazine Jacobin called the thesis a dangerous fantasy; the business press, including Fortune, asked whether it reflected real concern about technological overreach or deflected criticism of his own firms. Critics point out that Palantir, which he co-founded, is a major supplier of data-analysis software to governments, militaries and immigration enforcement, uncomfortable company for a warning against the surveillance state.",
        repliesTo: [
          r("anti-thiel", "Reply to his use of the Antichrist figure and question his motives."),
        ],
      },
    ],
  });
})();

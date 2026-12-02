(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "bible",
    name: "The Bible",
    shortName: "Bible",
    color: "#a16207",
    soft: "#fef9c3",
    subtitle:
      "Canonical books of the Old and New Testaments — their internal covenant echoes, and how the Bible was translated, criticized and rediscovered from the Septuagint to the Dead Sea Scrolls",
    emptyIntro:
      "Each card represents a whole book of the Bible (without chapter-and-verse slicing), showing how later books echo and reinterpret earlier ones from Genesis onward—and how individual biblical books radiate into every science in this genealogy.",
    storageKeys: {
      books: "ptree_custom_books_v1:bible",
      progress: "ptree_progress_v1:bible",
    },
    traditions: [
      { id: "torah", label: "Torah / Law", color: "#a16207", soft: "#fef9c3" },
      { id: "history", label: "History & Kingship", color: "#b45309", soft: "#fef3c7" },
      { id: "wisdom", label: "Wisdom & Poetry", color: "#0f766e", soft: "#ccfbf1" },
      { id: "prophets", label: "Prophets & Apocalyptic", color: "#9f1239", soft: "#ffe4e6" },
      { id: "new-testament", label: "Gospels & Epistles", color: "#1d4ed8", soft: "#dbeafe" },
    ],
    eras: [
      { id: "torah", label: "Torah (Pentateuch)", period: "Antiquity", universalEra: "antiquity-roots" },
      { id: "history", label: "History & Kingship", period: "c. 1000 – 550 BC", universalEra: "antiquity-roots" },
      { id: "wisdom", label: "Wisdom & Poetry", period: "c. 900 – 300 BC", universalEra: "antiquity-roots" },
      { id: "prophets", label: "Prophets & Apocalyptic", period: "c. 760 – 165 BC", universalEra: "antiquity-roots" },
      { id: "gospels", label: "The Gospels & Acts", period: "1st c. AD", universalEra: "classical-late" },
      { id: "epistles-apocalypse", label: "Epistles & Revelation", period: "1st c. AD", universalEra: "classical-late" },
      { id: "rec-translation", label: "Reception: Greek and Latin Bibles", period: "c. 250 BC – AD 405", universalEra: "classical-late" },
      { id: "rec-print", label: "Reception: Print, Reformation and Translation", period: "1516 – 1611", universalEra: "renaissance-reformation" },
      { id: "rec-criticism", label: "Reception: Historical Criticism", period: "1670 – 1906", universalEra: "early-modern" },
      { id: "rec-discoveries", label: "Reception: Discoveries and Literary Readings", period: "1947 – Present", universalEra: "twentieth-century" },
    ],
    corePath: [
      "bib-genesis",
      "bib-exodus",
      "bib-deuteronomy",
      "bib-1-samuel",
      "bib-job",
      "bib-isaiah",
      "bib-mark",
      "bib-matthew",
      "bib-john",
      "bib-romans",
      "bib-revelation",
    ],
    books: [
      // 1. Torah (4)
      {
        id: "bib-genesis",
        title: "Genesis",
        author: "Torah / Pentateuch",
        year: "Antiquity",
        era: "torah",
        tradition: "torah",
        tagline: "Creation, image of God, fall, Babel, and the Abrahamic covenant.",
        summary:
          "Opens Scripture with a single Creator calling a good cosmos into order, humanity bearing the divine image, the rupture of sin and fratricide, the tower of Babel, and God's covenant promise to Abraham.",
        repliesTo: [],
      },
      {
        id: "bib-exodus",
        title: "Exodus",
        author: "Torah / Pentateuch",
        year: "Antiquity",
        era: "torah",
        tradition: "torah",
        tagline: "Liberation from empire, Passover, Sinai covenant, and the Ten Commandments.",
        summary:
          "Answers Pharaoh's slave empire with divine deliverance, founding Israel's political and moral identity on liberation from bondage and covenant law given at Mount Sinai.",
        repliesTo: [
          {
            id: "bib-genesis",
            note: "Fulfills the covenant promise made to Abraham by liberating his descendants from Egypt.",
          },
        ],
      },
      {
        id: "bib-leviticus",
        title: "Leviticus",
        author: "Torah / Pentateuch",
        year: "Antiquity",
        era: "torah",
        tradition: "torah",
        tagline: "Holiness, atonement, Jubilee debt release, and love of neighbor.",
        summary:
          "Frames worship, ritual purity, and social-economic justice together—commanding periodic Jubilee land return and debt cancellation alongside 'love your neighbor as yourself.'",
        repliesTo: [
          {
            id: "bib-exodus",
            note: "Expands Sinai's covenant into priestly holiness, atonement, and Jubilee economic law.",
          },
        ],
      },
      {
        id: "bib-deuteronomy",
        title: "Deuteronomy",
        author: "Torah / Pentateuch",
        year: "Antiquity",
        era: "torah",
        tradition: "torah",
        tagline: "Law above the king, ethical monotheism, and covenant choice of life.",
        summary:
          "Recasts Mosaic law as a constitutional charter binding even the monarch under Torah, commanding care for the stranger, orphan, and widow, and proclaiming 'Hear, O Israel: the Lord is one.'",
        repliesTo: [
          {
            id: "bib-exodus",
            note: "Restates the Sinai Decalogue as a national constitution governing kings, courts, and social welfare.",
          },
          {
            id: "bib-leviticus",
            note: "Translates holiness ethics into civic statutes, debt release, and limits on royal power.",
          },
        ],
      },

      // 2. History & Kingship (3)
      {
        id: "bib-judges",
        title: "Judges",
        author: "Deuteronomistic History",
        year: "c. 1000 – 550 BC",
        era: "history",
        tradition: "history",
        tagline: "Tribal anarchy before kingship: 'everyone did what was right in his own eyes.'",
        summary:
          "Chronicles the chaotic cycle of apostasy, oppression, and charismatic deliverers in pre-monarchic Israel—setting up the urgent political question of whether Israel needs a king.",
        repliesTo: [
          {
            id: "bib-deuteronomy",
            note: "Tests Deuteronomy's covenant blessing-and-curse framework in the absence of central rule.",
            cross: false,
          },
        ],
      },
      {
        id: "bib-1-samuel",
        title: "1 Samuel",
        author: "Deuteronomistic History",
        year: "c. 1000 – 550 BC",
        era: "history",
        tradition: "history",
        tagline: "Israel demands a king; Samuel's warning on taxes, conscription, and royal power.",
        summary:
          "Dramatizes the birth of Israelite monarchy under Saul and David. When the elders demand a king 'like all the nations,' Samuel warns that kings will tax, conscript, and confiscate—laying a classic critique of state power.",
        repliesTo: [
          {
            id: "bib-judges",
            note: "Answers the tribal chaos of Judges with the fraught transition to hereditary kingship.",
          },
          {
            id: "bib-deuteronomy",
            note: "Applies Deuteronomy's law of the king to warn against despotic royal extraction.",
            cross: false,
          },
        ],
      },
      {
        id: "bib-1-2-kings",
        title: "1 & 2 Kings",
        author: "Deuteronomistic History",
        year: "c. 600 – 550 BC",
        era: "history",
        tradition: "history",
        tagline: "Solomon's splendor, divided kingdom, prophets confronting rulers, and exile.",
        summary:
          "Evaluates Israel's and Judah's monarchs against covenant fidelity rather than military success—culminating in Jerusalem's fall to Babylon and posing the crisis of exile.",
        repliesTo: [
          {
            id: "bib-1-samuel",
            note: "Traces how Davidic monarchy fulfilled and betrayed the covenant warnings of 1 Samuel.",
          },
          {
            id: "bib-deuteronomy",
            note: "Judges every king by Deuteronomic fidelity, explaining exile as covenant breach.",
            cross: false,
          },
        ],
      },

      // 3. Wisdom & Poetry (5)
      {
        id: "bib-psalms",
        title: "Psalms",
        author: "Liturgical & Davidic Tradition",
        year: "c. 1000 – 400 BC",
        era: "wisdom",
        tradition: "wisdom",
        tagline: "Lament, praise, royal messianism, and honest prayer from the depths.",
        summary:
          "Israel's hymnal and prayerbook—holding together cosmic praise, raw lament over injustice and abandonment, and songs of the anointed king.",
        repliesTo: [
          {
            id: "bib-1-samuel",
            note: "Turns Davidic kingship and wilderness persecution into Israel's liturgy of lament and hope.",
          },
          {
            id: "bib-exodus",
            note: "Recalls the Exodus deliverance repeatedly in liturgical praise and historical psalms.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-proverbs",
        title: "Proverbs",
        author: "Wisdom Tradition",
        year: "c. 900 – 400 BC",
        era: "wisdom",
        tradition: "wisdom",
        tagline: "Practical wisdom, Lady Wisdom, and moral order woven into creation.",
        summary:
          "Teaches that 'the fear of the Lord is the beginning of wisdom'—grounded in a cosmos shaped by divine Wisdom (hokhmah) where diligence, honesty, and prudence normally flourish.",
        repliesTo: [
          {
            id: "bib-deuteronomy",
            note: "Translates covenant righteousness into everyday family, commercial, and civic prudence.",
            cross: false,
          },
        ],
      },
      {
        id: "bib-job",
        title: "Job",
        author: "Wisdom Tradition",
        year: "c. 600 – 400 BC",
        era: "wisdom",
        tradition: "wisdom",
        tagline: "Challenges simple retribution: innocent suffering and God's speech from the whirlwind.",
        summary:
          "Rebels against Job's friends' tidy Proverbs-style claim that suffering always proves guilt. Through agonized protest and the whirlwind speech (including Behemoth and Leviathan), Job confronts cosmic mystery.",
        repliesTo: [
          {
            id: "bib-proverbs",
            note: "Shatters mechanical retribution theology—showing righteous people can suffer without moral fault.",
          },
        ],
      },
      {
        id: "bib-ecclesiastes",
        title: "Ecclesiastes (Qoheleth)",
        author: "Wisdom Tradition",
        year: "c. 400 – 250 BC",
        era: "wisdom",
        tradition: "wisdom",
        tagline: "'Vanity of vanities' (hevel): time, mortality, and quiet joy beneath an inscrutable sky.",
        summary:
          "Answers confident wisdom promises with clear-eyed realism: wealth, toil, and status vanish like vapor (hevel), time cycles endlessly, and wisdom lies in humble enjoyment of daily bread and reverence.",
        repliesTo: [
          {
            id: "bib-proverbs",
            note: "Questions whether human wisdom can guarantee lasting success under the sun.",
          },
          {
            id: "bib-genesis",
            note: "Meditates on dust, breath, and mortality inherited from Genesis.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-song-of-songs",
        title: "Song of Songs",
        author: "Wisdom & Lyric Tradition",
        year: "c. 500 – 300 BC",
        era: "wisdom",
        tradition: "wisdom",
        tagline: "Love 'strong as death' — celebrating embodied desire and mystical union.",
        summary:
          "Unapologetic erotic lyric poetry celebrating mutual longing in a restored garden—read by Jewish and Christian mystics alike as an allegory of divine-human love.",
        repliesTo: [
          {
            id: "bib-genesis",
            note: "Revisits Eden's garden and mutual human delight without shame.",
            cross: false,
          },
        ],
      },

      // 4. Prophets & Apocalyptic (5)
      {
        id: "bib-amos",
        title: "Amos",
        author: "Classical Prophecy",
        year: "c. 760 BC",
        era: "prophets",
        tradition: "prophets",
        tagline: "'Let justice roll down like waters' — ritual without social justice is rejected.",
        summary:
          "Confronts prosperous northern Israel for trampling the poor while multiplying temple sacrifices, declaring that God demands economic justice over empty liturgy.",
        repliesTo: [
          {
            id: "bib-deuteronomy",
            note: "Enforces covenant protection of the poor against predatory elites.",
            cross: false,
          },
          {
            id: "bib-1-2-kings",
            note: "Indicts the northern monarchy's wealth and complacency before Assyrian conquest.",
            cross: false,
          },
        ],
      },
      {
        id: "bib-isaiah",
        title: "Isaiah",
        author: "Prophetic Tradition",
        year: "c. 740 – 500 BC",
        era: "prophets",
        tradition: "prophets",
        tagline: "Swords into plowshares, the Suffering Servant, and new heavens and new earth.",
        summary:
          "Spans judgment on empires, the messianic vision of nations beating swords into plowshares, the Servant who bears others' iniquities, and cosmic renewal.",
        repliesTo: [
          {
            id: "bib-1-2-kings",
            note: "Responds to Assyrian and Babylonian imperial crises with prophetic hope beyond exile.",
            cross: false,
          },
          {
            id: "bib-amos",
            note: "Deepens social-justice prophecy into universal peace and the Suffering Servant.",
          },
          {
            id: "bib-exodus",
            note: "Frames return from Babylonian exile as a second, cosmic Exodus.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-jeremiah",
        title: "Jeremiah",
        author: "Jeremiah",
        year: "c. 627 – 580 BC",
        era: "prophets",
        tradition: "prophets",
        tagline: "Fall of Jerusalem, the weeping prophet, and a 'new covenant' written on the heart.",
        summary:
          "Warns Judah that the Temple cannot shield an unjust society, endures persecution during Babylon's siege, and promises a new inward covenant written on human hearts.",
        repliesTo: [
          {
            id: "bib-deuteronomy",
            note: "Internalizes Deuteronomic covenant obedience as a new covenant written on the heart.",
            cross: false,
          },
          {
            id: "bib-1-2-kings",
            note: "Prophesies through Jerusalem's fall and counsels exiled Jews to seek the welfare of Babylon.",
            cross: false,
          },
        ],
      },
      {
        id: "bib-ezekiel",
        title: "Ezekiel",
        author: "Ezekiel",
        year: "c. 593 – 571 BC",
        era: "prophets",
        tradition: "prophets",
        tagline: "Chariot-throne vision, individual moral responsibility, and valley of dry bones.",
        summary:
          "From Babylonian exile, envisions God's mobile chariot-throne (Merkabah) departing and returning, insists each person answers for their own sin, and sees dry bones resurrected.",
        repliesTo: [
          {
            id: "bib-jeremiah",
            note: "Shares exilic diagnosis of Jerusalem's collapse and promise of a new heart and spirit.",
          },
          {
            id: "bib-leviticus",
            note: "Reimagines priestly holiness and a restored cosmic Temple in exile.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-daniel",
        title: "Daniel",
        author: "Apocalyptic Tradition",
        year: "c. 165 BC",
        era: "prophets",
        tradition: "prophets",
        tagline: "Four beasts of empire vs. 'one like a son of man' and resurrection hope.",
        summary:
          "Replies to imperial persecution under Antiochus Epiphanes with apocalyptic visions of successive beast-empires overthrown by God's eternal kingdom given to 'one like a son of man.'",
        repliesTo: [
          {
            id: "bib-jeremiah",
            note: "Reinterprets Jeremiah's 70 years of exile into an apocalyptic timetable of empires.",
          },
          {
            id: "bib-isaiah",
            note: "Extends prophetic sovereignty over empires into explicit resurrection of the dead.",
          },
        ],
      },

      // 5. Gospels & Acts (4)
      {
        id: "bib-mark",
        title: "Mark",
        author: "Evangelist Mark",
        year: "c. 65 – 70 AD",
        era: "gospels",
        tradition: "new-testament",
        tagline: "Urgent Gospel of the crucified Messiah and the upside-down Kingdom of God.",
        summary:
          "The earliest Gospel: moves swiftly from John the Baptist to Galilee's healings and exorcisms, revealing a Messiah who conquers not by sword but by taking up the cross.",
        repliesTo: [
          {
            id: "bib-isaiah",
            note: "Opens with Isaiah's wilderness voice and frames Jesus through the Suffering Servant.",
            cross: false,
          },
          {
            id: "bib-daniel",
            note: "Adopts Daniel's 'Son of Man' title, reinterpreting it through suffering and vindication.",
            cross: false,
          },
          {
            id: "bib-exodus",
            note: "Frames Jesus's passion at Passover as a new Exodus liberating captives.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-matthew",
        title: "Matthew",
        author: "Evangelist Matthew",
        year: "c. 80 – 90 AD",
        era: "gospels",
        tradition: "new-testament",
        tagline: "Sermon on the Mount, fulfillment of Torah, and 'render unto Caesar.'",
        summary:
          "Presents Jesus as the new Moses teaching the Sermon on the Mount—fulfilling rather than abolishing the Law—and distinguishing what is owed to Caesar from what belongs to God.",
        repliesTo: [
          {
            id: "bib-mark",
            note: "Expands Mark's narrative with five major teaching discourses including the Sermon on the Mount.",
          },
          {
            id: "bib-isaiah",
            note: "Cites Isaiah repeatedly to show Jesus as Emmanuel and healer of the nations.",
            cross: false,
          },
          {
            id: "bib-deuteronomy",
            note: "Presents Jesus on the mountain as the definitive interpreter of Torah.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-luke-acts",
        title: "Luke & Acts",
        author: "Evangelist Luke",
        year: "c. 80 – 95 AD",
        era: "gospels",
        tradition: "new-testament",
        tagline: "Good news to the poor, the Good Samaritan, Pentecost, and the church from Jerusalem to Rome.",
        summary:
          "Two-volume history highlighting Jubilee compassion for the poor and outcast, the Spirit poured out at Pentecost across all nations, and the early church's shared goods.",
        repliesTo: [
          {
            id: "bib-mark",
            note: "Reworks Mark into an ordered history extending through the Apostles to Rome.",
          },
          {
            id: "bib-isaiah",
            note: "Opens Jesus's ministry in Nazareth by reading Isaiah's proclamation of release to the oppressed.",
            cross: false,
          },
          {
            id: "bib-leviticus",
            note: "Echoes Jubilee release and shared community care in Acts.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-john",
        title: "John",
        author: "Johannine Tradition",
        year: "c. 90 – 100 AD",
        era: "gospels",
        tradition: "new-testament",
        tagline: "'In the beginning was the Word (Logos)' — light, truth, and love incarnate.",
        summary:
          "Reflective Gospel opening with a cosmic prologue ('the Word became flesh') and unfolding around seven signs, 'I am' sayings, and the farewell prayer for unity.",
        repliesTo: [
          {
            id: "bib-mark",
            note: "Offers an independent, deeply theological witness alongside the Synoptic Gospels.",
          },
          {
            id: "bib-genesis",
            note: "Explicitly echoes 'In the beginning' to portray the Word as Creator and new creation.",
            cross: true,
          },
          {
            id: "bib-proverbs",
            note: "Draws on Wisdom personified alongside Greek Logos philosophy.",
            cross: true,
          },
        ],
      },

      // 6. Epistles & Revelation (5)
      {
        id: "bib-galatians",
        title: "Galatians",
        author: "Paul the Apostle",
        year: "c. 48 – 55 AD",
        era: "epistles-apocalypse",
        tradition: "new-testament",
        tagline: "'Neither Jew nor Greek, slave nor free' — freedom in Christ vs. works of the Law.",
        summary:
          "Fierce early letter defending Gentile freedom from circumcision and Mosaic boundary markers, grounding equality and justification in faith working through love.",
        repliesTo: [
          {
            id: "bib-luke-acts",
            note: "Addresses the Jerusalem–Antioch conflict over Gentile inclusion narrated in Acts.",
          },
          {
            id: "bib-genesis",
            note: "Appeals to Abraham's trust in God's promise 430 years before Sinai.",
            cross: true,
          },
          {
            id: "bib-deuteronomy",
            note: "Argues Christ bore the curse of the Law so the blessing reaches all nations.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-romans",
        title: "Romans",
        author: "Paul the Apostle",
        year: "c. 57 AD",
        era: "epistles-apocalypse",
        tradition: "new-testament",
        tagline: "Universal sin, justification by faith, divided will, and governing authorities.",
        summary:
          "Paul's most systematic letter: diagnosing human captivity to sin and the divided inner will, proclaiming grace and peace with God, and instructing Christians on civic obedience.",
        repliesTo: [
          {
            id: "bib-galatians",
            note: "Expands Galatians's terse polemic into a calm, sweeping theology of grace, Israel, and civic ethics.",
          },
          {
            id: "bib-genesis",
            note: "Compares Adam's fall with Christ's gift and reads Abraham as father of faith.",
            cross: true,
          },
          {
            id: "bib-isaiah",
            note: "Cites Isaiah heavily on Israel's remnant and the inclusion of the Gentiles.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-1-corinthians",
        title: "1 Corinthians",
        author: "Paul the Apostle",
        year: "c. 54 AD",
        era: "epistles-apocalypse",
        tradition: "new-testament",
        tagline: "Foolishness of the cross vs. worldly wisdom, body of Christ, and hymn of love.",
        summary:
          "Replies to factionalism and status pride in Corinth by inverting human power: God chooses what is weak and foolish (the cross) to shame the wise, uniting diverse members in love.",
        repliesTo: [
          {
            id: "bib-mark",
            note: "Centers community life on the crucified Messiah and the Lord's Supper.",
          },
          {
            id: "bib-isaiah",
            note: "Quotes Isaiah's judgment on the wisdom of the wise to critique status-seeking.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-hebrews",
        title: "Hebrews",
        author: "Early Christian Tradition",
        year: "c. 60 – 90 AD",
        era: "epistles-apocalypse",
        tradition: "new-testament",
        tagline: "Christ as eternal High Priest and mediator of Jeremiah's new covenant.",
        summary:
          "Theological homily interpreting Levitical priesthood and sanctuary through Platonic-like shadow/reality contrast—proclaiming Christ's once-for-all sacrifice and a 'great cloud of witnesses.'",
        repliesTo: [
          {
            id: "bib-jeremiah",
            note: "Quotes Jeremiah's 'new covenant' oracle at length as fulfilled in Christ.",
            cross: false,
          },
          {
            id: "bib-leviticus",
            note: "Reinterprets the Day of Atonement and sacrificial priesthood as fulfilled once for all.",
            cross: true,
          },
          {
            id: "bib-psalms",
            note: "Builds its royal-priestly Christology on Psalm 2 and Psalm 110.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-revelation",
        title: "Revelation",
        author: "John of Patmos",
        year: "c. 95 AD",
        era: "epistles-apocalypse",
        tradition: "new-testament",
        tagline: "Critique of imperial Babylon, the slain Lamb, and the New Jerusalem.",
        summary:
          "Apocalyptic resistance against Roman imperial worship: unveils empire as the Beast and Babylon, proclaims the slain Lamb as true Lord of history, and promises a healed New Jerusalem.",
        repliesTo: [
          {
            id: "bib-john",
            note: "Shares Johannine Lamb imagery and witness against worldly power.",
          },
          {
            id: "bib-daniel",
            note: "Reworks Daniel's four empires and Son of Man visions against Roman power.",
            cross: true,
          },
          {
            id: "bib-ezekiel",
            note: "Adapts Ezekiel's throne-room, scroll, and restored city visions into the New Jerusalem.",
            cross: true,
          },
          {
            id: "bib-isaiah",
            note: "Culminates in Isaiah's promise of new heavens, new earth, and wiped-away tears.",
            cross: true,
          },
        ],
      },
      {
        id: "bib-septuagint",
        title: "The Septuagint (Greek Old Testament)",
        author: "Jewish translators in Alexandria",
        year: "c. 250 – 100 BC",
        era: "rec-translation",
        universalEra: "antiquity-roots",
        tradition: "torah",
        tagline: "The Hebrew scriptures in Greek: the Bible the first Christians read.",
        summary:
          "The Letter of Aristeas tells of seventy-two elders translating the Torah for Ptolemy II's library; in fact the Torah was rendered into Greek in Alexandria in the 3rd century BC and the other books over the next two centuries, with additional books (Wisdom, Maccabees, Sirach) that the later Hebrew canon excluded. The New Testament writers mostly quote it; Isaiah's 'virgin' (parthenos) in Matthew comes from it. It remains the Old Testament of the Orthodox churches.",
        repliesTo: [
          { id: "bib-genesis", note: "Begins with the Torah, translated for the Greek-speaking Jews of Alexandria." },
          { id: "bib-isaiah", note: "Its Greek Isaiah supplied texts the Gospels read as prophecies of Christ." },
        ],
      },
      {
        id: "bib-vulgate",
        title: "The Vulgate",
        author: "Jerome",
        year: "c. 382 – 405",
        era: "rec-translation",
        tradition: "new-testament",
        tagline: "A Latin Bible from the Hebrew, which became the Bible of the West for a thousand years.",
        summary:
          "Commissioned by Pope Damasus to revise the Latin Gospels, Jerome went on to translate most of the Old Testament directly from Hebrew rather than the Septuagint, learning the language in Bethlehem; Augustine worried this would divide the churches. His version, the 'common' (vulgata) Bible, became standard in the medieval West, and the Council of Trent declared it authentic in 1546.",
        repliesTo: [
          { id: "bib-septuagint", note: "Goes back behind the Greek to the 'Hebrew truth'." },
          { id: "bib-mark", note: "Begins as a revision of the Old Latin Gospels." },
        ],
      },
      {
        id: "bib-erasmus-luther",
        title: "Erasmus's Greek New Testament and Luther's German Bible",
        author: "Desiderius Erasmus; Martin Luther",
        year: "1516 / 1522 – 1534",
        era: "rec-print",
        tradition: "new-testament",
        tagline: "Back to the sources: the printed Greek text, then the Bible in the people's language.",
        summary:
          "Erasmus published the first printed Greek New Testament (1516) with a new Latin translation that corrected the Vulgate, for example rendering Jesus's call as 'repent' rather than 'do penance'. Working from Erasmus's second edition, Luther translated the New Testament into German in eleven weeks at the Wartburg (1522) and completed the whole Bible in 1534. His Bible shaped the German language and made Scripture alone (sola scriptura) available to every reader.",
        repliesTo: [
          { id: "bib-vulgate", note: "Corrects Jerome's Latin against the Greek." },
          { id: "bib-romans", note: "Luther reads Romans as the key to the whole Bible: justification by faith." },
        ],
      },
      {
        id: "bib-kjv",
        title: "Tyndale's New Testament and the King James Version",
        author: "William Tyndale; the translators appointed by James I",
        year: "1526 / 1611",
        era: "rec-print",
        tradition: "new-testament",
        tagline: "The English Bible that shaped the language and its literature.",
        summary:
          "Tyndale printed the first English New Testament translated from Greek (1526) and was executed for heresy in 1536. Some 47 scholars appointed by James I produced the Authorized Version (1611), reusing perhaps four-fifths of Tyndale's New Testament. Phrases such as 'the powers that be' and 'a law unto themselves' entered everyday English, and for three centuries it was the Bible of the English-speaking world, from the Puritans to the American civil rights movement.",
        repliesTo: [
          { id: "bib-erasmus-luther", note: "Tyndale worked from Erasmus's Greek and Luther's German." },
          { id: "bib-psalms", note: "Its Psalms and prophets became the voice of English poetry and preaching." },
        ],
      },
      {
        id: "bib-spinoza",
        title: "Theological-Political Treatise",
        author: "Baruch Spinoza",
        year: "1670",
        era: "rec-criticism",
        tradition: "torah",
        tagline: "Read Scripture like nature: from its own history, not from authority.",
        summary:
          "Spinoza argued that the Bible should be interpreted by studying its language, its authors and the history of its books, and concluded that Moses did not write the Pentateuch, that the prophets were people of vivid imagination rather than special knowledge, and that Scripture teaches obedience and charity, not philosophy. He defended freedom of thought against religious authority. Published anonymously and banned, it founded historical criticism of the Bible.",
        repliesTo: [
          { id: "bib-deuteronomy", note: "Notes that Deuteronomy reports Moses' death and so could not be his work." },
          { id: "bib-kjv", note: "Argues against reading the Bible as the infallible word that the Reformation translations proclaimed." },
        ],
        repliesToExternal: ["Ibn Ezra's hints about the authorship of the Torah, and Hobbes's Leviathan (1651)"],
      },
      {
        id: "bib-strauss",
        title: "The Life of Jesus, Critically Examined",
        author: "David Friedrich Strauss",
        year: "1835",
        era: "rec-criticism",
        universalEra: "revolution-idealism",
        tradition: "new-testament",
        tagline: "The Gospels are myth: the early church's faith told as history.",
        summary:
          "Strauss argued that neither supernatural belief nor rationalist explanations of the miracles made sense of the Gospels; they were mythical expressions of the early Christians' messianic faith, shaped by Old Testament expectations. The book caused a scandal and cost him his post, but began the modern quest for the historical Jesus. George Eliot translated it into English (1846).",
        repliesTo: [
          { id: "bib-john", note: "Treats John's Gospel as theological rather than historical." },
          { id: "bib-spinoza", note: "Carries historical criticism into the Gospels." },
        ],
      },
      {
        id: "bib-wellhausen",
        title: "Prolegomena to the History of Israel",
        author: "Julius Wellhausen",
        year: "1878",
        era: "rec-criticism",
        universalEra: "radical-19c",
        tradition: "torah",
        tagline: "The Torah woven from four sources, with the Law coming after the Prophets.",
        summary:
          "Wellhausen gave classic form to the documentary hypothesis: the Pentateuch combines four sources, the Yahwist (J), Elohist (E), Deuteronomist (D) and Priestly writer (P), and the priestly law came last, after the prophets, in the exile and after. Ancient Israelite religion thus moved from nature festivals to prophetic ethics to priestly legalism. The model dominated Old Testament study for a century and is still the starting point of debate.",
        repliesTo: [
          { id: "bib-genesis", note: "Separates the two creation stories into Priestly and Yahwist sources." },
          { id: "bib-leviticus", note: "Dates the priestly law to the exile, after the prophets." },
          { id: "bib-spinoza", note: "Completes the argument that Moses did not write the Torah." },
        ],
      },
      {
        id: "bib-schweitzer",
        title: "The Quest of the Historical Jesus",
        author: "Albert Schweitzer",
        year: "1906",
        era: "rec-criticism",
        universalEra: "twentieth-century",
        tradition: "new-testament",
        tagline: "Each era found its own face in the historical Jesus; the real one was an apocalyptic prophet.",
        summary:
          "Surveying a century of lives of Jesus from Reimarus to Wrede, Schweitzer showed that liberal scholars had made Jesus a moral teacher in their own image. The historical Jesus expected the imminent end of the world and died trying to force it. The book closed the 'first quest'; Schweitzer then trained as a doctor and left for Lambaréné in Gabon, receiving the Nobel Peace Prize in 1952.",
        repliesTo: [
          { id: "bib-strauss", note: "Reviews the quest Strauss began." },
          { id: "bib-mark", note: "Reads Mark's Jesus as an apocalyptic prophet." },
          { id: "bib-daniel", note: "Places Jesus within the apocalyptic expectation that runs from Daniel." },
        ],
      },
      {
        id: "bib-dead-sea-scrolls",
        title: "The Dead Sea Scrolls and the Great Isaiah Scroll",
        author: "The Qumran community; discovered by Bedouin shepherds",
        year: "1947",
        era: "rec-discoveries",
        tradition: "prophets",
        tagline: "Biblical manuscripts a thousand years older than any known before.",
        summary:
          "In 1947 Bedouin found scrolls in a cave near Qumran; eleven caves eventually yielded about 900 manuscripts from the 3rd century BC to the 1st century AD. They include parts of every book of the Hebrew Bible except Esther, among them the complete Great Isaiah Scroll, which largely agrees with the medieval Masoretic text while revealing earlier textual variety. Published in full only by 2011, they transformed the study of the Bible's text and of Judaism in Jesus's time.",
        repliesTo: [
          { id: "bib-isaiah", note: "The Great Isaiah Scroll is the oldest complete copy of a biblical book." },
          { id: "bib-septuagint", note: "Some scrolls support readings known before only from the Greek translation." },
        ],
      },
      {
        id: "bib-alter",
        title: "The Art of Biblical Narrative and The Hebrew Bible",
        author: "Robert Alter",
        year: "1981 / 2018",
        era: "rec-discoveries",
        universalEra: "later",
        tradition: "history",
        tagline: "The Bible read as literature, and translated to keep its Hebrew style.",
        summary:
          "Against the source-splitting of historical criticism, Alter read biblical stories as deliberate literary art, with conventions such as 'type-scenes', repetition with variation, and terse dialogue that leave the reader to infer motive. His complete translation of the Hebrew Bible (2018), twenty-four years in the making, tried to keep the Hebrew's concreteness and rhythm. With Frank Kermode's Literary Guide to the Bible (1987) his work made the literary study of the Bible a field of its own.",
        repliesTo: [
          { id: "bib-1-samuel", note: "Reads the David story as one of the great works of narrative art." },
          { id: "bib-wellhausen", note: "Reads the text as a whole where source criticism divided it." },
          { id: "bib-kjv", note: "Measures his translation against the King James Version's literary power." },
        ],
      },
    ],
  });
})();

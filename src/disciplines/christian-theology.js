(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "christian-theology",
    name: "Christian Theology",
    shortName: "Theology",
    color: "#9f1239",
    soft: "#ffe4e6",
    subtitle:
      "Councils, controversies, and confessions — from the Hebrew Bible and Paul through Nicaea, Chalcedon, Aquinas, Luther, Barth, Vatican II, and Japanese theology",
    emptyIntro:
      "Christian theology grew explicitly through argument and council decisions: Paul on grace vs. law, Nicaea and Chalcedon on Christ's person and natures, Augustine on grace vs. Pelagius, the East–West Schism (1054), Aquinas, the Reformation and Trent, modern liberal and dialectical theology, and Japanese Christian responses.",
    storageKeys: {
      books: "ptree_custom_books_v1:christian-theology",
      progress: "ptree_progress_v1:christian-theology",
    },
    traditions: [
      { id: "foundations", label: "Scripture & Councils", color: "#b45309", soft: "#fef3c7" },
      { id: "orthodox", label: "Eastern Orthodox", color: "#0f766e", soft: "#ccfbf1" },
      { id: "catholic", label: "Catholic & Scholastic", color: "#991b1b", soft: "#fee2e2" },
      { id: "protestant", label: "Protestant & Modern", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "japan-christian", label: "Japanese Theology", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      {
        id: "foundations",
        label: "Foundations",
        period: "Antiquity – 1st c. AD",
        universalEra: "antiquity-roots",
      },
      {
        id: "early-church",
        label: "The Early Church: Defining the Faith",
        period: "c. 110 – 254",
        universalEra: "classical-late",
      },
      {
        id: "councils",
        label: "The Great Councils",
        period: "318 – 451",
        universalEra: "classical-late",
      },
      {
        id: "augustine-west",
        label: "Augustine & The West",
        period: "400 – 430",
        universalEra: "classical-late",
      },
      {
        id: "east",
        label: "The East",
        period: "c. 500 – 14th c.",
        universalEra: "medieval",
      },
      {
        id: "medieval-scholastic",
        label: "Medieval Scholasticism",
        period: "1098 – 1415",
        universalEra: "medieval",
      },
      {
        id: "reformation",
        label: "Reformation & Counter-Reformation",
        period: "1516 – 1657",
        universalEra: "renaissance-reformation",
      },
      {
        id: "revival-enlightenment",
        label: "Revival & Enlightenment",
        period: "1675 – 1793",
        universalEra: "early-modern",
      },
      {
        id: "modern-19c",
        label: "The Modern Era",
        period: "1799 – 1907",
        universalEra: "radical-19c",
      },
      {
        id: "twentieth-century",
        label: "The 20th Century & Japan",
        period: "1901 – 1984",
        universalEra: "twentieth-century",
      },
      {
        id: "later",
        label: "Since 1985: Postliberal, Orthodox and Global",
        period: "1985 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "theo-hebrew-bible",
      "theo-paul",
      "theo-nicaea",
      "theo-chalcedon",
      "theo-augustine-pelagius",
      "theo-great-schism",
      "theo-aquinas",
      "theo-luther",
      "theo-calvin",
      "theo-trent",
      "theo-schleiermacher",
      "theo-barth",
      "theo-rahner-delubac",
      "theo-gutierrez",
      "theo-kitamori",
    ],
    books: [
      // 1. Foundations (4)
      {
        id: "theo-hebrew-bible",
        title: "The Hebrew Bible (Torah, Prophets & Writings)",
        author: "Israelite Prophetic Tradition",
        year: "Antiquity",
        era: "foundations",
        tradition: "foundations",
        tagline: "One God, creation, covenant, and the promised Messiah.",
        summary:
          "Sets the foundational grammar of Christian theology: ethical monotheism, a good creation by the one Creator God, covenant promise with Israel, and hope for a coming Messiah who will establish justice and peace.",
        repliesTo: [],
      },
      {
        id: "theo-gospels",
        title: "The Synoptic Gospels (Matthew, Mark, Luke)",
        author: "The Evangelists",
        year: "c. 65 – 90 AD",
        era: "foundations",
        universalEra: "classical-late",
        tradition: "foundations",
        tagline: "Jesus as the Messiah, the Kingdom of God, the cross, and the resurrection.",
        summary:
          "Proclaims Jesus of Nazareth as the fulfillment of Israel's covenant hopes: inaugurating the Kingdom of God in healing and parables, crucified under Rome, and vindicated by resurrection.",
        repliesTo: [
          {
            id: "theo-hebrew-bible",
            note: "Presents Jesus's ministry, death, and resurrection as the fulfillment of Israel's covenant and prophetic hope.",
          },
        ],
      },
      {
        id: "theo-paul",
        title: "Romans & Galatians",
        author: "Paul the Apostle",
        year: "c. 48 – 57 AD",
        era: "foundations",
        universalEra: "classical-late",
        tradition: "foundations",
        tagline: "Justified by faith, not works of the Mosaic Law — the root of every debate on grace.",
        summary:
          "Replies to Jewish Christians insisting Gentile converts must observe circumcision and the Mosaic Law. Paul argues all stand equal before grace: justification is by faith in Christ, not works of the Law.",
        repliesToExternal: ["Judaizing Christians (Mosaic Law requirement)"],
        repliesTo: [
          {
            id: "theo-gospels",
            note: "Interprets the cross and resurrection as universal salvation opening Abraham's promise to Gentiles.",
          },
          {
            id: "theo-hebrew-bible",
            note: "Rereads Abraham's faith (Genesis 15) as prior to and deeper than the Sinai Law.",
          },
        ],
      },
      {
        id: "theo-john",
        title: "The Gospel of John",
        author: "Johannine Tradition",
        year: "c. 90 – 100 AD",
        era: "foundations",
        universalEra: "classical-late",
        tradition: "foundations",
        tagline: "'In the beginning was the Word (Logos)... and the Word became flesh.'",
        summary:
          "Borrows the Greek philosophical concept of Logos (mediated through Philo of Alexandria and Stoicism) to proclaim that the eternal divine Word became concrete human flesh in Jesus—where Greek philosophy and Christianity first meet.",
        repliesToExternal: ["Philo of Alexandria", "Stoic Logos"],
        repliesTo: [
          {
            id: "theo-gospels",
            note: "Deepens the Synoptic story into cosmic theology of the pre-existent Word made flesh.",
          },
          {
            id: "theo-hebrew-bible",
            note: "Echoes Genesis 1 ('In the beginning') and Wisdom literature to reveal Christ as Creator Logos.",
          },
        ],
      },

      // 2. The Early Church: Defining the Faith (6)
      {
        id: "theo-ignatius",
        title: "Epistles (To the Smyrnaeans & Ephesians)",
        author: "Ignatius of Antioch",
        year: "c. 110",
        era: "early-church",
        tradition: "foundations",
        tagline: "Against Docetism: Christ truly suffered in the flesh, and the bishop anchors unity.",
        summary:
          "Written while marched in chains to martyrdom in Rome. Replies to Docetists (who claimed Christ only 'appeared' to have a physical body) by insisting Jesus truly ate, bled, and died, with the local bishop guarding Eucharistic unity.",
        repliesToExternal: ["Docetism"],
        repliesTo: [
          {
            id: "theo-john",
            note: "Defends the concrete 'Word became flesh' against spiritualizing Docetist denials of Christ's body.",
          },
          {
            id: "theo-paul",
            note: "Continues Pauline martyrdom witness and unity of the local church body.",
          },
        ],
      },
      {
        id: "theo-justin",
        title: "First Apology & Dialogue with Trypho",
        author: "Justin Martyr",
        year: "c. 155",
        era: "early-church",
        tradition: "foundations",
        tagline: "'Seeds of the Logos' were sown in Greek philosophy — Christianity is the true philosophy.",
        summary:
          "Replies both to pagan Roman critics and to Jewish interlocutors (Dialogue with Trypho). Argues that Socrates and Plato glimpsed fragments of the Logos (Logos spermatikos), while Christians know the whole Logos incarnate.",
        repliesToExternal: ["Pagan philosophers", "Trypho (Jewish dialogue)"],
        repliesTo: [
          {
            id: "theo-john",
            note: "Expands John's Logos prologue to claim all philosophical truth as Christ's scattered seeds.",
          },
        ],
      },
      {
        id: "theo-marcion",
        title: "Antitheses (Marcionite Canon)",
        author: "Marcion of Sinope",
        year: "c. 144",
        era: "early-church",
        tradition: "foundations",
        tagline: "Rejects the Old Testament God as wrathful and keeps only Luke and Paul — forcing the biblical canon.",
        summary:
          "Contrasts the strict, judging Creator God of the Hebrew Bible against the merciful Father revealed by Jesus. By purging the Old Testament and shrinking Scripture to an edited Luke and ten Pauline letters, Marcion forced the Church to define its official canon.",
        repliesTo: [
          {
            id: "theo-paul",
            note: "Radicalizes Paul's Law-versus-Grace contrast into an irreconcilable split between two gods.",
          },
          {
            id: "theo-gospels",
            note: "Keeps only one Gospel, a shortened Luke, because the others tie Jesus too closely to the Jewish scriptures.",
          },
        ],
      },
      {
        id: "theo-irenaeus",
        title: "Against Heresies (Adversus Haereses)",
        author: "Irenaeus of Lyons",
        year: "c. 180",
        era: "early-church",
        tradition: "foundations",
        tagline: "One God created and redeemed the world; Christ recapitulates humanity via apostolic succession.",
        summary:
          "Replies to Gnostic dualism and Marcion's rejection of creation. Proves the Creator of Genesis and the Father of Jesus are the same good God, explains salvation as Christ 'recapitulating' every stage of human life, and anchors truth in public apostolic succession.",
        repliesToExternal: ["Gnosticism"],
        repliesTo: [
          {
            id: "theo-marcion",
            note: "Refutes Marcion's two-god split by uniting Old and New Testaments into one economy of salvation.",
          },
          {
            id: "theo-ignatius",
            note: "Develops episcopal succession from the apostles as the public safeguard of true teaching.",
          },
          {
            id: "theo-paul",
            note: "Adapts Paul's Second Adam theology into 'recapitulation' (anakephalaiōsis).",
          },
          {
            id: "theo-gospels",
            note: "Defends exactly four Gospels, no more and no fewer, against groups that used one or many.",
          },
          {
            id: "theo-john",
            note: "Builds on John's Word made flesh: the maker of the world is the one who enters it.",
          },
        ],
      },
      {
        id: "theo-tertullian",
        title: "Prescription Against Heretics & Against Praxeas",
        author: "Tertullian",
        year: "c. 200 – 215",
        era: "early-church",
        tradition: "catholic",
        tagline: "'What has Athens to do with Jerusalem?' — coins the Latin terms Trinitas and persona.",
        summary:
          "Replies sharply to Marcion and philosophical speculation in theology. Rejects blending Scripture with Stoic or Platonic dialectics ('What has Athens to do with Jerusalem?'), while crafting foundational Latin Trinitarian vocabulary: one substantia in three personae (Trinitas).",
        repliesTo: [
          {
            id: "theo-marcion",
            note: "Five-book demolition of Marcion defending the goodness of creation and the Old Testament.",
          },
          {
            id: "theo-justin",
            note: "Rejects Justin's warm bridge between Greek philosophy (Athens) and biblical faith (Jerusalem).",
          },
          {
            id: "theo-irenaeus",
            kind: "borrowing",
            note: "Draws on Irenaeus for his picture of the Gnostic schools and for the appeal to churches founded by apostles.",
          },
        ],
      },
      {
        id: "theo-clement-origen",
        title: "Stromata & On First Principles (De Principiis)",
        author: "Clement of Alexandria & Origen",
        year: "c. 195 – 250",
        era: "early-church",
        tradition: "orthodox",
        tagline: "Philosophy prepares for faith; allegorical Scripture and hope for universal restoration (apokatastasis).",
        summary:
          "Gives the opposite answer to Tertullian: Greek philosophy was a God-given tutor leading Greeks to Christ just as the Law led Israel. Origen pioneers systematic theology and three-level allegorical exegesis, speculating that all souls (even the devil) might finally be restored (apokatastasis).",
        repliesTo: [
          {
            id: "theo-tertullian",
            note: "Defends philosophical inquiry as handmaid to faith against Tertullian's anti-Athens polemic.",
          },
          {
            id: "theo-justin",
            note: "Builds the Alexandrian school on Justin's Logos theology and allegorical reading of Scripture.",
          },
          {
            id: "theo-paul",
            note: "Origen's hope that all will be restored rests on Paul's words that God will be 'all in all' (1 Corinthians 15:28).",
          },
          {
            id: "theo-marcion",
            note: "Origen argues against Marcion that the just God and the good God are one and the same.",
          },
        ],
      },

      // 3. The Great Councils (7)
      {
        id: "theo-arius",
        title: "Thalia ('There Was When He Was Not')",
        author: "Arius",
        year: "c. 318",
        era: "councils",
        tradition: "foundations",
        tagline: "The Son is the supreme creature made by the Father — 'there was when He was not.'",
        summary:
          "Protecting strict monotheism and divine transcendence, Arius argues that if the Father begot the Son, the Son had a beginning and was created out of nothing as the first, highest instrument of creation—not co-eternal or fully equal to God.",
        repliesTo: [
          {
            id: "theo-clement-origen",
            note: "Pushes Origen's subordination of the Son to the Father to the conclusion that the Son is a creature.",
          },
        ],
      },
      {
        id: "theo-nicaea",
        title: "Council of Nicaea & On the Incarnation",
        author: "Athanasius & First Council of Nicaea",
        year: "325",
        era: "councils",
        tradition: "foundations",
        tagline: "The Son is homoousios ('of one substance') with the Father — only God can save.",
        summary:
          "Replies decisively to Arius at the first ecumenical council. Declares the Son is 'begotten, not made, of the same substance (homoousios) as the Father.' Athanasius argues throughout exile that no creature can unite fallen humanity to God.",
        repliesTo: [
          {
            id: "theo-arius",
            note: "Condemns Arianism and defines the Son as homoousios ('same substance') with the Father.",
          },
          {
            id: "theo-john",
            note: "Reads the Son's equality with the Father out of John's 'the Word was God'.",
          },
          {
            id: "theo-irenaeus",
            kind: "inheritance",
            note: "Athanasius's claim that God became human so that humans might share God's life echoes Irenaeus.",
          },
        ],
      },
      {
        id: "theo-cappadocians",
        title: "Cappadocian Synthesis & Council of Constantinople",
        author: "Basil, Gregory of Nyssa, Gregory of Nazianzus & Constantinople I",
        year: "360 – 381",
        era: "councils",
        tradition: "orthodox",
        tagline: "One essence (ousia) in three persons (hypostases), and the Holy Spirit is fully God.",
        summary:
          "Completes Nicaea by clarifying the exact grammar of the Trinity—distinguishing one divine ousia (essence) from three distinct hypostases (persons)—and defending the full divinity of the Holy Spirit against the Pneumatomachi at Constantinople (381).",
        repliesTo: [
          {
            id: "theo-nicaea",
            note: "Refines Nicaea's homoousios to guard against modalism and affirms the Spirit's full deity.",
          },
          {
            id: "theo-arius",
            note: "Defeats late neo-Arian arguments (Eunomius) on divine incomprehensibility.",
          },
          {
            id: "theo-clement-origen",
            kind: "inheritance",
            note: "Basil and Gregory of Nazianzus are credited with an anthology of Origen, and Gregory of Nyssa kept his hope for universal restoration.",
          },
        ],
      },
      {
        id: "theo-nestorius",
        title: "Christotokos Controversy",
        author: "Nestorius",
        year: "428",
        era: "councils",
        tradition: "foundations",
        tagline: "Mary is 'Mother of Christ' (Christotokos), not 'Mother of God' (Theotokos).",
        summary:
          "Trying to protect God's transcendence from suffering and birth, Patriarch Nestorius objects to calling Mary Theotokos ('God-bearer'). Critics charged that separating what happened to Jesus's humanity from the divine Logos split Christ into two distinct persons.",
        repliesTo: [
          {
            id: "theo-cappadocians",
            note: "Attempts to keep Christ's divine and human predicates strictly apart after Trinitarian orthodoxy.",
          },
        ],
      },
      {
        id: "theo-ephesus",
        title: "Council of Ephesus (Mary as Theotokos)",
        author: "Cyril of Alexandria & Council of Ephesus",
        year: "431",
        era: "councils",
        tradition: "foundations",
        tagline: "Christ is one united subject (person), so Mary is truly Theotokos — God-bearer.",
        summary:
          "Replies to Nestorius: if the baby born of Mary was not personally identical with the eternal Son of God, then the Incarnation never truly happened. Confirms Mary as Theotokos to safeguard the single personal unity of Christ.",
        repliesTo: [
          {
            id: "theo-nestorius",
            note: "Condemns Nestorius's division of Christ and affirms the hypostatic unity of the Word made flesh.",
          },
          {
            id: "theo-nicaea",
            note: "The council measured Cyril's and Nestorius's letters against the creed of Nicaea.",
          },
        ],
      },
      {
        id: "theo-eutyches",
        title: "Monophysitism (One Absorbed Nature)",
        author: "Eutyches",
        year: "448",
        era: "councils",
        tradition: "foundations",
        tagline: "Overcorrects against Nestorius: after the union, Christ has only one divine-dominated nature.",
        summary:
          "In zeal against Nestorius's two-person split, the monk Eutyches swings to the opposite extreme: Christ's humanity was absorbed into his divinity like a drop of honey in the sea, leaving only one nature.",
        repliesTo: [
          {
            id: "theo-nestorius",
            note: "Overreacts against Nestorian separation by collapsing humanity into divinity.",
          },
          {
            id: "theo-ephesus",
            note: "Pushes Cyril's 'one incarnate nature' formula beyond its orthodox intent.",
          },
        ],
      },
      {
        id: "theo-chalcedon",
        title: "Leo's Tome & Council of Chalcedon",
        author: "Pope Leo I & Council of Chalcedon",
        year: "451",
        era: "councils",
        tradition: "foundations",
        tagline: "One person in two natures — 'without confusion, without change, without division, without separation.'",
        summary:
          "Replies simultaneously to Eutyches (with 'without confusion or change') and to Nestorius (with 'without division or separation'). Defines classical Christology—yet triggered the first lasting schism as Oriental Orthodox churches (Coptic, Armenian, Ethiopian, Syriac) rejected Chalcedon.",
        repliesTo: [
          {
            id: "theo-eutyches",
            note: "Rejects Eutychian absorption: Christ's human and divine natures remain unconfused and unchanged.",
          },
          {
            id: "theo-nestorius",
            note: "Rejects Nestorian division: the two natures concur in one person without separation.",
          },
          {
            id: "theo-ephesus",
            note: "Reaffirms Ephesus's Theotokos and single-person unity alongside Leo's Tome.",
          },
          {
            id: "theo-nicaea",
            note: "Opens its definition by confirming the creed of Nicaea.",
          },
        ],
      },

      // 4. Augustine & The West (2)
      {
        id: "theo-pelagius",
        title: "On Nature, Letter to Demetrias & Commentary on Paul",
        author: "Pelagius",
        year: "c. 405 – 418",
        era: "augustine-west",
        tradition: "foundations",
        tagline: "God would not command what people cannot do: everyone is able to choose the good.",
        summary:
          "A British teacher of the ascetic life in Rome, Pelagius feared that talk of human weakness excused lazy Christians. He held that Adam's sin harmed others by bad example, not by inheritance, and that God's grace lies above all in free will, the law and the example of Christ. Condemned in 418, he is known partly from his letter to the young nun Demetrias and partly from quotations by Augustine, his chief opponent.",
        repliesTo: [
          {
            id: "theo-paul",
            note: "His commentary on Paul's letters reads Romans 5 as saying that people follow Adam by imitating him.",
          },
          {
            id: "theo-clement-origen",
            kind: "borrowing",
            note: "Used Origen's commentary on Romans in Rufinus's Latin, with its stress on free choice.",
          },
        ],
        repliesToExternal: ["Manichaean belief that evil belongs to human nature"],
      },
      {
        id: "theo-augustine-pelagius",
        title: "Grace, Original Sin & Predestination (vs. Pelagius)",
        author: "Augustine of Hippo",
        year: "412 – 430",
        era: "augustine-west",
        tradition: "catholic",
        tagline: "Original sin wounds the will; only sovereign grace saves — shaping Catholicism, Luther, and Calvin.",
        summary:
          "Replies to Pelagius, a British monk who argued humans retain natural ability to choose good and avoid sin without special inward grace. Augustine counters with inherited original sin and sovereign predestining grace—setting the agenda for all later Western soteriology.",
        repliesTo: [
          {
            id: "theo-pelagius",
            note: "Answers his On Nature almost line by line: the will is wounded and needs grace even to begin to choose the good.",
          },
          {
            id: "theo-paul",
            note: "Expounds Romans 5 and 9 to ground total dependence on divine grace and predestination.",
            cross: false,
          },
          {
            id: "theo-tertullian",
            kind: "development",
            note: "Develops an older North African idea, found in Tertullian, that the soul inherits a fault from Adam.",
          },
        ],
      },
      {
        id: "theo-augustine-donatists",
        title: "On Baptism & Sacramental Efficacy (vs. Donatists)",
        author: "Augustine of Hippo",
        year: "400 – 411",
        era: "augustine-west",
        tradition: "catholic",
        tagline: "Sacraments work because Christ administers them, not because the priest is morally pure.",
        summary:
          "Replies to North African Donatists who insisted baptisms and ordinations performed by morally compromised clergy were void. Augustine establishes that Christ is the true minister of the sacraments—protecting the Church from endless purist schisms.",
        repliesToExternal: ["Donatism"],
        repliesTo: [
          {
            id: "theo-ignatius",
            note: "Preserves visible Catholic church unity and sacramental order against rigorist schism.",
            cross: false,
          },
        ],
      },

      // 5. The East (5)
      {
        id: "theo-pseudo-dionysius",
        title: "Mystical Theology & Celestial Hierarchy",
        author: "Pseudo-Dionysius the Areopagite",
        year: "c. 500",
        era: "east",
        universalEra: "classical-late",
        tradition: "orthodox",
        tagline: "Apophatic (negative) theology: God surpasses every name, concept, and being.",
        summary:
          "Synthesizes late Neoplatonism (Proclus) with Christian liturgy. Teaches both affirmative naming and higher apophatic 'unknowing'—stripping away every creaturely concept to enter the dazzling darkness of God beyond being—plus cosmic angelic hierarchies.",
        repliesTo: [
          {
            id: "theo-cappadocians",
            note: "Extends Gregory of Nyssa's divine darkness mysticism into systematic apophatic theology.",
            cross: false,
          },
        ],
      },
      {
        id: "theo-benedict-rule",
        title: "The Rule of Saint Benedict",
        author: "Benedict of Nursia",
        year: "c. 530 – 550",
        era: "east",
        universalEra: "early-medieval",
        tradition: "catholic",
        tagline: "A little rule for beginners: pray, work, read, obey, and receive every guest as Christ.",
        summary: "Its seventy-three short chapters balance common prayer with manual work and allow for human weakness. Carolingian reformers made it the standard of Western monasteries.",
        repliesTo: [
          {
            id: "theo-augustine-pelagius",
            kind: "inheritance",
            note: "Speaks of every good work as the gift of grace, in the line of Augustine, while still asking for steady effort.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The anonymous Rule of the Master",
          "The monastic rules of Basil and the writings of John Cassian"
        ]
      },
      {
        id: "theo-gregory-pastoral",
        title: "Pastoral Rule (Regula pastoralis)",
        author: "Gregory the Great",
        year: "c. 590",
        era: "east",
        universalEra: "early-medieval",
        tradition: "catholic",
        tagline: "The care of souls is the art of arts: say different things to the rich and the poor, the bold and the shy.",
        summary: "Written when Gregory became pope, the book warns people who seek office and lists dozens of character types with advice for each. King Alfred had it translated into Old English for his bishops.",
        repliesTo: [
          {
            id: "theo-cappadocians",
            note: "Takes the phrase and much of the plan from Gregory of Nazianzus's defence of his flight from the priesthood.",
            cross: false
          },
          {
            id: "theo-benedict-rule",
            note: "Gregory had been a monk and wrote the only early life of Benedict; both ask the superior to suit his correction to the person.",
            cross: false
          }
        ]
      },
      {
        id: "theo-maximus",
        title: "Ambigua & Two Wills of Christ (Theosis)",
        author: "Maximus the Confessor",
        year: "c. 640 – 662",
        era: "east",
        universalEra: "early-medieval",
        tradition: "orthodox",
        tagline: "Against Monothelitism: Christ has both human and divine wills; God became human for our deification (theosis).",
        summary:
          "Replies to imperial Monothelitism (the compromise claim that Christ had only one will), suffering mutilation and exile. Argues a real human nature requires a real human will freely aligned with the divine will in Gethsemane—and frames salvation as cosmic theosis.",
        repliesToExternal: ["Monothelitism"],
        repliesTo: [
          {
            id: "theo-chalcedon",
            note: "Defends Chalcedon's 'two natures' by insisting each nature possesses its own real will and energy.",
            cross: false,
          },
          {
            id: "theo-pseudo-dionysius",
            note: "Integrates Dionysian mysticism and cosmic return into Chalcedonian Christology.",
          },
          {
            id: "theo-clement-origen",
            kind: "development",
            note: "Corrects the Origenist story of souls falling from an original rest: movement towards God is how creatures were made.",
          },
          {
            id: "theo-cappadocians",
            note: "The Ambigua explain difficult passages, most of them from Gregory of Nazianzus.",
          },
        ],
      },
      {
        id: "theo-john-damascus",
        title: "Three Treatises on the Divine Images (Nicaea II)",
        author: "John of Damascus",
        year: "c. 730 / 787",
        era: "east",
        universalEra: "early-medieval",
        tradition: "orthodox",
        tagline: "Because God became visible matter in Christ, icons may be painted and venerated.",
        summary:
          "Replies to Byzantine Iconoclast emperors who banned religious images as idolatry. John distinguishes worship owed to God alone (latreia) from honor (proskynēsis) shown to icons, arguing that banning icons denies the physical reality of the Incarnation—vindicated at Nicaea II (787).",
        repliesToExternal: ["Byzantine Iconoclasm"],
        repliesTo: [
          {
            id: "theo-maximus",
            note: "Applies Maximus's cosmic affirmation of matter and Christ's humanity to defend sacred icons.",
          },
          {
            id: "theo-chalcedon",
            note: "Grounds the depictability of Christ in his true visible human nature.",
            cross: false,
          },
          {
            id: "theo-cappadocians",
            kind: "borrowing",
            note: "Quotes Basil's rule that the honour paid to an image passes to the one it shows.",
          },
          {
            id: "theo-pseudo-dionysius",
            kind: "borrowing",
            note: "Uses Dionysius's idea that visible things lead the mind to what cannot be seen.",
          },
        ],
      },
      {
        id: "theo-great-schism",
        title: "The Great Schism (Filioque & Papal Primacy)",
        author: "Eastern & Western Churches",
        year: "1054",
        era: "east",
        tradition: "orthodox",
        tagline: "East and West divide over universal papal jurisdiction and the Western 'filioque' addition.",
        summary:
          "Mutual excommunications in 1054 crystallize centuries of estrangement between Rome and Constantinople. Key theological flashpoints: Rome's unilateral insertion of 'and from the Son' (filioque) into the Nicene Creed and competing visions of papal supremacy vs. conciliar pentarchy.",
        repliesTo: [
          {
            id: "theo-cappadocians",
            note: "Eastern theologians defend the Creed of Constantinople (381) and the Father as sole source of the Spirit.",
            cross: false,
          },
          {
            id: "theo-chalcedon",
            note: "Chalcedon had given Constantinople privileges equal to Rome's, which Rome never accepted; the quarrel over rank began there.",
          },
        ],
      },
      {
        id: "theo-palamas",
        title: "Triads in Defense of the Holy Hesychasts",
        author: "Gregory Palamas",
        year: "c. 1338 – 1351",
        era: "east",
        tradition: "orthodox",
        tagline: "God's essence is unknowable, yet his uncreated energies are truly experienced in prayer.",
        summary:
          "Replies to Barlaam of Calabria's scholastic rationalism, which mocked Mount Athos monks' claim to experience the uncreated Light of Tabor. Palamas distinguishes God's transcendent essence (ousia) from his uncreated energies (energeiai)—becoming the doctrinal pillar of Orthodox mysticism.",
        repliesToExternal: ["Barlaam of Calabria"],
        repliesTo: [
          {
            id: "theo-pseudo-dionysius",
            note: "Reconciles apophatic unknowability of God's essence with real experiential communion in energies.",
            cross: false,
          },
          {
            id: "theo-maximus",
            note: "Builds theosis directly on Maximus's theology of uncreated divine grace.",
          },
          {
            id: "theo-cappadocians",
            kind: "development",
            note: "Takes from Basil and his circle the distinction between God's unknowable essence and his activities.",
          },
        ],
      },

      // 6. Medieval Scholasticism (7)
      {
        id: "theo-anselm",
        title: "Cur Deus Homo (Why God Became Human)",
        author: "Anselm of Canterbury",
        year: "1098",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "Satisfaction theory of atonement: Christ's death restores God's offended honor, not a ransom to the devil.",
        summary:
          "Replies to the patristic 'ransom to the devil' motif. Argues that sin robs God of due honor; only a human owes satisfaction, yet only God can render infinite restitution—so only the God-man Christ can make satisfaction.",
        repliesToExternal: ["Patristic 'ransom to the devil' theory"],
        repliesTo: [
          {
            id: "theo-augustine-pelagius",
            note: "Applies Augustine's gravity of sin and grace inside rational scholastic argument.",
            cross: false,
          },
          {
            id: "theo-chalcedon",
            note: "His argument needs what Chalcedon defined: one person who is fully God and fully human.",
          },
          {
            id: "theo-nicaea",
            kind: "parallel",
            note: "Asks again the question of Athanasius's On the Incarnation, why God became human, and gives a different answer.",
          },
        ],
      },
      {
        id: "theo-abelard",
        title: "Commentary on Romans (Moral Influence Atonement)",
        author: "Peter Abelard",
        year: "c. 1135",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "The cross saves not by legal satisfaction, but by kindling answering love in us.",
        summary:
          "Replies to Anselm's honor-satisfaction account (asking why a loving God needed innocent blood to forgive). Argues the cross displays divine love so vividly that it awakens responsive love and transforms sinners—provoking Bernard of Clairvaux to seek his condemnation.",
        repliesTo: [
          {
            id: "theo-anselm",
            note: "Rejects Anselm's legalistic satisfaction in favor of Christ's cross transforming human hearts to love.",
          },
          {
            id: "theo-paul",
            note: "His account of the cross appears in his commentary on Romans.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Bernard of Clairvaux charged him with reviving Pelagius's error, the one Augustine had fought.",
          },
        ],
      },
      {
        id: "theo-bernard",
        title: "On Loving God & Sermons on the Song of Songs",
        author: "Bernard of Clairvaux",
        year: "c. 1128 – 1153",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "The reason for loving God is God himself, and the way to love him is without measure.",
        summary:
          "The most famous Cistercian abbot of his age describes four steps of love, from loving oneself for one's own sake to loving oneself only for God's sake. His sermons read the Song of Songs as the love between Christ and the soul. Distrusting the new schools, he led the attack on Abelard that ended in condemnation at Sens in 1141.",
        repliesTo: [
          {
            id: "theo-abelard",
            note: "Accused Abelard of measuring the mysteries of faith by human reason and of making the cross only an example of love.",
          },
          {
            id: "theo-benedict-rule",
            kind: "inheritance",
            note: "The Cistercians wanted to keep Benedict's Rule strictly again, and Bernard made their reform famous.",
          },
          {
            id: "theo-clement-origen",
            kind: "inheritance",
            note: "His sermons follow Origen in reading the Song of Songs as the love of Christ and the soul.",
          },
          {
            id: "theo-augustine-pelagius",
            kind: "inheritance",
            note: "On Grace and Free Choice follows Augustine: grace does the work, and free choice consents.",
          },
        ],
      },
      {
        id: "theo-lombard",
        title: "Four Books of Sentences",
        author: "Peter Lombard",
        year: "c. 1150",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "Systematizes patristic authorities into the textbook every medieval theologian commented on.",
        summary:
          "Gathers competing opinions from Augustine and the Church Fathers on God, creation, Christ, and the seven sacraments, resolving contradictions through dialectical questions. Became the universal theology textbook of medieval universities.",
        repliesTo: [
          {
            id: "theo-bernard",
            note: "Bernard's letter of recommendation helped Lombard begin his studies in Paris.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Organizes Augustinian and patristic doctrine into a systematic university curriculum.",
            cross: false,
          },
          {
            id: "theo-abelard",
            note: "Adapts Abelard's Sic et Non method of juxtaposing patristic authorities to reconcile them.",
          },
          {
            id: "theo-john-damascus",
            kind: "borrowing",
            note: "One of the first Latin theologians to use John's summary of the faith, newly translated.",
          },
        ],
      },
      {
        id: "theo-aquinas",
        title: "Summa Theologiae",
        author: "Thomas Aquinas",
        year: "1265 – 1274",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "Combines Aristotle and Augustine: grace does not destroy nature, it perfects it.",
        summary:
          "Surpasses Lombard's Sentences with an architectonic synthesis of Aristotelian reason and Augustinian revelation. Establishes the Catholic standard: faith and reason never truly conflict, and supernatural grace elevates rather than abolishes created nature.",
        repliesTo: [
          {
            id: "theo-john-damascus",
            note: "Aquinas cites John's summary of the faith often, in Burgundio's Latin translation."
          },
          {
            id: "theo-lombard",
            note: "Replaces the loose topical order of Lombard's Sentences with an exit-and-return theological architecture.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Preserves Augustine's primacy of grace while affirming real secondary creaturely freedom.",
            cross: true,
          },
          {
            id: "theo-bonaventure",
            note: "Gives Aristotle a much larger role than his Paris colleague Bonaventure, who kept to Augustinian illumination and love.",
          },
          {
            id: "theo-pseudo-dionysius",
            kind: "borrowing",
            note: "Quotes Dionysius very often, and wrote a commentary on his Divine Names.",
          },
          {
            id: "theo-anselm",
            kind: "development",
            note: "Accepts that Christ made satisfaction for sin, but calls it fitting, not the only way God could have saved.",
          },
        ],
      },
      {
        id: "theo-bonaventure",
        title: "The Soul's Journey into God (Itinerarium Mentis in Deum)",
        author: "Bonaventure",
        year: "1259",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "Franciscan reply to Aristotelianism: return to Augustine and contemplative ascent into God.",
        summary:
          "Contemporary with Aquinas, the Franciscan master resists letting Aristotelian naturalism overshadow Augustine and Francis of Assisi. Maps a six-stage mystical pilgrimage through creation and the soul up to ecstatic union with the crucified Christ.",
        repliesTo: [
          {
            id: "theo-bernard",
            kind: "inheritance",
            note: "Takes up Bernard's teaching that love goes further into God than knowledge.",
          },
          {
            id: "theo-pseudo-dionysius",
            note: "Culminates the soul's ascent in Dionysian mystical darkness and ecstatic love.",
            cross: false,
          },
          { id: "theo-lombard", note: "Made his name with a large commentary on Lombard's Sentences." },
          { id: "theo-augustine-pelagius", kind: "inheritance", note: "Keeps Augustine as his chief guide, above all on the inner light by which the mind knows truth." },
        ],
      },
      {
        id: "theo-eckhart",
        title: "German Sermons & Parisian Questions",
        author: "Meister Eckhart",
        year: "c. 1300 – 1327",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "Pushes negative theology to the limit: the 'ground' (Grund) of the soul is one with God's ground.",
        summary:
          "Takes apophatic mysticism beyond Scholastic caution: by radical detachment (Gelassenheit), the 'spark' or 'ground' of the soul gives birth to the Son and is indistinguishable from the Godhead's own ground—prompting papal condemnation of 28 propositions after his death.",
        repliesTo: [
          {
            id: "theo-pseudo-dionysius",
            note: "Radicalizes Dionysian apophaticism into identity between the detached soul-ground and the Godhead.",
            cross: false,
          },
          {
            id: "theo-aquinas",
            note: "Inverts Thomistic analogy of being in his Parisian Questions ('God is intellect before being').",
          },
        ],
      },
      {
        id: "theo-julian",
        title: "Revelations of Divine Love",
        author: "Julian of Norwich",
        year: "c. 1373 – 1395",
        era: "medieval-scholastic",
        tradition: "catholic",
        tagline: "'All shall be well': in God there is no wrath, only love.",
        summary:
          "In 1373, gravely ill at thirty, Julian saw sixteen visions of the crucified Christ, and spent some twenty years working out their meaning while living enclosed beside a church in Norwich. She sees no anger in God, calls Christ our mother, and asks how all can be well if some are lost, leaving the answer to God. Hers is the earliest surviving book in English known to be by a woman.",
        repliesTo: [
          {
            id: "theo-anselm",
            kind: "parallel",
            note: "Christ as mother also appears in a prayer by Anselm; Julian makes it part of her teaching on the Trinity.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Accepts what the church teaches on sin, yet says she saw no blame or wrath in God.",
          },
          {
            id: "theo-clement-origen",
            kind: "parallel",
            note: "Her 'all shall be well' stands near Origen's hope for all, though she never claims to know that all are saved.",
          },
        ],
        repliesToExternal: ["The Black Death and the preaching of judgement"],
      },
      {
        id: "theo-wycliffe-hus",
        title: "On the Truth of Sacred Scripture & De Ecclesia",
        author: "John Wycliffe & Jan Hus",
        year: "1378 – 1415",
        era: "medieval-scholastic",
        tradition: "protestant",
        tagline: "Forerunners of the Reformation: Scripture alone holds supreme authority against papal corruption.",
        summary:
          "Replies to the Avignon papacy, Papal Schism, and clerical wealth. Wycliffe translates the Bible into English and insists the true Church is the invisible body of the elect; Jan Hus preaches reform in Bohemia until burned at the Council of Constance (1415).",
        repliesToExternal: ["Late medieval papal corruption"],
        repliesTo: [
          {
            id: "theo-augustine-pelagius",
            note: "Appeals to Augustine's theology of the invisible predestined Church against corrupt hierarchy.",
            cross: false,
          },
          {
            id: "theo-aquinas",
            note: "Challenges Scholastic papalism and transubstantiation with direct scriptural authority.",
          },
          {
            id: "theo-augustine-donatists",
            note: "Critics said that denying authority to sinful clergy revived the Donatist error Augustine had answered.",
          },
        ],
      },

      // 7. Reformation & Counter-Reformation (12)
      {
        id: "theo-erasmus",
        title: "Novum Instrumentum (Greek New Testament) & Praise of Folly",
        author: "Desiderius Erasmus",
        year: "1511 / 1516",
        era: "reformation",
        tradition: "catholic",
        tagline: "Ad fontes ('back to the sources'): critical Greek New Testament and satire of clerical corruption.",
        summary:
          "Brings out the first Greek New Testament to be published in print, alongside a fresh Latin translation—exposing Vulgate errors like 'do penance' vs. 'repent'—and mocks Scholastic hair-splitting and corrupt friars, while remaining loyal to Catholic unity.",
        repliesTo: [
          {
            id: "theo-lombard",
            note: "Urges abandoning barren Scholastic commentaries to return directly to Scripture and the Church Fathers.",
            cross: false,
          },
          {
            id: "theo-clement-origen",
            kind: "reception",
            note: "Edited the Church Fathers and prized Origen's reading of scripture, often above Augustine's.",
          },
        ],
      },
      {
        id: "theo-luther",
        title: "95 Theses & Freedom of a Christian",
        author: "Martin Luther",
        year: "1517 – 1520",
        era: "reformation",
        tradition: "protestant",
        tagline: "Sola fide, sola gratia, sola scriptura — justification by faith alone, not indulgences or merit.",
        summary:
          "Replies to Tetzel's indulgence sales and late-medieval theology of earning grace. Returning to Paul and Augustine, Luther proclaims that sinners are declared righteous solely by trusting Christ's promise (sola fide, sola gratia), tested by Scripture alone (sola scriptura).",
        repliesTo: [
          {
            id: "theo-bernard",
            kind: "reception",
            note: "Often quotes Bernard with praise, above all on trusting that Christ died for me.",
          },
          {
            id: "theo-erasmus",
            note: "Uses Erasmus's Greek New Testament ('metanoeite' = repent) to ignite the 95 Theses.",
          },
          {
            id: "theo-wycliffe-hus",
            note: "Defends condemned teachings of Jan Hus at the Leipzig Debate (1519) on Scripture over councils.",
          },
          {
            id: "theo-paul",
            note: "Rediscovers Romans 1:17 ('the righteous shall live by faith') as the breakthrough of the Reformation.",
            cross: true,
          },
          {
            id: "theo-augustine-pelagius",
            note: "Revives Augustinian monergistic grace against late-medieval semi-Pelagian merit.",
            cross: true,
          },
          {
            id: "theo-lombard",
            note: "Began, as every theologian did, by lecturing on Lombard's Sentences, then turned against the school theology built on them.",
          },
        ],
      },
      {
        id: "theo-erasmus-luther",
        title: "On Free Will (1524) vs. Bondage of the Will (1525)",
        author: "Erasmus vs. Martin Luther",
        year: "1524 – 1525",
        era: "reformation",
        tradition: "protestant",
        tagline: "A direct duel: Erasmus defends human cooperation with grace; Luther insists the fallen will is bound.",
        summary:
          "The defining theological exchange of the Reformation. Erasmus argues that Scripture's moral commands imply humans can freely cooperate with grace; Luther replies in Bondage of the Will that apart from God's liberating Spirit, the human will is enslaved to self and sin.",
        repliesTo: [
          {
            id: "theo-erasmus",
            note: "Erasmus targets Luther's determinism on human responsibility; Luther replies line by line.",
          },
          {
            id: "theo-luther",
            note: "Luther calls Bondage of the Will the centerpiece of his theology against synergistic free will.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Luther claims Augustine's teaching on grace as his own; Erasmus tries to avoid both Pelagius and strict necessity.",
          },
          {
            id: "theo-clement-origen",
            kind: "borrowing",
            note: "Erasmus leans on Origen to explain how God could harden Pharaoh's heart and leave him free.",
          },
        ],
      },
      {
        id: "theo-zwingli",
        title: "Commentary on True and False Religion (Marburg Colloquy)",
        author: "Huldrych Zwingli",
        year: "1525 / 1529",
        era: "reformation",
        tradition: "protestant",
        tagline: "Replies to Luther on the Eucharist: the bread and wine signify Christ's body symbolically.",
        summary:
          "Leads the Swiss Reformation in Zurich and clashes with Luther at the Marburg Colloquy (1529). Agreeing on 14 of 15 articles, they split permanently over the Lord's Supper: Luther insists on Christ's real bodily presence, while Zwingli reads 'This is my body' as 'This signifies my body.'",
        repliesTo: [
          {
            id: "theo-luther",
            note: "Rejects Luther's real bodily presence in the Eucharist in favor of spiritual memorialism.",
          },
          {
            id: "theo-erasmus",
            kind: "inheritance",
            note: "Learned from Erasmus's Greek New Testament and his stress on the spirit over outward things.",
          },
        ],
      },
      {
        id: "theo-anabaptists",
        title: "Schleitheim Confession (Radical Reformation)",
        author: "The Anabaptists (Grebel, Sattler & Menno Simons)",
        year: "1527",
        era: "reformation",
        tradition: "protestant",
        tagline: "Luther and Zwingli stopped halfway: adult believers' baptism, pacifism, and separation from the state.",
        summary:
          "Replies to Magisterial Reformers for preserving infant baptism and state-enforced churches. Insists on voluntary adult believers' baptism, refusal of the sword and oaths, and gathered discipleship outside state coercion—giving rise to Mennonites and Amish.",
        repliesTo: [
          {
            id: "theo-zwingli",
            note: "Breaks with Zwingli in Zurich over infant baptism and Zurich city-council control of reform.",
          },
          {
            id: "theo-luther",
            note: "Critiques Luther's retention of state-church Christendom and coercive magistracy.",
          },
          {
            id: "theo-augustine-donatists",
            kind: "parallel",
            note: "Opponents compared their demand for a pure, separate church with the Donatists.",
          },
        ],
      },
      {
        id: "theo-calvin",
        title: "Institutes of the Christian Religion",
        author: "John Calvin",
        year: "1536 – 1559",
        era: "reformation",
        tradition: "protestant",
        tagline: "Systematizes Reformed theology around God's absolute sovereignty and double predestination.",
        summary:
          "Organizes second-generation Protestant theology with unmatched clarity. Centers every doctrine—creation, providence, election, the spiritual presence in the Eucharist, and church discipline—on the absolute majesty and sovereignty of God.",
        repliesTo: [
          {
            id: "theo-bernard",
            kind: "reception",
            note: "Quotes Bernard often in the Institutes, on grace and the bound will.",
          },
          {
            id: "theo-luther",
            note: "Systematizes Lutheran justification while reshaping ecclesiology and Eucharistic theology.",
          },
          {
            id: "theo-zwingli",
            note: "Mediates between Luther and Zwingli with a real spiritual feeding on Christ by the Spirit.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Pushes Augustinian election into explicit double predestination.",
            cross: true,
          },
          {
            id: "theo-anselm",
            kind: "development",
            note: "Turns Anselm's payment of honour into punishment: Christ bears the sentence sinners deserved.",
          },
          {
            id: "theo-anabaptists",
            note: "Defends infant baptism and civil government against them; the first Institutes set out to show that not all reformers were rebels.",
          },
        ],
      },
      {
        id: "theo-trent",
        title: "Council of Trent (Decrees on Justification & Sacraments)",
        author: "Council of Trent",
        year: "1545 – 1563",
        era: "reformation",
        tradition: "catholic",
        tagline: "Catholic reply to the Reformation: justification by faith and works, Scripture and Tradition, seven sacraments.",
        summary:
          "Defines Counter-Reformation Catholicism against Protestantism. Affirms that justifying grace genuinely transforms the sinner inwardly (faith active in love and good works), places Apostolic Tradition alongside Scripture, and codifies the seven sacraments.",
        repliesTo: [
          {
            id: "theo-luther",
            note: "Condemns 'faith alone' without inner renewal and affirms cooperation with grace.",
          },
          {
            id: "theo-calvin",
            note: "Rejects unconditional predestination and Protestant reductions of the sacraments.",
          },
          {
            id: "theo-aquinas",
            note: "Reaffirms Thomistic theology of grace perfecting nature and sacramental causality.",
            cross: true,
          },
          {
            id: "theo-zwingli",
            note: "Condemns the view that Christ is in the sacrament only as in a sign.",
          },
          {
            id: "theo-lombard",
            kind: "development",
            note: "Makes binding the list of seven sacraments that Lombard's Sentences had made standard.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Repeats Augustine's rule that no one turns to God without grace, while insisting the will consents.",
          },
        ],
      },
      {
        id: "theo-catholic-renewal",
        title: "Spiritual Exercises, Interior Castle & Dark Night of the Soul",
        author: "Ignatius of Loyola, Teresa of Ávila & John of the Cross",
        year: "1548 – 1585",
        era: "reformation",
        tradition: "catholic",
        tagline: "Catholic renewal in global mission and deep contemplative mysticism ('dark night of the soul').",
        summary:
          "Embodies the inner spiritual vitality of Catholic renewal: Ignatius's Jesuits pioneer disciplined discernment and worldwide missions, while Spanish Carmelites Teresa of Ávila and John of the Cross chart contemplative union through purification and the 'dark night of the soul.'",
        repliesTo: [
          {
            id: "theo-trent",
            note: "Translates Tridentine Catholic reform into missionary action and Carmelite mystical renewal.",
          },
          {
            id: "theo-pseudo-dionysius",
            kind: "borrowing",
            note: "John of the Cross calls contemplation a 'ray of darkness', a phrase from Dionysius.",
          },
        ],
      },
      {
        id: "theo-hooker",
        title: "Of the Laws of Ecclesiastical Polity",
        author: "Richard Hooker",
        year: "1593",
        era: "reformation",
        tradition: "protestant",
        tagline: "Anglican via media: Scripture, Tradition, and Reason together.",
        summary:
          "Replies to English Puritans who demanded stripping away every church practice not explicitly commanded in the Bible. Hooker defends a balanced Anglican 'middle way' integrating Scripture, historical church wisdom, and natural reason.",
        repliesTo: [
          {
            id: "theo-calvin",
            note: "Resists strict Genevan biblicism from English Puritans by defending reason and church tradition.",
          },
          {
            id: "theo-aquinas",
            note: "Retrieves Thomistic natural law and reason inside the Church of England.",
            cross: true,
          },
          {
            id: "theo-chalcedon",
            note: "Book V sets out the union of two natures in Christ as the ground of the sacraments.",
          },
        ],
      },
      {
        id: "theo-arminius",
        title: "Declaration of Sentiments (Remonstrance)",
        author: "Jacobus Arminius",
        year: "1608",
        era: "reformation",
        tradition: "protestant",
        tagline: "Replies to Calvin: grace is resistible, election rests on foreseen faith, and Christ died for all.",
        summary:
          "Replies from within the Dutch Reformed Church against strict Calvinist supralapsarianism, worried it makes God the author of sin. Teaches prevenient grace given to all, resistible grace, and conditional election based on foreseen faith.",
        repliesTo: [
          {
            id: "theo-calvin",
            note: "Challenges unconditional double predestination and irresistible grace to preserve human responsibility.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Denied his opponents' charge of Pelagianism: he held that no one can believe without grace.",
          },
        ],
      },
      {
        id: "theo-dort",
        title: "Canons of the Synod of Dort (TULIP)",
        author: "Synod of Dort",
        year: "1618 – 1619",
        era: "reformation",
        tradition: "protestant",
        tagline: "Reformed reply to Arminius: the Five Points of Calvinism (Total Depravity to Perseverance).",
        summary:
          "International Reformed synod convened to answer Arminius's followers (the Remonstrants). Rejects conditional election and resistible grace, summarizing orthodox Calvinism in the five canons later nicknamed TULIP.",
        repliesTo: [
          {
            id: "theo-arminius",
            note: "Condemns the five Arminian Remonstrant articles and codifies the Five Points of Calvinism.",
          },
          {
            id: "theo-calvin",
            note: "Formalizes Calvinist soteriology into confessional Reformed orthodoxy.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Puts Augustine's teaching on grace and election into articles, and calls the other side's view Pelagian.",
          },
        ],
      },
      {
        id: "theo-jansenius-pascal",
        title: "Augustinus & Provincial Letters",
        author: "Cornelius Jansen & Blaise Pascal",
        year: "1640 / 1657",
        era: "reformation",
        universalEra: "early-modern",
        tradition: "catholic",
        tagline: "Augustinian Catholics attack Jesuit casuistry and Molinist free will.",
        summary:
          "Jansenius revives strict Augustinian predestination inside Catholicism, sparking fierce conflict with Jesuit theologians (Luis de Molina) who emphasized human free cooperation. Pascal's dazzling satirical Provincial Letters expose lax Jesuit moral casuistry.",
        repliesToExternal: ["Luis de Molina (Jesuit casuistry)"],
        repliesTo: [
          {
            id: "theo-pelagius",
            note: "The Jansenists accused the Jesuits of bringing Pelagius back.",
          },
          {
            id: "theo-catholic-renewal",
            note: "Critiques Jesuit moral accommodation and Molinist free will from Port-Royal Augustinianism.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Reasserts uncompromising Augustinian efficacious grace inside the Catholic Church.",
            cross: true,
          },
          {
            id: "theo-calvin",
            note: "Opponents called the Jansenists Calvinists in disguise; Pascal's letters set out to show the difference.",
          },
        ],
      },

      // 8. Revival & Enlightenment (3)
      {
        id: "theo-pietism-wesley",
        title: "Pia Desideria & Methodist Revival",
        author: "Philipp Jakob Spener & John Wesley",
        year: "1675 – 1780s",
        era: "revival-enlightenment",
        tradition: "protestant",
        tagline: "Answers cold Protestant scholasticism with 'the strangely warmed heart' and holiness.",
        summary:
          "Replies to dry post-Reformation doctrinal orthodoxy that neglected personal conversion and love. Spener's German Pietism emphasizes small-group Bible study and living faith; John Wesley carries this into Methodism with Arminian grace and pursuit of Christian perfection.",
        repliesTo: [
          {
            id: "theo-luther",
            note: "Reforms stagnant Lutheran orthodoxy by recovering personal trust and transformed holy living.",
            cross: false,
          },
          {
            id: "theo-arminius",
            note: "Wesley explicitly adopts Arminian universal grace and free response against Calvinist determinism.",
            cross: false,
          },
          {
            id: "theo-edwards",
            kind: "reception",
            note: "Wesley was moved by Edwards's account of the Northampton revival and published abridged editions of his works, trimming the Calvinism.",
          },
        ],
      },
      {
        id: "theo-edwards",
        title: "Freedom of the Will & Religious Affections",
        author: "Jonathan Edwards",
        year: "1746 – 1754",
        era: "revival-enlightenment",
        tradition: "protestant",
        tagline: "Calvinist reply to Arminianism paired with a psychology of Great Awakening experience.",
        summary:
          "Defends strict Calvinist sovereignty against rising Enlightenment Arminianism while defending the First Great Awakening. Distinguishes true spiritual affections (a new sense of divine beauty) from mere emotional frenzy, and argues free choice always follows the mind's strongest inclination.",
        repliesTo: [
          {
            id: "theo-arminius",
            note: "Dismantles libertarian Arminian free will as philosophically incoherent.",
            cross: false,
          },
          {
            id: "theo-dort",
            note: "Combines Reformed predestination with vibrant Great Awakening experiential piety.",
          },
          { id: "theo-calvin", kind: "development", note: "Defends Calvinist teaching on sin and grace with the tools of the new philosophy, though he denied depending on Calvin." },
        ],
      },
      {
        id: "theo-enlightenment",
        title: "Deism, Critique of Miracles & Religion Within Reason Alone",
        author: "Deists, David Hume & Immanuel Kant",
        year: "1696 – 1793",
        era: "revival-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "protestant",
        tagline: "Enlightenment challenge: reason judges revelation, miracles are doubted, religion reduces to morality.",
        summary:
          "Challenges traditional Christianity from outside and within: English Deists reject mystery for natural religion; Hume attacks miracle testimonies and design arguments; Kant treats religion strictly as moral duty within the boundaries of bare reason.",
        repliesTo: [
          {
            id: "theo-aquinas",
            note: "Dismantles classical natural theology and the rational credibility of miracles and dogma.",
            cross: false,
          },
          {
            id: "theo-trent",
            note: "Rejects ecclesiastical authority and supernatural revelation in favor of autonomous reason.",
            cross: true,
          },
          {
            id: "theo-pietism-wesley",
            note: "Kant was brought up among Pietists; he keeps their moral seriousness and drops the emotion and the prayer meetings.",
          },
        ],
      },

      // 9. The Modern Era (8)
      {
        id: "theo-schleiermacher",
        title: "On Religion: Speeches to Its Cultured Despisers",
        author: "Friedrich Schleiermacher",
        year: "1799",
        era: "modern-19c",
        universalEra: "revolution-idealism",
        tradition: "protestant",
        tagline: "Father of liberal theology: religion is neither dogma nor morality, but 'the feeling of absolute dependence.'",
        summary:
          "Replies to Kant's reduction of religion to morality and Romantic skeptics who despised church dogma. Relocates religion in immediate pre-reflective consciousness—the feeling of absolute dependence on the Infinite—launching modern liberal Protestantism.",
        repliesTo: [
          {
            id: "theo-enlightenment",
            note: "Rescues religion from Kantian moralism and Deist rationalism by grounding it in feeling.",
            cross: false,
          },
          {
            id: "theo-pietism-wesley",
            kind: "inheritance",
            note: "Schooled by the Moravian Brethren, he later called himself a Moravian 'of a higher order'.",
          },
        ],
      },
      {
        id: "theo-david-strauss",
        title: "The Life of Jesus, Critically Examined",
        author: "David Friedrich Strauss",
        year: "1835",
        era: "modern-19c",
        universalEra: "revolution-idealism",
        tradition: "protestant",
        tagline: "Applies Hegelian dialectic to the Gospels: miracle stories are communal myth, not literal history.",
        summary:
          "Shocks 19th-century Europe by treating the Gospel narratives as unconscious poetic myths expressing the idea of humanity's unity with God, rather than eyewitness supernatural history or clumsy fraud.",
        repliesTo: [
          {
            id: "theo-schleiermacher",
            note: "Breaks with Schleiermacher's harmonious Gospel portrait by declaring historical-critical myth.",
          },
          {
            id: "theo-enlightenment",
            note: "Advances historical-critical skepticism past Deist fraud theories into Hegelian myth.",
          },
          {
            id: "theo-gospels",
            note: "Works through the Gospel stories one by one, asking which are history and which are myth.",
          },
        ],
      },
      {
        id: "theo-kierkegaard",
        title: "Practice in Christianity & Attack on 'Christendom'",
        author: "Søren Kierkegaard",
        year: "1850 – 1855",
        era: "modern-19c",
        tradition: "protestant",
        tagline: "Replies to Hegel and comfortable Danish 'Christendom': faith is a lonely, offended leap before God.",
        summary:
          "Exposes the illusion of cozy state-church 'Christendom' where everyone imagines themselves born a Christian. Demands rediscovering the scandal of the God-man—truth in inward appropriation and suffering discipleship.",
        repliesToExternal: ["Hegelian speculative theology"],
        repliesTo: [
          {
            id: "theo-luther",
            note: "Calls comfortable Lutheran Denmark back to costly personal faith rather than cheap cultural inheritance.",
            cross: false,
          },
          {
            id: "theo-schleiermacher",
            note: "Rejects smooth cultural religion in favor of the paradox and offense of Christ.",
          },
        ],
      },
      {
        id: "theo-newman",
        title: "An Essay on the Development of Christian Doctrine",
        author: "John Henry Newman",
        year: "1845",
        era: "modern-19c",
        tradition: "catholic",
        tagline: "Doctrine develops organically like a living seed — answering liberalism and Protestant charges of corruption.",
        summary:
          "Written on the eve of his conversion from Anglicanism to Catholicism. Answers Protestant charges that medieval/modern Catholic dogma corrupted the early Church, arguing living truth must unfold organically through history to stay identical with itself.",
        repliesTo: [
          {
            id: "theo-hooker",
            note: "Moves beyond Anglican via media after concluding living doctrinal development points to Rome.",
            cross: false,
          },
          {
            id: "theo-enlightenment",
            note: "Defends dogmatic authority and the 'illative sense' against secular liberal skepticism.",
          },
          {
            id: "theo-nicaea",
            note: "His study of the fourth century, when bishops wavered and the faith held, taught him how doctrine is tested over time.",
          },
          {
            id: "theo-trent",
            note: "Asks how teachings defined as late as Trent can be the same faith as that of the early church.",
          },
        ],
      },
      {
        id: "theo-vatican-i",
        title: "Vatican I (Pastor Aeternus) & Aeterni Patris",
        author: "First Vatican Council & Pope Leo XIII",
        year: "1870 / 1879",
        era: "modern-19c",
        tradition: "catholic",
        tagline: "Replies to modern liberalism with papal infallibility and official revival of Thomas Aquinas.",
        summary:
          "Confronts 19th-century secular liberalism and rationalism. Vatican I defines papal primacy and ex cathedra infallibility (1870); nine years later, Leo XIII's encyclical Aeterni Patris establishes Thomism as the Church's official philosophical bulwark.",
        repliesTo: [
          {
            id: "theo-enlightenment",
            note: "Asserts harmony of faith and reason alongside binding teaching authority against rationalism.",
          },
          {
            id: "theo-aquinas",
            note: "Leo XIII's Aeterni Patris elevates Aquinas as the official antidote to modern errors.",
            cross: false,
          },
          {
            id: "theo-trent",
            kind: "development",
            note: "The next general council after Trent, three centuries later; it opens by recalling Trent's work.",
          },
          {
            id: "theo-great-schism",
            note: "Defines as dogma the papal authority over the whole church that the East had refused.",
          },
        ],
      },
      {
        id: "theo-kuyper",
        title: "Lectures on Calvinism (Stone Lectures)",
        author: "Abraham Kuyper",
        year: "1898",
        era: "modern-19c",
        tradition: "protestant",
        tagline: "Calvinism is a view of all of life: church, state, family and science each answer to God in their own sphere.",
        summary:
          "Pastor, newspaper editor, founder of the Free University of Amsterdam and later prime minister of the Netherlands, Kuyper told his Princeton audience that Christian faith shapes politics, science and art as well as worship. God rules every sphere of life directly, so neither state nor church may swallow the others, and 'common grace' lets believers work with everyone. The idea shaped Dutch society; some South African theologians later misused it to defend apartheid.",
        repliesTo: [
          {
            id: "theo-calvin",
            kind: "development",
            note: "Expands Calvin's teaching on God's sovereignty from salvation to the whole of society.",
          },
          {
            id: "theo-enlightenment",
            note: "Sets faith against the French Revolution's claim that human reason and will are the highest authority.",
          },
          {
            id: "theo-schleiermacher",
            note: "Trained in liberal theology at Leiden, he turned against the modern theology that began with Schleiermacher.",
          },
        ],
      },
      {
        id: "theo-harnack",
        title: "What Is Christianity?",
        author: "Adolf von Harnack",
        year: "1900",
        era: "modern-19c",
        universalEra: "twentieth-century",
        tradition: "protestant",
        tagline: "Summit of liberal Protestantism: eternal kernel (Fatherhood of God, brotherhood of man) vs. dogmatic husk.",
        summary:
          "Delivers landmark Berlin lectures claiming Greek metaphysics (Nicaea, Chalcedon) wrapped Jesus's simple ethical message in an outdated 'husk.' Stripped of dogma, the timeless 'kernel' is God's Fatherhood, the infinite value of the soul, and love.",
        repliesTo: [
          {
            id: "theo-schleiermacher",
            note: "Brings liberal Protestantism to its peak by fusing ethical history with religious inwardness.",
          },
          {
            id: "theo-nicaea",
            note: "Treats Nicene–Chalcedonian ontology as a temporary Hellenistic 'husk' around Jesus's simple gospel.",
            cross: true,
          },
          {
            id: "theo-luther",
            note: "Sees Luther as recovering the simple gospel, but only halfway, since he kept the old dogma.",
          },
        ],
      },
      {
        id: "theo-schweitzer",
        title: "The Quest of the Historical Jesus",
        author: "Albert Schweitzer",
        year: "1906",
        era: "modern-19c",
        universalEra: "twentieth-century",
        tradition: "protestant",
        tagline: "Liberal scholars looked down the well of history and saw their own reflection; Jesus was an apocalyptic prophet.",
        summary:
          "Replies devastatingly to Harnack and 19th-century liberal lives of Jesus. Shows each liberal scholar projected modern bourgeois ethics onto Nazareth, whereas the historical Jesus was a strange first-century apocalyptic herald expecting the imminent end of the age.",
        repliesTo: [
          {
            id: "theo-harnack",
            note: "Shatters Harnack's modernized ethical Jesus by recovering Jesus's stark apocalyptic strangeness.",
          },
          {
            id: "theo-david-strauss",
            note: "Completes the critical survey of historical-Jesus research initiated by Strauss.",
          },
        ],
      },
      {
        id: "theo-pius-x",
        title: "Pascendi Dominici Gregis (Anti-Modernist Crisis)",
        author: "Pope Pius X vs. Alfred Loisy",
        year: "1907",
        era: "modern-19c",
        universalEra: "twentieth-century",
        tradition: "catholic",
        tagline: "Condemns Catholic 'Modernism' for subjecting unchanging dogma to historical-critical relativity.",
        summary:
          "Replies to Alfred Loisy and George Tyrrell, who tried to absorb Schweitzer-style historical criticism and evolutionary dogma into Catholicism. Pius X condemns Modernism as 'the synthesis of all heresies,' instituting an anti-Modernist oath.",
        repliesToExternal: ["Alfred Loisy (Catholic Modernism)"],
        repliesTo: [
          {
            id: "theo-vatican-i",
            note: "Enforces strict neo-Thomist orthodoxy against historical relativism.",
          },
          {
            id: "theo-newman",
            note: "Draws a hard line between Newman's organic development and Modernist doctrinal evolution.",
          },
          {
            id: "theo-harnack",
            note: "Rejects Loisy's critical concessions to liberal Protestant historicism.",
          },
          {
            id: "theo-aquinas",
            note: "Orders that the scholastic philosophy of Aquinas be the basis of sacred studies.",
          },
        ],
      },

      // 10. The 20th Century & Japan (14)
      {
        id: "theo-pentecostalism",
        title: "Azusa Street Revival & Global Pentecostalism",
        author: "William J. Seymour & Pentecostal Movement",
        year: "1906 – Present",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Answers cerebral, institutional religion with direct Spirit-baptism, healing, and tongues.",
        summary:
          "Ignited at Azusa Street in Los Angeles under Black holiness preacher William Seymour. Replies to dry rationalism and rigid church bureaucracy with immediate ecstatic experience of the Holy Spirit—growing into the fastest-expanding wing of global Christianity.",
        repliesTo: [
          {
            id: "theo-pietism-wesley",
            note: "Emerges out of Wesleyan Holiness expectation of a fresh 'latter rain' baptism of the Spirit.",
            cross: false,
          },
        ],
      },
      {
        id: "theo-barth",
        title: "The Epistle to the Romans & Church Dogmatics",
        author: "Karl Barth",
        year: "1919 / 1922",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "'Wholly other' God — the 'bomb on the playground of the theologians' shattering liberal Protestantism.",
        summary:
          "Horrified that his liberal teachers (including Harnack) signed a 1914 manifesto backing WWI, Barth explodes liberal experience-theology. God is 'wholly other'; theology must begin from God's sovereign Word in Christ, not from human feeling or culture.",
        repliesTo: [
          {
            id: "theo-kuyper",
            note: "Barth, also Reformed, distrusts Kuyper's plan for Christian parties, schools and institutions.",
          },
          {
            id: "theo-harnack",
            note: "Breaks decisively with his teacher Harnack and cultural Protestantism after WWI.",
          },
          {
            id: "theo-schleiermacher",
            note: "Overturns a century of Schleiermacherian theology grounded in human religious feeling.",
            cross: true,
          },
          {
            id: "theo-kierkegaard",
            note: "Draws on Kierkegaard's 'infinite qualitative distinction' between time and eternity.",
            cross: true,
          },
          {
            id: "theo-paul",
            note: "The book that made his name is a commentary on Paul's letter to the Romans.",
          },
          {
            id: "theo-calvin",
            kind: "development",
            note: "Reworks Calvin's doctrine of election: Christ himself is both the one chosen and the one rejected.",
          },
          {
            id: "theo-anselm",
            note: "His 1931 book on Anselm shaped his method: theology is faith seeking to understand itself.",
          },
        ],
      },
      {
        id: "theo-niebuhr",
        title: "Moral Man and Immoral Society & The Nature and Destiny of Man",
        author: "Reinhold Niebuhr",
        year: "1932 / 1941 – 1943",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Groups are more selfish than the people in them, so justice needs power as well as love.",
        summary:
          "Years as a pastor in industrial Detroit taught Niebuhr that sermons on love do not move the powerful. Reason and goodwill may change individuals, but nations, classes and races yield only to pressure. The later Gifford Lectures ground this 'Christian realism' in pride, the refusal to accept human limits. Martin Luther King read him closely, and so did Cold War diplomats.",
        repliesTo: [
          {
            id: "theo-augustine-pelagius",
            kind: "development",
            note: "Restates original sin as pride, plainest in the self-righteousness of groups and nations.",
          },
          {
            id: "theo-harnack",
            note: "Rejects the liberal hope that Jesus's teaching of love will gradually transform society.",
          },
          {
            id: "theo-barth",
            note: "Shares Barth's attack on liberal optimism, but thinks he leaves Christians too little to say about political choices.",
          },
        ],
        repliesToExternal: ["The Social Gospel of Walter Rauschenbusch"],
      },
      {
        id: "theo-barmen",
        title: "The Barmen Declaration",
        author: "Karl Barth & The Confessing Church",
        year: "1934",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Jesus Christ is the one Word of God — rejecting Nazi-aligned 'German Christians.'",
        summary:
          "Drafted chiefly by Karl Barth for the German Confessing Church. Replies directly to the Nazi-backed 'German Christians' who claimed Hitler and Volk were new sources of divine revelation alongside Christ.",
        repliesToExternal: ["Nazi-aligned 'German Christians'"],
        repliesTo: [
          {
            id: "theo-barth",
            note: "Applies Barth's sole Lordship of Christ as an immediate political-theological confession against fascism.",
          },
          {
            id: "theo-luther",
            note: "Rejects a use of Luther's two kingdoms that left the state free of any word from God.",
          },
        ],
      },
      {
        id: "theo-bultmann",
        title: "New Testament and Mythology (Demythologizing)",
        author: "Rudolf Bultmann",
        year: "1941",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Demythologizes the three-story cosmos into an existential call to authentic decision.",
        summary:
          "Replies to the cultural gulf separating first-century apocalyptic cosmology from modern science. Drawing on Heidegger, Bultmann argues that stripping away ancient 'myth' frees the kerygma to confront modern hearers with existential decision.",
        repliesTo: [
          {
            id: "theo-barth",
            note: "Shares Barth's Word-of-God urgency while insisting modern hearers need existential interpretation.",
          },
          {
            id: "theo-schweitzer",
            note: "Accepts Schweitzer's finding of an apocalyptic first-century cosmos and translates it existentially.",
          },
          {
            id: "theo-harnack",
            note: "Harnack threw out the husk and kept the kernel; Bultmann wants to interpret the myth, not remove it.",
          },
          {
            id: "theo-kierkegaard",
            kind: "inheritance",
            note: "Shares the view that faith is a decision made now, not a conclusion from historical evidence.",
          },
        ],
      },
      {
        id: "theo-bonhoeffer",
        title: "The Cost of Discipleship & Letters from Prison",
        author: "Dietrich Bonhoeffer",
        year: "1937 / 1945",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Rejects 'cheap grace' for costly discipleship; hints at 'religionless Christianity' before execution.",
        summary:
          "Replies to complacent churches selling 'cheap grace' (forgiveness without repentance or obedience) under Nazi tyranny. Executed by the Nazis in 1945 after joining the resistance, leaving haunting prison reflections on a 'world come of age' and 'only the suffering God can help.'",
        repliesTo: [
          {
            id: "theo-niebuhr",
            note: "Studied with him in New York in 1930–31, and explained to him in 1939 why he had to return to Germany.",
          },
          {
            id: "theo-barmen",
            note: "Lives out Barmen's anti-Nazi confession into costly resistance and martyrdom.",
          },
          {
            id: "theo-barth",
            note: "Learns from Barth while questioning whether Barth's 'positivism of revelation' reaches a secular world.",
          },
          {
            id: "theo-luther",
            note: "Attacks distorted Lutheran 'cheap grace' to restore costly discipleship.",
            cross: true,
          },
          {
            id: "theo-bultmann",
            note: "Writes from prison that Bultmann's programme went not too far but not far enough.",
          },
          {
            id: "theo-kierkegaard",
            kind: "inheritance",
            note: "The attack on 'cheap grace' and the call to follow Christ echo Kierkegaard on Christendom.",
          },
        ],
      },
      {
        id: "theo-tillich",
        title: "Systematic Theology (Method of Correlation)",
        author: "Paul Tillich",
        year: "1951 – 1963",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "God is the 'Ground of Being'; theology answers the existential questions raised by culture.",
        summary:
          "Replies to Barth's strict refusal of natural theology. Defines faith as 'ultimate concern' and God not as one supreme entity alongside others, but as Being-itself—correlating Christian symbols with the deepest anxieties of modern art, depth psychology, and philosophy.",
        repliesTo: [
          {
            id: "theo-barth",
            note: "Counters Barth's isolation from philosophy with the 'method of correlation' between culture and revelation.",
          },
          {
            id: "theo-schleiermacher",
            note: "Revisits Schleiermacher's apologetic bridge to modern culture through existential ontology.",
            cross: true,
          },
          {
            id: "theo-luther",
            kind: "development",
            note: "Restates justification as accepting that you are accepted, in spite of being unacceptable.",
          },
        ],
      },
      {
        id: "theo-rahner-delubac",
        title: "Ressourcement, Anonymous Christians & Vatican II",
        author: "Henri de Lubac, Karl Rahner & Vatican II",
        year: "1946 – 1965",
        era: "twentieth-century",
        tradition: "catholic",
        tagline: "Return to the Church Fathers and open Catholicism to the modern world, vernacular liturgy, and dialogue.",
        summary:
          "Replies to rigid textbook neo-Thomism. De Lubac recovers the Church Fathers (ressourcement), while Rahner explores grace as universal ('anonymous Christians')—together shaping Vatican II (1962–65), which embraced vernacular liturgy, ecumenism, and dialogue with world religions.",
        repliesTo: [
          {
            id: "theo-pius-x",
            note: "Breaks out of defensive anti-Modernist neo-Thomism by recovering patristic and historical breadth.",
          },
          {
            id: "theo-newman",
            note: "Brings Newman's historical development of doctrine into fruition at Vatican II.",
            cross: true,
          },
          {
            id: "theo-trent",
            note: "Completes and updates Tridentine reform for global dialogue and vernacular worship.",
            cross: true,
          },
          {
            id: "theo-aquinas",
            kind: "development",
            note: "Both reread Aquinas against the textbooks: people by nature long for a God they can only receive as a gift.",
          },
          {
            id: "theo-clement-origen",
            kind: "reception",
            note: "De Lubac's History and Spirit (1950) restored Origen as a reader of scripture.",
          },
          {
            id: "theo-vatican-i",
            kind: "development",
            note: "Balances the earlier council's stress on the pope with the shared responsibility of all the bishops.",
          },
        ],
      },
      {
        id: "theo-balthasar",
        title: "The Glory of the Lord (Theological Aesthetics)",
        author: "Hans Urs von Balthasar",
        year: "1961 – 1985",
        era: "twentieth-century",
        tradition: "catholic",
        tagline: "Answers Rahner's anthropocentric turn: theology begins from divine Beauty and cosmic Love's drama.",
        summary:
          "Friend and sharp critic of Karl Rahner after Vatican II. Warns that Rahner's 'anonymous Christian' and transcendental turn dilute the concrete strangeness of the cross; rebuilds theology from Beauty, Drama, and Truth in dialogue with Karl Barth.",
        repliesTo: [
          {
            id: "theo-rahner-delubac",
            note: "Critiques Rahner's transcendental openness as smoothing over the unique drama of Christ's cross.",
          },
          {
            id: "theo-barth",
            note: "Engages Barth's Christocentric beauty deeply from within Catholic ressourcement.",
          },
          {
            id: "theo-maximus",
            kind: "reception",
            note: "His Cosmic Liturgy (1941) helped bring Maximus back into Western theology.",
          },
          {
            id: "theo-clement-origen",
            kind: "reception",
            note: "Edited an anthology of Origen, and argued late in life that Christians may hope for the salvation of all.",
          },
        ],
      },
      {
        id: "theo-gutierrez",
        title: "A Theology of Liberation",
        author: "Gustavo Gutiérrez",
        year: "1971",
        era: "twentieth-century",
        tradition: "catholic",
        tagline: "Answers Latin American poverty: theology as critical reflection on praxis and 'option for the poor.'",
        summary:
          "Born in Latin American base communities after Vatican II and Medellín (1968). Uses Marxist social analysis to diagnose structural poverty and proclaims God's 'preferential option for the poor'—making liberation in history integral to salvation.",
        repliesTo: [
          {
            id: "theo-moltmann",
            note: "Gutiérrez discusses Moltmann's hope critically, wanting it tied to present struggle."
          },
          {
            id: "theo-rahner-delubac",
            note: "Extends Vatican II's 'signs of the times' into solidarity with the oppressed in Latin America.",
          },
          {
            id: "theo-bonhoeffer",
            note: "Takes up Bonhoeffer's view from below, but asks about those treated as non-persons, not about modern unbelievers.",
          },
        ],
      },
      {
        id: "theo-minjung",
        title: "Minjung Theology",
        author: "Ahn Byung-mu, Suh Nam-dong & others",
        year: "1975 – 1981",
        era: "twentieth-century",
        universalEra: "twentieth-century",
        tradition: "protestant",
        tagline: "The crowd around Jesus were the minjung, the people without power, and so are the workers of Seoul.",
        summary: "Korean theologians who had been dismissed or jailed under military rule read Mark's word for 'crowd' as the key to the Gospel, and used pansori, mask dance and the idea of han as sources for theology.",
        repliesTo: [
          {
            id: "theo-moltmann",
            note: "Minjung theologians, some trained in Germany, were in conversation with Moltmann's political theology."
          },
          {
            id: "theo-gutierrez",
            kind: "parallel",
            note: "Shares the choice of the poor with Latin American liberation theology and read it, but starts from Korean history and stories.",
            cross: false
          },
          {
            id: "theo-bultmann",
            note: "Ahn, a New Testament scholar trained in Heidelberg, turned away from Bultmann's individual believer to the crowd.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The self-immolation of the worker Jeon Tae-il in 1970"
        ]
      },
      {
        id: "theo-ratzinger",
        title: "Instruction on Certain Aspects of the 'Theology of Liberation'",
        author: "Joseph Ratzinger (Benedict XVI)",
        year: "1984",
        era: "twentieth-century",
        tradition: "catholic",
        tagline: "Vatican reply warning against uncritical Marxist class-struggle assumptions inside liberation theology.",
        summary:
          "Affirming the Church's authentic concern for the poor, Cardinal Ratzinger's CDF Instruction critiques liberation theologians who borrow Marxist materialism and class conflict—insisting sin, not merely economic structure, is the deepest root of oppression.",
        repliesTo: [
          {
            id: "theo-gutierrez",
            note: "Challenges Marxist analytical categories inside liberation theology while affirming option for the poor.",
          },
          {
            id: "theo-balthasar",
            note: "Allied with Balthasar (co-founding Communio) in defending objective Christological orthodoxy.",
          },
          {
            id: "theo-bonaventure",
            kind: "inheritance",
            note: "His second thesis was on Bonaventure's theology of history, and how he answered hopes for a new age within history.",
          },
          {
            id: "theo-rahner-delubac",
            note: "An adviser at the council alongside Rahner and de Lubac, he later parted from Rahner's circle over how to read it.",
          },
        ],
      },
      {
        id: "theo-moltmann",
        title: "Theology of Hope & The Crucified God",
        author: "Jürgen Moltmann",
        year: "1964 / 1972",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Christianity is future-oriented eschatology, and the triune God suffers with a wounded world.",
        summary:
          "Replies to Bultmann's timeless existential individualism and classical divine impassibility. Anchors Christian theology in resurrection hope for historical transformation—and, after Auschwitz and Bonhoeffer, proclaims a crucified God who enters human suffering.",
        repliesTo: [
          {
            id: "theo-bultmann",
            note: "Replaces Bultmann's inward existentialism with cosmic future hope and historical promise.",
          },
          {
            id: "theo-bonhoeffer",
            note: "Expands Bonhoeffer's prison note ('only the suffering God can help') into trinitarian theology.",
          },
          {
            id: "theo-barth",
            note: "Recovers Barth's eschatological edge while challenging eternal impassibility.",
          },
          {
            id: "theo-kitamori",
            note: "Acknowledges Kitamori Kazō's earlier 1946 breakthrough on the 'pain of God'.",
            cross: true,
          },
          { id: "theo-luther", kind: "development", note: "The Crucified God takes its starting point from Luther's theology of the cross." },
        ],
      },
      {
        id: "theo-uchimura",
        title: "Nonchurch Movement (Mukyōkai / 無教会)",
        author: "Uchimura Kanzō (内村鑑三)",
        year: "1901 – 1930",
        era: "twentieth-century",
        tradition: "japan-christian",
        tagline: "Christianity without Western denominations, clergy, or sacraments — grounded in Bible and 'two Js'.",
        summary:
          "Replies to Western missionary denominationalism imported into Meiji Japan. Founds the Nonchurch (Mukyōkai) movement: direct Bible study by ordinary believers without ordained clergy or institutional churches, uniting devotion to Jesus and Japan ('I love two Js').",
        repliesToExternal: ["Western missionary denominationalism"],
        repliesTo: [
          {
            id: "theo-luther",
            note: "Radicalizes Luther's 'priesthood of all believers' and sola scriptura beyond institutional church structures.",
            cross: false,
          },
          {
            id: "theo-anabaptists",
            note: "Parallels Radical Reformation critiques of state-bound and clericalized Christendom.",
            cross: true,
          },
        ],
      },
      {
        id: "theo-kitamori",
        title: "Theology of the Pain of God (『神の痛みの神学』)",
        author: "Kitamori Kazō (北森嘉蔵)",
        year: "1946",
        era: "twentieth-century",
        tradition: "japan-christian",
        tagline: "After WWII devastation, answers Barth's distant 'wholly other' God: God's love is revealed in pain.",
        summary:
          "Written amid the rubble of post-war Japan, engaging Jeremiah 31, Luther's theology of the cross, and Japanese tragedy (tsurasa). Replies to Barth's distant transcendence by arguing that the essence of God's love is pain—embracing sinners by suffering in himself. One of the first Japanese theologies read globally.",
        repliesTo: [
          {
            id: "theo-barth",
            note: "Counters Barth's aloof 'wholly other' transcendence by placing suffering love at the heart of God.",
          },
          {
            id: "theo-luther",
            note: "Retrieves Luther's hidden God on the cross in dialogue with post-war Japanese experience.",
            cross: true,
          },
        ],
      },
      {
        id: "theo-endo",
        title: "Silence (『沈黙』)",
        author: "Endō Shūsaku (遠藤周作)",
        year: "1966",
        era: "twentieth-century",
        tradition: "japan-christian",
        tagline: "Replies to triumphant Western Christianity: God's silence in persecution, and Christ's maternal forgiveness.",
        summary:
          "Set during 17th-century persecution of Kakure Kirishitan in Japan. Challenges triumphalist Western missionary strength by asking whether Christianity can take root in Japan's 'mudswamp'—revealing a weak, suffering, mother-like Christ who shares the apostate's pain.",
        repliesToExternal: ["Triumphalist Western missionary culture"],
        repliesTo: [
          {
            id: "theo-catholic-renewal",
            note: "Wrestles with the Counter-Reformation Jesuit mission in Japan from the perspective of fragile human weakness.",
            cross: false,
          },
          {
            id: "theo-kitamori",
            note: "Shares post-war Japanese theological focus on a co-suffering God over impassive Western power.",
          },
        ],
      },
      {
        id: "theo-cone",
        title: "Black Theology and Black Power and A Black Theology of Liberation",
        author: "James H. Cone",
        year: "1969 / 1970",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "God is Black: the God of the Exodus sides with the oppressed.",
        summary:
          "Writing after the Detroit riot and the assassination of Martin Luther King, Cone argued that the gospel of Jesus is a gospel of liberation and that Black Power was its expression in America; God is known in the struggle of the oppressed, so in America God is Black. Drawing on Barth, Tillich and Malcolm X as well as King, he founded Black liberation theology. His later The Cross and the Lynching Tree (2011) set the crucifixion beside lynching.",
        repliesTo: [
          {
            id: "theo-niebuhr",
            note: "Criticizes Niebuhr for writing deeply about sin and the cross while saying little about lynching.",
          },
          { id: "theo-barth", note: "Uses Barth's theology of revelation against white American Christianity." },
          { id: "theo-bonhoeffer", note: "Takes up Bonhoeffer's view of Christ among the oppressed." },
          { id: "theo-tillich", note: "Draws on Tillich's correlation of theology with the situation." },
          {
            id: "theo-moltmann",
            kind: "borrowing",
            note: "His second book draws on Moltmann's theology of hope to deny that heaven should make people accept injustice.",
          },
        ],
        repliesToExternal: ["Martin Luther King Jr. and Malcolm X"],
      },
      {
        id: "theo-new-perspective",
        title: "The New Perspective on Paul",
        author: "E. P. Sanders, James D. G. Dunn & N. T. Wright",
        year: "1977 / 1983 / 2013",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Second Temple Judaism was not a religion of earning salvation; Paul's quarrel was elsewhere.",
        summary:
          "Sanders's Paul and Palestinian Judaism (1977) showed that the Judaism of Paul's day was 'covenantal nomism', grace first and the law as a response, not the legalism of Lutheran caricature. Dunn named the 'New Perspective' (1983): Paul opposed the law as a marker separating Jews from Gentiles, not good works as such. Wright developed it in many books, culminating in Paul and the Faithfulness of God (2013), sparking long debates with Reformed theologians over justification.",
        repliesTo: [
          { id: "theo-luther", note: "Challenges the Lutheran reading of Paul against Jewish 'works righteousness'." },
          { id: "theo-paul", note: "Rereads Paul's letters in their Jewish context." },
          { id: "theo-bultmann", note: "Rejects Bultmann's existential reading of Paul and his picture of Judaism." },
          {
            id: "theo-schweitzer",
            kind: "development",
            note: "Sanders follows Schweitzer in putting life 'in Christ', not justification, at the centre of Paul's thought.",
          },
          {
            id: "theo-augustine-pelagius",
            note: "Asks whether Augustine's struggle with guilt and grace was read back into Paul.",
          },
        ],
      },
      {
        id: "theo-hauerwas",
        title: "A Community of Character and Resident Aliens",
        author: "Stanley Hauerwas (with William Willimon)",
        year: "1981 / 1989",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "The church does not have a social ethic; the church is a social ethic.",
        summary:
          "Hauerwas, influenced by the Mennonite John Howard Yoder and by MacIntyre, argued that Christian ethics is not a set of principles for everyone but the life of a community formed by the story of Jesus, nonviolent and distinct from the liberal nation-state. Resident Aliens told American churches to stop trying to run society. Time named him 'America's best theologian' in 2001.",
        repliesTo: [
          {
            id: "theo-niebuhr",
            note: "Argues that Niebuhr made Christian ethics serve American power instead of the church.",
          },
          {
            id: "theo-lindbeck",
            note: "Both Yale-shaped theologians treat doctrine as the grammar of a community's life."
          },
          { id: "theo-anabaptists", note: "Revives the Anabaptist church of disciples set apart from the state, via Yoder." },
          { id: "theo-barth", note: "Learns from Barth that theology must not be governed by the world's terms." },
          { id: "theo-tillich", note: "Rejects liberal theology's correlation with culture." },
          {
            id: "theo-aquinas",
            kind: "inheritance",
            note: "Takes from Aquinas an ethics of virtues and habits in place of rules and choices.",
          },
          {
            id: "theo-bonhoeffer",
            note: "Reads Bonhoeffer as a witness to a visible church that tells the truth to power.",
          },
        ],
        repliesToExternal: ["John Howard Yoder, The Politics of Jesus (1972), and Alasdair MacIntyre"],
      },
      {
        id: "theo-lindbeck",
        title: "The Nature of Doctrine",
        author: "George Lindbeck",
        year: "1984",
        era: "twentieth-century",
        tradition: "protestant",
        tagline: "Doctrines are like grammar: rules for a community's language, not propositions or feelings.",
        summary:
          "A Lutheran observer at Vatican II, Lindbeck asked how churches could reconcile without either side giving up its doctrines. He proposed a 'cultural-linguistic' model: religions are like languages, and doctrines are the rules of their grammar, rather than either factual propositions (traditionalism) or expressions of inner experience (liberalism). With Hans Frei at Yale he founded 'postliberal' theology.",
        repliesTo: [
          { id: "theo-schleiermacher", note: "Rejects the 'experiential-expressive' model of religion going back to Schleiermacher." },
          { id: "theo-barth", note: "Postliberalism inherits Barth's focus on the church's own language." },
          { id: "theo-rahner-delubac", note: "Shaped by the ecumenical encounter of Vatican II." },
          { id: "theo-nicaea", note: "Uses the creed of Nicaea as his test case: 'of one substance' works as a rule for speaking about God." },
        ],
      },
      {
        id: "theo-zizioulas",
        title: "Being as Communion",
        author: "John Zizioulas",
        year: "1985",
        era: "later",
        tradition: "orthodox",
        tagline: "Being is personal and relational: the Trinity, not substance, is the ground of what exists.",
        summary:
          "The Greek Orthodox metropolitan argued, drawing on the Cappadocian Fathers, that the Trinity shows personhood and communion to be more basic than substance, and that the church, gathered around the Eucharist and the bishop, makes persons. His Trinitarian ontology became one of the most discussed Orthodox contributions to Western theology and to ecumenical dialogue, though critics questioned his reading of the Fathers.",
        repliesTo: [
          { id: "theo-cappadocians", note: "Bases his ontology of the person on the Cappadocians." },
          { id: "theo-palamas", note: "Stands in the Byzantine tradition of personal communion with God." },
          { id: "theo-aquinas", note: "Contrasts Eastern personalism with Western substance metaphysics." },
          {
            id: "theo-ignatius",
            note: "Goes back to Ignatius for the local church gathered around its bishop in the Eucharist.",
          },
          {
            id: "theo-maximus",
            kind: "inheritance",
            note: "Relies on Maximus to join being, freedom and love.",
          },
        ],
      },
      {
        id: "theo-milbank",
        title: "Theology and Social Theory",
        author: "John Milbank",
        year: "1990",
        era: "later",
        tradition: "protestant",
        tagline: "Secular reason is itself a heresy: theology must reclaim the social sciences.",
        summary:
          "The Anglican theologian argued that modern social theory is not neutral but rests on theological decisions, a 'secular' invented by late medieval nominalism and modern liberalism with an ontology of violence. Only a Christian ontology of peace, drawn from Augustine's City of God, can see society truly. The book launched 'Radical Orthodoxy' (1999), a movement that criticized liberal modernity from a sacramental Christian standpoint.",
        repliesTo: [
          {
            id: "theo-lindbeck",
            note: "Milbank takes up the idea that Christianity is its own language and story, needing no secular foundation."
          },
          { id: "theo-augustine-donatists", note: "Revives Augustine's two cities against the secular." },
          { id: "theo-aquinas", note: "Draws on Aquinas's participatory metaphysics." },
          { id: "theo-hauerwas", note: "Shares the postliberal critique of the liberal state." },
          {
            id: "theo-rahner-delubac",
            kind: "inheritance",
            note: "Sides with de Lubac: there is no 'pure nature' on which a neutral secular world could stand.",
          },
        ],
        repliesToExternal: ["Alasdair MacIntyre's After Virtue"],
      },
      {
        id: "theo-plantinga",
        title: "Warranted Christian Belief",
        author: "Alvin Plantinga",
        year: "2000",
        era: "later",
        tradition: "protestant",
        tagline: "Belief in God can be rational without arguments, as 'properly basic'.",
        summary:
          "Plantinga, with Nicholas Wolterstorff a founder of 'Reformed epistemology', argued that belief in God, like belief in other minds, can be rational without being inferred from evidence, if it is produced by faculties working properly as designed. If Christianity is true, Christian belief is probably warranted. His work, and the Society of Christian Philosophers (1978), led a revival of philosophy of religion in analytic philosophy.",
        repliesTo: [
          {
            id: "theo-kuyper",
            kind: "inheritance",
            note: "Raised in the Dutch Reformed tradition Kuyper renewed, he argues that Christian scholars may start from their own convictions.",
          },
          { id: "theo-calvin", note: "Develops Calvin's 'sense of the divine' (sensus divinitatis) into an epistemology." },
          { id: "theo-enlightenment", note: "Rejects the Enlightenment demand that faith justify itself by evidence." },
          {
            id: "theo-aquinas",
            kind: "borrowing",
            note: "Finds in Aquinas, as in Calvin, a natural knowledge of God, and names his model after both.",
          },
          {
            id: "theo-edwards",
            kind: "borrowing",
            note: "Uses Edwards's Religious Affections on how the heart as well as the mind comes to know God.",
          },
        ],
      },
      {
        id: "theo-global-south",
        title: "The Next Christendom",
        author: "Philip Jenkins",
        year: "2002",
        era: "later",
        tradition: "protestant",
        tagline: "The centre of Christianity has moved to Africa, Latin America and Asia.",
        summary:
          "Jenkins documented that by the late 20th century most Christians lived in the Global South, and that their faith, often Pentecostal or charismatic, conservative on morals and attentive to healing, prophecy and spiritual warfare, would shape the church's future. The book changed how Western theologians and journalists saw world Christianity, and its prediction showed in the Anglican divisions over sexuality and in the election of a pope from Argentina in 2013.",
        repliesTo: [
          { id: "theo-pentecostalism", note: "Traces the global spread of the Pentecostalism that began at Azusa Street." },
          { id: "theo-gutierrez", note: "Places liberation theology in a wider, often more conservative Southern Christianity." },
        ],
      },
      {
        id: "theo-laudato-si",
        title: "Laudato si' (On Care for Our Common Home)",
        author: "Pope Francis",
        year: "2015",
        era: "later",
        tradition: "catholic",
        tagline: "The cry of the earth and the cry of the poor are one: integral ecology.",
        summary:
          "The first papal encyclical devoted to the environment, titled after Francis of Assisi's Canticle of the Creatures, accepted the science of climate change, criticized a 'technocratic paradigm' and throwaway culture, and called for 'integral ecology' joining care for creation, the poor and future generations. Released months before the Paris climate agreement, it was addressed to every person on the planet and became one of the most cited religious documents on the environment.",
        repliesTo: [
          { id: "theo-rahner-delubac", note: "Applies Vatican II's openness to the world to the ecological crisis." },
          { id: "theo-gutierrez", note: "Joins the preferential option for the poor to ecology." },
          { id: "theo-ratzinger", note: "Builds on Benedict XVI's teaching on the 'ecology of man'." },
          {
            id: "theo-bonaventure",
            note: "Cites Bonaventure on Francis of Assisi and on seeing the Trinity's mark in every creature.",
          },
          {
            id: "theo-aquinas",
            note: "Quotes Aquinas: God's goodness could not be shown by one creature alone, so there are many.",
          },
          {
            id: "theo-zizioulas",
            note: "Zizioulas, long active on ecology for Constantinople, spoke at the encyclical's presentation in 2015.",
          },
        ],
      },
      {
        id: "theo-benedict-option",
        title: "The Benedict Option",
        author: "Rod Dreher",
        year: "2017",
        era: "later",
        tradition: "orthodox",
        tagline: "In a post-Christian West, believers should build strong communities apart, as Benedict's monks did.",
        summary:
          "Taking the last lines of MacIntyre's After Virtue, which awaited 'another, doubtless very different, St Benedict', Dreher, an Orthodox convert, argued that Christians had lost the culture war and should withdraw into thick communities of worship, education and mutual aid to preserve the faith through a new dark age. It was among the most debated religious books of its decade and a reference point of the post-liberal religious right.",
        repliesTo: [
          { id: "theo-hauerwas", note: "Like Hauerwas, sees the church as a counter-culture to liberal society." },
          { id: "theo-anabaptists", note: "Takes the separatist line once associated with the Anabaptists." },
          {
            id: "theo-benedict-rule",
            kind: "reception",
            note: "Takes Benedict's communities as its model for keeping a way of life through hard times.",
          },
        ],
        repliesToExternal: ["Alasdair MacIntyre, After Virtue (1981), and the Rule of St Benedict"],
      },
    ],
  });
})();

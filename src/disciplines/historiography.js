(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "historiography",
    name: "Historical Records & Historiography",
    shortName: "History",
    color: "#7c2d12",
    soft: "#ffedd5",
    subtitle:
      "How human memory moved from royal king lists, Greek inquiry, and Chinese dynastic annals through medieval chronicles, Renaissance philology, Rankean archives, the Annales school, and ancient DNA.",
    emptyIntro:
      "Pick any chronicle, archive, or historian to trace how methods of recording and interpreting the past reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:historiography",
      progress: "ptree_progress_v1:historiography",
    },
    traditions: [
      { id: "ancient-annals", label: "Ancient Annals & Classical History", color: "#7c2d12", soft: "#ffedd5" },
      { id: "east-asian-record", label: "East & South Asian Chronicles", color: "#0f766e", soft: "#ccfbf1" },
      { id: "sacred-medieval", label: "Sacred, Islamic & Medieval Chronicles", color: "#b45309", soft: "#fef3c7" },
      { id: "critical-philology", label: "Philology, Enlightenment & Archives", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "social-annales", label: "Material, Social & Annales History", color: "#15803d", soft: "#dcfce7" },
      { id: "global-modern", label: "Postcolonial, Cultural & Scientific History", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      { id: "hist-ancient-roots", label: "Royal Annals, Inquiry & Universal Chronicles", period: "c. 2400 – 94 BC", universalEra: "antiquity-roots" },
      { id: "hist-imperial-late", label: "Imperial Rome, Dynastic Histories & Providence", period: "58 BC – 550 AD", universalEra: "classical-late" },
      { id: "hist-medieval-chronicles", label: "Medieval, Islamic, Asian & Eurasian Chronicles", period: "712 – 1450", universalEra: "early-medieval" },
      { id: "hist-philology-enlightenment", label: "Philology, Global Archives & Enlightenment", period: "1440 – 1798", universalEra: "renaissance-reformation" },
      { id: "hist-scientific-19c", label: "Archival Revolution, Idealism & Historicism", period: "1824 – 1935", universalEra: "revolution-idealism" },
      { id: "hist-annales-social", label: "Annales, History from Below & Linguistic Turn", period: "1929 – 1986", universalEra: "twentieth-century" },
      { id: "hist-global-digital", label: "Global Divergence, Memory & Scientific Records", period: "1980 – Present", universalEra: "later" },
    ],
    corePath: [
      "hist-royal-annals",
      "hist-herodotus",
      "hist-thucydides",
      "hist-polybius",
      "hist-sima-qian",
      "hist-tacitus",
      "hist-eusebius",
      "hist-tabari",
      "hist-sima-guang",
      "hist-ibn-khaldun",
      "hist-valla",
      "hist-vico",
      "hist-gibbon",
      "hist-ranke",
      "hist-marx-historical",
      "hist-bloch-febvre",
      "hist-braudel",
      "hist-thompson-hobsbawm",
      "hist-trouillot",
      "hist-adna-digital",
    ],
    books: [
      // === ERA 1: ROYAL ANNALS, INQUIRY & UNIVERSAL CHRONICLES (10) ===
      {
        id: "hist-royal-annals",
        title: "The Palermo Stone, Sumerian King List & Hittite Annals",
        author: "Egypt, Sumer & Hittite Scribes",
        year: "c. 2400–1300 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Invents chronological king lists, regnal-year stones, and royal campaign annals—turning memory into state record.",
        summary:
          "Before narrative prose, Near Eastern palaces carved Nile flood heights, regnal dynasties, and Hittite treaty-annals to anchor kingship in unbroken time.",
        repliesTo: [],
      },
      {
        id: "hist-deuteronomistic",
        title: "Joshua, Judges, Samuel & Kings",
        author: "Deuteronomistic Historians",
        year: "c. 650–550 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "sacred-medieval",
        tagline: "Weaves royal court chronicles into a moral covenantal narrative explaining national rise and exile.",
        summary:
          "Citing lost royal 'Book of the Chronicles,' Israelite historians transformed palace annals into ethical theology of history.",
        repliesTo: [
          {
            id: "hist-royal-annals",
            note: "Turns Near Eastern court-annal conventions into covenantal national narrative.",
          },
        ],
      },
      {
        id: "hist-spring-autumn",
        title: "Spring and Autumn Annals (Chunqiu) & Zuo Zhuan",
        author: "Lu State Scribes & Zuo Qiuming",
        year: "c. 5th–4th c. BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "east-asian-record",
        tagline: "Pairs terse court-annal dating with Zuo Zhuan's vivid political commentary—charging every verb with moral praise or blame.",
        summary:
          "The Spring and Autumn Annals established East Asia's state-chronicle tradition, where subtle word choice ('killed' vs. 'murdered') judged rulers.",
        repliesTo: [],
      },
      {
        id: "hist-herodotus",
        title: "Histories (Historiai)",
        author: "Herodotus of Halicarnassus",
        year: "c. 430 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Coins 'historia' (inquiry)—interviewing eyewitnesses and comparing customs across Greece, Egypt, Persia, and Scythia.",
        summary:
          "Rather than reciting royal lists, Herodotus investigated why Greeks and Persians clashed, weighing conflicting oral accounts.",
        repliesTo: [
          {
            id: "hist-royal-annals",
            note: "Replaces anonymous palace king lists with named human inquiry and cross-cultural comparison.",
          },
        ],
      },
      {
        id: "hist-thucydides",
        title: "History of the Peloponnesian War",
        author: "Thucydides",
        year: "c. 411 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Strips out myth and divine intervention for strict contemporary evidence, power politics, and 'a possession for all time.'",
        summary:
          "Cross-checking eyewitnesses season by season, Thucydides forged political-military historiography.",
        repliesTo: [
          {
            id: "hist-herodotus",
            note: "Critiques Herodotus's marvels and hearsay in favor of rigorous contemporary evidence.",
          },
        ],
      },
      {
        id: "hist-xenophon",
        title: "Hellenica & Anabasis",
        author: "Xenophon",
        year: "c. 370 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Picks up Thucydides's unfinished narrative mid-sentence and pioneers eyewitness military memoir in Anabasis.",
        summary:
          "Xenophon bridged strict Greek political history with personal campaign memoir and biographical leadership study.",
        repliesTo: [
          {
            id: "hist-thucydides",
            note: "Directly continues Thucydides's unfinished Peloponnesian War narrative.",
          },
        ],
      },
      {
        id: "hist-bamboo-annals",
        title: "The Bamboo Annals (Zhushu Jinian)",
        author: "Wei State Court Scribes",
        year: "c. 300 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "east-asian-record",
        tagline: "Preserves an unedited Warring States court chronicle buried in a royal tomb—challenging later Confucian idealizations.",
        summary:
          "Rediscovered centuries later in Jin-dynasty Luoyang, the Bamboo Annals gave historians a rare raw counterweight to canonical histories.",
        repliesTo: [
          {
            id: "hist-spring-autumn",
            note: "Extends regional court-annal recording into the Warring States period.",
          },
        ],
      },
      {
        id: "hist-manetho-berossus",
        title: "Aegyptiaca & Babyloniaca",
        author: "Manetho & Berossus",
        year: "c. 280 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Native Egyptian and Babylonian priests translate their own temple archives into Greek—inventing the 30 Egyptian dynasties.",
        summary:
          "Writing under Hellenistic kings, Manetho and Berossus bridged ancient Near Eastern temple records with Greek historiography.",
        repliesTo: [
          {
            id: "hist-royal-annals",
            note: "Synthesizes native temple king lists into continuous dynastic chronologies.",
          },
          {
            id: "hist-herodotus",
            note: "Corrects Greek outsiders' accounts using native priestly archives.",
          },
        ],
      },
      {
        id: "hist-polybius",
        title: "The Histories (Universal History)",
        author: "Polybius",
        year: "c. 146 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "ancient-annals",
        tagline: "Argues local histories have merged into one interconnected 'universal history' under Rome's rise.",
        summary:
          "Polybius insisted historians must possess political experience, inspect geography, and trace institutional causes.",
        repliesTo: [
          {
            id: "hist-thucydides",
            note: "Extends Thucydidean pragmatic cause-and-effect to Mediterranean-wide universal history.",
          },
        ],
      },
      {
        id: "hist-sima-qian",
        title: "Records of the Grand Historian (Shiji / 史記)",
        author: "Sima Qian (司馬遷)",
        year: "c. 94 BC",
        era: "hist-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "east-asian-record",
        tagline: "Invents the composite 'annals-treatises-biographies' (jizhuanti) format, setting the blueprint for two millennia of East Asian history.",
        summary:
          "Enduring castration to finish his father's work, Sima Qian balanced imperial annals with treatises on astronomy/economics and biographies of rebels and merchants.",
        repliesTo: [
          {
            id: "hist-spring-autumn",
            note: "Inherits Chunqiu moral judgment while expanding into multi-genre universal history.",
          },
          {
            id: "hist-bamboo-annals",
            note: "Synthesizes Warring States court records into unified imperial historiography.",
          },
        ],
      },

      // === ERA 2: IMPERIAL ROME, DYNASTIC HISTORIES & PROVIDENCE (10) ===
      {
        id: "hist-caesar-sallust",
        title: "Commentaries on the Gallic War & Conspiracy of Catiline",
        author: "Julius Caesar & Sallust",
        year: "58–40 BC",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Masters spare third-person war dispatches (Caesar) and moralizing diagnosis of republican decay (Sallust).",
        summary:
          "Roman historiography sharpened into partisan political self-justification and austere lament over luxury's corruption of virtue.",
        repliesTo: [
          {
            id: "hist-xenophon",
            note: "Caesar adapts Xenophon's third-person campaign narrative for Roman politics.",
          },
          {
            id: "hist-thucydides",
            note: "Sallust channels Thucydides's compressed style to diagnose Roman civil breakdown.",
          },
        ],
      },
      {
        id: "hist-livy",
        title: "Ab Urbe Condita (From the Founding of the City)",
        author: "Livy (Titus Livius)",
        year: "c. 27 BC – 17 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Builds a monumental 142-book moral pageant of Rome from Romulus to Augustus as civic exempla.",
        summary:
          "Livy treated early Roman legends poetically, urging readers to imitate ancestral virtue and shun contemporary decline.",
        repliesTo: [
          {
            id: "hist-polybius",
            note: "Rewrites Polybius's Mediterranean rise of Rome as patriotic Roman civic epic.",
          },
        ],
      },
      {
        id: "hist-josephus",
        title: "The Jewish War & Antiquities of the Jews",
        author: "Flavius Josephus",
        year: "75–94 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "sacred-medieval",
        tagline: "Eyewitness rebel commander turned Roman chronicler preserves Second Temple Judea and its catastrophic revolt.",
        summary:
          "Writing in Greek for Roman and Jewish audiences, Josephus became the indispensable bridge between biblical history and Greco-Roman records.",
        repliesTo: [
          {
            id: "hist-deuteronomistic",
            note: "Continues biblical history through the Hasmonean and Roman eras.",
          },
          {
            id: "hist-thucydides",
            note: "Models his war speeches and siege realism on Thucydides.",
          },
        ],
      },
      {
        id: "hist-ban-gu",
        title: "Book of Han (Hanshu / 漢書)",
        author: "Ban Biao, Ban Gu & Ban Zhao",
        year: "c. 82 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "east-asian-record",
        tagline: "Narrows Sima Qian's universal scope into the single-dynasty 'Standard History' (Zhengshi) model.",
        summary:
          "Completed by scholar Ban Zhao, the Book of Han established China's official dynastic-history tradition—covering one dynasty from rise to fall.",
        repliesTo: [
          {
            id: "hist-sima-qian",
            note: "Adapts Shiji's annals-and-biographies structure to a single-dynasty official history.",
          },
        ],
      },
      {
        id: "hist-tacitus",
        title: "Annals, Histories & Germania",
        author: "Tacitus",
        year: "c. 98–117 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Dissects imperial autocracy, court flattery, and senatorial servility in razor-sharp epigrammatic Latin.",
        summary:
          "Claiming to write 'sine ira et studio' (without anger or partiality), Tacitus exposed the psychological terror beneath Principate stability.",
        repliesTo: [
          {
            id: "hist-caesar-sallust",
            note: "Sharpens Sallust's terse irony to anatomize imperial tyranny.",
          },
          {
            id: "hist-livy",
            note: "Replaces Livy's republican optimism with grim imperial realism.",
          },
        ],
      },
      {
        id: "hist-plutarch-suetonius",
        title: "Parallel Lives & The Twelve Caesars",
        author: "Plutarch & Suetonius",
        year: "c. 100–121 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Separates moral character biography (Plutarch) and imperial archive gossip (Suetonius) from grand narrative history.",
        summary:
          "Plutarch paired Greek and Roman statesmen to test character, while Suetonius used palace secretary archives to profile emperors by topic.",
        repliesTo: [
          {
            id: "hist-livy",
            note: "Distills grand Roman narrative into portable character portraits.",
          },
          {
            id: "hist-tacitus",
            note: "Suetonius complements Tacitus's senatorial annals with intimate imperial dossier details.",
          },
        ],
      },
      {
        id: "hist-eusebius",
        title: "Ecclesiastical History & Chronicle",
        author: "Eusebius of Caesarea",
        year: "c. 313–325 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "sacred-medieval",
        tagline: "Synchronizes pagan and biblical timelines into parallel tables and invents Church History backed by quoted documents.",
        summary:
          "Bishop Eusebius compiled martyrs' letters, episcopal lists, and Constantine's rise, making verbatim archival quotation central to Christian history.",
        repliesTo: [
          {
            id: "hist-josephus",
            note: "Draws heavily on Josephus for first-century Judea and early church context.",
          },
          {
            id: "hist-manetho-berossus",
            note: "Synchronizes Near Eastern, Greek, and Hebrew chronologies in his Chronicle tables.",
          },
        ],
      },
      {
        id: "hist-ammianus",
        title: "Res Gestae",
        author: "Ammianus Marcellinus",
        year: "c. 391 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Writes the last great classical Latin history—picking up where Tacitus ended to chronicling the late Roman Empire.",
        summary:
          "A Greek-speaking officer writing in Latin, Ammianus combined eyewitness frontier campaigns with sober portraits of Julian and Valentinian.",
        repliesTo: [
          {
            id: "hist-tacitus",
            note: "Explicitly begins his history where Tacitus's Histories left off.",
          },
        ],
      },
      {
        id: "hist-augustine-orosius",
        title: "City of God & History Against the Pagans",
        author: "Augustine of Hippo & Orosius",
        year: "413–426 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "sacred-medieval",
        tagline: "Breaks Greco-Roman cyclical time into linear providence—separating earthly empire from the enduring City of God.",
        summary:
          "After Alaric's 410 sack of Rome, Augustine decoupled Christianity from Rome's fate while Orosius wrote the first Christian universal history.",
        repliesTo: [
          {
            id: "hist-eusebius",
            note: "Qualifies Eusebius's triumphal Constantinian fusion of Church and Roman Empire.",
          },
          {
            id: "hist-livy",
            note: "Debunks pagan nostalgia for Rome's heroic republican past.",
          },
        ],
      },
      {
        id: "hist-procopius",
        title: "History of the Wars & Secret History (Anecdota)",
        author: "Procopius of Caesarea",
        year: "c. 550 AD",
        era: "hist-imperial-late",
        universalEra: "classical-late",
        tradition: "ancient-annals",
        tagline: "Splits official court history from an explosive underground Secret History exposing Justinian and Theodora.",
        summary:
          "Procopius's twin works dramatized the eternal tension between public panegyric and suppressed political truth.",
        repliesTo: [
          {
            id: "hist-thucydides",
            note: "Models his Wars and plague account closely on Thucydides.",
          },
          {
            id: "hist-tacitus",
            note: "Channels Tacitean bitterness into his unpublished Secret History.",
          },
        ],
      },

      // === ERA 3: MEDIEVAL, ISLAMIC, ASIAN & EURASIAN CHRONICLES (11) ===
      {
        id: "hist-liu-zhiji",
        title: "Shitong (Generalities on History, 史通)",
        author: "Liu Zhiji",
        year: "710",
        era: "hist-medieval-chronicles",
        universalEra: "early-medieval",
        tradition: "east-asian-record",
        tagline: "The first full book in China on how history should be written, by an official historian who had resigned in anger.",
        summary: "Liu sorts earlier histories by form, attacks flattery, borrowed style and committee writing, and even doubts passages of the Confucian classics. He asks for talent, learning and judgement in a historian.",
        repliesTo: [
          {
            id: "hist-sima-qian",
            note: "Criticises the composite form and some judgements of the Shiji, and prefers histories of a single dynasty.",
            cross: true
          },
          {
            id: "hist-ban-gu",
            note: "Treats the Book of Han as the best model of the dynastic history.",
            cross: false
          },
          {
            id: "hist-spring-autumn",
            note: "Praises the Zuo Commentary and points out omissions and cover-ups in the Spring and Autumn Annals.",
            cross: true
          }
        ],
        repliesToExternal: [
          "His own service in the Tang history office"
        ]
      },
      {
        id: "hist-nihon-shoki",
        title: "Kojiki & Nihon Shoki (Six National Histories)",
        author: "Ō no Yasumaro & Prince Toneri",
        year: "712 / 720",
        era: "hist-medieval-chronicles",
        universalEra: "early-medieval",
        tradition: "east-asian-record",
        tagline: "Establishes Japan's imperial chronicle tradition—pairing mythic origins (Kojiki) with Chinese-style court annals (Nihon Shoki).",
        summary:
          "Drafted to legitimize the Yamato court alongside Tang China, Nihon Shoki cited variant myths and inaugurated Japan's Six National Histories.",
        repliesTo: [
          {
            id: "hist-ban-gu",
            note: "Models Nihon Shoki's imperial annals on Chinese dynastic historiography.",
          },
        ],
      },
      {
        id: "hist-bede-reckoning",
        title: "The Reckoning of Time (De temporum ratione)",
        author: "Bede",
        year: "725",
        era: "hist-medieval-chronicles",
        universalEra: "early-medieval",
        tradition: "sacred-medieval",
        tagline: "A handbook of calendar science that taught Europe how to date Easter and count the years from Christ.",
        summary: "Bede explains finger counting, the tides, the moon and the Easter cycle, and closes with a world chronicle. Through it and his Ecclesiastical History, dating by the year of the Lord became usual in the West.",
        repliesTo: [
          {
            id: "hist-eusebius",
            note: "Uses Jerome's Latin version of Eusebius's Chronicle but recalculates the age of the world from the Hebrew Bible.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Easter tables of Dionysius Exiguus",
          "Irish computus manuals"
        ]
      },
      {
        id: "hist-bede",
        title: "Ecclesiastical History of the English People",
        author: "The Venerable Bede",
        year: "731",
        era: "hist-medieval-chronicles",
        universalEra: "early-medieval",
        tradition: "sacred-medieval",
        tagline: "Popularizes Anno Domini (AD) dating across Europe while citing archives, letters, and oral witnesses.",
        summary:
          "From a Northumbrian monastery, Bede turned regional conversion history into a disciplined model of medieval archival scholarship.",
        repliesTo: [
          {
            id: "hist-eusebius",
            note: "Adapts Eusebius's document-rich ecclesiastical history to Anglo-Saxon Britain.",
          },
          {
            id: "hist-augustine-orosius",
            note: "Applies Orosian Christian chronology and universal dating.",
          },
        ],
      },
      {
        id: "hist-einhard",
        title: "Life of Charlemagne (Vita Karoli Magni)",
        author: "Einhard",
        year: "c. 817 – 836",
        era: "hist-medieval-chronicles",
        universalEra: "early-medieval",
        tradition: "sacred-medieval",
        tagline: "A courtier describes his king's wars, daughters, swimming and failed attempts to learn writing.",
        summary: "Einhard wrote the first medieval biography of a lay ruler on a classical plan. It idealises Charlemagne, passes over scandals, and was copied more than a hundred times.",
        repliesTo: [
          {
            id: "hist-bede-reckoning",
            note: "Carolingian scholars dated events by the years of the Incarnation that Bede's work had popularised."
          },
          {
            id: "hist-plutarch-suetonius",
            note: "Takes his plan and many phrases from Suetonius's Life of Augustus.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Royal Frankish Annals"
        ]
      },
      {
        id: "hist-tabari",
        title: "History of the Prophets and Kings",
        author: "Muḥammad ibn Jarīr al-Ṭabarī",
        year: "c. 915",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "Applies hadith isnād (chain of transmission) verification to annalistic world history—preserving competing accounts side by side.",
        summary:
          "Rather than forcing one smoothed narrative, al-Ṭabarī recorded rival eyewitness chains year by year from creation through the Abbasid caliphate.",
        repliesTo: [
          {
            id: "hist-eusebius",
            note: "Parallels universal sacred-to-imperial chronology while preserving multiple source chains.",
          },
        ],
      },
      {
        id: "hist-masudi",
        title: "The Meadows of Gold (Murūj al-dhahab)",
        author: "al-Masʿūdī",
        year: "947 – 956",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "A traveller from Baghdad mixes world history with geography, customs, seas and good stories.",
        summary: "Al-Masʿūdī travelled from Persia to India and East Africa and asked sailors, Jews, Christians and Zoroastrians for information. He gives as much room to peoples and climates as to rulers.",
        repliesTo: [
          {
            id: "hist-tabari",
            note: "Praises al-Ṭabarī's history, but drops his chains of transmitters for a readable narrative arranged by topic.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The geography of al-Jāḥiẓ and Ptolemy, which he criticises"
        ]
      },
      {
        id: "hist-sima-guang",
        title: "Comprehensive Mirror in Aid of Governance (Zizhi Tongjian)",
        author: "Sima Guang (司馬光)",
        year: "1084",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "east-asian-record",
        tagline: "Synthesizes 1,362 years of Chinese history into a chronological 'mirror' for emperors, cross-examining over 300 sources.",
        summary:
          "Sima Guang accompanied his 294-fascicle narrative with Kaoyi ('Examination of Differences') notes explaining why he chose one source over another.",
        repliesTo: [
          {
            id: "hist-sima-qian",
            note: "Returns from single-dynasty histories to multi-dynasty chronological synthesis.",
          },
          {
            id: "hist-ban-gu",
            note: "Cross-examines official dynastic histories against private chronicles.",
          },
        ],
      },
      {
        id: "hist-samguk-sagi",
        title: "Samguk Sagi (History of the Three Kingdoms, 三國史記)",
        author: "Kim Bu-sik",
        year: "1145",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "east-asian-record",
        tagline: "The oldest surviving history of Korea, written because scholars knew China's past better than their own.",
        summary: "Kim compiled annals, tables, treatises and biographies of Goguryeo, Baekje and Silla by order of King Injong. Later critics said that he favoured Silla and a Confucian, China-centred view.",
        repliesTo: [
          {
            id: "hist-sima-qian",
            note: "Uses the annals-and-biographies form created by Sima Qian for three Korean kingdoms at once.",
            cross: true
          },
          {
            id: "hist-sima-guang",
            note: "Draws on the Comprehensive Mirror for dates and events and follows its style of moral comment.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The lost Old History of the Three Kingdoms"
        ]
      },
      {
        id: "hist-kalhana",
        title: "Rājataraṅgiṇī (River of Kings)",
        author: "Kalhaṇa",
        year: "1148–1150",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "east-asian-record",
        tagline: "Breaks Sanskrit ahistorical myth with a dated, inscription-checked regional history of Kashmir.",
        summary:
          "Explicitly consulting royal charters, temple inscriptions, and coins, Kalhaṇa insisted a historian must be impartial like a judge.",
        repliesTo: [
          {
            id: "hist-royal-annals",
            note: "Combines epigraphic inscriptions and royal charters into continuous regional chronology.",
          },
        ],
      },
      {
        id: "hist-crusade-anna",
        title: "The Alexiad & Crusade Chronicles",
        author: "Anna Komnene, William of Tyre & Ibn al-Athīr",
        year: "c. 1100–1231",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "Records the Crusades from three colliding perspectives—Byzantine princess, Latin kingdom chancellor, and Muslim universal chronicler.",
        summary:
          "Reading Anna Komnene alongside William of Tyre and Ibn al-Athīr reveals how shared Mediterranean shocks looked utterly different across empires.",
        repliesTo: [
          {
            id: "hist-procopius",
            note: "Anna Komnene revives Attic Greek classical historiography at the Byzantine court.",
          },
          {
            id: "hist-tabari",
            note: "Ibn al-Athīr updates al-Ṭabarī's annalistic universal history through the Crusades.",
          },
        ],
      },
      {
        id: "hist-secret-mongols",
        title: "The Secret History of the Mongols",
        author: "Anonymous Mongol Chroniclers",
        year: "c. 1240",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "east-asian-record",
        tagline: "Preserves steppe oral epic, clan genealogy, and Genghis Khan's unvarnished inner politics from inside the Mongol court.",
        summary:
          "Written in Uyghur-Mongolian script shortly after Genghis Khan's death, it offers a rare indigenous steppe record of Eurasian conquest.",
        repliesTo: [
          {
            id: "hist-sima-guang",
            note: "Stands alongside Chinese bureaucratic records as an indigenous nomadic court chronicle.",
          },
        ],
      },
      {
        id: "hist-rashid-al-din",
        title: "Jāmiʿ al-Tawārīkh (Compendium of Chronicles)",
        author: "Rashīd al-Dīn Hamadānī",
        year: "1307–1316",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "Writes the first truly Eurasian world history—linking Mongol, Islamic, Chinese, Indian, and Frankish records in Ilkhanate Tabriz.",
        summary:
          "As Ilkhanate vizier, Rashīd al-Dīn convened Chinese, Mongol, Persian, and European informants to assemble a multi-civilizational chronicle.",
        repliesTo: [
          {
            id: "hist-tabari",
            note: "Expands Islamic universal history beyond West Asia to China and Europe.",
          },
          {
            id: "hist-secret-mongols",
            note: "Incorporates Mongol oral traditions into Persian imperial historiography.",
          },
        ],
      },
      {
        id: "hist-froissart",
        title: "Chronicles (Hundred Years' War)",
        author: "Jean Froissart",
        year: "c. 1369–1400",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "Interrogates knights, heralds, and peasants across Western Europe to capture chivalry, siegecraft, and the Peasants' Revolt.",
        summary:
          "Froissart turned late-medieval court chronicle into vivid eyewitness journalism of war and social upheaval.",
        repliesTo: [
          {
            id: "hist-bede",
            note: "Moves medieval European history out of monasteries into chivalric courts and eyewitness travel.",
          },
        ],
      },
      {
        id: "hist-ibn-khaldun",
        title: "Muqaddimah (Prolegomena to Kitāb al-ʿIbar)",
        author: "Ibn Khaldūn",
        year: "1377",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "sacred-medieval",
        tagline: "Founds 'the science of human civilization' (ʿilm al-ʿumrān) to test whether historical reports are sociologically possible.",
        summary:
          "Rejecting credulous copying of old chroniclers, Ibn Khaldūn argued historians must understand group solidarity (ʿaṣabiyyah), economics, and ecology.",
        repliesTo: [
          {
            id: "hist-masudi",
            note: "Ibn Khaldun calls al-Masʿūdī a model for historians, while correcting his credulity."
          },
          {
            id: "hist-tabari",
            note: "Critiques traditional isnād-only copying for neglecting social and material plausibility.",
          },
          {
            id: "hist-rashid-al-din",
            note: "Seeks underlying structural laws across universal dynastic cycles.",
          },
        ],
      },
      {
        id: "hist-joseon-sillok",
        title: "Veritable Records of the Joseon Dynasty (Joseon Wangjo Sillok)",
        author: "Joseon Royal Historians",
        year: "1392–1865",
        era: "hist-medieval-chronicles",
        universalEra: "medieval",
        tradition: "east-asian-record",
        tagline: "Institutionalizes 472 years of daily court records sealed even from the reigning king to protect historian independence.",
        summary:
          "Independent sagwan scribes recorded royal audiences verbatim, storing copies in four mountain archives so history could judge monarchs freely.",
        repliesTo: [
          {
            id: "hist-sima-guang",
            note: "Applies Confucian moral-mirror historiography with strict institutional scribe independence.",
          },
        ],
      },

      // === ERA 4: PHILOLOGY, GLOBAL ARCHIVES & ENLIGHTENMENT (11) ===
      {
        id: "hist-valla",
        title: "On the Donation of Constantine",
        author: "Lorenzo Valla",
        year: "1440",
        era: "hist-philology-enlightenment",
        universalEra: "renaissance-reformation",
        tradition: "critical-philology",
        tagline: "Proves an imperial forgery through anachronistic Latin vocabulary—launching modern textual and source criticism.",
        summary:
          "Showing that a 'fourth-century' papal grant used eighth-century terms, Valla made historical philology a weapon against institutional myth.",
        repliesTo: [
          {
            id: "hist-eusebius",
            note: "Subjects early church documents to rigorous linguistic and anachronism tests.",
          },
        ],
      },
      {
        id: "hist-machiavelli-guicciardini",
        title: "Florentine Histories & History of Italy",
        author: "Niccolò Machiavelli & Francesco Guicciardini",
        year: "1525 / 1540",
        era: "hist-philology-enlightenment",
        universalEra: "renaissance-reformation",
        tradition: "critical-philology",
        tagline: "Secularizes Renaissance history into statecraft lessons (Machiavelli) and skeptical, document-checked diplomatic realism (Guicciardini).",
        summary:
          "Guicciardini rejected Machiavelli's neat classical parallels, insisting archival letters and particular circumstances never repeat identically.",
        repliesTo: [
          {
            id: "hist-livy",
            note: "Machiavelli extracts political laws from Livy while Guicciardini doubts universal rules.",
          },
          {
            id: "hist-tacitus",
            note: "Revives Tacitean cynicism toward power and diplomatic motives.",
          },
        ],
      },
      {
        id: "hist-baburnama-akbarnama",
        title: "Baburnama & Akbarnama / Āʾīn-i Akbarī",
        author: "Emperor Babur & Abul Fazl",
        year: "1530 / 1598",
        era: "hist-philology-enlightenment",
        universalEra: "renaissance-reformation",
        tradition: "east-asian-record",
        tagline: "Pairs candid imperial autobiography (Babur) with statistical imperial gazetteer and administration records (Abul Fazl).",
        summary:
          "Babur's Chagatai memoir recorded flora, flaws, and battles with rare candor, while Akbarnama compiled Mughal revenue, castes, and calendars.",
        repliesTo: [
          {
            id: "hist-kalhana",
            note: "Akbar had the Kashmiri chronicle translated, and Abū'l-Fażl used it for Kashmir's history."
          },
          {
            id: "hist-rashid-al-din",
            note: "Continues Perso-Timurid court historiography into South Asian imperial administration.",
          },
        ],
      },
      {
        id: "hist-florentine-codex",
        title: "The Florentine Codex & First New Chronicle",
        author: "Bernardino de Sahagún (with Nahua scholars) & Felipe Guamán Poma de Ayala",
        year: "1545–1615",
        era: "hist-philology-enlightenment",
        universalEra: "renaissance-reformation",
        tradition: "global-modern",
        tagline: "Preserves bilingual Nahuatl-Spanish memory and Andean indigenous counter-history of Spanish conquest.",
        summary:
          "Nahua elders and Guamán Poma's illustrated 1,200-page letter to King Philip III left indispensable non-European testimony of colonial collision.",
        repliesTo: [
          {
            id: "hist-herodotus",
            note: "Uses ethnographic interviews and bilingual recording to preserve conquered cultures.",
          },
        ],
      },
      {
        id: "hist-jingbirok",
        title: "Jingbirok (The Book of Corrections, 懲毖錄)",
        author: "Yu Seong-ryong",
        year: "c. 1604",
        era: "hist-philology-enlightenment",
        universalEra: "renaissance-reformation",
        tradition: "east-asian-record",
        tagline: "The minister who led Korea through the Japanese invasions writes down what went wrong.",
        summary: "Yu describes the unready army, the flight of the court, Admiral Yi Sun-sin's victories and the hunger of the people, so that the mistakes would not be repeated. It was reprinted in Japan in 1695.",
        repliesTo: [
          {
            id: "hist-joseon-sillok",
            kind: "parallel",
            note: "Gives a participant's private account of the events that the court historians recorded in the Veritable Records.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Book of Songs, the source of the title: 'I have been chastised, I will guard against later trouble'"
        ]
      },
      {
        id: "hist-mabillon",
        title: "De re diplomatica (Diplomatics & Paleography)",
        author: "Jean Mabillon",
        year: "1681",
        era: "hist-philology-enlightenment",
        universalEra: "early-modern",
        tradition: "critical-philology",
        tagline: "Codifies the rules for authenticating medieval charters—ink, parchment, seals, and script—founding archival science.",
        summary:
          "Responding to Jesuit skepticism over Benedictine charters, Mabillon systematized diplomatics and paleography.",
        repliesTo: [
          {
            id: "hist-valla",
            note: "Expands Valla's philological forgery detection into systematic material charter authentication.",
          },
        ],
      },
      {
        id: "hist-huang-zhang",
        title: "Records of Ming Scholars & Evidential History (Kaozheng)",
        author: "Huang Zongxi & Zhang Xuecheng",
        year: "1676 / 1796",
        era: "hist-philology-enlightenment",
        universalEra: "early-modern",
        tradition: "east-asian-record",
        tagline: "Invents intellectual history (Huang) and argues 'the Six Classics are all history' grounded in local gazetteers (Zhang).",
        summary:
          "Qing evidential scholars (kaozheng) pioneered philological text-collation and institutional archive theory independently of Europe.",
        repliesTo: [
          {
            id: "hist-sima-guang",
            note: "Extends critical source examination into intellectual history and local archival theory.",
          },
        ],
      },
      {
        id: "hist-vico",
        title: "The New Science (Scienza Nuova)",
        author: "Giambattista Vico",
        year: "1725 / 1744",
        era: "hist-philology-enlightenment",
        universalEra: "early-modern",
        tradition: "critical-philology",
        tagline: "Declares 'verum ipsum factum'—humans can truly understand history because humans made it, unlike nature.",
        summary:
          "Against Cartesian rationalism, Vico read myth, law, and language as historical fossils of poetic, heroic, and human ages.",
        repliesTo: [
          {
            id: "hist-ibn-khaldun",
            note: "Parallels Ibn Khaldūn in seeking cyclical laws of civilizational rise and barbarism.",
          },
          {
            id: "hist-valla",
            note: "Turns philology from error-hunting into philosophical anthropology of past mentalities.",
          },
        ],
      },
      {
        id: "hist-voltaire-hume",
        title: "Essay on Manners & History of England",
        author: "Voltaire & David Hume",
        year: "1751–1762",
        era: "hist-philology-enlightenment",
        universalEra: "early-modern",
        tradition: "critical-philology",
        tagline: "Shifts Enlightenment history from kings and battles to commerce, manners, science, and global civilization.",
        summary:
          "Voltaire coined 'philosophy of history' and praised China alongside Europe, while Hume punctured English Whig party myths.",
        repliesTo: [
          {
            id: "hist-augustine-orosius",
            note: "Replaces sacred providence with secular progress of reason, commerce, and manners.",
          },
          {
            id: "hist-machiavelli-guicciardini",
            note: "Widens Renaissance political narrative to society, trade, and culture.",
          },
        ],
      },
      {
        id: "hist-norinaga-kokugaku",
        title: "Kojiki-den (Commentaries on the Kojiki)",
        author: "Motoori Norinaga",
        year: "1764–1798",
        era: "hist-philology-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "east-asian-record",
        tagline: "Reconstructs ancient Japanese phonology and worldview through 34 years of meticulous textual philology.",
        summary:
          "Norinaga's philological recovery of the Kojiki bypassed Chinese interpretive frames—though later co-opted by modern nationalism.",
        repliesTo: [
          {
            id: "hist-nihon-shoki",
            note: "Elevates the older Kojiki over the Sinified Nihon Shoki through close linguistic recovery.",
          },
          {
            id: "hist-huang-zhang",
            note: "Parallels Qing kaozheng evidential philology in Tokugawa Japan.",
          },
        ],
      },
      {
        id: "hist-gibbon",
        title: "The History of the Decline and Fall of the Roman Empire",
        author: "Edward Gibbon",
        year: "1776–1788",
        era: "hist-philology-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "critical-philology",
        tagline: "Fuses erudite Mabillon-style footnotes with ironic Enlightenment prose to chronicle Rome's 1,300-year transformation.",
        summary:
          "Gibbon married French archival erudition with British philosophical narrative—blaming Rome's fall on immoderate greatness and 'barbarism and religion.'",
        repliesTo: [
          {
            id: "hist-ammianus",
            note: "Gibbon relied on Ammianus and called him an accurate and faithful guide."
          },
          {
            id: "hist-tacitus",
            note: "Adopts Tacitean irony on imperial decadence across a thousand-year canvas.",
          },
          {
            id: "hist-mabillon",
            note: "Grounds Enlightenment narrative in Benedictine archival erudition.",
          },
          {
            id: "hist-voltaire-hume",
            note: "Brings Humean skepticism and philosophical scope to late antiquity.",
          },
        ],
      },
      {
        id: "hist-herder",
        title: "Ideas for the Philosophy of History of Humanity",
        author: "Johann Gottfried von Herder",
        year: "1784–1791",
        era: "hist-philology-enlightenment",
        universalEra: "revolution-idealism",
        tradition: "critical-philology",
        tagline: "Defends historical pluralism—every epoch and Volk has its own center of gravity rather than serving as a stepping-stone to Paris.",
        summary:
          "Attacking Enlightenment condescension toward the Middle Ages and non-European peoples, Herder launched historicism's empathy for difference.",
        repliesTo: [
          {
            id: "hist-vico",
            note: "Deepens Vico's insight that each age speaks its own poetic and cultural idiom.",
          },
          {
            id: "hist-voltaire-hume",
            note: "Rebukes Voltaire's linear Eurocentric progress in favor of cultural pluralism.",
          },
        ],
      },

      // === ERA 5: ARCHIVAL REVOLUTION, IDEALISM & HISTORICISM (10) ===
      {
        id: "hist-ranke",
        title: "Histories of the Latin and Teutonic Nations",
        author: "Leopold von Ranke",
        year: "1824",
        era: "hist-scientific-19c",
        universalEra: "revolution-idealism",
        tradition: "critical-philology",
        tagline: "Professionalizes academic history around seminar source criticism and showing 'how it essentially was' (wie es eigentlich gewesen).",
        summary:
          "Insisting on primary diplomatic archives over later memoirs, Ranke created the modern university history department and footnote discipline.",
        repliesTo: [
          {
            id: "hist-mabillon",
            note: "Moves archival source criticism from monastic charters into state diplomatic seminars.",
          },
          {
            id: "hist-herder",
            note: "Turns Herder's claim that 'every epoch is immediate to God' into archival method.",
          },
        ],
      },
      {
        id: "hist-hegel-history",
        title: "Lectures on the Philosophy of History",
        author: "G. W. F. Hegel",
        year: "1837",
        era: "hist-scientific-19c",
        universalEra: "revolution-idealism",
        tradition: "critical-philology",
        tagline: "Reads world history as the dialectical 'cunning of reason' realizing human freedom—sparking Rankean and Marxist rebellions.",
        summary:
          "Hegel's grand teleological synthesis inspired universal histories while provoking empirical archivists who hated forcing facts into metaphysical stages.",
        repliesTo: [
          {
            id: "hist-augustine-orosius",
            note: "Secularizes Christian providence into the rational dialectic of World Spirit.",
          },
          {
            id: "hist-herder",
            note: "Subsumes Herder's plural national spirits (Volksgeister) into one ascending dialectic.",
          },
        ],
      },
      {
        id: "hist-michelet-macaulay",
        title: "History of France & History of England",
        author: "Jules Michelet & Thomas Babington Macaulay",
        year: "1833–1855",
        era: "hist-scientific-19c",
        universalEra: "radical-19c",
        tradition: "critical-philology",
        tagline: "Writes sweeping Romantic national epics—Michelet resurrecting 'the people' from Paris archives, Macaulay celebrating Whig liberty.",
        summary:
          "At mid-century, history was bestselling literature, though Michelet's democratic sympathy and Macaulay's progressivism soon drew sharp critiques.",
        repliesTo: [
          {
            id: "hist-gibbon",
            note: "Carries literary narrative history into 19th-century national politics.",
          },
          {
            id: "hist-ranke",
            note: "Michelet mines French national archives while keeping Romantic narrative passion.",
          },
        ],
      },
      {
        id: "hist-marx-historical",
        title: "The German Ideology & The Eighteenth Brumaire",
        author: "Karl Marx",
        year: "1845 / 1852",
        era: "hist-scientific-19c",
        universalEra: "radical-19c",
        tradition: "social-annales",
        tagline: "Inverts Hegel—arguing modes of production and class struggle, not ideas or kings, drive historical change.",
        summary:
          "In The Eighteenth Brumaire ('people make their own history, but not under circumstances they choose'), Marx modeled structural social history.",
        repliesTo: [
          {
            id: "hist-hegel-history",
            note: "Stands Hegel's idealist philosophy of history on its materialist feet.",
          },
        ],
      },
      {
        id: "hist-mommsen-epigraphy",
        title: "History of Rome & Corpus Inscriptionum Latinarum",
        author: "Theodor Mommsen",
        year: "1854–1863",
        era: "hist-scientific-19c",
        universalEra: "radical-19c",
        tradition: "critical-philology",
        tagline: "Unites thousands of stone inscriptions, coins, and Roman law into 'Big Science' collective historical infrastructure.",
        summary:
          "Nobel laureate Mommsen proved non-literary material records—inscriptions and legal codes—could rewrite ancient history from the ground up.",
        repliesTo: [
          {
            id: "hist-ranke",
            note: "Extends Rankean rigor from paper archives to systematic epigraphy and law.",
          },
          {
            id: "hist-gibbon",
            note: "Replaces Gibbon's aristocratic synthesis with industrial-scale epigraphic evidence.",
          },
        ],
      },
      {
        id: "hist-burckhardt",
        title: "The Civilization of the Renaissance in Italy",
        author: "Jacob Burckhardt",
        year: "1860",
        era: "hist-scientific-19c",
        universalEra: "radical-19c",
        tradition: "critical-philology",
        tagline: "Pioneers cultural history—reading art, festivals, individualism, and statecraft as one interconnected epochal portrait.",
        summary:
          "Breaking from Ranke's diplomatic treaties, Burckhardt treated art and everyday culture as primary historical evidence.",
        repliesTo: [
          {
            id: "hist-ranke",
            note: "Rebels against his teacher Ranke's obsession with diplomatic statecraft.",
          },
          {
            id: "hist-machiavelli-guicciardini",
            note: "Reads Renaissance Italy's 'state as a work of art' through its own thinkers.",
          },
        ],
      },
      {
        id: "hist-turner-frontier",
        title: "The Significance of the Frontier in American History",
        author: "Frederick Jackson Turner",
        year: "1893",
        era: "hist-scientific-19c",
        universalEra: "radical-19c",
        tradition: "social-annales",
        tagline: "Shifts American history from European institutional germs to geography, environment, and the closing frontier.",
        summary:
          "Turner's frontier thesis sparked a century of debate over geography, settler colonialism, and environmental determinism.",
        repliesTo: [
          {
            id: "hist-ranke",
            note: "Applies geographic and social forces against purely constitutional history.",
          },
        ],
      },
      {
        id: "hist-shin-chaeho",
        title: "A New Reading of History (Doksa sillon) & Early History of Joseon",
        author: "Shin Chae-ho",
        year: "1908 – 1931",
        era: "hist-scientific-19c",
        universalEra: "twentieth-century",
        tradition: "global-modern",
        tagline: "History is the struggle of the 'I' with the 'not-I', and Korea's history belongs to its nation.",
        summary: "Shin moved the centre of Korean history from kings to the minjok, the ethnic nation, and to Goguryeo and Manchuria. He is honoured as an anti-colonial thinker, and historians today question his idea of a pure bloodline.",
        repliesTo: [
          {
            id: "hist-samguk-sagi",
            note: "Attacks Kim Bu-sik for shrinking Korea to the peninsula and bowing to China.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Liang Qichao's New Historiography (1902)",
          "Social Darwinism"
        ]
      },
      {
        id: "hist-spengler-toynbee",
        title: "The Decline of the West & A Study of History",
        author: "Oswald Spengler & Arnold J. Toynbee",
        year: "1918 / 1934–1961",
        era: "hist-scientific-19c",
        universalEra: "twentieth-century",
        tradition: "global-modern",
        tagline: "Revives macro-civilizational morphology after WWI—comparing 20+ civilizations through challenge-and-response.",
        summary:
          "Spengler's fatalist biological seasons and Toynbee's 12-volume comparative civilizations challenged Eurocentric nation-state history.",
        repliesTo: [
          {
            id: "hist-ibn-khaldun",
            note: "Toynbee explicitly hails Ibn Khaldūn's Muqaddimah as the greatest philosophy of history.",
          },
          {
            id: "hist-gibbon",
            note: "Generalizes Rome's decline into a comparative morphology of all civilizations.",
          },
        ],
      },
      {
        id: "hist-butterfield-whig",
        title: "The Whig Interpretation of History",
        author: "Herbert Butterfield",
        year: "1931",
        era: "hist-scientific-19c",
        universalEra: "twentieth-century",
        tradition: "critical-philology",
        tagline: "Exposes 'presentism'—the fallacy of dividing the past into heroes who sped up today and villains who slowed it down.",
        summary:
          "Butterfield taught historians to understand past actors on their own messy terms rather than as cheerleaders for modern outcomes.",
        repliesTo: [
          {
            id: "hist-michelet-macaulay",
            note: "Directly dismantles Macaulay-style progressive hero-vs.-villain history.",
          },
          {
            id: "hist-ranke",
            note: "Defends Rankean sympathy for the past's own horizon.",
          },
        ],
      },
      {
        id: "hist-dubois-reconstruction",
        title: "Black Reconstruction in America",
        author: "W. E. B. Du Bois",
        year: "1935",
        era: "hist-scientific-19c",
        universalEra: "twentieth-century",
        tradition: "social-annales",
        tagline: "Shatters racist Dunning School historiography by documenting enslaved workers' 'general strike' and Reconstruction democracy.",
        summary:
          "Du Bois's final chapter ('The Propaganda of History') exposed how academic archives systematically erased Black agency.",
        repliesTo: [
          {
            id: "hist-marx-historical",
            note: "Applies materialist class analysis to race, emancipation, and American labor.",
          },
          {
            id: "hist-turner-frontier",
            note: "Confronts white-settler American history with the centrality of slavery and Reconstruction.",
          },
        ],
      },

      // === ERA 6: ANNALES, HISTORY FROM BELOW & LINGUISTIC TURN (10) ===
      {
        id: "hist-bloch-febvre",
        title: "Annales & The Historian's Craft",
        author: "Marc Bloch & Lucien Febvre",
        year: "1929 / 1949",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "social-annales",
        tagline: "Replaces 'event history' of kings and treaties with total history—mentalities, climate, prices, and field patterns.",
        summary:
          "Drafted before Bloch's execution by the Gestapo, The Historian's Craft defined history as a humane detective science of human traces in time.",
        repliesTo: [
          {
            id: "hist-ranke",
            note: "Rebels against Rankean political-diplomatic 'event history' in favor of social structures.",
          },
          {
            id: "hist-burckhardt",
            note: "Expands cultural portraits into collective 'history of mentalities.'",
          },
        ],
      },
      {
        id: "hist-collingwood",
        title: "The Idea of History",
        author: "R. G. Collingwood",
        year: "1946",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "critical-philology",
        tagline: "Argues 'all history is the history of thought'—historians must critically re-enact past agents' reasoning, not copy 'scissors-and-paste' sources.",
        summary:
          "Collingwood bridged philosophy and archaeology, insisting evidence only speaks when the historian asks sharp questions.",
        repliesTo: [
          {
            id: "hist-vico",
            note: "Revives Vico's claim that mind understands human history from within.",
          },
          {
            id: "hist-butterfield-whig",
            note: "Formalizes how historians reconstruct past reasoning without presentist distortion.",
          },
        ],
      },
      {
        id: "hist-braudel",
        title: "The Mediterranean and the Mediterranean World (Longue Durée)",
        author: "Fernand Braudel",
        year: "1949",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "social-annales",
        tagline: "Splits historical time into three speeds: geological longue durée, economic conjunctures, and surface political events ('crests of foam').",
        summary:
          "Drafted in a WWII POW camp, Braudel made the sea, mountains, silver routes, and demographic tides the true protagonists of history.",
        repliesTo: [
          {
            id: "hist-bloch-febvre",
            note: "Realizes the Annales program at monumental geographic and structural scale.",
          },
        ],
      },
      {
        id: "hist-lowith",
        title: "Meaning in History",
        author: "Karl Löwith",
        year: "1949",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "critical-philology",
        tagline: "Argues modern secular 'philosophy of history' and Progress are disguised Hebrew-Christian eschatology.",
        summary:
          "Tracing Voltaire, Hegel, and Marx back to Augustine and Joachim of Fiore, Löwith questioned whether history has any secular ultimate meaning.",
        repliesTo: [
          {
            id: "hist-augustine-orosius",
            note: "Identifies Augustine as the true source of Western linear historical meaning.",
          },
          {
            id: "hist-hegel-history",
            note: "Unmasks Hegelian and Marxist teleology as secularized salvation history.",
          },
        ],
      },
      {
        id: "hist-carr",
        title: "What Is History?",
        author: "E. H. Carr",
        year: "1961",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "critical-philology",
        tagline: "Defines history as 'an unending dialogue between the present and the past'—distinguishing mere facts from historical facts.",
        summary:
          "Carr demolished naive nineteenth-century empiricism without surrendering to pure relativism.",
        repliesTo: [
          {
            id: "hist-ranke",
            note: "Critiques naive empiricist faith that archival facts speak for themselves.",
          },
          {
            id: "hist-collingwood",
            note: "Balances Collingwood's idealism with social-causal explanation.",
          },
        ],
      },
      {
        id: "hist-thompson-hobsbawm",
        title: "The Making of the English Working Class & The Age of Revolution",
        author: "E. P. Thompson & Eric Hobsbawm",
        year: "1962 / 1963",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "social-annales",
        tagline: "Launches 'history from below'—rescuing handloom weavers and ordinary rebels from 'the enormous condescension of posterity.'",
        summary:
          "British Marxist historians replaced rigid economic determinism with lived agency, ballads, riots, and dual-revolution syntheses.",
        repliesTo: [
          {
            id: "hist-marx-historical",
            note: "Frees Marxist historiography from Stalinist determinism by centering human agency.",
          },
          {
            id: "hist-dubois-reconstruction",
            note: "Shares Du Bois's commitment to recovering ordinary working people's agency.",
          },
        ],
      },
      {
        id: "hist-foucault-genealogy",
        title: "The Archaeology of Knowledge & Nietzsche, Genealogy, History",
        author: "Michel Foucault",
        year: "1969 / 1971",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "global-modern",
        tagline: "Replaces continuous progress with 'genealogy' and epistemic ruptures—tracing how madness, clinics, and prisons invent their subjects.",
        summary:
          "Foucault destabilized traditional intellectual history by showing archives themselves are battlegrounds of power/knowledge.",
        repliesTo: [
          {
            id: "hist-braudel",
            note: "Adapts Annales structural discontinuities into ruptures of discourse and power.",
          },
        ],
      },
      {
        id: "hist-hayden-white",
        title: "Metahistory: The Historical Imagination in Nineteenth-Century Europe",
        author: "Hayden White",
        year: "1973",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "global-modern",
        tagline: "Inaugurates the 'linguistic turn'—showing great historians emplot archives as Romance, Tragedy, Comedy, or Satire.",
        summary:
          "Analyzing Michelet, Ranke, Tocqueville, and Burckhardt, White argued historical writing is irreducibly literary and tropological.",
        repliesTo: [
          {
            id: "hist-michelet-macaulay",
            note: "Dissects 19th-century masters as competing literary emplotments.",
          },
          {
            id: "hist-carr",
            note: "Pushes Carr's dialogue between present and past into full narrative construction.",
          },
        ],
      },
      {
        id: "hist-ginzburg-davis",
        title: "The Cheese and the Worms & The Return of Martin Guerre",
        author: "Carlo Ginzburg & Natalie Zemon Davis",
        year: "1976 / 1983",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "social-annales",
        tagline: "Invents microhistory—magnifying a single sixteenth-century miller's trial or village impostor to illuminate hidden popular worlds.",
        summary:
          "Reading inquisitors' records 'against the grain,' Ginzburg and Davis bridged Braudel's macro-structures and individual lived drama.",
        repliesTo: [
          {
            id: "hist-braudel",
            note: "Shrinks Braudel's macro-Mediterranean down to a single village or trial.",
          },
          {
            id: "hist-thompson-hobsbawm",
            note: "Extends history from below into peasant cosmology and village identity.",
          },
        ],
      },
      {
        id: "hist-guha-subaltern",
        title: "Subaltern Studies & Gender as a Category of Historical Analysis",
        author: "Ranajit Guha & Joan Wallach Scott",
        year: "1982 / 1986",
        era: "hist-annales-social",
        universalEra: "twentieth-century",
        tradition: "global-modern",
        tagline: "Challenges elite nationalist and male-centered archives by centering peasant insurgency (Guha) and gender (Scott).",
        summary:
          "Subaltern Studies and feminist historiography proved that 'universal' historical narratives routinely treated elite men as the sole actors.",
        repliesTo: [
          {
            id: "hist-thompson-hobsbawm",
            note: "Adapts British 'history from below' to colonial South Asia and gender power.",
          },
          {
            id: "hist-foucault-genealogy",
            note: "Uses discourse analysis to read colonial and patriarchal archives against the grain.",
          },
        ],
      },

      // === ERA 7: GLOBAL DIVERGENCE, MEMORY & SCIENTIFIC RECORDS (10) ===
      {
        id: "hist-zinn-peoples",
        title: "A People's History of the United States & Reconstruction",
        author: "Howard Zinn & Eric Foner",
        year: "1980 / 1988",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "social-annales",
        tagline: "Brings 'history from below' into mainstream public consciousness and synthesizes post-civil-rights archival scholarship.",
        summary:
          "Zinn challenged textbook nationalism from the margins, while Foner built Du Bois's insights into modern academic consensus on Reconstruction.",
        repliesTo: [
          {
            id: "hist-dubois-reconstruction",
            note: "Foner directly vindicates and updates Du Bois's 1935 Reconstruction thesis.",
          },
          {
            id: "hist-thompson-hobsbawm",
            note: "Translates history from below into popular national synthesis.",
          },
        ],
      },
      {
        id: "hist-anderson-memory",
        title: "Imagined Communities & Les Lieux de Mémoire",
        author: "Benedict Anderson & Pierre Nora",
        year: "1983 / 1984",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Maps how print-capitalism, censuses, and monuments ('sites of memory') manufacture national historical consciousness.",
        summary:
          "Opening the 'memory boom,' Nora contrasted living organic memory with curated museums, archives, and state commemorations.",
        repliesTo: [
          {
            id: "hist-bloch-febvre",
            note: "Nora transforms Annales mentalities into the study of national memory sites.",
          },
        ],
      },
      {
        id: "hist-fukuyama-huntington",
        title: "The End of History & The Clash of Civilizations",
        author: "Francis Fukuyama & Samuel P. Huntington",
        year: "1992 / 1996",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Debates post-Cold War macro-history: Hegelian liberal convergence (Fukuyama) vs. enduring civilizational fault lines (Huntington).",
        summary:
          "Their clash revived nineteenth-century universal history for post-1989 geopolitics—provoking fierce empirical pushback.",
        repliesTo: [
          {
            id: "hist-hegel-history",
            note: "Fukuyama revives Kojève's Hegelian end of history after 1989.",
          },
          {
            id: "hist-spengler-toynbee",
            note: "Huntington revives Toynbee-style civilizational blocks for post-Cold War geopolitics.",
          },
        ],
      },
      {
        id: "hist-trouillot",
        title: "Silencing the Past: Power and the Production of History",
        author: "Michel-Rolph Trouillot",
        year: "1995",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Shows how power silences events at four moments: fact-making, archive-making, narrative-making, and retrospect—using the Haitian Revolution.",
        summary:
          "Bridging empirical archival rigor and postmodern critique, Trouillot explained why the Haitian Revolution was long 'unthinkable' in Western history.",
        repliesTo: [
          {
            id: "hist-hayden-white",
            note: "Grounds White's narrative theory in material power over who builds and controls archives.",
          },
          {
            id: "hist-guha-subaltern",
            note: "Parallel to Subaltern Studies, exposes colonial silencing at the source.",
          },
        ],
      },
      {
        id: "hist-diamond-christian",
        title: "Guns, Germs, and Steel & Maps of Time (Big History)",
        author: "Jared Diamond & David Christian",
        year: "1997 / 2004",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Zooms out past human writing to biogeography, domesticable crops, and cosmic 'Big History' from the Big Bang to the Anthropocene.",
        summary:
          "Synthesizing archaeology, ecology, and astrophysics, Big History challenged human-only timelines while drawing critique for downplaying agency.",
        repliesTo: [
          {
            id: "hist-braudel",
            note: "Pushes Braudel's ecological longue durée back to cosmic and evolutionary scales.",
          },
        ],
      },
      {
        id: "hist-pomeranz-global",
        title: "The Great Divergence & Connected Histories",
        author: "Kenneth Pomeranz & Sanjay Subrahmanyam",
        year: "2000",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "social-annales",
        tagline: "Shows Europe and Qing China were economically comparable until c. 1800—explaining divergence via coal and New World colonies.",
        summary:
          "Pomeranz's California School and Subrahmanyam's 'connected histories' dismantled Eurocentric inevitability with quantitative global comparison.",
        repliesTo: [
          {
            id: "hist-braudel",
            note: "Updates Braudel's world-economy comparisons with quantitative East Asian data.",
          },
          {
            id: "hist-spengler-toynbee",
            note: "Replaces sealed civilizational boxes with connected Eurasian trade and contingency.",
          },
        ],
      },
      {
        id: "hist-chakrabarty",
        title: "Provincializing Europe & The Climate of History",
        author: "Dipesh Chakrabarty",
        year: "2000 / 2009",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Argues European categories are indispensable yet inadequate for non-Western pasts—then merges human and planetary geological history.",
        summary:
          "Chakrabarty showed the Anthropocene collapses the old divide between natural history and human political history.",
        repliesTo: [
          {
            id: "hist-guha-subaltern",
            note: "Extends Subaltern Studies into postcolonial epistemology and planetary climate crisis.",
          },
          {
            id: "hist-vico",
            note: "Argues the Anthropocene breaks Vico's split between human-made history and nature.",
          },
        ],
      },
      {
        id: "hist-oral-public",
        title: "Oral Tradition as History & Voices of Memory",
        author: "Jan Vansina, Alessandro Portelli & Svetlana Alexievich",
        year: "1985–2010",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "social-annales",
        tagline: "Validates African oral genealogies and twentieth-century polyphonic witness testimony as indispensable historical archives.",
        summary:
          "Where Ranke trusted only written state paper, Vansina, Portelli, and Nobel laureate Alexievich proved oral memory reveals truths archives omit.",
        repliesTo: [
          {
            id: "hist-herodotus",
            note: "Reclaims Herodotus's oral witness inquiry with rigorous modern methodology.",
          },
          {
            id: "hist-trouillot",
            note: "Counters paper-archive silences through recorded oral testimony.",
          },
        ],
      },
      {
        id: "hist-graeber-wengrow",
        title: "The Dawn of Everything",
        author: "David Graeber & David Wengrow",
        year: "2021",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Uses recent archaeology to refute linear 'band → tribe → state' evolution, showing early humans experimented with cities and freedom.",
        summary:
          "Challenging both Rousseauvian innocence and Diamond's determinism, Graeber and Wengrow restored political imagination to prehistory.",
        repliesTo: [
          {
            id: "hist-diamond-christian",
            note: "Rebuts geographical determinism in favor of prehistoric political agency.",
          },
          {
            id: "hist-florentine-codex",
            note: "Highlights indigenous critiques of European hierarchy in shaping Enlightenment thought.",
          },
        ],
      },
      {
        id: "hist-adna-digital",
        title: "Ancient DNA, LIDAR Archaeology & Born-Digital Records",
        author: "David Reich, Paleogenetics & Digital Archives",
        year: "2015–Present",
        era: "hist-global-digital",
        universalEra: "later",
        tradition: "global-modern",
        tagline: "Reads human genomes, laser-scanned rainforest cities, and ephemeral web archives—rewriting prehistory while risking a digital Dark Age.",
        summary:
          "Paleogenetics and LIDAR reveal forgotten migrations and Amazonian cities, even as link rot, platform silos, and synthetic media threaten future historians' primary sources.",
        repliesTo: [
          {
            id: "hist-mommsen-epigraphy",
            note: "Extends Mommsen's non-literary material evidence to genomes, isotopes, and LIDAR.",
          },
          {
            id: "hist-diamond-christian",
            note: "Tests macro-historical migration models directly against ancient DNA.",
          },
          {
            id: "hist-trouillot",
            note: "Warns that fragile born-digital records and algorithmic curation create new archival silences.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "literature-aesthetics",
    name: "Literature & Aesthetics",
    shortName: "Literature",
    color: "#7e22ce",
    soft: "#f3e8ff",
    subtitle:
      "From Homer, Bharata, and Murasaki Shikibu through Dante, Shakespeare, Kant, Dostoevsky, Joyce, Benjamin, Mishima, and Jameson",
    emptyIntro:
      "Literature & Aesthetics traces how poetics, narrative, and artistic form reply to one another—from Greek epic and tragedy, Indian rasa theory, and Japanese mono no aware to the modern novel, Critical Theory, and postmodernism.",
    storageKeys: {
      books: "ptree_custom_books_v1:literature-aesthetics",
      progress: "ptree_progress_v1:literature-aesthetics",
    },
    traditions: [
      { id: "epic-tragedy", label: "Epic, Myth & Tragedy", color: "#b45309", soft: "#fef3c7" },
      { id: "aesthetics", label: "Aesthetics & Poetics", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "novel", label: "The Novel & Realism", color: "#0f766e", soft: "#ccfbf1" },
      { id: "modernism", label: "Modernism & Criticism", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "east-asia", label: "East Asian & Japanese", color: "#be123c", soft: "#ffe4e6" },
      { id: "postmodern", label: "Myth, Media & Postmodern", color: "#334155", soft: "#e2e8f0" },
    ],
    eras: [
      {
        id: "antiquity",
        label: "Antiquity: Epic, Tragedy & Poetics",
        period: "c. 750 BC – 200 AD",
        universalEra: "antiquity-roots",
      },
      {
        id: "medieval-renaissance",
        label: "Medieval Vision & Renaissance",
        period: "1000 – 1667",
        universalEra: "medieval",
      },
      {
        id: "enlightenment-sublime",
        label: "Taste, The Sublime & East Asian Poetics",
        period: "1689 – 1795",
        universalEra: "early-modern",
      },
      {
        id: "romanticism-realism",
        label: "Romanticism, Gothic & 19th-Century Novel",
        period: "1795 – 1897",
        universalEra: "revolution-idealism",
      },
      {
        id: "modernism",
        label: "Modernism & Early 20th-Century Criticism",
        period: "1913 – 1936",
        universalEra: "twentieth-century",
      },
      {
        id: "mid-century-theory",
        label: "Postwar Fiction & Critical Theory",
        period: "1944 – 1967",
        universalEra: "twentieth-century",
      },
      {
        id: "postmodern-contemporary",
        label: "Postmodernism, Canon & Contemporary Aesthetics",
        period: "1967 – 1989",
        universalEra: "twentieth-century",
      },
      {
        id: "later",
        label: "Since 1990: World Literature, Memory & Sincerity",
        period: "1990 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "lit-homer",
      "lit-plato",
      "lit-aristotle",
      "lit-dante",
      "lit-cervantes",
      "lit-shakespeare",
      "lit-kant-judgment",
      "lit-goethe",
      "lit-dostoevsky",
      "lit-nietzsche-tragedy",
      "lit-joyce",
      "lit-benjamin",
      "lit-adorno",
      "lit-barthes",
      "lit-jameson",
    ],
    books: [
      // 1. Antiquity (7)
      {
        id: "lit-homer",
        title: "The Iliad & The Odyssey",
        author: "Homer",
        year: "c. 750 BC",
        era: "antiquity",
        tradition: "epic-tragedy",
        tagline: "Wrath, homecoming, and the tragic mortality that defines Western epic.",
        summary:
          "Establishes the foundational archetypes of Western narrative: Achilles's tragic choice between short glory and long life in the Iliad, and Odysseus's cunning endurance and homecoming in the Odyssey.",
        repliesTo: [],
      },
      {
        id: "lit-tragedians",
        title: "Oresteia, Oedipus Rex & Medea",
        author: "Aeschylus, Sophocles & Euripides",
        year: "458 – 431 BC",
        era: "antiquity",
        tradition: "epic-tragedy",
        tagline: "Civic tragedy: fate, hubris, and suffering turned into Athenian democratic self-examination.",
        summary:
          "Transforms Homeric myth into live Athenian theater. Aeschylus traces blood-feud into civic law; Sophocles exposes blind tragic knowledge in Oedipus; Euripides probes psychological passion and the victims of war.",
        repliesTo: [
          {
            id: "lit-homer",
            note: "Adapts Homeric heroic myth into civic Athenian drama confronting fate, guilt, and justice.",
          },
        ],
      },
      {
        id: "lit-plato",
        title: "Republic (Critique of Poetry) & Symposium",
        author: "Plato",
        year: "c. 380 BC",
        era: "antiquity",
        tradition: "aesthetics",
        tagline: "Bans Homer's imitative poetry from the ideal city while ascending toward Beauty itself.",
        summary:
          "Launches 'the ancient quarrel between philosophy and poetry.' In Republic X, Plato charges art with being a third-hand copy of appearances that inflames irrational passions; in the Symposium, he elevates eros toward the eternal Form of Beauty.",
        repliesTo: [
          {
            id: "lit-homer",
            note: "Challenges Homer's authority as Greece's moral educator, arguing mimetic poetry deceives and destabilizes the soul.",
          },
          {
            id: "lit-tragedians",
            note: "Critiques tragic theater for feeding grief and pity rather than rational self-mastery.",
          },
        ],
      },
      {
        id: "lit-aristotle",
        title: "Poetics",
        author: "Aristotle",
        year: "c. 335 BC",
        era: "antiquity",
        tradition: "aesthetics",
        tagline: "Mimesis reveals universal truth; tragedy purifies pity and fear through catharsis.",
        summary:
          "Replies directly to Plato's ban on poetry. Argues imitation (mimesis) is natural to humans and more philosophical than history because it shows universal patterns, while tragedy achieves emotional healing (catharsis) via plot, reversal, and recognition.",
        repliesTo: [
          {
            id: "lit-plato",
            note: "Defends poetry against Plato's condemnation by showing mimesis teaches universals and purifies emotion (catharsis).",
          },
          {
            id: "lit-tragedians",
            note: "Draws his model of tragic plot and recognition directly from Sophocles's Oedipus Rex.",
          },
        ],
      },
      {
        id: "lit-virgil",
        title: "The Aeneid",
        author: "Virgil",
        year: "19 BC",
        era: "antiquity",
        universalEra: "classical-late",
        tradition: "epic-tragedy",
        tagline: "Reworks Homer for Rome: personal longing sacrificed to imperial duty (pietas).",
        summary:
          "Answers both the Iliad and Odyssey in Latin epic—shifting from Achilles's private glory to Aeneas's bittersweet burden of founding Rome, haunted by the cost paid by Dido and Turnus.",
        repliesTo: [
          {
            id: "lit-homer",
            note: "Fuses Odyssey (wandering) and Iliad (war) into a Roman epic of duty and imperial destiny.",
          },
        ],
      },
      {
        id: "lit-longinus",
        title: "On the Sublime (Peri Hypsous)",
        author: "Longinus",
        year: "1st – 3rd c. AD",
        era: "antiquity",
        universalEra: "classical-late",
        tradition: "aesthetics",
        tagline: "Great art does not merely persuade — it strikes like lightning and transports the soul.",
        summary:
          "Breaks with dry rhetorical rules to define the Sublime (hypsos): overwhelming grandeur of thought and passion that sweeps the reader away—citing both Homer and Genesis ('Let there be light').",
        repliesTo: [
          {
            id: "lit-aristotle",
            note: "Shifts criticism from well-crafted plot rules to the ecstatic transport of the Sublime.",
          },
          {
            id: "lit-homer",
            note: "Celebrates Homer's oceanic grandeur as the prime model of sublime style.",
          },
        ],
      },
      {
        id: "lit-bharata",
        title: "Nāṭyaśāstra (Theory of Rasa)",
        author: "Bharata Muni",
        year: "c. 200 BC – 200 AD",
        era: "antiquity",
        universalEra: "classical-late",
        tradition: "aesthetics",
        tagline: "Art distills raw emotion (bhāva) into savored aesthetic essence (rasa).",
        summary:
          "Foundational Sanskrit treatise on drama, music, and poetics. Explains how performance transforms everyday personal feelings into eight (later nine) universal aesthetic flavors (rasas) savored with detached delight by the sensitive spectator.",
        repliesTo: [],
      },

      // 2. Medieval & Renaissance (7)
      {
        id: "lit-wenxin-diaolong",
        title: "The Literary Mind and the Carving of Dragons (Wenxin diaolong, 文心雕龍)",
        author: "Liu Xie",
        year: "c. 501",
        era: "antiquity",
        universalEra: "classical-late",
        tradition: "east-asia",
        tagline: "Writing is the pattern of heaven and earth made visible through the human mind.",
        summary: "In fifty chapters Liu surveys the genres of Chinese writing and then explains imagination, style, wind and bone, and the understanding reader. It is the first systematic book of Chinese literary criticism.",
        repliesTo: [],
        repliesToExternal: [
          "Lu Ji's Rhapsody on Literature and Cao Pi's Discourse on Literature",
          "The Confucian classics and the Buddhist scholarship of Dinglin Temple"
        ]
      },
      {
        id: "lit-li-bai-du-fu",
        title: "Tang Poems: 'Drinking Alone under the Moon' & 'Spring View'",
        author: "Li Bai & Du Fu",
        year: "c. 740 – 770",
        era: "medieval-renaissance",
        universalEra: "early-medieval",
        tradition: "east-asia",
        tagline: "One poet drinks with the moon, the other looks at a ruined capital: two ways of being a great poet.",
        summary: "The friends met in 744. Li Bai is known for ease, wine and Daoist fantasy, Du Fu for exact form and for making the An Lushan war and ordinary suffering a subject of poetry. Later centuries ranked them together at the top.",
        repliesTo: [
          {
            id: "lit-wenxin-diaolong",
            kind: "parallel",
            note: "Works in the shi forms whose history Liu Xie had described; no direct use of his book is claimed.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Book of Songs, the Songs of Chu and the poetry of Tao Yuanming"
        ]
      },
      {
        id: "lit-manyoshu",
        title: "Man'yōshū (Collection of Ten Thousand Leaves, 『万葉集』)",
        author: "Ōtomo no Yakamochi and others",
        year: "c. 759",
        era: "medieval-renaissance",
        universalEra: "early-medieval",
        tradition: "east-asia",
        tagline: "The oldest large collection of Japanese poetry, with poems by emperors, women, soldiers and unnamed people.",
        summary: "About 4,500 poems are written in Chinese characters used partly for their sound, before Japan had its own syllabary. Later scholars looked in it for a Japanese voice older than Chinese influence.",
        repliesTo: [],
        repliesToExternal: [
          "The Chinese anthology Wen xuan (Selections of Refined Literature)",
          "Older Japanese song"
        ]
      },
      {
        id: "lit-bai-juyi",
        title: "The Song of Everlasting Sorrow (長恨歌) & Collected Works",
        author: "Bai Juyi",
        year: "806 – 845",
        era: "medieval-renaissance",
        universalEra: "early-medieval",
        tradition: "east-asia",
        tagline: "An emperor's love ruins the empire, and he spends his old age looking for her ghost.",
        summary: "Bai's ballad on Emperor Xuanzong and Yang Guifei was sung across China in his lifetime. He also asked for plain poems that report injustice to rulers. His collected works were the best-known Chinese poetry in Heian Japan.",
        repliesTo: [
          {
            id: "lit-li-bai-du-fu",
            note: "Praises Du Fu for his poems on social suffering and wishes that there were more of them.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The folk-song (yuefu) tradition"
        ]
      },
      {
        id: "lit-anandavardhana",
        title: "Dhvanyāloka (Light on Suggestion)",
        author: "Ānandavardhana",
        year: "c. 850",
        era: "medieval-renaissance",
        universalEra: "early-medieval",
        tradition: "aesthetics",
        tagline: "The soul of poetry is what the words suggest, not what they say.",
        summary: "The Kashmiri critic argues that suggestion (dhvani) is a third power of language beside literal and figurative meaning, and that the best poems suggest a rasa. His theory changed all later Sanskrit criticism.",
        repliesTo: [
          {
            id: "lit-bharata",
            note: "Carries Bharata's rasa from the theatre into poetry of every kind and explains how words can evoke it.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The older Kashmiri critics of poetic figures, Bhāmaha and Udbhaṭa"
        ]
      },
      {
        id: "lit-kokinshu",
        title: "Kokin Wakashū, with the Kana Preface",
        author: "Ki no Tsurayuki and others",
        year: "c. 905",
        era: "medieval-renaissance",
        universalEra: "medieval",
        tradition: "east-asia",
        tagline: "Japanese poetry has the human heart for its seed and grows into countless leaves of words.",
        summary: "The first anthology of Japanese verse ordered by an emperor arranges its poems by the seasons and the course of love. Tsurayuki's preface, in Japanese and not Chinese, became the founding text of Japanese poetics.",
        repliesTo: [
          {
            id: "lit-manyoshu",
            note: "Presents itself as the successor of the Man'yōshū and praises its poet Hitomaro, but favours wit and indirectness over directness.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Great Preface to the Chinese Book of Songs"
        ]
      },
      {
        id: "lit-sei-shonagon",
        title: "The Pillow Book (『枕草子』)",
        author: "Sei Shōnagon",
        year: "c. 1002",
        era: "medieval-renaissance",
        universalEra: "medieval",
        tradition: "east-asia",
        tagline: "A court lady lists what is delightful, what is hateful, and what makes the heart beat faster.",
        summary: "Lists, sketches and court anecdotes give a sharp picture of life around Empress Teishi. It is the first great example of the loose Japanese essay form later called zuihitsu.",
        repliesTo: [
          {
            id: "lit-kokinshu",
            note: "Assumes that every reader knows the Kokinshū by heart; one episode is a test of quoting its poems.",
            cross: false
          },
          {
            id: "lit-bai-juyi",
            note: "Shows off her knowledge of Bai Juyi by raising a blind to act out a line of his about snow.",
            cross: false
          }
        ]
      },
      {
        id: "lit-genji",
        title: "The Tale of Genji (『源氏物語』)",
        author: "Murasaki Shikibu",
        year: "c. 1008",
        era: "medieval-renaissance",
        tradition: "east-asia",
        tagline: "World's first great psychological novel — courtly longing, impermanence, and mono no aware.",
        summary:
          "Follows Prince Genji and succeeding generations in Heian Japan through shifting seasons, poetry exchanges, and heartbreak—exploring Buddhist impermanence and acute emotional sensitivity to fleeting beauty.",
        repliesToExternal: ["Bai Juyi's poetry and the waka tradition of the Heian court"],
        repliesTo: [],
      },
      {
        id: "lit-ibn-hazm",
        title: "The Ring of the Dove (Ṭawq al-ḥamāma)",
        author: "Ibn Ḥazm of Córdoba",
        year: "c. 1022",
        era: "medieval-renaissance",
        universalEra: "medieval",
        tradition: "aesthetics",
        tagline: "A strict theologian writes a frank and tender book about falling in love.",
        summary: "Written in exile after civil war had destroyed Umayyad Córdoba, it treats the signs, messengers, secrecy and loss of love, with examples from people he knew. Its relation to the love poetry of the troubadours is still disputed.",
        repliesTo: [
          {
            id: "lit-plato",
            note: "Reports the idea that love is the reunion of divided souls, which goes back to Plato's Symposium through Arabic sources.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Ibn Dāwūd's Book of the Flower"
        ]
      },
      {
        id: "lit-dante",
        title: "The Divine Comedy",
        author: "Dante Alighieri",
        year: "1308 – 1320",
        era: "medieval-renaissance",
        tradition: "epic-tragedy",
        tagline: "Vernacular Italian epic guided by Virgil and Beatrice from Hell through Purgatory to Paradise.",
        summary:
          "Synthesizes classical epic, Aristotelian-Thomistic philosophy, and Christian mysticism in vernacular Tuscan Italian. Virgil (human reason) guides Dante through Inferno and Purgatorio until Beatrice (grace and love) leads him into the Beatific Vision.",
        repliesTo: [
          {
            id: "lit-virgil",
            note: "Takes Virgil literally as guide and literary father while surpassing pagan epic in Christian vision.",
            cross: false,
          },
          {
            id: "lit-aristotle",
            note: "Structures moral punishments and virtues in Inferno and Purgatorio on Aristotle's Ethics.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-zeami",
        title: "Fūshikaden (Style and the Flower — Yūgen)",
        author: "Zeami Motokiyo",
        year: "1400 – 1418",
        era: "medieval-renaissance",
        tradition: "east-asia",
        tagline: "Noh theater aesthetics: mysterious depth (yūgen), disciplined stillness, and 'the flower' (hana).",
        summary:
          "Codifies Japanese Noh performance in secret treatises. Drawing on court poetry and Zen discipline, Zeami teaches that supreme beauty (yūgen) blooms when outward movement stills into resonant, subtle suggestion.",
        repliesTo: [
          {
            id: "lit-genji",
            note: "Draws Heian courtly grace and mono no aware into Noh's ghostly elegance (yūgen).",
          },
        ],
      },
      {
        id: "lit-rabelais",
        title: "Gargantua and Pantagruel",
        author: "François Rabelais",
        year: "1532 – 1564",
        era: "medieval-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "novel",
        tagline: "Carnivalesque grotesque laughter toppling solemn Scholastic dogma.",
        summary:
          "Unleashes exuberant bawdy comedy, linguistic invention, and giant appetites against medieval asceticism and Sorbonnist pedantry—later theorized by Bakhtin as the subversive voice of carnival.",
        repliesTo: [
          {
            id: "lit-dante",
            note: "Answers solemn medieval allegory with earthly bodily laughter and humanist parody.",
          },
        ],
      },
      {
        id: "lit-cervantes",
        title: "Don Quixote",
        author: "Miguel de Cervantes",
        year: "1605 / 1615",
        era: "medieval-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "novel",
        tagline: "Birth of the modern novel: chivalric romance collides with disenchanted reality.",
        summary:
          "Replies to medieval chivalric romances by sending an aging reader out into dusty Spain, pitting Quixote's noble delusions against Sancho Panza's earthy realism—and inventing metafiction in Part II.",
        repliesTo: [
          {
            id: "lit-rabelais",
            note: "Channels Renaissance comic irony into sustained psychological dialogue and novelistic realism.",
          },
        ],
      },
      {
        id: "lit-shakespeare",
        title: "Hamlet, King Lear & The Tempest",
        author: "William Shakespeare",
        year: "c. 1600 – 1611",
        era: "medieval-renaissance",
        universalEra: "renaissance-reformation",
        tradition: "epic-tragedy",
        tagline: "Inner divided consciousness, stripped-down tragic suffering, and the theater's own mirror.",
        summary:
          "Breaks classical neoclassical unities to stage the full range of human interiority—from Hamlet's paralyzed self-reflection and Lear's stripped-bare storm to Prospero's farewell to theatrical illusion.",
        repliesTo: [
          {
            id: "lit-tragedians",
            note: "Reimagines ancient tragedy without strict chorus or unities, magnifying inner psychological conflict.",
            cross: false,
          },
          {
            id: "lit-aristotle",
            note: "Defies rigid neoclassical rules of time and place while deepening tragic recognition.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-milton",
        title: "Paradise Lost",
        author: "John Milton",
        year: "1667",
        era: "medieval-renaissance",
        universalEra: "early-modern",
        tradition: "epic-tragedy",
        tagline: "Rewrites classical epic to 'justify the ways of God to men' — and gives Satan tragic grandeur.",
        summary:
          "Replies to Homer, Virgil, and Dante by composing a blank-verse English epic on the Fall of Satan and Adam & Eve—inadvertently making Satan's defiant rebellion one of literature's most magnetic voices.",
        repliesTo: [
          {
            id: "lit-dante",
            note: "Replaces Dante's medieval Catholic cosmology with Protestant blank-verse epic.",
          },
          {
            id: "lit-virgil",
            note: "Subverts martial Roman epic heroism by locating true heroism in patience and obedience.",
            cross: true,
          },
          {
            id: "lit-homer",
            note: "Echoes Homeric councils and invocations while claiming a higher spiritual Muse.",
            cross: true,
          },
        ],
      },

      // 3. Enlightenment, Taste & The Sublime (5)
      {
        id: "lit-basho",
        title: "The Narrow Road to the Deep North (『奥の細道』)",
        author: "Matsuo Bashō",
        year: "1694",
        era: "enlightenment-sublime",
        tradition: "east-asia",
        tagline: "Haibun travelogue turning fleeting everyday instants into timeless stillness (sabi).",
        summary:
          "Elevated comic linked verse (haikai) into spare, meditative art. Through a 1,500-mile journey across northern Japan, Bashō captures impermanence and lonely quietude (sabi) in 17-syllable haiku.",
        repliesTo: [
          {
            id: "lit-zeami",
            note: "Translates Noh's yūgen and Zen stillness into austere poetic travelogue and haiku.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-burke-sublime",
        title: "A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful",
        author: "Edmund Burke",
        year: "1757",
        era: "enlightenment-sublime",
        tradition: "aesthetics",
        tagline: "Separates the gentle Beautiful from the terrifying Sublime — delight rooted in danger at a safe distance.",
        summary:
          "Grounds aesthetics in human psychology and physiology: beauty arises from smallness, smoothness, and social love; the Sublime arises from vastness, obscurity, and terror contemplated from safety.",
        repliesTo: [
          {
            id: "lit-longinus",
            note: "Shifts Longinus's rhetorical Sublime into an empirical psychological theory of terror and awe.",
            cross: false,
          },
          {
            id: "lit-milton",
            note: "Cites Milton's shadowy descriptions of Hell and Death as prime examples of sublime obscurity.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-norinaga-aware",
        title: "Mono no Aware (The Poetics of The Tale of Genji)",
        author: "Motoori Norinaga",
        year: "1763 / 1796",
        era: "enlightenment-sublime",
        tradition: "east-asia",
        tagline: "Defends literature's autonomy from Confucian moralizing: art moves the heart (mono no aware).",
        summary:
          "Replies to didactic Confucian and Buddhist critics who judged fiction by moral lessons. Argues The Tale of Genji's greatness lies purely in its deep, unforced sensitivity to human emotion (mono no aware).",
        repliesTo: [
          {
            id: "lit-genji",
            note: "Codifies mono no aware from The Tale of Genji as the defining principle of Japanese aesthetics.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-kant-judgment",
        title: "Critique of the Power of Judgment",
        author: "Immanuel Kant",
        year: "1790",
        era: "enlightenment-sublime",
        universalEra: "revolution-idealism",
        tradition: "aesthetics",
        tagline: "Disinterested pleasure, 'purposiveness without a purpose,' and the moral grandeur of the Sublime.",
        summary:
          "Answers Burke's empiricism and bridges nature and freedom: aesthetic taste is universal yet concept-free ('disinterested delight'), while the Sublime reveals human reason's superiority over overwhelming nature.",
        repliesTo: [
          {
            id: "lit-burke-sublime",
            note: "Transforms Burke's physiological terror into a transcendental triumph of moral reason over sensibility.",
          },
        ],
      },
      {
        id: "lit-schiller",
        title: "On the Aesthetic Education of Man",
        author: "Friedrich Schiller",
        year: "1795",
        era: "enlightenment-sublime",
        universalEra: "revolution-idealism",
        tradition: "aesthetics",
        tagline: "Only through the 'play drive' (Spieltrieb) of beauty can divided modern humans become truly free.",
        summary:
          "Replies to Kant and the French Revolution's Terror: political freedom fails if people remain torn between raw appetite and abstract duty. Aesthetic play harmonizes sense and reason—making beauty the school of freedom.",
        repliesTo: [
          {
            id: "lit-kant-judgment",
            note: "Turns Kant's disinterested aesthetic judgment into a social-political cure for modern fragmentation.",
          },
        ],
      },

      // 4. Romanticism, Gothic & 19th-Century Novel (10)
      {
        id: "lit-goethe",
        title: "Faust & The Sorrows of Young Werther",
        author: "Johann Wolfgang von Goethe",
        year: "1774 / 1808 – 1832",
        era: "romanticism-realism",
        tradition: "epic-tragedy",
        tagline: "Modern striving without rest: Werther's Romantic longing and Faust's pact with Mephistopheles.",
        summary:
          "Captures Europe's turn from Enlightenment balance to Romantic striving. In Faust, restless human aspiration—building, conquering, desiring—becomes the tragic engine of modernity itself.",
        repliesTo: [
          {
            id: "lit-shakespeare",
            note: "Breaks neoclassical restraint under Shakespeare's inspiration to stage cosmic modern striving.",
            cross: false,
          },
          {
            id: "lit-schiller",
            note: "Born in close Weimar dialogue with Schiller on classical form and modern tragedy.",
          },
        ],
      },
      {
        id: "lit-hyegyeong",
        title: "The Memoirs of Lady Hyegyeong (Hanjungnok, 恨中錄)",
        author: "Lady Hyegyeong",
        year: "1795 – 1805",
        era: "romanticism-realism",
        universalEra: "revolution-idealism",
        tradition: "novel",
        tagline: "A crown princess explains how the king came to lock her husband in a rice chest until he died.",
        summary: "In four memoirs written over ten years she defends her family and describes the madness of Prince Sado in 1762. Written in Korean script, it is one of the great works of Korean prose.",
        repliesTo: [],
        repliesToExternal: [
          "The palace writing of women in Hangul",
          "Confucian memorials and family injunctions"
        ]
      },
      {
        id: "lit-wordsworth-coleridge",
        title: "Lyrical Ballads & Biographia Literaria",
        author: "William Wordsworth & S.T. Coleridge",
        year: "1798 / 1817",
        era: "romanticism-realism",
        tradition: "aesthetics",
        tagline: "'Spontaneous overflow of powerful feelings' — everyday speech, nature, and the creative imagination.",
        summary:
          "Rebels against 18th-century aristocratic neoclassical diction. Wordsworth champions ordinary language and rustic nature; Coleridge distinguishes mechanical 'fancy' from the living, shaping power of 'imagination.'",
        repliesTo: [
          {
            id: "lit-kant-judgment",
            note: "Coleridge channels Kantian and German Romantic aesthetics into English poetics of imagination.",
          },
        ],
      },
      {
        id: "lit-shelley-gothic",
        title: "Frankenstein; or, The Modern Prometheus",
        author: "Mary Shelley",
        year: "1818",
        era: "romanticism-realism",
        tradition: "novel",
        tagline: "Gothic answer to Enlightenment science and Romantic ambition: creator vs. abandoned creature.",
        summary:
          "Fuses the Gothic novel with Miltonic tragedy and scientific hubris. Victor Frankenstein's nameless Creature reads Paradise Lost and Plutarch, confronting his creator with the moral abandonment of unrestrained technology.",
        repliesTo: [
          {
            id: "lit-milton",
            note: "Explicitly echoes Paradise Lost's Adam and Satan as the Creature questions his maker.",
            cross: false,
          },
          {
            id: "lit-wordsworth-coleridge",
            note: "Answers Romantic Prometheanism from inside the Byron–Shelley circle with a warning on unchecked ambition.",
          },
        ],
      },
      {
        id: "lit-hegel-aesthetics",
        title: "Lectures on Aesthetics ('The End of Art')",
        author: "G.W.F. Hegel",
        year: "1820s",
        era: "romanticism-realism",
        tradition: "aesthetics",
        tagline: "Art is the sensuous shining of the Idea — yet modernity outgrows art's highest vocation.",
        summary:
          "Traces art historically through Symbolic, Classical (Greek sculpture), and Romantic (poetry, music) stages. Argues that in reflective modernity, art remains beautiful yet no longer serves as Spirit's supreme vessel of truth.",
        repliesTo: [
          {
            id: "lit-kant-judgment",
            note: "Replaces Kant's subjective judgment of taste with art as objective historical truth.",
          },
          {
            id: "lit-schiller",
            note: "Absorbs Schiller's historical stages while arguing philosophy, not art, completes modern freedom.",
          },
        ],
      },
      {
        id: "lit-balzac-flaubert",
        title: "The Human Comedy & Madame Bovary",
        author: "Honoré de Balzac & Gustave Flaubert",
        year: "1830 – 1857",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "novel",
        tagline: "Disenchanted bourgeois realism: money, social climbing, and Emma Bovary's Romantic illusions.",
        summary:
          "Turns the novel into a merciless anatomy of 19th-century society. Balzac maps Parisian capitalism and ambition; Flaubert perfects detached, ironic prose (le mot juste) to dissect Emma Bovary's fatal romance-fueled boredom.",
        repliesTo: [
          {
            id: "lit-cervantes",
            note: "Flaubert updates Don Quixote's book-fed illusions into provincial bourgeois Madame Bovary.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-baudelaire",
        title: "The Flowers of Evil & Painter of Modern Life",
        author: "Charles Baudelaire",
        year: "1857 / 1863",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "modernism",
        tagline: "Finds dark, fleeting beauty inside Paris crowds, boredom (spleen), and urban shock.",
        summary:
          "Launches poetic modernism by extracting fierce beauty from urban decay, prostitution, and alienation. Defines modernity itself as 'the ephemeral, the fugitive, the contingent,' half of art whose other half is eternal.",
        repliesTo: [
          {
            id: "lit-balzac-flaubert",
            note: "Shares Flaubert's anti-bourgeois rigor (both prosecuted in 1857) while turning Paris into lyric myth.",
          },
        ],
      },
      {
        id: "lit-tolstoy",
        title: "War and Peace, Anna Karenina & What Is Art?",
        author: "Leo Tolstoy",
        year: "1869 – 1897",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "novel",
        tagline: "Sweep of history and ordinary family life; art as 'infection' uniting human beings.",
        summary:
          "Brings 19th-century realism to panoramic moral depth—contrasting grand illusions of historical heroes against everyday love, mortality, and conscience—before arguing in What Is Art? that true art communicates simple universal feeling.",
        repliesTo: [
          {
            id: "lit-balzac-flaubert",
            note: "Expands French social realism into vast historical and moral reflection.",
          },
          {
            id: "lit-homer",
            note: "Revives Homeric epic breadth for modern prose narrative in War and Peace.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-dostoevsky",
        title: "Notes from Underground, Crime and Punishment & Brothers Karamazov",
        author: "Fyodor Dostoevsky",
        year: "1864 – 1880",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "novel",
        tagline: "Polyphonic novels of spite, nihilism, the Grand Inquisitor, and freedom through suffering.",
        summary:
          "Replies to rationalist utopias and Chernyshevsky's utilitarianism by staging competing ideological voices at fever pitch—exposing the 'underground' rebellion against the Crystal Palace and testing 'if God does not exist, everything is permitted.'",
        repliesTo: [
          {
            id: "lit-balzac-flaubert",
            note: "Turns European realism inward into extreme ideological and spiritual crisis.",
          },
        ],
      },
      {
        id: "lit-nietzsche-tragedy",
        title: "The Birth of Tragedy",
        author: "Friedrich Nietzsche",
        year: "1872",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "aesthetics",
        tagline: "Apollonian form vs. Dionysian ecstasy — 'only as an aesthetic phenomenon is existence justified.'",
        summary:
          "Rewrites Greek tragedy as the tense union of Apollonian dream-illusion and Dionysian musical intoxication—charging Socrates and Euripides with murdering tragedy through rationalism, and looking to art to justify a meaningless cosmos.",
        repliesTo: [
          {
            id: "lit-aristotle",
            note: "Rejects Aristotle's calm medical catharsis in favor of tragic Dionysian affirmation.",
            cross: false,
          },
          {
            id: "lit-tragedians",
            note: "Celebrates Aeschylus and Sophocles while blaming Euripides for rationalizing tragedy to death.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-wilde",
        title: "The Picture of Dorian Gray & The Decay of Lying",
        author: "Oscar Wilde",
        year: "1890 – 1891",
        era: "romanticism-realism",
        universalEra: "radical-19c",
        tradition: "aesthetics",
        tagline: "'Art for art's sake' — life imitates art far more than art imitates life.",
        summary:
          "Inverts Victorian moralism and mimetic realism: art answers only to beauty and style, not didactic preaching—while Dorian Gray quietly exposes the haunted cost of splitting aesthetic surface from conscience.",
        repliesTo: [
          {
            id: "lit-tolstoy",
            note: "Directly opposes didactic moralism with aestheticism ('no artist has ethical sympathies').",
          },
          {
            id: "lit-aristotle",
            note: "Inverts Aristotle's mimesis with the paradox that 'Life imitates Art'.",
            cross: true,
          },
        ],
      },

      // 5. Modernism & Early 20th-Century Criticism (9)
      {
        id: "lit-proust",
        title: "In Search of Lost Time",
        author: "Marcel Proust",
        year: "1913 – 1927",
        era: "modernism",
        tradition: "modernism",
        tagline: "Involuntary memory and art redeeming lost time from habit and forgetting.",
        summary:
          "Transforms the novel into an exploration of consciousness, memory, jealousy, and time—showing how fleeting sensory sparks (the madeleine) resurrect whole vanished worlds and justify a life through artistic creation.",
        repliesTo: [
          {
            id: "lit-balzac-flaubert",
            note: "Turns 19th-century social panoramas inward into involuntary memory and subjective time.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-kafka",
        title: "The Metamorphosis, The Trial & The Castle",
        author: "Franz Kafka",
        year: "1915 – 1926",
        era: "modernism",
        tradition: "modernism",
        tagline: "Bureaucratic absurdity, inexplicable guilt, and parables without a final key.",
        summary:
          "Renders modern alienation with deadpan clarity: Gregor Samsa wakes as an insect; Josef K. is arrested for an unnamed crime by a labyrinthine court—creating myths of power and guilt that resist easy decoding.",
        repliesTo: [
          {
            id: "lit-dostoevsky",
            note: "Inherits Dostoevsky's extreme spiritual-legal guilt while stripping away redemptive resolution.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-yi-kwang-su",
        title: "Mujeong (The Heartless)",
        author: "Yi Kwang-su",
        year: "1917",
        era: "modernism",
        universalEra: "twentieth-century",
        tradition: "east-asia",
        tagline: "A young teacher must choose between an old promise and a modern fiancée, and Korea with him.",
        summary: "Printed as a newspaper serial, it is usually called the first modern Korean novel: vernacular prose, inner life and free love. Yi later supported Japan's war policy, and his place in Korean letters is still argued over.",
        repliesTo: [
          {
            id: "lit-tolstoy",
            note: "Yi read Tolstoy as a student in Tokyo and called him a decisive influence on his thought.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Japanese novel of Natsume Sōseki and his time",
          "The 'new novels' (sinsoseol) of the 1900s"
        ]
      },
      {
        id: "lit-joyce",
        title: "Ulysses",
        author: "James Joyce",
        year: "1922",
        era: "modernism",
        tradition: "modernism",
        tagline: "Maps a single ordinary day in Dublin onto Homer's Odyssey through stream of consciousness.",
        summary:
          "Fuses radical formal experimentation—interior monologue, shifting styles, linguistic play—with mythical structure, crowning ordinary Leopold Bloom as the modern Ulysses.",
        repliesTo: [
          {
            id: "lit-homer",
            note: "Recreates the Odyssey's episodes across one ordinary day in 1904 Dublin.",
            cross: false,
          },
          {
            id: "lit-balzac-flaubert",
            note: "Pushes Flaubert's stylistic precision into polyphonic stream of consciousness.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-woolf",
        title: "Mrs Dalloway, To the Lighthouse & A Room of One's Own",
        author: "Virginia Woolf",
        year: "1925 – 1929",
        era: "modernism",
        tradition: "modernism",
        tagline: "'Luminous halo' of subjective consciousness and the material conditions of women's writing.",
        summary:
          "Critiques Edwardian materialist fiction for missing lived consciousness ('life is a luminous halo'), crafting fluid multi-perspective prose while arguing in A Room of One's Own that genius needs money and private space.",
        repliesTo: [
          {
            id: "lit-joyce",
            note: "Engages Joyce's Ulysses closely while refining lyrical stream of consciousness and feminist critique.",
          },
          {
            id: "lit-proust",
            note: "Shares Proust's focus on memory, fleeting moments, and subjective inner time.",
          },
        ],
      },
      {
        id: "lit-shklovsky",
        title: "Art as Technique ('Defamiliarization' / Russian Formalism)",
        author: "Viktor Shklovsky",
        year: "1917",
        era: "modernism",
        tradition: "modernism",
        tagline: "Art exists to 'make the stone stony' — shattering dead habit through defamiliarization (ostranenie).",
        summary:
          "Founds Russian Formalism by shifting focus from author psychology to literary devices themselves: ordinary life dulls perception into automatic habit, and art's task is to slow perception down and make the familiar strange again.",
        repliesTo: [
          {
            id: "lit-tolstoy",
            note: "Draws his prime examples of defamiliarization (ostranenie) from Tolstoy's naive narrators.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-bakhtin",
        title: "Problems of Dostoevsky's Poetics & Rabelais and His World",
        author: "Mikhail Bakhtin",
        year: "1929 / 1965",
        era: "modernism",
        tradition: "modernism",
        tagline: "Polyphony, dialogism, and carnival — the novel as an arena of competing living voices.",
        summary:
          "Replies to sterile Formalism by grounding form in social dialogue. Identifies Dostoevsky as inventor of the 'polyphonic' novel (where characters aren't mere author puppets) and celebrates Rabelais's subversive carnival laughter.",
        repliesTo: [
          {
            id: "lit-shklovsky",
            note: "Moves beyond Formalist device-counting to dialogic social meaning in language.",
          },
          {
            id: "lit-dostoevsky",
            note: "Coins 'polyphony' to explain how Dostoevsky lets rival voices collide freely.",
            cross: false,
          },
          {
            id: "lit-rabelais",
            note: "Recovers Rabelais's 'carnivalesque' as folk resistance to official hierarchy.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-tanizaki",
        title: "In Praise of Shadows (『陰翳礼讃』)",
        author: "Jun'ichirō Tanizaki",
        year: "1933",
        era: "modernism",
        tradition: "east-asia",
        tagline: "Replies to harsh Western electric glare: Japanese beauty lives in shadow, patina, and dim lacquer.",
        summary:
          "Essays contrasting Western obsession with bright illumination and sterile cleanliness against traditional Japanese architecture, shoji paper, gold-flecked lacquerware, and beauty revealed only inside soft shadow.",
        repliesTo: [
          {
            id: "lit-basho",
            note: "Extends sabi and understated patina into a defense of shadow against modern electric glare.",
            cross: true,
          },
          {
            id: "lit-norinaga-aware",
            note: "Shares Norinaga's defense of native Japanese aesthetic sensibility against imported rationalism.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-yi-sang",
        title: "Crow's Eye View & 'Wings'",
        author: "Yi Sang",
        year: "1934 – 1936",
        era: "modernism",
        universalEra: "twentieth-century",
        tradition: "modernism",
        tagline: "Thirteen children race down a road and each one says he is afraid.",
        summary: "The architect-poet broke syntax and used numbers and diagrams; angry readers stopped the newspaper series. In the story 'Wings' a man lives like a pet in his wife's room in colonial Seoul. Yi Sang died at twenty-six.",
        repliesTo: [
          {
            id: "lit-yi-kwang-su",
            kind: "development",
            note: "Turns away from Yi Kwang-su's novel of public enlightenment to a self with nothing to teach.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Dada, Surrealism and the Japanese modernist journals"
        ]
      },
      {
        id: "lit-benjamin",
        title: "The Work of Art in the Age of Mechanical Reproduction",
        author: "Walter Benjamin",
        year: "1935 – 1936",
        era: "modernism",
        tradition: "modernism",
        tagline: "Photography and film shatter art's unique 'aura' — politicizing aesthetics against fascism.",
        summary:
          "Analyzes how mass reproduction destroys traditional ritual 'aura' (unique presence in time and space), opening art to democratic distraction and mass politics—contrasting fascist 'aestheticizing of politics' with politicized art.",
        repliesTo: [
          {
            id: "lit-baudelaire",
            note: "Studies Baudelaire's Paris flâneur and urban shock as the prehistory of mass media.",
            cross: false,
          },
          {
            id: "lit-hegel-aesthetics",
            note: "Reinterprets the transformation of art's aura in materialist terms rather than Idealist Spirit.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-heidegger-art",
        title: "The Origin of the Work of Art",
        author: "Martin Heidegger",
        year: "1935 – 1936",
        era: "modernism",
        tradition: "aesthetics",
        tagline: "Art is not subjective taste or decoration — it is truth setting itself to work as World vs. Earth.",
        summary:
          "Replies to modern aesthetics' obsession with subjective 'lived experience' and beauty-pleasure. Through Van Gogh's peasant shoes and a Greek temple, argues great art opens a historical 'World' while letting self-concealing 'Earth' shine forth.",
        repliesTo: [
          {
            id: "lit-kant-judgment",
            note: "Rejects modern subjective taste-aesthetics to recover art as an event of Being and truth.",
            cross: false,
          },
          {
            id: "lit-hegel-aesthetics",
            note: "Confronts Hegel's 'end of art' thesis by asking whether art can still found a historical world.",
            cross: false,
          },
        ],
      },

      // 6. Postwar Fiction & Theory (8)
      {
        id: "lit-borges",
        title: "Ficciones & Labyrinths",
        author: "Jorge Luis Borges",
        year: "1944",
        era: "mid-century-theory",
        tradition: "postmodern",
        tagline: "Infinite libraries, bifurcating time, and imaginary books — fiction as philosophical labyrinth.",
        summary:
          "Compresses entire philosophical systems into dazzling miniature stories ('The Library of Babel,' 'Pierre Menard,' 'Tlön, Uqbar, Orbis Tertius'), blurring boundary lines between text, commentary, reality, and simulation.",
        repliesTo: [
          {
            id: "lit-kafka",
            note: "Transforms Kafka's dark bureaucratic labyrinths into crystalline metaphysical puzzles.",
            cross: false,
          },
          {
            id: "lit-cervantes",
            note: "Playfully reinvents Don Quixote's authorship and textual mirrors in 'Pierre Menard.'",
            cross: true,
          },
        ],
      },
      {
        id: "lit-adorno",
        title: "Dialectic of Enlightenment (Culture Industry) & Aesthetic Theory",
        author: "Theodor W. Adorno (& Max Horkheimer)",
        year: "1944 / 1970",
        era: "mid-century-theory",
        tradition: "modernism",
        tagline: "Mass culture standardizes desire; only difficult autonomous art preserves negative truth.",
        summary:
          "Replies to Benjamin's optimism about film and mass media: Hollywood and radio form a 'culture industry' selling sameness as choice. True art (Kafka, Beckett, Schoenberg) resists commodity smoothing through dissonance.",
        repliesTo: [
          {
            id: "lit-benjamin",
            note: "Debates Benjamin directly, warning mass reproduction breeds passive conformity rather than liberation.",
            cross: false,
          },
          {
            id: "lit-kant-judgment",
            note: "Reworks Kant's purposelessness into autonomous art's silent indictment of a broken society.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-auerbach",
        title: "Mimesis: The Representation of Reality in Western Literature",
        author: "Erich Auerbach",
        year: "1946",
        era: "mid-century-theory",
        tradition: "modernism",
        tagline: "Contrasts Homer's sunlit foreground with the Bible's shadowed depth across 3,000 years of realism.",
        summary:
          "Written in wartime Istanbul exile without a research library. Traces how Western literature breaks classical style-separation (high vs. low) to treat ordinary human lives with tragic seriousness—from Homer and Abraham to Virginia Woolf.",
        repliesTo: [
          {
            id: "lit-homer",
            note: "Opens with 'Odysseus' Scar,' contrasting Homeric clarity with biblical psychological depth.",
            cross: true,
          },
          {
            id: "lit-woolf",
            note: "Concludes the Western trajectory of realism with To the Lighthouse's fractured consciousness.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-beckett",
        title: "Waiting for Godot & The Unnamable",
        author: "Samuel Beckett",
        year: "1952 – 1953",
        era: "mid-century-theory",
        tradition: "modernism",
        tagline: "Stripped-down theater of waiting, silence, and 'I can't go on, I'll go on.'",
        summary:
          "Answers Joyce's encyclopedic abundance with radical subtraction. Two tramps wait beside a bare tree for a Godot who never arrives—distilling postwar despair, dark comedy, and linguistic exhaustion into pure form.",
        repliesTo: [
          {
            id: "lit-joyce",
            note: "Having served as Joyce's assistant, Beckett pivots from Joyce's maximalist abundance to minimalist subtraction.",
            cross: false,
          },
          {
            id: "lit-kafka",
            note: "Turns Kafka's waiting before the Law into bare, comic-tragic existential stillness.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-mishima",
        title: "The Temple of the Golden Pavilion & Sea of Fertility",
        author: "Yukio Mishima",
        year: "1956 – 1970",
        era: "mid-century-theory",
        tradition: "east-asia",
        tagline: "Obsessive beauty, postwar nihilism, and destroying what one loves to possess it.",
        summary:
          "Wrestles with postwar Japan's spiritual emptiness and Westernized consumerism. In Golden Pavilion, a stuttering acolyte burns Kyoto's supreme symbol of beauty because its perfection alienates him from life.",
        repliesTo: [
          {
            id: "lit-tanizaki",
            note: "Turns Tanizaki's contemplative aestheticism toward violent eroticism, beauty, and postwar crisis.",
            cross: false,
          },
          {
            id: "lit-nietzsche-tragedy",
            note: "Channels Nietzschean tragic vitality and Dionysian destruction into postwar Japanese fiction.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-girard",
        title: "Deceit, Desire, and the Novel (Mimetic Desire)",
        author: "René Girard",
        year: "1961",
        era: "mid-century-theory",
        tradition: "aesthetics",
        tagline: "We desire what others desire — great novels unmask mimetic rivalry and romantic vanity.",
        summary:
          "Reads Cervantes, Flaubert, Stendhal, Proust, and Dostoevsky as profound anthropologists of 'triangular' mimetic desire: humans borrow desires from models/rivals, escalating into envy and scapegoating.",
        repliesTo: [
          {
            id: "lit-cervantes",
            note: "Finds the clearest blueprint of mediated desire in Don Quixote imitating Amadis of Gaul.",
            cross: true,
          },
          {
            id: "lit-dostoevsky",
            note: "Sees Dostoevsky's 'underground' envy as the ultimate unveiling of mimetic rivalry.",
            cross: true,
          },
          {
            id: "lit-proust",
            note: "Reads Proust's snobbery and jealousy as triangular mimetic desire.",
            cross: false,
          },
        ],
      },
      {
        id: "lit-sontag",
        title: "Against Interpretation & Notes on 'Camp'",
        author: "Susan Sontag",
        year: "1964 – 1966",
        era: "mid-century-theory",
        tradition: "postmodern",
        tagline: "'In place of a hermeneutics we need an erotics of art' — surface, style, and sensory immediacy.",
        summary:
          "Rebels against heavy-handed Freudian and Marxist critics who excavate artworks for hidden 'content' while ignoring how they feel and look. Champions film, pop sensibility, and 'Camp' irony.",
        repliesTo: [
          {
            id: "lit-adorno",
            note: "Challenges Frankfurt School high-modernist austerity by embracing pop, film, and Camp.",
          },
          {
            id: "lit-wilde",
            note: "Revives Oscar Wilde's aestheticism and irony in Notes on 'Camp'.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-barthes",
        title: "The Death of the Author & Mythologies",
        author: "Roland Barthes",
        year: "1957 / 1967",
        era: "mid-century-theory",
        tradition: "postmodern",
        tagline: "A text's unity lies not in its author's biography, but in its reader and cultural signs.",
        summary:
          "Demystifies everyday pop culture signs in Mythologies, then proclaims 'The Death of the Author'—dethroning the Romantic creator-genius so texts open into intertextual play activated by the reader.",
        repliesTo: [
          {
            id: "lit-balzac-flaubert",
            note: "Uses Balzac's Sarrasine in S/Z to dismantle classic realist authorial authority.",
            cross: true,
          },
          {
            id: "lit-shklovsky",
            note: "Extends Russian Formalist textual autonomy into French structuralism and post-structuralism.",
            cross: true,
          },
          {
            id: "lit-sontag",
            note: "Shares Sontag's turn away from authorial-message decoding toward textual texture and pleasure.",
          },
        ],
      },

      // 7. Postmodernism, Canon & Contemporary (6)
      {
        id: "lit-marquez",
        title: "One Hundred Years of Solitude",
        author: "Gabriel García Márquez",
        year: "1967",
        era: "postmodern-contemporary",
        tradition: "novel",
        tagline: "Magical realism: Latin American memory, myth, and imperial history woven into family saga.",
        summary:
          "Breaks both European dry realism and narrow nationalism by treating miraculous, mythic, and political catastrophes in Macondo with matter-of-fact narrative grace—recentering global fiction outside Europe.",
        repliesTo: [
          {
            id: "lit-borges",
            note: "Channels Latin American Borgesian invention into sweeping generational myth and history.",
          },
          {
            id: "lit-kafka",
            note: "Credits Kafka's Metamorphosis with showing him impossible events can be narrated deadpan.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-park-kyongni",
        title: "Toji (Land)",
        author: "Park Kyongni (Pak Kyongni)",
        year: "1969 – 1994",
        era: "postmodern-contemporary",
        universalEra: "twentieth-century",
        tradition: "novel",
        tagline: "A landowning family and its village cross fifty years of Korean history, from 1897 to liberation.",
        summary: "The sixteen-volume novel follows several hundred characters from a southern village to Manchuria and Seoul. Written over twenty-five years, it treats land as livelihood, memory and moral burden.",
        repliesTo: [
          {
            id: "lit-yi-kwang-su",
            kind: "parallel",
            note: "Looks at the same decades as Yi Kwang-su's novels, but from the village instead of the modern student.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Oral accounts of the Hadong region"
        ]
      },
      {
        id: "lit-said",
        title: "Orientalism & Culture and Imperialism",
        author: "Edward Said",
        year: "1978 / 1993",
        era: "postmodern-contemporary",
        tradition: "postmodern",
        tagline: "How Western literature and scholarship constructed 'the Orient' to justify empire.",
        summary:
          "Founds postcolonial literary criticism by reading Flaubert, Jane Austen, and Conrad alongside imperial power—showing how aesthetic representation and colonial knowledge mutually reinforce each other.",
        repliesTo: [
          {
            id: "lit-auerbach",
            note: "Admires Auerbach's exiled philology while expanding comparative literature beyond Eurocentrism.",
          },
          {
            id: "lit-balzac-flaubert",
            note: "Critiques Flaubert's exoticized depictions of Egypt as foundational Orientalist discourse.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-cho-se-hui",
        title: "The Dwarf (A Little Ball Launched by a Dwarf)",
        author: "Cho Se-hui",
        year: "1978",
        era: "postmodern-contemporary",
        universalEra: "twentieth-century",
        tradition: "novel",
        tagline: "A poor family loses its house to redevelopment while the economy grows.",
        summary: "Twelve linked stories mix hard facts about evictions and factories with fairy-tale images. Published under military rule, the book became one of the most reprinted in Korea.",
        repliesTo: [
          {
            id: "lit-park-kyongni",
            kind: "parallel",
            note: "Moves the question of who owns the land from the old village to the redeveloped city.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The forced clearances and industrial policy of the 1970s"
        ]
      },
      {
        id: "lit-jameson",
        title: "Postmodernism, or, the Cultural Logic of Late Capitalism",
        author: "Fredric Jameson",
        year: "1984 / 1991",
        era: "postmodern-contemporary",
        tradition: "postmodern",
        tagline: "Pastiche, waning of affect, and flattened depthlessness as the aesthetic of global capitalism.",
        summary:
          "Synthesizes Marxist criticism with postwar media theory: unlike modernism's agonized alienation (Van Gogh, Munch), postmodern culture recycles styles as nostalgic pastiche (Warhol, Blade Runner) reflecting multinational capital.",
        repliesTo: [
          {
            id: "lit-adorno",
            note: "Updates Frankfurt School critique for postmodern architecture, film, and pastiche.",
          },
          {
            id: "lit-barthes",
            note: "Historicizes Barthesian textuality and depthlessness as symptoms of late capitalism.",
          },
        ],
      },
      {
        id: "lit-bloom",
        title: "The Anxiety of Influence & The Western Canon",
        author: "Harold Bloom",
        year: "1973 / 1994",
        era: "postmodern-contemporary",
        universalEra: "later",
        tradition: "aesthetics",
        tagline: "Strong poets wrestle and misread their precursors; defends aesthetic greatness against 'School of Resentment'.",
        summary:
          "Replies both to Barthes's death of the author and ideological historicism. Models literary history as Oedipal struggle—each strong writer creatively 'misreads' Shakespeare, Milton, or Dante to clear space for originality.",
        repliesTo: [
          {
            id: "lit-barthes",
            note: "Rejects 'Death of the Author' by restoring fierce Oedipal rivalry among strong individual creators.",
          },
          {
            id: "lit-shakespeare",
            note: "Places Shakespeare at the unmatched center of the Western Canon ('invention of the human').",
            cross: true,
          },
          {
            id: "lit-said",
            note: "Clashes with political/postcolonial readings as the 'School of Resentment' against pure aesthetic power.",
          },
        ],
      },
      {
        id: "lit-murakami-oe",
        title: "A Personal Matter & Kafka on the Shore",
        author: "Kenzaburō Ōe & Haruki Murakami",
        year: "1964 – 2002",
        era: "postmodern-contemporary",
        universalEra: "later",
        tradition: "east-asia",
        tagline: "Two postwar Japanese paths: Ōe's ethical witness vs. Murakami's detached global myth.",
        summary:
          "Represents postwar Japan's great literary fork: Nobel laureate Kenzaburō Ōe confronts nuclear trauma, disability, and political conscience, while Haruki Murakami blends American hardboiled style, Kafka, and quiet urban loneliness into global postmodern myth.",
        repliesTo: [
          {
            id: "lit-mishima",
            note: "Answers Mishima's nationalist tragedy—Ōe via democratic conscience, Murakami via cool urban detachment.",
          },
          {
            id: "lit-kafka",
            note: "Murakami directly evokes Kafka's surreal labyrinths in Kafka on the Shore.",
            cross: true,
          },
        ],
      },
      {
        id: "lit-byung-chul-han",
        title: "Saving Beauty & The Burnout Society",
        author: "Byung-Chul Han",
        year: "2010 / 2015",
        era: "postmodern-contemporary",
        universalEra: "later",
        tradition: "postmodern",
        tagline: "Digital 'smoothness' erases negativity and true beauty — recovering contemplation and distance.",
        summary:
          "Replies to digital hyper-visibility and self-optimizing algorithmic culture. Argues that Jeff Koons-style 'smooth' digital aesthetics abolish the uncanny otherness, shadow, and stillness needed for genuine beauty and contemplation.",
        repliesTo: [
          {
            id: "lit-benjamin",
            note: "Diagnoses how algorithmic hyper-transparency destroys the final traces of distance and aura.",
            cross: true,
          },
          {
            id: "lit-tanizaki",
            note: "Echoes Tanizaki's defense of shadow and veil against sterile digital transparency.",
            cross: true,
          },
          {
            id: "lit-jameson",
            note: "Extends late-capitalist depthlessness into the algorithmic burnout of the smartphone era.",
          },
        ],
      },
      {
        id: "lit-achebe",
        title: "Things Fall Apart",
        author: "Chinua Achebe",
        year: "1958",
        era: "mid-century-theory",
        tradition: "novel",
        tagline: "An Igbo village before and after the missionaries, told from inside.",
        summary:
          "Achebe's first novel follows Okonkwo, a proud wrestler and farmer in an Igbo village, as British missionaries and administrators arrive and his world comes apart; its title comes from Yeats's 'The Second Coming'. Written in English shaped by Igbo proverb and speech, it answered colonial novels such as Conrad's Heart of Darkness, which Achebe later called racist (1975). Translated into some fifty languages, it became the founding classic of modern African literature.",
        repliesTo: [],
        repliesToExternal: ["Joseph Conrad's Heart of Darkness (1899) and Joyce Cary's Mister Johnson (1939); Igbo oral tradition"],
      },
      {
        id: "lit-rushdie",
        title: "Midnight's Children",
        author: "Salman Rushdie",
        year: "1981 / 1988",
        era: "postmodern-contemporary",
        tradition: "postmodern",
        tagline: "A child born at the stroke of India's independence carries its history in his body.",
        summary:
          "Saleem Sinai, born at midnight on 15 August 1947, is telepathically linked to the other children of that hour, and his chaotic, digressive life mirrors India's. Mixing magical realism, Bollywood and oral storytelling, the novel won the Booker Prize and later the 'Booker of Bookers'. The Satanic Verses (1988) brought Khomeini's fatwa of 1989; Rushdie lived in hiding for years and survived a stabbing in 2022, making his work a symbol of free expression.",
        repliesTo: [
          { id: "lit-marquez", note: "Brings García Márquez's magical realism to the history of a nation." },
          { id: "lit-achebe", note: "Part of the postcolonial novel that writes back to the empire in English." },
        ],
        repliesToExternal: ["Günter Grass's The Tin Drum and the Thousand and One Nights"],
      },
      {
        id: "lit-morrison",
        title: "Beloved",
        author: "Toni Morrison",
        year: "1987",
        era: "postmodern-contemporary",
        tradition: "novel",
        tagline: "A mother who killed her child to save her from slavery is haunted by her return.",
        summary:
          "Based on the case of Margaret Garner, who in 1856 killed her daughter rather than let her be returned to slavery, Beloved tells of Sethe, haunted in Ohio after the Civil War by a ghost who takes bodily form. Its fractured narration makes the reader experience the 'rememory' of slavery's trauma. It won the Pulitzer Prize, and Morrison became in 1993 the first Black woman to receive the Nobel Prize in Literature.",
        repliesTo: [
          { id: "lit-woolf", note: "Her master's thesis studied suicide and alienation in Woolf and Faulkner." },
          { id: "lit-marquez", kind: "parallel", note: "Shares the Americas' turn to the supernatural to tell historical trauma." },
        ],
        repliesToExternal: ["William Faulkner and the slave narratives"],
      },
      {
        id: "lit-wallace",
        title: "E Unibus Pluram and Infinite Jest",
        author: "David Foster Wallace",
        year: "1993 / 1996",
        era: "later",
        tradition: "postmodern",
        tagline: "Postmodern irony has been absorbed by television; fiction must risk sincerity.",
        summary:
          "In his essay on television and fiction, Wallace argued that the irony with which postmodern writers had attacked mass culture had become television's own style, leaving rebellion empty; the next rebels might be writers who dared to be sincere. Infinite Jest, a 1,079-page novel about addiction, entertainment and a film so pleasurable it kills its viewers, put this into practice. It shaped the 'new sincerity' and a generation of American writers.",
        repliesTo: [
          { id: "lit-jameson", note: "Writes from inside the postmodern culture Jameson diagnosed, looking for a way out." },
          { id: "lit-joyce", note: "Takes up the encyclopedic novel in Joyce's line." },
        ],
        repliesToExternal: ["Thomas Pynchon and John Barth's metafiction"],
      },
      {
        id: "lit-moretti-casanova",
        title: "The World Republic of Letters and Distant Reading",
        author: "Pascale Casanova; Franco Moretti",
        year: "1999 / 2000 / 2013",
        era: "later",
        tradition: "aesthetics",
        tagline: "World literature as an unequal system, studied with maps, graphs and data.",
        summary:
          "Casanova described literature as a world market with its capital in Paris, where writers from the periphery struggle for recognition. Moretti's 'Conjectures on World Literature' (2000) proposed 'distant reading': instead of close reading a small canon, study thousands of books through quantitative patterns, networks and maps. With his Stanford Literary Lab it helped found the digital humanities, and it was debated as both a revolution and an abandonment of reading.",
        repliesTo: [
          {
            id: "lit-rushdie",
            note: "Casanova discusses Rushdie as a writer from the edges who remade the literary centre."
          },
          { id: "lit-auerbach", note: "Takes up Auerbach's ambition of a world philology with new methods." },
          { id: "lit-bloom", note: "Answers the defence of a Western canon by studying the 'great unread'." },
          { id: "lit-said", note: "Like Said, studies literature within relations of power between centre and periphery." },
        ],
      },
      {
        id: "lit-sebald",
        title: "The Emigrants and Austerlitz",
        author: "W. G. Sebald",
        year: "1992 / 2001",
        era: "later",
        tradition: "modernism",
        tagline: "Prose, memory and grainy photographs track the shadows of the Holocaust.",
        summary:
          "Sebald, a German writer teaching in Norwich, wrote hybrids of fiction, travelogue, essay and memoir, illustrated with unexplained photographs. The Emigrants follows four exiles; Austerlitz traces a man who learns he came to Britain on a Kindertransport. His long, melancholy sentences and his method of recovering lost lives influenced a generation of writers; he died in a car accident in 2001.",
        repliesTo: [
          { id: "lit-proust", note: "A modern search for lost time, through involuntary memory." },
          { id: "lit-benjamin", note: "Follows Benjamin's interest in photography, ruins and the angel of history." },
          { id: "lit-kafka", note: "Wrote repeatedly about Kafka, whose uncanny mood he shares." },
        ],
      },
      {
        id: "lit-han-kang",
        title: "The Vegetarian and Human Acts",
        author: "Han Kang (한강)",
        year: "2007 / 2014",
        era: "later",
        tradition: "east-asia",
        tagline: "A woman stops eating meat, and her refusal shatters a family.",
        summary:
          "In The Vegetarian, Yeong-hye's decision to stop eating meat after a dream provokes violence from her husband and father and her withdrawal toward becoming a plant. Human Acts confronts the 1980 Gwangju massacre. Deborah Smith's English translation won the International Booker Prize in 2016, and in 2024 Han became the first Korean writer to receive the Nobel Prize in Literature, for 'intense poetic prose that confronts historical traumas'.",
        repliesTo: [
          { id: "lit-kafka", note: "A metamorphosis tale of a body refusing its human role." },
          { id: "lit-murakami-oe", note: "Part of the East Asian literature that reached a world readership after Murakami." },
        ],
      },
      {
        id: "lit-liu-cixin",
        title: "The Three-Body Problem",
        author: "Liu Cixin (刘慈欣)",
        year: "2006 / 2008",
        era: "later",
        tradition: "east-asia",
        tagline: "First contact as cosmic game theory: the universe is a dark forest.",
        summary:
          "Beginning in the Cultural Revolution, Liu's trilogy follows humanity's contact with a civilization from a chaotic three-star system and arrives at the 'dark forest' theory: since civilizations cannot trust one another, every one that reveals itself is destroyed. Ken Liu's translation won the Hugo Award in 2015, the first for an Asian novel, and was adapted by Netflix (2024). It made Chinese science fiction a world genre.",
        repliesTo: [
          { id: "lit-shelley-gothic", note: "Continues the science fiction that began with Frankenstein's fear of what science creates." },
          { id: "lit-borges", note: "Shares Borges's taste for vast conceptual worlds." },
        ],
      },
      {
        id: "lit-knausgaard",
        title: "My Struggle (Min kamp)",
        author: "Karl Ove Knausgård",
        year: "2009 – 2011",
        era: "later",
        tradition: "novel",
        tagline: "Six volumes and 3,600 pages of an ordinary life, told without fiction's disguise.",
        summary:
          "The Norwegian writer recounted his own life in exhaustive detail, from his father's death to nappies and parties, naming real people, several of whom protested. Its success, first in Norway, where it sold some 500,000 copies in a country of five million, then worldwide, made 'autofiction' the defining literary form of the 2010s, alongside writers such as Rachel Cusk and Annie Ernaux (Nobel 2022).",
        repliesTo: [
          { id: "lit-proust", note: "A Proustian life in many volumes, without Proust's fictional veil." },
          { id: "lit-wallace", kind: "parallel", note: "Another answer to postmodern irony through radical sincerity." },
        ],
      },
    ],
  });
})();

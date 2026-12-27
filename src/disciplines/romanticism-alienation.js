(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "romanticism-alienation",
    name: "Romanticism & Urban Alienation",
    shortName: "Alienation",
    color: "#be123c",
    soft: "#ffe4e6",
    subtitle:
      "How the inward Romantic self entered the sleepless modern metropolis—from Rousseau, Werther, and Dostoevsky's White Nights through Simmel's blasé city and digital solitude, alongside the counter-replies of active love, third places, and resonance.",
    emptyIntro:
      "Pick any novel, essay, or reply to trace how Romantic solitude became urban alienation—and how thinkers, urbanists, and writers fought back.",
    storageKeys: {
      books: "ptree_custom_books_v1:romanticism-alienation",
      progress: "ptree_progress_v1:romanticism-alienation",
    },
    traditions: [
      { id: "romantic-self", label: "Romantic Interiority", color: "#be123c", soft: "#ffe4e6" },
      { id: "urban-dreamer", label: "The Urban Dreamer & Flâneur", color: "#1e3a8a", soft: "#dbeafe" },
      { id: "sociology-city", label: "Sociology of the Metropolis", color: "#b45309", soft: "#fef3c7" },
      { id: "existential-drift", label: "Existential & Postmodern Drift", color: "#6d28d9", soft: "#ede9fe" },
      { id: "japanese-solitude", label: "Japanese Urban Solitude", color: "#0f766e", soft: "#ccfbf1" },
      { id: "counter-replies", label: "Counter-Replies (Love, Place & Resonance)", color: "#15803d", soft: "#dcfce7" },
    ],
    eras: [
      { id: "rom-nature", label: "The Solitary Self in Nature", period: "1761 – 1818", universalEra: "early-modern" },
      { id: "rom-city", label: "The Dreamer Enters the City", period: "1835 – 1864", universalEra: "radical-19c" },
      { id: "rom-metropolis", label: "The Metropolis & the Blasé Shell", period: "1880 – 1925", universalEra: "twentieth-century" },
      { id: "rom-void", label: "The Stranger, the Spectacle & Postwar Drift", period: "1923 – 1968", universalEra: "twentieth-century" },
      { id: "rom-nonplaces", label: "Non-Places, Third Places & Neon Solitude", period: "1961 – 2004", universalEra: "later" },
      { id: "rom-digital", label: "Bedroom Withdrawal, Burnout & Resonance", period: "1998 – Present", universalEra: "later" },
    ],
    corePath: [
      "rom-rousseau",
      "rom-goethe",
      "rom-gogol",
      "rom-white-nights",
      "rom-baudelaire",
      "rom-underground",
      "rom-karamazov-active-love",
      "rom-simmel",
      "rom-kafka",
      "rom-buber",
      "rom-benjamin",
      "rom-dazai",
      "rom-jane-jacobs",
      "rom-murakami",
      "rom-han-burnout",
      "rom-rosa-resonance",
    ],
    books: [
      // === ERA 1: THE SOLITARY SELF IN NATURE (6) ===
      {
        id: "rom-rousseau",
        title: "Julie, or the New Heloise & Reveries of the Solitary Walker",
        author: "Jean-Jacques Rousseau",
        year: "1761 / 1782",
        era: "rom-nature",
        universalEra: "early-modern",
        tradition: "romantic-self",
        tagline: "Invents the modern inward self estranged from polite society, retreating into nature and memory.",
        summary:
          "Claiming society corrupts authentic feeling, Rousseau turned solitary walking and private emotion into the bedrock of Romantic subjectivity.",
        repliesTo: [],
      },
      {
        id: "rom-goethe",
        title: "The Sorrows of Young Werther",
        author: "Johann Wolfgang von Goethe",
        year: "1774",
        era: "rom-nature",
        universalEra: "revolution-idealism",
        tradition: "romantic-self",
        tagline: "Turns Rousseau's sensibility into obsessive romantic longing (Weltschmerz) and tragic isolation.",
        summary:
          "Werther measures every social convention against infinite inner passion, setting the template for the sensitive outsider unable to compromise with ordinary life.",
        repliesTo: [
          {
            id: "rom-rousseau",
            note: "Dramatizes Rousseauvian sensibility as fatal romantic obsession.",
          },
        ],
      },
      {
        id: "rom-wordsworth",
        title: "Lyrical Ballads ('The World Is Too Much with Us')",
        author: "William Wordsworth & Samuel Taylor Coleridge",
        year: "1798 / 1807",
        era: "rom-nature",
        universalEra: "revolution-idealism",
        tradition: "romantic-self",
        tagline: "Warns that industrial 'getting and spending' lays waste to human powers, seeking healing in nature.",
        summary:
          "Reacting to early urbanization and factory towns, English Romanticism framed natural landscape as the antidote to commercial numbness.",
        repliesTo: [
          {
            id: "rom-rousseau",
            note: "Adapts Rousseau's nature-versus-society contrast to industrializing Britain.",
          },
        ],
      },
      {
        id: "rom-novalis-friedrich",
        title: "Hymns to the Night & Wanderer Above the Sea of Fog",
        author: "Novalis & Caspar David Friedrich",
        year: "1800 / 1818",
        era: "rom-nature",
        universalEra: "revolution-idealism",
        tradition: "romantic-self",
        tagline: "Aestheticizes nocturnal longing and the lone figure gazing out over infinite horizon.",
        summary:
          "German Romanticism sanctified night, longing (Sehnsucht), and solitary contemplation—motifs that later migrate directly onto city bridges at midnight.",
        repliesTo: [
          {
            id: "rom-goethe",
            note: "Sublimates Werther's earthly longing into metaphysical nocturnal Sehnsucht.",
          },
        ],
      },
      {
        id: "rom-hoffmann",
        title: "The Sandman (Der Sandmann)",
        author: "E. T. A. Hoffmann",
        year: "1816",
        era: "rom-nature",
        universalEra: "revolution-idealism",
        tradition: "romantic-self",
        tagline: "Injects the uncanny into Romantic longing: a student falls in love with a lifelike automaton.",
        summary:
          "Exposing how Romantic projection prefers a silent mechanical mirror (Olimpia) over a real, autonomous woman, Hoffmann prefigured modern parasocial illusion.",
        repliesTo: [
          {
            id: "rom-novalis-friedrich",
            note: "Darkens German Romantic inwardness with optical delusion and mechanical uncanny.",
          },
        ],
      },
      {
        id: "rom-shelley",
        title: "Frankenstein; or, The Modern Prometheus",
        author: "Mary Shelley",
        year: "1818",
        era: "rom-nature",
        universalEra: "revolution-idealism",
        tradition: "romantic-self",
        tagline: "The ultimate Romantic outcast: the Creature begs for companionship and is rejected by every human circle.",
        summary:
          "Shelley exposes the tragedy of radical isolation: denied recognition and community, longing curdles into despair and vengeance.",
        repliesTo: [
          {
            id: "rom-rousseau",
            note: "Tests Rousseau's natural goodness on a being deprived of human fellowship.",
          },
          {
            id: "rom-goethe",
            note: "Has the Creature literally read Werther to learn grief and longing.",
          },
        ],
      },

      // === ERA 2: THE DREAMER ENTERS THE CITY (8) ===
      {
        id: "rom-gogol",
        title: "Nevsky Prospekt & The Overcoat (Petersburg Tales)",
        author: "Nikolai Gogol",
        year: "1835 / 1842",
        era: "rom-city",
        universalEra: "revolution-idealism",
        tradition: "urban-dreamer",
        tagline: "Moves Romantic illusion onto gaslit St. Petersburg boulevards, where clerks dissolve into bureaucratic ghosts.",
        summary:
          "Gogol showed the modern imperial capital as an uncanny stage of appearances, where lonely copyists pin all human dignity on an overcoat or fleeting street beauty.",
        repliesTo: [
          {
            id: "rom-hoffmann",
            note: "Transfers Hoffmann's uncanny doubles and illusions onto St. Petersburg's avenues.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-poe",
        title: "The Man of the Crowd",
        author: "Edgar Allan Poe",
        year: "1840",
        era: "rom-city",
        universalEra: "revolution-idealism",
        tradition: "urban-dreamer",
        tagline: "Invents the modern urban crowd: a wanderer who cannot bear to be alone yet remains utterly estranged in London.",
        summary:
          "Poe's sleepless stalker chases anonymity through gaslit London throngs—capturing the paradox that dense crowds intensify solitude.",
        repliesTo: [
          {
            id: "rom-hoffmann",
            note: "Replaces Hoffmann's haunted study with the restless, unreadable modern metropolis.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-kierkegaard",
        title: "Either/Or & The Sickness Unto Death",
        author: "Søren Kierkegaard",
        year: "1843 / 1849",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "counter-replies",
        tagline: "Dissects the Romantic aesthete's boredom and replies with concrete ethical commitment.",
        summary:
          "Diagnosing the aesthete who keeps every door open in fantasy and never chooses reality, Kierkegaard prescribes concrete commitment as the cure for despair.",
        repliesTo: [
          {
            id: "rom-goethe",
            note: "Critiques Romantic aestheticism and infinite longing as forms of existential despair.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-white-nights",
        title: "White Nights (Белые ночи)",
        author: "Fyodor Dostoevsky",
        year: "1848",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "The hinge text: a tender Petersburg dreamer lives in fantasy until four midnight walks with Nastenka.",
        summary:
          "Dostoevsky's mechtatel feels he knows the city's buildings better than its people; after four nights of fragile closeness, he returns gently to his silent room.",
        repliesTo: [
          {
            id: "rom-goethe",
            note: "Relocates Werther's tender romantic longing from countryside letters to a lonely Petersburg apartment.",
            cross: false,
          },
          {
            id: "rom-gogol",
            note: "Humanizes Gogol's Petersburg dreamer before bitterness sets in.",
          },
        ],
      },
      {
        id: "rom-melville-bartleby",
        title: "Bartleby, the Scrivener: A Story of Wall Street",
        author: "Herman Melville",
        year: "1853",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "A Wall Street copyist meets deadening office routine with quiet refusal: 'I would prefer not to.'",
        summary:
          "Gazing out at a blank brick wall in a law office, Bartleby embodies modern white-collar estrangement—silent withdrawal from utility itself.",
        repliesTo: [
          {
            id: "rom-gogol",
            note: "Parallels Gogol's Akaky Akakievich in a Wall Street legal office.",
          },
          {
            id: "rom-poe",
            note: "Turns Poe's restless crowd-dweller into immobile urban refusal.",
          },
        ],
      },
      {
        id: "rom-flaubert",
        title: "Madame Bovary",
        author: "Gustave Flaubert",
        year: "1857",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "romantic-self",
        tagline: "Punctures Romantic fantasy: Emma tries to live out passion novels inside bourgeois tedium.",
        summary:
          "Flaubert anatomized the collision between mass-printed Romantic daydreams and the flat commercial reality of nineteenth-century provincial life.",
        repliesTo: [
          {
            id: "rom-goethe",
            note: "Turns Werther's tragic passion into biting ironic realism.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-baudelaire",
        title: "Les Fleurs du mal & The Painter of Modern Life",
        author: "Charles Baudelaire",
        year: "1857 / 1863",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "Invents the flâneur and urban 'spleen': finding electric, fleeting beauty inside Paris crowds and decay.",
        summary:
          "Translating Poe and abandoning Wordsworth's lakes, Baudelaire crowned the flâneur—the detached urban poet bathing in the multitude while remaining fiercely alone.",
        repliesTo: [
          {
            id: "rom-poe",
            note: "Explicitly adapts Poe's 'Man of the Crowd' into the Parisian flâneur.",
          },
          {
            id: "rom-wordsworth",
            note: "Replaces Romantic nature worship with the fleeting artificial beauty of the modern city.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-underground",
        title: "Notes from Underground",
        author: "Fyodor Dostoevsky",
        year: "1864",
        era: "rom-city",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "Rewrites the White Nights dreamer sixteen years later as bitter, hyper-conscious, and spiteful.",
        summary:
          "After Siberia, Dostoevsky turned his tender 1848 dreamer into the Underground Man—trapped in Petersburg spite against rationalist Crystal Palaces and unable to love.",
        repliesTo: [
          {
            id: "rom-white-nights",
            note: "Dark inversion of Dostoevsky's own 1848 dreamer: fantasy curdles into ideological spite.",
          },
          {
            id: "rom-kierkegaard",
            note: "Parallels Kierkegaard's anatomy of self-enclosed despair and refusal of sincerity.",
          },
        ],
      },

      // === ERA 3: THE METROPOLIS & THE BLASÉ SHELL (9) ===
      {
        id: "rom-karamazov-active-love",
        title: "The Brothers Karamazov (Active Love vs. Dreaming)",
        author: "Fyodor Dostoevsky",
        year: "1880",
        era: "rom-metropolis",
        universalEra: "radical-19c",
        tradition: "counter-replies",
        tagline: "'Active love is labor and fortitude, a harsh and dreadful thing compared with love in dreams.'",
        summary:
          "Through Elder Zosima, Dostoevsky wrote his own direct reply to White Nights and Notes from Underground: escaping egoistic fantasy requires patient, unglamorous service to real people.",
        repliesTo: [
          {
            id: "rom-underground",
            note: "Answers the Underground Man's paralyzed spite with Zosima's 'active love.'",
            cross: false,
          },
          {
            id: "rom-white-nights",
            note: "Rebukes the 1848 Dreamer's 'love in dreams' in favor of laborious real-world care.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-morris",
        title: "News from Nowhere & Useful Work vs. Useless Toil",
        author: "William Morris",
        year: "1884 / 1890",
        era: "rom-metropolis",
        universalEra: "radical-19c",
        tradition: "counter-replies",
        tagline: "Replies to industrial alienation by reuniting labor, beauty, and neighborhood craft.",
        summary:
          "Rejecting both sterile factory toil and idle aestheticism, Morris argued people recover meaning through tangible, dignified craft in human-scale communities.",
        repliesTo: [
          {
            id: "rom-melville-bartleby",
            note: "Counters alienated office/factory drudgery with joyful, unalienated craft.",
            cross: false,
          },
          {
            id: "rom-wordsworth",
            note: "Transforms Romantic nostalgia for nature into practical Arts-and-Crafts reform.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-huysmans",
        title: "Against Nature (À rebours)",
        author: "Joris-Karl Huysmans",
        year: "1884",
        era: "rom-metropolis",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "Pushes Baudelairean withdrawal to its limit: a recluse retreats into a hermetically sealed, artificial house.",
        summary:
          "Des Esseintes replaces travel, nature, and society with synthetic scents, jewel-encrusted tortoises, and rare books—until nervous collapse forces him back into the world.",
        repliesTo: [
          {
            id: "rom-baudelaire",
            note: "Carries Baudelaire's artificiality from street flânerie into total indoor decadence.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-hamsun",
        title: "Hunger",
        author: "Knut Hamsun",
        year: "1890",
        era: "rom-metropolis",
        universalEra: "radical-19c",
        tradition: "urban-dreamer",
        tagline: "A starving writer wanders Oslo streets, turning modern urban precarity into feverish stream-of-consciousness.",
        summary:
          "Too proud to beg yet too unmoored to belong, Hamsun's narrator maps how poverty and pride fracture perception inside the modern city.",
        repliesTo: [
          {
            id: "rom-underground",
            note: "Brings Dostoevskian pride and irrational self-sabotage onto Nordic city streets.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-durkheim",
        title: "Suicide (Anomie & Social Integration)",
        author: "Émile Durkheim",
        year: "1897",
        era: "rom-metropolis",
        universalEra: "radical-19c",
        tradition: "sociology-city",
        tagline: "Names 'anomie' (normlessness) as the social pathology of unbound modern individualism.",
        summary:
          "Proving suicide rates track weak social ties and collapsed moral horizons, Durkheim gave sociology empirical proof of Romantic individualism's dark side.",
        repliesTo: [
          {
            id: "rom-flaubert",
            note: "Translates Flaubert's diagnosis of boundless, unanchored desire into quantitative sociology ('anomie').",
            cross: false,
          },
        ],
      },
      {
        id: "rom-simmel",
        title: "The Metropolis and Mental Life",
        author: "Georg Simmel",
        year: "1903",
        era: "rom-metropolis",
        universalEra: "twentieth-century",
        tradition: "sociology-city",
        tagline: "Explains why cities feel cold: sensory overload forces dwellers into the 'blasé attitude' and cool distance.",
        summary:
          "Simmel gave the classic psychological-sociological account of urban alienation: clock time, money exchange, and crowds force people to shield their nerves behind indifference.",
        repliesTo: [
          {
            id: "rom-baudelaire",
            note: "Theorizes the urban sensory shock that Baudelaire's flâneur experienced firsthand.",
            cross: false,
          },
          {
            id: "rom-durkheim",
            note: "Pairs Durkheim's macro anomie with the micro-psychology of metropolitan nerves.",
          },
        ],
      },
      {
        id: "rom-rilke",
        title: "The Notebooks of Malte Laurids Brigge",
        author: "Rainer Maria Rilke",
        year: "1910",
        era: "rom-metropolis",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "Poetic dread of Paris as a city of mass-produced faces, anonymous hospitals, and solitary death.",
        summary:
          "Rilke's young Danish poet tries to learn 'how to see' amid Paris's terrifying anonymity, mourning the loss of personal death and rooted craft.",
        repliesTo: [
          {
            id: "rom-baudelaire",
            note: "Inherits Baudelaire's Paris while trading dandy poise for existential vulnerability.",
            cross: false,
          },
          {
            id: "rom-simmel",
            note: "Poetically registers Simmel's urban sensory overload and impersonal crowd.",
          },
        ],
      },
      {
        id: "rom-kafka",
        title: "The Metamorphosis & The Trial",
        author: "Franz Kafka",
        year: "1915 / 1925",
        era: "rom-metropolis",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "Fuses office alienation and opaque bureaucracy into total estrangement from family, law, and body.",
        summary:
          "Gregor Samsa wakes as an insect worrying first about missing his train; Josef K. faces an unreadable court—crystallizing twentieth-century institutional alienation.",
        repliesTo: [
          {
            id: "rom-melville-bartleby",
            note: "Deepens Bartleby's office estrangement into surreal familial and legal entrapment.",
            cross: false,
          },
          {
            id: "rom-underground",
            note: "Inherits Dostoevsky's alienated clerk while replacing confession with deadpan nightmare.",
            cross: false,
          },
          {
            id: "rom-gogol",
            note: "Echoes Gogol's absurd bureaucratic Petersburg in Prague.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-eliot",
        title: "The Waste Land ('Unreal City')",
        author: "T. S. Eliot",
        year: "1922",
        era: "rom-metropolis",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "'Unreal City' of commuters crossing London Bridge, 'each in his prison'—Romantic myth shattered.",
        summary:
          "Collaging fragmented voices across postwar London, Eliot captured modern urban spiritual exhaustion and the breakdown of shared ritual.",
        repliesTo: [
          {
            id: "rom-baudelaire",
            note: "Explicitly quotes Baudelaire's 'fourmillante cité' to paint London as a haunted wasteland.",
            cross: false,
          },
          {
            id: "rom-simmel",
            note: "Turns Simmel's isolated commuter crowd into modernist myth.",
          },
        ],
      },

      // === ERA 4: THE STRANGER, THE SPECTACLE & POSTWAR DRIFT (10) ===
      {
        id: "rom-buber",
        title: "I and Thou (Ich und Du)",
        author: "Martin Buber",
        year: "1923",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "counter-replies",
        tagline: "Answers urban 'I–It' transactionalism with 'I–Thou' presence—meeting the other without reducing them to a mirror.",
        summary:
          "Buber distinguished instrumental I–It relations (useful, categorized, detached) from genuine I–Thou encounter, showing real selfhood happens only between persons.",
        repliesTo: [
          {
            id: "rom-simmel",
            note: "Refuses Simmel's transactional blasé distance with genuine I–Thou encounter.",
            cross: false,
          },
          {
            id: "rom-kierkegaard",
            note: "Shifts Kierkegaard's solitary 'Single One' into dialogical relation with the other.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-pessoa",
        title: "The Book of Disquiet (Livro do Desassossego)",
        author: "Fernando Pessoa (Bernardo Soares)",
        year: "1913 – 1935 (pub. 1982)",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "urban-dreamer",
        tagline: "An assistant bookkeeper in Lisbon lives entirely inside fragmented notebooks—the purest 20th-century White Nights heir.",
        summary:
          "Walking Lisbon's Baixa streets after accounting hours, Bernardo Soares turns boredom, rain, and unlived romance into hypnotic prose fragments.",
        repliesTo: [
          {
            id: "rom-rilke",
            note: "Continues Rilke's lyrical city-notebook form from Paris to Lisbon.",
            cross: false,
          },
          {
            id: "rom-white-nights",
            note: "Realizes Dostoevsky's Dreamer across an entire lifelong ledger of unrealized moments.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-benjamin",
        title: "The Arcades Project (Passagenwerk)",
        author: "Walter Benjamin",
        year: "1927 – 1940",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "sociology-city",
        tagline: "Reads Poe and Baudelaire's flâneur as the last witness before shopping arcades turn streets into commodity dreams.",
        summary:
          "Assembling nineteenth-century Paris fragments, Benjamin traced how glass-roofed arcades, fashion, and mass reproduction transformed urban walking into consumer phantasmagoria.",
        repliesTo: [
          {
            id: "rom-simmel",
            note: "Historicizes Simmel's urban shock through Marxist commodity fetishism.",
            cross: false,
          },
          {
            id: "rom-baudelaire",
            note: "Makes Baudelaire's flâneur the central diagnostic figure of capitalist modernity.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-sartre-camus",
        title: "Nausea & The Stranger",
        author: "Jean-Paul Sartre & Albert Camus",
        year: "1938 / 1942",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "Strips away Romantic pathos: existence feels viscous, absurd, and stripped of inherited meaning.",
        summary:
          "Roquentin's café estrangement and Meursault's radical detachment strip away Romantic tears, leaving stark confrontation with an indifferent world.",
        repliesTo: [
          {
            id: "rom-kafka",
            note: "Translates Kafkaesque estrangement into explicit existential philosophy.",
            cross: false,
          },
          {
            id: "rom-underground",
            note: "Replaces Dostoevsky's feverish guilt with lucid existential absurdity.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-weil",
        title: "Gravity and Grace & The Need for Roots",
        author: "Simone Weil",
        year: "1943 / 1949",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "counter-replies",
        tagline: "'Attention is the rarest and purest form of generosity'; human beings need rootedness in place and community.",
        summary:
          "Diagnosing modern 'uprootedness' (déracinement) as a spiritual catastrophe, Weil prescribed unhurried attention and civic rootedness over egoistic longing.",
        repliesTo: [
          {
            id: "rom-buber",
            note: "Deepens dialogical presence into self-emptying attention.",
          },
          {
            id: "rom-karamazov-active-love",
            note: "Echoes Dostoevsky's active love as patient, un-dramatic attention to affliction.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-dazai",
        title: "No Longer Human (Ningen Shikkaku / 『人間失格』)",
        author: "Osamu Dazai (太宰治)",
        year: "1948",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "japanese-solitude",
        tagline: "A Tokyo outsider performs 'clownishness' to hide his terror of human society, ending in total estrangement.",
        summary:
          "In three postwar notebooks, Ōba Yōzō confesses his inability to understand ordinary people's motives, creating Japan's defining novel of modern alienation.",
        repliesTo: [
          {
            id: "rom-kafka",
            note: "Echoes Kafka's quiet alienation from family and respectable society in postwar Tokyo.",
            cross: false,
          },
          {
            id: "rom-underground",
            note: "Directly parallels Notes from Underground's humiliating self-exposure.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-riesman",
        title: "The Lonely Crowd",
        author: "David Riesman (with Nathan Glazer & Reuel Denney)",
        year: "1950",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "sociology-city",
        tagline: "Postwar corporate suburbs replace 'inner-directed' character with anxious 'other-directed' peer conformity.",
        summary:
          "Riesman explained why postwar prosperity still felt hollow: people stopped steering by an internal compass and became radar dishes scanning peers for approval.",
        repliesTo: [
          {
            id: "rom-durkheim",
            note: "Updates Durkheimian integration for postwar white-collar suburbs.",
            cross: false,
          },
          {
            id: "rom-simmel",
            note: "Shows Simmel's urban reserve evolving into anxious mid-century conformity.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-kobo-abe",
        title: "The Woman in the Dunes & The Box Man",
        author: "Kōbō Abe (安部公房)",
        year: "1962 / 1973",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "japanese-solitude",
        tagline: "Urban anonymity stripped to its limit: a man literally lives inside a cardboard box on Tokyo streets.",
        summary:
          "Abe pushed postwar Japanese alienation into surreal parable: watching the city through a rectangular peephole becomes both ultimate freedom and complete erasure.",
        repliesTo: [
          {
            id: "rom-kafka",
            note: "Adapts Kafkaesque parable to high-growth urban Japan.",
            cross: false,
          },
          {
            id: "rom-dazai",
            note: "Replaces Dazai's confessional pathos with cool, uncanny spatial metaphor.",
          },
        ],
      },
      {
        id: "rom-debord",
        title: "The Society of the Spectacle",
        author: "Guy Debord",
        year: "1967",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "sociology-city",
        tagline: "Everything once directly lived has moved into a representation—mediated images replace real encounters.",
        summary:
          "Founding the Situationists, Debord argued modern alienation is no longer just factory exploitation, but passive consumption of spectacles—answering with the urban dérive.",
        repliesTo: [
          {
            id: "rom-benjamin",
            note: "Extends Benjamin's consumer phantasmagoria into total media-image saturation.",
          },
          {
            id: "rom-riesman",
            note: "Explains postwar consumer passivity as colonization by the Spectacle.",
          },
        ],
      },
      {
        id: "rom-perec",
        title: "A Man Asleep (Un homme qui dort)",
        author: "Georges Perec",
        year: "1967",
        era: "rom-void",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "A Parisian student stops trying—drifting silently through cafés, cinema, and solitaire in Bartleby neutrality.",
        summary:
          "Written in second-person ('you'), Perec's novella captures pure low-grade urban disconnection without melodrama: indifference eventually stops even feeling tragic.",
        repliesTo: [
          {
            id: "rom-pessoa",
            note: "Shares Soares's quiet urban drift through rented rooms and anonymous cafés.",
          },
          {
            id: "rom-melville-bartleby",
            note: "Explicitly invokes Bartleby as the patron saint of quiet urban disengagement.",
            cross: true,
          },
        ],
      },

      // === ERA 5: NON-PLACES, THIRD PLACES & NEON SOLITUDE (8) ===
      {
        id: "rom-jane-jacobs",
        title: "The Death and Life of Great American Cities",
        author: "Jane Jacobs",
        year: "1961",
        era: "rom-nonplaces",
        universalEra: "twentieth-century",
        tradition: "counter-replies",
        tagline: "Defends dense, walkable, mixed-use streets and 'eyes on the street' against sterile modernist towers.",
        summary:
          "Fighting Robert Moses's expressways, Jacobs proved casual sidewalk trust—stoops, corner grocers, benches—is the living immune system against urban alienation.",
        repliesTo: [
          {
            id: "rom-riesman",
            note: "Offers physical, walkable neighborhood design as the antidote to lonely suburban sprawl.",
            cross: false,
          },
          {
            id: "rom-simmel",
            note: "Shows well-designed sidewalks turn Simmel's fearful strangers into casual public trust.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-wendell-berry",
        title: "The Unsettling of America & What Are People For?",
        author: "Wendell Berry",
        year: "1977 / 1990",
        era: "rom-nonplaces",
        universalEra: "twentieth-century",
        tradition: "counter-replies",
        tagline: "Rejects rootless consumer mobility in favor of stewardship, local memory, and staying put.",
        summary:
          "Defending small farms and local communities against industrial abstraction, Berry argues you cannot heal alienation while treating every place as disposable.",
        repliesTo: [
          {
            id: "rom-jane-jacobs",
            note: "Pairs Jacobs's urban neighborhood stewardship with rural rootedness in land and craft.",
          },
          {
            id: "rom-morris",
            note: "Continues Morris's defense of tangible, dignified work over industrial rootlessness.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-ballard",
        title: "High-Rise",
        author: "J. G. Ballard",
        year: "1975",
        era: "rom-nonplaces",
        universalEra: "twentieth-century",
        tradition: "existential-drift",
        tagline: "A luxury brutalist tower isolates affluent professionals until the building regresses into tribal warfare.",
        summary:
          "In a self-contained concrete high-rise where neighbors never meet as real citizens, technological comfort strips away social restraint.",
        repliesTo: [
          {
            id: "rom-debord",
            note: "Turns spectacular modern architecture into an incubator of psychological regression.",
            cross: false,
          },
          {
            id: "rom-kafka",
            note: "Replaces Kafka's labyrinthine castle with a sleek 40-story luxury apartment block.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-oldenburg",
        title: "The Great Good Place",
        author: "Ray Oldenburg",
        year: "1989",
        era: "rom-nonplaces",
        universalEra: "twentieth-century",
        tradition: "counter-replies",
        tagline: "Names 'third places'—cafés, parks, libraries, pubs—as the essential middle ground between home and work.",
        summary:
          "Oldenburg showed that when commercialized cities and suburbs erase neutral gathering spots where you can become a regular without buying status, loneliness spikes.",
        repliesTo: [
          {
            id: "rom-jane-jacobs",
            note: "Codifies Jacobs's neighborhood hangouts into the civic concept of 'third places.'",
          },
          {
            id: "rom-riesman",
            note: "Shows informal third places restore unscripted conversation lost in suburban conformity.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-auge",
        title: "Non-Places: Introduction to an Anthropology of Supermodernity",
        author: "Marc Augé",
        year: "1992",
        era: "rom-nonplaces",
        universalEra: "later",
        tradition: "sociology-city",
        tagline: "Airports, highways, malls, and hotel rooms are 'non-places' built for solitary transit rather than belonging.",
        summary:
          "Unlike anthropological 'places' rich with shared memory, supermodern non-places reduce people to boarding passes, credit cards, and anonymous screens.",
        repliesTo: [
          {
            id: "rom-benjamin",
            note: "Updates Benjamin's nineteenth-century arcades for global airports and motorways.",
            cross: false,
          },
          {
            id: "rom-debord",
            note: "Shows how the Spectacle colonizes physical space into frictionless transit corridors.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-murakami",
        title: "Norwegian Wood & After Dark",
        author: "Haruki Murakami (村上春樹)",
        year: "1987 / 2004",
        era: "rom-nonplaces",
        universalEra: "later",
        tradition: "japanese-solitude",
        tagline: "Sleepless 2 a.m. Tokyo diners, jazz bars, and quiet drift—a cool postmodern echo of White Nights.",
        summary:
          "Murakami's solitary protagonists cook pasta alone, play vinyl records, and share brief midnight tenderness in fluorescent Tokyo spaces without ever fully bridging the void.",
        repliesTo: [
          {
            id: "rom-dazai",
            note: "Replaces Dazai's agonized postwar shame with cool, melancholic consumer solitude.",
            cross: false,
          },
          {
            id: "rom-kobo-abe",
            note: "Softens Abe's surreal isolation into everyday neon Tokyo interiors.",
            cross: false,
          },
          {
            id: "rom-white-nights",
            note: "After Dark's sleepless midnight encounters in Tokyo diners echo Dostoevsky's pale Petersburg nights.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-houellebecq",
        title: "Whatever (Extension du domaine de la lutte) & Atomised",
        author: "Michel Houellebecq",
        year: "1994 / 1998",
        era: "rom-nonplaces",
        universalEra: "later",
        tradition: "existential-drift",
        tagline: "Extends market competition into love and desire, leaving atomized office workers in quiet despair.",
        summary:
          "Houellebecq argued sexual and romantic liberation without community created a brutal second market of winners and lonely losers.",
        repliesTo: [
          {
            id: "rom-sartre-camus",
            note: "Replaces heroic postwar existentialism with bleak neoliberal office and sexual atomization.",
            cross: false,
          },
          {
            id: "rom-debord",
            note: "Extends Debord's commodification from consumer goods into intimacy itself.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-putnam",
        title: "Bowling Alone: The Collapse and Revival of American Community",
        author: "Robert D. Putnam",
        year: "2000",
        era: "rom-nonplaces",
        universalEra: "later",
        tradition: "sociology-city",
        tagline: "Documents the steep decline of civic leagues, unions, dinner parties, and 'social capital' since the 1960s.",
        summary:
          "Tracking decades of empirical data, Putnam showed Americans still bowl—just alone—as television, suburban commuting, and screen privatization hollowed out civic life.",
        repliesTo: [
          {
            id: "rom-riesman",
            note: "Measures empirically how mid-century civic associations gave way to privatized isolation.",
            cross: false,
          },
          {
            id: "rom-oldenburg",
            note: "Confirms the disappearance of Oldenburg's neighborhood third places across late-20th-century data.",
          },
        ],
      },

      // === ERA 6: BEDROOM WITHDRAWAL, BURNOUT & RESONANCE (7) ===
      {
        id: "rom-saito-hikikomori",
        title: "Hikikomori: Adolescence Without End",
        author: "Saitō Tamaki (斎藤環)",
        year: "1998",
        era: "rom-digital",
        universalEra: "later",
        tradition: "japanese-solitude",
        tagline: "Names acute social withdrawal: retreating from the entire metropolis into one's own bedroom.",
        summary:
          "Psychiatrist Saitō Tamaki diagnosed the structural endpoint of urban pressure and Romantic shyness—hundreds of thousands cutting off all face-to-face contact outside family walls.",
        repliesTo: [
          {
            id: "rom-murakami",
            note: "Shows Murakami's aestheticized urban solitude hardening into clinical spatial retreat.",
            cross: false,
          },
          {
            id: "rom-dazai",
            note: "Carries Dazai's terror of social performance into contemporary bedroom isolation.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-crawford",
        title: "Shop Class as Soulcraft & The World Beyond Your Head",
        author: "Matthew B. Crawford",
        year: "2009 / 2015",
        era: "rom-digital",
        universalEra: "later",
        tradition: "counter-replies",
        tagline: "Counters screen-bound office alienation with motorcycle repair, embodied attention, and physical reality pushing back.",
        summary:
          "Leaving a think tank to open a motorcycle shop, Crawford argues skilled physical craft rescues attention from curated digital abstraction.",
        repliesTo: [
          {
            id: "rom-wendell-berry",
            note: "Translates Berry's rooted stewardship into urban skilled trades and embodied attention.",
            cross: false,
          },
          {
            id: "rom-morris",
            note: "Revives Morris's dignity of manual craft against white-collar knowledge work.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-fisher",
        title: "Capitalist Realism & Ghosts of My Life",
        author: "Mark Fisher",
        year: "2009 / 2014",
        era: "rom-digital",
        universalEra: "later",
        tradition: "existential-drift",
        tagline: "Diagnoses privatized depression, 'hedonic lassitude,' and hauntological longing for lost collective futures.",
        summary:
          "Fisher traced how late capitalism turns structural loneliness into individual chemical blame while looping nostalgic cultural ghosts in place of genuine novelty.",
        repliesTo: [
          {
            id: "rom-ballard",
            note: "Fisher takes Ballard as a guide to the psychology of late capitalist spaces."
          },
          {
            id: "rom-auge",
            note: "Reads digital culture and austerity Britain as haunted, stalled non-places.",
            cross: false,
          },
          {
            id: "rom-debord",
            note: "Updates Debord's Spectacle for algorithmic exhaustion and lost futures.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-turkle",
        title: "Alone Together & Reclaiming Conversation",
        author: "Sherry Turkle",
        year: "2011 / 2015",
        era: "rom-digital",
        universalEra: "later",
        tradition: "sociology-city",
        tagline: "Smartphones simulate constant presence while thinning out vulnerable, real-time conversation.",
        summary:
          "Studying teenagers and adults, Turkle showed texting and social feeds let us edit ourselves into safe isolation—then proposed unhurried face-to-face conversation as the cure.",
        repliesTo: [
          {
            id: "rom-putnam",
            note: "Extends Putnam's 'bowling alone' from television and suburbs to smartphones.",
            cross: false,
          },
          {
            id: "rom-auge",
            note: "Shows the phone turns every living room into a virtual non-place.",
            cross: false,
          },
        ],
      },
      {
        id: "rom-han-burnout",
        title: "The Burnout Society & The Agony of Eros",
        author: "Byung-Chul Han",
        year: "2010 / 2012",
        era: "rom-digital",
        universalEra: "later",
        tradition: "existential-drift",
        tagline: "Self-exploitation and algorithmic sameness dissolve the genuine 'Other' that Romantic longing sought.",
        summary:
          "Han argues we are no longer disciplined from outside, but exhaust ourselves optimizing our own profiles—creating an echo chamber of the Same where real Eros dies.",
        repliesTo: [
          {
            id: "rom-houellebecq",
            note: "Theorizes why hyper-individualized desire ends in exhaustion and the 'agony of Eros.'",
            cross: false,
          },
          {
            id: "rom-simmel",
            note: "Updates Simmel's urban overstimulation for digital 'achievement-subjects.'",
            cross: true,
          },
        ],
      },
      {
        id: "rom-rosa-resonance",
        title: "Resonance: A Sociology of Our Relationship to the World",
        author: "Hartmut Rosa",
        year: "2016",
        era: "rom-digital",
        universalEra: "later",
        tradition: "counter-replies",
        tagline: "The opposite of alienation is 'resonance'—a live, uncontrollable two-way encounter with the world.",
        summary:
          "Answering Simmel, acceleration, and Han, Rosa argues genuine fulfillment requires vulnerability to something we cannot optimize or guarantee—an instrument, nature, or another person.",
        repliesTo: [
          {
            id: "rom-han-burnout",
            note: "Answers Han's burnout diagnosis with a positive sociology of non-instrumental resonance.",
          },
          {
            id: "rom-simmel",
            note: "Directly counters Simmel's blasé indifference with responsive, open encounter.",
            cross: true,
          },
          {
            id: "rom-buber",
            note: "Translates Buber's I–Thou encounter into modern Critical Theory.",
            cross: true,
          },
        ],
      },
      {
        id: "rom-murata-han-contemplative",
        title: "Convenience Store Woman & The Disappearance of Rituals",
        author: "Sayaka Murata & Byung-Chul Han",
        year: "2016 / 2019",
        era: "rom-digital",
        universalEra: "later",
        tradition: "counter-replies",
        tagline: "Shared rituals and unhurried lingering—versus finding strange belonging only inside a 24-hour konbini.",
        summary:
          "Murata's uncanny Tokyo convenience store exposes how empty ritualized work replaces community, while Han's Disappearance of Rituals calls for recovering shared symbolic time.",
        repliesTo: [
          {
            id: "rom-han-burnout",
            note: "Han's own contemplative reply to burnout: shared rituals and lingering heal hyper-individualized speed.",
          },
          {
            id: "rom-kobo-abe",
            note: "Murata updates Abe's absurd urban survival into a 24-hour Tokyo konbini.",
            cross: true,
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "fantasy",
    name: "Fantasy & Mythopoeia",
    shortName: "Fantasy",
    color: "#9333ea",
    soft: "#f3e8ff",
    subtitle:
      "How the fantastic imagination evolved from heroic epics, medieval romance, and fairy tales into Victorian secondary worlds, pulp sorcery, Tolkien's mythopoeia, New Wave subversion, systemic magic, and contemporary global myth.",
    emptyIntro:
      "Pick any epic, fairy tale, novel, tabletop rulebook, or transmedia mythos to trace how fantasy creators reply to one another across magic, worldbuilding, and enchantment.",
    storageKeys: {
      books: "ptree_custom_books_v1:fantasy",
      progress: "ptree_progress_v1:fantasy",
    },
    traditions: [
      { id: "mythic-epic", label: "Mythic & High Fantasy", color: "#9333ea", soft: "#f3e8ff" },
      { id: "folklore-fairy", label: "Folklore, Fairy Tale & Portal Fantasy", color: "#0f766e", soft: "#ccfbf1" },
      { id: "sword-sorcery", label: "Sword & Sorcery, Weird & Grimdark", color: "#991b1b", soft: "#fee2e2" },
      { id: "literary-weird", label: "Literary Fantasy, New Weird & Allegory", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "system-worldbuilding", label: "Hard Magic, Tabletop & Systemic Worlds", color: "#b45309", soft: "#fef3c7" },
      { id: "global-transmedia", label: "Global Myth, Satire & Transmedia Fantasy", color: "#15803d", soft: "#dcfce7" },
    ],
    eras: [
      { id: "fan-origins", label: "Epics, Romances & Folkloric Foundations", period: "c. 700 – 1865", universalEra: "early-medieval" },
      { id: "fan-secondary-worlds", label: "Secondary Worlds, Oz & Pulp Sorcery", period: "1896 – 1939", universalEra: "radical-19c" },
      { id: "fan-mythopoeia", label: "Inklings, Gormenghast & New Wave Myth", period: "1946 – 1972", universalEra: "twentieth-century" },
      { id: "fan-codification", label: "Tabletop Systems, High Epics & Irony", period: "1973 – 1989", universalEra: "twentieth-century" },
      { id: "fan-revisionism", label: "Revisionism, Grimdark & Mythic Realism", period: "1989 – 2005", universalEra: "twentieth-century" },
      { id: "fan-contemporary", label: "Hard Magic, Broken Worlds & Cozy Realms", period: "2006 – Present", universalEra: "later" },
    ],
    corePath: [
      "fan-beowulf",
      "fan-chretien-arthur",
      "fan-perrault-grimm",
      "fan-macdonald-phantastes",
      "fan-morris-well",
      "fan-dunsany-elfland",
      "fan-howard-conan",
      "fan-tolkien-hobbit",
      "fan-lewis-narnia",
      "fan-tolkien-lotr",
      "fan-moorcock-elric",
      "fan-leguin-earthsea",
      "fan-dnd-gygax",
      "fan-pratchett-discworld",
      "fan-martin-asoiaf",
      "fan-mieville-bas-lag",
      "fan-sanderson-cosmere",
      "fan-jemisin-broken-earth",
    ],
    books: [
      // === ERA 1: EPICS, ROMANCES & FOLKLORIC FOUNDATIONS (10) ===
      {
        id: "fan-beowulf",
        title: "Beowulf",
        author: "Anonymous Anglo-Saxon Poet",
        year: "c. 700–1000",
        era: "fan-origins",
        universalEra: "early-medieval",
        tradition: "mythic-epic",
        tagline: "Pits a mortal hero against ancestral monsters and a hoard-guarding dragon—forging the northern grammar of doom, wyrd, and dragon-lore.",
        summary:
          "Written in Old English alliterative verse, Beowulf fused Germanic heroic legend with Christian elegy, gifting modern fantasy its archetypal wyrm, cursed treasure, and tragic northern courage.",
        repliesTo: [],
      },
      {
        id: "fan-arabian-nights",
        title: "One Thousand and One Nights (Alf Layla wa-Layla)",
        author: "Arabic, Persian & Indian Storytellers",
        year: "c. 850–1704",
        era: "fan-origins",
        universalEra: "early-medieval",
        tradition: "global-transmedia",
        tagline: "Frames nested tales of jinn, flying carpets, and enchanted cities around Scheherazade's survival through storytelling itself.",
        summary:
          "Compiled across Baghdad, Cairo, and Damascus before Antoine Galland's 1704 French edition, the Nights introduced Western and global fantasy to wish-granting jinn, sorcerous lamps, and labyrinthine urban wonder.",
        repliesTo: [],
      },
      {
        id: "fan-chretien-arthur",
        title: "Arthurian Romances (Yvain, Lancelot & Perceval)",
        author: "Chrétien de Troyes",
        year: "c. 1170–1190",
        era: "fan-origins",
        universalEra: "medieval",
        tradition: "mythic-epic",
        tagline: "Transforms Celtic Matter of Britain into chivalric quest romance—inventing Camelot's Grail, courtly love, and the enchanted forest.",
        summary:
          "Chrétien shifted Arthurian legend from chronicle to psychological adventure, sending lone knights into perilous otherworlds where magic tests honor, love, and spiritual grace.",
        repliesTo: [
          {
            id: "fan-beowulf",
            note: "Replaces the fatalistic Germanic hall-hero with the questing knight errant tested by marvels.",
          },
        ],
      },
      {
        id: "fan-malory",
        title: "Le Morte d'Arthur",
        author: "Sir Thomas Malory",
        year: "1485",
        era: "fan-origins",
        universalEra: "renaissance-reformation",
        tradition: "mythic-epic",
        tagline: "Synthesizes French and English Arthurian cycles into tragic English prose—from the Sword in the Stone to Camelot's civil ruin.",
        summary:
          "Printed by William Caxton, Malory's sprawling compilation gave the English-speaking imagination its definitive Arthur, Merlin, Excalibur, and mournful fall of a golden age.",
        repliesTo: [
          {
            id: "fan-chretien-arthur",
            note: "Weaves Chrétien's separate quest romances and later Grail cycles into one tragic English prose epic.",
          },
        ],
      },
      {
        id: "fan-spenser-faerie",
        title: "The Faerie Queene",
        author: "Edmund Spenser",
        year: "1590–1596",
        era: "fan-origins",
        universalEra: "renaissance-reformation",
        tradition: "literary-weird",
        tagline: "Constructs an expansive allegorical Faerie realm of knights, dragons, and enchantresses—Co-inventing 'Faerie' as a moral otherworld.",
        summary:
          "Blending Ariosto's romance with Protestant allegory, Spenser showed English writers how an invented land of elves and marvels could embody whole philosophical systems.",
        repliesTo: [
          {
            id: "fan-malory",
            note: "Turns Malory's chivalric knights into deliberate moral allegories roaming a mythic Faerie landscape.",
          },
        ],
      },
      {
        id: "fan-journey-west",
        title: "Journey to the West (Xiyouji)",
        author: "Wu Cheng'en",
        year: "1592",
        era: "fan-origins",
        universalEra: "renaissance-reformation",
        tradition: "global-transmedia",
        tagline: "Follows Sun Wukong the Monkey King and a pilgrim monk across eighty-one trials—blending Daoist alchemy, Buddhist cosmology, and comic rebellion.",
        summary:
          "Drawing on Tang pilgrimage lore and Ming vernacular theater, Wu Cheng'en created an immortal trickster-warrior whose martial transformation powers shaped East Asian fantasy from manga to progression fiction.",
        repliesTo: [
          {
            id: "fan-arabian-nights",
            note: "Parallels the Nights' episodic wonder-voyages with a cohesive comic-spiritual quest party.",
          },
        ],
      },
      {
        id: "fan-perrault-grimm",
        title: "Tales of Mother Goose & Children's and Household Tales",
        author: "Charles Perrault & Jacob & Wilhelm Grimm",
        year: "1697–1812",
        era: "fan-origins",
        universalEra: "early-modern",
        tradition: "folklore-fairy",
        tagline: "Codifies oral European folktales into literary fairy tales—fixing glass slippers, dark woods, curses, and the rule of three.",
        summary:
          "Perrault's salon wit and the Grimms' Romantic philology preserved peasant wonder-tales in print, establishing the motif reservoir that every modern fairy-tale writer draws on or subverts.",
        repliesTo: [
          {
            id: "fan-arabian-nights",
            note: "Matches Galland's contemporaneous Nights craze by canonizing European oral wonder-tales in print.",
          },
          {
            id: "fan-chretien-arthur",
            note: "Distills the enchanted forest and fairy bargain from medieval romance into concise folkloric form.",
          },
        ],
      },
      {
        id: "fan-andersen",
        title: "Fairy Tales (The Snow Queen, The Little Mermaid & The Shadow)",
        author: "Hans Christian Andersen",
        year: "1835–1872",
        era: "fan-origins",
        universalEra: "revolution-idealism",
        tradition: "folklore-fairy",
        tagline: "Invents the original literary fairy tale—infusing folkloric motifs with personal longing, bittersweet tragedy, and uncanny animation.",
        summary:
          "Unlike the Grimms' folklore collecting, Andersen authored wholly new fairy tales where tin soldiers, mermaids, and detached shadows suffer poignant, modern psychological fates.",
        repliesTo: [
          {
            id: "fan-perrault-grimm",
            note: "Moves from collecting folk motifs to authoring original, melancholic literary fairy tales.",
          },
        ],
      },
      {
        id: "fan-macdonald-phantastes",
        title: "Phantastes & The Princess and the Goblin",
        author: "George MacDonald",
        year: "1858–1872",
        era: "fan-origins",
        universalEra: "radical-19c",
        tradition: "literary-weird",
        tagline: "Pioneers adult dreamlike Faerie fiction and mythic children's fantasy—awakening the sacramental imagination of Lewis and Tolkien.",
        summary:
          "In Phantastes, Anodos steps through a bedroom-turned-forest into a perilous landscape of shadows and mirrors; MacDonald forged modern fantasy's bridge between fairy tale and spiritual myth.",
        repliesTo: [
          {
            id: "fan-spenser-faerie",
            note: "Reclaims Spenser's Faerie realm from rigid allegory into numinous, dream-driven longing.",
          },
          {
            id: "fan-andersen",
            note: "Expands Andersen's original literary fairy tale into novel-length symbolic journeys.",
          },
        ],
      },
      {
        id: "fan-carroll-alice",
        title: "Alice's Adventures in Wonderland",
        author: "Lewis Carroll",
        year: "1865",
        era: "fan-origins",
        universalEra: "radical-19c",
        tradition: "folklore-fairy",
        tagline: "Drops a Victorian child down a rabbit hole into pure logical nonsense—inventing the irreverent modern portal fantasy.",
        summary:
          "Stripping away didactic nursery moralizing, Carroll built an underground realm governed by linguistic paradox, shifting scale, and mad royalty that rewired children's and surrealist fantasy.",
        repliesTo: [
          {
            id: "fan-perrault-grimm",
            note: "Subverts cautionary nursery tales with playful mathematical nonsense and anti-authoritarian satire.",
          },
          {
            id: "fan-macdonald-phantastes",
            note: "Turns MacDonald's numinous dream-threshold into a comic, rule-bending portal descent.",
          },
        ],
      },

      // === ERA 2: SECONDARY WORLDS, OZ & PULP SORCERY (8) ===
      {
        id: "fan-morris-well",
        title: "The Wood Beyond the World & The Well at the World's End",
        author: "William Morris",
        year: "1894–1896",
        era: "fan-secondary-worlds",
        universalEra: "radical-19c",
        tradition: "mythic-epic",
        tagline: "Builds the first fully realized medievalist secondary world in modern English prose—complete with invented geography and archaic cadence.",
        summary:
          "Rejecting industrial modernity, Arts and Crafts pioneer William Morris sent mortal quests across wholly invented landscapes without relying on dream frames or allegory, directly inspiring Tolkien and Eddison.",
        repliesTo: [
          {
            id: "fan-malory",
            note: "Revives Malory's archaic quest cadence while detaching it from historical Britain.",
          },
          {
            id: "fan-macdonald-phantastes",
            note: "Replaces MacDonald's dreamlike Faerie mist with concrete, mapped secondary-world geography.",
          },
        ],
      },
      {
        id: "fan-baum-oz",
        title: "The Wonderful Wizard of Oz",
        author: "L. Frank Baum",
        year: "1900",
        era: "fan-secondary-worlds",
        universalEra: "radical-19c",
        tradition: "folklore-fairy",
        tagline: "Creates an unmistakably American fairy tale—sweeping a Kansas farmgirl by cyclone into a technicolor, serialized secondary land.",
        summary:
          "Explicitly rejecting Old World goblins and bloody morals, Baum populated Oz with living scarecrows, clockwork tinmen, and humbug wizards, launching fantasy's first blockbuster multi-book world.",
        repliesTo: [
          {
            id: "fan-carroll-alice",
            note: "Naturalizes Carroll's portal descent into an earnest, brightly mapped American fairy-tale series.",
          },
          {
            id: "fan-perrault-grimm",
            note: "Explicitly abandons Grimm terror and European royalty for democratic American wonder.",
          },
        ],
      },
      {
        id: "fan-dunsany-elfland",
        title: "The Gods of Pegāna & The King of Elfland's Daughter",
        author: "Lord Dunsany",
        year: "1905–1924",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Invents synthetic pantheons and lyrical borderlands—teaching fantasy how invented myth can carry biblical music and aching distance.",
        summary:
          "Dunsany crafted Pegāna's cosmic gods from scratch in 1905, then staged a poignant marriage between human Erl and timeless Elfland in 1924, shaping Lovecraft, Tolkien, Beagle, and Clarke.",
        repliesTo: [
          {
            id: "fan-morris-well",
            note: "Elevates Morris's secondary-world prose into incantatory mythic cosmology and liminal Elfland.",
          },
          {
            id: "fan-macdonald-phantastes",
            note: "Sharpens MacDonald's yearning for Faerie into a tragic border between mortal time and magic.",
          },
        ],
      },
      {
        id: "fan-eddison-ouroboros",
        title: "The Worm Ouroboros",
        author: "E. R. Eddison",
        year: "1922",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Stages titanic wars between Demons and Witches in Elizabethan-saga prose—celebrating aristocratic valor for its own eternal sake.",
        summary:
          "Shrugging off a cursory Mercury frame, Eddison's saga revels in volcanic peaks, larger-than-life heroes, and circular cosmic war, pioneering high fantasy's grand, unapologetically baroque register.",
        repliesTo: [
          {
            id: "fan-beowulf",
            note: "Channels Old Norse and Anglo-Saxon heroic fatalism into titanic, cyclical warfare.",
          },
          {
            id: "fan-morris-well",
            note: "Pushes Morris's archaic romance prose toward flamboyant Jacobean grandeur and epic war.",
          },
        ],
      },
      {
        id: "fan-lovecraft-kadath",
        title: "The Dream-Quest of Unknown Kadath",
        author: "H. P. Lovecraft",
        year: "1927",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Merges Dunsanian dreamworlds with cosmic horror—sending Randolph Carter across strange cities, moon-beasts, and indifferent gods.",
        summary:
          "Written in 1926–1927 during Lovecraft's Weird Tales circle, Kadath linked poetic fantasy directly to weird fiction, creating a template of decadent, alien cities for Vance, Moorcock, and Miéville.",
        repliesTo: [
          {
            id: "fan-dunsany-elfland",
            note: "Adopts Dunsany's invented pantheons and dream-realms while darkening wonder into cosmic dread.",
          },
          {
            id: "fan-arabian-nights",
            note: "Echoes the Nights' exotic, perilous bazaar-cities and monstrous marvels across the Dreamlands.",
          },
        ],
      },
      {
        id: "fan-howard-conan",
        title: "Conan the Barbarian & Sword and Sorcery",
        author: "Robert E. Howard",
        year: "1932–1936",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Launches Sword and Sorcery in Weird Tales—pitting a fierce Cimmerian mercenary against decadent empires and eldritch sorcerers.",
        summary:
          "Rejecting polite Victorian fairy-lore, Howard forged the Hyborian Age as a visceral collision of blood, steel, and black magic, creating fantasy's enduring populist counter-tradition to Tolkien.",
        repliesTo: [
          {
            id: "fan-lovecraft-kadath",
            note: "Answers Lovecraft's cosmic helplessness with violent, defiant human vitality against eldritch sorcery.",
          },
          {
            id: "fan-beowulf",
            note: "Strips heroic legend down to raw survival, brooding barbarism, and doomed splendor.",
          },
        ],
      },
      {
        id: "fan-tolkien-hobbit",
        title: "The Hobbit & On Fairy-Stories",
        author: "J. R. R. Tolkien",
        year: "1937–1939",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Pairs a cozy-turned-heroic dragon quest with the genre's foundational manifesto on Sub-creation, Secondary Belief, and Eucatastrophe.",
        summary:
          "The Hobbit introduced Middle-earth through Bilbo Baggins's reluctant burglary, while Tolkien's 1939 Andrew Lang lecture 'On Fairy-Stories' defended fantasy as a serious art of worldmaking and consolation.",
        repliesTo: [
          {
            id: "fan-beowulf",
            note: "Reimagines Beowulf's thief, golden cup, and wrathful dragon into Bilbo's confrontation with Smaug.",
          },
          {
            id: "fan-morris-well",
            note: "Adapts Morris's journey across mapped wilds into a philologically grounded Secondary World.",
          },
          {
            id: "fan-macdonald-phantastes",
            note: "Draws on MacDonald's goblin-caves and spiritual wonder while insisting on internal consistency.",
          },
        ],
      },
      {
        id: "fan-leiber-lankhmar",
        title: "Fafhrd and the Gray Mouser (Lankhmar)",
        author: "Fritz Leiber",
        year: "1939–1970",
        era: "fan-secondary-worlds",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Coined 'Sword and Sorcery' and moved the subgenre into misty, corrupt Lankhmar—trading lone supermen for witty, roguish companionship.",
        summary:
          "Beginning with 'Two Sought Adventure' in 1939, Leiber paired a northern barbarian with a nimble city thief, pioneering urban thieves' guilds, cynical comedy, and anti-heroic banter.",
        repliesTo: [
          {
            id: "fan-howard-conan",
            note: "Replaces Howard's brooding solo hero with an ironic buddy duo navigating decadent urban streets.",
          },
        ],
      },

      // === ERA 3: INKLINGS, GORMENGHAST & NEW WAVE MYTH (10) ===
      {
        id: "fan-peake-gormenghast",
        title: "The Gormenghast Trilogy (Titus Groan)",
        author: "Mervyn Peake",
        year: "1946–1959",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Builds a crumbling, magic-free castle civilization ruled by suffocating ritual—proving fantasy needs no wizards to be monstrously strange.",
        summary:
          "Through grotesque Dickensian portraiture and claustrophobic architecture, Peake traced Steerpike's ruthless climb and Titus's rebellion, founding the literary 'fantasy of manners' and New Weird lineage.",
        repliesTo: [
          {
            id: "fan-carroll-alice",
            note: "Darkens Carroll's eccentric wonderland logic into obsessive, decaying aristocratic ritual.",
          },
          {
            id: "fan-eddison-ouroboros",
            note: "Inverts Eddison's heroic aristocrats into grotesque, ritual-trapped prisoners of stone.",
          },
        ],
      },
      {
        id: "fan-lewis-narnia",
        title: "The Chronicles of Narnia",
        author: "C. S. Lewis",
        year: "1950–1956",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "folklore-fairy",
        tagline: "Opens the wardrobe into a talking-beast cosmos shaped by Aslan's sacrifice—defining modern Christian mythopoeia and portal fantasy.",
        summary:
          "Blending Norse winters, classical fauns, and English nursery tales, Lewis turned portal fantasy into an accessible seven-book cosmos of moral courage, creation, and apocalypse.",
        repliesTo: [
          {
            id: "fan-macdonald-phantastes",
            note: "Acknowledges MacDonald as his spiritual master, translating his numinous Faerie for young readers.",
          },
          {
            id: "fan-tolkien-hobbit",
            note: "Counters Tolkien's strict secondary-world isolation with British children crossing through a wardrobe.",
          },
        ],
      },
      {
        id: "fan-vance-dying-earth",
        title: "The Dying Earth",
        author: "Jack Vance",
        year: "1950–1984",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "system-worldbuilding",
        tagline: "Sets decadent tricksters and memorized spells under a bloated red sun—inventing 'Vancian magic' and the far-future Dying Earth mode.",
        summary:
          "Vance's ornate, slyly ironic tales of Mazirian and Cugel the Clever imagined magic as syllabic formulas crammed into a wizard's skull and expended on casting—a system D&D later codified worldwide.",
        repliesTo: [
          {
            id: "fan-lovecraft-kadath",
            note: "Turns Lovecraft's weird dream-cities into flamboyant, cynical far-future decadence.",
          },
          {
            id: "fan-leiber-lankhmar",
            note: "Sharpens Leiber's roguish anti-heroism into Cugel's merciless, silver-tongued picaresque.",
          },
        ],
      },
      {
        id: "fan-anderson-broken-sword",
        title: "The Broken Sword",
        author: "Poul Anderson",
        year: "1954",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Fuses Icelandic saga tragedy with amoral elven changelings—offering a fierce, fatalistic northern foil to Tolkien the same year.",
        summary:
          "Published in 1954 alongside Fellowship of the Ring, Anderson's tale of Skafloc and Valgard treated elves and trolls as inhuman, pitiless powers, directly inspiring Moorcock's Chaos-Order cosmology.",
        repliesTo: [
          {
            id: "fan-beowulf",
            note: "Draws directly on Old Norse Eddas and Anglo-Saxon doom without Christian softening.",
          },
          {
            id: "fan-dunsany-elfland",
            note: "Hardens Dunsany's wistful Elfland into cold, blood-soaked faerie realpolitik.",
          },
        ],
      },
      {
        id: "fan-tolkien-lotr",
        title: "The Lord of the Rings",
        author: "J. R. R. Tolkien",
        year: "1954–1955",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Establishes the modern epic fantasy template—uniting invented languages, deep historical appendices, and a quest to unmake power.",
        summary:
          "Expanding The Hobbit into a three-volume war for the Third Age, Tolkien anchored fantasy in philology, ecological grief, and the moral agency of ordinary folk, becoming the center of gravity every successor orbits.",
        repliesTo: [
          {
            id: "fan-beowulf",
            note: "Tolkien, a scholar of the poem, drew on it for Rohan and for his idea of courage without hope."
          },
          {
            id: "fan-tolkien-hobbit",
            note: "Deepens Bilbo's magic ring into a cosmic burden carrying the full weight of Silmarillion history.",
          },
          {
            id: "fan-dunsany-elfland",
            note: "Transforms Dunsany's fading Elfland into the long, elegiac departure of the Elves.",
          },
          {
            id: "fan-eddison-ouroboros",
            note: "Replaces Eddison's joy in aristocratic war with sorrowful resistance to industrial tyranny.",
          },
        ],
      },
      {
        id: "fan-white-arthur",
        title: "The Once and Future King",
        author: "T. H. White",
        year: "1958",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Rewrites Malory with anachronistic comedy and anti-war heartbreak—examining whether law ('Right') can ever tame human violence ('Might').",
        summary:
          "Opening with Wart's magical animal tutelage under backwards-aging Merlyn and closing in tragic twilight before Arthur's last battle, White proved Arthurian myth could speak urgently to modern fascism and war.",
        repliesTo: [
          {
            id: "fan-malory",
            note: "Modernizes Malory's tragedy into a psychological study of power, pacifism, and human frailty.",
          },
        ],
      },
      {
        id: "fan-moorcock-elric",
        title: "Elric of Melniboné & The Eternal Champion",
        author: "Michael Moorcock",
        year: "1961–1972",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Inverts Conan and rebels against Tolkien—wielding a soul-drinking runesword across a multiverse torn between Law and Chaos.",
        summary:
          "Albino, sickly, and wracked by guilt, Elric shattered heroic archetypes while Moorcock's Law-vs-Chaos alignment axis and multiverse cosmology reshaped both New Wave fantasy and Dungeons & Dragons.",
        repliesTo: [
          {
            id: "fan-howard-conan",
            note: "Deliberately inverts Conan's robust barbarian into a doomed, decadent, drug-dependent sorcerer-emperor.",
          },
          {
            id: "fan-anderson-broken-sword",
            note: "Adopts Anderson's cold inhuman elves and cursed runesword into an explicit Law-Chaos multiverse.",
          },
          {
            id: "fan-tolkien-lotr",
            note: "Attacks Tolkien's moral absolutes and pastoral conservatism with existential cosmic ambiguity.",
          },
        ],
      },
      {
        id: "fan-leguin-earthsea",
        title: "A Wizard of Earthsea & The Earthsea Cycle",
        author: "Ursula K. Le Guin",
        year: "1968–2001",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Grounds magic in Daoist Equilibrium and true naming—turning the wizard school and dragon-quest into inward reckoning with one's shadow.",
        summary:
          "Rejecting European dark-lord wars, Le Guin crafted a multicultural archipelago where Ged's pride unleashes a shadow he must name to become whole, then later returned in Tehanu to critique her own patriarchal wizardry.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Answers Middle-earth's good-vs-evil war with Daoist balance, true names, and a non-white archipelago.",
          },
          {
            id: "fan-white-arthur",
            note: "Builds Roke's school for young mages as a quiet counterpoint to Merlyn's tutelage of Wart.",
          },
        ],
      },
      {
        id: "fan-beagle-unicorn",
        title: "The Last Unicorn",
        author: "Peter S. Beagle",
        year: "1968",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Follows an immortal unicorn into a self-aware fairytale kingdom—meditating on myth, regret, and what happens when magic learns mortality.",
        summary:
          "Sparkling with comic banter from Schmendrick the inept magician and Molly Grue's fierce ache, Beagle fused Dunsanian lyricism with modern metafictional poignancy.",
        repliesTo: [
          {
            id: "fan-dunsany-elfland",
            note: "Brings Dunsany's melancholic divide between timeless wonder and mortal aging into sharp modern wit.",
          },
          {
            id: "fan-white-arthur",
            note: "Shares White's playful anachronism and bittersweet awareness of old stories ending.",
          },
        ],
      },
      {
        id: "fan-zelazny-amber",
        title: "The Chronicles of Amber (Nine Princes in Amber)",
        author: "Roger Zelazny",
        year: "1970–1978",
        era: "fan-mythopoeia",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Blends hardboiled noir amnesia with multiverse-walking royalty—casting Earth itself as a mere Shadow of eternal Amber.",
        summary:
          "Corwin's fast-talking, cigarette-smoking voice brought New Wave stylistic verve to high fantasy, turning Tarot trumps and infinite Shadow-worlds into a dynastic power struggle.",
        repliesTo: [
          {
            id: "fan-moorcock-elric",
            note: "Reimagines Moorcock's multiverse as Shadow-realms radiating from Amber's Pattern and Courts of Chaos.",
          },
          {
            id: "fan-leiber-lankhmar",
            note: "Carries Leiber's worldly, witty, sword-for-hire voice into cosmic royal intrigue.",
          },
        ],
      },

      // === ERA 4: TABLETOP SYSTEMS, HIGH EPICS & IRONY (12) ===
      {
        id: "fan-cooper-dark-rising",
        title: "The Dark Is Rising Sequence",
        author: "Susan Cooper",
        year: "1965–1977",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "folklore-fairy",
        tagline: "Roots cosmic Light-vs-Dark conflict directly inside snowbound English and Welsh villages—turning everyday landscape into living Arthurian myth.",
        summary:
          "Beginning in 1965 and peaking with The Dark Is Rising (1973) and Silver on the Tree (1977), Cooper bound ordinary British children to ancient folkloric signs, heralding contemporary British mythic fantasy.",
        repliesTo: [
          {
            id: "fan-lewis-narnia",
            note: "Brings Lewis's mythic children out of the wardrobe and embeds magic inside British soil itself.",
          },
          {
            id: "fan-white-arthur",
            note: "Reclaims Arthurian myth for rural folk-memory and coming-of-age awe.",
          },
        ],
      },
      {
        id: "fan-dnd-gygax",
        title: "Dungeons & Dragons",
        author: "Gary Gygax & Dave Arneson",
        year: "1974",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "system-worldbuilding",
        tagline: "Turns fantasy fiction into a playable rules engine—codifying Vancian spell slots, Law-Chaos alignments, hit points, and dungeon-crawling parties.",
        summary:
          "Synthesizing Tolkien's races, Vance's magic, Howard's dungeons, and Moorcock's alignment into polyhedral dice mechanics, D&D transformed readers into worldbuilders and reshaped fantasy prose for fifty years.",
        repliesTo: [
          {
            id: "fan-vance-dying-earth",
            note: "Codifies Vance's memorized spell formulas into daily spell-slot resource management.",
          },
          {
            id: "fan-tolkien-lotr",
            note: "Adapts Middle-earth's elves, dwarves, rangers, and halflings into modular player classes.",
          },
          {
            id: "fan-moorcock-elric",
            note: "Imports Moorcock's cosmic Law-Chaos axis directly into character alignment.",
          },
          {
            id: "fan-leiber-lankhmar",
            note: "Models dungeon-delving thief and fighter party dynamics on Fafhrd and the Gray Mouser.",
          },
        ],
      },
      {
        id: "fan-mckillip-riddlemaster",
        title: "The Forgotten Beasts of Eld & The Riddle-Master Trilogy",
        author: "Patricia A. McKillip",
        year: "1974–1979",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Replaces brute-force magic with poetic riddle-lore, shapeshifting intimacy, and mythic prose of luminous stillness.",
        summary:
          "McKillip answered high fantasy's growing taste for military logistics with delicate, folkloric mystery—crafting worlds where power lies in empathy, ancient riddles, and the naming of beasts.",
        repliesTo: [
          {
            id: "fan-leguin-earthsea",
            note: "Extends Le Guin's inward, lyrical restraint into intricate Celtic-inflected riddle-quests.",
          },
          {
            id: "fan-beagle-unicorn",
            note: "Shares Beagle's jewel-like poetic prose and intimate wonder over battlefield spectacle.",
          },
        ],
      },
      {
        id: "fan-brooks-eddings",
        title: "The Sword of Shannara & The Belgariad",
        author: "Terry Brooks & David Eddings",
        year: "1977–1982",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Proves Tolkien-inspired quest fantasy can dominate modern bestseller lists—cementing the farmboy-hero, prophecy, and Dark Lord formula.",
        summary:
          "Brooks's Shannara (1977) opened mass-market publishing to sprawling multi-volume fantasy, while Eddings's Belgariad (1982) perfected breezy, banter-driven quest archetypes that later satirists and grimdark writers rebelled against.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Translates Tolkien's Ring-quest and fellowship structure into accessible commercial multi-book sagas.",
          },
        ],
      },
      {
        id: "fan-donaldson-covenant",
        title: "The Chronicles of Thomas Covenant",
        author: "Stephen R. Donaldson",
        year: "1977",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Drops a bitter, leprous, self-hating modern anti-hero into a pristine Tolkien-like Land—pioneering psychological deconstruction of portal fantasy.",
        summary:
          "In 1977, the same year as Shannara, Donaldson weaponized Thomas Covenant's disbelief and moral repulsion against the lush beauty of the Land, proving portal heroes could be deeply damaged and unsympathetic.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Confronts Middle-earth's redemptive hope with an unbelieving anti-hero alienated by chronic trauma.",
          },
          {
            id: "fan-lewis-narnia",
            note: "Subverts Lewis's wide-eyed portal entry into a grueling crisis of guilt and denial.",
          },
        ],
      },
      {
        id: "fan-ende-neverending",
        title: "The Neverending Story (Die unendliche Geschichte)",
        author: "Michael Ende",
        year: "1979",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "folklore-fairy",
        tagline: "Turns the reader himself into Fantastica's savior—dramatizing how collective imagination dies into the Nothing when stories are hollowed out.",
        summary:
          "Printed in two ink colors separating Bastian's world from Fantastica, Ende's metafictional masterpiece warned that wishing without genuine love corrupts creation.",
        repliesTo: [
          {
            id: "fan-carroll-alice",
            note: "Turns portal logic inside out as the reader crosses into the very book he is reading.",
          },
          {
            id: "fan-tolkien-hobbit",
            note: "Dramatizes Tolkien's 'Sub-creation' thesis as a literal ontological battle against the Nothing.",
          },
        ],
      },
      {
        id: "fan-wolfe-new-sun",
        title: "The Book of the New Sun",
        author: "Gene Wolfe",
        year: "1980–1983",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Tells a dying-sun epic through Severian the Torturer's deceptive memory—fusing Vance's far future with dense Catholic-mythic modernism.",
        summary:
          "Claiming to have translated a manuscript from millions of years ahead, Wolfe hid science-fictional ruins beneath archaic sword-and-cloak prose, setting the gold standard for unreliable, puzzle-box worldbuilding.",
        repliesTo: [
          {
            id: "fan-vance-dying-earth",
            note: "Transforms Vance's playful Dying Earth into a haunting, cryptically layered literary labyrinth.",
          },
          {
            id: "fan-peake-gormenghast",
            note: "Inherits Peake's claustrophobic citadel textures and painterly grotesque atmosphere.",
          },
        ],
      },
      {
        id: "fan-pratchett-discworld",
        title: "Discworld (The Colour of Magic to The Shepherd's Crown)",
        author: "Terry Pratchett",
        year: "1983–2015",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "global-transmedia",
        tagline: "Begins as a sharp parody of sword-and-sorcery tropes on a turtle-borne flat world, then matures into fierce humanist satire of institutions.",
        summary:
          "Over forty-one novels, Pratchett's Ankh-Morpork Watch, Witches, and Death turned fantasy's clichés into razor-sharp examinations of policing, journalism, belief, and compassion.",
        repliesTo: [
          {
            id: "fan-leiber-lankhmar",
            note: "Directly parodies Fafhrd and the Gray Mouser and decadent Lankhmar in early Ankh-Morpork.",
          },
          {
            id: "fan-vance-dying-earth",
            note: "Satirizes Vancian spell-memorizing wizards through Rincewind's runaway Spell.",
          },
          {
            id: "fan-brooks-eddings",
            note: "Skewers formulaic quest prophecies and Dark Lords with narrativium-driven comedy.",
          },
        ],
      },
      {
        id: "fan-cook-black-company",
        title: "The Black Company",
        author: "Glen Cook",
        year: "1984–2000",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Follows a cynical mercenary company working for the Dark Lord's side—pioneering gritty military fantasy from the muddy trenches.",
        summary:
          "Narrated in terse, dryly understated annals by the company physician Croaker, Cook stripped away noble prophecies to show ordinary soldiers surviving terrifying demigods—directly lighting the fuse for Malazan and grimdark.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Tells the epic war from the cynical, morally compromised perspective of soldiers hired by the villains.",
          },
          {
            id: "fan-leiber-lankhmar",
            note: "Scales Leiber's pragmatic, survival-minded roguery up to an entire mercenary regiment.",
          },
        ],
      },
      {
        id: "fan-ghibli-nausicaa",
        title: "Nausicaä, Princess Mononoke & Spirited Away",
        author: "Hayao Miyazaki & Studio Ghibli",
        year: "1984–2001",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "global-transmedia",
        tagline: "Replaces evil empires with Shinto-animist ecology, cursed industrial gods, and atmospheric wonder in hand-drawn cinema and manga.",
        summary:
          "Rejecting neat binaries of good and evil, Miyazaki fused European storybook airships with Japanese kami folklore, creating bittersweet, tactile worlds that reshaped global fantasy animation, games, and cozy aesthetics.",
        repliesTo: [
          {
            id: "fan-leguin-earthsea",
            note: "Echoes Le Guin's ecological balance and non-violent empathy in Nausicaä and Mononoke.",
          },
          {
            id: "fan-carroll-alice",
            note: "Reimagines Alice's strange portal threshold as Chihiro's spirit-bathhouse passage in Spirited Away.",
          },
        ],
      },
      {
        id: "fan-jones-howl",
        title: "Howl's Moving Castle",
        author: "Diana Wynne Jones",
        year: "1986",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "folklore-fairy",
        tagline: "Turns fairy-tale expectations inside out—cursed into an old woman, Sophie discovers freedom, domestic magic, and a vain Welsh-born wizard.",
        summary:
          "Master of comic structure and 'Tough Guide' trope-deflation, Jones built a kaleidoscopic story of multi-door portals, fire demons, and stubborn eldest daughters that later inspired Miyazaki's 2004 film.",
        repliesTo: [
          {
            id: "fan-perrault-grimm",
            note: "Plays wickedly with 'eldest sibling is doomed to fail' fairy-tale determinism.",
          },
          {
            id: "fan-baum-oz",
            note: "Shares Baum's joyful domesticity and whimsical, eccentric wizards behind the curtain.",
          },
        ],
      },
      {
        id: "fan-miura-berserk",
        title: "Berserk",
        author: "Kentaro Miura",
        year: "1989–2021",
        era: "fan-codification",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Marries brutal mercenary warfare to Boschian cosmic demons—forging dark fantasy manga's defining masterpiece of trauma and defiance.",
        summary:
          "Through Guts's impossible Dragonslayer blade and Griffith's tragic betrayal at the Eclipse, Miura pushed sword-and-sorcery extremity into operatic dark fantasy, leaving an indelible mark on FromSoftware and modern grimdark.",
        repliesTo: [
          {
            id: "fan-howard-conan",
            note: "Takes Howard's scarred warrior against eldritch horrors to agonizing psychological extremes.",
          },
          {
            id: "fan-moorcock-elric",
            note: "Mirrors Moorcock's doomed, fate-cursed anti-heroes and demonic pacts.",
          },
        ],
      },

      // === ERA 5: REVISIONISM, GRIMDARK & MYTHIC REALISM (11) ===
      {
        id: "fan-gaiman-sandman",
        title: "The Sandman",
        author: "Neil Gaiman",
        year: "1989–1996",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "global-transmedia",
        tagline: "Turns the Lord of Dreams into a comics pantheon—braiding Shakespeare, Lucifer, ancient myth, and modern nightmares into graphic literature.",
        summary:
          "Writing for DC's Vertigo imprint, Gaiman proved comic books could sustain literary mythopoeia, making stories themselves the currency connecting Dream, Death, Faerie, and mortal artists.",
        repliesTo: [
          {
            id: "fan-arabian-nights",
            note: "The issue 'Ramadan' is set in the Baghdad of the Nights."
          },
          {
            id: "fan-dunsany-elfland",
            note: "Revives Dunsany's lyrical dreamworlds and regal personifications inside sequential art.",
          },
          {
            id: "fan-zelazny-amber",
            note: "Shares Zelazny's sibling pantheon of immortal archetypes clashing across mortal history.",
          },
        ],
      },
      {
        id: "fan-jordan-wot",
        title: "The Wheel of Time",
        author: "Robert Jordan",
        year: "1990–2013",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "system-worldbuilding",
        tagline: "Scales epic fantasy into a fourteen-volume tapestry—interlocking cyclical time, gendered One Power magic, and traumatized prophecy.",
        summary:
          "Opening with an intentional Tolkien homage before spiraling into labyrinthine geopolitics and madness-tainted magic, Jordan proved epic fantasy could sustain sprawling ensemble cast architecture—completed after his death by Brandon Sanderson.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Starts from a Two Rivers Shire departure only to complicate the Chosen One into a feared, maddening burden.",
          },
          {
            id: "fan-brooks-eddings",
            note: "Expands commercial multi-book quest architecture to unprecedented geopolitical and cultural density.",
          },
        ],
      },
      {
        id: "fan-sapkowski-witcher",
        title: "The Witcher (The Last Wish & Saga)",
        author: "Andrzej Sapkowski",
        year: "1993–1999",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "global-transmedia",
        tagline: "Places a mutated monster-slayer inside Slavic folklore and cynical geopolitics—where fairy tales end in moral compromise.",
        summary:
          "Written in post-Cold War Poland, Geralt of Rivia navigates pogroms, lesser evils, and twisted Grimmsian curses, spawning a global transmedia juggernaut across novels, games, and television.",
        repliesTo: [
          {
            id: "fan-perrault-grimm",
            note: "Subverts Snow White and Beauty and the Beast into morally jagged Eastern European parables.",
          },
          {
            id: "fan-moorcock-elric",
            note: "Recasts Moorcock's pale, potion-reliant 'White Wolf' as a pragmatic working-class mutant.",
          },
        ],
      },
      {
        id: "fan-hobb-farseer",
        title: "The Farseer Trilogy (Assassin's Apprentice)",
        author: "Robin Hobb",
        year: "1995–1997",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "mythic-epic",
        tagline: "Centers epic fantasy on an illegitimate royal bastard's intimate trauma, quiet loyalty, and tragic telepathic bond with a wolf.",
        summary:
          "Rejecting triumphal power fantasies, Hobb made FitzChivalry's endurance, loneliness, and emotional cost the true stakes of court intrigue, deeply influencing character-driven modern fantasy.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Hobb has said Tolkien led her to write fantasy."
          },
          {
            id: "fan-leguin-earthsea",
            note: "Inherits Le Guin's psychological inwardness and tragic patience over triumphal battle.",
          },
          {
            id: "fan-donaldson-covenant",
            note: "Brings deep emotional vulnerability and bodily pain to high-fantasy character study without alienation.",
          },
        ],
      },
      {
        id: "fan-pullman-his-dark",
        title: "His Dark Materials",
        author: "Philip Pullman",
        year: "1995–2000",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "literary-weird",
        tagline: "Stitches Milton's Paradise Lost, armored bears, and externalized animal souls into a fierce humanist rebellion against Narnian orthodoxy.",
        summary:
          "Following Lyra Belacqua across parallel worlds linked by Dust and quantum physics, Pullman turned children's fantasy into an explicit philosophical reply to Lewis, celebrating curiosity and mortal love.",
        repliesTo: [
          {
            id: "fan-lewis-narnia",
            note: "Explicitly rebels against Narnia's Christian hierarchy in favor of empirical wonder and mortal earthliness.",
          },
          {
            id: "fan-carroll-alice",
            note: "Echoes Oxford college halls and inquisitive girlhood before shattering Victorian restraint.",
          },
        ],
      },
      {
        id: "fan-martin-asoiaf",
        title: "A Song of Ice and Fire (A Game of Thrones)",
        author: "George R. R. Martin",
        year: "1996–Present",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "sword-sorcery",
        tagline: "Subjects romantic chivalry to Wars of the Roses realpolitik—asking what Aragorn's tax policy and ruthless dynastic succession really look like.",
        summary:
          "Through shifting unreliable viewpoints, lethal plot armorlessness, and magic slowly waking behind ice walls, Martin revolutionized epic fantasy's political realism and global television reach.",
        repliesTo: [
          {
            id: "fan-tolkien-lotr",
            note: "Loves Tolkien's elegy while interrogating idealized kingship, hereditary virtue, and bloodless war.",
          },
          {
            id: "fan-cook-black-company",
            note: "Brings Cook's unvarnished brutality and morally gray survivalism to dynastic castle intrigue.",
          },
          {
            id: "fan-vance-dying-earth",
            note: "Draws on Vance's baroque aristocratic titles, cruelty, and long, uneven seasonal dread.",
          },
        ],
      },
      {
        id: "fan-rowling-harry-potter",
        title: "Harry Potter",
        author: "J. K. Rowling",
        year: "1997–2007",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "folklore-fairy",
        tagline: "Fuses the British boarding-school mystery with a hidden magical London—turning Roke's wizard-school trope into a generational global phenomenon.",
        summary:
          "Starting as cozy Roald Dahl-inflected school adventure and darkening into an anti-fascist war story, Harry Potter redefined young-adult publishing and urban hidden-world fantasy worldwide.",
        repliesTo: [
          {
            id: "fan-leguin-earthsea",
            note: "Popularizes Le Guin's wizard-school premise into a bustling British boarding-school setting.",
          },
          {
            id: "fan-white-arthur",
            note: "Echoes Wart's orphaned upbringing and magical tutelage toward a destined confrontation.",
          },
          {
            id: "fan-jones-howl",
            note: "Inherits British comic domestic magic and hidden wizarding bureaucracy.",
          },
        ],
      },
      {
        id: "fan-erikson-malazan",
        title: "Malazan Book of the Fallen (Gardens of the Moon)",
        author: "Steven Erikson",
        year: "1999–2011",
        era: "fan-revisionism",
        universalEra: "twentieth-century",
        tradition: "system-worldbuilding",
        tagline: "Translates an anthropological RPG campaign into a colossal ten-volume tapestry—dropping readers unguided into millennia of empires, Warrens, and soldierly pity.",
        summary:
          "Co-created with Ian C. Esslemont as a GURPS tabletop world, Erikson combined archaeological deep time with Glen Cook's grunts-eye view, proving uncompromising, anti-expository epic fantasy had a passionate audience.",
        repliesTo: [
          {
            id: "fan-cook-black-company",
            note: "Explicitly hails Cook's Bridgeburner-style soldiers and grim humor as its core emotional template.",
          },
          {
            id: "fan-dnd-gygax",
            note: "Grows directly out of tabletop roleplaying campaigns into vast, rule-informed mythic history.",
          },
          {
            id: "fan-wolfe-new-sun",
            note: "Refuses hand-holding exposition, demanding readers piece together deep geological and imperial strata.",
          },
        ],
      },
      {
        id: "fan-mieville-bas-lag",
        title: "Perdido Street Station & Bas-Lag",
        author: "China Miéville",
        year: "2000–2004",
        era: "fan-revisionism",
        universalEra: "later",
        tradition: "literary-weird",
        tagline: "Spearheads the New Weird—fusing grotesque insect-headed citizens, Marxist class struggle, and steam-thaumaturgy in sprawling New Crobuzon.",
        summary:
          "Rejecting pastoral nostalgia and pseudo-medieval elves, Miéville married Mervyn Peake's baroque density to Lovecraftian monsters and revolutionary politics, redrawing fantasy's urban horizon.",
        repliesTo: [
          {
            id: "fan-peake-gormenghast",
            note: "Adopts Peake's monstrously vivid architectural prose for a corrupt, industrial metropolis.",
          },
          {
            id: "fan-lovecraft-kadath",
            note: "Reclaims weird monsters from reactionary horror into radical, multi-species urban ecology.",
          },
          {
            id: "fan-tolkien-lotr",
            note: "Polemically attacks Tolkien's comforting escapism in favor of prickly, revolutionary strangeness.",
          },
        ],
      },
      {
        id: "fan-gaiman-american-gods",
        title: "American Gods",
        author: "Neil Gaiman",
        year: "2001",
        era: "fan-revisionism",
        universalEra: "later",
        tradition: "global-transmedia",
        tagline: "Stages a roadside war between Old World gods carried by immigrants and New Gods of media, highway, and credit.",
        summary:
          "Treating belief as the literal fuel of deities, Gaiman fused mythic road-trip Americana with comparative folklore, helping crystallize twenty-first-century contemporary mythic fiction.",
        repliesTo: [
          {
            id: "fan-gaiman-sandman",
            note: "Moves Sandman's thesis—that gods live and die by human stories—onto American backroads.",
          },
          {
            id: "fan-pratchett-discworld",
            note: "Shares Pratchett's Small Gods insight that worship shapes divine survival, played in melancholic Americana.",
          },
        ],
      },
      {
        id: "fan-clarke-strange-norrell",
        title: "Jonathan Strange & Mr Norrell",
        author: "Susanna Clarke",
        year: "2004",
        era: "fan-revisionism",
        universalEra: "later",
        tradition: "literary-weird",
        tagline: "Restores English magic to the Napoleonic Wars through Austenian social comedy, scholarly footnotes, and the Raven King's wild Faerie.",
        summary:
          "Complete with sprawling mock-academic apparatus, Clarke contrasted Norrell's anxious library hoarding with Strange's wild northern enchantment, reviving Victorian-Romantic faerie terror in modern literary fiction.",
        repliesTo: [
          {
            id: "fan-dunsany-elfland",
            note: "Recaptures Dunsany's perilous, amoral Faerie alongside the gentleman with thistledown hair.",
          },
          {
            id: "fan-peake-gormenghast",
            note: "Matches Peake's immersive, mannered prose texture and eccentric British scholarship.",
          },
        ],
      },

      // === ERA 6: HARD MAGIC, BROKEN WORLDS & COZY REALMS (11) ===
      {
        id: "fan-abercrombie-first-law",
        title: "The First Law (The Blade Itself)",
        author: "Joe Abercrombie",
        year: "2006–2008",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "sword-sorcery",
        tagline: "Cements modern 'Grimdark' by mocking redemption arcs—pairing Logen Ninefingers and torturer Glokta under Bayaz's cynical banking empire.",
        summary:
          "Where classic quests reward growth, Abercrombie's darkly hilarious characters circle back into their worst habits while wizards rule through debt and industrial terror.",
        repliesTo: [
          {
            id: "fan-martin-asoiaf",
            note: "Sharpens Martin's political cynicism into mordant, anti-redemptive grimdark character comedy.",
          },
          {
            id: "fan-cook-black-company",
            note: "Carries forward Cook's black-humored soldierly realism and deeply compromised protagonists.",
          },
          {
            id: "fan-tolkien-lotr",
            note: "Turns Gandalf-like mentor Bayaz into a ruthless banker pulling every geopolitical string.",
          },
        ],
      },
      {
        id: "fan-lynch-locke-lamora",
        title: "The Lies of Locke Lamora",
        author: "Scott Lynch",
        year: "2006",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "sword-sorcery",
        tagline: "Sets an Ocean's Eleven confidence crew loose in eldritch-glass Camorr—revitalizing witty urban caper fantasy.",
        summary:
          "Trading battlefield prophecies for elaborate Venetian-style heists, profane friendship, and sudden brutal stakes, Lynch proved rogues and thieves still anchored contemporary fantasy.",
        repliesTo: [
          {
            id: "fan-leiber-lankhmar",
            note: "Reinvents Leiber's roguish duo and decadent canal-city thieves' guilds for modern heist plotting.",
          },
          {
            id: "fan-vance-dying-earth",
            note: "Echoes Cugel's verbal panache and elaborate swindles set against ancient alien glass.",
          },
        ],
      },
      {
        id: "fan-sanderson-cosmere",
        title: "Mistborn, The Stormlight Archive & Sanderson's Laws",
        author: "Brandon Sanderson",
        year: "2006–Present",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "system-worldbuilding",
        tagline: "Codifies 'Hard Magic' systems where strict physical rules drive plot payoffs—uniting worlds across an interconnected Cosmere universe.",
        summary:
          "Through Allomancy's ingested metals, Roshar's Stormlight, and his influential 2007 essay 'Sanderson's First Law,' Sanderson turned magic into an engineering discipline capable of satisfying puzzle-like climaxes.",
        repliesTo: [
          {
            id: "fan-jordan-wot",
            note: "Inherits Jordan's systemic magic discipline and vast ensemble worldbuilding before finishing Wheel of Time.",
          },
          {
            id: "fan-vance-dying-earth",
            note: "Transforms Vancian rule-bound spellcasting into transparent, conservation-of-energy physics.",
          },
          {
            id: "fan-dnd-gygax",
            note: "Brings game-like clarity of costs, limits, and combinatorial powers directly into narrative design.",
          },
        ],
      },
      {
        id: "fan-rothfuss-name-wind",
        title: "The Name of the Wind (The Kingkiller Chronicle)",
        author: "Patrick Rothfuss",
        year: "2007",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "system-worldbuilding",
        tagline: "Balances thermodynamic 'Sympathy' magic with Earthsea-like true Naming—framing Kvothe's tragic legend inside an innkeeper's quiet confession.",
        summary:
          "Pairing lyrical obsession with musical prose and university tuition anxieties, Rothfuss fused hard-magic rules with unreliable mythic storytelling about how legends distort the truth.",
        repliesTo: [
          {
            id: "fan-leguin-earthsea",
            note: "Directly pairs true-naming mysticism with a harder, academic magic University.",
          },
          {
            id: "fan-wolfe-new-sun",
            note: "Uses a self-mythologizing first-person narrator whose boastful legend masks deep regret.",
          },
        ],
      },
      {
        id: "fan-grossman-magicians",
        title: "The Magicians",
        author: "Lev Grossman",
        year: "2009–2014",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "folklore-fairy",
        tagline: "Asks what happens when depressed grad-school-aged nerds actually find Fillory—merging Narnia and Hogwarts with existential disillusionment.",
        summary:
          "Quentin Coldwater discovers that mastering Brakebills's grueling spells and stepping into childhood Narnia-surrogate Fillory cannot cure clinical emptiness, turning portal nostalgia into a fierce adult reckoning.",
        repliesTo: [
          {
            id: "fan-lewis-narnia",
            note: "Recreates Narnia as Fillory only to strip away its comforting moral certainty.",
          },
          {
            id: "fan-rowling-harry-potter",
            note: "Ages the wizard boarding school into anxious, morally messy post-collegiate adulthood.",
          },
        ],
      },
      {
        id: "fan-miyazaki-elden-ring",
        title: "Dark Souls & Elden Ring",
        author: "Hidetaka Miyazaki & FromSoftware",
        year: "2011–2022",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "global-transmedia",
        tagline: "Turns fractured myth and environmental archaeology into interactive action-RPGs—culminating in Elden Ring's George R. R. Martin-co-built Shattering.",
        summary:
          "Pieced together through item descriptions and ruined cathedrals rather than exposition dumps, FromSoftware fused Berserk's dark grandeur with Western high fantasy, redefining twenty-first-century visual mythmaking.",
        repliesTo: [
          {
            id: "fan-miura-berserk",
            note: "Translates Berserk's eclipsed gods, cursed knights, and titanic swords into playable tragedy.",
          },
          {
            id: "fan-wolfe-new-sun",
            note: "Shares Wolfe's fragmented, archaeological storytelling where ruins speak louder than exposition.",
          },
          {
            id: "fan-martin-asoiaf",
            note: "Collaborates directly with Martin on Elden Ring's fractured demigod family succession mythos.",
          },
        ],
      },
      {
        id: "fan-ken-liu-dandelion",
        title: "The Dandelion Dynasty (The Grace of Kings)",
        author: "Ken Liu",
        year: "2015–2022",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "global-transmedia",
        tagline: "Coins 'Silkpunk' epic fantasy—reimagining Han-dynasty rebellion through bamboo airships, culinary politics, and East Asian historical mechanics.",
        summary:
          "Replacing European castles and steel with silk-and-sinew engineering and classical Chinese statecraft, Liu demonstrated how non-Western technological aesthetics could power monumental epic fantasy.",
        repliesTo: [
          {
            id: "fan-journey-west",
            note: "Draws on classical Chinese narrative idioms, trickster stratagems, and meddling gods.",
          },
          {
            id: "fan-martin-asoiaf",
            note: "Matches Martin's multipolar dynastic realism while shifting the historical engine from Europe to East Asia.",
          },
        ],
      },
      {
        id: "fan-jemisin-broken-earth",
        title: "The Broken Earth (The Fifth Season)",
        author: "N. K. Jemisin",
        year: "2015–2017",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "literary-weird",
        tagline: "Sweeps three consecutive Hugos by linking systemic oppression to tectonic magic—written partly in fierce, intimate second person.",
        summary:
          "In a world shattered by apocalyptic Fifth Seasons, orogenes who can calm earthquakes are enslaved to stabilize empire; Jemisin fused hard geological systems with searing postcolonial fury and formal brilliance.",
        repliesTo: [
          {
            id: "fan-leguin-earthsea",
            note: "Replies directly to Le Guin's moral seriousness and 'Those Who Walk Away from Omelas' with revolutionary refusal.",
          },
          {
            id: "fan-wolfe-new-sun",
            note: "Hides deep sci-fi antiquity beneath mythic apocalypse through radical, puzzle-like narrative voice.",
          },
          {
            id: "fan-mieville-bas-lag",
            note: "Shares New Weird commitment to systemic oppression and non-nostalgic worldbuilding.",
          },
        ],
      },
      {
        id: "fan-wight-cradle",
        title: "Cradle & Progression Fantasy / LitRPG",
        author: "Will Wight & Web-Serial Authors",
        year: "2016–2023",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "system-worldbuilding",
        tagline: "Synthesizes Chinese xianxia cultivation with Western hard-magic pacing—making measurable power advancement the core emotional engine.",
        summary:
          "Growing from web serials, RPG stat sheets, and translated martial-cultivation epics, Progression Fantasy (championed by Will Wight's Unsouled) turned training arcs and rank breakthroughs into modern fantasy's fastest-growing movement.",
        repliesTo: [
          {
            id: "fan-journey-west",
            note: "Inherits Daoist immortality cultivation, pill-forging, and heavens-defying martial ascendance.",
          },
          {
            id: "fan-sanderson-cosmere",
            note: "Pushes Sanderson's rule-bound magic mastery into explicit, ladder-climbing power tiers.",
          },
          {
            id: "fan-dnd-gygax",
            note: "Echoes RPG leveling curves and quantifiable stats across Progression and LitRPG serials.",
          },
        ],
      },
      {
        id: "fan-kuang-poppy-war",
        title: "The Poppy War",
        author: "R. F. Kuang",
        year: "2018–2020",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "sword-sorcery",
        tagline: "Drives a military-academy orphan from desperate scholarship into shamanic atrocity—confronting twentieth-century Asian war trauma without consolation.",
        summary:
          "Beginning with familiar magic-school exams only to detonate into brutal twentieth-century colonial warfare, Kuang dismantled chosen-one fantasies to examine how empire turns victims into monsters.",
        repliesTo: [
          {
            id: "fan-abercrombie-first-law",
            note: "Brings uncompromising grimdark disillusionment to twentieth-century-inspired East Asian war.",
          },
          {
            id: "fan-rothfuss-name-wind",
            note: "Subverts the gifted-orphan magic academy opening into catastrophic imperial genocide.",
          },
        ],
      },
      {
        id: "fan-baldree-cozy",
        title: "Legends & Lattes & Cozy Fantasy",
        author: "Travis Baldree, Becky Chambers & Cozy Authors",
        year: "2022–Present",
        era: "fan-contemporary",
        universalEra: "later",
        tradition: "folklore-fairy",
        tagline: "Hangs up the battleaxe to open a fantasy coffee shop—replacing apocalyptic stakes with found family, baking, and healing.",
        summary:
          "Sparked as an explicit shelter from grimdark violence and real-world burnout, Legends & Lattes turned retired orc adventurer Viv into the emblem of Cozy Fantasy—where low-stakes kindness is the whole quest.",
        repliesTo: [
          {
            id: "fan-abercrombie-first-law",
            note: "Answers grimdark exhaustion by letting a battle-scarred orc retire into peaceful community.",
          },
          {
            id: "fan-ghibli-nausicaa",
            note: "Channels Ghibli's tender, domestic rituals of bread, tea, and quiet daily care.",
          },
          {
            id: "fan-pratchett-discworld",
            note: "Shares Pratchett's warm civic affection for ordinary tradespeople inside a fantastical city.",
          },
        ],
      },
    ],
  });
})();

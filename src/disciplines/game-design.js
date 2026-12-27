(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "game-design",
    name: "Play & Game Design",
    shortName: "Games",
    color: "#059669",
    soft: "#d1fae5",
    subtitle:
      "How ancient board rules, Prussian wargames, and cultural play theory evolved into tabletop RPGs, arcade loops, immersive sims, Soulsborne worlds, and games as an art of agency.",
    emptyIntro:
      "Pick any board game, theory text, or video game to trace how designers reply to one another across rules, systems, and player agency.",
    storageKeys: {
      books: "ptree_custom_books_v1:game-design",
      progress: "ptree_progress_v1:game-design",
    },
    traditions: [
      { id: "ancient-tabletop", label: "Board, War & Tabletop RPGs", color: "#b45309", soft: "#fef3c7" },
      { id: "play-theory", label: "Play Theory & Ludology", color: "#6d28d9", soft: "#ede9fe" },
      { id: "arcade-action", label: "Arcade, Platformer & Combat", color: "#be123c", soft: "#ffe4e6" },
      { id: "sim-strategy", label: "Strategy, Sim & Emergent Systems", color: "#059669", soft: "#d1fae5" },
      { id: "narrative-worlds", label: "Narrative, Adventure & Open Worlds", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "indie-modern", label: "Indie, Live-Service & Critique", color: "#0f766e", soft: "#ccfbf1" },
    ],
    eras: [
      { id: "gd-ancient", label: "Ancient Boards, Wargames & Play Theory", period: "c. 3000 BC – 1959", universalEra: "antiquity-roots" },
      { id: "gd-tabletop-arcade", label: "Tabletop RPGs, Mainframes & Arcade Loops", period: "1962 – 1984", universalEra: "twentieth-century" },
      { id: "gd-console-sim", label: "Console Grammar, Simulations & Genres", period: "1985 – 1994", universalEra: "twentieth-century" },
      { id: "gd-3d-narrative", label: "3D Space, Immersive Sims & Ludology", period: "1995 – 2004", universalEra: "later" },
      { id: "gd-social-indie", label: "MMOs, Indie Minimalism & Souls Design", period: "2004 – 2015", universalEra: "later" },
      { id: "gd-modern", label: "Open Chemistry, Live Services & Agency as Art", period: "2017 – Present", universalEra: "later" },
    ],
    corePath: [
      "gd-go",
      "gd-chaturanga-chess",
      "gd-kriegsspiel",
      "gd-huizinga",
      "gd-caillois",
      "gd-dnd",
      "gd-rogue",
      "gd-tetris",
      "gd-miyamoto-mario",
      "gd-simcity",
      "gd-doom",
      "gd-deus-ex",
      "gd-salen-zimmerman",
      "gd-minecraft",
      "gd-dark-souls",
      "gd-botw",
      "gd-bg3-nguyen",
    ],
    books: [
      // === ERA 1: ANCIENT BOARDS, WARGAMES & PLAY THEORY (8) ===
      {
        id: "gd-senet-ur",
        title: "Senet & The Royal Game of Ur",
        author: "Ancient Egypt & Mesopotamia",
        year: "c. 3000–2600 BC",
        era: "gd-ancient",
        universalEra: "antiquity-roots",
        tradition: "ancient-tabletop",
        tagline: "Establishes the race-and-capture board game: throwing-stick randomness balanced against tactical piece choice.",
        summary:
          "Among the oldest surviving rule-bound games, Ur and Senet turned fate, cosmic passage, and competitive blocking into portable tabletop ritual.",
        repliesTo: [],
      },
      {
        id: "gd-go",
        title: "Go (Weiqi / Baduk / 囲碁)",
        author: "Ancient China",
        year: "c. 500 BC",
        era: "gd-ancient",
        universalEra: "antiquity-roots",
        tradition: "ancient-tabletop",
        tagline: "Generates near-infinite strategic emergence from two stone colors, one grid, and three simple rules of territory.",
        summary:
          "Stripping away randomness and asymmetrical pieces, Go remains the purest demonstration of how minimal rules produce vast spatial depth.",
        repliesTo: [],
      },
      {
        id: "gd-chaturanga-chess",
        title: "Chaturanga, Shatranj & Modern Chess",
        author: "India, Persia & Europe",
        year: "c. 600 / 1475 AD",
        era: "gd-ancient",
        universalEra: "early-medieval",
        tradition: "ancient-tabletop",
        tagline: "Models warfare through asymmetric piece roles—infantry, cavalry, elephants, chariots, and a vulnerable king.",
        summary:
          "Evolving from Gupta India through Islamic Shatranj to Renaissance Europe's powerful Queen, chess codified deterministic tactical abstraction.",
        repliesTo: [
          {
            id: "gd-go",
            note: "Shifts pure territorial enclosure into asymmetric military piece-capture.",
          },
        ],
      },
      {
        id: "gd-kriegsspiel",
        title: "Kriegsspiel (Prussian Wargame)",
        author: "Georg Leopold & Georg Heinrich von Reisswitz",
        year: "1812 / 1824",
        era: "gd-ancient",
        universalEra: "revolution-idealism",
        tradition: "ancient-tabletop",
        tagline: "Replaces chess's abstract grid with topographic maps, dice odds, hidden fog of war, and a referee.",
        summary:
          "Adopted by the Prussian General Staff, Kriegsspiel invented tabletop simulation: umpires adjudicate incomplete information, terrain, and morale.",
        repliesTo: [
          {
            id: "gd-chaturanga-chess",
            note: "Breaks out of chess's rigid squares into terrain maps, dice uncertainty, and umpires.",
          },
        ],
      },
      {
        id: "gd-monopoly-landlord",
        title: "The Landlord's Game & Monopoly",
        author: "Lizzie Magie (adapted by Charles Darrow)",
        year: "1903 / 1935",
        era: "gd-ancient",
        universalEra: "twentieth-century",
        tradition: "sim-strategy",
        tagline: "Uses board-game rules as a procedural argument—showing how land rent concentrates wealth into a single winner.",
        summary:
          "Designed by Lizzie Magie to teach Henry George's anti-monopoly economics, the game became the template for modern commercial board games.",
        repliesTo: [
          {
            id: "gd-senet-ur",
            note: "Updates the roll-and-move race track into an economic property loop.",
          },
        ],
      },
      {
        id: "gd-huizinga",
        title: "Homo Ludens: A Study of the Play-Element in Culture",
        author: "Johan Huizinga",
        year: "1938",
        era: "gd-ancient",
        universalEra: "twentieth-century",
        tradition: "play-theory",
        tagline: "Argues that culture itself arises inside play's 'magic circle'—voluntary, rule-bound, and set apart from ordinary utility.",
        summary:
          "Huizinga traced law, poetry, ritual, and war back to sacred play, giving game studies its foundational concept of the magic circle.",
        repliesTo: [
          {
            id: "gd-go",
            note: "Treats ancient sacred contests and board rules as proof that play precedes utility.",
          },
          {
            id: "gd-chaturanga-chess",
            note: "Cites ritualized war-games to argue civilization stylizes conflict through play.",
          },
        ],
      },
      {
        id: "gd-caillois",
        title: "Man, Play and Games (Les Jeux et les Hommes)",
        author: "Roger Caillois",
        year: "1958",
        era: "gd-ancient",
        universalEra: "twentieth-century",
        tradition: "play-theory",
        tagline: "Classifies play into four drives—agon (competition), alea (chance), mimicry (role), ilinx (vertigo)—along paidia to ludus.",
        summary:
          "Refining Huizinga, Caillois showed how free improvisation (paidia) crystalizes into rule-bound games (ludus) across every culture.",
        repliesTo: [
          {
            id: "gd-huizinga",
            note: "Systematizes Huizinga's broad 'play' into four drives and the paidia–ludus spectrum.",
          },
        ],
      },
      {
        id: "gd-diplomacy-avalon",
        title: "Gettysburg (Avalon Hill) & Diplomacy",
        author: "Charles S. Roberts & Allan B. Calhamer",
        year: "1958 / 1959",
        era: "gd-ancient",
        universalEra: "twentieth-century",
        tradition: "ancient-tabletop",
        tagline: "Brings hex-grid wargaming to civilians while Diplomacy strips out dice entirely so trust and betrayal are the only mechanics.",
        summary:
          "Roberts founded modern commercial wargaming, while Calhamer's simultaneous-order Diplomacy proved social negotiation could carry an entire strategy game.",
        repliesTo: [
          {
            id: "gd-kriegsspiel",
            note: "Adapts military staff wargaming into accessible commercial hex-and-counter boards.",
          },
          {
            id: "gd-monopoly-landlord",
            note: "Replaces Monopoly's luck-driven dice economy with pure negotiation and alliance.",
          },
        ],
      },

      {
        id: "gd-mancala-backgammon",
        title: "Mancala & Backgammon",
        author: "Ancient Africa & Near East",
        year: "c. 2000 BC – 600 AD",
        era: "gd-ancient",
        universalEra: "antiquity-roots",
        tradition: "ancient-tabletop",
        tagline: "Pioneers count-and-capture sowing seeds (Mancala) and probabilistic race-blocking (Backgammon).",
        summary:
          "Alongside Senet and Go, Mancala's deterministic pit-sowing and Backgammon's dice-doubling risk management remain foundational tabletop engines.",
        repliesTo: [
          {
            id: "gd-senet-ur",
            kind: "parallel",
            note: "Backgammon is a race game moved by chance, like Senet and the Royal Game of Ur, though direct descent is unproven; mancala needs no luck at all.",
          },
        ],
      },
      {
        id: "gd-playing-cards",
        title: "Playing Cards, Trick-Taking & Poker",
        author: "Tang China, Mamluk Egypt & Europe",
        year: "9th c. / 14th c.",
        era: "gd-ancient",
        universalEra: "medieval",
        tradition: "ancient-tabletop",
        tagline: "Introduces hidden hand information, shuffled probability, and psychological bluffing.",
        summary:
          "Moving from East Asian paper tiles to Mamluk suits and European trick-taking/Poker, cards turned imperfect information and betting into social drama.",
        repliesTo: [
          {
            id: "gd-senet-ur",
            note: "Replaces dice-race randomness with shuffled decks and hidden hands.",
          },
          {
            id: "gd-go",
            note: "Creates combinatorial depth from compact suits and ranks.",
          },
        ],
      },
      {
        id: "gd-modern-sports",
        title: "Association Football, Baseball & Basketball",
        author: "Codified Modern Sports",
        year: "1863–1891",
        era: "gd-ancient",
        universalEra: "radical-19c",
        tradition: "ancient-tabletop",
        tagline: "Standardizes rulebooks, clocks, referees, and league play for physical spatial competition.",
        summary:
          "Victorian rule codification turned folk ballgames into global spectator institutions, directly inspiring modern competitive esports.",
        repliesTo: [
          {
            id: "gd-chaturanga-chess",
            note: "Applies standardized rulebooks and role specialization to physical arenas.",
          },
        ],
      },
      {
        id: "gd-berne-suits",
        title: "The Grasshopper: Games, Life and Utopia",
        author: "Bernard Suits",
        year: "1978",
        era: "gd-ancient",
        universalEra: "twentieth-century",
        tradition: "play-theory",
        tagline: "Defines playing a game as 'the voluntary attempt to overcome unnecessary obstacles'—the lusory attitude.",
        summary:
          "Philosopher Bernard Suits gave game studies its sharpest definition: rules deliberately forbid the most efficient means purely to make the activity possible.",
        repliesTo: [
          {
            id: "gd-huizinga",
            note: "Sharpens Huizinga's magic circle into a rigorous philosophical definition of rule-bound play.",
          },
          {
            id: "gd-caillois",
            note: "Explains Caillois's ludus as adopting constitutive rules under a 'lusory attitude.'",
          },
        ],
      },

      // === ERA 2: TABLETOP RPGS, MAINFRAMES & ARCADE LOOPS (12) ===
      {
        id: "gd-spacewar-pong",
        title: "Spacewar! & Pong",
        author: "Steve Russell & Nolan Bushnell / Allan Alcorn",
        year: "1962 / 1972",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "arcade-action",
        tagline: "Turns Cold War mainframe displays and arcade cabinets into real-time physics play.",
        summary:
          "Spacewar! invented the hacker-built digital duel with gravity and thrust, while Pong's 'avoid missing ball for high score' launched the commercial video game industry.",
        repliesTo: [
          {
            id: "gd-caillois",
            note: "Translates agon competition and real-time reflexes onto electronic screens.",
          },
        ],
      },
      {
        id: "gd-dnd",
        title: "Dungeons & Dragons",
        author: "Gary Gygax & Dave Arneson",
        year: "1974",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "ancient-tabletop",
        tagline: "Shrinks miniature wargaming down to a single hero, adding experience levels, classes, and a human Dungeon Master.",
        summary:
          "Born from Chainmail and Blackmoor, D&D invented the tabletop RPG—marrying Kriegsspiel's referee with open-ended collaborative storytelling.",
        repliesTo: [
          {
            id: "gd-kriegsspiel",
            note: "Inherits the referee/umpire role and polyhedral dice resolution from wargaming.",
          },
          {
            id: "gd-diplomacy-avalon",
            note: "Pivots commercial wargaming from armies to individual character progression.",
          },
        ],
      },
      {
        id: "gd-colossal-zork",
        title: "Colossal Cave Adventure & Zork",
        author: "Will Crowther, Don Woods & Infocom",
        year: "1976 / 1980",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "narrative-worlds",
        tagline: "Turns the computer into a text-parsing Dungeon Master, inventing interactive fiction and spatial room graphs.",
        summary:
          "Inspired by cave mapping and D&D, Adventure and Zork proved typed verbs and prose descriptions could conjure vast navigable worlds.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Automates D&D's dungeon exploration and referee into a text parser.",
          },
        ],
      },
      {
        id: "gd-space-invaders-pacman",
        title: "Space Invaders & Pac-Man",
        author: "Tomohiro Nishikado & Toru Iwatani",
        year: "1978 / 1980",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "arcade-action",
        tagline: "Invents escalating arcade tension, AI enemy personalities, and iconic character design.",
        summary:
          "Space Invaders's accelerating march (an accidental hardware speedup) and Pac-Man's four distinct ghost behaviors taught designers how to pace difficulty and charm broad audiences.",
        repliesTo: [
          {
            id: "gd-spacewar-pong",
            note: "Evolves two-player paddle/ship duels into single-player escalating arcade loops.",
          },
        ],
      },
      {
        id: "gd-rogue",
        title: "Rogue",
        author: "Michael Toy, Glenn Wichman & Ken Arnold",
        year: "1980",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "sim-strategy",
        tagline: "Invents procedural dungeon generation, permadeath, and systemic item identification in ASCII.",
        summary:
          "Because the designers wanted a dungeon that surprised even its creators, Rogue spawned the entire 'roguelike' lineage of replayable systemic risk.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Translates D&D's stats, monsters, and random loot tables into solo computer runs.",
          },
          {
            id: "gd-colossal-zork",
            note: "Replaces handcrafted text rooms with procedurally generated ASCII maps.",
          },
        ],
      },
      {
        id: "gd-ultima-wizardry",
        title: "Ultima & Wizardry",
        author: "Richard Garriott, Andrew Greenberg & Robert Woodhead",
        year: "1981",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "narrative-worlds",
        tagline: "Establishes the twin templates of the CRPG: top-down open overworlds (Ultima) and party-based dungeon crawls (Wizardry).",
        summary:
          "Ultima IV later challenged RPG violence with a moral virtue system, while Wizardry's party mechanics deeply shaped early Japanese console RPGs.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Digitizes D&D's party stats, spells, and turn-based combat.",
          },
          {
            id: "gd-rogue",
            note: "Adds persistent worlds, graphics, and party quests atop ASCII dungeon crawling.",
          },
        ],
      },
      {
        id: "gd-crawford",
        title: "The Art of Computer Game Design",
        author: "Chris Crawford",
        year: "1982 / 1984",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "play-theory",
        tagline: "Writes the first dedicated treatise on digital game design—defining interactivity as a two-way conversation.",
        summary:
          "Crawford argued games are neither movies nor puzzles, urging designers to build expressive, responsive systems rather than reflex tests.",
        repliesTo: [
          {
            id: "gd-caillois",
            note: "Applies play taxonomy to interactive software craft.",
          },
          {
            id: "gd-space-invaders-pacman",
            note: "Critiques pure quarter-munching reflexes in favor of deeper simulation.",
          },
        ],
      },
      {
        id: "gd-tetris",
        title: "Tetris",
        author: "Alexey Pajitnov",
        year: "1984",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "arcade-action",
        tagline: "Distills digital play into pure falling-polyomino spatial hygiene with zero narrative chrome.",
        summary:
          "Combining pentomino math with real-time stacking pressure, Tetris became the universal proof that abstract rules alone can achieve timeless elegance.",
        repliesTo: [
          {
            id: "gd-space-invaders-pacman",
            note: "Replaces shooting and chasing with pure geometric line-clearing speed.",
          },
        ],
      },

      {
        id: "gd-mud",
        title: "MUD1 & Bartle's Player Taxonomy",
        author: "Roy Trubshaw & Richard Bartle",
        year: "1978",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "sim-strategy",
        tagline: "Puts multiple players inside a persistent text world—and maps Achievers, Explorers, Socializers, and Killers.",
        summary:
          "Essex University's Multi-User Dungeon birthed online virtual worlds, while Bartle's four-quadrant player taxonomy became essential multiplayer design theory.",
        repliesTo: [
          {
            id: "gd-colossal-zork",
            note: "Turns single-player text adventure rooms into a shared persistent online world.",
          },
          {
            id: "gd-dnd",
            note: "Brings tabletop RPG stats and dungeon crawling into multi-user networks.",
          },
        ],
      },
      {
        id: "gd-donkey-kong-galaga",
        title: "Donkey Kong & Galaga",
        author: "Shigeru Miyamoto & Namco",
        year: "1981",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "arcade-action",
        tagline: "Invents the arcade platformer with a jump button and character rescue arc (Donkey Kong) alongside rhythmic dual-ship risk (Galaga).",
        summary:
          "Miyamoto's debut turned an arcade cabinet into a four-screen story of jumping over barrels, while Namco refined fixed-shooter risk-reward.",
        repliesTo: [
          {
            id: "gd-space-invaders-pacman",
            note: "Evolves Space Invaders and Pac-Man into jumping platformers and risk-reward shooters.",
          },
        ],
      },
      {
        id: "gd-king-quest-visual-novel",
        title: "Portopia Serial Murder Case, King's Quest & Maniac Mansion",
        author: "Yuji Horii, Roberta Williams & Ron Gilbert",
        year: "1983–1987",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "narrative-worlds",
        tagline: "Adds illustrated rooms, command menus, and SCUMM point-and-click verbs—launching both Western graphic adventures and Japanese visual novels.",
        summary:
          "Horii's Portopia seeded Japan's mystery visual-novel lineage, while Sierra and Lucasfilm replaced frustrating text parsers with clickable icons.",
        repliesTo: [
          {
            id: "gd-colossal-zork",
            note: "Replaces pure text parsers with graphical scenes and menu/point-and-click verbs.",
          },
        ],
      },
      {
        id: "gd-elite",
        title: "Elite",
        author: "David Braben & Ian Bell",
        year: "1984",
        era: "gd-tabletop-arcade",
        universalEra: "twentieth-century",
        tradition: "sim-strategy",
        tagline: "Packs a wireframe 3D galaxy of eight procedural universes, trading, and space piracy into 22 kilobytes.",
        summary:
          "Refusing linear arcade stages, Elite pioneered open-ended 3D space trading and emergent systemic career sandboxes.",
        repliesTo: [
          {
            id: "gd-spacewar-pong",
            note: "Expands 2D vector ship combat into a full 3D wireframe galaxy.",
          },
          {
            id: "gd-rogue",
            note: "Uses procedural seed generation to pack thousands of star systems into tiny memory.",
          },
        ],
      },

      // === ERA 3: CONSOLE GRAMMAR, SIMULATIONS & GENRES (12) ===
      {
        id: "gd-miyamoto-mario",
        title: "Super Mario Bros.",
        author: "Shigeru Miyamoto & Takashi Tezuka",
        year: "1985",
        era: "gd-console-sim",
        universalEra: "twentieth-century",
        tradition: "arcade-action",
        tagline: "Writes the grammar of side-scrolling momentum, kinetic 'game feel,' and wordless level-design tutorials.",
        summary:
          "World 1-1 teaches jumping, mushrooms, and hazards without a single sentence of text, turning spatial movement itself into joyous mastery.",
        repliesTo: [
          {
            id: "gd-space-invaders-pacman",
            note: "Evolves single-screen arcade jumping (Donkey Kong) into scrolling continuous worlds.",
          },
        ],
      },
      {
        id: "gd-zelda-metroid",
        title: "The Legend of Zelda & Metroid",
        author: "Shigeru Miyamoto, Gunpei Yokoi & Yoshio Sakamoto",
        year: "1986",
        era: "gd-console-sim",
        universalEra: "twentieth-century",
        tradition: "narrative-worlds",
        tagline: "Invents nonlinear exploration gated by tools and battery-backed memory—birthing action-adventure and 'Metroidvania.'",
        summary:
          "Instead of linear stages, Zelda's overworld and Metroid's labyrinthine planet rewarded curiosity, backtracking, and secret-sharing.",
        repliesTo: [
          {
            id: "gd-colossal-zork",
            note: "Turns text-adventure item-gating and secret maps into tactile real-time action.",
          },
          {
            id: "gd-miyamoto-mario",
            note: "Opens Mario's left-to-right momentum into multi-directional exploration.",
          },
        ],
      },
      {
        id: "gd-dragon-quest",
        title: "Dragon Quest & Final Fantasy",
        author: "Yuji Horii & Hironobu Sakaguchi",
        year: "1986 / 1987",
        era: "gd-console-sim",
        universalEra: "twentieth-century",
        tradition: "narrative-worlds",
        tagline: "Distills Western keyboard CRPGs into streamlined, story-driven console JRPGs.",
        summary:
          "Blending Wizardry's combat, Ultima's overworld, and Akira Toriyama / Yoshitaka Amano visual storytelling, Horii and Sakaguchi made epic RPGs accessible on living-room controllers.",
        repliesTo: [
          {
            id: "gd-ultima-wizardry",
            note: "Synthesizes Ultima's overworld and Wizardry's turn-based combat for console controllers.",
          },
        ],
      },
      {
        id: "gd-simcity",
        title: "SimCity",
        author: "Will Wright",
        year: "1989",
        era: "gd-console-sim",
        universalEra: "twentieth-century",
        tradition: "sim-strategy",
        tagline: "Replaces win/loss conditions with an open-ended 'software toy'—zoning, traffic, and urban emergence.",
        summary:
          "Inspired by Jay Forrester's urban dynamics, SimCity proved players would happily nurture complex systems with no final boss.",
        repliesTo: [
          {
            id: "gd-monopoly-landlord",
            note: "Transforms static real-estate board rules into a dynamic urban systems simulation.",
          },
          {
            id: "gd-crawford",
            note: "Fulfills Crawford's call for non-violent, expressive simulation software.",
          },
        ],
      },
      {
        id: "gd-civilization",
        title: "Civilization",
        author: "Sid Meier",
        year: "1991",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Coins 'a series of interesting decisions' and 'one more turn' in the 4X historical grand-strategy loop.",
        summary:
          "Combining tech trees, exploration, diplomacy, and city building, Meier turned macro-history into interlocking short- and long-term choices.",
        repliesTo: [
          {
            id: "gd-diplomacy-avalon",
            note: "Automates board wargaming's map control and diplomacy into 4X strategy.",
          },
          {
            id: "gd-simcity",
            note: "Adds competitive victory conditions and tech trees to city-management loops.",
          },
        ],
      },
      {
        id: "gd-street-fighter",
        title: "Street Fighter II",
        author: "Akira Nishitani & Akira Yasuda",
        year: "1991",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Defines frame-data mindgames, motion inputs, and accidental hit-confirm combos in competitive fighting games.",
        summary:
          "Turning asymmetrical martial artists into a rock-paper-scissors psychology of spacing, blocking, and execution, SFII ignited global arcade esports.",
        repliesTo: [
          {
            id: "gd-spacewar-pong",
            note: "Elevates direct head-to-head electronic competition into frame-level martial mastery.",
          },
        ],
      },
      {
        id: "gd-magic-gathering",
        title: "Magic: The Gathering",
        author: "Richard Garfield",
        year: "1993",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "ancient-tabletop",
        tagline: "Invents the Trading Card Game—where every card is a modular rule that rewrites the core engine.",
        summary:
          "Garfield's mana system and 'golden rule' (cards override the rulebook) created an infinitely expandable combinatorial design space.",
        repliesTo: [
          {
            id: "gd-chaturanga-chess",
            note: "Breaks chess's fixed piece set by letting players construct custom asymmetrical decks.",
          },
          {
            id: "gd-dnd",
            note: "Adapts fantasy spells and creature duels into a portable, tournament-ready card system.",
          },
        ],
      },
      {
        id: "gd-doom",
        title: "Doom",
        author: "John Carmack, John Romero & id Software",
        year: "1993",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Breaks open fast 3D spatial speed, LAN deathmatch, and user-created WAD modding.",
        summary:
          "Carmack's engine and Romero's kinetic level design launched the first-person shooter while treating player modding as a core feature.",
        repliesTo: [
          {
            id: "gd-spacewar-pong",
            note: "Brings hacker-built multiplayer duels into networked 3D corridors.",
          },
          {
            id: "gd-zelda-metroid",
            note: "Adapts keycard backtracking and secret hunting into high-speed first-person space.",
          },
        ],
      },

      {
        id: "gd-monkey-island-myst",
        title: "The Secret of Monkey Island & Myst",
        author: "LucasArts & Cyan",
        year: "1990 / 1993",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Splits graphic adventures into witty, death-free puzzle comedy (Monkey Island) and atmospheric CD-ROM world immersion (Myst).",
        summary:
          "LucasArts eliminated unfair Sierra-style deaths, while Myst's quiet environmental puzzles made CD-ROM multimedia a cultural phenomenon.",
        repliesTo: [
          {
            id: "gd-king-quest-visual-novel",
            note: "Polishes 1980s graphic adventures into death-free comedy and atmospheric 3D-rendered worlds.",
          },
        ],
      },
      {
        id: "gd-dune2-starcraft",
        title: "Dune II, Command & Conquer & StarCraft",
        author: "Westwood Studios & Blizzard Entertainment",
        year: "1992 / 1998",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Invents the Real-Time Strategy loop—harvesters, fog of war, build queues—and three-faction asymmetrical esports in StarCraft.",
        summary:
          "Dune II turned turn-based wargaming into real-time mouse-box selection, culminating in StarCraft's South Korean broadcast esports revolution.",
        repliesTo: [
          {
            id: "gd-diplomacy-avalon",
            note: "Translates tabletop wargaming's map control and fog of war into real-time computer play.",
          },
          {
            id: "gd-civilization",
            note: "Compresses 4X resource gathering, tech, and armies into fast real-time matches.",
          },
        ],
      },
      {
        id: "gd-super-metroid-sotn",
        title: "Super Metroid & Castlevania: Symphony of the Night",
        author: "Yoshio Sakamoto & Koji Igarashi",
        year: "1994 / 1997",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Fuses interconnected ability-gated map design with atmospheric storytelling and RPG gear to coin 'Metroidvania.'",
        summary:
          "Super Metroid perfected silent spatial storytelling and sequence-breaking, while Symphony of the Night added RPG leveling and inverted castles.",
        repliesTo: [
          {
            id: "gd-zelda-metroid",
            note: "Refines 1986 Metroid's labyrinthine backtracking into the definitive Metroidvania blueprint.",
          },
        ],
      },
      {
        id: "gd-quake-esports",
        title: "Quake & Counter-Strike",
        author: "id Software & Minh Le / Jess Cliffe",
        year: "1996 / 1999",
        era: "gd-console-sim",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Takes FPS action into true 3D rocket-jumping and client-server netcode—spawning team tactical shooters from a Half-Life mod.",
        summary:
          "Quake birthed competitive mouse-look, speedrunning, and machinima, while the Counter-Strike mod codified round-based economy and bomb-defusal tension.",
        repliesTo: [
          {
            id: "gd-doom",
            note: "Advances Doom's 2.5D corridors into true 3D online competitive shooters and modding.",
          },
        ],
      },

      // === ERA 4: 3D SPACE, IMMERSIVE SIMS & LUDOLOGY (12) ===
      {
        id: "gd-catan-eurogames",
        title: "Settlers of Catan & Modern Eurogames",
        author: "Klaus Teuber",
        year: "1995",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "ancient-tabletop",
        tagline: "Replaces player elimination and roll-and-move luck with modular hexes, trading, and shared resource engines.",
        summary:
          "Catan sparked the modern tabletop renaissance, proving families and strategists alike craved interactive, non-eliminative board design.",
        repliesTo: [
          {
            id: "gd-monopoly-landlord",
            note: "Reforms Monopoly's runaway-leader elimination into positive-sum trading and variable maps.",
          },
          {
            id: "gd-diplomacy-avalon",
            note: "Channeling social negotiation into streamlined 90-minute resource play.",
          },
        ],
      },
      {
        id: "gd-mario64-ocarina",
        title: "Super Mario 64 & Ocarina of Time",
        author: "Shigeru Miyamoto & Yoshiaki Koizumi",
        year: "1996 / 1998",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Solves analog 3D movement, Lakitu camera framing, and Z-targeting combat lock-on.",
        summary:
          "Transitioning games into three dimensions, Nintendo wrote the control and camera vocabulary that almost every 3D action game still uses.",
        repliesTo: [
          {
            id: "gd-miyamoto-mario",
            note: "Translates 2D momentum and joyful movement into analog 3D space.",
          },
          {
            id: "gd-zelda-metroid",
            note: "Brings Zelda's exploration and lock-on melee into 3D dungeons.",
          },
        ],
      },
      {
        id: "gd-ff7-chrono",
        title: "Chrono Trigger & Final Fantasy VII",
        author: "Yuji Horii, Hironobu Sakaguchi & Yoshinori Kitase",
        year: "1995 / 1997",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Unites seamless branching time-travel and cinematic pre-rendered spectacle to globalize narrative RPGs.",
        summary:
          "Chrono Trigger perfected pace and multiple endings, while FFVII used cinematic cutscenes and character loss to make RPGs a mainstream blockbuster medium.",
        repliesTo: [
          {
            id: "gd-dragon-quest",
            note: "Pushes console JRPGs from medieval quests into cinematic ensemble drama.",
          },
        ],
      },
      {
        id: "gd-lineage",
        title: "The Kingdom of the Winds & Lineage",
        author: "Jake Song, Nexon & NCSoft",
        year: "1996 – 1998",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Thousands of Koreans besiege castles together from PC cafés.",
        summary: "Both games came from comics by Kim Jin and Shin Il-sook. The Kingdom of the Winds is one of the oldest graphical online worlds still running, and Lineage made clan war and virtual goods a mass business.",
        repliesTo: [
          {
            id: "gd-mud",
            note: "Puts the shared text world of the MUDs, known to Korean students, into pictures.",
            cross: false
          },
          {
            id: "gd-ultima-wizardry",
            kind: "inheritance",
            note: "Uses the character levels and castles of the computer role-playing game that these series had established.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The PC bangs and early broadband of South Korea"
        ]
      },
      {
        id: "gd-mgs-half-life",
        title: "Metal Gear Solid & Half-Life",
        author: "Hideo Kojima & Valve",
        year: "1998",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Splits 3D storytelling into two poles: Kojima's cinematic stealth thriller vs. Half-Life's unbroken first-person scripted world.",
        summary:
          "In 1998, MGS embraced film language and fourth-wall controller tricks, while Half-Life banished cutscenes so story unfolded around a silent protagonist.",
        repliesTo: [
          {
            id: "gd-doom",
            note: "Half-Life transforms Doom's abstract corridors into continuous believable architecture.",
          },
          {
            id: "gd-ff7-chrono",
            note: "MGS pushes cinematic staging and voice acting into real-time 3D stealth.",
          },
        ],
      },
      {
        id: "gd-deus-ex",
        title: "System Shock, Thief & Deus Ex",
        author: "Looking Glass Studios & Warren Spector",
        year: "1994 / 2000",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Creates the 'immersive sim': systemic physics, stealth light-and-sound, and multiple authored solutions to every obstacle.",
        summary:
          "Rejecting single-path scripts, Looking Glass and Ion Storm built simulated environments where hacking, stealth, combat, or stacking crates all validly answer a problem.",
        repliesTo: [
          {
            id: "gd-ultima-wizardry",
            note: "Carries Ultima's systemic world simulation into first-person 3D.",
          },
          {
            id: "gd-mgs-half-life",
            note: "Answers scripted linear shooters with systemic, multi-solution sandboxes.",
          },
        ],
      },
      {
        id: "gd-ludology-debate",
        title: "Cybertext, Hamlet on the Holodeck & Half-Real",
        author: "Espen Aarseth, Janet Murray & Jesper Juul",
        year: "1997–2003",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "play-theory",
        tagline: "Stages the foundational ludology vs. narratology debate: are games 'ergodic' rule systems or interactive stories?",
        summary:
          "Aarseth's cybertext and Juul's 'half-real' (real rules, fictional worlds) forged academic game studies by defending rules against purely literary readings.",
        repliesTo: [
          {
            id: "gd-huizinga",
            note: "Revives play theory to establish digital game studies as an independent field.",
          },
          {
            id: "gd-crawford",
            note: "Formalizes Crawford's designer intuitions into rigorous academic theory.",
          },
          {
            id: "gd-mgs-half-life",
            note: "Debates the tension between cinematic narrative and interactive mechanics.",
          },
        ],
      },
      {
        id: "gd-salen-zimmerman",
        title: "Rules of Play & the MDA Framework",
        author: "Katie Salen & Eric Zimmerman; Robin Hunicke et al.",
        year: "2003 / 2004",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "play-theory",
        tagline: "Codifies game design craft—'meaningful play' and Mechanics → Dynamics → Aesthetics.",
        summary:
          "Rules of Play synthesized systems theory and semiotics for studio practitioners, while MDA explained how rules (mechanics) generate runtime behavior (dynamics) and emotion (aesthetics).",
        repliesTo: [
          {
            id: "gd-ludology-debate",
            note: "Translates academic ludology into practical design frameworks.",
          },
          {
            id: "gd-crawford",
            note: "Replaces early solo craft essays with a comprehensive systems textbook.",
          },
        ],
      },
      {
        id: "gd-koster-fun",
        title: "A Theory of Fun for Game Design",
        author: "Raph Koster",
        year: "2004",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "play-theory",
        tagline: "Defines 'fun' as the brain's reward for mastering patterns—and boredom as the moment a pattern is exhausted.",
        summary:
          "Drawing on cognitive psychology and MMO design, Koster argued games teach through compressed pattern-recognition rather than lectures.",
        repliesTo: [
          {
            id: "gd-tetris",
            note: "Explains Tetris's endless appeal as pure escalating pattern-chunking.",
          },
          {
            id: "gd-salen-zimmerman",
            note: "Grounds formal systems design in human cognitive learning.",
          },
        ],
      },

      {
        id: "gd-resident-evil-silent-hill",
        title: "Resident Evil & Silent Hill 2",
        author: "Shinji Mikami & Team Silent",
        year: "1996 / 2001",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Invents 'survival horror'—scarce ammo, fixed camera dread, and psychological trauma manifested as fog and monsters.",
        summary:
          "Mikami turned resource scarcity and ink-ribbon saves into visceral panic, while Silent Hill 2 proved horror games could sustain literary psychological grief.",
        repliesTo: [
          {
            id: "gd-zelda-metroid",
            note: "Adapts Metroidvania-style mansion key-puzzles and backtracking to tense horror.",
          },
          {
            id: "gd-doom",
            note: "Inverts shooter empowerment by making every bullet precious and enemies terrifying.",
          },
        ],
      },
      {
        id: "gd-rhythm-games",
        title: "PaRappa the Rapper, Dance Dance Revolution & Guitar Hero",
        author: "Masaya Matsuura, Konami & Harmonix",
        year: "1996 / 1998 / 2005",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Turns musical timing and plastic instruments into social, embodied rhythm-action play.",
        summary:
          "From PaRappa's call-and-response to DDR's arcade dance pads and Guitar Hero's living-room rock fantasy, rhythm games turned music itself into a controller.",
        repliesTo: [
          {
            id: "gd-tetris",
            note: "Channels pure abstract pattern-matching into musical beat synchronization.",
          },
          {
            id: "gd-street-fighter",
            note: "Translates frame-precise arcade timing from combat into musical rhythm.",
          },
        ],
      },
      {
        id: "gd-gta3-sims",
        title: "The Sims & Grand Theft Auto III",
        author: "Will Wright & Rockstar North",
        year: "2000 / 2001",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Opens 3D simulation to domestic dollhouse soap-opera (The Sims) and drive-anywhere crime sandboxes (GTA III).",
        summary:
          "Together they reshaped mass-market gaming around emergent everyday life and seamless 3D open cities.",
        repliesTo: [
          {
            id: "gd-simcity",
            note: "The Sims zooms SimCity's urban systems down to individual household desires.",
          },
          {
            id: "gd-mario64-ocarina",
            note: "GTA III adapts 3D action traversal to a systemic living city.",
          },
          {
            id: "gd-elite",
            note: "Carries Elite's open-ended emergent career sandbox into 3D urban crime.",
          },
        ],
      },
      {
        id: "gd-ace-attorney-vn",
        title: "Phoenix Wright: Ace Attorney, Fate/stay night & Steins;Gate",
        author: "Shu Takumi, Kinoko Nasu & 5pb.",
        year: "2001 / 2004–2009",
        era: "gd-3d-narrative",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Elevates Japanese adventure games and visual novels into courtroom contradiction puzzles and sprawling branching-timeline epics.",
        summary:
          "Ace Attorney turned cross-examination into punchy detective drama, while Fate and Steins;Gate made branching visual novels a pillar of modern anime and narrative design.",
        repliesTo: [
          {
            id: "gd-king-quest-visual-novel",
            note: "Evolves Portopia's command-menu mystery into courtroom drama and branching visual novels.",
          },
          {
            id: "gd-monkey-island-myst",
            note: "Combines inventory-contradiction puzzles with dense literary worldbuilding.",
          },
        ],
      },

      // === ERA 5: MMOS, INDIE MINIMALISM & SOULS DESIGN (12) ===
      {
        id: "gd-wow",
        title: "World of Warcraft",
        author: "Blizzard Entertainment",
        year: "2004",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Turns persistent online worlds into a global social habit—raids, guilds, auctions, and variable-ratio reward loops.",
        summary:
          "Streamlining EverQuest's punishing friction, WoW proved millions would inhabit a persistent virtual society while exposing the psychology of treadmills and retention.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Scales tabletop party roles (tank, healer, DPS) to persistent online raids.",
          },
          {
            id: "gd-koster-fun",
            note: "Operationalizes MMO social retention and reward schedules at mass scale.",
          },
        ],
      },
      {
        id: "gd-shadow-colossus",
        title: "Shadow of the Colossus",
        author: "Fumito Ueda",
        year: "2005",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Practices 'design by subtraction'—no towns, no mobs, just silence, horseback travel, and tragic boss-as-landscape climbs.",
        summary:
          "Ueda showed that stripping away RPG clutter makes every mechanical action—clinging to fur as stamina drains—carry emotional ambiguity and guilt.",
        repliesTo: [
          {
            id: "gd-mario64-ocarina",
            note: "Builds on 3D horseback exploration while emptying the world of conventional rewards.",
          },
        ],
      },
      {
        id: "gd-portal-bioshock",
        title: "Portal & BioShock",
        author: "Valve & Ken Levine",
        year: "2007",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Turns first-person mechanics into spatial epiphany (Portal) and a critique of blind player obedience (BioShock).",
        summary:
          "Portal's spatial gun taught physics puzzle logic effortlessly, while BioShock's 'Would you kindly?' questioned why players follow objective markers.",
        repliesTo: [
          {
            id: "gd-deus-ex",
            note: "BioShock adapts System Shock's audio-log dystopia into philosophical critique of agency.",
          },
          {
            id: "gd-mgs-half-life",
            note: "Valve extends Half-Life's seamless world-storytelling into spatial puzzle comedy.",
          },
        ],
      },
      {
        id: "gd-braid-spelunky",
        title: "Braid & Spelunky",
        author: "Jonathan Blow & Derek Yu",
        year: "2008 / 2009",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Launches the indie renaissance—auteur time-puzzle essays (Braid) and the hybrid 'roguelite' action platformer (Spelunky).",
        summary:
          "Free from AAA publisher templates, Blow treated mechanics as philosophical metaphor while Yu fused Mario-like platforming with Rogue's permadeath.",
        repliesTo: [
          {
            id: "gd-miyamoto-mario",
            note: "Deconstructs Super Mario Bros.'s rescue myth and platforming precision.",
          },
          {
            id: "gd-rogue",
            note: "Spelunky crossbreeds Rogue's procedural permadeath with real-time platforming.",
          },
        ],
      },
      {
        id: "gd-minecraft",
        title: "Minecraft",
        author: "Markus \"Notch\" Persson",
        year: "2009 / 2011",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Turns a procedural voxel world into universal digital Lego—survival, redstone logic gates, and shared creation.",
        summary:
          "Without a fixed questline, Minecraft married Rogue's procedural terrain with SimCity-like creative sandboxes to become the best-selling game in history.",
        repliesTo: [
          {
            id: "gd-rogue",
            note: "Adapts infinite procedural world generation to first-person survival.",
          },
          {
            id: "gd-simcity",
            note: "Extends open-ended 'software toy' creation into shared 3D blocks.",
          },
        ],
      },
      {
        id: "gd-dark-souls",
        title: "Demon's Souls & Dark Souls",
        author: "Hidetaka Miyazaki & FromSoftware",
        year: "2009 / 2011",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Restores friction, interconnected shortcut architecture, stamina-bound combat, and asynchronous ghost solidarity.",
        summary:
          "Rejecting hand-holding waypoints, Miyazaki made death an ordinary teaching rhythm and scattered world lore across item descriptions and architecture.",
        repliesTo: [
          {
            id: "gd-zelda-metroid",
            note: "Reimagines Metroidvania's interconnected shortcuts inside 3D gothic architecture.",
          },
          {
            id: "gd-shadow-colossus",
            note: "Shares Ueda's melancholic ruins, sparse dialogue, and weighty stamina tension.",
          },
        ],
      },
      {
        id: "gd-papers-please-undertale",
        title: "Papers, Please & Undertale",
        author: "Lucas Pope & Toby Fox",
        year: "2013 / 2015",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Turns bureaucratic stamp-checking into moral empathy and subverts RPG XP-grinding into mercy and memory.",
        summary:
          "Pope's border booth and Fox's pacifist-aware RPG proved small indie teams could interrogate the ethics of game rules themselves.",
        repliesTo: [
          {
            id: "gd-dragon-quest",
            note: "Undertale subverts JRPG random encounters by remembering every mercy or kill.",
          },
          {
            id: "gd-portal-bioshock",
            note: "Deepens BioShock's critique of player complicity through mechanical choice.",
          },
        ],
      },
      {
        id: "gd-bogost-mcgonigal",
        title: "Persuasive Games & Reality Is Broken",
        author: "Ian Bogost & Jane McGonigal",
        year: "2007 / 2011",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "play-theory",
        tagline: "Debates whether games make arguments via 'procedural rhetoric' (Bogost) or can repair real-world motivation—or become 'gamification.'",
        summary:
          "Bogost analyzed how simulation rules encode ideology, while McGonigal's optimism collided with corporate 'gamification' critiques.",
        repliesTo: [
          {
            id: "gd-salen-zimmerman",
            note: "Extends formal systems theory into political rhetoric and social design.",
          },
          {
            id: "gd-monopoly-landlord",
            note: "Bogost cites Magie's anti-monopoly board as an early model of procedural rhetoric.",
          },
        ],
      },

      {
        id: "gd-dwarf-fortress",
        title: "Dwarf Fortress",
        author: "Tarn & Zach Adams",
        year: "2006",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Simulates geology, dwarf psychology, tantrum spirals, and emergent history—coining 'Losing is fun!'",
        summary:
          "With staggering systemic depth beneath ASCII tiles, Dwarf Fortress became the cult fountainhead of colony sims and emergent storytelling.",
        repliesTo: [
          {
            id: "gd-rogue",
            note: "Pushes ASCII procedural generation into deep geological and historical simulation.",
          },
          {
            id: "gd-simcity",
            note: "Turns city-building into fragile, hilarious, emergent colony storytelling.",
          },
        ],
      },
      {
        id: "gd-dominion-deckbuilder",
        title: "Dominion & Slay the Spire",
        author: "Donald X. Vaccarino & Mega Crit",
        year: "2008 / 2017",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "ancient-tabletop",
        tagline: "Moves deck construction inside the match itself (Dominion), then fuses it with Rogue's climb in Slay the Spire.",
        summary:
          "Deckbuilding turned card synergy into an in-game engine, and Slay the Spire's telegraphed enemy intents ignited the digital roguelike deckbuilder boom.",
        repliesTo: [
          {
            id: "gd-magic-gathering",
            note: "Dominion brings Magic's deck-construction strategy inside the game loop itself.",
          },
          {
            id: "gd-catan-eurogames",
            note: "Shares modern Eurogame efficiency engines and clean tabletop pacing.",
          },
          {
            id: "gd-rogue",
            note: "Slay the Spire merges deckbuilding engines with Rogue's procedural run structure.",
          },
        ],
      },
      {
        id: "gd-dota-league",
        title: "Defense of the Ancients (DotA) & League of Legends",
        author: "Eul / IceFrog & Riot Games",
        year: "2003 / 2009",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Distills RTS micro-control down to one hero in a 5v5 lane arena—creating the MOBA and modern global esports.",
        summary:
          "Born as a Warcraft III custom map, DotA and League of Legends proved community modding could birth the world's largest competitive genre.",
        repliesTo: [
          {
            id: "gd-dune2-starcraft",
            note: "Shrinks RTS macro-management down to single-hero tactical teamwork.",
          },
          {
            id: "gd-doom",
            note: "Continues Doom's legacy of player-built mods creating wholly new genres.",
          },
        ],
      },
      {
        id: "gd-pbta-ttrpg",
        title: "Apocalypse World (PbtA) & Blades in the Dark",
        author: "Vincent & Meguey Baker; John Harper",
        year: "2010 / 2017",
        era: "gd-social-indie",
        universalEra: "later",
        tradition: "ancient-tabletop",
        tagline: "Rebuilds tabletop RPGs around 'play to find out what happens,' mixed-success rolls, and fiction-first clocks.",
        summary:
          "Indie TTRPG design moved away from tactical simulation toward narrative conversation triggers, flashbacks, and shared GM/player authority.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Reimagines tabletop RPGs around collaborative narrative triggers rather than tactical grids.",
          },
          {
            id: "gd-salen-zimmerman",
            note: "Applies formal systems thinking to tabletop conversational rules.",
          },
        ],
      },

      // === ERA 6: OPEN CHEMISTRY, LIVE SERVICES & AGENCY AS ART (12) ===
      {
        id: "gd-botw",
        title: "The Legend of Zelda: Breath of the Wild",
        author: "Hidemaro Fujibayashi & Eiji Aonuma",
        year: "2017",
        era: "gd-modern",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Replaces map-icon checklists with 'chemistry engines'—fire, wind, electricity, and climb-anywhere curiosity.",
        summary:
          "Returning to the 1986 original's open mystery, BotW used sightlines and systemic physics so players invented their own traversal and combat solutions.",
        repliesTo: [
          {
            id: "gd-zelda-metroid",
            note: "Explicitly returns to the 1986 Zelda's unguided 2D prototype to reinvent 3D open worlds.",
          },
          {
            id: "gd-deus-ex",
            note: "Applies immersive-sim systemic causality (fire, metal, physics) to an entire open landscape.",
          },
          {
            id: "gd-minecraft",
            note: "Shares sandbox systemic freedom where every visible peak invites experimentation.",
          },
        ],
      },
      {
        id: "gd-nier-last-of-us",
        title: "The Last of Us & NieR: Automata",
        author: "Neil Druckmann & Yoko Taro",
        year: "2013 / 2017",
        era: "gd-modern",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Pushes AAA prestige cinema-acting (The Last of Us) vs. self-erasing save-file meta-tragedy (NieR: Automata).",
        summary:
          "Together they mark two poles of modern narrative ambition: photorealistic character drama and Yoko Taro's willingness to sacrifice save data for thematic solidarity.",
        repliesTo: [
          {
            id: "gd-mgs-half-life",
            note: "Splits Kojima's legacy into prestige cinematic realism and meta-ludic subversion.",
          },
          {
            id: "gd-papers-please-undertale",
            note: "NieR: Automata shares Undertale's conviction that the save menu itself is narrative terrain.",
          },
        ],
      },
      {
        id: "gd-fortnite-live-service",
        title: "Fortnite, Battle Passes & Gacha Economies",
        author: "Epic Games & Live-Service Design",
        year: "2017–Present",
        era: "gd-modern",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Shifts games from boxed products to cross-platform social venues funded by seasonal passes, FOMO, and gacha monetization.",
        summary:
          "Combining battle-royale tension with live concerts and cross-IP skins, Fortnite turned games into persistent third places while intensifying debates over dark patterns.",
        repliesTo: [
          {
            id: "gd-wow",
            note: "Replaces monthly MMO subscriptions with free-to-play seasonal battle passes and live events.",
          },
          {
            id: "gd-magic-gathering",
            note: "Extends randomized booster-pack scarcity into digital gacha and loot economics.",
          },
        ],
      },
      {
        id: "gd-outer-wilds",
        title: "Outer Wilds",
        author: "Mobius Digital (Alex Beachum)",
        year: "2019",
        era: "gd-modern",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Builds a 'knowledge-vania' solar system in a 22-minute time loop where understanding—not upgrades—unlocks the ending.",
        summary:
          "With zero XP, weapons, or locked stats, Outer Wilds lets pure curiosity across a clockwork miniature cosmos serve as the entire progression system.",
        repliesTo: [
          {
            id: "gd-zelda-metroid",
            note: "Replaces physical item-gating with pure player knowledge as the key.",
          },
          {
            id: "gd-braid-spelunky",
            note: "Turns time-loop mechanics into a gentle, awe-struck cosmic detective story.",
          },
        ],
      },
      {
        id: "gd-disco-elysium",
        title: "Disco Elysium",
        author: "ZA/UM (Robert Kurvitz)",
        year: "2019",
        era: "gd-modern",
        universalEra: "later",
        tradition: "narrative-worlds",
        tagline: "Removes combat entirely from the isometric CRPG, turning 24 warring psyche voices into dice-checked dialogue.",
        summary:
          "Proving skill checks could dramatize political ideology, grief, and failure as thrillingly as swordfights, Disco Elysium renewed literary RPG writing.",
        repliesTo: [
          {
            id: "gd-dnd",
            note: "Turns tabletop skill-check failure into hilarious, humane character drama.",
          },
          {
            id: "gd-deus-ex",
            note: "Applies multi-path systemic agency strictly to conversation and psyche.",
          },
        ],
      },
      {
        id: "gd-hades",
        title: "Hades",
        author: "Supergiant Games",
        year: "2020",
        era: "gd-modern",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Marries roguelike permadeath with reactive character drama so every failed run advances relationships at home.",
        summary:
          "Solving the split between replayable runs and story momentum, Hades made dying the engine of mythic family reconciliation.",
        repliesTo: [
          {
            id: "gd-braid-spelunky",
            note: "Evolves the action roguelite with handcrafted narrative continuity after every death.",
          },
        ],
      },
      {
        id: "gd-elden-ring",
        title: "Elden Ring",
        author: "Hidetaka Miyazaki & FromSoftware",
        year: "2022",
        era: "gd-modern",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Fuses Dark Souls's demanding combat and legacy dungeons with Breath of the Wild's unscripted open-world discovery.",
        summary:
          "By letting players walk away from impossible walls to explore vast subterranean surprises, Elden Ring turned open-world freedom into a counterbalance to difficulty.",
        repliesTo: [
          {
            id: "gd-dark-souls",
            note: "Expands FromSoftware's tight interconnected dungeons onto a continental scale.",
          },
          {
            id: "gd-botw",
            note: "Adopts sightline-led open exploration while preserving Soulsborne danger and mystery.",
          },
        ],
      },
      {
        id: "gd-bg3-nguyen",
        title: "Games: Agency As Art & Baldur's Gate 3",
        author: "C. Thi Nguyen & Larian Studios",
        year: "2020 / 2023",
        era: "gd-modern",
        universalEra: "later",
        tradition: "play-theory",
        tagline: "Philosophy defines games as the art of sculpted agency—just as Baldur's Gate 3 delivers reactive tabletop freedom at AAA scale.",
        summary:
          "Nguyen argued games let us try on temporary 'agential modes,' while Larian's systemic CRPG answered live-service trends with massive, non-monetized player reactivity.",
        repliesTo: [
          {
            id: "gd-berne-suits",
            note: "Nguyen builds his theory of games as the art of agency on Suits's definition."
          },
          {
            id: "gd-ludology-debate",
            note: "Nguyen resolves ludology vs. narratology by naming agency itself as the artistic medium.",
          },
          {
            id: "gd-dnd",
            note: "Baldur's Gate 3 brings tabletop D&D's 'yes, and' systemic improvisation to modern 3D.",
          },
          {
            id: "gd-fortnite-live-service",
            note: "Stands as a complete-box counter-reply to live-service and gacha design.",
          },
        ],
      },
      {
        id: "gd-factorio-automation",
        title: "Factorio & Automation Design",
        author: "Wube Software",
        year: "2016 / 2020",
        era: "gd-modern",
        universalEra: "later",
        tradition: "sim-strategy",
        tagline: "Turns logistics, conveyor belts, and bottleneck debugging into hypnotic industrial systems play ('the factory must grow').",
        summary:
          "Factorio transformed programming-like optimization—throughput, ratios, and refactoring—into tactile spatial problem-solving.",
        repliesTo: [
          {
            id: "gd-simcity",
            note: "Focuses city-builder systems down to pure logistics, belts, and throughput.",
          },
          {
            id: "gd-minecraft",
            note: "Inspired directly by modded Minecraft industrial automation loops.",
          },
          {
            id: "gd-dwarf-fortress",
            note: "Shares complex systemic supply chains and emergent engineering.",
          },
        ],
      },
      {
        id: "gd-stardew-animal-crossing",
        title: "Animal Crossing & Stardew Valley",
        author: "Katsuya Eguchi & Eric \"ConcernedApe\" Barone",
        year: "2001 / 2016–2020",
        era: "gd-modern",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Defines 'cozy games'—real-time village rhythms, seasonal farming, and gentle restorative community.",
        summary:
          "Answering high-stress combat loops, Animal Crossing and solo-developed Stardew Valley made daily chores, gifting, and quiet belonging a global phenomenon.",
        repliesTo: [
          {
            id: "gd-gta3-sims",
            note: "Turns The Sims's everyday domestic routines into peaceful village belonging.",
          },
          {
            id: "gd-minecraft",
            note: "Shares gentle creative crafting and personal homesteading without violence.",
          },
        ],
      },
      {
        id: "gd-celeste-hollow-knight",
        title: "Hollow Knight & Celeste",
        author: "Team Cherry & Maddy Makes Games",
        year: "2017 / 2018",
        era: "gd-modern",
        universalEra: "later",
        tradition: "arcade-action",
        tagline: "Pairs generous respawn forgiveness and crisp kinetic feel with compassionate difficulty and vast indie craft.",
        summary:
          "Hollow Knight fused Metroidvania scale with Soulsborne melancholy, while Celeste turned brutal precision platforming into an empathetic metaphor for anxiety.",
        repliesTo: [
          {
            id: "gd-super-metroid-sotn",
            note: "Hollow Knight expands classic Metroidvania exploration to staggering indie scale.",
          },
          {
            id: "gd-braid-spelunky",
            note: "Celeste refines precision indie platforming with instant room respawns and assist modes.",
          },
          {
            id: "gd-dark-souls",
            note: "Both embrace demanding mastery while softening Soulsborne punishment.",
          },
        ],
      },
      {
        id: "gd-balatro-vampire",
        title: "Vampire Survivors & Balatro",
        author: "poncle & LocalThunk",
        year: "2021 / 2024",
        era: "gd-modern",
        universalEra: "later",
        tradition: "indie-modern",
        tagline: "Proves solo indie minimalism can strip genres to pure dopamine synergy—auto-shooting bullet heaven and poker-joker multipliers.",
        summary:
          "Vampire Survivors removed the attack button to spotlight build choices, while Balatro turned poker hands into exponential roguelike deckbuilding math.",
        repliesTo: [
          {
            id: "gd-playing-cards",
            note: "Balatro mutates classic Poker hands with rule-bending Joker multipliers.",
          },
          {
            id: "gd-dominion-deckbuilder",
            note: "Distills Slay the Spire-era roguelike deckbuilding into pure combinatorial score-breaking.",
          },
          {
            id: "gd-tetris",
            note: "Captures arcade-pure hypnotic flow with zero narrative clutter.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "science-fiction",
    name: "Science Fiction (Books)",
    shortName: "Sci-Fi",
    color: "#2563eb",
    soft: "#dbeafe",
    subtitle:
      "How science fiction evolved as a book-to-book conversation over technology, empire, ecology, alienness, consciousness, and deep time.",
    emptyIntro:
      "Pick any novel or collection to trace how SF authors directly replied to one another from Lucian and Mary Shelley to Lem, Le Guin, Gibson, Liu Cixin, and Ted Chiang.",
    storageKeys: {
      books: "ptree_custom_books_v1:science-fiction",
      progress: "ptree_progress_v1:science-fiction",
    },
    traditions: [
      { id: "proto-sf", label: "Proto-SF & Scientific Romance", color: "#b45309", soft: "#fef3c7" },
      { id: "hard-sf", label: "Golden Age & Hard SF", color: "#2563eb", soft: "#dbeafe" },
      { id: "dystopia-social", label: "Dystopia & Political SF", color: "#991b1b", soft: "#fee2e2" },
      { id: "new-wave", label: "New Wave & Ontological SF", color: "#7c3aed", soft: "#ede9fe" },
      { id: "space-opera", label: "Space Opera & Worldbuilding", color: "#0f766e", soft: "#ccfbf1" },
      { id: "translated-sf", label: "Translated & Non-Western SF", color: "#c2410c", soft: "#ffedd5" },
    ],
    eras: [
      { id: "sf-proto", label: "Cosmic Voyages & Scientific Romance", period: "2nd c. – 1898", universalEra: "antiquity-roots" },
      { id: "sf-interwar", label: "Robots, Dystopias & Deep Time", period: "1920 – 1937", universalEra: "twentieth-century" },
      { id: "sf-golden", label: "Golden Age, Atoms & Empires", period: "1942 – 1960", universalEra: "twentieth-century" },
      { id: "sf-newwave", label: "Ecology, Alienness & the New Wave", period: "1961 – 1983", universalEra: "twentieth-century" },
      { id: "sf-cyberpunk", label: "Cyberpunk, Post-Scarcity & the Singularity", period: "1984 – 1999", universalEra: "later" },
      { id: "sf-21c", label: "Dark Forest, Consciousness & Cli-Fi", period: "2000 – Present", universalEra: "later" },
    ],
    corePath: [
      "sf-lucian",
      "sf-kepler",
      "sf-shelley",
      "sf-verne",
      "sf-wells",
      "sf-zamyatin",
      "sf-stapledon",
      "sf-asimov-foundation",
      "sf-orwell",
      "sf-lem-solaris",
      "sf-pkd",
      "sf-herbert-dune",
      "sf-le-guin-dispossessed",
      "sf-gibson",
      "sf-banks-culture",
      "sf-liu-cixin",
    ],
    books: [
      // === ERA 1: COSMIC VOYAGES & SCIENTIFIC ROMANCE (7) ===
      {
        id: "sf-lucian",
        title: "A True Story (Vera Historia)",
        author: "Lucian of Samosata",
        year: "c. 160 AD",
        era: "sf-proto",
        universalEra: "classical-late",
        tradition: "proto-sf",
        tagline: "Satirical voyage to the Moon and Sun featuring interplanetary war, artificial life, and alien biology.",
        summary:
          "Mocking tall tales of travelers, Lucian launched a ship by whirlwind to the Moon, staging the earliest surviving fiction of space travel and extraterrestrial ecology.",
        repliesTo: [],
      },
      {
        id: "sf-kepler",
        title: "Somnium (The Dream)",
        author: "Johannes Kepler",
        year: "1634",
        era: "sf-proto",
        universalEra: "early-modern",
        tradition: "proto-sf",
        tagline: "Uses fictional lunar astronomy to let readers experience Copernican motion from the Moon's surface.",
        summary:
          "Blending dream-allegory with rigorous orbital mechanics, Kepler imagined lunar inhabitants adapted to month-long extremes of heat and cold.",
        repliesTo: [
          {
            id: "sf-lucian",
            note: "Replaces Lucian's comic Moon voyage with scientifically grounded Copernican astronomy.",
          },
        ],
      },
      {
        id: "sf-cavendish",
        title: "The Blazing World",
        author: "Margaret Cavendish",
        year: "1666",
        era: "sf-proto",
        universalEra: "early-modern",
        tradition: "proto-sf",
        tagline: "A young woman reaches a parallel world via the North Pole and debates natural philosophy with animal-human hybrids.",
        summary:
          "Appended to her treatise on experimental philosophy, Cavendish's utopia invents alternate worlds, submarines, and feminist world-building.",
        repliesTo: [
          {
            id: "sf-kepler",
            note: "Turns Kepler's astronomical thought experiment into a full utopian world-building narrative.",
          },
        ],
      },
      {
        id: "sf-shelley",
        title: "Frankenstein; or, The Modern Prometheus",
        author: "Mary Shelley",
        year: "1818",
        era: "sf-proto",
        universalEra: "revolution-idealism",
        tradition: "proto-sf",
        tagline: "Replaces magic with galvanism and anatomy to ask what responsibility creators owe artificial life.",
        summary:
          "Brian Aldiss called Frankenstein the first true SF novel: Victor abandons alchemical lore for modern chemistry, creating a sentient being destroyed by social rejection.",
        repliesTo: [
          {
            id: "sf-cavendish",
            note: "Shifts speculative fiction from utopian alternate worlds to laboratory creation and ethical dread.",
          },
        ],
      },
      {
        id: "sf-verne",
        title: "From the Earth to the Moon & Twenty Thousand Leagues Under the Seas",
        author: "Jules Verne",
        year: "1865 / 1870",
        era: "sf-proto",
        universalEra: "radical-19c",
        tradition: "proto-sf",
        tagline: "Celebrates engineering extrapolation—ballistic moon-shots, submarines, and precise Victorian physics.",
        summary:
          "Verne's Voyages Extraordinaires turned industrial engineering into adventure, calculating muzzle velocities and electrical propulsion while warning of Captain Nemo's vengeance.",
        repliesTo: [
          {
            id: "sf-kepler",
            note: "Replaces Kepler's dream-flight with ballistics and engineering calculation.",
          },
          {
            id: "sf-shelley",
            note: "Counters Shelley's Gothic horror with optimistic nineteenth-century technological mastery.",
          },
        ],
      },
      {
        id: "sf-abbott",
        title: "Flatland: A Romance of Many Dimensions",
        author: "Edwin A. Abbott",
        year: "1884",
        era: "sf-proto",
        universalEra: "radical-19c",
        tradition: "proto-sf",
        tagline: "A two-dimensional Square discovers the third dimension, satirizing Victorian hierarchy and literalism.",
        summary:
          "Teaching higher-dimensional geometry through a geometric caste society, Abbott pioneered mathematical thought-experiment fiction.",
        repliesTo: [
          {
            id: "sf-shelley",
            note: "Uses conceptual scientific estrangement rather than Gothic horror to challenge human limits.",
          },
        ],
      },
      {
        id: "sf-wells",
        title: "The Time Machine & The War of the Worlds",
        author: "H. G. Wells",
        year: "1895 / 1898",
        era: "sf-proto",
        universalEra: "radical-19c",
        tradition: "proto-sf",
        tagline: "Invents the time machine, alien invasion, and Darwinian deep-time dread.",
        summary:
          "Wells countered Verne's optimism with evolutionary bleakness: class splits humanity into Eloi and Morlocks, and technologically superior Martians crush British imperial pride.",
        repliesTo: [
          {
            id: "sf-shelley",
            note: "Extends Shelley's warning against hubris from one creature to human evolution and empire.",
          },
          {
            id: "sf-verne",
            note: "Explicitly rejects Verne's hardware realism in favor of Darwinian social allegory and 'scientific romance.'",
          },
        ],
      },

      // === ERA 2: ROBOTS, DYSTOPIAS & DEEP TIME (5) ===
      {
        id: "sf-capek",
        title: "R.U.R. (Rossum's Universal Robots)",
        author: "Karel Čapek",
        year: "1920",
        era: "sf-interwar",
        universalEra: "twentieth-century",
        tradition: "translated-sf",
        tagline: "Coins the word 'robot' (forced labor) in a tragedy of mass-produced artificial workers rebelling.",
        summary:
          "Čapek's factory of synthetic biological workers critiques Taylorist dehumanization and asks whether beings built purely for labor will inevitably overthrow their makers.",
        repliesTo: [
          {
            id: "sf-shelley",
            note: "Scales Frankenstein's solitary laboratory creature into industrial mass production of artificial workers.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-zamyatin",
        title: "We",
        author: "Yevgeny Zamyatin",
        year: "1924",
        era: "sf-interwar",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Numbered citizens live inside glass apartments under the Benefactor's Taylorist One State.",
        summary:
          "Written after the Russian Revolution, Zamyatin's diary of mathematician D-503 launched the modern anti-utopian novel by defending irrational soul and freedom against mathematical bliss.",
        repliesTo: [
          {
            id: "sf-wells",
            note: "Turns Wells's futuristic technocratic utopias into a claustrophobic mathematical nightmare.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-doc-smith",
        title: "The Skylark of Space & Lensman Series",
        author: "E. E. 'Doc' Smith",
        year: "1928 / 1934",
        era: "sf-interwar",
        universalEra: "twentieth-century",
        tradition: "space-opera",
        tagline: "Invents galactic-scale space opera: FTL starships, planet-smashing weapons, and cosmic civilizations.",
        summary:
          "Smith blew open magazine SF's spatial scale from Earth and Mars to entire galaxies, establishing the templates of pulp space opera.",
        repliesTo: [
          {
            id: "sf-verne",
            note: "Pushes Verne's hardware adventure from the Moon to interstellar warfare.",
            cross: false,
          },
          {
            id: "sf-wells",
            note: "Reverses Wells's gloomy evolutionary decadence with triumphant cosmic scale.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-stapledon",
        title: "Last and First Men & Star Maker",
        author: "Olaf Stapledon",
        year: "1930 / 1937",
        era: "sf-interwar",
        universalEra: "twentieth-century",
        tradition: "proto-sf",
        tagline: "Chronicles two billion years of human evolution and the cosmic life of stars and galaxies.",
        summary:
          "Philosopher Olaf Stapledon stretched SF to unimaginable evolutionary and cosmological timescales, inspiring Clarke, Lem, and Dyson spheres.",
        repliesTo: [
          {
            id: "sf-wells",
            note: "Expands The Time Machine's glimpse of Earth's far future into a panoramic history of cosmic mind.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-huxley",
        title: "Brave New World",
        author: "Aldous Huxley",
        year: "1932",
        era: "sf-interwar",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Bokanovsky cloning, soma, and conditioned pleasure eliminate rebellion by making citizens love servitude.",
        summary:
          "Answering H. G. Wells's optimistic utopias and Fordist consumerism, Huxley envisioned a soft biotechnological dystopia where art, tragedy, and deep love are engineered away.",
        repliesTo: [
          {
            id: "sf-zamyatin",
            note: "Echoes We's mechanized pleasure state while swapping Taylorist austerity for consumerist pharmacology.",
          },
          {
            id: "sf-wells",
            note: "Directly satirizes Wells's technocratic World State utopias like Men Like Gods.",
            cross: false,
          },
        ],
      },

      // === ERA 3: GOLDEN AGE, ATOMS & EMPIRES (9) ===
      {
        id: "sf-asimov-robots",
        title: "I, Robot",
        author: "Isaac Asimov",
        year: "1950",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Replaces 'Frankenstein complex' robot rebellions with the logical puzzles of the Three Laws of Robotics.",
        summary:
          "Tired of stories where robots inevitably murder their creators, Asimov built safety engineering rules into positronic brains—and spent decades exploring their unintended loopholes.",
        repliesTo: [
          {
            id: "sf-capek",
            note: "Explicitly rejects R.U.R.'s inevitable robot uprising via engineered ethical constraints.",
            cross: false,
          },
          {
            id: "sf-shelley",
            note: "Directly names and refutes the 'Frankenstein complex' in SF.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-asimov-foundation",
        title: "Foundation Trilogy",
        author: "Isaac Asimov",
        year: "1942 – 1953",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Applies statistical 'psychohistory' to shorten a Galactic Empire's 30,000-year dark age.",
        summary:
          "Modeling Gibbon's Decline and Fall on a galactic canvas, Asimov imagined a mathematical science of mass human behavior—only to watch a single mutant (the Mule) break the equations.",
        repliesTo: [
          {
            id: "sf-doc-smith",
            note: "Replaces Doc Smith's ray-gun space opera with sociopolitical strategy and statistical history.",
            cross: false,
          },
          {
            id: "sf-stapledon",
            note: "Condenses Stapledon's vast civilizational sweep into dramatic Golden Age crises.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-orwell",
        title: "Nineteen Eighty-Four (1984)",
        author: "George Orwell",
        year: "1949",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Telescreens, Newspeak, and doublethink weaponize surveillance and language to abolish objective truth.",
        summary:
          "Where Huxley feared we would be ruined by what we desire, Orwell feared totalitarian terror, perpetual war, and the erasure of memory itself.",
        repliesTo: [
          {
            id: "sf-zamyatin",
            note: "Acknowledges We as direct inspiration while replacing glass transparency with grimy totalitarian terror.",
            cross: false,
          },
          {
            id: "sf-huxley",
            note: "Contrasts Huxley's seductive soma dystopia with boot-in-the-face state surveillance.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-bradbury",
        title: "Fahrenheit 451",
        author: "Ray Bradbury",
        year: "1953",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Firemen burn books not because a tyrant banned them, but because citizens traded reading for wall-sized screens.",
        summary:
          "Bradbury blends Huxleyan distraction with McCarthy-era censorship fears, warning that shallow mass media erodes attention before any dictator needs to.",
        repliesTo: [
          {
            id: "sf-huxley",
            note: "Traces censorship to consumer appetite for fast, painless amusement.",
            cross: false,
          },
          {
            id: "sf-orwell",
            note: "Shifts totalitarian erasure of memory into suburban media saturation.",
          },
        ],
      },
      {
        id: "sf-clarke",
        title: "Childhood's End & 2001: A Space Odyssey",
        author: "Arthur C. Clarke",
        year: "1953 / 1968",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Combines orbital engineering rigor with cosmic transcendence beyond human comprehension.",
        summary:
          "From benevolent Overlords overseeing humanity's evolutionary leap to the Monolith's Starchild, Clarke fused hard-science plausibility with Stapledonian awe.",
        repliesTo: [
          {
            id: "sf-stapledon",
            note: "Carries Stapledon's cosmic evolution and Overmind mysticism into mainstream modern SF.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-bester",
        title: "The Demolished Man & The Stars My Destination",
        author: "Alfred Bester",
        year: "1953 / 1956",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "Baroque prose, typography, and raging antiheroes prefigure both the New Wave and cyberpunk.",
        summary:
          "Transforming Monte Cristo into a teleportation revenge epic across corporate solar-system clans, Bester shattered the sober prose of Campbell's Golden Age.",
        repliesTo: [
          {
            id: "sf-asimov-foundation",
            note: "Rebels against tidy Golden Age rationalists with manic style, corporate feudalism, and psychological fury.",
          },
        ],
      },
      {
        id: "sf-miller-leibowitz",
        title: "A Canticle for Leibowitz",
        author: "Walter M. Miller Jr.",
        year: "1959",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Monks preserve salvaged blueprints across a nuclear dark age, only for humanity to repeat the apocalypse.",
        summary:
          "Spanning 1,800 years after nuclear Flame Deluge, Miller answers Golden Age technocratic progress with tragic historical recurrence and original sin.",
        repliesTo: [
          {
            id: "sf-asimov-foundation",
            note: "Inverts Foundation's Encyclopedia Galactica: preserving knowledge does not save humanity from repeating nuclear ruin.",
          },
          {
            id: "sf-orwell",
            note: "Extends Cold War apocalyptic dread into a centuries-long theological cycle.",
          },
        ],
      },
      {
        id: "sf-heinlein-troopers",
        title: "Starship Troopers",
        author: "Robert A. Heinlein",
        year: "1959",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Powered armor and civic-service militarism spark a sixty-year debate over war in SF.",
        summary:
          "Following mobile infantryman Juan Rico against arachnid aliens, Heinlein tied citizenship to voluntary military or federal service—provoking decades of anti-war SF replies.",
        repliesTo: [
          {
            id: "sf-doc-smith",
            note: "Grounds interstellar space warfare in tactical infantry hardware and civic philosophy.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-heinlein-moon",
        title: "The Moon Is a Harsh Mistress",
        author: "Robert A. Heinlein",
        year: "1966",
        era: "sf-golden",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "A sentient lunar computer helps penal-colony 'Loonies' wage a libertarian revolution against Earth.",
        summary:
          "Popularizing TANSTAAFL ('There Ain't No Such Thing As A Free Lunch'), Heinlein imagined polyamorous frontier anarcho-capitalism on the Moon.",
        repliesTo: [
          {
            id: "sf-heinlein-troopers",
            note: "Shifts Heinlein's political thought experiment from martial civic duty to anti-state frontier libertarianism.",
          },
        ],
      },

      // === ERA 4: ECOLOGY, ALIENNESS & THE NEW WAVE (12) ===
      {
        id: "sf-lem-solaris",
        title: "Solaris",
        author: "Stanisław Lem",
        year: "1961",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "translated-sf",
        tagline: "A sentient planetary ocean mirrors human guilt while remaining forever incomprehensible to science.",
        summary:
          "Lem systematically dismantled Golden Age first-contact optimism: humanity searches space only for a mirror, unable to decode a genuinely non-human intelligence.",
        repliesTo: [
          {
            id: "sf-clarke",
            note: "Rejects Clarke's benevolent, intelligible cosmic mentors in favor of radical epistemological mystery.",
            cross: false,
          },
          {
            id: "sf-stapledon",
            note: "Shares Stapledon's cosmic scale while denying humanity can ever commune with stellar mind.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-pkd",
        title: "The Man in the High Castle, Ubik & Do Androids Dream of Electric Sheep?",
        author: "Philip K. Dick",
        year: "1962 / 1968 / 1969",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "Asks 'what is real?' and 'what is human?' amid simulated worlds, empathy tests, and decaying realities.",
        summary:
          "Replacing rocket hardware with ontological paranoia, Dick centered SF on ordinary salespeople and bounty hunters confronting fake memories, android empathy, and rigged universes.",
        repliesTo: [
          {
            id: "sf-orwell",
            note: "Turns Orwell's political falsification of reality into metaphysical and psychological paranoia.",
            cross: false,
          },
          {
            id: "sf-bester",
            note: "Inherits Bester's psychic/corporate antiheroes and pushes them into epistemological breakdown.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-ballard",
        title: "The Drowned World & Crash",
        author: "J. G. Ballard",
        year: "1962 / 1973",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "Declares SF's true frontier is 'inner space,' not outer space—surreal climate collapse and media pathology.",
        summary:
          "Leading the British New Wave, Ballard abandoned starships to map flooded London lagoons, concrete suburbs, and the psychological shock of twentieth-century technology.",
        repliesTo: [
          {
            id: "sf-bradbury",
            note: "Radicalizes Bradbury's lyrical critique of modern media and suburbs into surreal psychological landscapes.",
            cross: false,
          },
          {
            id: "sf-wells",
            note: "Updates Wells's apocalyptic catastrophe for climate-altered 'inner space.'",
            cross: true,
          },
        ],
      },
      {
        id: "sf-herbert-dune",
        title: "Dune",
        author: "Frank Herbert",
        year: "1965",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "space-opera",
        tagline: "Fuses desert ecology, feudal politics, and messianic warning against charismatic leaders.",
        summary:
          "Herbert built Arrakis as a tightly coupled ecological and hydraulic system while warning that hero-worship and prescience trap empires in catastrophic jihad.",
        repliesTo: [
          {
            id: "sf-asimov-foundation",
            note: "Explicitly counters Foundation's rationalist empire: ecology, religion, and messy charismatic leaders shatter mathematical plans.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-delany",
        title: "Babel-17 & Dhalgren",
        author: "Samuel R. Delany",
        year: "1966 / 1975",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "Applies linguistics, semiotics, and queer urban bohemianism to shatter SF's white-bread prose.",
        summary:
          "Delany treated language as a weapon and technology in Babel-17, then spent 800 pages in Dhalgren turning an American city into a labyrinth of memory and desire.",
        repliesTo: [
          {
            id: "sf-bester",
            note: "Pushes Bester's stylistic experimentation into literary modernism and linguistic theory.",
            cross: false,
          },
          {
            id: "sf-pkd",
            note: "Shares Dick's unstable realities while centering race, sexuality, and semiotics.",
          },
        ],
      },
      {
        id: "sf-le-guin-left-hand",
        title: "The Left Hand of Darkness",
        author: "Ursula K. Le Guin",
        year: "1969",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Anthropological SF: an envoy navigates an ice world of ambisexual humans with no fixed gender.",
        summary:
          "Using cultural anthropology rather than laser battles, Le Guin asked what war, kinship, and loyalty look like when binary gender disappears.",
        repliesTo: [
          {
            id: "sf-lem-solaris",
            note: "Answers Lem's failed first contact with patient anthropological translation across radical difference.",
          },
          {
            id: "sf-herbert-dune",
            note: "Matches Dune's planetary ecological depth on an ice world without imperial conquest.",
          },
        ],
      },
      {
        id: "sf-le-guin-dispossessed",
        title: "The Dispossessed",
        author: "Ursula K. Le Guin",
        year: "1974",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "An 'ambiguous utopia' contrasts a dry anarchist moon with a lush capitalist twin planet.",
        summary:
          "Following physicist Shevek across the wall between Anarres and Urras, Le Guin refuses easy perfection—showing how even anarchist communes calcify into conformity.",
        repliesTo: [
          {
            id: "sf-heinlein-moon",
            note: "Direct anarchist counterpoint to Heinlein's libertarian lunar revolution.",
            cross: false,
          },
          {
            id: "sf-le-guin-left-hand",
            note: "Extends Hainish anthropological SF into comparative political economy.",
          },
        ],
      },
      {
        id: "sf-niven",
        title: "Ringworld",
        author: "Larry Niven",
        year: "1970",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Popularizes megastructure engineering—a habitable ring around a star—for modern hard SF.",
        summary:
          "Blending Dyson-sphere physics with alien-artifact exploration, Ringworld inspired decades of 'Big Dumb Object' engineering fiction (and Halo).",
        repliesTo: [
          {
            id: "sf-clarke",
            note: "Turns Clarke's cosmic wonder into literal orbital-mechanics megastructure engineering.",
            cross: false,
          },
          {
            id: "sf-stapledon",
            note: "Translates Stapledon's star-spanning artifacts into playable engineering puzzles.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-strugatsky",
        title: "Roadside Picnic",
        author: "Arkady & Boris Strugatsky",
        year: "1972",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "translated-sf",
        tagline: "Aliens briefly stop on Earth and leave deadly, inexplicable trash behind like picnickers by a road.",
        summary:
          "Deflating heroic cosmic destiny, the Strugatskys imagined 'stalkers' smuggling bizarre Zone artifacts out of sheer survival—inspiring Tarkovsky's Stalker.",
        repliesTo: [
          {
            id: "sf-lem-solaris",
            note: "Takes Lem's incomprehensibility even further: the aliens didn't even notice us.",
          },
          {
            id: "sf-wells",
            note: "Rewrites War of the Worlds' indifference without even an invasion.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-haldeman",
        title: "The Forever War",
        author: "Joe Haldeman",
        year: "1974",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "hard-sf",
        tagline: "Relativistic time dilation turns an interstellar war into total alienation from a changing Earth.",
        summary:
          "Drawing on his Vietnam combat experience, Haldeman used Einstein's twin paradox to show soldiers returning centuries later to a society they no longer recognize.",
        repliesTo: [
          {
            id: "sf-heinlein-troopers",
            note: "Direct Vietnam-era anti-war rebuttal to Heinlein's Starship Troopers.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-octavia-butler",
        title: "Kindred & Xenogenesis (Dawn)",
        author: "Octavia E. Butler",
        year: "1979 / 1987",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Confronts chattel slavery through time travel and asks whether humanity's 'hierarchical' flaw forces alien hybridization.",
        summary:
          "Butler fused visceral historical realism with evolutionary biology, forcing protagonists to survive compromise and biological entanglement rather than conquering.",
        repliesTo: [
          {
            id: "sf-le-guin-left-hand",
            note: "Deepens anthropological SF with Black feminist confrontation with power and survival.",
          },
          {
            id: "sf-herbert-dune",
            note: "Counters heroic messianic conquest with messy biological symbiosis and survival.",
          },
        ],
      },
      {
        id: "sf-gene-wolfe",
        title: "The Book of the New Sun",
        author: "Gene Wolfe",
        year: "1980 – 1983",
        era: "sf-newwave",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "Far-future 'Dying Earth' disguised as medieval fantasy, told by a fiercely unreliable torturer.",
        summary:
          "Hiding spaceships, cloning, and cosmic resurrection beneath archaic vocabulary and Borgesian puzzles, Wolfe proved SF could sustain Nabokovian literary density.",
        repliesTo: [
          {
            id: "sf-herbert-dune",
            note: "Takes Dune's far-future feudalism and messianism into deeply unreliable theological mystery.",
          },
          {
            id: "sf-stapledon",
            note: "Revives Stapledon's dying-sun deep time through dense first-person myth.",
            cross: true,
          },
        ],
      },

      // === ERA 5: CYBERPUNK, POST-SCARCITY & THE SINGULARITY (9) ===
      {
        id: "sf-gibson",
        title: "Neuromancer",
        author: "William Gibson",
        year: "1984",
        era: "sf-cyberpunk",
        universalEra: "twentieth-century",
        tradition: "new-wave",
        tagline: "'High tech, low life': coins cyberspace and pairs Chiba City street hackers with corporate AIs.",
        summary:
          "Looking forward from a rainy, neon, Japanese-corporate-dominated 1980s rather than gleaming rocket ports, Gibson launched cyberpunk and permanently reshaped digital culture.",
        repliesTo: [
          {
            id: "sf-pkd",
            note: "Takes Dick's corporate paranoia and artificial minds into the neon sprawl of cyberspace.",
            cross: false,
          },
          {
            id: "sf-bester",
            note: "Inherits Bester's kinetic pace and megacorporate antiheroes.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-atwood",
        title: "The Handmaid's Tale",
        author: "Margaret Atwood",
        year: "1985",
        era: "sf-cyberpunk",
        universalEra: "twentieth-century",
        tradition: "dystopia-social",
        tagline: "Speculative fiction built strictly from historical precedents—theocratic patriarchy over bodily autonomy.",
        summary:
          "Atwood insisted nothing in Gilead had not already happened somewhere in human history, updating the Orwellian state around reproductive control.",
        repliesTo: [
          {
            id: "sf-le-guin-left-hand",
            note: "Turns feminist speculative inquiry from alien worlds back onto near-future American patriarchy.",
            cross: false,
          },
          {
            id: "sf-orwell",
            note: "Updates Nineteen Eighty-Four's state terror around religious fundamentalism and reproductive caste.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-card",
        title: "Ender's Game",
        author: "Orson Scott Card",
        year: "1985",
        era: "sf-cyberpunk",
        universalEra: "twentieth-century",
        tradition: "space-opera",
        tagline: "Child commanders fight a 'simulated' interstellar war that turns out to be xenocide.",
        summary:
          "Card paired Battle School tactical intensity with psychological guilt over destroying an alien hive mind through misunderstanding—leading into Speaker for the Dead.",
        repliesTo: [
          {
            id: "sf-haldeman",
            note: "Continues post-Vietnam interrogation of military command and the moral cost of xenocide.",
            cross: false,
          },
          {
            id: "sf-heinlein-troopers",
            note: "Revisits Heinlein's bug-war scenario through traumatized child soldiers.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-banks-culture",
        title: "Consider Phlebas & The Player of Games (The Culture)",
        author: "Iain M. Banks",
        year: "1987 / 1988",
        era: "sf-cyberpunk",
        universalEra: "twentieth-century",
        tradition: "space-opera",
        tagline: "Post-scarcity galactic anarchism run by benevolent, witty super-AI Minds—and its moral interventions.",
        summary:
          "Banks reinvented British space opera by asking what a truly liberated, post-scarcity AI utopia does when it meets brutal empires on its borders.",
        repliesTo: [
          {
            id: "sf-herbert-dune",
            note: "Replaces Dune's scarcity and feudal empire with post-scarcity AI abundance and ironic scale.",
            cross: false,
          },
          {
            id: "sf-le-guin-dispossessed",
            note: "Imagines Le Guin's anarchist utopia with unlimited energy and orbital Minds.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-simmons-hyperion",
        title: "Hyperion Cantos",
        author: "Dan Simmons",
        year: "1989",
        era: "sf-cyberpunk",
        universalEra: "twentieth-century",
        tradition: "space-opera",
        tagline: "Chaucer's Canterbury Tales in deep space: seven pilgrims confront the Shrike, Keats, and rogue AI.",
        summary:
          "Weaving literary Romanticism (John Keats), cyberpunk AI politics, and Jesuit space-opera horror, Simmons showed space opera could carry multi-genre literary weight.",
        repliesTo: [
          {
            id: "sf-gene-wolfe",
            note: "Matches Wolfe's literary density and theological mystery across a multi-voice pilgrimage.",
            cross: false,
          },
          {
            id: "sf-herbert-dune",
            note: "Reworks galactic Hegemony, farsight, and ecological/religious upheaval.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-stephenson",
        title: "Snow Crash & The Diamond Age",
        author: "Neal Stephenson",
        year: "1992 / 1995",
        era: "sf-cyberpunk",
        universalEra: "later",
        tradition: "new-wave",
        tagline: "Coins 'the Metaverse' and moves from anarcho-capitalist cyberpunk satire to nanotechnology and neo-Victorian tribes.",
        summary:
          "Stephenson turned Gibson's moody noir into kinetic linguistic-virus comedy, then imagined post-cyberpunk nanotech primers raising a new generation.",
        repliesTo: [
          {
            id: "sf-gibson",
            note: "Both satirizes and expands Gibson's cyberspace into the 3D Metaverse and nanotech post-cyberpunk.",
          },
        ],
      },
      {
        id: "sf-vinge",
        title: "A Fire Upon the Deep",
        author: "Vernor Vinge",
        year: "1992",
        era: "sf-cyberpunk",
        universalEra: "later",
        tradition: "space-opera",
        tagline: "Maps the galaxy into Zones of Thought—from slow physics to transcendent Singularity Powers.",
        summary:
          "Combining Usenet-style galactic forums, pack-mind wolf aliens, and runaway superintelligence, Vinge brought his Technological Singularity thesis straight into grand space opera.",
        repliesTo: [
          {
            id: "sf-banks-culture",
            note: "Contrasts Banks's stable AI Minds with runaway 'Transcend' singularities.",
          },
          {
            id: "sf-gibson",
            note: "Scales cyberspace and rogue AI up to galactic Zones of Thought.",
          },
        ],
      },
      {
        id: "sf-ksr-mars",
        title: "Red Mars (Mars Trilogy)",
        author: "Kim Stanley Robinson",
        year: "1992 – 1996",
        era: "sf-cyberpunk",
        universalEra: "later",
        tradition: "hard-sf",
        tagline: "Hard-science terraforming meets political ecology: Reds vs. Greens debate transforming another planet.",
        summary:
          "Treating Martian geology, economics, and revolutionary constitutions with meticulous realism, Robinson made ecological stewardship central to hard SF.",
        repliesTo: [
          {
            id: "sf-herbert-dune",
            note: "Brings Herbert's planetary terraforming vision down to rigorous geochemical and political practice.",
            cross: false,
          },
          {
            id: "sf-le-guin-dispossessed",
            note: "Inherits Le Guin's serious utopian politics for Martian co-op governance.",
            cross: false,
          },
        ],
      },
      {
        id: "sf-egan",
        title: "Permutation City & Diaspora",
        author: "Greg Egan",
        year: "1994 / 1997",
        era: "sf-cyberpunk",
        universalEra: "later",
        tradition: "hard-sf",
        tagline: "Takes mind uploading, cellular automata, and 'Dust Theory' to absolute mathematical hard-SF rigor.",
        summary:
          "Egan asks what identity, mortality, and physics mean once conscious minds run as software inside simulated universes.",
        repliesTo: [
          {
            id: "sf-pkd",
            note: "Gives Philip K. Dick's simulated-reality anxieties a strict mathematical and computational foundation.",
            cross: false,
          },
          {
            id: "sf-vinge",
            note: "Explores the lived subjective reality of post-Singularity digital minds.",
          },
        ],
      },

      // === ERA 6: DARK FOREST, CONSCIOUSNESS & CLI-FI (8) ===
      {
        id: "sf-ted-chiang",
        title: "Stories of Your Life and Others & Exhalation",
        author: "Ted Chiang",
        year: "2002 / 2019",
        era: "sf-21c",
        universalEra: "later",
        tradition: "new-wave",
        tagline: "Crystalline short-story thought experiments on alien linguistics, determinism, thermodynamics, and AI care.",
        summary:
          "In 'Story of Your Life' (basis for Arrival), learning heptapod script reshapes human experience of time; Chiang treats philosophical ideas with quiet emotional precision.",
        repliesTo: [
          {
            id: "sf-egan",
            note: "Matches Egan's conceptual rigor while shifting focus to ethics, language, and human tenderness.",
            cross: false,
          },
          {
            id: "sf-delany",
            note: "Revives Delany's linguistic-relativity SF for 21st-century short fiction.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-watts-blindsight",
        title: "Blindsight",
        author: "Peter Watts",
        year: "2006",
        era: "sf-21c",
        universalEra: "later",
        tradition: "hard-sf",
        tagline: "First contact with an entity that is hyper-intelligent yet completely non-conscious—a 'Chinese Room' in space.",
        summary:
          "Marine biologist Peter Watts turns neurobiology and philosophy of mind into horror: what if self-awareness is an evolutionary bug rather than the crown of intelligence?",
        repliesTo: [
          {
            id: "sf-egan",
            note: "Answers posthuman upload optimism with neurobiological pessimism about consciousness.",
            cross: false,
          },
          {
            id: "sf-lem-solaris",
            note: "Updates Solaris's alien unknowability for cognitive neuroscience and AI.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-project-itoh",
        title: "Harmony (『ハーモニー』)",
        author: "Project Itoh (伊藤計劃)",
        year: "2008",
        era: "sf-21c",
        universalEra: "later",
        tradition: "translated-sf",
        tagline: "A post-apocalyptic medical utopia eliminates suffering through WatchMe nanotech—at the cost of consciousness.",
        summary:
          "Itoh's Japanese SF masterpiece fuses Orwellian/Huxleyan biopolitics with 21st-century neuroscience, asking whether perfect health requires extinguishing the turbulent self.",
        repliesTo: [
          {
            id: "sf-gibson",
            note: "Continues Japanese-inflected cyberpunk biopolitics in the age of ubiquitous medical sensors.",
            cross: false,
          },
          {
            id: "sf-huxley",
            note: "Reimagines Brave New World's painless utopia through biometric WatchMe governance.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-liu-cixin",
        title: "The Three-Body Problem & The Dark Forest",
        author: "Liu Cixin (刘慈欣)",
        year: "2006 / 2008",
        era: "sf-21c",
        universalEra: "later",
        tradition: "translated-sf",
        tagline: "Applies game theory to SETI: because civilizations cannot trust each other, any world that broadcasts is destroyed.",
        summary:
          "Opening in the Cultural Revolution and escalating to cosmic dimension-flattening weapons, Liu revived Golden Age awe while delivering a chilling answer to Fermi's Paradox.",
        repliesTo: [
          {
            id: "sf-ksr-mars",
            note: "Shifts grand engineering SF from planetary terraforming to civilizational survival.",
            cross: false,
          },
          {
            id: "sf-clarke",
            note: "Inherits Clarke's cold cosmic scale while overturning benevolent first contact.",
            cross: true,
          },
          {
            id: "sf-asimov-foundation",
            note: "Replaces psychohistory's galactic empire with ruthless 'cosmic sociology.'",
            cross: true,
          },
          {
            id: "sf-lem-solaris",
            note: "Turns radical mutual opacity between species into existential deterrence.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-leckie",
        title: "Ancillary Justice",
        author: "Ann Leckie",
        year: "2013",
        era: "sf-21c",
        universalEra: "later",
        tradition: "space-opera",
        tagline: "An AI warship trapped in a single human 'ancillary' body navigates empire using a gender-neutral tongue.",
        summary:
          "Merging Culture-scale distributed AI minds with Le Guin's linguistic estrangement, Leckie revitalized 21st-century space opera around distributed consciousness and empire.",
        repliesTo: [
          {
            id: "sf-banks-culture",
            note: "Contrasts Banks's benevolent Culture Minds with an imperial ship AI fighting its own creator.",
            cross: false,
          },
          {
            id: "sf-le-guin-left-hand",
            note: "Uses Radchaai default 'she' pronouns to extend Le Guin's gender estrangement.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-vandermeer",
        title: "Annihilation (Southern Reach)",
        author: "Jeff VanderMeer",
        year: "2014",
        era: "sf-21c",
        universalEra: "later",
        tradition: "new-wave",
        tagline: "Area X quietly rewrites terrestrial biology along ecological rules humans cannot map or dominate.",
        summary:
          "Merging Stalker-like expeditions with ecological uncanny ('New Weird'), VanderMeer turns climate and non-human agency into eerie biological transformation.",
        repliesTo: [
          {
            id: "sf-watts-blindsight",
            note: "Shares Watts's post-anthropocentric alienness inside an eerie terrestrial biosphere.",
          },
          {
            id: "sf-strugatsky",
            note: "Explicitly echoes Roadside Picnic's inexplicable Zone.",
            cross: true,
          },
          {
            id: "sf-ballard",
            note: "Extends Ballard's surreal ecological 'inner space' into the Anthropocene.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-chambers",
        title: "The Long Way to a Small, Angry Planet & Monk and Robot",
        author: "Becky Chambers",
        year: "2014 / 2021",
        era: "sf-21c",
        universalEra: "later",
        tradition: "space-opera",
        tagline: "Cozy 'hopepunk' and solarpunk reply to grimdark space opera by centering found family, repair, and ecological rest.",
        summary:
          "Asking 'what do people need?' rather than 'who wins the war?', Chambers creates gentle post-scarcity spaces where monks and tea-pouring robots converse.",
        repliesTo: [
          {
            id: "sf-banks-culture",
            note: "Scales post-scarcity AI coexistence down from galactic intervention to everyday care.",
            cross: false,
          },
          {
            id: "sf-le-guin-left-hand",
            note: "Revives Le Guin's gentle anthropological curiosity and non-violent empathy.",
            cross: true,
          },
        ],
      },
      {
        id: "sf-ksr-ministry",
        title: "The Ministry for the Future",
        author: "Kim Stanley Robinson",
        year: "2020",
        era: "sf-21c",
        universalEra: "later",
        tradition: "dystopia-social",
        tagline: "Documentary cli-fi: carbon coins, central banks, geoengineering, and UN treaties fight runaway wet-bulb heat.",
        summary:
          "Rejecting both billionaire Mars escapism and passive climate doom, Robinson maps the messy institutional, financial, and political path through the next thirty years.",
        repliesTo: [
          {
            id: "sf-ksr-mars",
            note: "Brings Robinson's terraforming realism home to Earth's climate emergency.",
            cross: false,
          },
          {
            id: "sf-atwood",
            note: "Applies Atwood's 'nothing invented without precedent' rule to near-future climate governance.",
            cross: false,
          },
        ],
      },
    ],
  });
})();

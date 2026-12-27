(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "cinema",
    name: "Cinema & Visual Storytelling",
    shortName: "Cinema",
    color: "#d97706",
    soft: "#fef3c7",
    subtitle:
      "How moving images evolved from chronophotography and silent montage into studio realism, global auteur cinema, anime, and algorithmic streaming.",
    emptyIntro:
      "Pick any film, manifesto, or movement to trace how directors, theorists, and studios reply to one another across visual language.",
    storageKeys: {
      books: "ptree_custom_books_v1:cinema",
      progress: "ptree_progress_v1:cinema",
    },
    traditions: [
      { id: "montage-form", label: "Silent, Montage & Formalism", color: "#b45309", soft: "#fef3c7" },
      { id: "realism-auteur", label: "Realism, Neorealism & Auteurs", color: "#0f766e", soft: "#ccfbf1" },
      { id: "hollywood-genre", label: "Classical & New Hollywood", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "modernist-art", label: "Modernist & Slow Cinema", color: "#6d28d9", soft: "#ede9fe" },
      { id: "world-anime", label: "Japanese, Asian & Animated Cinema", color: "#be123c", soft: "#ffe4e6" },
      { id: "theory-digital", label: "Film Theory, Postmodern & Digital", color: "#334155", soft: "#e2e8f0" },

    ],
    eras: [
      { id: "cin-silent", label: "Pre-Cinema, Silent Illusion & Montage", period: "1878 – 1929", universalEra: "radical-19c" },
      { id: "cin-classical", label: "Sound, Classical Studio & Poetic Realism", period: "1930 – 1953", universalEra: "twentieth-century" },
      { id: "cin-auteur", label: "Auteur Modernism & Global Art Cinema", period: "1954 – 1968", universalEra: "twentieth-century" },
      { id: "cin-newhollywood", label: "New Hollywood, Film Theory & Poetic Time", period: "1969 – 1983", universalEra: "twentieth-century" },
      { id: "cin-anime-global", label: "Anime, East Asian New Waves & Postmodern Cinema", period: "1984 – 2003", universalEra: "twentieth-century" },
      { id: "cin-contemporary", label: "Digital Scale, Prestige Auteurs & Streaming Era", period: "2003 – Present", universalEra: "later" },

    ],
    corePath: [
      "cin-lumiere",
      "cin-melies",
      "cin-eisenstein",
      "cin-murnau-lang",
      "cin-welles",
      "cin-neorealism",
      "cin-bazin",
      "cin-ozu",
      "cin-kurosawa",
      "cin-hitchcock",
      "cin-truffaut-godard",
      "cin-kubrick",
      "cin-tarkovsky",
      "cin-spielberg-lucas",
      "cin-miyazaki",
      "cin-wachowskis-matrix",
      "cin-park-bong",

    ],
    books: [
      // === ERA 1: PRE-CINEMA, SILENT ILLUSION & MONTAGE (8) ===
      {
        id: "cin-muybridge-marey",
        title: "The Horse in Motion & Chronophotography",
        author: "Eadweard Muybridge & Étienne-Jules Marey",
        year: "1878 / 1882",
        era: "cin-silent",
        universalEra: "radical-19c",
        tradition: "montage-form",
        tagline: "Slices continuous animal movement into sequential photographic frames, proving motion can be analyzed and replayed.",
        summary:
          "Muybridge's high-speed shutter banks and Marey's single-plate chronophotographic rifle laid the optical and mechanical foundation for motion pictures.",
        repliesTo: [],
      },
      {
        id: "cin-lumiere",
        title: "Workers Leaving the Factory & Actualités",
        author: "Auguste & Louis Lumière",
        year: "1895",
        era: "cin-silent",
        universalEra: "radical-19c",
        tradition: "realism-auteur",
        tagline: "Turns the Cinématographe onto street life and arriving trains, founding documentary realism.",
        summary:
          "Projecting crisp 50-second slices of everyday reality before paying Parisian audiences, the Lumière brothers established cinema's observational impulse.",
        repliesTo: [
          {
            id: "cin-muybridge-marey",
            note: "Advances sequential motion photography into projected public cinema.",
          },
    
    ],
      },
      {
        id: "cin-melies",
        title: "A Trip to the Moon (Le Voyage dans la Lune)",
        author: "Georges Méliès",
        year: "1902",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "montage-form",
        tagline: "Replaces Lumière street observation with theatrical staging, stop-trick cuts, and painted fantasy.",
        summary:
          "A stage magician turned filmmaker, Méliès pioneered narrative spectacle, in-camera double exposures, and special effects.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Answers Lumière's documentary actualités with staged illusion and trick editing.",
          },
    
    ],
      },
      {
        id: "cin-griffith",
        title: "The Birth of a Nation & Intolerance",
        author: "D. W. Griffith",
        year: "1915 / 1916",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Synthesizes parallel editing, close-ups, and feature-length dramatic grammar—despite racist ideology in Birth of a Nation.",
        summary:
          "Griffith codified continuity cutting, cross-cutting suspense, and multi-plot epic structure, giving Hollywood its classical narrative toolkit.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Scales location spectacle into multi-reel narrative drama.",
          },
          {
            id: "cin-melies",
            note: "Breaks free from Méliès's static proscenium tableaux through mobile framing and close-ups.",
          },
    
    ],
      },
      {
        id: "cin-kuleshov-vertov",
        title: "The Kuleshov Effect & Man with a Movie Camera",
        author: "Lev Kuleshov & Dziga Vertov",
        year: "1918–1929",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "montage-form",
        tagline: "Demonstrates that meaning lives in the cut between shots, turning the camera into an all-seeing Kino-Eye.",
        summary:
          "Kuleshov proved viewers infer emotion from shot juxtaposition, while Vertov's rhythmic city symphony rejected scripted drama in favor of reflexive documentary.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Radically extends Lumière's unscripted actuality into rhythmic montage.",
          },
          {
            id: "cin-griffith",
            note: "Reinterprets Griffith's parallel cuts as a scientific laboratory of juxtaposition.",
          },
    
    ],
      },
      {
        id: "cin-eisenstein",
        title: "Battleship Potemkin & Film Form",
        author: "Sergei Eisenstein",
        year: "1925 / 1929",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "montage-form",
        tagline: "Turns editing into dialectical collision—metric, rhythmic, tonal, and intellectual montage.",
        summary:
          "Where Griffith blended shots invisibly, Eisenstein clashed opposing images together (Odessa Steps) to shock audiences into political and conceptual thought.",
        repliesTo: [
          {
            id: "cin-griffith",
            note: "Subverts Griffith's bourgeois continuity with dialectical collision.",
          },
          {
            id: "cin-kuleshov-vertov",
            note: "Systematizes Kuleshov's montage experiments into revolutionary epic cinema.",
          },
    
    ],
      },
      {
        id: "cin-murnau-lang",
        title: "Nosferatu, Sunrise & Metropolis",
        author: "F. W. Murnau & Fritz Lang",
        year: "1922 / 1927",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "German Expressionism externalizes dread, desire, and industrial modernity through chiaroscuro, architecture, and the unchained camera.",
        summary:
          "Murnau's moving camera and Lang's monumental dystopian sets proved mise-en-scène alone could carry psychological terror and mythic scale.",
        repliesTo: [
          {
            id: "cin-melies",
            note: "Elevates Méliès's trick fantasy into architectural Expressionism and dystopian SF.",
          },
          {
            id: "cin-griffith",
            note: "Counters American outdoor naturalism with studio chiaroscuro and subjective camera movement.",
          },
    
    ],
      },
      {
        id: "cin-chaplin-keaton",
        title: "The Gold Rush, The General & City Lights",
        author: "Charlie Chaplin & Buster Keaton",
        year: "1925 / 1926",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Perfects silent physical comedy as kinetic geometry, pathos, and industrial-age satire.",
        summary:
          "Chaplin's Tramp blended slapstick with Dickensian sentiment, while Keaton turned machines, locomotives, and long takes into deadpan spatial choreography.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Builds gag mechanics directly out of physical reality and real-time stunts.",
          },
          {
            id: "cin-griffith",
            note: "Adapts feature-length narrative pacing to comedic set-pieces.",
          },
    
    ],
      },

      {
        id: "cin-wiene-caligari",
        title: "The Cabinet of Dr. Caligari",
        author: "Robert Wiene",
        year: "1920",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Paints twisted Expressionist sets and an unreliable narrator to pioneer psychological horror cinema.",
        summary:
          "Rejecting outdoor naturalism, Caligari's jagged painted shadows externalized madness directly onto architecture and set design.",
        repliesTo: [
          {
            id: "cin-melies",
            note: "Turns Méliès's painted theatrical stagecraft into psychological Expressionist nightmare.",
          },
    
    ],
      },
      {
        id: "cin-flaherty-doc",
        title: "Nanook of the North",
        author: "Robert J. Flaherty",
        year: "1922",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Launches feature-length documentary filmmaking—while sparking a century-long debate over staged non-fiction.",
        summary:
          "Flaherty lived among Inuit communities to film daily survival, proving non-fiction could sustain dramatic feature arcs.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Expands Lumière's brief actualités into a feature-length human portrait.",
          },
    
    ],
      },
      {
        id: "cin-disney-fleischer",
        title: "Steamboat Willie, Snow White & Betty Boop",
        author: "Walt Disney & Max Fleischer",
        year: "1928 / 1937",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Turns cel animation into synchronized sound comedy, surreal rubber-hose jazz, and the first feature-length animated film.",
        summary:
          "Disney's multiplane camera and character acting codified classical full animation, while Fleischer's studio injected urban surrealism.",
        repliesTo: [
          {
            id: "cin-melies",
            note: "Frees Méliès's hand-drawn fantasy from physical sets through full cel animation.",
          },
          {
            id: "cin-chaplin-keaton",
            note: "Translates silent physical slapstick into elastic cartoon timing and squash-and-stretch.",
          },
    
    ],
      },
      {
        id: "cin-bunuel-dali",
        title: "Un Chien Andalou",
        author: "Luis Buñuel & Salvador Dalí",
        year: "1929",
        era: "cin-silent",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Attacks bourgeois logic with Surrealist dream-editing and shocking irrational juxtaposition.",
        summary:
          "Using Kuleshovian cuts to link unrelated desires and anxieties rather than plot, Buñuel and Dalí opened cinema to the unconscious.",
        repliesTo: [
          {
            id: "cin-eisenstein",
            note: "Subverts ideological montage into Surrealist dream-association.",
          },
          {
            id: "cin-murnau-lang",
            note: "Turns Expressionist dread toward Freudian irrationality.",
          },
    
    ],
      },

      // === ERA 2: SOUND, CLASSICAL STUDIO & POETIC REALISM (12) ===
      {
        id: "cin-renoir",
        title: "Grand Illusion & The Rules of the Game",
        author: "Jean Renoir",
        year: "1937 / 1939",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Uses deep staging, mobile long takes, and ensemble empathy to anatomize a collapsing European class order.",
        summary:
          "Rather than isolating stars in montage, Renoir kept entire rooms in simultaneous focus, letting social comedy darken into tragedy.",
        repliesTo: [
          {
            id: "cin-chaplin-keaton",
            note: "Shares Chaplin's humanist bittersweetness inside tragicomic ensemble farce.",
          },
          {
            id: "cin-eisenstein",
            note: "Favors fluid camera choreography and spatial continuity over jarring montage.",
          },
    
    ],
      },
      {
        id: "cin-ford-hawks",
        title: "Stagecoach, The Searchers & His Girl Friday",
        author: "John Ford & Howard Hawks",
        year: "1939 / 1940",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Codifies Classical Hollywood invisible editing, genre mythmaking, and overlapping screwball dialogue.",
        summary:
          "Ford turned Monument Valley into the American tragic frontier, while Hawks mastered rapid-fire professional camaraderie across comedy, noir, and westerns.",
        repliesTo: [
          {
            id: "cin-griffith",
            note: "Polishes Griffith's continuity grammar into effortless studio storytelling.",
          },
          {
            id: "cin-chaplin-keaton",
            note: "Translates silent physical timing into crisp screwball verbal rhythm.",
          },
    
    ],
      },
      {
        id: "cin-welles",
        title: "Citizen Kane",
        author: "Orson Welles",
        year: "1941",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Fuses deep-focus cinematography, low-angle ceilings, radio sound design, and fractured flashback structure.",
        summary:
          "With Gregg Toland's deep focus, Welles let foreground and background clash inside a single frame, reinventing how cinema tells an elusive biography.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Imports German Expressionist shadows and ceilings into the Hollywood studio.",
          },
          {
            id: "cin-renoir",
            note: "Pushes Renoir's deep-space staging to radical optical and sound extremes.",
          },
    
    ],
      },
      {
        id: "cin-film-noir",
        title: "Double Indemnity & Sunset Boulevard",
        author: "Billy Wilder & Film Noir",
        year: "1941–1950",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Crosses Weimar exile lighting with hardboiled voiceover to expose the cynical underside of American optimism.",
        summary:
          "Venetian-blind shadows, doomed antiheroes, and mordant narration turned post-war Hollywood crime melodrama into existential critique.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Transplants Weimar chiaroscuro and fatalism to Los Angeles.",
          },
          {
            id: "cin-welles",
            note: "Adopts Citizen Kane's flashback framing and acid cynicism.",
          },
    
    ],
      },
      {
        id: "cin-neorealism",
        title: "Rome, Open City & Bicycle Thieves",
        author: "Roberto Rossellini & Vittorio De Sica",
        year: "1945 / 1948",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Leaves bombed-out studios for real streets, non-professional actors, and everyday moral struggle.",
        summary:
          "Italian Neorealism stripped away glamour and tidy plot mechanics, proving postwar ruins and ordinary workers held immense tragic dignity.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Returns cinema to Lumière's street-level documentary immediacy.",
          },
          {
            id: "cin-renoir",
            note: "Extends Renoir's humanist naturalism onto postwar Italian streets.",
          },
    
    ],
      },
      {
        id: "cin-bazin",
        title: "What Is Cinema? (Ontology of the Photographic Image)",
        author: "André Bazin",
        year: "1945–1958",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "theory-digital",
        tagline: "Defends deep focus, the long take, and Neorealism against manipulative montage—cinema as 'mummified change.'",
        summary:
          "Co-founder of Cahiers du Cinéma, Bazin argued that ambiguity and spatial unity respect the viewer's freedom far more than Eisensteinian collision.",
        repliesTo: [
          {
            id: "cin-eisenstein",
            note: "Directly challenges Soviet montage theory with an ethics of spatial unity.",
          },
          {
            id: "cin-welles",
            note: "Celebrates Welles's deep focus as a democratic preservation of real space.",
          },
          {
            id: "cin-neorealism",
            note: "Theorizes Italian Neorealism as cinema's truest aesthetic vocation.",
          },
    
    ],
      },
      {
        id: "cin-ozu",
        title: "Late Spring & Tokyo Story",
        author: "Yasujirō Ozu",
        year: "1949 / 1953",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Anchors a tatami-mat low camera, 360-degree cuts, and pillow shots to evoke mono no aware—quiet transience in family life.",
        summary:
          "Defying Hollywood eyeline conventions without ever feeling aggressive, Ozu distilled generational separation into architectural stillness.",
        repliesTo: [
          {
            id: "cin-chaplin-keaton",
            note: "Absorbs silent American compositional rigor before forging a uniquely Japanese stillness.",
          },
          {
            id: "cin-neorealism",
            note: "Parallels Neorealism's focus on ordinary postwar families through austere formal restraint.",
          },
    
    ],
      },
      {
        id: "cin-kurosawa",
        title: "Rashomon & Seven Samurai",
        author: "Akira Kurosawa",
        year: "1950 / 1954",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Fuses Fordian kinetic action, Dostoevskian moral crisis, and multi-perspective narration.",
        summary:
          "Kurosawa's weather-drenched framing, wipe transitions, and ensemble combat choreography reshaped both Japanese cinema and global action storytelling.",
        repliesTo: [
          {
            id: "cin-ford-hawks",
            note: "Adapts John Ford's frontier composition and ensemble camaraderie to feudal Japan.",
          },
          {
            id: "cin-welles",
            note: "Parallels Citizen Kane's conflicting testimonies in Rashomon's fractured truth.",
          },
    
    ],
      },

      {
        id: "cin-universal-horror",
        title: "Dracula, Frankenstein & Bride of Frankenstein",
        author: "Tod Browning & James Whale",
        year: "1931 / 1935",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Imports German Expressionist lighting into Hollywood soundstages to create the enduring grammar of screen horror.",
        summary:
          "Karloff's tragic Monster and Lugosi's Dracula turned Universal Studios into the blueprint for monster cinema, camp irony, and gothic lighting.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Transplants Nosferatu's gothic shadows into Hollywood sound cinema.",
          },
          {
            id: "cin-wiene-caligari",
            note: "Brings Caligari's uncanny Expressionist sets into American studio horror.",
          },
    
    ],
      },
      {
        id: "cin-vigo-carne",
        title: "L'Atalante & Children of Paradise",
        author: "Jean Vigo & Marcel Carné",
        year: "1934 / 1945",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "French Poetic Realism fuses working-class street observation with lyrical fatalism and dreamlike romance.",
        summary:
          "Vigo's riverside barge poetry and Carné's theatrical Paris bridged interwar realism and the postwar French New Wave.",
        repliesTo: [
          {
            id: "cin-lumiere",
            note: "Roots romantic longing in real French barges, streets, and working-class cafés.",
          },
          {
            id: "cin-murnau-lang",
            note: "Blends atmospheric mist and shadowed lighting with naturalistic performance.",
          },
    
    ],
      },
      {
        id: "cin-powell-pressburger",
        title: "A Matter of Life and Death, Black Narcissus & The Red Shoes",
        author: "Michael Powell & Emeric Pressburger",
        year: "1946–1948",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Unleashes delirious Technicolor expressionism and operatic spectacle inside British studio filmmaking.",
        summary:
          "Working as 'The Archers,' Powell and Pressburger proved color cinematography could be feverish, psychological, and unapologetically romantic.",
        repliesTo: [
          {
            id: "cin-melies",
            note: "Revives Méliès's bold fantasy and theatrical color inside Technicolor.",
          },
          {
            id: "cin-welles",
            note: "Matches Citizen Kane's audacious camera tricks and sound-design invention.",
          },
    
    ],
      },
      {
        id: "cin-mizoguchi",
        title: "The Life of Oharu & Ugetsu",
        author: "Kenji Mizoguchi",
        year: "1952 / 1953",
        era: "cin-classical",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Uses gliding crane long takes ('one scene, one cut') to weave ghost-story lyricism with fierce sympathy for women.",
        summary:
          "Mizoguchi's fluid architectural camera movements captivated Cahiers du Cinéma critics as a supreme marriage of painting, theater, and film.",
        repliesTo: [
          {
            id: "cin-renoir",
            note: "Parallels Renoir's fluid long takes and spatial continuity.",
          },
          {
            id: "cin-ozu",
            note: "Contrasts Ozu's static tatami framing with gliding crane movement.",
          },
    
    ],
      },

      // === ERA 3: AUTEUR MODERNISM & GLOBAL ART CINEMA (12) ===
      {
        id: "cin-hitchcock",
        title: "Rear Window & Vertigo",
        author: "Alfred Hitchcock",
        year: "1954 / 1958",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Turns the thriller into pure cinema of voyeurism, subjective obsession, and Kuleshovian point-of-view.",
        summary:
          "Hitchcock elevated studio suspense into modernist reflection on watching, desire, and double identity, winning fierce admiration from French critics.",
        repliesTo: [
          {
            id: "cin-kuleshov-vertov",
            note: "Builds pure suspense from Kuleshov's shot-reaction-shot subjectivity.",
          },
          {
            id: "cin-film-noir",
            note: "Transforms noir paranoia into Technicolor psychological obsession.",
          },
    
    ],
      },
      {
        id: "cin-ray",
        title: "The Apu Trilogy (Pather Panchali)",
        author: "Satyajit Ray",
        year: "1955–1959",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Brings poetic Neorealism to rural Bengal, turning childhood wonder and poverty into lyrical world cinema.",
        summary:
          "Inspired by Bicycle Thieves and Renoir's The River, Ray captured India's transition from village to city with humanist delicacy.",
        repliesTo: [
          {
            id: "cin-renoir",
            note: "Learned naturalistic staging directly while assisting Renoir in Calcutta.",
          },
          {
            id: "cin-neorealism",
            note: "Adapts De Sica's non-professional realism to Bengali literature and landscape.",
          },
    
    ],
      },
      {
        id: "cin-bergman",
        title: "The Seventh Seal & Persona",
        author: "Ingmar Bergman",
        year: "1957 / 1966",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Turns the human face and austere Scandinavian light into a chamber drama of silence, God, and fractured identity.",
        summary:
          "Moving from medieval allegory to Persona's radical self-reflexive modernism, Bergman made psychological interiority cinema's core subject.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Inherits Nordic-Expressionist shadow play and existential allegory.",
          },
          {
            id: "cin-welles",
            note: "Matches Kane's expressive sound and stark monochrome contrast in chamber scale.",
          },
    
    ],
      },
      {
        id: "cin-truffaut-godard",
        title: "The 400 Blows, Breathless & Politique des Auteurs",
        author: "François Truffaut & Jean-Luc Godard",
        year: "1959 / 1960",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Takes lightweight cameras onto Paris streets with jump cuts, breaking studio rules to crown the director as author.",
        summary:
          "The French New Wave turned film criticism into filmmaking, blending Bazin's realism and Hitchcock's mastery with youthful, rule-breaking energy.",
        repliesTo: [
          {
            id: "cin-mizoguchi",
            note: "Godard and Rivette championed Mizoguchi's long takes in Cahiers du cinéma."
          },
          {
            id: "cin-vigo-carne",
            note: "Truffaut revered Vigo and quoted Zéro de conduite in The 400 Blows."
          },
          {
            id: "cin-bazin",
            note: "Cahiers critics put Bazin's theories into practice while honoring studio auteurs.",
          },
          {
            id: "cin-hitchcock",
            note: "Champions Hitchcock as a supreme auteur rather than a mere entertainer.",
          },
          {
            id: "cin-neorealism",
            note: "Shoots on real Paris streets with handheld immediacy.",
          },
    
    ],
      },
      {
        id: "cin-fellini-antonioni",
        title: "La Dolce Vita, 8½ & L'Avventura",
        author: "Federico Fellini & Michelangelo Antonioni",
        year: "1960 / 1963",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Replaces Neorealist poverty with postwar alienation, dreamlike memory, and unresolved mystery.",
        summary:
          "Fellini turned inward into baroque creative crisis (8½), while Antonioni emptied frames of plot to register architectural and emotional estrangement.",
        repliesTo: [
          {
            id: "cin-neorealism",
            note: "Grows out of Neorealism before pivoting from social want to spiritual alienation.",
          },
          {
            id: "cin-truffaut-godard",
            note: "Shares the 1960s modernist break from linear classical plotting.",
          },
    
    ],
      },
      {
        id: "cin-bresson-dreyer",
        title: "The Passion of Joan of Arc & Notes on the Cinematographer",
        author: "Carl Theodor Dreyer & Robert Bresson",
        year: "1928 / 1956–1966",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Strips away theatrical acting for 'transcendental style'—close-ups, non-actor 'models,' and spiritual austerity.",
        summary:
          "Dreyer's stark close-ups and Bresson's ascetic 'cinematography' (Pickpocket, Au Hasard Balthazar) sought grace through radical reduction.",
        repliesTo: [
          {
            id: "cin-bazin",
            note: "Embodies Bazin's spiritual realism pared down to pure gesture and sound.",
          },
          {
            id: "cin-ozu",
            note: "Parallels Ozu's anti-dramatic minimalism in pursuit of transcendent stillness.",
          },
    
    ],
      },
      {
        id: "cin-kim-ki-young",
        title: "The Housemaid (Hanyeo)",
        author: "Kim Ki-young",
        year: "1960",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "A maid hired for a new two-storey house takes the family apart, stair by stair.",
        summary: "Kim turned a news item into a feverish drama of class fear and desire. The film was restored in 2008 with the help of the World Cinema Foundation, after some reels had been lost.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            kind: "parallel",
            note: "Critics compare its staircases, shadows and exaggerated acting with German Expressionist film; direct influence is not documented here.",
            cross: false
          }
        ],
        repliesToExternal: [
          "A newspaper report from Gimcheon",
          "The new middle class of post-war Seoul"
        ]
      },
      {
        id: "cin-kubrick",
        title: "Dr. Strangelove & 2001: A Space Odyssey",
        author: "Stanley Kubrick",
        year: "1964 / 1968",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Combines icy geometric symmetry, classical music, and cosmic nonverbal montage to reinvent science fiction.",
        summary:
          "In 2001, Kubrick jumped four million years in a single match cut, proving studio-scale spectacle could operate as avant-garde philosophy.",
        repliesTo: [
          {
            id: "cin-welles",
            note: "Matches Kane's formal ambition, wide-angle distortion, and sardonic power critique.",
          },
          {
            id: "cin-eisenstein",
            note: "Executes cinema's boldest intellectual match cut from bone to orbiting satellite.",
          },
    
    ],
      },
      {
        id: "cin-leone",
        title: "The Good, the Bad and the Ugly & Once Upon a Time in the West",
        author: "Sergio Leone",
        year: "1964–1968",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Operatically stretches time through extreme close-ups, Morricone's score, and Kurosawa-via-Ford western myth.",
        summary:
          "Leone deconstructed the American Western from Italy, turning gunfights into ritualistic symphonies of eyes, sweat, and wide-screen landscape.",
        repliesTo: [
          {
            id: "cin-ford-hawks",
            note: "Deconstructs John Ford's Monument Valley mythology with European irony.",
          },
          {
            id: "cin-kurosawa",
            note: "Directly adapts Yojimbo's wandering antihero into A Fistful of Dollars.",
          },
    
    ],
      },

      {
        id: "cin-varda-demy",
        title: "Cléo from 5 to 7 & The Umbrellas of Cherbourg",
        author: "Agnès Varda & Jacques Demy",
        year: "1962 / 1964",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "The Left Bank New Wave blends real-time female subjectivity (Varda) with sung-through Technicolor bittersweetness (Demy).",
        summary:
          "Varda tracked ninety real-time minutes in Paris as a singer confronts mortality, while Demy turned everyday romance into operatic pastel musical.",
        repliesTo: [
          {
            id: "cin-truffaut-godard",
            note: "Expands the French New Wave with Left Bank formal play and female perspective.",
          },
          {
            id: "cin-powell-pressburger",
            note: "Demy revives The Archers' heightened Technicolor romanticism.",
          },
    
    ],
      },
      {
        id: "cin-direct-cinema",
        title: "Chronicle of a Summer, Don't Look Back & High School",
        author: "Jean Rouch, D. A. Pennebaker & Frederick Wiseman",
        year: "1960–1970",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Portable 16mm sync-sound cameras birth cinéma vérité's provocative interviews and observational institutional portraits.",
        summary:
          "Freed from heavy tripods, documentary filmmakers split between Rouch's participatory camera-as-catalyst and Wiseman's fly-on-the-wall restraint.",
        repliesTo: [
          {
            id: "cin-flaherty-doc",
            note: "Replaces staged silent non-fiction with portable sync-sound immediacy.",
          },
          {
            id: "cin-kuleshov-vertov",
            note: "Realizes Vertov's Kino-Eye mobile street ideal with lightweight 16mm gear.",
          },
    
    ],
      },
      {
        id: "cin-romero-horror",
        title: "Psycho & Night of the Living Dead",
        author: "Alfred Hitchcock & George A. Romero",
        year: "1960 / 1968",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Moves horror out of gothic castles into modern motels, suburban kitchens, and relentless social allegory.",
        summary:
          "Psycho killed its star forty minutes in, while Romero's indie zombie siege turned American racial and Cold War collapse into modern gore.",
        repliesTo: [
          {
            id: "cin-universal-horror",
            note: "Strips away gothic castles to bring horror into contemporary everyday spaces.",
          },
          {
            id: "cin-hitchcock",
            note: "Extends Hitchcock's ruthless audience shock into visceral indie survival.",
          },
    
    ],
      },
      {
        id: "cin-sembene-rocha",
        title: "Black God, White Devil (Cinema Novo) & Black Girl",
        author: "Glauber Rocha & Ousmane Sembène",
        year: "1964 / 1966",
        era: "cin-auteur",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Third Cinema rejects Hollywood polish—using 'an aesthetics of hunger' and African postcolonial voice to confront empire.",
        summary:
          "Rocha in Brazil and Sembène in Senegal turned the camera into an instrument of decolonization, myth, and sharp class critique.",
        repliesTo: [
          {
            id: "cin-neorealism",
            note: "Adapts Neorealism's street realism into anti-colonial Third Cinema.",
          },
          {
            id: "cin-ray",
            note: "Joins Ray in building autonomous non-Western national cinema voices.",
          },
    
    ],
      },

      // === ERA 4: NEW HOLLYWOOD, FILM THEORY & POETIC TIME (12) ===
      {
        id: "cin-coppola-scorsese",
        title: "The Godfather & Taxi Driver",
        author: "Francis Ford Coppola & Martin Scorsese",
        year: "1972 / 1976",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Merges European auteur angst and Neorealist grit with American crime epics to launch New Hollywood.",
        summary:
          "Coppola's shadowed operatic tragedy and Scorsese's feverish street-level alienation proved studio films could carry uncompromising personal vision.",
        repliesTo: [
          {
            id: "cin-film-noir",
            note: "Revives noir's doomed urban isolation in gritty 1970s New York.",
          },
          {
            id: "cin-truffaut-godard",
            note: "Brings French New Wave cinephilia and restless camera energy to America.",
          },
          {
            id: "cin-bresson-dreyer",
            note: "Taxi Driver directly channels Bresson's diary-keeping loner from Pickpocket.",
          },
    
    ],
      },
      {
        id: "cin-tarkovsky",
        title: "Solaris, Stalker & Sculpting in Time",
        author: "Andrei Tarkovsky",
        year: "1972 / 1979 / 1985",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Defines cinema as 'sculpting in time'—slow, tactile long takes of water, fire, and spiritual memory.",
        summary:
          "Rejecting both Soviet montage and Kubrick's coldness, Tarkovsky used unhurried duration to make inner conscience physically palpable.",
        repliesTo: [
          {
            id: "cin-eisenstein",
            note: "Rejects Eisenstein's montage-as-language in favor of unbroken temporal rhythm.",
          },
          {
            id: "cin-kubrick",
            note: "Answers 2001's sterile cosmic rationalism with earthy memory and guilt in Solaris.",
          },
          {
            id: "cin-bresson-dreyer",
            note: "Shares Bresson's pursuit of spiritual interiority through sensory restraint.",
          },
    
    ],
      },
      {
        id: "cin-akerman",
        title: "Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles",
        author: "Chantal Akerman",
        year: "1975",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Holds a locked camera on three days of domestic chores, making invisible women's labor monumental and explosive.",
        summary:
          "Akerman fused structuralist duration with feminist critique, proving real-time routine could build unbearable dramatic tension.",
        repliesTo: [
          {
            id: "cin-ozu",
            note: "Adopts Ozu's fixed, low, respectful framing for domestic space.",
          },
          {
            id: "cin-bresson-dreyer",
            note: "Turns Bresson's ritualized everyday gestures into structural duration.",
          },
    
    ],
      },
      {
        id: "cin-mulvey",
        title: "Visual Pleasure and Narrative Cinema",
        author: "Laura Mulvey",
        year: "1975",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "theory-digital",
        tagline: "Coins 'the male gaze,' using psychoanalysis to dissect how classical Hollywood structures camera, character, and spectator desire.",
        summary:
          "Mulvey's landmark essay transformed film studies, showing how shot-reverse-shot and star framing encode power and gender.",
        repliesTo: [
          {
            id: "cin-hitchcock",
            note: "Uses Rear Window and Vertigo as prime exhibits of voyeuristic scopophilia.",
          },
          {
            id: "cin-akerman",
            note: "Parallels Akerman's practical feminist counter-cinema against Hollywood pleasure.",
          },
    
    ],
      },
      {
        id: "cin-spielberg-lucas",
        title: "Jaws & Star Wars",
        author: "Steven Spielberg & George Lucas",
        year: "1975 / 1977",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Invents the modern summer blockbuster—high-concept myth, orchestral sweep, and global merchandising.",
        summary:
          "Drawing on serials, Kurosawa, and Joseph Campbell, Spielberg and Lucas shifted Hollywood's center of gravity from gritty auteur dramas to mythic spectacle.",
        repliesTo: [
          {
            id: "cin-kurosawa",
            note: "Lucas models Star Wars's Jedi and peasants directly on The Hidden Fortress.",
          },
          {
            id: "cin-hitchcock",
            note: "Spielberg adapts Hitchcockian suspense mechanics to Jaws's unseen monster.",
          },
          {
            id: "cin-coppola-scorsese",
            note: "Reverses New Hollywood's bleak antiheroes into crowd-pleasing mythic adventure.",
          },
    
    ],
      },
      {
        id: "cin-scott-bladerunner",
        title: "Alien & Blade Runner",
        author: "Ridley Scott",
        year: "1979 / 1982",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Replaces sterile white-plastic futurism with 'used future' industrial grime and neon cyberpunk noir.",
        summary:
          "Blade Runner's rain-slicked Los Angeles, Vangelis synths, and Syd Mead architecture defined the visual grammar of science-fiction cinema for decades.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Reimagines Metropolis's vertical megacity as decaying multicultural cyberpunk.",
          },
          {
            id: "cin-film-noir",
            note: "Transplants classic hardboiled detective tropes onto replicant existentialism.",
          },
          {
            id: "cin-kubrick",
            note: "Answers 2001's clean white space stations with blue-collar industrial grime.",
          },
    
    ],
      },
      {
        id: "cin-deleuze-cinema",
        title: "Cinema 1: The Movement-Image & Cinema 2: The Time-Image",
        author: "Gilles Deleuze",
        year: "1983 / 1985",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "theory-digital",
        tagline: "Treats great directors as philosophers who think directly in movement-images (prewar) and time-images (postwar).",
        summary:
          "Building on Bergson, Deleuze mapped how World War II shattered action-driven cinema and birthed direct images of pure time in Neorealism, Ozu, and Welles.",
        repliesTo: [
          {
            id: "cin-bazin",
            note: "Reconstructs Bazin's Neorealist break as a philosophical shift from movement to time.",
          },
          {
            id: "cin-ozu",
            note: "Treats Ozu's still spaces as the earliest pure optical and sound time-images.",
          },
          {
            id: "cin-tarkovsky",
            note: "Aligns Cinema 2's crystal-image of time with Tarkovsky's duration.",
          },
    
    ],
      },
      {
        id: "cin-lynch",
        title: "Eraserhead, Blue Velvet & Mulholland Drive",
        author: "David Lynch",
        year: "1977 / 1986 / 2001",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "Treats cinema as waking dream, exposing industrial dread and surreal desire beneath postcard Americana.",
        summary:
          "Using uncanny soundscapes and split identities, Lynch proved mainstream-adjacent narrative could run on subconscious dream logic rather than plot resolution.",
        repliesTo: [
          {
            id: "cin-bunuel-dali",
            kind: "parallel",
            note: "Lynch's dream logic is often compared with the Surrealist film."
          },
          {
            id: "cin-hitchcock",
            note: "Pushes Vertigo's doubled-identity obsession into full surrealist nightmare.",
          },
          {
            id: "cin-film-noir",
            note: "Turns Sunset Boulevard's Hollywood myth into hallucinatory identity split.",
          },
          {
            id: "cin-kubrick",
            note: "Shares Kubrick's uncanny dread and meticulous sound design.",
          },
    
    ],
      },

      {
        id: "cin-king-hu-bruce-lee",
        title: "A Touch of Zen & Enter the Dragon",
        author: "King Hu & Bruce Lee",
        year: "1971 / 1973",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Reinvented kinetic martial-arts editing—bamboo-forest wuxia ballet (King Hu) and real-time physical fury (Bruce Lee).",
        summary:
          "King Hu used trampoline-assisted poise and split-second cuts as rhythmic poetry, while Bruce Lee made martial choreography a global pop language.",
        repliesTo: [
          {
            id: "cin-kurosawa",
            note: "Channels Kurosawa's weather-swept swordplay into Chinese wuxia and kung fu.",
          },
          {
            id: "cin-eisenstein",
            note: "King Hu cuts airborne combat on Eisensteinian rhythmic beats.",
          },
    
    ],
      },
      {
        id: "cin-cassavetes-altman",
        title: "A Woman Under the Influence & Nashville",
        author: "John Cassavetes & Robert Altman",
        year: "1970–1975",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Pushes American realism into raw actor-led improvisation (Cassavetes) and overlapping multi-track ensemble tapestries (Altman).",
        summary:
          "Working outside and against studio scripts, Cassavetes's handheld emotional close-ups and Altman's multi-mic zoom lenses redefined indie naturalism.",
        repliesTo: [
          {
            id: "cin-renoir",
            note: "Altman's overlapping ensembles directly update Renoir's deep social canvases.",
          },
          {
            id: "cin-direct-cinema",
            note: "Imports documentary's unscripted spontaneity and overlapping sound into fiction.",
          },
    
    ],
      },
      {
        id: "cin-herzog-fassbinder",
        title: "Aguirre, the Wrath of God & Ali: Fear Eats the Soul",
        author: "Werner Herzog & Rainer Werner Fassbinder",
        year: "1972 / 1974",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "modernist-art",
        tagline: "New German Cinema confronts postwar silence with ecstatic jungle madness (Herzog) and Sirkian melodrama (Fassbinder).",
        summary:
          "Herzog chased 'ecstatic truth' in extreme locations, while Fassbinder used stylized framing to expose everyday German prejudice and loneliness.",
        repliesTo: [
          {
            id: "cin-murnau-lang",
            note: "Reclaims German Expressionism's visionary scale after decades of postwar silence.",
          },
          {
            id: "cin-truffaut-godard",
            note: "Mirrors the French New Wave's youthful auteur break with studio tradition.",
          },
    
    ],
      },
      {
        id: "cin-carpenter-cronenberg",
        title: "Halloween, The Thing & Videodrome",
        author: "John Carpenter & David Cronenberg",
        year: "1978 / 1982–1983",
        era: "cin-newhollywood",
        universalEra: "twentieth-century",
        tradition: "hollywood-genre",
        tagline: "Turns Steadicam suburban stalking (Carpenter) and practical-effects 'body horror' (Cronenberg) into media-age philosophy.",
        summary:
          "Carpenter's minimal synth dread and Cronenberg's mutating 'new flesh' proved low-budget horror could dissect television, contagion, and embodiment.",
        repliesTo: [
          {
            id: "cin-romero-horror",
            note: "Evolves Romero's social-allegory horror into suburban slasher and body-horror.",
          },
          {
            id: "cin-scott-bladerunner",
            note: "Shares early-1980s tactile practical effects and technophobic paranoia.",
          },
    
    ],
      },

      // === ERA 5: ANIME, EAST ASIAN NEW WAVES & POSTMODERN CINEMA (12) ===
      {
        id: "cin-miyazaki",
        title: "Nausicaä, My Neighbor Totoro & Spirited Away",
        author: "Hayao Miyazaki",
        year: "1984 / 1988 / 2001",
        era: "cin-anime-global",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Elevates hand-drawn cel animation into ecological myth, kinetic flight, and quiet 'ma' (breathing space).",
        summary:
          "Studio Ghibli proved animation was not a children's genre but a full visual medium capable of nuance, moral ambiguity, and tactile wonder.",
        repliesTo: [
          {
            id: "cin-ozu",
            note: "Carries Ozu's quiet pauses (ma) into animated gesture and atmosphere.",
          },
          {
            id: "cin-kurosawa",
            note: "Matches Kurosawa's kinetic wind, weather, and humanist moral scale.",
          },
    
    ],
      },
      {
        id: "cin-otomo",
        title: "Akira",
        author: "Katsuhiro Ōtomo",
        year: "1988",
        era: "cin-anime-global",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Unleashes unprecedented cel-animated scale, light trails, and nuclear-trauma cyberpunk onto global cinema.",
        summary:
          "Akira's 24-fps architectural destruction and Neo-Tokyo dystopia shattered Western assumptions about animation and catalyzed global cyberpunk.",
        repliesTo: [
          {
            id: "cin-scott-bladerunner",
            note: "Answers Blade Runner's neon sprawl with Tokyo postwar trauma and psychic mutation.",
          },
          {
            id: "cin-miyazaki",
            note: "Shares Nausicaä's apocalyptic ecological scale in harsher urban cyberpunk.",
          },
    
    ],
      },
      {
        id: "cin-kiarostami",
        title: "Close-Up & Taste of Cherry",
        author: "Abbas Kiarostami",
        year: "1990 / 1997",
        era: "cin-anime-global",
        universalEra: "twentieth-century",
        tradition: "realism-auteur",
        tagline: "Blurs documentary and fiction inside Iranian car-window conversations, revealing how cinema makes reality visible.",
        summary:
          "Kiarostami turned censorship constraints into poetic minimalism, using real people playing themselves to question where performance ends.",
        repliesTo: [
          {
            id: "cin-neorealism",
            note: "Renews Italian Neorealism's street-level humanism in post-revolutionary Iran.",
          },
          {
            id: "cin-ray",
            note: "Echoes Ray's child-centered humanist gaze and poetic restraint.",
          },
    
    ],
      },
      {
        id: "cin-tarantino",
        title: "Reservoir Dogs & Pulp Fiction",
        author: "Quentin Tarantino",
        year: "1992 / 1994",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Remixes B-movie pulp, Hong Kong gunplay, and French New Wave nonlinear banter into postmodern video-store cinema.",
        summary:
          "Tarantino's fractured chronology and pop-culture dialogue showed 1990s indie film could feel simultaneously hyper-literate and visceral.",
        repliesTo: [
          {
            id: "cin-truffaut-godard",
            note: "Channels Godard's playful gangster quotation and structural rule-breaking.",
          },
          {
            id: "cin-leone",
            note: "Borrows Leone's drawn-out Mexican standoffs and operatic score cues.",
          },
    
    ],
      },
      {
        id: "cin-im-kwon-taek",
        title: "Sopyonje (Seopyeonje)",
        author: "Im Kwon-taek",
        year: "1993",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "A pansori singer blinds his daughter so that sorrow will deepen her voice.",
        summary: "Based on stories by Yi Cheong-jun, the film was the first Korean film to draw more than a million viewers in Seoul and revived interest in pansori. Critics debate its idea of han, a sorrow taken as national character.",
        repliesTo: [
          {
            id: "cin-ozu",
            kind: "parallel",
            note: "Its long takes and framing of landscape are often set beside classical Asian cinema; no direct debt is claimed here.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The pansori tradition and Yi Cheong-jun's stories"
        ]
      },
      {
        id: "cin-wong-kar-wai",
        title: "Chungking Express & In the Mood for Love",
        author: "Wong Kar-wai",
        year: "1994 / 2000",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "Turns step-printed neon blur, clocks, and missed encounters into aching poetry of urban time and memory.",
        summary:
          "Working with cinematographer Christopher Doyle, Wong made Hong Kong's transitional anxiety feel sensual, musical, and elegiac.",
        repliesTo: [
          {
            id: "cin-truffaut-godard",
            note: "Updates Breathless's kinetic handheld urban romance for 1990s Hong Kong.",
          },
          {
            id: "cin-fellini-antonioni",
            note: "Inherits Antonioni's atmospheric alienation and unspoken longing.",
          },
    
    ],
      },
      {
        id: "cin-pixar",
        title: "Toy Story",
        author: "Pixar Animation Studios",
        year: "1995",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Launches feature-length 3D computer animation, wedding classical Hollywood story craft to digital rendering.",
        summary:
          "Toy Story proved CGI could carry genuine emotional warmth and character comedy, inaugurating the digital animation industry.",
        repliesTo: [
          {
            id: "cin-spielberg-lucas",
            note: "Applies classic three-act blockbuster heart to wholly digital imagery.",
          },
          {
            id: "cin-miyazaki",
            note: "Respects Ghibli's character-driven warmth while shifting from cel to 3D CGI.",
          },
    
    ],
      },
      {
        id: "cin-wachowskis-matrix",
        title: "The Matrix",
        author: "The Wachowskis",
        year: "1999",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Fuses Hong Kong wire-fu, anime cybernetics, and Baudrillardian simulation into bullet-time virtual cinema.",
        summary:
          "The Matrix turned digital compositing ('bullet time') into a philosophical metaphor for simulated reality and bodily liberation.",
        repliesTo: [
          {
            id: "cin-scott-bladerunner",
            note: "Extends cyberpunk paranoia into full virtual simulation.",
          },
          {
            id: "cin-otomo",
            note: "Draws kinetic framing and cybernetic dread directly from Akira and 1990s anime.",
          },
    
    ],
      },
      {
        id: "cin-satoshi-kon",
        title: "Perfect Blue, Millennium Actress & Paprika",
        author: "Satoshi Kon",
        year: "1997 / 2006",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "Uses seamless match-cut editing to collapse memory, performance, media, and dream into one continuous frame.",
        summary:
          "Kon exploited animation's freedom from physical cameras to make psychological dissolves feel effortless, influencing live-action directors worldwide.",
        repliesTo: [
          {
            id: "cin-hitchcock",
            note: "Updates Hitchcockian doubling and voyeurism for idol culture and media.",
          },
          {
            id: "cin-lynch",
            note: "Translates Lynchian identity collapse into razor-sharp animated match cuts.",
          },
          {
            id: "cin-otomo",
            note: "Emerged from Ōtomo's circle to turn anime inward toward psychology.",
          },
    
    ],
      },

      {
        id: "cin-john-woo-jackie",
        title: "Police Story & The Killer",
        author: "Jackie Chan & John Woo",
        year: "1985 / 1989",
        era: "cin-anime-global",
        universalEra: "twentieth-century",
        tradition: "world-anime",
        tagline: "Fuses silent-era stunt comedy (Jackie Chan) and slow-motion 'heroic bloodshed' ballet (John Woo) in Hong Kong cinema.",
        summary:
          "Chan risked real bones in continuous wide shots while Woo turned two-handed gunplay into operatic brotherhood melodrama, transforming Western action.",
        repliesTo: [
          {
            id: "cin-chaplin-keaton",
            note: "Jackie Chan explicitly revives Buster Keaton's real-time physical stunt comedy.",
          },
          {
            id: "cin-king-hu-bruce-lee",
            note: "Builds on Hong Kong martial choreography for modern urban action.",
          },
    
    ],
      },
      {
        id: "cin-edward-yang-hou",
        title: "A City of Sadness, A Brighter Summer Day & Yi Yi",
        author: "Hou Hsiao-hsien & Edward Yang",
        year: "1989 / 1991 / 2000",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "Taiwan New Cinema captures modernizing history through patient long-shot tableaux and glass-reflected urban architecture.",
        summary:
          "Hou's historical stillness and Yang's multi-generational Taipei symphonies created some of world cinema's richest portraits of family and memory.",
        repliesTo: [
          {
            id: "cin-ozu",
            note: "Inherits Ozu's unhurried architectural framing and bittersweet family patience.",
          },
          {
            id: "cin-fellini-antonioni",
            note: "Yang shares Antonioni's architectural framing of modern urban isolation.",
          },
    
    ],
      },
      {
        id: "cin-kieslowski-haneke",
        title: "Three Colors & Funny Games",
        author: "Krzysztof Kieślowski & Michael Haneke",
        year: "1988–1994 / 1997",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "modernist-art",
        tagline: "Pushes European art cinema to two moral poles: Kieślowski's luminous metaphysical grace vs. Haneke's clinical complicity critique.",
        summary:
          "Kieślowski traced chance and moral solidarity across Polish/French cycles, while Haneke forced viewers to confront their appetite for screen violence.",
        repliesTo: [
          {
            id: "cin-bergman",
            note: "Continues Bergman's austere moral and metaphysical interrogation.",
          },
          {
            id: "cin-bresson-dreyer",
            note: "Employs Bressonian precision to probe grace (Kieślowski) or guilt (Haneke).",
          },
    
    ],
      },
      {
        id: "cin-coens-pta",
        title: "Fargo, No Country for Old Men & There Will Be Blood",
        author: "Joel & Ethan Coen; Paul Thomas Anderson",
        year: "1996 / 2007",
        era: "cin-anime-global",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "Extends American auteurism into mythic regional satire and Kubrickian studies of greed and fate.",
        summary:
          "The Coens crossed noir irony with folkloric bleakness while Anderson scaled Altman-esque ensembles into monumental American character epics.",
        repliesTo: [
          {
            id: "cin-coppola-scorsese",
            note: "Sustains 1970s New Hollywood auteur ambition into the indie-studio era.",
          },
          {
            id: "cin-cassavetes-altman",
            note: "Anderson inherits Altman's sprawling ensemble rhythms and period naturalism.",
          },
    
    ],
      },

      // === ERA 6: DIGITAL SCALE, PRESTIGE AUTEURS & STREAMING ERA (12) ===
      {
        id: "cin-park-bong",
        title: "Oldboy & Parasite",
        author: "Park Chan-wook & Bong Joon-ho",
        year: "2003 / 2019",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "The Korean New Wave fuses Hitchcockian suspense, savage tonal shifts, and razor-sharp class architecture.",
        summary:
          "Parasite's staircase geometry and Oldboy's corridor tracking shot showed South Korean cinema could master genre thrills while indicting late-capitalist inequality.",
        repliesTo: [
          {
            id: "cin-kim-ki-young",
            note: "Bong has named The Housemaid as an inspiration for the vertical house of Parasite."
          },
          {
            id: "cin-hitchcock",
            note: "Bong explicitly channels Hitchcock's spatial suspense and dark irony.",
          },
          {
            id: "cin-renoir",
            note: "Parasite updates The Rules of the Game's upstairs-downstairs class satire.",
          },
          {
            id: "cin-tarantino",
            note: "Matches 1990s genre mashup bravura with sharper social critique.",
          },
    
    ],
      },
      {
        id: "cin-nolan",
        title: "Memento, Inception & Oppenheimer",
        author: "Christopher Nolan",
        year: "2000 / 2010 / 2023",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "Treats blockbuster IMAX cinema as a labyrinth of nested timelines, subjective memory, and practical physics.",
        summary:
          "Nolan bridged puzzle-box indie structure and massive studio spectacle while championing celluloid projection and theatrical sound.",
        repliesTo: [
          {
            id: "cin-kubrick",
            note: "Inherits Kubrick's cosmic scale, tactile miniatures, and clinical precision.",
          },
          {
            id: "cin-satoshi-kon",
            note: "Inception echoes Paprika's nested dream architecture and hallway physics.",
          },
    
    ],
      },
      {
        id: "cin-cuaron-villeneuve",
        title: "Children of Men, Arrival & Dune",
        author: "Alfonso Cuarón & Denis Villeneuve",
        year: "2006 / 2016–2024",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "Uses unbroken digital-assisted long takes and brutalist scale to ground speculative worlds in physical presence.",
        summary:
          "Cuarón's immersive camera choreography and Villeneuve's austere monumental framing proved high-budget sci-fi could retain Bazin-like spatial weight.",
        repliesTo: [
          {
            id: "cin-tarkovsky",
            note: "Brings Tarkovskian atmospheric patience and elegiac grief to Arrival and Blade Runner 2049.",
          },
          {
            id: "cin-scott-bladerunner",
            note: "Villeneuve directly extends Blade Runner's tactile industrial futurism.",
          },
    
    ],
      },
      {
        id: "cin-mcu-franchise",
        title: "The Marvel Cinematic Universe (Serialized IP Cinema)",
        author: "Kevin Feige & Marvel Studios",
        year: "2008–2019",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "Transforms cinema from standalone films into a 20+ movie interconnected comic-book television universe.",
        summary:
          "The MCU perfected global IP synergy and post-credits serialization, reshaping studio economics while sparking debates over whether franchise cinema displaces auteurs.",
        repliesTo: [
          {
            id: "cin-spielberg-lucas",
            note: "Scales the 1970s blockbuster trilogy into a permanent multi-film cinematic universe.",
          },
          {
            id: "cin-pixar",
            note: "Relies on pervasive CGI pipelines and digital pre-visualization.",
          },
    
    ],
      },
      {
        id: "cin-lee-chang-dong",
        title: "Poetry & Burning",
        author: "Lee Chang-dong",
        year: "2010 / 2018",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "An old woman learns to write a poem while hiding a crime; a young man suspects a murder he cannot prove.",
        summary: "Lee, a novelist and former minister of culture, builds slow moral puzzles about class, guilt and what can be known. Poetry won the prize for best screenplay at Cannes.",
        repliesTo: [
          {
            id: "cin-hitchcock",
            kind: "parallel",
            note: "Burning follows a man who shadows a suspect, as in Vertigo, and refuses the solution that the thriller promises.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Murakami Haruki's story 'Barn Burning', the source of Burning",
          "William Faulkner"
        ]
      },
      {
        id: "cin-gerwig-peele",
        title: "Get Out & Barbie",
        author: "Jordan Peele & Greta Gerwig",
        year: "2017 / 2023",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Subverts horror and commercial toy IP into sharp cultural satire capable of dominating the theatrical box office.",
        summary:
          "Peele weaponized horror tropes against liberal racial complacency, while Gerwig smuggled feminist and existential critique inside a billion-dollar Mattel spectacle.",
        repliesTo: [
          {
            id: "cin-hitchcock",
            note: "Peele pairs Hitchcockian dread with pointed social allegory.",
          },
          {
            id: "cin-mcu-franchise",
            note: "Answers IP homogenization by turning corporate IP into auteur satire.",
          },
    
    ],
      },
      {
        id: "cin-a24-daniels",
        title: "Moonlight & Everything Everywhere All at Once",
        author: "Barry Jenkins & Daniels (A24)",
        year: "2016 / 2022",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "realism-auteur",
        tagline: "Rebuilds mid-budget independent cinema through tactile intimacy and maximalist multiverse emotion.",
        summary:
          "A24's curation paired Jenkins's Wong Kar-wai-inflected lyricism with Daniels's hyper-edited internet-era family melodrama.",
        repliesTo: [
          {
            id: "cin-wong-kar-wai",
            note: "Moonlight and Everything Everywhere both explicitly draw on Wong Kar-wai's color and longing.",
          },
          {
            id: "cin-wachowskis-matrix",
            note: "Remixes Matrix-era multiverse martial arts into immigrant family therapy.",
          },
    
    ],
      },
      {
        id: "cin-wenders-slow",
        title: "Uncle Boonmee & Perfect Days",
        author: "Apichatpong Weerasethakul & Wim Wenders",
        year: "2010 / 2023",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "modernist-art",
        tagline: "Answers hyper-stimulated digital distraction with unhurried attention to light through leaves (komorebi), ghosts, and daily ritual.",
        summary:
          "Slow cinema—from Thailand's animist jungles to Wenders's Tokyo tribute to Ozu—treats patient looking as an antidote to algorithmic speed.",
        repliesTo: [
          {
            id: "cin-kiarostami",
            note: "Kiarostami's patient long takes became a reference for slow cinema."
          },
          {
            id: "cin-ozu",
            note: "Wenders's Perfect Days directly honors Ozu's Tokyo rhythm and quiet dignity.",
          },
          {
            id: "cin-tarkovsky",
            note: "Sustains Tarkovsky's spiritual duration against modern hyper-editing.",
          },
    
    ],
      },
      {
        id: "cin-streaming-ai",
        title: "Algorithmic Feeds, Vertical Video & AI Filmmaking",
        author: "Streaming Platforms & Generative Video",
        year: "2013–Present",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Dissolves the theatrical screen into recommendation algorithms, short-form vertical loops, and synthetic diffusion video.",
        summary:
          "As streaming platforms optimize stories for second-screen retention and generative models synthesize photorealistic shots from text, cinema's century-old photographic index faces its deepest transformation.",
        repliesTo: [
          {
            id: "cin-bazin",
            note: "Challenges Bazin's photographic indexicality with purely synthetic diffusion pixels.",
          },
          {
            id: "cin-mcu-franchise",
            note: "Extends data-driven franchise optimization into personalized algorithmic feeds.",
          },
          {
            id: "cin-wenders-slow",
            note: "Stands in direct tension with slow cinema's demand for undivided attention.",
          },
    
    ],
      },
      {
        id: "cin-malick",
        title: "The Thin Red Line & The Tree of Life",
        author: "Terrence Malick",
        year: "1998 / 2011",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "modernist-art",
        tagline: "Dissolves conventional dialogue into whispered voiceover, wide-angle Steadicam grace, and cosmic creation montage.",
        summary:
          "With Emmanuel Lubezki's natural-light camera, Malick turned war and suburban childhood into ecstatic philosophical poetry.",
        repliesTo: [
          {
            id: "cin-tarkovsky",
            note: "Shares Tarkovsky's lyrical nature imagery, memory fragments, and spiritual awe.",
          },
          {
            id: "cin-kubrick",
            note: "Pairs 2001-scale cosmic genesis with intimate domestic memory.",
          },
        ],
      },
      {
        id: "cin-miller-action",
        title: "Mad Max: Fury Road & John Wick",
        author: "George Miller & Chad Stahelski",
        year: "2014 / 2015",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "Rebels against shaky-cam chaos with center-framed clarity, practical stunts, and silent-cinema visual velocity.",
        summary:
          "Miller's desert chase and Stahelski's stuntman-led gun-fu restored legible wide-frame spatial geography to 21st-century action.",
        repliesTo: [
          {
            id: "cin-chaplin-keaton",
            note: "Fury Road explicitly treats high-speed vehicular stunts as silent-era visual comedy.",
          },
          {
            id: "cin-john-woo-jackie",
            note: "John Wick marries Jackie Chan's wide-frame clarity with John Woo's gun-fu ballet.",
          },
          {
            id: "cin-leone",
            note: "Channels Leone's widescreen mythic silence into kinetic chase cinema.",
          },
        ],
      },
      {
        id: "cin-spiderverse",
        title: "Spider-Man: Into the Spider-Verse",
        author: "Phil Lord, Chris Miller & Sony Pictures Imageworks",
        year: "2018 / 2023",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "world-anime",
        tagline: "Breaks Pixar's photoreal 3D hegemony by fusing stepped 'on twos' animation, halftone ink, and anime-style graphic impact.",
        summary:
          "Spider-Verse triggered an industry-wide stylistic renaissance—proving 3D CGI could look painterly, tactile, and comic-book expressive.",
        repliesTo: [
          {
            id: "cin-pixar",
            note: "Breaks away from Toy Story's smooth photoreal CGI monopoly with painterly stepped frames.",
          },
          {
            id: "cin-otomo",
            note: "Absorbs Japanese anime's expressive impact frames and stepped motion.",
          },
          {
            id: "cin-disney-fleischer",
            note: "Reclaims hand-drawn caricature energy inside modern 3D pipelines.",
          },
        ],
      },
      {
        id: "cin-sciamma-hamaguchi",
        title: "Portrait of a Lady on Fire & Drive My Car",
        author: "Céline Sciamma & Ryūsuke Hamaguchi",
        year: "2019 / 2021",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "realism-auteur",
        tagline: "Rebuilds contemporary romance and grief around reciprocal looking (Sciamma) and unhurried car-cabin listening (Hamaguchi).",
        summary:
          "Answering decades of objectifying framing, Sciamma staged egalitarian desire while Hamaguchi turned multilingual theater rehearsal into luminous emotional catharsis.",
        repliesTo: [
          {
            id: "cin-varda-demy",
            kind: "inheritance",
            note: "Sciamma has often acknowledged Varda."
          },
          {
            id: "cin-mulvey",
            note: "Portrait of a Lady on Fire answers Mulvey's 'male gaze' with a reciprocal female gaze.",
          },
          {
            id: "cin-edward-yang-hou",
            note: "Hamaguchi inherits Yang's patient three-hour ensemble listening.",
          },
          {
            id: "cin-ozu",
            note: "Shares Ozu's quiet emotional restraint and everyday ritual.",
          },
        ],
      },
      {
        id: "cin-squid-game",
        title: "Squid Game",
        author: "Hwang Dong-hyuk",
        year: "2021",
        era: "cin-contemporary",
        universalEra: "later",
        tradition: "hollywood-genre",
        tagline: "People in debt play children's games for money, and the losers are shot.",
        summary: "Hwang wrote the first script around 2008, when he was in debt himself. The series became Netflix's most watched at the time and set off a debate on whether it criticised or sold the spectacle.",
        repliesTo: [
          {
            id: "cin-park-bong",
            note: "Continues the Korean screen satire of class and debt known from Parasite, in the form of a serial.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Japanese survival-game stories such as Battle Royale, Liar Game and Kaiji"
        ]
      },
    ],
  });
})();

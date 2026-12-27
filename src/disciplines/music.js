(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "music",
    name: "Music & Sound",
    shortName: "Music",
    color: "#7c3aed",
    soft: "#ede9fe",
    subtitle:
      "How organized sound evolved from Pythagorean ratios, Vedic chant, and bronze bell ensembles through staff notation, polyphony, opera, symphonic architecture, jazz, studio tape, hip-hop sampling, and generative audio.",
    emptyIntro:
      "Pick any composer, theorist, performer, or studio innovation to trace how musical systems, genres, and technologies reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:music",
      progress: "ptree_progress_v1:music",
    },
    traditions: [
      { id: "acoustics-notation", label: "Acoustics, Theory & Notation", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "sacred-world-traditions", label: "Sacred, Court & Global Traditions", color: "#b45309", soft: "#fef3c7" },
      { id: "classical-symphonic", label: "Polyphony, Opera & Symphonic Canon", color: "#7c3aed", soft: "#ede9fe" },
      { id: "jazz-blues-soul", label: "Blues, Jazz, Gospel & Soul", color: "#0f766e", soft: "#ccfbf1" },
      { id: "rock-pop-hiphop", label: "Rock, Folk, Reggae & Hip-Hop", color: "#be123c", soft: "#ffe4e6" },
      { id: "electronic-screen-ai", label: "Studio, Electronic, Screen & Digital Sound", color: "#15803d", soft: "#dcfce7" },
    ],
    eras: [
      { id: "mus-antiquity-sacred", label: "Harmonic Ratios, Vedic Chant & Bronze Bells", period: "c. 1500 BC – 510 AD", universalEra: "antiquity-roots" },
      { id: "mus-medieval-polyphony", label: "Gregorian Chant, Staff Notation & Ars Nova", period: "590 – 1400", universalEra: "early-medieval" },
      { id: "mus-renaissance-baroque", label: "Polyphony, Opera & Baroque Counterpoint", period: "1490 – 1759", universalEra: "renaissance-reformation" },
      { id: "mus-classical-romantic", label: "Classical Form, Romanticism & Music Drama", period: "1760 – 1900", universalEra: "revolution-idealism" },
      { id: "mus-modernism-jazz", label: "Modernist Rupture, Blues & the Jazz Revolution", period: "1894 – 1964", universalEra: "twentieth-century" },
      { id: "mus-electric-studio", label: "Soul, Rock, Dub, Synth & Hip-Hop Origins", period: "1948 – 1986", universalEra: "twentieth-century" },
      { id: "mus-digital-global-ai", label: "Sampling, Club Architecture, Screen Scores & AI Audio", period: "1978 – Present", universalEra: "later" },
    ],
    corePath: [
      "mus-pythagoras",
      "mus-gregorian-chant",
      "mus-guido-darezzo",
      "mus-ars-nova-machaut",
      "mus-josquin-des-prez",
      "mus-monteverdi",
      "mus-bach",
      "mus-haydn",
      "mus-mozart",
      "mus-beethoven",
      "mus-wagner",
      "mus-debussy",
      "mus-stravinsky",
      "mus-louis-armstrong",
      "mus-miles-davis",
      "mus-schaeffer",
      "mus-beatles",
      "mus-james-brown",
      "mus-kraftwerk",
      "mus-kool-herc-flash",
      "mus-kondo-uematsu",
      "mus-daw-autotune",
      "mus-streaming-ai",
    ],
    books: [
      // === ERA 1: HARMONIC RATIOS, VEDIC CHANT & BRONZE BELLS (4) ===
      {
        id: "mus-sama-veda-natyasastra",
        title: "Sāma Veda Chant & Bharata Muni's Nāṭyaśāstra",
        author: "Vedic Chanters & Bharata Muni",
        year: "c. 1200 BC – 200 AD",
        era: "mus-antiquity-sacred",
        universalEra: "antiquity-roots",
        tradition: "sacred-world-traditions",
        tagline: "Codifies sacred melodic recitation, the 22 microtonal śrutis, rāga modal grammar, and tāla rhythmic cycles.",
        summary:
          "Moving from liturgical Vedic pitch-accents to Bharata Muni's encyclopedic treatise on drama and music, Indian antiquity built a rigorous theory of microtonal intervals, melodic mood (rasa), and cyclical rhythm.",
        repliesTo: [],
      },
      {
        id: "mus-bianzhong-guqin",
        title: "Zenghouyi Bianzhong Bronze Bells & Guqin Tablature",
        author: "Marquis Yi of Zeng Artisans & Chinese Literati",
        year: "c. 433 BC – 200 AD",
        era: "mus-antiquity-sacred",
        universalEra: "antiquity-roots",
        tradition: "sacred-world-traditions",
        tagline: "Casts a 65-bell dual-tone twelve-pitch court orchestra and develops fingerboard notation (jianzipu) for solo contemplation.",
        summary:
          "Excavated in Hubei, the Marquis Yi bell set proves ancient Chinese acoustics achieved twelve-tone chromaticism centuries before Europe, while the silk-stringed guqin elevated subtle timbre and silence into Confucian philosophy.",
        repliesTo: [],
      },
      {
        id: "mus-pythagoras",
        title: "Pythagorean Harmonics & the Monochord",
        author: "Pythagoras & the Pythagorean School",
        year: "c. 500 BC",
        era: "mus-antiquity-sacred",
        universalEra: "antiquity-roots",
        tradition: "acoustics-notation",
        tagline: "Discovers that octave (2:1), fifth (3:2), and fourth (4:3) consonances correspond to simple whole-number string ratios.",
        summary:
          "By dividing a vibrating monochord string, the Pythagoreans fused acoustics with cosmology—making musical proportion the mathematical model of cosmic order ('harmony of the spheres').",
        repliesTo: [],
      },
      {
        id: "mus-aristoxenus-boethius",
        title: "Elementa Harmonica & De Institutione Musica",
        author: "Aristoxenus of Tarentum & Boethius",
        year: "c. 320 BC / c. 510 AD",
        era: "mus-antiquity-sacred",
        universalEra: "classical-late",
        tradition: "acoustics-notation",
        tagline: "Debates ear-based perception versus pure number, then transmits Greek modal theory into the medieval Latin quadrivium.",
        summary:
          "Aristoxenus argued musical intervals must be judged by human hearing rather than arithmetic alone, while Boethius later synthesized Greek treatises into the textbook that ruled European music theory for a millennium.",
        repliesTo: [
          {
            id: "mus-pythagoras",
            note: "Aristoxenus challenges strict Pythagorean ratios with empirical listening; Boethius codifies Pythagorean-Greek theory for medieval Europe.",
          },
        ],
      },

      // === ERA 2: GREGORIAN CHANT, STAFF NOTATION & ARS NOVA (5) ===
      {
        id: "mus-gregorian-chant",
        title: "Gregorian Chant & the Carolingian Antiphonary",
        author: "Roman & Frankish Liturgical Cantors",
        year: "c. 590–850",
        era: "mus-medieval-polyphony",
        universalEra: "early-medieval",
        tradition: "sacred-world-traditions",
        tagline: "Standardizes monophonic Latin liturgical melody across Europe using eight church modes and early neumatic pitch cues.",
        summary:
          "Combining Roman cantors' melodies with Frankish imperial centralization, Gregorian chant created a shared Western melodic repertoire and the earliest European neume signs above text.",
        repliesTo: [
          {
            id: "mus-aristoxenus-boethius",
            note: "Adapts Boethian modal terminology to classify Christian liturgical melodies into the eight church modes.",
          },
        ],
      },
      {
        id: "mus-ziryab",
        title: "The Music School of Córdoba",
        author: "Ziryab (ʿAlī ibn Nāfiʿ)",
        year: "822 – 857",
        era: "mus-medieval-polyphony",
        universalEra: "early-medieval",
        tradition: "sacred-world-traditions",
        tagline: "A singer from Baghdad brings the music and manners of the East to al-Andalus.",
        summary: "Ziryab taught at the court of ʿAbd al-Raḥmān II. Later writers credit him with a fifth lute string, a singing method, and even with toothpaste and the order of courses at dinner; historians think much of this grew in the retelling.",
        repliesTo: [],
        repliesToExternal: [
          "The Baghdad court music of Isḥāq al-Mawṣilī"
        ]
      },
      {
        id: "mus-al-kindi-farabi",
        title: "Kitāb al-Mūsīqā al-Kabīr (The Great Book of Music)",
        author: "Al-Kindī & Al-Fārābī",
        year: "c. 850–950",
        era: "mus-medieval-polyphony",
        universalEra: "early-medieval",
        tradition: "acoustics-notation",
        tagline: "Unifies Greek harmonic geometry with Arabic oud fretting, maqām modal scales, and poetic rhythmic cycles (īqāʿ).",
        summary:
          "Al-Kindī introduced alphabetic notation for the oud and therapeutic music theory, while Al-Fārābī mapped acoustic physics and empirical performance practice across the Islamic Golden Age.",
        repliesTo: [
          {
            id: "mus-aristoxenus-boethius",
            note: "Translates and expands Aristoxenian empirical acoustics to analyze Arabic maqāmāt and oud intervals.",
          },
        ],
      },
      {
        id: "mus-guido-darezzo",
        title: "Micrologus, Four-Line Staff & Solfège",
        author: "Guido d'Arezzo",
        year: "c. 1025",
        era: "mus-medieval-polyphony",
        universalEra: "medieval",
        tradition: "acoustics-notation",
        tagline: "Invents diastematic staff notation and ut-re-mi-fa-sol-la sight-singing—separating musical transmission from sheer rote memory.",
        summary:
          "Before Guido, singers had to memorize thousands of chants by ear; placing neumes on fixed lines and spaces let any trained musician read an unfamiliar melody on sight.",
        repliesTo: [
          {
            id: "mus-gregorian-chant",
            note: "Replaces approximate memory-aid neumes with exact pitch placement on ruled staff lines.",
          },
        ],
      },
      {
        id: "mus-hildegard-notre-dame",
        title: "Ordo Virtutum & Notre-Dame Organum",
        author: "Hildegard von Bingen, Léonin & Pérotin",
        year: "c. 1150–1200",
        era: "mus-medieval-polyphony",
        universalEra: "medieval",
        tradition: "classical-symphonic",
        tagline: "Expands chant into soaring solo drama and four-voice rhythmic polyphony anchored by modal rhythmic patterns.",
        summary:
          "Hildegard pushed monophonic expression beyond standard modal bounds, while Paris's Notre-Dame school stacked independent rhythmic voices above sustained chant tenors.",
        repliesTo: [
          {
            id: "mus-guido-darezzo",
            note: "Uses staff notation to coordinate multi-voice counterpoint and measured rhythmic modes.",
          },
          {
            id: "mus-gregorian-chant",
            note: "Builds elaborate polyphonic cathedral architecture directly atop foundational Gregorian chant lines.",
          },
        ],
      },
      {
        id: "mus-ars-nova-machaut",
        title: "Ars Nova & Messe de Nostre Dame",
        author: "Philippe de Vitry & Guillaume de Machaut",
        year: "c. 1320–1365",
        era: "mus-medieval-polyphony",
        universalEra: "medieval",
        tradition: "classical-symphonic",
        tagline: "Legalizes duple rhythm and syncopation in mensural notation, producing the first unified four-voice polyphonic Mass cycle.",
        summary:
          "Philippe de Vitry's Ars Nova treatise broke church rhythmic orthodoxy by allowing imperfect (duple) divisions, empowering Machaut to weave isorhythmic architectural symmetry across an entire Mass.",
        repliesTo: [
          {
            id: "mus-hildegard-notre-dame",
            note: "Transforms Notre-Dame's modal rhythms into flexible mensural notation capable of syncopation and secular polyphony.",
          },
          {
            id: "mus-guido-darezzo",
            note: "Adds precise rhythmic duration shapes to Guido's exact pitch staff.",
          },
        ],
      },

      // === ERA 3: POLYPHONY, OPERA & BAROQUE COUNTERPOINT (8) ===
      {
        id: "mus-josquin-des-prez",
        title: "Ave Maria ... Virgo Serena & Imitative Motets",
        author: "Josquin des Prez",
        year: "c. 1490–1521",
        era: "mus-renaissance-baroque",
        universalEra: "renaissance-reformation",
        tradition: "classical-symphonic",
        tagline: "Masters Renaissance imitative counterpoint and text expression, aided by Ottaviano Petrucci's first printed polyphony.",
        summary:
          "Passing melodic motifs seamlessly across four equal voices and matching harmony to Latin emotion, Josquin became the first European composer elevated to canonical genius through movable-type music printing.",
        repliesTo: [
          {
            id: "mus-ars-nova-machaut",
            note: "Replaces medieval stratified voice layers with smooth, egalitarian four-voice imitation.",
          },
        ],
      },
      {
        id: "mus-akhak-gwebeom",
        title: "Akhak gwebeom (Canon of Music, 樂學軌範)",
        author: "Seong Hyeon and others",
        year: "1493",
        era: "mus-renaissance-baroque",
        universalEra: "renaissance-reformation",
        tradition: "acoustics-notation",
        tagline: "The Joseon court writes down its instruments, tunings, dances and costumes, with pictures.",
        summary: "The nine-volume guide covers Chinese ritual music, Chinese banquet music and native Korean music. After the wars of the 1590s it made it possible to rebuild the court instruments.",
        repliesTo: [
          {
            id: "mus-bianzhong-guqin",
            note: "Builds on the Chinese system of twelve pitches and tuned bells, revised under King Sejong by Park Yeon.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Chen Yang's Book of Music (Yueshu, 1101)"
        ]
      },
      {
        id: "mus-palestrina",
        title: "Missa Papae Marcelli",
        author: "Giovanni Pierluigi da Palestrina",
        year: "1562",
        era: "mus-renaissance-baroque",
        universalEra: "renaissance-reformation",
        tradition: "classical-symphonic",
        tagline: "Balances crystalline vocal counterpoint with intelligible sacred text, becoming the gold standard of species counterpoint.",
        summary:
          "Answering Counter-Reformation fears that dense polyphony obscured liturgy, Palestrina perfected smooth voice-leading and controlled dissonance—a style later codified by Fux to train Mozart and Beethoven.",
        repliesTo: [
          {
            id: "mus-josquin-des-prez",
            note: "Refines Josquin's imitative polyphony into transparent, syllabically clear liturgical harmony.",
          },
        ],
      },
      {
        id: "mus-zarlino-temperament",
        title: "Le Istitutioni Harmoniche & Twelve-Tone Equal Temperament",
        author: "Gioseffo Zarlino & Zhu Zaiyu",
        year: "1558 / 1584",
        era: "mus-renaissance-baroque",
        universalEra: "renaissance-reformation",
        tradition: "acoustics-notation",
        tagline: "Establishes major/minor triadic duality in Venice while Ming prince Zhu Zaiyu solves the 2^(1/12) equal-temperament equation.",
        summary:
          "Zarlino legitimized thirds and sixths as natural consonances via the senario, while independently in China Zhu Zaiyu computed the exact twelfth-root-of-two ratios needed to modulate freely across all twelve keys.",
        repliesTo: [
          {
            id: "mus-pythagoras",
            note: "Revises Pythagorean limits by admitting pure thirds (5:4) and solving the Pythagorean comma via equal temperament.",
          },
          {
            id: "mus-bianzhong-guqin",
            note: "Zhu Zaiyu builds upon two millennia of Chinese pitch-pipe and bell tuning theory to derive exact equal temperament.",
          },
          {
            id: "mus-josquin-des-prez",
            note: "Zarlino codifies the triadic harmonic practice pioneered by Renaissance polyphonists.",
          },
        ],
      },
      {
        id: "mus-monteverdi",
        title: "L'Orfeo & Vespro della Beata Vergine",
        author: "Claudio Monteverdi",
        year: "1607–1610",
        era: "mus-renaissance-baroque",
        universalEra: "early-modern",
        tradition: "classical-symphonic",
        tagline: "Launches opera as a major art form—championing seconda pratica where dramatic passion commands dissonance and basso continuo.",
        summary:
          "Fusing Florentine recitative with orchestral color, aria, and chorus in Mantua, Monteverdi shifted Western music from balanced Renaissance polyphony to expressive Baroque drama.",
        repliesTo: [
          {
            id: "mus-palestrina",
            note: "Contrasts prima pratica's strict Palestrina counterpoint with seconda pratica, letting text emotion override textbook rules.",
          },
          {
            id: "mus-zarlino-temperament",
            note: "Answers theorist Artusi by arguing expressive dissonance serves human rhetoric over abstract number.",
          },
        ],
      },
      {
        id: "mus-rameau",
        title: "Traité de l'harmonie (Treatise on Harmony)",
        author: "Jean-Philippe Rameau",
        year: "1722",
        era: "mus-renaissance-baroque",
        universalEra: "early-modern",
        tradition: "acoustics-notation",
        tagline: "Founds modern tonal harmony—introducing chord inversions, the fundamental bass, and functional tonic-dominant progression.",
        summary:
          "Instead of viewing music solely as horizontal voice lines, Rameau proved chords have unified roots and directional gravity, giving Western music its analytical harmonic grammar.",
        repliesTo: [
          {
            id: "mus-zarlino-temperament",
            note: "Derives triadic chord inversions and fundamental bass progression from acoustic resonance.",
          },
          {
            id: "mus-monteverdi",
            note: "Systematizes the figured-bass practice that powered Baroque opera and continuo accompaniment.",
          },
        ],
      },
      {
        id: "mus-vivaldi",
        title: "The Four Seasons & L'estro armonico",
        author: "Antonio Vivaldi",
        year: "1711–1725",
        era: "mus-renaissance-baroque",
        universalEra: "early-modern",
        tradition: "classical-symphonic",
        tagline: "Codifies the three-movement solo concerto, ritornello form, and vivid programmatic string virtuosity.",
        summary:
          "Writing for the Ospedale della Pietà's all-female orchestra in Venice, Vivaldi turned solo-versus-ensemble contrast into a kinetic engine that Bach eagerly transcribed and studied.",
        repliesTo: [
          {
            id: "mus-monteverdi",
            note: "Transfers Italian operatic drama and solo virtuosity into pure instrumental concerto architecture.",
          },
        ],
      },
      {
        id: "mus-bach",
        title: "The Well-Tempered Clavier & Mass in B Minor",
        author: "Johann Sebastian Bach",
        year: "1722–1749",
        era: "mus-renaissance-baroque",
        universalEra: "early-modern",
        tradition: "classical-symphonic",
        tagline: "Unites polyphonic fugue and tonal harmony across all 24 major and minor keys, crowning the Baroque contrapuntal ideal.",
        summary:
          "Synthesizing Italian concerto drive, French dance suites, and Lutheran chorales, Bach proved that strict fugal counterpoint and expressive functional harmony could reinforce each other endlessly.",
        repliesTo: [
          {
            id: "mus-vivaldi",
            note: "Absorbs Vivaldi's ritornello energy and concerto clarity into German keyboard and orchestral works.",
          },
          {
            id: "mus-zarlino-temperament",
            note: "Demonstrates circular keyboard temperament by composing preludes and fugues in every single key.",
          },
          {
            id: "mus-palestrina",
            note: "Carries Renaissance vocal counterpoint forward into tonal Baroque fugue and sacred Mass settings.",
          },
        ],
      },
      {
        id: "mus-handel",
        title: "Messiah & Italian Opera Seria",
        author: "George Frideric Handel",
        year: "1724–1741",
        era: "mus-renaissance-baroque",
        universalEra: "early-modern",
        tradition: "classical-symphonic",
        tagline: "Pioneers public commercial concert culture through sweeping English oratorio choruses and star-driven London opera.",
        summary:
          "Leaving court patronage for London's ticket-buying public, Handel fused Italian vocal theatricality with monumental English choral grandeur in Messiah and Israel in Egypt.",
        repliesTo: [
          {
            id: "mus-monteverdi",
            note: "Expands Baroque opera into large-scale commercial London theater and dramatic English oratorio.",
          },
          {
            id: "mus-rameau",
            note: "Deploys bold diatonic chordal architecture for massive civic chorus impact.",
          },
        ],
      },

      // === ERA 4: CLASSICAL FORM, ROMANTICISM & MUSIC DRAMA (11) ===
      {
        id: "mus-haydn",
        title: "String Quartets Op. 33 & London Symphonies",
        author: "Joseph Haydn",
        year: "1781–1795",
        era: "mus-classical-romantic",
        universalEra: "revolution-idealism",
        tradition: "classical-symphonic",
        tagline: "Forges sonata-allegro form, the modern string quartet conversation, and the witty four-movement symphony.",
        summary:
          "Working in relative isolation at Esterházy before conquering London's public halls, Haydn turned thematic development—spinning whole movements out of tiny motifs—into Classical architecture.",
        repliesTo: [
          {
            id: "mus-bach",
            note: "Replaces continuous Baroque counterpoint with periodic Classical phrasing and dramatic key-area contrast.",
          },
          {
            id: "mus-rameau",
            note: "Turns Rameau's tonic-dominant polarity into the large-scale structural engine of sonata form.",
          },
        ],
      },
      {
        id: "mus-mozart",
        title: "Don Giovanni & Symphony No. 41 ('Jupiter')",
        author: "Wolfgang Amadeus Mozart",
        year: "1787–1788",
        era: "mus-classical-romantic",
        universalEra: "revolution-idealism",
        tradition: "classical-symphonic",
        tagline: "Marries psychological ensemble opera with effortless symphonic counterpoint and concerto dialogue.",
        summary:
          "Mozart infused Haydn's Classical forms with operatic character conflict, singing melodies, and—in the 'Jupiter' finale—five-theme invertible counterpoint worthy of Bach.",
        repliesTo: [
          {
            id: "mus-haydn",
            note: "Shares and deepens Haydn's string quartet dialogue and sonata-form symphonic drama.",
          },
          {
            id: "mus-handel",
            note: "Transforms Baroque opera seria and buffa into psychological ensemble music theater.",
          },
          {
            id: "mus-bach",
            note: "Reintroduces Bachian fugal rigor into late Classical symphonic finales.",
          },
        ],
      },
      {
        id: "mus-beethoven",
        title: "Symphony No. 3 ('Eroica') & Symphony No. 9",
        author: "Ludwig van Beethoven",
        year: "1804–1824",
        era: "mus-classical-romantic",
        universalEra: "revolution-idealism",
        tradition: "classical-symphonic",
        tagline: "Shatters aristocratic symphonic proportions—recasting the composer as autonomous heroic artist and adding chorus to the symphony.",
        summary:
          "From the Eroica's unprecedented scale to the Ninth Symphony's choral 'Ode to Joy,' Beethoven made musical form an arena of existential struggle, casting a towering shadow over the entire 19th century.",
        repliesTo: [
          {
            id: "mus-haydn",
            note: "Explodes Haydn's motivic development across vast symphonic spans and replaces the minuet with a ferocious scherzo.",
          },
          {
            id: "mus-mozart",
            note: "Intensifies Mozart's tragic minor-key drama and heroic concerto rhetoric.",
          },
        ],
      },
      {
        id: "mus-schubert",
        title: "Winterreise & the Romantic Lied",
        author: "Franz Schubert",
        year: "1827",
        era: "mus-classical-romantic",
        universalEra: "revolution-idealism",
        tradition: "classical-symphonic",
        tagline: "Elevates the voice-and-piano art song into psychological lyricism and harmonic wandering.",
        summary:
          "In over 600 Lieder and his late piano and chamber masterpieces, Schubert turned the piano from passive accompaniment into an equal dramatic narrator of alienation and memory.",
        repliesTo: [
          {
            id: "mus-beethoven",
            note: "Turns Beethoven's public heroic struggle inward into intimate, wandering harmonic lyricism.",
          },
          {
            id: "mus-mozart",
            note: "Extends Mozart's vocal cantabile into intimate salon song cycles.",
          },
        ],
      },
      {
        id: "mus-chopin",
        title: "Nocturnes, Ballades & Études",
        author: "Frédéric Chopin",
        year: "1830–1846",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "classical-symphonic",
        tagline: "Reimagines the cast-iron grand piano as a singing bel canto voice laced with Polish folk rhythms and chromatic color.",
        summary:
          "Writing almost exclusively for solo piano, Chopin transformed technical études into poetic tone paintings and pioneered daring chromatic voice-leading that reshaped Romantic harmony.",
        repliesTo: [
          {
            id: "mus-bach",
            note: "Models his 24 Preludes Op. 28 directly on Bach's Well-Tempered Clavier key cycle.",
          },
          {
            id: "mus-schubert",
            note: "Translates Schubertian lyric intimacy and harmonic color into idiomatic solo piano texture.",
          },
        ],
      },
      {
        id: "mus-liszt",
        title: "Transcendental Études & Symphonic Poems",
        author: "Franz Liszt",
        year: "1848–1854",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "classical-symphonic",
        tagline: "Invents the solo piano recital, modern virtuosity, thematic transformation, and the single-movement programmatic tone poem.",
        summary:
          "Turning concerts into solo theatrical spectacles and pioneering Weimar's 'New German School,' Liszt freed orchestral form from multi-movement symphonies to follow literary and mythological narratives.",
        repliesTo: [
          {
            id: "mus-beethoven",
            note: "Extends Beethoven's orchestral drama and keyboard power into transcendental solo virtuosity.",
          },
          {
            id: "mus-chopin",
            note: "Matches Chopin's pianistic revolution with explosive orchestral-scale keyboard technique.",
          },
        ],
      },
      {
        id: "mus-verdi",
        title: "La traviata & Otello",
        author: "Giuseppe Verdi",
        year: "1853–1887",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "classical-symphonic",
        tagline: "Crowns Italian opera with visceral vocal drama, social realism, and Risorgimento civic resonance.",
        summary:
          "From La traviata's contemporary bourgeois tragedy to Otello's continuous Shakespearean flow, Verdi kept the human singing voice at the center of dramatic music theater.",
        repliesTo: [
          {
            id: "mus-mozart",
            note: "Maintains Mozart's dramatic ensemble pacing within 19th-century Italian bel canto.",
          },
          {
            id: "mus-handel",
            note: "Harnesses grand public choruses and star vocalism as unifying civic theater.",
          },
        ],
      },
      {
        id: "mus-wagner",
        title: "Der Ring des Nibelungen & Gesamtkunstwerk",
        author: "Richard Wagner",
        year: "1853–1876",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "classical-symphonic",
        tagline: "Fuses myth, poetry, stagecraft, and 'endless melody' leitmotifs into total music drama—stretching tonality to its breaking point.",
        summary:
          "Rejecting stop-and-start opera numbers, Wagner built Bayreuth's sunken orchestra pit and wove interlocking orchestral leitmotifs across four evenings, while Tristan und Isolde's suspended chromaticism prefigured 20th-century modernism and modern film scoring.",
        repliesTo: [
          {
            id: "mus-beethoven",
            note: "Claims Beethoven's Ninth proved pure instrumental music needed drama and word to fulfill its destiny.",
          },
          {
            id: "mus-liszt",
            note: "Adopts Liszt's thematic transformation and progressive chromatic harmony into vast theatrical leitmotifs.",
          },
          {
            id: "mus-verdi",
            note: "Offers the polemical German orchestral counter-model to Verdi's Italian voice-centered opera.",
          },
        ],
      },
      {
        id: "mus-brahms",
        title: "Symphony No. 4 & Ein deutsches Requiem",
        author: "Johannes Brahms",
        year: "1868–1885",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "classical-symphonic",
        tagline: "Defends 'absolute music'—forging dense developing variation inside Classical symphonic forms without literary programs.",
        summary:
          "Standing opposite Wagner and Liszt in the 'War of the Romantics,' Brahms married Baroque passacaglia and Beethovenian architecture to lush late-Romantic harmony and rhythmic cross-accent.",
        repliesTo: [
          {
            id: "mus-beethoven",
            note: "Answers Beethoven's symphonic legacy directly by perfecting pure four-movement orchestral form.",
          },
          {
            id: "mus-schubert",
            note: "Inherits Schubert's chamber lyricism and ternary harmonic shifts.",
          },
          {
            id: "mus-wagner",
            note: "Counters Wagnerian music drama by championing non-programmatic absolute music.",
          },
        ],
      },
      {
        id: "mus-tchaikovsky-nationalists",
        title: "Pictures at an Exhibition, New World Symphony & Pathétique",
        author: "Modest Mussorgsky, Antonín Dvořák & Pyotr Ilyich Tchaikovsky",
        year: "1874–1893",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "sacred-world-traditions",
        tagline: "Channels Russian, Czech, and African American/Indigenous vernacular melodies into blazing symphonic orchestration.",
        summary:
          "Breaking Austro-German hegemony, Slavic and Russian composers elevated folk scales, asymmetrical meters, and vivid orchestral color into global concert staples—with Dvořák urging Americans to build symphonies on spirituals.",
        repliesTo: [
          {
            id: "mus-beethoven",
            note: "Adapts Beethoven's symphonic canvas to express national folk identity and psychological autobiography.",
          },
          {
            id: "mus-liszt",
            note: "Employs Lisztian programmatic storytelling and brilliant orchestral color.",
          },
        ],
      },
      {
        id: "mus-edison-phonograph",
        title: "The Phonograph & Flat Gramophone Disc",
        author: "Thomas Edison & Emile Berliner",
        year: "1877–1887",
        era: "mus-classical-romantic",
        universalEra: "radical-19c",
        tradition: "electronic-screen-ai",
        tagline: "Captures sound waves directly onto physical grooves—severing music from live presence and launching the recording industry.",
        summary:
          "For all prior human history, music vanished the moment performance ended; Edison's tinfoil cylinder and Berliner's mass-producible shellac disc made fleeting performance repeatable, portable, and commercial.",
        repliesTo: [
          {
            id: "mus-guido-darezzo",
            note: "Extends preservation from written pitch-and-rhythm symbols to direct acoustic waveform capture.",
          },
        ],
      },

      // === ERA 5: MODERNIST RUPTURE, BLUES & THE JAZZ REVOLUTION (11) ===
      {
        id: "mus-debussy",
        title: "Prélude à l'après-midi d'un faune & La Mer",
        author: "Claude Debussy",
        year: "1894–1905",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "classical-symphonic",
        tagline: "Dissolves German tonal teleology into shimmering pentatonic, whole-tone, and Javanese gamelan-inspired timbral color.",
        summary:
          "Awed by Javanese gamelan at the 1889 Paris Exposition, Debussy treated chords as floating sensory colors rather than functional cadences—opening modern music to non-Western timbre and non-linear time.",
        repliesTo: [
          {
            id: "mus-wagner",
            note: "Absorbs Wagnerian chromatic ambiguity while rejecting Germanic symphonic bombast for French lightness.",
          },
          {
            id: "mus-chopin",
            note: "Extends Chopin's pedal resonance and modal keyboard color into full orchestral impressionism.",
          },
        ],
      },
      {
        id: "mus-ravel",
        title: "Daphnis et Chloé & Boléro",
        author: "Maurice Ravel",
        year: "1912–1928",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "classical-symphonic",
        tagline: "Combines crystalline Classical craft, Basque-Spanish rhythms, jazz harmonies, and hypnotic orchestral timbre machines.",
        summary:
          "Unlike Debussy's fluid haze, Ravel sculpted razor-sharp forms and kaleidoscopic orchestration—turning Boléro into a fifteen-minute study in pure timbral crescendo.",
        repliesTo: [
          {
            id: "mus-debussy",
            note: "Shares French timbral refinement while restoring sharp Classical outlines and rhythmic precision.",
          },
          {
            id: "mus-tchaikovsky-nationalists",
            note: "Draws on Mussorgsky's orchestral brilliance (famously orchestrating Pictures at an Exhibition).",
          },
        ],
      },
      {
        id: "mus-stravinsky",
        title: "The Rite of Spring (Le Sacre du printemps)",
        author: "Igor Stravinsky",
        year: "1913",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "classical-symphonic",
        tagline: "Ignites musical modernism with brutal polyrhythms, jagged meter shifts, and bitonal orchestral percussion.",
        summary:
          "Premiered to a famous Paris riot for Diaghilev's Ballets Russes, The Rite of Spring dethroned regular bar-line meter and elevated rhythm and dissonance into primal architectural forces.",
        repliesTo: [
          {
            id: "mus-tchaikovsky-nationalists",
            note: "Radicalizes Russian folk motifs and Rimsky-Korsakov's orchestral mastery into modernist ritual.",
          },
          {
            id: "mus-debussy",
            note: "Breaks beyond Debussy's static harmonic blocks with violent rhythmic asymmetry.",
          },
        ],
      },
      {
        id: "mus-schoenberg",
        title: "Pierrot Lunaire & Twelve-Tone Serialism",
        author: "Arnold Schoenberg",
        year: "1912–1923",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "acoustics-notation",
        tagline: "Proclaims the 'emancipation of the dissonance' and replaces key centers with systematic twelve-tone pitch rows.",
        summary:
          "Leading the Second Viennese School alongside Berg and Webern, Schoenberg argued chromatic saturation had exhausted traditional tonality, inventing dodecaphony to give post-tonal music structural discipline.",
        repliesTo: [
          {
            id: "mus-wagner",
            note: "Pushes Tristan's suspended chromaticism past the threshold of atonality.",
          },
          {
            id: "mus-brahms",
            note: "Applies Brahmsian 'developing variation' across all twelve chromatic pitch classes equally.",
          },
        ],
      },
      {
        id: "mus-joplin",
        title: "Maple Leaf Rag & Treemonisha",
        author: "Scott Joplin",
        year: "1899–1911",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Crosses African American syncopation with European march and salon piano form, triggering America's first sheet-music craze.",
        summary:
          "Insisting ragtime be played with classical discipline ('never play ragtime fast'), Joplin forged a written African American art music that directly fertilized stride piano and early jazz.",
        repliesTo: [
          {
            id: "mus-chopin",
            note: "Adapts 19th-century salon piano form and pianistic craft to African American syncopation.",
          },
        ],
      },
      {
        id: "mus-robert-johnson",
        title: "Delta & Classic Blues (Twelve-Bar Form)",
        author: "Bessie Smith, Charley Patton & Robert Johnson",
        year: "1923–1937",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Crystallizes twelve-bar blues harmony, bent 'blue notes,' call-and-response guitar, and poetic vernacular storytelling.",
        summary:
          "Born in the post-Reconstruction American South from field hollers, work songs, and string-band traditions, recorded blues turned microtonal vocal bending and slide guitar into the bedrock of jazz, R&B, and rock.",
        repliesTo: [
          {
            id: "mus-edison-phonograph",
            note: "Commercial 'race records' capture oral Delta and vaudeville blues onto 78 rpm discs for national diffusion.",
          },
        ],
      },
      {
        id: "mus-louis-armstrong",
        title: "Hot Five & Hot Seven Recordings",
        author: "Louis Armstrong",
        year: "1925–1928",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Transforms jazz from collective New Orleans polyphony into the art of the swinging, singing solo improviser.",
        summary:
          "With blazing trumpet phrasing ('West End Blues') and gravelly scat vocals, Armstrong invented the rhythmic elasticity of swing and proved recorded improvisation could rival composed masterworks.",
        repliesTo: [
          {
            id: "mus-joplin",
            note: "Loosens ragtime's strict written syncopation into supple New Orleans swing.",
          },
          {
            id: "mus-robert-johnson",
            note: "Infuses blues vocal inflection and bent blue notes into brass instrumental soloing.",
          },
          {
            id: "mus-edison-phonograph",
            note: "Uses studio electrical recording to make improvised solos repeatable canonical texts.",
          },
        ],
      },
      {
        id: "mus-ellington",
        title: "Cotton Club Orchestrations & Black, Brown and Beige",
        author: "Duke Ellington & Billy Strayhorn",
        year: "1927–1943",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Elevates the jazz big band into a bespoke timbral orchestra—writing directly for each soloist's singular tone.",
        summary:
          "Blending plunger-muted brass 'jungle' colors, Impressionist harmonies, and blues architecture, Ellington created an American symphonic tradition that spoke in the voices of his individual players.",
        repliesTo: [
          {
            id: "mus-louis-armstrong",
            note: "Harnesses Armstrong's soloistic swing inside lushly arranged big-band counterpoint.",
          },
          {
            id: "mus-ravel",
            note: "Shares French Impressionist orchestral voicing and chromatic harmonic color.",
          },
        ],
      },
      {
        id: "mus-charlie-parker",
        title: "Bebop & 'Ko-Ko'",
        author: "Charlie Parker & Dizzy Gillespie",
        year: "1945",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Reclaims jazz as high-velocity, harmonically daring modernist art built on upper chord extensions and asymmetric phrasing.",
        summary:
          "Breaking away from commercial dance-hall swing, Parker and Gillespie turned standard chord changes into blistering harmonic obstacle courses—redefining jazz from pop dance music into avant-garde virtuosity.",
        repliesTo: [
          {
            id: "mus-louis-armstrong",
            note: "Accelerates Armstrong's solo paradigm into dizzying chromatic speed and rhythmic displacement.",
          },
          {
            id: "mus-ellington",
            note: "Expands big-band harmonic extensions into intimate small-combo improvisation.",
          },
        ],
      },
      {
        id: "mus-miles-davis",
        title: "Birth of the Cool, Kind of Blue & Bitches Brew",
        author: "Miles Davis",
        year: "1949–1970",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Reinvents jazz three times—pioneering cool chamber restraint, modal improvisation, and electric studio fusion.",
        summary:
          "Subtracting bebop's frantic chord changes in Kind of Blue to let soloists breathe over static modes, then splicing electric funk jams with tape edits in Bitches Brew, Davis made space and timbre primary compositional tools.",
        repliesTo: [
          {
            id: "mus-charlie-parker",
            note: "Apprentices in Parker's quintet before stripping away bebop density for spacious modal cool.",
          },
          {
            id: "mus-debussy",
            note: "Draws on Impressionist modal stasis and Bill Evans's Debussyan piano voicings.",
          },
        ],
      },
      {
        id: "mus-john-coltrane",
        title: "Giant Steps & A Love Supreme",
        author: "John Coltrane",
        year: "1959–1964",
        era: "mus-modernism-jazz",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Pushes harmonic 'sheets of sound' to mathematical limits before channeling modal ecstasy into spiritual transcendence.",
        summary:
          "After mapping rapid major-third cycle substitutions in Giant Steps, Coltrane unlocked ecstatic long-form modal invocation in A Love Supreme—opening the door to free jazz and spiritual improvisation.",
        repliesTo: [
          {
            id: "mus-miles-davis",
            note: "Breaks out of Davis's Kind of Blue modal framework into torrential spiritual intensity.",
          },
          {
            id: "mus-charlie-parker",
            note: "Drives bebop harmonic substitution to its ultimate density in 'Giant Steps.'",
          },
          {
            id: "mus-sama-veda-natyasastra",
            note: "Draws inspiration from Indian rāga scalar meditation and drone stasis in his modal period.",
          },
        ],
      },

      // === ERA 6: SOUL, ROCK, DUB, SYNTH & HIP-HOP ORIGINS (18) ===
      {
        id: "mus-schaeffer",
        title: "Musique Concrète & Étude aux chemins de fer",
        author: "Pierre Schaeffer",
        year: "1948",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Composes music solely from recorded everyday sounds—locomotives, pots, and cut tape—inventing sampling before samplers.",
        summary:
          "Working at Paris radio studios, Schaeffer treated recorded sound objects (objets sonores) as raw musical material independent of pitch or instruments, laying the conceptual foundation for all studio collage.",
        repliesTo: [
          {
            id: "mus-edison-phonograph",
            note: "Turns recording technology from passive documentation into an active compositional instrument.",
          },
          {
            id: "mus-stravinsky",
            note: "Extends Stravinsky's emancipation of rhythm and noise to non-instrumental acoustic reality.",
          },
        ],
      },
      {
        id: "mus-les-paul",
        title: "Multitrack Tape Recording & Sound-on-Sound",
        author: "Les Paul & Mary Ford",
        year: "1951",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Invents the eight-track tape machine, overdubbing, tape delay, and the solid-body electric guitar—inventing modern studio architecture.",
        summary:
          "By layering Mary Ford's harmonies and speed-shifted guitar parts onto magnetic tape, Les Paul proved a recorded song did not need to capture a real-time room—it could be built piece by piece.",
        repliesTo: [
          {
            id: "mus-edison-phonograph",
            note: "Replaces live single-pass disc cutting with editable, layered magnetic tape multitracking.",
          },
        ],
      },
      {
        id: "mus-stockhausen",
        title: "Gesang der Jünglinge & Elektronische Musik",
        author: "Karlheinz Stockhausen",
        year: "1956",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Fuses pure sine-wave synthesis, serial structure, spatial surround loudspeakers, and spliced human voice.",
        summary:
          "At Cologne's WDR studio, Stockhausen bridged electronic sound synthesis and human speech in five-channel surround space—profoundly inspiring the Beatles, Miles Davis, and Kraftwerk.",
        repliesTo: [
          {
            id: "mus-schoenberg",
            note: "Extends twelve-tone serialism from pitch alone to timbre, duration, and spatial placement.",
          },
          {
            id: "mus-schaeffer",
            note: "Unites Cologne's pure electronic oscillators with Schaeffer's recorded vocal tape manipulation.",
          },
        ],
      },
      {
        id: "mus-chuck-berry",
        title: "Johnny B. Goode & Electric Rock 'n' Roll",
        author: "Chuck Berry & Little Richard",
        year: "1955–1958",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Synthesizes jump blues, country twang, teen storytelling, and double-stop electric guitar riffs into rock 'n' roll.",
        summary:
          "Putting the electric guitar up front as an aggressive rhythmic engine and marrying piano boogie to youthful rebellion, Chuck Berry and Little Richard gave rock music its riff vocabulary.",
        repliesTo: [
          {
            id: "mus-robert-johnson",
            note: "Electrifies acoustic blues riffs and twelve-bar song structures for teen dance floors.",
          },
          {
            id: "mus-les-paul",
            note: "Weaponizes the solid-body electric guitar and studio slapback echo.",
          },
        ],
      },
      {
        id: "mus-bob-dylan",
        title: "The Freewheelin' Bob Dylan & Highway 61 Revisited",
        author: "Woody Guthrie & Bob Dylan",
        year: "1963–1965",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Fuses literary modernist poetry and folk protest balladry with amplified rock—redefining popular songwriting as serious art.",
        summary:
          "Inheriting Guthrie's topical folk vernacular before plugging in at Newport 1965, Dylan showed rock lyrics could carry symbolist imagery, historical weight, and moral urgency.",
        repliesTo: [
          {
            id: "mus-robert-johnson",
            note: "Draws heavily on Appalachian folk ballads and early Delta blues storytelling.",
          },
          {
            id: "mus-chuck-berry",
            note: "Merges folk singer-songwriter poetics with amplified rock 'n' roll band drive.",
          },
        ],
      },
      {
        id: "mus-moog-synth",
        title: "The Moog Modular Synthesizer & Switched-On Bach",
        author: "Robert Moog & Wendy Carlos",
        year: "1964–1968",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Links voltage-controlled oscillators and filters to a familiar piano keyboard, bringing electronic synthesis into mainstream music.",
        summary:
          "Robert Moog made synthesis playable and portable, and Wendy Carlos's multi-tracked Switched-On Bach proved electronic timbres could achieve warmth, virtuosity, and chart-topping appeal.",
        repliesTo: [
          {
            id: "mus-bach",
            note: "Carlos uses Bach's Brandenburg Concertos and fugues to prove the synthesizer is a true expressive musical instrument.",
          },
          {
            id: "mus-stockhausen",
            note: "Packages studio oscillator and filter synthesis into a voltage-controlled keyboard instrument.",
          },
          {
            id: "mus-les-paul",
            note: "Relies on painstaking multitrack tape layering to build polyphonic synthesizer arrangements.",
          },
        ],
      },
      {
        id: "mus-james-brown",
        title: "Papa's Got a Brand New Bag & Funk ('On the One')",
        author: "James Brown",
        year: "1965–1970",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Shifts rhythmic gravity onto beat one—turning every horn, guitar, and bass into interlocking percussion.",
        summary:
          "By stripping away lush melodic clutter in favor of razor-sharp syncopated basslines, staccato guitar scratches, and the 'Funky Drummer' break, James Brown created the rhythmic DNA of funk, disco, and hip-hop.",
        repliesTo: [
          {
            id: "mus-louis-armstrong",
            note: "Reimagines jazz horn punches and call-and-response shouting as tightly drilled dance groove.",
          },
          {
            id: "mus-chuck-berry",
            note: "Refocuses R&B backbeat energy onto relentless downbeat polyrhythm.",
          },
        ],
      },
      {
        id: "mus-isang-yun",
        title: "Réak (Ritual Music) for Large Orchestra",
        author: "Isang Yun",
        year: "1966",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "classical-symphonic",
        tagline: "A Western orchestra learns to move like Korean court music, around single long, living tones.",
        summary: "Yun, a Korean composer in Germany, used clusters and sliding tones to recall the mouth organ and court rites. In 1967 the South Korean secret service abducted him from West Berlin; international protest helped to free him.",
        repliesTo: [
          {
            id: "mus-akhak-gwebeom",
            note: "Reimagines the court ritual music described in the old Korean canon, down to the clapper that opens it.",
            cross: true
          },
          {
            id: "mus-schoenberg",
            note: "Studied twelve-tone writing with Josef Rufer, a pupil of Schoenberg, and changed it around central tones.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Darmstadt summer courses for new music"
        ]
      },
      {
        id: "mus-aretha-franklin",
        title: "I Never Loved a Man the Way I Love You",
        author: "Mahalia Jackson, Sam Cooke & Aretha Franklin",
        year: "1967",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "jazz-blues-soul",
        tagline: "Channels ecstatic Black church gospel melisma and piano into secular soul empowerment and R&B mastery.",
        summary:
          "Raised in Detroit's gospel churches and backed by Muscle Shoals' rhythm section, Aretha Franklin turned gospel testimony, blues grit, and harmonic sophistication into the pinnacle of vocal soul.",
        repliesTo: [
          {
            id: "mus-robert-johnson",
            note: "Channels blues emotional catharsis through church-trained gospel vocal power.",
          },
          {
            id: "mus-james-brown",
            note: "Shares soul's raw Black church groove and rhythmic precision.",
          },
        ],
      },
      {
        id: "mus-beatles",
        title: "Revolver & Sgt. Pepper's Lonely Hearts Club Band",
        author: "The Beatles & George Martin",
        year: "1966–1967",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Transforms the rock LP from singles collection into cohesive studio art—marrying tape loops, sitar, string quartets, and pop hooks.",
        summary:
          "Quitting live touring to make Abbey Road their primary instrument, the Beatles and producer George Martin fused musique concrète tape experiments, Indian rāga, and Baroque brass into popular music.",
        repliesTo: [
          {
            id: "mus-chuck-berry",
            note: "Evolves from British beat covers of Chuck Berry into radical studio composition.",
          },
          {
            id: "mus-bob-dylan",
            note: "Absorbs Dylan's introspective lyricism and album-era artistic ambition.",
          },
          {
            id: "mus-les-paul",
            note: "Pushes multitrack overdubbing, vari-speed tape, and backward loops to orchestral scale.",
          },
          {
            id: "mus-stockhausen",
            note: "Imports avant-garde tape collage ('Tomorrow Never Knows,' 'Revolution 9') into mass pop culture.",
          },
        ],
      },
      {
        id: "mus-jimi-hendrix",
        title: "Are You Experienced & Electric Ladyland",
        author: "Jimi Hendrix",
        year: "1967–1968",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Turns feedback, fuzz distortion, wah-wah, and stereo panning into an expressive electric guitar orchestra.",
        summary:
          "Treating amplifier feedback and studio spatial effects as controllable musical voices rather than flaws, Hendrix expanded the sonic vocabulary of the electric guitar forever.",
        repliesTo: [
          {
            id: "mus-robert-johnson",
            note: "Translates Delta blues bending and vocal cry into high-voltage psychedelic guitar.",
          },
          {
            id: "mus-bob-dylan",
            note: "Transforms Dylan's 'All Along the Watchtower' into an apocalyptic electric studio showcase.",
          },
          {
            id: "mus-beatles",
            note: "Matches Sgt. Pepper's studio psychedelia with explosive improvisational guitar virtuosity.",
          },
        ],
      },
      {
        id: "mus-velvet-underground",
        title: "The Velvet Underground & Nico",
        author: "The Velvet Underground (Lou Reed & John Cale)",
        year: "1967",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Infuses rock with avant-garde viola drone, deadpan urban realism, and abrasive feedback—seeding punk and indie rock.",
        summary:
          "Uniting Lou Reed's stark street vignettes with John Cale's minimalist La Monte Young-trained drones, the Velvet Underground proved raw minimalism and dissonance could power underground rock.",
        repliesTo: [
          {
            id: "mus-bob-dylan",
            note: "Replaces Dylan's folk-poet romanticism with gritty, unvarnished New York urban realism.",
          },
          {
            id: "mus-schaeffer",
            note: "Imports avant-garde minimalist drone and harsh sonic texture into three-chord rock.",
          },
        ],
      },
      {
        id: "mus-morricone-williams",
        title: "Once Upon a Time in the West & Star Wars Scores",
        author: "Ennio Morricone & John Williams",
        year: "1968–1982",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Reinvent cinema scoring—Morricone mixing whistles, electric guitar, and operatic chorus; Williams reviving Wagnerian symphonic leitmotif.",
        summary:
          "Morricone proved film scores could fuse experimental studio sounds with unforgettable melody, while John Williams restored the late-Romantic full orchestra and character leitmotifs to global pop culture.",
        repliesTo: [
          {
            id: "mus-wagner",
            note: "Williams revives Wagner's leitmotif architecture for blockbuster mythmaking.",
          },
          {
            id: "mus-stravinsky",
            note: "Draws on modernist rhythmic drive and sharp orchestral brass dissonance.",
          },
          {
            id: "mus-les-paul",
            note: "Morricone treats studio reverb, whips, whistles, and electric bass as equal orchestral colors.",
          },
        ],
      },
      {
        id: "mus-heavy-metal",
        title: "Paranoid & Master of Puppets (Heavy Metal)",
        author: "Black Sabbath & Metallica",
        year: "1970–1986",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Down-tunes distorted guitar riffs into ominous tritone doom and rapid thrash precision.",
        summary:
          "Black Sabbath slowed blues-rock into industrial Birmingham gloom and tritone weight, while Metallica accelerated metal into multi-section symphonic thrash epics.",
        repliesTo: [
          {
            id: "mus-jimi-hendrix",
            note: "Harnesses high-gain amplifier distortion and heavy power-chord sustain.",
          },
          {
            id: "mus-wagner",
            note: "Echoes Wagnerian and Classical multi-movement dark grandeur inside distorted guitar suites.",
          },
        ],
      },
      {
        id: "mus-king-tubby",
        title: "King Tubby Meets Rockers Uptown (Jamaican Dub)",
        author: "King Tubby & Lee 'Scratch' Perry",
        year: "1971–1976",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Turns the mixing console into a live improvisational instrument—carving reggae rhythms with spring reverb, tape echo, and sub-bass.",
        summary:
          "Deconstructing studio B-sides by muting vocals and dropping drums into cavernous delay feedback, King Tubby invented the modern remix and taught electronic music to sculpt space and bass weight.",
        repliesTo: [
          {
            id: "mus-schaeffer",
            note: "Applies real-time studio tape manipulation and spatial delay to popular dance grooves.",
          },
          {
            id: "mus-james-brown",
            note: "Centers deep syncopated bass-and-drum pocket inspired by American R&B and soul.",
          },
        ],
      },
      {
        id: "mus-kraftwerk",
        title: "Autobahn & Trans-Europe Express",
        author: "Kraftwerk",
        year: "1974–1977",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Replaces rock's blues guitars with metronomic synthesizers, vocoders, and hypnotic motorik machine rhythms.",
        summary:
          "Forging a sleek post-war European electronic pop aesthetic in Düsseldorf's Kling Klang studio, Kraftwerk gave hip-hop, synth-pop, and Detroit techno their foundational robotic blueprint.",
        repliesTo: [
          {
            id: "mus-stockhausen",
            note: "Distills Cologne's academic electronic avant-garde into catchy minimalist pop melodies.",
          },
          {
            id: "mus-moog-synth",
            note: "Adopts commercial analog synthesizers and sequencers as a complete band lineup.",
          },
          {
            id: "mus-velvet-underground",
            note: "Shares deadpan minimalist repetition and avant-garde pop discipline.",
          },
        ],
      },
      {
        id: "mus-punk-postpunk",
        title: "Ramones, London Calling & Unknown Pleasures",
        author: "The Ramones, The Clash & Joy Division",
        year: "1976–1979",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Strips rock back to DIY three-chord speed before mutating into stark post-punk basslines, dub space, and industrial dread.",
        summary:
          "Rejecting bloated arena prog-rock, punk democratized bands overnight—while post-punk acts like Joy Division and The Clash immediately widened the palette with reggae bass, synths, and Martin Hannett's cavernous studio space.",
        repliesTo: [
          {
            id: "mus-velvet-underground",
            note: "Draws raw minimalism, anti-virtuosic attitude, and urban alienation from the Velvets.",
          },
          {
            id: "mus-chuck-berry",
            note: "Restores fast, punchy 1950s rock 'n' roll brevity and distorted guitar immediacy.",
          },
          {
            id: "mus-king-tubby",
            note: "Post-punk fuses reggae bass weight and dub studio echo into angular guitar music.",
          },
        ],
      },
      {
        id: "mus-brian-eno",
        title: "Ambient 1: Music for Airports",
        author: "Brian Eno",
        year: "1978",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "electronic-screen-ai",
        tagline: "Defines ambient music as 'as ignorable as it is interesting'—using asynchronous tape loops to generate ever-shifting soundscapes.",
        summary:
          "Moving from Roxy Music glam into generative systems and Oblique Strategies studio production, Eno pioneered environmental sound architecture that directly shaped chillout, post-rock, and procedural audio.",
        repliesTo: [
          {
            id: "mus-schaeffer",
            note: "Builds generative soundscapes from physical tape-loop phase shifts.",
          },
          {
            id: "mus-debussy",
            note: "Realizes Erik Satie and Debussy's vision of non-narrative atmospheric timbre.",
          },
          {
            id: "mus-kraftwerk",
            note: "Parallels German electronic minimalism while trading motorik pulse for weightless stasis.",
          },
        ],
      },
      {
        id: "mus-kool-herc-flash",
        title: "Breakbeats, Quick Mix Theory & 'The Message'",
        author: "DJ Kool Herc & Grandmaster Flash",
        year: "1973–1982",
        era: "mus-electric-studio",
        universalEra: "twentieth-century",
        tradition: "rock-pop-hiphop",
        tagline: "Isolates percussive vinyl 'breaks' across twin turntables in the Bronx—inventing hip-hop DJing, MCing, and urban social rap.",
        summary:
          "Adapting Jamaican sound-system culture to South Bronx block parties, Kool Herc extended funk drum breaks while Grandmaster Flash engineered precision crossfader cutting and Melle Mel delivered 'The Message.'",
        repliesTo: [
          {
            id: "mus-james-brown",
            note: "Loops James Brown and funk percussion breaks into endless dance-floor foundations.",
          },
          {
            id: "mus-king-tubby",
            note: "Brings Jamaican sound-system culture, bass emphasis, and live DJ remixing to New York.",
          },
          {
            id: "mus-kraftwerk",
            note: "Early electro hip-hop (Afrika Bambaataa) directly samples and interpolates Kraftwerk's Trans-Europe Express.",
          },
        ],
      },

      // === ERA 7: SAMPLING, CLUB ARCHITECTURE, SCREEN SCORES & AI AUDIO (10) ===
      {
        id: "mus-sakamoto-citypop",
        title: "Yellow Magic Orchestra & Japanese City Pop",
        author: "Haruomi Hosono, Ryuichi Sakamoto & Tatsuro Yamashita",
        year: "1978–1983",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Fuses funk, synth-pop, jazz fusion, and Japanese pentatonic sensibility—propelling Tokyo into the vanguard of global pop and electronics.",
        summary:
          "Tatsuro Yamashita and City Pop turned slick jazz-funk studio craft into glossy urban nostalgia, while YMO and Ryuichi Sakamoto bridged Kraftwerkian synth grooves, video-game chip sounds, and Oscar-winning film composition.",
        repliesTo: [
          {
            id: "mus-kraftwerk",
            note: "Yellow Magic Orchestra translates European synth-pop precision into playful, funk-infused Tokyo futurism.",
          },
          {
            id: "mus-james-brown",
            note: "City Pop grounds its glistening chords in tight American funk, disco, and soul rhythm sections.",
          },
          {
            id: "mus-debussy",
            note: "Sakamoto infuses his solo piano and film scores with Debussyan harmonic color and Japanese space (ma).",
          },
        ],
      },
      {
        id: "mus-detroit-techno",
        title: "Chicago House & Detroit Techno",
        author: "Frankie Knuckles, Juan Atkins & Derrick May",
        year: "1984–1988",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Rebuilds post-industrial club culture around Roland TR-808/909 drum machines, 303 acid basslines, and Afrofuturist synth minimalism.",
        summary:
          "In Chicago's Warehouse and Detroit's Belleville Three studios, Black DJ-producers fused disco's four-on-the-floor pulse with Kraftwerk and Parliament funk—forging the global grammar of modern electronic dance music.",
        repliesTo: [
          {
            id: "mus-kraftwerk",
            note: "Detroit Techno fuses Kraftwerk's machine futurism with Black American funk soul.",
          },
          {
            id: "mus-james-brown",
            note: "Retains funk and disco syncopation inside quantized drum-machine grooves.",
          },
          {
            id: "mus-king-tubby",
            note: "Treats sub-bass pressure and dub spatial drops as the architecture of club DJ sets.",
          },
        ],
      },
      {
        id: "mus-kondo-uematsu",
        title: "Super Mario Bros. & Final Fantasy VII (Game Scoring)",
        author: "Koji Kondo & Nobuo Uematsu",
        year: "1985–1997",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Turns 8-bit chiptune pulse channels and interactive MIDI into unforgettable leitmotifs that respond dynamically to player action.",
        summary:
          "Constrained to tiny NES sound chips, Koji Kondo crafted hyper-memorable rhythmic themes tied to gameplay states, while Nobuo Uematsu expanded console RPGs into full prog-rock and operatic symphonic worlds.",
        repliesTo: [
          {
            id: "mus-morricone-williams",
            note: "Adapts cinematic leitmotif storytelling for non-linear, player-driven interactive worlds.",
          },
          {
            id: "mus-sakamoto-citypop",
            note: "Shares YMO's early embrace of Japanese synth-pop, fusion chords, and arcade sound chips.",
          },
          {
            id: "mus-heavy-metal",
            note: "Uematsu injects prog-rock organs and distorted battle riffs into orchestral game bosses.",
          },
        ],
      },
      {
        id: "mus-public-enemy",
        title: "It Takes a Nation of Millions to Hold Us Back",
        author: "Public Enemy & The Bomb Squad",
        year: "1988",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "rock-pop-hiphop",
        tagline: "Layers dozens of micro-sampled sirens, funk shouts, and dissonance into politically explosive hip-hop collage.",
        summary:
          "Treating digital samplers like an avant-garde orchestra, the Bomb Squad stacked screeching noise alongside Chuck D's baritone polemics—proving hip-hop albums could rival rock concepts in sonic density.",
        repliesTo: [
          {
            id: "mus-kool-herc-flash",
            note: "Transforms twin-turntable breakbeats into dense, multi-layered digital sampler symphonies.",
          },
          {
            id: "mus-schaeffer",
            note: "Realizes musique concrète's collage of urban sirens and found fragments inside radical pop.",
          },
          {
            id: "mus-james-brown",
            note: "Re-chops James Brown screams and drum breaks into urgent rhythmic architecture.",
          },
        ],
      },
      {
        id: "mus-aphex-twin",
        title: "Selected Ambient Works 85–92 & Richard D. James Album",
        author: "Aphex Twin (Richard D. James)",
        year: "1992–1996",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Fractures techno and ambient into hyper-intricate IDM—bending DIY hardware and micro-edited breakbeats into surreal emotion.",
        summary:
          "Modifying his own analog gear and chopping jungle breakbeats at microscopic resolution, Aphex Twin bridged crystalline ambient tenderness with ferocious algorithmic rhythm.",
        repliesTo: [
          {
            id: "mus-detroit-techno",
            note: "Detaches Detroit techno and acid house from club utility into intricate home-listening IDM.",
          },
          {
            id: "mus-brian-eno",
            note: "Combines Eno-inspired ambient warmth with hyper-detailed rhythmic programming.",
          },
          {
            id: "mus-stockhausen",
            note: "Echoes Stockhausen's obsession with micro-sonic synthesis and rhythmic complexity.",
          },
        ],
      },
      {
        id: "mus-daw-autotune",
        title: "Digital Audio Workstations & Antares Auto-Tune",
        author: "Pro Tools, Ableton Live & Andy Hildebrand",
        year: "1997–2008",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Puts an unlimited recording studio on every laptop and turns pitch-correction DSP (Cher to T-Pain) into a signature vocal instrument.",
        summary:
          "Non-destructive DAW timelines democratized bedroom production worldwide, while geophysical DSP engineer Andy Hildebrand's Auto-Tune shifted from hidden studio fix to expressive robotic melody in pop and trap.",
        repliesTo: [
          {
            id: "mus-les-paul",
            note: "Virtualizes physical multitrack tape decks into infinite, non-destructive computer timelines.",
          },
          {
            id: "mus-kraftwerk",
            note: "Updates vocoder vocal mechanization into sleek pitch-quantized pop timbre.",
          },
          {
            id: "mus-moog-synth",
            note: "Replaces bulky hardware racks with software plugins and laptop-based synthesis.",
          },
        ],
      },
      {
        id: "mus-max-martin",
        title: "Melodic Math & Modern Pop Architecture",
        author: "Max Martin & Denniz PoP",
        year: "1998–2014",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "rock-pop-hiphop",
        tagline: "Engineers global pop hits around geometric syllable symmetry, explosive pre-choruses, and maximalist studio gloss.",
        summary:
          "Moving from Stockholm Cheiron studios across Britney Spears, Katy Perry, Taylor Swift, and The Weeknd, Max Martin turned songwriting and DAW arrangement into precision pop engineering.",
        repliesTo: [
          {
            id: "mus-beatles",
            note: "Distills Beatles-era hook economy and verse-chorus architecture into high-gloss digital pop.",
          },
          {
            id: "mus-daw-autotune",
            note: "Uses quantized DAW vocal stacking, surgical compression, and pitch polish as core pop texture.",
          },
          {
            id: "mus-sakamoto-citypop",
            note: "Shares gleaming synth-funk polish and sophisticated pop chord hooks.",
          },
        ],
      },
      {
        id: "mus-j-dilla",
        title: "Donuts & Unquantized MPC Soul",
        author: "J Dilla (James Dewitt Yancey)",
        year: "2006",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "jazz-blues-soul",
        tagline: "Turns off drum-machine quantization—teaching digital samplers to breathe with crooked, human-feeling micro-timing.",
        summary:
          "Composing his final masterpiece Donuts from a hospital bed on an Akai MPC3000, J Dilla chopped soul vocals into melodic hooks and invented 'drunk' micro-swing that reshaped modern jazz, neo-soul, and lo-fi beats.",
        repliesTo: [
          {
            id: "mus-public-enemy",
            note: "Refines sample-based hip-hop from dense sonic wall into intimate, chopped-soul micro-architecture.",
          },
          {
            id: "mus-miles-davis",
            note: "Cross-pollinates hip-hop beatmaking with jazz harmonic looseness and improvisational feel.",
          },
          {
            id: "mus-aretha-franklin",
            note: "Chops classic gospel and soul vocal phrases into aching new instrumental melodies.",
          },
        ],
      },
      {
        id: "mus-bts",
        title: "Love Yourself & Map of the Soul",
        author: "BTS & Bang Si-hyuk",
        year: "2013 – 2020",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "rock-pop-hiphop",
        tagline: "A Korean group tops the American charts in Korean, with fans who organise like a movement.",
        summary: "BTS joined rap, dance pop and songs about school pressure and self-doubt. Map of the Soul borrows its title and scheme from an introduction to Jung. Critics of the industry point to long training, contracts and intense fan labour.",
        repliesTo: [
          {
            id: "mus-public-enemy",
            kind: "inheritance",
            note: "Began in the hip-hop line, whose use of rap for social complaint had reached Korea through groups such as Seo Taiji and Boys.",
            cross: false
          },
          {
            id: "mus-max-martin",
            kind: "parallel",
            note: "Works inside the same international system of songwriting teams and hook-centred production.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Seo Taiji and Boys (1992) and the Korean idol training system"
        ]
      },
      {
        id: "mus-kendrick-lamar",
        title: "To Pimp a Butterfly",
        author: "Kendrick Lamar, Terrace Martin & Kamasi Washington",
        year: "2015",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "rock-pop-hiphop",
        tagline: "Unites live West Coast jazz, P-Funk, spoken word, and polyphonic rap storytelling into a Pulitzer-era canonical album.",
        summary:
          "Bringing live saxophonists, Thundercat's bass, and Tupac archival interviews into dialogue with fractured Compton autobiography, Kendrick Lamar bridged hip-hop's sample archive back to Black jazz and soul.",
        repliesTo: [
          {
            id: "mus-public-enemy",
            note: "Inherits politically urgent hip-hop album craft and layered historical consciousness.",
          },
          {
            id: "mus-j-dilla",
            note: "Combines Dilla-school beat elasticity with live jazz band interplay.",
          },
          {
            id: "mus-john-coltrane",
            note: "Channels Coltrane's spiritual saxophone urgency directly into contemporary hip-hop arrangements.",
          },
        ],
      },
      {
        id: "mus-streaming-ai",
        title: "Algorithmic Streaming, Short-Form Virality & Generative AI Audio",
        author: "Spotify, TikTok & Neural Audio Synthesis",
        year: "2008–Present",
        era: "mus-digital-global-ai",
        universalEra: "later",
        tradition: "electronic-screen-ai",
        tagline: "Reorganizes music around mood playlists, 15-second viral hooks, stem separation, and neural text-to-audio generation.",
        summary:
          "Platform algorithms reshaped song intros and album economics around immediate retention, while diffusion and transformer audio models now synthesize vocals, stems, and full tracks—reopening age-old debates over authorship and human expression.",
        repliesTo: [
          {
            id: "mus-daw-autotune",
            note: "Extends digital audio processing from laptop timelines into cloud-scale neural stem separation and synthesis.",
          },
          {
            id: "mus-max-martin",
            note: "Compresses pop's hook-first engineering to capture algorithmic skips and 15-second viral loops.",
          },
          {
            id: "mus-brian-eno",
            note: "Realizes Eno's generative ambient vision at planetary algorithmic scale—while sparking copyright and craft crises.",
          },
        ],
      },
    ],
  });
})();

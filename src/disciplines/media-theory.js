(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "media-theory",
    name: "Media Theory",
    shortName: "Media",
    color: "#e11d48",
    soft: "#ffe4e6",
    subtitle:
      "From Plato's complaint about writing and Gutenberg's press to McLuhan, Debord, Hall and the platforms: how each account of media answered the last",
    emptyIntro:
      "Media theory asks what the means of communication do to the people who use them. Plato worried that writing would ruin memory; the printing press made the Reformation and the newspaper made the public. In the twentieth century two lines formed: one studied effects and propaganda (Lippmann, Lasswell, Bernays, Lazarsfeld, agenda-setting), the other asked what the medium itself does (Innis, McLuhan, Ong, Kittler), while critical theory (Benjamin, Adorno, Debord, Baudrillard) and cultural studies (Hall, Williams) argued over mass culture. Since 1990 the questions have moved to networks, platforms, filter bubbles, censorship by flooding and language models.",
    storageKeys: {
      books: "ptree_custom_books_v1:media-theory",
      progress: "ptree_progress_v1:media-theory",
    },
    traditions: [
      { id: "rhetoric", label: "Rhetoric & Public Speech", color: "#b45309", soft: "#fef3c7" },
      { id: "print", label: "Writing, Print & Press Freedom", color: "#92400e", soft: "#ffedd5" },
      { id: "effects", label: "Crowds, Propaganda & Effects Research", color: "#b91c1c", soft: "#fee2e2" },
      { id: "critical", label: "Critical Theory & the Spectacle", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "medium", label: "Medium Theory & Media Ecology", color: "#0f766e", soft: "#ccfbf1" },
      { id: "cultural", label: "Cultural Studies & Audiences", color: "#be185d", soft: "#fce7f3" },
      { id: "network", label: "Information, Code & Networks", color: "#1d4ed8", soft: "#dbeafe" },
    ],
    eras: [
      { id: "media-ancient", label: "Speech, Writing and Rhetoric", period: "c. 370 BC – 59 BC", universalEra: "antiquity-roots" },
      { id: "media-woodblock", label: "Woodblock and Movable Type", period: "868 – 1377", universalEra: "early-medieval" },
      { id: "media-print", label: "The Printing Revolution", period: "1450 – 1605", universalEra: "renaissance-reformation" },
      { id: "media-press", label: "Press, Censorship and the Public", period: "1644 – 1791", universalEra: "early-modern" },
      { id: "media-mass", label: "Telegraph, Crowds and the Mass Press", period: "1844 – 1901", universalEra: "radical-19c" },
      { id: "media-propaganda", label: "Propaganda and Mass Culture", period: "1922 – 1949", universalEra: "twentieth-century" },
      { id: "media-medium", label: "The Medium Is the Message", period: "1950 – 1989", universalEra: "twentieth-century" },
      { id: "media-network", label: "Networks, Platforms and Machines That Write", period: "1990 – Present", universalEra: "later" },
    ],
    corePath: [
      "media-plato-phaedrus",
      "media-gutenberg",
      "media-luther",
      "media-milton",
      "media-lippmann",
      "media-benjamin",
      "media-adorno",
      "media-innis",
      "media-mcluhan",
      "media-debord",
      "media-hall",
      "media-postman",
      "media-kittler",
      "media-manovich",
      "media-habermas",
    ],
    books: [
      // ── Speech, Writing and Rhetoric ──
      {
        id: "media-plato-phaedrus",
        title: "Phaedrus: the Myth of Theuth",
        author: "Plato",
        year: "c. 370 BC",
        era: "media-ancient",
        tradition: "medium",
        tagline: "Writing will give people the appearance of wisdom and weaken their memories.",
        summary:
          "Near the end of the Phaedrus, Socrates tells how the Egyptian god Theuth offered writing to King Thamus as a drug (pharmakon) for memory. Thamus answers that it will produce forgetfulness: people will rely on external marks, and a written text cannot answer questions or choose its readers. It is the first surviving critique of a communication technology, and it is quoted in almost every later argument about new media, from print to the internet. Derrida's 'Plato's Pharmacy' (1968) made it a starting point of deconstruction.",
        repliesTo: [],
      },
      {
        id: "media-aristotle-rhetoric",
        title: "Rhetoric",
        author: "Aristotle",
        year: "c. 335 BC",
        era: "media-ancient",
        tradition: "rhetoric",
        tagline: "Persuasion through the speaker's character, the audience's emotions, and the argument.",
        summary:
          "Aristotle defined rhetoric as the ability to see the available means of persuasion in any case. He divided proofs into ethos (the speaker's character), pathos (the hearers' emotions) and logos (the argument itself), and speeches into deliberative, forensic and ceremonial. The Rhetoric was the founding text of the study of persuasion, and communication research in the twentieth century still borrowed its categories of source, message and audience.",
        repliesTo: [
          { id: "media-plato-phaedrus", note: "Answers Plato's suspicion of rhetoric with a systematic art of persuasion, which the Phaedrus had itself called for." },
        ],
      },
      {
        id: "media-acta-diurna",
        title: "Acta Diurna (the Daily Acts)",
        author: "Julius Caesar",
        year: "59 BC",
        era: "media-ancient",
        universalEra: "classical-late",
        tradition: "print",
        tagline: "Official news posted daily in the Forum: the first state gazette.",
        summary:
          "As consul in 59 BC Caesar ordered that the proceedings of the Senate and the people be published. The Acta, posted on boards in the Forum and copied by scribes for readers across the empire, carried official business, trials, births, deaths and marriages. Augustus later stopped publishing the Senate's debates. Historians treat the Acta as the first regular public news sheet and an early case of a government managing what the public is told.",
        repliesTo: [
          { id: "media-aristotle-rhetoric", note: "Adds written publication to the speaker's art as a way of reaching the public." },
        ],
      },

      // ── Woodblock and Movable Type ──
      {
        id: "media-dharani",
        title: "The Great Dharani Sutra of Bulguksa & the Hyakumantō Darani",
        author: "Buddhist printers of Silla and Nara",
        year: "c. 704 – 770",
        era: "media-woodblock",
        universalEra: "early-medieval",
        tradition: "print",
        tagline: "The oldest surviving prints were sealed inside pagodas, made to be effective and not to be read.",
        summary: "A small scroll found in a Bulguksa pagoda in 1966 is usually dated before 751; whether it was printed in Korea or China is disputed. Around 770 Empress Shōtoku of Japan had printed charms put into a million little pagodas.",
        repliesTo: [],
        repliesToExternal: [
          "Seal carving, stone rubbings and the Buddhist teaching that copying holy words earns merit"
        ]
      },
      {
        id: "media-diamond-sutra",
        title: "The Dunhuang Diamond Sutra",
        author: "Wang Jie (patron) and Tang woodblock printers",
        year: "868",
        era: "media-woodblock",
        tradition: "print",
        tagline: "The oldest printed book with a date: made 'for universal free distribution'.",
        summary:
          "A printed scroll of the Diamond Sutra, sealed in Cave 17 at Dunhuang and taken to London by Aurel Stein in 1907, ends with a colophon dated to 868: a man named Wang Jie had it made for free distribution on behalf of his parents. Woodblock printing had spread in Tang China with Buddhism, which valued copying scripture as merit, and was used for calendars, charms and dictionaries long before Europe printed.",
        repliesTo: [
          {
            id: "media-dharani",
            kind: "parallel",
            note: "Two early witnesses to Buddhist woodblock printing, from Silla and Tang."
          },
        ],
        repliesToExternal: ["Buddhist devotional copying of scripture; Tang and Silla woodblock prints (8th c.)"],
      },
      {
        id: "media-movable-type",
        title: "Movable Type: Bi Sheng and the Jikji",
        author: "Bi Sheng (described by Shen Kuo); Goryeo printers",
        year: "c. 1040 / 1377",
        era: "media-woodblock",
        universalEra: "medieval",
        tradition: "print",
        tagline: "Clay type in Song China, metal type in Korea, centuries before Gutenberg.",
        summary:
          "Shen Kuo's Dream Pool Essays (1088) describe how the commoner Bi Sheng made type from baked clay in the 1040s, set it in an iron frame and reused it. Korean printers of the Goryeo dynasty cast type in metal; the Jikji, a Buddhist anthology printed at Heungdeok Temple in 1377, is the oldest surviving book printed from movable metal type. Because Chinese needs thousands of characters, woodblocks remained more practical in East Asia, and the technique did not transform society there as it later did in Europe.",
        repliesTo: [
          { id: "media-diamond-sutra", note: "Replaces the carved page with reusable characters." },
        ],
      },

      // ── The Printing Revolution ──
      {
        id: "media-gutenberg",
        title: "The Printing Press and the 42-Line Bible",
        author: "Johannes Gutenberg",
        year: "c. 1450 – 1455",
        era: "media-print",
        tradition: "print",
        tagline: "Cast metal type, oil-based ink and a screw press: the first mass medium.",
        summary:
          "In Mainz Gutenberg combined a hand mould for casting uniform metal letters, an oil-based ink and a press adapted from wine and paper presses. His Bible of about 1455 was printed in perhaps 180 copies. Within fifty years presses operated in some 250 European towns and had produced millions of books. Later media theory, from McLuhan's Gutenberg Galaxy to Eisenstein's Printing Press as an Agent of Change, treats this as the model case of a technology that remakes a civilization.",
        repliesTo: [
          { id: "media-movable-type", kind: "parallel", note: "Reinvents movable type independently, in an alphabet of a few dozen letters where it pays off at scale." },
        ],
      },
      {
        id: "media-luther",
        title: "The Reformation Pamphlets",
        author: "Martin Luther (with Lucas Cranach's woodcuts)",
        year: "1517 – 1525",
        era: "media-print",
        tradition: "print",
        tagline: "The first media campaign: cheap pamphlets in German, printed everywhere at once.",
        summary:
          "Luther's Ninety-Five Theses spread across Germany within weeks in 1517, reprinted without his control. He then wrote short, cheap pamphlets in vernacular German, and printers reprinted them because they sold; in the early 1520s Luther was by far the most printed author in Europe. Cranach's woodcuts, such as the Passional Christi und Antichristi (1521), carried the message to those who could not read. Historians such as Andrew Pettegree call this the first mass-media event.",
        repliesTo: [
          { id: "media-gutenberg", note: "Turns the new press into a weapon of religious argument." },
        ],
      },
      {
        id: "media-index",
        title: "Index Librorum Prohibitorum (Index of Prohibited Books)",
        author: "Pope Paul IV; the Council of Trent",
        year: "1559 / 1564",
        era: "media-print",
        tradition: "print",
        tagline: "Censorship organized for the age of print.",
        summary:
          "In response to the flood of Protestant print, Paul IV issued the first papal Index of forbidden books in 1559, and the Council of Trent a revised version in 1564. Licensing and prior censorship spread through Catholic and Protestant states alike. The Index was updated until 1948 and abolished only in 1966. It is the first systematic attempt to control a mass medium, and the arguments against it run from Milton to modern free-speech law.",
        repliesTo: [
          { id: "media-luther", note: "Answers the Protestant pamphlet campaign with the control of print." },
        ],
      },
      {
        id: "media-relation",
        title: "Relation and the First Newspapers",
        author: "Johann Carolus",
        year: "1605",
        era: "media-print",
        tradition: "print",
        tagline: "News printed weekly, on a schedule: the newspaper is born.",
        summary:
          "In 1605 the Strasbourg bookseller Johann Carolus, who had been selling handwritten newsletters, petitioned the city to protect his new printed weekly, the Relation aller Fürnemmen und gedenckwürdigen Historien. It is generally counted as the first newspaper. Weeklies followed in Amsterdam, London and Paris (Renaudot's Gazette, 1631), and the first English daily, the Daily Courant, appeared in 1702. Periodicity, news on a fixed rhythm, became a defining feature of modern media.",
        repliesTo: [
          { id: "media-gutenberg", note: "Applies the press to regular news." },
        ],
        repliesToExternal: ["Handwritten commercial newsletters (the Fugger newsletters, Venetian avvisi)"],
      },

      // ── Press, Censorship and the Public ──
      {
        id: "media-milton",
        title: "Areopagitica",
        author: "John Milton",
        year: "1644",
        era: "media-press",
        tradition: "print",
        tagline: "Against licensing: let truth and falsehood grapple in open encounter.",
        summary:
          "Parliament's Licensing Order of 1643 required every book to be approved before printing. Milton's unlicensed pamphlet argued that prior censorship insults readers, cannot work, and stops truth from being tested against error; killing a good book, he wrote, is almost as bad as killing a man. His argument was narrower than modern free speech (he excluded Catholics), but it became a foundational text of press freedom; English licensing lapsed in 1695.",
        repliesTo: [
          { id: "media-index", note: "Attacks the system of prior licensing that the Index had made general." },
          { id: "media-relation", note: "Written amid the explosion of newsbooks and pamphlets during the English Civil War." },
        ],
      },
      {
        id: "media-spectator",
        title: "The Spectator and the Coffeehouse Public",
        author: "Joseph Addison & Richard Steele",
        year: "1711 – 1714",
        era: "media-press",
        tradition: "print",
        tagline: "Philosophy brought out of the closets into the clubs, tea-tables and coffeehouses.",
        summary:
          "The Spectator, a daily essay paper, set out to improve the manners and taste of a new middle-class readership. Read aloud and discussed in London's coffeehouses, it helped create the world of polite public conversation that Habermas later described as the bourgeois public sphere. It was copied across Europe and the American colonies, and it fixed the periodical essay as a form.",
        repliesTo: [
          { id: "media-milton", note: "Possible once licensing had lapsed in 1695 and the press could multiply." },
        ],
      },
      {
        id: "media-free-press",
        title: "The First Amendment and 'Newspapers Without a Government'",
        author: "Thomas Jefferson; James Madison and the First Congress",
        year: "1787 / 1791",
        era: "media-press",
        universalEra: "revolution-idealism",
        tradition: "print",
        tagline: "Congress shall make no law abridging the freedom of speech, or of the press.",
        summary:
          "In a 1787 letter Jefferson wrote that, forced to choose between a government without newspapers and newspapers without a government, he would choose the latter. The First Amendment, drafted by Madison and ratified in 1791, barred Congress from abridging freedom of the press. Its meaning was contested at once (the Sedition Act of 1798), but it became the strongest constitutional protection of the press in the world, and the American model of a commercial press free of state licensing.",
        repliesTo: [
          { id: "media-milton", note: "Writes Milton's case against licensing into a constitution." },
          { id: "media-spectator", note: "Protects the newspaper culture that grew from the essay papers of the 18th century." },
        ],
      },

      // ── Telegraph, Crowds and the Mass Press ──
      {
        id: "media-telegraph",
        title: "The Electric Telegraph: 'What Hath God Wrought'",
        author: "Samuel Morse; later read by Henry David Thoreau and James Carey",
        year: "1844",
        era: "media-mass",
        tradition: "network",
        tagline: "For the first time, a message travels faster than a messenger.",
        summary:
          "On 24 May 1844 Morse sent 'What hath God wrought' from Washington to Baltimore. The telegraph separated communication from transportation, made news a commodity sold by wire services (the Associated Press formed in 1846, Reuters in 1851) and synchronized markets and railway time. Thoreau doubted in Walden (1854) that Maine and Texas had anything important to say to each other. In 1983 James Carey argued that the telegraph was the decisive break of modern communication.",
        repliesTo: [
          { id: "media-free-press", note: "Feeds the free press with wire news and changes what news is." },
        ],
      },
      {
        id: "media-tarde",
        title: "The Laws of Imitation and Opinion and the Crowd",
        author: "Gabriel Tarde",
        year: "1890 / 1901",
        era: "media-mass",
        tradition: "effects",
        tagline: "The newspaper turns crowds into publics: people scattered apart who think alike.",
        summary:
          "Tarde explained society through imitation spreading from person to person. In L'opinion et la foule (1901) he argued, against Le Bon, that the age of crowds was giving way to the age of publics: dispersed readers joined only by reading the same newspaper at the same time, and conversation turned what they read into opinion. Long overshadowed by Durkheim, he was revived by Lazarsfeld and Katz and later by Bruno Latour.",
        repliesTo: [
          { id: "media-telegraph", note: "Analyses the daily press that the telegraph had made national." },
        ],
      },
      {
        id: "media-le-bon",
        title: "The Crowd: A Study of the Popular Mind",
        author: "Gustave Le Bon",
        year: "1895",
        era: "media-mass",
        tradition: "effects",
        tagline: "In a crowd the individual sinks into a suggestible collective mind.",
        summary:
          "Le Bon argued that people in a crowd lose their individuality and become credulous, emotional and open to suggestion, and that whoever understands crowds through images, repetition and prestige can lead them. The book was a best seller, read by Theodore Roosevelt, Mussolini and Hitler's propagandists, and taken up critically in Freud's Group Psychology (1921). It became the starting assumption that early propaganda and mass-communication research set out to test.",
        repliesTo: [
          { id: "media-tarde", note: "Borrows Tarde's idea of imitation; Tarde answers in 1901 that publics, not crowds, are the future." },
        ],
      },

      // ── Propaganda and Mass Culture ──
      {
        id: "media-lippmann",
        title: "Public Opinion",
        author: "Walter Lippmann",
        year: "1922",
        era: "media-propaganda",
        tradition: "effects",
        tagline: "The pictures in our heads: citizens act on a pseudo-environment the press supplies.",
        summary:
          "Lippmann, who had worked in American war propaganda in 1917–18, argued that the world is too large to know directly, so people respond to 'pictures in their heads' built from stereotypes and news. The press cannot supply truth, only signals, and democracy cannot rely on an informed public; he looked instead to expert bureaus and spoke of the 'manufacture of consent'. Dewey replied in The Public and Its Problems (1927). The book founded the study of public opinion and media effects.",
        repliesTo: [
          { id: "media-le-bon", note: "Moves from the irrational crowd to the misinformed public." },
          { id: "media-tarde", note: "Takes up the public of newspaper readers and asks what it actually knows." },
          { id: "media-plato-phaedrus", kind: "reception", note: "Opens with an epigraph from Plato's allegory of the cave." },
        ],
      },
      {
        id: "media-lasswell",
        title: "Propaganda Technique in the World War and 'Who Says What to Whom'",
        author: "Harold Lasswell",
        year: "1927 / 1948",
        era: "media-propaganda",
        tradition: "effects",
        tagline: "Who says what, in which channel, to whom, with what effect?",
        summary:
          "Lasswell's dissertation analysed Allied and German propaganda of 1914–18 and treated propaganda as a technique of modern government. His 1948 formula, who says what in which channel to whom with what effect, divided the field into control, content, media, audience and effects analysis, and organized American communication research for decades.",
        repliesTo: [
          { id: "media-lippmann", note: "Studies systematically the war propaganda Lippmann had helped produce." },
        ],
      },
      {
        id: "media-bernays",
        title: "Propaganda",
        author: "Edward Bernays",
        year: "1928",
        era: "media-propaganda",
        tradition: "effects",
        tagline: "Conscious manipulation of the habits and opinions of the masses is part of democracy.",
        summary:
          "Freud's nephew, who had worked for the American Committee on Public Information in the First World War, presented public relations as a profession. Propaganda argues that an 'invisible government' of persuaders necessarily organizes mass opinion, and should do so openly and skilfully. His campaigns included the 1929 'Torches of Freedom' march that promoted women's smoking for the American Tobacco Company. He later called the method 'the engineering of consent' (1947).",
        repliesTo: [
          { id: "media-lippmann", note: "Turns Lippmann's diagnosis of manufactured consent into a business." },
          { id: "media-le-bon", note: "Draws on crowd psychology to plan campaigns." },
        ],
      },
      {
        id: "media-benjamin",
        title: "Little History of Photography and The Work of Art in the Age of Its Technological Reproducibility",
        author: "Walter Benjamin",
        year: "1931 / 1935",
        era: "media-propaganda",
        tradition: "critical",
        tagline: "Photography and film strip the artwork of its aura and change how masses perceive.",
        summary:
          "Benjamin argued that technical reproduction changes perception itself. Copies destroy the 'aura' of the unique original, film trains audiences in distracted, collective attention, and the camera reveals an 'optical unconscious'. These changes could serve emancipation, but fascism aestheticized politics through mass spectacle, to which communism should answer by politicizing art. The essay, little noticed in his lifetime, became one of the most cited texts in media studies.",
        repliesTo: [
          { id: "media-lippmann", kind: "parallel", note: "Like Lippmann, sees the masses responding to images, but treats this as a change in perception, not a failure of information." },
        ],
        repliesToExternal: ["Bertolt Brecht's radio theory (1932) and Soviet montage cinema"],
      },
      {
        id: "media-adorno",
        title: "The Culture Industry: Enlightenment as Mass Deception",
        author: "Max Horkheimer & Theodor W. Adorno",
        year: "1944 / 1947",
        era: "media-propaganda",
        tradition: "critical",
        tagline: "Film, radio and magazines form one system that manufactures conformity.",
        summary:
          "In the central chapter of Dialectic of Enlightenment, written in exile in California, the authors argue that mass culture is produced industrially, standardized like any commodity, and trains consumers to accept the world as it is; amusement becomes an extension of work. Adorno had worked on Lazarsfeld's Princeton Radio Research Project and quarrelled with its method. The 'culture industry' became the defining concept of left criticism of mass media.",
        repliesTo: [
          { id: "media-benjamin", note: "Adorno's letters to Benjamin rejected his hopes for film; the chapter is the pessimistic answer." },
          { id: "media-lasswell", note: "Rejects administrative communication research that measures effects without asking about society." },
        ],
      },
      {
        id: "media-lazarsfeld",
        title: "The People's Choice and Personal Influence",
        author: "Paul Lazarsfeld (with Bernard Berelson, Hazel Gaudet and Elihu Katz)",
        year: "1944 / 1955",
        era: "media-propaganda",
        tradition: "effects",
        tagline: "Media influence flows through opinion leaders: the two-step flow.",
        summary:
          "Studying voters in Erie County, Ohio, during the 1940 election, Lazarsfeld's team found that campaign media mostly reinforced existing views, and that influence passed through 'opinion leaders' who paid attention to media and talked to others. Personal Influence (1955, with Katz) developed this two-step flow. The 'limited effects' model replaced fears of all-powerful propaganda in American research until the 1970s.",
        repliesTo: [
          { id: "media-lasswell", note: "Tests Lasswell's question about effects with survey panels." },
          { id: "media-le-bon", note: "Finds audiences far less suggestible than crowd psychology assumed." },
        ],
      },
      {
        id: "media-bush",
        title: "As We May Think",
        author: "Vannevar Bush",
        year: "1945",
        era: "media-propaganda",
        tradition: "network",
        tagline: "The memex: a desk that stores all one's books and links them by associative trails.",
        summary:
          "Bush, who had directed American wartime science, proposed in The Atlantic a machine, the memex, that would store a person's library on microfilm and let them link documents into trails, as the mind works by association. It inspired Douglas Engelbart's work on augmenting intellect and Ted Nelson's 'hypertext' (1965), and through them the web.",
        repliesTo: [
          { id: "media-relation", note: "Asks how to manage a flood of publications that print had made unmanageable." },
        ],
      },
      {
        id: "media-shannon-weaver",
        title: "The Mathematical Theory of Communication",
        author: "Claude Shannon & Warren Weaver",
        year: "1949",
        era: "media-propaganda",
        tradition: "network",
        tagline: "Source, transmitter, channel, noise, receiver: the transmission model of communication.",
        summary:
          "The book reprinted Shannon's 1948 paper with an introduction by Weaver, who suggested it applied not only to engineering but to all communication, at the levels of technical accuracy, meaning and effect. Its diagram of a source sending a signal through a noisy channel to a receiver became the textbook model of communication, and later cultural studies defined itself against it.",
        repliesTo: [
          { id: "media-lasswell", note: "Gives Lasswell's 'channel' a mathematical theory." },
        ],
      },

      // ── The Medium Is the Message ──
      {
        id: "media-innis",
        title: "Empire and Communications and The Bias of Communication",
        author: "Harold Innis",
        year: "1950 / 1951",
        era: "media-medium",
        tradition: "medium",
        tagline: "Durable media favour empires in time; light media favour empires in space.",
        summary:
          "The Canadian economic historian argued that every medium has a bias. Heavy, durable media such as stone and parchment favour tradition, religion and continuity in time; light, portable media such as papyrus and paper favour administration and expansion across space. Empires rise and fall with their 'monopolies of knowledge' over these media. He founded the Toronto School and was McLuhan's main source.",
        repliesTo: [
          { id: "media-plato-phaedrus", note: "Reads the Greek turn from oral tradition to writing as a shift in the bias of communication." },
          { id: "media-gutenberg", note: "Treats print and the newspaper as the space-biased media of modern empire." },
        ],
      },
      {
        id: "media-boorstin",
        title: "The Image: A Guide to Pseudo-Events in America",
        author: "Daniel J. Boorstin",
        year: "1961",
        era: "media-medium",
        tradition: "critical",
        tagline: "Pseudo-events staged to be reported, and celebrities known for being well known.",
        summary:
          "Boorstin, a historian, argued that Americans increasingly lived among 'pseudo-events': press conferences, interviews, televised debates and other happenings staged in order to be reported. Images replaced ideals, the hero gave way to the celebrity, 'a person known for his well-knownness', and travel to tourism. The book anticipated Debord and Baudrillard from a conservative-liberal standpoint.",
        repliesTo: [
          { id: "media-bernays", note: "Describes the world that public relations had built." },
          { id: "media-lippmann", note: "Extends Lippmann's pseudo-environment into a theory of manufactured events." },
        ],
      },
      {
        id: "media-ellul",
        title: "Propaganda: The Formation of Men's Attitudes",
        author: "Jacques Ellul",
        year: "1962",
        era: "media-medium",
        tradition: "critical",
        tagline: "Modern people need propaganda, and the educated need it most.",
        summary:
          "Ellul argued that propaganda is not lies told by bad regimes but a technique every modern society requires. Besides agitation propaganda that stirs action, there is 'integration propaganda' that adjusts people to society through education, advertising and news. Isolated mass individuals want it to make sense of more information than they can absorb, which makes the most informed the most susceptible.",
        repliesTo: [
          { id: "media-lasswell", note: "Treats propaganda as a technique, as Lasswell did, but as a total social one." },
          { id: "media-lazarsfeld", note: "Rejects the limited-effects view: propaganda works through the whole environment, not single messages." },
        ],
      },
      {
        id: "media-mcluhan",
        title: "The Gutenberg Galaxy and Understanding Media",
        author: "Marshall McLuhan",
        year: "1962 / 1964",
        era: "media-medium",
        tradition: "medium",
        tagline: "The medium is the message; media are extensions of ourselves; the global village.",
        summary:
          "McLuhan argued that what a medium does to the scale and pattern of human life matters more than its content. The Gutenberg Galaxy traces how print created linear, visual, individualist and nationalist 'typographic man'; Understanding Media treats every technology as an extension of the body or senses, divides media into 'hot' and 'cool', and predicts that electric media would retribalize the world into a 'global village'. He became a celebrity, and Wired later named him its patron saint.",
        repliesTo: [
          { id: "media-innis", note: "Develops Innis's theory of the bias of communication into an account of the senses." },
          { id: "media-gutenberg", note: "The Gutenberg Galaxy is about what print did to the Western mind." },
        ],
      },
      {
        id: "media-debord",
        title: "The Society of the Spectacle",
        author: "Guy Debord",
        year: "1967",
        era: "media-medium",
        tradition: "critical",
        tagline: "The spectacle is a social relation among people, mediated by images.",
        summary:
          "In 221 theses the Situationist Debord argued that in advanced capitalism 'all that once was directly lived has become mere representation'. The spectacle, commodity society appearing as images, separates people from their own activity and from each other, whether in the West's diffuse spectacle of consumption or the East's concentrated spectacle of the leader. The book was a text of May 1968; his Comments (1988) described an 'integrated spectacle' combining both.",
        repliesTo: [
          { id: "media-adorno", note: "Extends the critique of the culture industry to the whole of social life." },
          { id: "media-boorstin", kind: "parallel", note: "Makes Boorstin's 'image' society the core of capitalism." },
        ],
        repliesToExternal: ["Marx's commodity fetishism and Lukács's reification (History and Class Consciousness, 1923)"],
      },
      {
        id: "media-enzensberger",
        title: "Constituents of a Theory of the Media",
        author: "Hans Magnus Enzensberger",
        year: "1970",
        era: "media-medium",
        tradition: "critical",
        tagline: "Every receiver is a potential transmitter; the left should use the media, not despise them.",
        summary:
          "Writing in Kursbuch and New Left Review, Enzensberger criticized the New Left's cultural pessimism. Electronic media are in principle two-way, he argued, so their one-way broadcast form is a political choice; collective, interactive use could make every receiver a transmitter. He also criticized McLuhan as apolitical. The essay anticipated hopes later invested in video collectives, community radio and the internet.",
        repliesTo: [
          { id: "media-adorno", note: "Rejects the culture-industry thesis as defeatist." },
          { id: "media-mcluhan", note: "Takes McLuhan's attention to the medium but gives it a political economy." },
          { id: "media-benjamin", note: "Revives Benjamin's and Brecht's hopes for emancipatory media." },
        ],
      },
      {
        id: "media-baudrillard",
        title: "Requiem for the Media and The Gulf War Did Not Take Place",
        author: "Jean Baudrillard",
        year: "1972 / 1991",
        era: "media-medium",
        tradition: "critical",
        tagline: "Mass media are speech without response, and the televised war a simulation.",
        summary:
          "Answering Enzensberger, Baudrillard argued that media are defined by their form, a speech that forbids a reply, so putting them in other hands changes nothing. In three articles in 1991 he claimed that the Gulf War, as seen on television, was a one-sided, pre-scripted media event rather than a war in the old sense. Both texts apply his theory of simulation to media.",
        repliesTo: [
          { id: "media-enzensberger", note: "'Requiem for the Media' is a direct reply to Enzensberger." },
          { id: "media-mcluhan", note: "Radicalizes 'the medium is the message' into the end of meaning." },
          { id: "media-debord", note: "Goes beyond the spectacle: there is no reality behind the images to recover." },
        ],
      },
      {
        id: "media-mccombs-shaw",
        title: "The Agenda-Setting Function of Mass Media",
        author: "Maxwell McCombs & Donald Shaw",
        year: "1972",
        era: "media-medium",
        tradition: "effects",
        tagline: "The press may not tell people what to think, but it tells them what to think about.",
        summary:
          "Surveying undecided voters in Chapel Hill during the 1968 election, McCombs and Shaw found that the issues voters ranked as most important closely matched the issues the media covered most. The paper tested Bernard Cohen's 1963 suggestion that the press shapes what people think about. Agenda-setting, and the later work on framing and priming, ended the era of 'limited effects'.",
        repliesTo: [
          { id: "media-lazarsfeld", note: "Finds a powerful effect where the limited-effects model found little." },
          { id: "media-lippmann", note: "Tests Lippmann's 'pictures in our heads' with data." },
        ],
      },
      {
        id: "media-hall",
        title: "Encoding and Decoding in the Television Discourse",
        author: "Stuart Hall",
        year: "1973",
        era: "media-medium",
        tradition: "cultural",
        tagline: "Audiences decode messages in dominant, negotiated or oppositional ways.",
        summary:
          "At Birmingham's Centre for Contemporary Cultural Studies, Hall rejected both the transmission model and the idea of passive audiences. A programme is encoded with a preferred meaning within dominant codes, but viewers decode it from their own social positions: accepting it, negotiating with it, or reading it against the grain. The paper founded cultural studies' audience research and drew on Gramsci's hegemony and Barthes's semiotics.",
        repliesTo: [
          { id: "media-shannon-weaver", note: "Replaces the sender–channel–receiver model with a circuit of meaning." },
          { id: "media-adorno", note: "Rejects the picture of a manipulated, passive mass audience." },
          { id: "media-lazarsfeld", note: "Brings ideology and class into audience research." },
        ],
      },
      {
        id: "media-noelle-neumann",
        title: "The Spiral of Silence",
        author: "Elisabeth Noelle-Neumann",
        year: "1974 / 1980",
        era: "media-medium",
        tradition: "effects",
        tagline: "People who think they are in the minority fall silent, and so become one.",
        summary:
          "The founder of the Allensbach polling institute argued that people constantly sense the climate of opinion, largely from the media, and fear isolation. Those who believe their view is losing speak less, which makes it look weaker still, so opinion spirals. The theory became a standard model of public opinion and a common way of describing self-censorship. Critics noted her Nazi-era journalism, which she later disowned.",
        repliesTo: [
          { id: "media-tarde", note: "Revives Tarde's interest in opinion as conversation and imitation." },
          { id: "media-lazarsfeld", note: "Argues against limited effects that media shape what people think others think." },
        ],
      },
      {
        id: "media-williams",
        title: "Television: Technology and Cultural Form",
        author: "Raymond Williams",
        year: "1974",
        era: "media-medium",
        tradition: "cultural",
        tagline: "Broadcasting as 'flow', and technologies shaped by social choices, not the other way round.",
        summary:
          "Williams argued that television was developed and organized to serve social needs and interests, attacking McLuhan's technological determinism. Watching American TV he described 'flow': programmes, adverts and trailers forming one continuous sequence rather than separate works. The book shaped the cultural-studies view of media as institutions and practices.",
        repliesTo: [
          { id: "media-mcluhan", note: "Attacks McLuhan's technological determinism." },
          { id: "media-adorno", note: "Treats popular culture as a field of social meanings, not just domination." },
        ],
      },
      {
        id: "media-gerbner",
        title: "Living with Television: Cultivation Theory",
        author: "George Gerbner & Larry Gross",
        year: "1976",
        era: "media-medium",
        tradition: "effects",
        tagline: "Heavy viewers come to see the world as the screen shows it: the 'mean world syndrome'.",
        summary:
          "Gerbner's Cultural Indicators project counted violence on American television and surveyed viewers. Heavy viewers overestimated crime and their chances of being victims and were more fearful and mistrustful: television 'cultivates' a shared picture of reality over time rather than causing single effects. Cultivation became one of the most cited theories in communication research.",
        repliesTo: [
          { id: "media-lazarsfeld", note: "Looks for long-term cumulative effects instead of short-term persuasion." },
          { id: "media-lippmann", note: "Measures the 'pseudo-environment' television builds." },
        ],
      },
      {
        id: "media-virilio",
        title: "Speed and Politics and War and Cinema",
        author: "Paul Virilio",
        year: "1977 / 1984",
        era: "media-medium",
        tradition: "medium",
        tagline: "History is driven by speed; war and cinema are one logistics of perception.",
        summary:
          "Virilio, an urbanist who grew up in occupied France, founded 'dromology', the study of speed. Power belongs to whoever moves and transmits fastest, and as media approach the speed of light, distance and the time for political deliberation collapse. War and Cinema traces how military reconnaissance, film cameras and screens developed together. He coined the idea that every technology invents its own accident.",
        repliesTo: [
          { id: "media-mcluhan", note: "Shares McLuhan's focus on the medium but stresses speed and war." },
          { id: "media-telegraph", note: "Reads electric communication as the start of the collapse of distance." },
        ],
      },
      {
        id: "media-eisenstein",
        title: "The Printing Press as an Agent of Change",
        author: "Elizabeth Eisenstein",
        year: "1979",
        era: "media-medium",
        tradition: "medium",
        tagline: "Print's standardization and preservation drove the Renaissance, Reformation and science.",
        summary:
          "Eisenstein set out to test McLuhan's claims with historical scholarship. In two volumes she argued that print's power to standardize, reproduce and preserve texts ('typographical fixity') made possible the lasting Renaissance, the Reformation and the Scientific Revolution, by letting scholars compare data and correct errors. Adrian Johns's The Nature of the Book (1998) answered that fixity was a social achievement, not built into the press.",
        repliesTo: [
          { id: "media-mcluhan", note: "Tests the Gutenberg Galaxy against historical evidence." },
          { id: "media-gutenberg", note: "A history of what the press changed." },
          { id: "media-luther", note: "Treats the Reformation as a product of print." },
        ],
      },
      {
        id: "media-ong",
        title: "Orality and Literacy: The Technologizing of the Word",
        author: "Walter J. Ong",
        year: "1982",
        era: "media-medium",
        tradition: "medium",
        tagline: "Writing restructures consciousness; radio and television bring a 'secondary orality'.",
        summary:
          "McLuhan's former student, a Jesuit scholar, synthesized research on oral cultures, especially Milman Parry and Albert Lord's work on how Homer's poems were composed orally, and Eric Havelock's Preface to Plato (1963). Oral thought is additive, formulaic and close to life; writing and print make analysis, abstraction and the private self possible. Electronic media create a new 'secondary orality' resting on writing.",
        repliesTo: [
          { id: "media-mcluhan", note: "Puts McLuhan's intuitions on a scholarly footing." },
          { id: "media-plato-phaedrus", note: "Reads Plato's critique of writing as the reaction of a culture moving out of orality." },
          { id: "media-innis", note: "Continues the Toronto School's history of oral and written cultures." },
        ],
      },
      {
        id: "media-flusser",
        title: "Towards a Philosophy of Photography",
        author: "Vilém Flusser",
        year: "1983",
        era: "media-medium",
        tradition: "network",
        tagline: "The photographer plays inside the program of an apparatus.",
        summary:
          "Flusser, a Czech-Jewish philosopher who spent decades in Brazil, argued that history began with linear writing and is ending with 'technical images', images produced by apparatuses from scientific texts. The camera is a black box whose program the photographer exhausts while believing they create freely; society increasingly runs on such programs. In Into the Universe of Technical Images (1985) he imagined a telematic society of dialogue.",
        repliesTo: [
          { id: "media-benjamin", note: "Rethinks Benjamin's account of photography in terms of apparatus and program." },
          { id: "media-shannon-weaver", note: "Treats images as information produced by programs." },
        ],
      },
      {
        id: "media-postman",
        title: "Amusing Ourselves to Death",
        author: "Neil Postman",
        year: "1985",
        era: "media-medium",
        tradition: "medium",
        tagline: "Not Orwell's nightmare but Huxley's: we will be ruined by what we love.",
        summary:
          "Postman, who had founded a 'media ecology' program at New York University, contrasted the typographic culture of the Lincoln–Douglas debates, where audiences followed hours of argument, with television, which turns politics, religion, news and education into entertainment. Huxley, not Orwell, had foreseen the danger: not banned books but a public no longer interested in reading them. The book has been reread with each new medium.",
        repliesTo: [
          { id: "media-mcluhan", note: "Applies 'the medium is the message' as cultural criticism." },
          { id: "media-boorstin", note: "Extends Boorstin's critique of the image to all of public discourse." },
        ],
      },
      {
        id: "media-meyrowitz",
        title: "No Sense of Place",
        author: "Joshua Meyrowitz",
        year: "1985",
        era: "media-medium",
        tradition: "medium",
        tagline: "Electronic media dissolve the boundaries between social situations.",
        summary:
          "Meyrowitz combined McLuhan's medium theory with Erving Goffman's analysis of front and back regions. Television exposes the backstage behaviour of politicians, adults and men to everyone, blurring the lines between childhood and adulthood, masculine and feminine, leaders and led. The book explained the social effects of media through changes in who can see whom.",
        repliesTo: [
          { id: "media-mcluhan", note: "Combines medium theory with sociology." },
        ],
        repliesToExternal: ["Erving Goffman, The Presentation of Self in Everyday Life (1956)"],
      },
      {
        id: "media-kittler",
        title: "Discourse Networks 1800/1900 and Gramophone, Film, Typewriter",
        author: "Friedrich Kittler",
        year: "1985 / 1986",
        era: "media-medium",
        tradition: "network",
        tagline: "Media determine our situation: the human is what the technical media record.",
        summary:
          "Kittler applied Foucault's archaeology to technical media. Around 1800 literature and the 'soul' were produced by mothers teaching children to read; around 1900 the gramophone, film and typewriter split speech, image and writing into separate data streams, and the subject came apart with them. He insisted on hardware rather than meaning and ended with digital computers absorbing all media into one code. He founded German 'media archaeology'.",
        repliesTo: [
          { id: "media-mcluhan", note: "Takes McLuhan's primacy of media but drops his humanism: media extend nothing, they define the human." },
          { id: "media-shannon-weaver", note: "Treats media as Shannon did, as channels for storing, transmitting and processing data." },
        ],
        repliesToExternal: ["Michel Foucault's archaeology of knowledge and Jacques Lacan's psychoanalysis"],
      },
      {
        id: "media-herman-chomsky",
        title: "Manufacturing Consent: The Political Economy of the Mass Media",
        author: "Edward S. Herman & Noam Chomsky",
        year: "1988",
        era: "media-medium",
        tradition: "effects",
        tagline: "A free press serves power through five filters, without any censor.",
        summary:
          "Herman and Chomsky argued that commercial news in a free society serves elite interests through structural filters: concentrated ownership, dependence on advertising, reliance on official sources, organized 'flak' against unwelcome stories, and anticommunism. They compared coverage of 'worthy' victims of enemy states with 'unworthy' victims of US allies. Their 'propaganda model' was taken from Lippmann's phrase and became a standard left critique of the media.",
        repliesTo: [
          { id: "media-lippmann", note: "The title takes Lippmann's 'manufacture of consent' and turns it into an accusation." },
          { id: "media-bernays", note: "Describes the system of public relations and official sourcing Bernays helped build." },
          { id: "media-free-press", note: "Argues that a constitutionally free press can still function as propaganda." },
        ],
      },

      // ── Networks, Platforms and Machines That Write ──
      {
        id: "media-ohmynews",
        title: "OhmyNews: 'Every Citizen Is a Reporter'",
        author: "Oh Yeon-ho",
        year: "2000",
        era: "media-network",
        universalEra: "later",
        tradition: "network",
        tagline: "A Korean news site opens with 727 citizen reporters and no paper.",
        summary: "Editors checked and ranked stories sent in by thousands of ordinary people. The site was credited with a part in the presidential election of 2002. Its English and Japanese editions did not last.",
        repliesTo: [
          {
            id: "media-enzensberger",
            kind: "parallel",
            note: "Realises the kind of two-way medium that Enzensberger had asked for in 1970; no direct debt is documented.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Oh's work for the opposition magazine Mal",
          "The wide spread of broadband in South Korea"
        ]
      },
      {
        id: "media-manovich",
        title: "The Language of New Media",
        author: "Lev Manovich",
        year: "2001",
        era: "media-network",
        tradition: "network",
        tagline: "New media are numerical, modular, automated, variable and transcoded.",
        summary:
          "Manovich, who grew up in Moscow, read digital media through the history of cinema and the avant-garde. He set out five principles of new media and argued that the database, a collection with no fixed order, was replacing narrative as the central cultural form, while the interface became a new cultural language. The book helped found software studies.",
        repliesTo: [
          { id: "media-kittler", note: "Takes up the claim that the computer absorbs all earlier media." },
          { id: "media-flusser", note: "Develops the idea of images produced by programs." },
        ],
      },
      {
        id: "media-azuma",
        title: "Otaku: Japan's Database Animals",
        author: "Azuma Hiroki (東浩紀)",
        year: "2001",
        era: "media-network",
        tradition: "cultural",
        tagline: "Otaku consume a database of character traits, not stories.",
        summary:
          "Azuma argued that after the collapse of grand narratives, Japanese otaku culture no longer consumed stories but recombined elements drawn from a shared database of character features ('moe elements'), in fan works, games and anime. Borrowing Kojève's term, he called these consumers 'animals' who satisfy needs without the desire for meaning. The book became a key text for the study of anime, games and online culture.",
        repliesTo: [
          { id: "media-baudrillard", note: "Develops the postmodern theory of simulacra for a culture of copies without originals." },
          { id: "media-manovich", kind: "parallel", note: "Reaches the same database-versus-narrative idea the same year, from Japanese pop culture." },
        ],
        repliesToExternal: ["Ōtsuka Eiji's theory of 'narrative consumption' (1989)"],
      },
      {
        id: "media-galloway",
        title: "Protocol: How Control Exists after Decentralization",
        author: "Alexander R. Galloway",
        year: "2004",
        era: "media-network",
        tradition: "network",
        tagline: "The internet is not free of control; control lives in its protocols.",
        summary:
          "Against the idea of the internet as a space without hierarchy, Galloway showed that TCP/IP distributes control horizontally while DNS concentrates it in a hierarchy, and that technical standards govern behaviour as effectively as laws. Building on Deleuze's 'societies of control', he treated protocol as the form power takes in distributed networks, and hacking and tactical media as ways to exploit it.",
        repliesTo: [
          { id: "media-kittler", note: "Analyses hardware and code as Kittler taught, applied to networks." },
          { id: "media-enzensberger", note: "Answers the hope that two-way networks would by themselves free their users." },
        ],
        repliesToExternal: ["Gilles Deleuze, 'Postscript on the Societies of Control' (1990)"],
      },
      {
        id: "media-jenkins",
        title: "Convergence Culture",
        author: "Henry Jenkins",
        year: "2006",
        era: "media-network",
        tradition: "cultural",
        tagline: "Participatory culture: fans remix, and stories spread across media.",
        summary:
          "Jenkins, who had studied fans as 'textual poachers' (1992), argued that convergence is a cultural process: audiences take part in making and circulating media, and franchises like The Matrix tell 'transmedia' stories across film, games and comics. Fans, gamers and bloggers form knowledge communities that companies must court. The book shaped the optimistic view of Web 2.0.",
        repliesTo: [
          {
            id: "media-williams",
            note: "Jenkins argues, as Williams did, against treating technology as the sole cause of cultural change."
          },
          { id: "media-hall", note: "Extends active audiences from decoding to producing." },
          { id: "media-adorno", note: "Rejects the passive consumer of the culture industry." },
        ],
      },
      {
        id: "media-carr",
        title: "Is Google Making Us Stupid? and The Shallows",
        author: "Nicholas Carr",
        year: "2008 / 2010",
        era: "media-network",
        tradition: "medium",
        tagline: "The internet trains us to skim and weakens deep reading.",
        summary:
          "Carr's Atlantic essay and book argued that the web's links, notifications and multitasking reshape the brain's habits, trading sustained concentration for rapid scanning, and that Google's business depends on distraction. Drawing on neuroplasticity research and McLuhan, he renewed Plato's question about what a medium does to memory. The Shallows was a Pulitzer finalist in 2011.",
        repliesTo: [
          { id: "media-mcluhan", note: "Applies 'the medium is the message' to the web." },
          { id: "media-plato-phaedrus", note: "Revives Thamus's warning about outsourced memory." },
          { id: "media-postman", note: "Postman's critique of television, carried over to the internet." },
        ],
      },
      {
        id: "media-pariser",
        title: "The Filter Bubble",
        author: "Eli Pariser",
        year: "2011",
        era: "media-network",
        tradition: "network",
        tagline: "Personalization shows each of us a different internet, without telling us.",
        summary:
          "After Google personalized all searches in December 2009 and Facebook's news feed began filtering friends' posts, Pariser argued that algorithms were building invisible, individual information worlds that confirm what users already believe. The term 'filter bubble' entered everyday language. Later studies, including large experiments with Meta data in 2023, found the effect on polarization smaller and more complicated than he claimed.",
        repliesTo: [
          { id: "media-mccombs-shaw", note: "The agenda is now set by algorithms for each user separately." },
          { id: "media-galloway", note: "Shows control exercised through code that users do not see." },
        ],
      },
      {
        id: "media-turkle",
        title: "Alone Together",
        author: "Sherry Turkle",
        year: "2011",
        era: "media-network",
        tradition: "cultural",
        tagline: "We expect more from technology and less from each other.",
        summary:
          "Turkle, an MIT psychologist who had been hopeful about online identity in Life on the Screen (1995), reported from years of interviews that constant connection was making people, especially teenagers, avoid conversation and solitude alike, and that sociable robots offered the illusion of companionship without its demands. Reclaiming Conversation (2015) continued the argument.",
        repliesTo: [
          { id: "media-meyrowitz", note: "Studies how networked media dissolve the boundaries of place and presence." },
          { id: "media-jenkins", note: "A more anxious picture of online participation." },
        ],
      },
      {
        id: "media-king-pan-roberts",
        title: "How Censorship in China Allows Government Criticism",
        author: "Gary King, Jennifer Pan & Margaret Roberts",
        year: "2013 / 2017",
        era: "media-network",
        tradition: "effects",
        tagline: "China lets citizens criticize the state but deletes calls for collective action.",
        summary:
          "Analysing millions of Chinese social-media posts before and after deletion, the authors found that censors allowed criticism of officials but removed posts with potential to mobilize people, whatever their politics. A 2017 study estimated that the government fabricates about 448 million posts a year, mostly cheerleading meant to distract. Roberts's Censored (2018) described modern censorship as friction and flooding rather than outright bans.",
        repliesTo: [
          { id: "media-index", note: "Censorship rebuilt for the network age: less prohibition, more distraction." },
          { id: "media-herman-chomsky", note: "Studies an authoritarian system of filters empirically." },
        ],
      },
      {
        id: "media-gurri",
        title: "The Revolt of the Public and the Crisis of Authority",
        author: "Martin Gurri",
        year: "2014 / 2018",
        era: "media-network",
        tradition: "network",
        tagline: "A tsunami of information destroys the authority of elites but builds nothing.",
        summary:
          "Gurri, a former CIA media analyst, argued that the explosion of information after 2000 exposed the failures of governments, experts and media that had once controlled what the public knew. The networked public, in the Arab Spring, Occupy and the Indignados, could topple and negate but not govern, producing a politics of nihilism. The revised edition (2018) read Trump and Brexit the same way.",
        repliesTo: [
          { id: "media-lippmann", note: "Lippmann's experts lose their monopoly on the pictures in our heads." },
          { id: "media-tarde", note: "The dispersed public becomes an active, destructive force." },
        ],
      },
      {
        id: "media-bratton",
        title: "The Stack: On Software and Sovereignty",
        author: "Benjamin H. Bratton",
        year: "2015",
        era: "media-network",
        tradition: "network",
        tagline: "Planetary computation as an accidental megastructure with its own sovereignty.",
        summary:
          "Bratton described planetary-scale computation as a 'stack' of six layers (Earth, Cloud, City, Address, Interface and User) that together form a new kind of political geography alongside, and against, the states. Cloud platforms such as Google act as quasi-sovereigns, drawing borders and governing users. The book became central to design theory and debates about platform power.",
        repliesTo: [
          { id: "media-galloway", note: "Scales Galloway's protocol up to a planetary architecture." },
          { id: "media-kittler", note: "Continues the analysis of computation as the infrastructure of culture and power." },
        ],
        repliesToExternal: ["Carl Schmitt, The Nomos of the Earth (1950)"],
      },
      {
        id: "media-tufekci",
        title: "Twitter and Tear Gas",
        author: "Zeynep Tufekci",
        year: "2017",
        era: "media-network",
        tradition: "network",
        tagline: "Networked movements mobilize fast but lack the capacity built by slow organizing.",
        summary:
          "Tufekci, who had studied the protests in Tahrir Square and Gezi Park, argued that social media let movements gather huge crowds without leaders or long preparation, but that this skipped the organizing that builds the capacity to negotiate, adapt and endure. Governments learned to respond not by blocking information but by flooding, distracting and discrediting.",
        repliesTo: [
          { id: "media-gurri", note: "Explains why the networked revolts Gurri describes could negate but not build." },
          { id: "media-king-pan-roberts", note: "Generalizes the finding that censorship now works by distraction and flooding." },
        ],
      },
      {
        id: "media-stochastic-parrots",
        title: "On the Dangers of Stochastic Parrots",
        author: "Emily M. Bender, Timnit Gebru, Angelina McMillan-Major & Margaret Mitchell",
        year: "2021",
        era: "media-network",
        tradition: "network",
        tagline: "Language models stitch together forms without meaning, and their scale hides the costs.",
        summary:
          "The paper argued that ever-larger language models mimic the statistical patterns of text without understanding, reproduce the biases of their training data, cost a great deal of energy, and produce fluent output that readers take as meaningful. Google's dismissal of Gebru while the paper was under internal review, in December 2020, made it famous. When ChatGPT appeared in 2022, 'stochastic parrot' became a standard term in the debate about what machine-written text is.",
        repliesTo: [
          { id: "media-shannon-weaver", note: "Shannon's statistical model of text, scaled up, produces language without the semantic level Weaver asked about." },
          { id: "media-plato-phaedrus", note: "Plato's complaint about writing returns: a text that cannot answer for what it says." },
        ],
      },
      {
        id: "media-habermas",
        title: "A New Structural Transformation of the Public Sphere",
        author: "Jürgen Habermas",
        year: "2022",
        era: "media-network",
        tradition: "critical",
        tagline: "Platforms make everyone an author and fragment the public into semi-publics.",
        summary:
          "Sixty years after The Structural Transformation of the Public Sphere, Habermas returned to the subject. Digital platforms, he argued, have freed users from the gatekeepers of the press but not taught them its editorial standards, so the public sphere dissolves into fragmented, self-reinforcing semi-publics in which the distinction between public and private blurs, threatening the deliberation democracy needs. He called for regulation to preserve an inclusive public sphere.",
        repliesTo: [
          { id: "media-spectator", note: "Returns to the coffeehouse public of the 18th century to measure what platforms have done to it." },
          { id: "media-pariser", note: "Takes up the fragmentation of the public that the filter-bubble debate described." },
          { id: "media-gurri", note: "Like Gurri, sees the collapse of gatekeeping, but defends deliberative democracy." },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "rhetoric-propaganda",
    name: "Rhetoric, Propaganda & Persuasion",
    shortName: "Rhetoric",
    color: "#881337",
    soft: "#ffe4e6",
    subtitle:
      "From Athenian sophists, Aristotelian appeals, and medieval preaching manuals through Reformation pamphlet wars, Bernaysian PR, and totalitarian agitprop to cognitive framing, behavioral nudges, and algorithmic AI persuasion.",
    emptyIntro:
      "Pick any treatise, pamphlet, or media study to trace how the arts of public persuasion and engineered consent reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:rhetoric-propaganda",
      progress: "ptree_progress_v1:rhetoric-propaganda",
    },
    traditions: [
      { id: "classical-rhetoric", label: "Classical & Civic Rhetoric", color: "#881337", soft: "#ffe4e6" },
      { id: "sacred-print", label: "Sacred Homiletics & Print Polemics", color: "#b45309", soft: "#fef3c7" },
      { id: "mass-publics", label: "Crowd Psychology, Press & Public Opinion", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "state-propaganda", label: "State Agitprop, PR & Political Spin", color: "#991b1b", soft: "#fee2e2" },
      { id: "critical-semiotics", label: "Language, Media & Critical Theory", color: "#0f766e", soft: "#ccfbf1" },
      { id: "behavioral-digital", label: "Behavioral Nudges, Memetics & AI Persuasion", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      { id: "rhet-antiquity", label: "Sophists, Attic Oratory & Aristotelian Rhetoric", period: "c. 470 – 230 BC", universalEra: "antiquity-roots" },
      { id: "rhet-imperial-sacred", label: "Roman Oratory, Second Sophistic & Sacred Homiletics", period: "80 BC – 426 AD", universalEra: "classical-late" },
      { id: "rhet-medieval", label: "Ars Dictaminis, Scholastic Disputation & Preaching", period: "c. 1087 – 1450", universalEra: "medieval" },
      { id: "rhet-renaissance-print", label: "Humanist Copia, Pamphlet Wars & Public Sphere", period: "1512 – 1784", universalEra: "renaissance-reformation" },
      { id: "rhet-revolutions-mass", label: "Revolutionary Broadsides, Mass Press & Crowd Psychology", period: "1776 – 1919", universalEra: "revolution-idealism" },
      { id: "rhet-20c-propaganda", label: "PR Engineering, Totalitarian Agitprop & Media Critique", period: "1922 – 1988", universalEra: "twentieth-century" },
      { id: "rhet-digital-ai", label: "Framing, Memetics, Algorithmic Feeds & AI Persuasion", period: "1976 – Present", universalEra: "later" },
    ],
    corePath: [
      "rhet-gorgias-sophists",
      "rhet-plato-rhetoric",
      "rhet-aristotle-rhetoric",
      "rhet-cicero-de-oratore",
      "rhet-quintilian-institutio",
      "rhet-augustine-doctrina",
      "rhet-ars-praedicandi",
      "rhet-erasmus-copia",
      "rhet-reformation-pamphlets",
      "rhet-milton-areopagitica",
      "rhet-paine-common-sense",
      "rhet-le-bon-crowd",
      "rhet-creel-committee",
      "rhet-lippmann-public-opinion",
      "rhet-bernays-propaganda",
      "rhet-goebbels-riefenstahl",
      "rhet-orwell-language",
      "rhet-ellul-propaganda",
      "rhet-herman-chomsky",
      "rhet-lakoff-framing",
      "rhet-cambridge-analytica",
      "rhet-ai-persuasion",
    ],
    books: [
      // === ERA 1: SOPHISTS, ATTIC ORATORY & ARISTOTELIAN RHETORIC (7) ===
      {
        id: "rhet-corax-tisias",
        title: "Art of Rhetoric (Technē Rhētorikē) & Arguments from Probability",
        author: "Corax & Tisias of Syracuse",
        year: "c. 467 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Systematizes courtroom persuasion around eikos (plausible probability) after Syracuse's democratic overthrow of tyranny.",
        summary:
          "When Sicilian citizens sued to reclaim property confiscated by tyrants, Corax and Tisias codified speech structure (proem, narration, proof, epilogue) and taught how to argue from likelihood rather than missing documents.",
        repliesTo: [],
      },
      {
        id: "rhet-gorgias-sophists",
        title: "Encomium of Helen & Sophistic Teaching",
        author: "Gorgias of Leontini & Protagoras",
        year: "c. 430–415 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Declares speech a 'powerful lord' that drugs and enchants the soul—and teaches citizens to make the weaker argument appear stronger.",
        summary:
          "Traveling sophists turned persuasion into a paid civic technology in democratic Athens, treating kairos (timely delivery), antithesis, and rhythmic prose as forces capable of reshaping political reality.",
        repliesTo: [
          {
            id: "rhet-corax-tisias",
            note: "Expands Sicilian courtroom probability into philosophical relativism and intoxicating poetic prose.",
          },
        ],
      },
      {
        id: "rhet-isocrates-against-sophists",
        title: "Against the Sophists & Antidosis",
        author: "Isocrates",
        year: "c. 390–353 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Reclaims logos as civic paideia—arguing that noble eloquence shapes statesmanlike judgment where mere handbooks sell cheap tricks.",
        summary:
          "Founding Athens's premier rhetorical school, Isocrates attacked both rigid philosophical abstraction and mercenary sophists, rooting political leadership in cultivated public discourse.",
        repliesTo: [
          {
            id: "rhet-gorgias-sophists",
            note: "Disciplines Gorgianic stylistic dazzle into lifelong ethical education for Athenian statesmen.",
          },
        ],
      },
      {
        id: "rhet-plato-rhetoric",
        title: "Gorgias & Phaedrus",
        author: "Plato",
        year: "c. 380–370 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Condemns sophistic rhetoric as flattering 'pastry-baking' for the ignorant crowd—yet sketches a true psychagogia (soul-leading) grounded in dialectic.",
        summary:
          "In Gorgias, Plato contrasts truth-seeking philosophy with manipulative crowd-pleasing; in Phaedrus, he rehabilitates persuasion as an art requiring knowledge of both truth and the listener's soul.",
        repliesTo: [
          {
            id: "rhet-gorgias-sophists",
            note: "Indicts sophistic persuasion as amoral flattery severed from knowledge of the good.",
          },
        ],
      },
      {
        id: "rhet-demosthenes-philippics",
        title: "Philippics & On the Crown",
        author: "Demosthenes",
        year: "351–330 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Forges deliberative invective into a weapon of urgent civic warning—and defines rhetorical delivery (hypokrisis) as the soul of persuasion.",
        summary:
          "Battling Philip II of Macedon and rival orator Aeschines, Demosthenes showed how compressed syntax, rhythm, and moral urgency could mobilize a fractured assembly.",
        repliesTo: [
          {
            id: "rhet-isocrates-against-sophists",
            note: "Translates Isocratean civic ideals into fierce, adversarial assembly combat.",
          },
        ],
      },
      {
        id: "rhet-aristotle-rhetoric",
        title: "Rhetoric (Rhētorikē)",
        author: "Aristotle",
        year: "c. 350–330 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "classical-rhetoric",
        tagline: "Defines rhetoric as discovering the available means of persuasion—and codifies ethos, pathos, logos, the enthymeme, and three speech genres.",
        summary:
          "Bridging Plato's critique and sophistic practice, Aristotle mapped forensic, deliberative, and epideictic speaking, grounding persuasion in speaker character, audience emotion, and probabilistic reasoning.",
        repliesTo: [
          {
            id: "rhet-plato-rhetoric",
            note: "Answers Plato's demand for a psychological and logical foundation by pairing rhetoric with dialectic.",
          },
          {
            id: "rhet-gorgias-sophists",
            note: "Replaces ad-hoc sophistic showpieces with a systematic taxonomy of proofs and topoi.",
          },
        ],
      },
      {
        id: "rhet-guiguzi-hanfeizi",
        title: "Guiguzi & Han Feizi ('Difficulties of Persuasion')",
        author: "Warring States Persuaders & Han Feizi",
        year: "c. 300–233 BC",
        era: "rhet-antiquity",
        universalEra: "antiquity-roots",
        tradition: "state-propaganda",
        tagline: "Analyzes upward persuasion before autocratic rulers—mapping flattery, concealment, psychological hooks, and the mortal peril of advising kings.",
        summary:
          "Unlike Athenian assembly rhetoric among equals, Chinese Warring States treatises anatomized courtly persuasion under hierarchy, advising counselors how to read a monarch's secret fears and vanities.",
        repliesTo: [],
      },

      // === ERA 2: ROMAN ORATORY, SECOND SOPHISTIC & SACRED HOMILETICS (5) ===
      {
        id: "rhet-cicero-de-oratore",
        title: "De Oratore & Orator",
        author: "Marcus Tullius Cicero",
        year: "55–46 BC",
        era: "rhet-imperial-sacred",
        universalEra: "classical-late",
        tradition: "classical-rhetoric",
        tagline: "Synthesizes Roman law, Greek philosophy, and the five canons of rhetoric—defining the ideal orator's threefold duty: to teach, delight, and move.",
        summary:
          "Cicero united invention, arrangement, style, memory, and delivery with broad liberal learning, arguing that republican liberty depends on eloquent statesmen who fuse wisdom with style.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Adapts Aristotle's tripartite proofs into the Roman triad of docere, delectare, and movere.",
          },
          {
            id: "rhet-isocrates-against-sophists",
            note: "Revives Isocrates' union of philosophical breadth and civic statesmanship.",
          },
          {
            id: "rhet-demosthenes-philippics",
            note: "Models his own Philippics against Mark Antony on Demosthenes' anti-Macedonian invective.",
          },
        ],
      },
      {
        id: "rhet-longinus-sublime",
        title: "On the Sublime (Peri Hypsous)",
        author: "Pseudo-Longinus",
        year: "c. 1st c. AD",
        era: "rhet-imperial-sacred",
        universalEra: "classical-late",
        tradition: "classical-rhetoric",
        tagline: "Distinguishes technical persuasion from ekplēxis—the thunderbolt of elevated language that overwhelms listeners into involuntary assent.",
        summary:
          "Moving beyond rulebooks of tropes, Longinus argued that grandeur of thought and vehement passion bypass analytical resistance, seizing the audience before judgment can intervene.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Shifts focus from calculated probabilistic proof to ecstatic emotional transport.",
          },
          {
            id: "rhet-demosthenes-philippics",
            note: "Celebrates Demosthenes' lightning-like intensity as the summit of rhetorical sublimity.",
          },
        ],
      },
      {
        id: "rhet-quintilian-institutio",
        title: "Institutio Oratoria (Institutes of Oratory)",
        author: "Marcus Fabius Quintilianus",
        year: "95 AD",
        era: "rhet-imperial-sacred",
        universalEra: "classical-late",
        tradition: "classical-rhetoric",
        tagline: "Codifies the lifelong curriculum of rhetoric and defines the orator as 'vir bonus dicendi peritus'—a good person skilled in speaking.",
        summary:
          "Across twelve books, Quintilian mapped rhetorical training from infancy to the bar, insisting that genuine moral character underpins persuasive authority even under imperial rule.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Turns Cicero's philosophical dialogue into Rome's comprehensive educational textbook.",
          },
        ],
      },
      {
        id: "rhet-second-sophistic",
        title: "Lives of the Sophists & Imperial Panegyrics",
        author: "Philostratus, Aelius Aristides & Libanius",
        year: "2nd–4th c. AD",
        era: "rhet-imperial-sacred",
        universalEra: "classical-late",
        tradition: "classical-rhetoric",
        tagline: "Transforms rhetoric into dazzling public spectacle and imperial praise once Roman autocracy forecloses free deliberative debate.",
        summary:
          "Without sovereign assemblies to persuade, Second Sophistic virtuosos drew stadium crowds through improvised declamations and ornate panegyrics that legitimized emperors and civic elites.",
        repliesTo: [
          {
            id: "rhet-gorgias-sophists",
            note: "Reclaims the title 'sophist' and restores epideictic display to cultural supremacy.",
          },
          {
            id: "rhet-quintilian-institutio",
            note: "Pushes rhetorical school exercises (suasoriae and controversiae) from training drills into public performance art.",
          },
        ],
      },
      {
        id: "rhet-augustine-doctrina",
        title: "On Christian Doctrine (De Doctrina Christiana, Book IV)",
        author: "Augustine of Hippo",
        year: "397–426 AD",
        era: "rhet-imperial-sacred",
        universalEra: "classical-late",
        tradition: "sacred-print",
        tagline: "Baptizes Ciceronian eloquence for Christian preaching—arguing that truth must not go unarmed while falsehood speaks persuasively.",
        summary:
          "A former imperial professor of rhetoric, Augustine adapted Cicero's plain, middle, and grand styles to scriptural homiletics so preachers could instruct, delight, and move congregations to charity.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Reorients Cicero's three duties and three style levels from the Roman forum to the Christian pulpit.",
          },
          {
            id: "rhet-quintilian-institutio",
            note: "Subordinates pagan rhetorical training to moral formation and scriptural exegesis.",
          },
        ],
      },

      // === ERA 3: ARS DICTAMINIS, SCHOLASTIC DISPUTATION & PREACHING (5) ===
      {
        id: "rhet-alcuin-charlemagne",
        title: "Dialogue on Rhetoric and the Virtues",
        author: "Alcuin of York",
        year: "c. 794",
        era: "rhet-medieval",
        universalEra: "early-medieval",
        tradition: "classical-rhetoric",
        tagline: "Charlemagne asks, Alcuin answers: Roman court oratory is repackaged for a Frankish king.",
        summary: "The dialogue teaches the parts of rhetoric as tools for settling disputes and ends with the four cardinal virtues. It is one of the first medieval textbooks to recover Cicero's rhetoric as an art of government.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Restates Ciceronian rhetoric, mainly from the youthful On Invention, for use at a royal court.",
            cross: false
          },
          {
            id: "rhet-augustine-doctrina",
            kind: "inheritance",
            note: "Joins pagan eloquence to Christian virtue, as Augustine had allowed.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Cicero's De inventione and the Ars rhetorica of Julius Victor"
        ]
      },
      {
        id: "rhet-ars-dictaminis",
        title: "Flowers of Rhetoric (Flores Rhetorici) & Ars Dictaminis",
        author: "Alberic of Monte Cassino & Lawrence of Aquileia",
        year: "c. 1087–1300",
        era: "rhet-medieval",
        universalEra: "medieval",
        tradition: "sacred-print",
        tagline: "Converts classical oratory into standardized manuals of administrative letter-writing, papal bulls, and diplomatic hierarchy.",
        summary:
          "In medieval chanceries and Italian communes, ars dictaminis codifed salutations, petitions, and rhythmic prose endings (cursus) to project institutional authority across distance.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Adapts Cicero's speech divisions into the five-part medieval official letter.",
          },
          {
            id: "rhet-augustine-doctrina",
            note: "Applies ecclesiastical eloquence to papal and clerical correspondence.",
          },
        ],
      },
      {
        id: "rhet-ars-praedicandi",
        title: "Summa de Arte Praedicatoria & Mendicant Preaching Manuals",
        author: "Alan of Lille, Robert of Basevorn & Thomas of Chobham",
        year: "c. 1190–1322",
        era: "rhet-medieval",
        universalEra: "medieval",
        tradition: "sacred-print",
        tagline: "Engineers the thematic sermon—using biblical themes, exempla, and emotional appeals to mobilize mass medieval congregations.",
        summary:
          "Franciscan and Dominican preaching handbooks turned Europe's pulpits into the first mass-communication network, tailoring moral persuasion to merchants, knights, and townsfolk.",
        repliesTo: [
          {
            id: "rhet-augustine-doctrina",
            note: "Systematizes Augustine's pastoral rhetoric into scholastic sermon blueprints and exempla collections.",
          },
        ],
      },
      {
        id: "rhet-poetria-nova",
        title: "Poetria Nova (The New Poetics)",
        author: "Geoffrey of Vinsauf",
        year: "c. 1210",
        era: "rhet-medieval",
        universalEra: "medieval",
        tradition: "classical-rhetoric",
        tagline: "Becomes Europe's premier handbook of amplification, digression, and ornate figuration for both verse and prose.",
        summary:
          "Treating composition as architectural design, Geoffrey taught generations of medieval writers how to expand, abbreviate, and emotionally color any subject for maximum persuasive impact.",
        repliesTo: [
          {
            id: "rhet-quintilian-institutio",
            note: "Codifies classical figures of thought and speech into memorable medieval craft rules.",
          },
          {
            id: "rhet-ars-dictaminis",
            note: "Supplies stylistic ornament for both poetic compositions and formal dictamen.",
          },
        ],
      },
      {
        id: "rhet-scholastic-disputatio",
        title: "Ars Magna & Medieval Scholastic Disputatio",
        author: "Ramon Llull & University Masters",
        year: "c. 1274–1308",
        era: "rhet-medieval",
        universalEra: "medieval",
        tradition: "sacred-print",
        tagline: "Builds combinatorial logic engines and formal disputation rules to persuade non-Christians and settle doctrinal disputes.",
        summary:
          "In university quaestiones and Llull's missionary Ars Magna, medieval thinkers tried to make interfaith and theological persuasion mechanically compelling through shared axioms.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Privileges strict syllogistic dialectic over civic pathos in university debate.",
          },
          {
            id: "rhet-ars-praedicandi",
            note: "Extends mendicant preaching outreach into structured apologetic disputation.",
          },
        ],
      },
      {
        id: "rhet-chancery-pizan",
        title: "The Treasure of the City of Ladies & Civic Chancery Rhetoric",
        author: "Christine de Pizan & Brunetto Latini",
        year: "1260–1405",
        era: "rhet-medieval",
        universalEra: "medieval",
        tradition: "classical-rhetoric",
        tagline: "Brings vernacular rhetoric into Italian city-states and royal courts—counseling women and citizens on strategic speech and reputation.",
        summary:
          "Latini translated Cicero into Tuscan civic politics while Christine de Pizan wrote pragmatic guides on how queens, noblewomen, and townswomen wield prudent speech inside patriarchal courts.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Reclaims Cicero's civic-political framing for vernacular communes and courtly diplomacy.",
          },
          {
            id: "rhet-ars-dictaminis",
            note: "Bridges formal chancery letter-writing with vernacular political counsel.",
          },
        ],
      },

      // === ERA 4: HUMANIST COPIA, PAMPHLET WARS & PUBLIC SPHERE (8) ===
      {
        id: "rhet-erasmus-copia",
        title: "De Duplici Copia Verborum ac Rerum (Foundations of the Abundant Style)",
        author: "Desiderius Erasmus",
        year: "1512",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "classical-rhetoric",
        tagline: "Trains Renaissance Europe in verbal abundance and commonplace notebooks—demonstrating 150+ ways to vary a single sentence.",
        summary:
          "Adopted in grammar schools across Europe (including Shakespeare's), Erasmus's Copia fused Quintilian's pedagogy with movable type to multiply persuasive nuance, wit, and topical invention.",
        repliesTo: [
          {
            id: "rhet-quintilian-institutio",
            note: "Revives classical rhetorical pedagogy in place of dry medieval grammar manuals.",
          },
          {
            id: "rhet-poetria-nova",
            note: "Replaces Geoffrey's rigid medieval amplification formulas with classical flexibility and copia.",
          },
        ],
      },
      {
        id: "rhet-machiavelli-civic",
        title: "The Prince & Discourses on Livy",
        author: "Niccolò Machiavelli",
        year: "1513–1532",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "state-propaganda",
        tagline: "Strips away Ciceronian moralism to expose political persuasion as calculated appearance—teaching rulers to seem virtuous while mastering fear and spectacle.",
        summary:
          "Using biting rhetorical irony and Livian exempla, Machiavelli showed how republics rely on civic oratory and religion to channel tumult, while princes rule through theatrical illusion.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Subverts Cicero's moral union of wisdom and honesty by prioritizing effectual political truth.",
          },
          {
            id: "rhet-guiguzi-hanfeizi",
            note: "Echoes Legalist realism on how rulers manage perception, fear, and dissimulation.",
          },
        ],
      },
      {
        id: "rhet-reformation-pamphlets",
        title: "To the Christian Nobility & Reformation Flugschriften",
        author: "Martin Luther, Lucas Cranach & Print Polemicists",
        year: "1517–1545",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "sacred-print",
        tagline: "Unleashes the first mass-media pamphlet war—pairing vernacular polemics with woodcut caricatures to bypass clerical gatekeepers.",
        summary:
          "Within years, millions of cheap vernacular pamphlets and satirical Cranach woodcuts turned theological disputes into popular political mobilization across German towns.",
        repliesTo: [
          {
            id: "rhet-ars-praedicandi",
            note: "Translates oral mendicant sermon urgency into cheap, reproducible vernacular print.",
          },
          {
            id: "rhet-erasmus-copia",
            note: "Deploys humanist philology and satirical invective against papal authority.",
          },
        ],
      },
      {
        id: "rhet-ramus-dialectic",
        title: "Arguments in Rhetoric against Quintilian",
        author: "Petrus Ramus",
        year: "1549",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "classical-rhetoric",
        tagline: "Splits logic from rhetoric—assigning invention and arrangement to dialectic while reducing rhetoric to ornament and delivery.",
        summary:
          "Ramus's curricular revolution shaped Protestant and Enlightenment schooling, stripping rhetoric of reasoning and setting up the modern split between 'plain fact' and 'mere rhetoric.'",
        repliesTo: [
          {
            id: "rhet-quintilian-institutio",
            note: "Directly attacks Quintilian's five-canon synthesis and moral definition of the orator.",
          },
          {
            id: "rhet-scholastic-disputatio",
            note: "Streamlines scholastic logic into binary method tables separated from stylistic ornament.",
          },
        ],
      },
      {
        id: "rhet-propaganda-fide",
        title: "Sacra Congregatio de Propaganda Fide & Counter-Reformation Missions",
        author: "Pope Gregory XV, Jesuit Colleges & Baroque Sacred Oratory",
        year: "1622",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "sacred-print",
        tagline: "Coins the modern word 'propaganda'—establishing a centralized Vatican bureau to coordinate global printing presses, seminaries, and theatrical persuasion.",
        summary:
          "Tasked with propagating Catholic doctrine against Protestantism and across colonized continents, the Congregation fused Ratio Studiorum rhetoric, multilingual presses, and Baroque spectacle.",
        repliesTo: [
          {
            id: "rhet-reformation-pamphlets",
            note: "Counters Protestant print insurgency with an institutionalized, global doctrinal apparatus.",
          },
          {
            id: "rhet-ars-praedicandi",
            note: "Elevates medieval preaching orders into a centralized bureaucratic communications ministry.",
          },
        ],
      },
      {
        id: "rhet-milton-areopagitica",
        title: "Areopagitica: A Speech for the Liberty of Unlicens'd Printing",
        author: "John Milton",
        year: "1644",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "mass-publics",
        tagline: "Defends unlicensed print during the English Civil War—arguing that truth conquers falsehood only in open, free encounter.",
        summary:
          "Modeled on Isocrates' Areopagiticus, Milton's unlicensed pamphlet against Parliament's censorship ordinance became the foundational manifesto of press freedom and the marketplace of ideas.",
        repliesTo: [
          {
            id: "rhet-reformation-pamphlets",
            note: "Turns Civil War pamphlet culture into a principled defense of free public debate.",
          },
          {
            id: "rhet-cicero-de-oratore",
            note: "Employs grand classical forensic oratory to defend republican print liberty.",
          },
        ],
      },
      {
        id: "rhet-locke-campbell",
        title: "Essay Concerning Human Understanding (III.x) & Philosophy of Rhetoric",
        author: "John Locke & George Campbell",
        year: "1690–1776",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "critical-semiotics",
        tagline: "Indicts figurative eloquence as a 'perfect cheat' (Locke), then rebuilds rhetoric on empiricist faculty psychology (Campbell).",
        summary:
          "After Locke distrusted metaphor in favor of plain scientific prose, Scottish Enlightenment thinker George Campbell reconciled persuasion with Humean psychology—explaining how vivid ideas move imagination and will.",
        repliesTo: [
          {
            id: "rhet-plato-rhetoric",
            note: "Reprises Plato's suspicion of seductive ornament in the new key of empiricist epistemology.",
          },
          {
            id: "rhet-ramus-dialectic",
            note: "Deepens the Ramist division between neutral truth-finding and stylistic persuasion.",
          },
        ],
      },
      {
        id: "rhet-enlightenment-public",
        title: "The Spectator, Coffeehouse Periodicals & the Bourgeois Public Sphere",
        author: "Joseph Addison, Richard Steele & Immanuel Kant",
        year: "1711–1784",
        era: "rhet-renaissance-print",
        universalEra: "renaissance-reformation",
        tradition: "mass-publics",
        tagline: "Creates daily polite essays, coffeehouse reading clubs, and Kant's 'public use of reason'—forging an independent court of public opinion.",
        summary:
          "Printed essays circulated through London coffeehouses and European salons, cultivating a commercial reading public that debated taste, morals, and state policy outside royal courts.",
        repliesTo: [
          {
            id: "rhet-milton-areopagitica",
            note: "Operationalizes Milton's press liberty into daily commercial journalism and club debate.",
          },
          {
            id: "rhet-erasmus-copia",
            note: "Channels humanist conversational wit into accessible middle-class periodical essays.",
          },
        ],
      },

      // === ERA 5: REVOLUTIONARY BROADSIDES, MASS PRESS & CROWD PSYCHOLOGY (9) ===
      {
        id: "rhet-paine-common-sense",
        title: "Common Sense & The American Crisis",
        author: "Thomas Paine",
        year: "1776–1783",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "mass-publics",
        tagline: "Replaces elite Latinate prose with punchy tavern vernacular—selling 150,000+ copies to ignite colonial independence.",
        summary:
          "Writing for artisans and farmers rather than classical scholars, Paine forged plainspoken, aphoristic broadside rhetoric that turned abstract Whig theory into immediate revolutionary action.",
        repliesTo: [
          {
            id: "rhet-milton-areopagitica",
            note: "Turns free print into a mass revolutionary weapon reaching ordinary tradesmen.",
          },
          {
            id: "rhet-enlightenment-public",
            note: "Breaks out of polite coffeehouse gentility into urgent democratic agitation.",
          },
        ],
      },
      {
        id: "rhet-jacobin-oratory",
        title: "L'Ami du peuple & Jacobin Revolutionary Oratory",
        author: "Jean-Paul Marat, Maximilien Robespierre & Camille Desmoulins",
        year: "1789–1794",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "state-propaganda",
        tagline: "Fuses daily partisan newspapers, patriotic festivals, and moral-terror speech—inaugurating modern ideological mass mobilization.",
        summary:
          "During the French Revolution, hundreds of ephemeral newspapers, civic songs, and Convention speeches transformed 'the people' into both the supreme legitimating myth and target of surveillance.",
        repliesTo: [
          {
            id: "rhet-paine-common-sense",
            note: "Escalates revolutionary pamphleteering into daily partisan agitation and state-sponsored festivals.",
          },
          {
            id: "rhet-machiavelli-civic",
            note: "Weaponizes civic virtue and public spectacle as instruments of revolutionary statecraft.",
          },
        ],
      },
      {
        id: "rhet-burke-parliament",
        title: "Reflections on the Revolution in France & Parliamentary Rhetoric",
        author: "Edmund Burke",
        year: "1790",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "classical-rhetoric",
        tagline: "Counters revolutionary abstraction with Ciceronian pathos, inherited prejudice, and dramatic tableaux of violated tradition.",
        summary:
          "Burke mastered long-form parliamentary and epistolary eloquence, using vivid theatrical imagery—such as Marie Antoinette's peril—to rally conservative feeling against Jacobin rationalism.",
        repliesTo: [
          {
            id: "rhet-cicero-de-oratore",
            note: "Channels Ciceronian amplification and moral prudence against radical innovation.",
          },
          {
            id: "rhet-jacobin-oratory",
            note: "Directly attacks French revolutionary rhetoric as destructive geometric fanaticism.",
          },
        ],
      },
      {
        id: "rhet-tocqueville-majority",
        title: "Democracy in America (Public Opinion & the Press)",
        author: "Alexis de Tocqueville",
        year: "1835–1840",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "mass-publics",
        tagline: "Warns that democratic equality replaces royal censorship with the softer, all-encompassing conformity of 'the tyranny of the majority.'",
        summary:
          "Observing American newspapers and town meetings, Tocqueville showed how mass public opinion polices thought from within, even as decentralized local presses prevent total state monopoly.",
        repliesTo: [
          {
            id: "rhet-enlightenment-public",
            note: "Diagnoses the dark side of the Enlightenment public sphere: self-censorship before majority sentiment.",
          },
          {
            id: "rhet-paine-common-sense",
            note: "Studies the mature democratic press culture born from Paine's revolutionary print explosion.",
          },
        ],
      },
      {
        id: "rhet-douglass-abolition",
        title: "'What to the Slave Is the Fourth of July?' & Anti-Lynching Pamphlets",
        author: "Frederick Douglass & Ida B. Wells",
        year: "1852–1892",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "classical-rhetoric",
        tagline: "Turns American founding rhetoric back upon itself—combining prophetic indictment and empirical journalism to build abolitionist counter-publics.",
        summary:
          "Douglass wielded scorching irony to expose slavery's hypocrisy inside national holidays, while Ida B. Wells pioneered data-driven investigative pamphlets (*Southern Horrors*) to dismantle lynching myths.",
        repliesTo: [
          {
            id: "rhet-paine-common-sense",
            note: "Turns republican liberty rhetoric against the racial exclusions of the American republic.",
          },
          {
            id: "rhet-burke-parliament",
            note: "Matches grand prophetic pathos with forensic evidence to indict state-sanctioned terror.",
          },
        ],
      },
      {
        id: "rhet-yellow-journalism",
        title: "The Penny Press, Yellow Journalism & Newspaper Empires",
        author: "Benjamin Day, Joseph Pulitzer & William Randolph Hearst",
        year: "1833–1898",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "mass-publics",
        tagline: "Monetizes attention via penny dailies, banner headlines, and sensationalist crusades—turning circulation wars into political power.",
        summary:
          "Steam rotary presses and advertising revenue transformed newspapers from elite subscription sheets into mass entertainment engines capable of whipping up war fever in 1898.",
        repliesTo: [
          {
            id: "rhet-enlightenment-public",
            note: "Replaces sober salon essays with sensational crime, human-interest drama, and mass advertising.",
          },
          {
            id: "rhet-tocqueville-majority",
            note: "Industrializes democratic taste into profitable emotional spectacle.",
          },
        ],
      },
      {
        id: "rhet-le-bon-crowd",
        title: "The Crowd: A Study of the Popular Mind (Psychologie des Foules)",
        author: "Gustave Le Bon",
        year: "1895",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "mass-publics",
        tagline: "Claims crowds dissolve rational individuality into hypnotic contagion—and advises leaders to persuade via affirmation, repetition, and images.",
        summary:
          "Writing amid fin-de-siècle strikes and mass suffrage, Le Bon argued that collective crowds think in crude emotional pictures, providing an elite playbook later studied by PR pioneers and dictators alike.",
        repliesTo: [
          {
            id: "rhet-jacobin-oratory",
            note: "Reads French revolutionary mobs as proof of irrational crowd contagion.",
          },
          {
            id: "rhet-tocqueville-majority",
            note: "Biologizes and pathologizes Tocqueville's fear of mass democratic conformity.",
          },
        ],
      },
      {
        id: "rhet-tarde-opinion",
        title: "The Opinion and the Crowd (L'Opinion et la Foule)",
        author: "Gabriel Tarde",
        year: "1901",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "mass-publics",
        tagline: "Distinguishes physical street crowds from 'the public'—a dispersed mental collective synchronized across distance by daily print and conversation.",
        summary:
          "Correcting Le Bon, Tarde argued that modern society belongs not to the physical mob but to overlapping media publics linked by imitation, newspapers, and everyday talk.",
        repliesTo: [
          {
            id: "rhet-le-bon-crowd",
            note: "Shifts focus from physical street crowds to dispersed, media-synchronized publics.",
          },
          {
            id: "rhet-yellow-journalism",
            note: "Explains how mass dailies knit millions of isolated readers into simultaneous shared moods.",
          },
        ],
      },
      {
        id: "rhet-creel-committee",
        title: "Committee on Public Information (CPI) & Wellington House",
        author: "George Creel, Charles Masterman & WWI War Propaganda",
        year: "1914–1918",
        era: "rhet-revolutions-mass",
        universalEra: "revolution-idealism",
        tradition: "state-propaganda",
        tagline: "Builds industrial-scale wartime persuasion—deploying 75,000 'Four Minute Men,' atrocity pamphlets, and cinema to sell total war.",
        summary:
          "Britain's Wellington House and America's Creel Committee proved modern democracies could mobilize journalists, novelists, and advertisers into a unified state persuasion machine.",
        repliesTo: [
          {
            id: "rhet-propaganda-fide",
            note: "Secularizes centralized doctrinal propagation into modern nation-state war mobilization.",
          },
          {
            id: "rhet-yellow-journalism",
            note: "Conscripts commercial headline and poster techniques for total war.",
          },
          {
            id: "rhet-le-bon-crowd",
            note: "Applies Le Bon's repetition and emotional imagery at national industrial scale.",
          },
        ],
      },

      // === ERA 6: PR ENGINEERING, TOTALITARIAN AGITPROP & MEDIA CRITIQUE (16) ===
      {
        id: "rhet-lippmann-public-opinion",
        title: "Public Opinion & The Phantom Public",
        author: "Walter Lippmann",
        year: "1922–1925",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "mass-publics",
        tagline: "Coins 'stereotypes' and 'the manufacture of consent'—arguing citizens navigate 'pictures in their heads' curated by distant media.",
        summary:
          "Sobered by WWI propaganda, Lippmann dismantled the myth of the omnicompetent citizen, concluding that complex modern democracies depend on expert intelligence bureaus and curated symbols.",
        repliesTo: [
          {
            id: "rhet-creel-committee",
            note: "Reflects on WWI propaganda's success to argue that media images routinely govern public belief.",
          },
          {
            id: "rhet-tarde-opinion",
            note: "Explains how mediated publics rely on simplified stereotypes rather than firsthand experience.",
          },
        ],
      },
      {
        id: "rhet-soviet-agitprop",
        title: "Agitprop Trains, ROSTA Windows & Kino-Eye",
        author: "Vladimir Lenin, Vladimir Mayakovsky & Dziga Vertov",
        year: "1918–1929",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "state-propaganda",
        tagline: "Splits agitation (emotional sparks for the masses) from propaganda (doctrinal depth)—mobilizing cinema, constructivist posters, and agit-trains.",
        summary:
          "Following Plekhanov and Lenin, the Bolshevik state built a permanent Agitprop department that carried literacy, montage cinema, and revolutionary slogans to largely illiterate peasant villages.",
        repliesTo: [
          {
            id: "rhet-jacobin-oratory",
            note: "Institutionalizes revolutionary festivals and partisan journalism into permanent one-party state machinery.",
          },
          {
            id: "rhet-creel-committee",
            note: "Mirrors WWI total mobilization while fusing vanguard art with ideological pedagogy.",
          },
        ],
      },
      {
        id: "rhet-bernays-propaganda",
        title: "Crystallizing Public Opinion & Propaganda",
        author: "Edward L. Bernays",
        year: "1923–1928",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "state-propaganda",
        tagline: "Founds modern public relations as 'the engineering of consent'—using Freud, staged pseudo-events, and third-party experts to shape desire.",
        summary:
          "Freud's nephew and a Creel alumnus, Bernays turned wartime persuasion into peacetime corporate and political PR—from 'Torches of Freedom' cigarettes to orchestrating the 1954 Guatemalan coup.",
        repliesTo: [
          {
            id: "rhet-creel-committee",
            note: "Adapts CPI wartime persuasion techniques for peacetime corporations and governments.",
          },
          {
            id: "rhet-lippmann-public-opinion",
            note: "Turns Lippmann's diagnosis of 'manufactured consent' into an enthusiastic professional manual.",
          },
          {
            id: "rhet-le-bon-crowd",
            note: "Upgrades Le Bon's crowd psychology with Freudian unconscious drives and group leaders.",
          },
        ],
      },
      {
        id: "rhet-goebbels-riefenstahl",
        title: "Reich Ministry of Public Enlightenment and Propaganda & Triumph of the Will",
        author: "Joseph Goebbels & Leni Riefenstahl",
        year: "1933–1945",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "state-propaganda",
        tagline: "Monopolizes radio, cinema, press, and mass rallies under Gleichschaltung—weaponizing mythic spectacle and the Big Lie for genocidal war.",
        summary:
          "Goebbels fused Hitler's obsession with blunt repetition, cheap People's Receivers (Volksempfänger), and Riefenstahl's choreographed Nuremberg films into total coordination of culture and terror.",
        repliesTo: [
          {
            id: "rhet-soviet-agitprop",
            note: "Adopts totalitarian monopoly over film, radio, and mass parades while inverting class ideology into racial myth.",
          },
          {
            id: "rhet-le-bon-crowd",
            note: "Applies Le Bon's emotional simplification, contagion, and repetition on a terror-backed national scale.",
          },
          {
            id: "rhet-bernays-propaganda",
            note: "Demonstrates the terrifying extreme of engineered mass consent under dictatorial media monopoly.",
          },
        ],
      },
      {
        id: "rhet-lasswell-model",
        title: "Propaganda Technique in the World War & Communication Model",
        author: "Harold D. Lasswell",
        year: "1927–1948",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Launches quantitative content analysis and the canonical formula: 'Who says what, in which channel, to whom, with what effect?'",
        summary:
          "Treating propaganda as neither inherently evil nor trivial, Lasswell turned persuasion into an empirical political science of symbols, channels, and measurable audience effects.",
        repliesTo: [
          {
            id: "rhet-creel-committee",
            note: "Dissects WWI Allied and German campaigns to build a general taxonomy of propaganda techniques.",
          },
          {
            id: "rhet-lippmann-public-opinion",
            note: "Formalizes Lippmann's media-symbol concerns into a testable research program.",
          },
        ],
      },
      {
        id: "rhet-orwell-language",
        title: "'Politics and the English Language' & Nineteen Eighty-Four (Newspeak)",
        author: "George Orwell",
        year: "1946–1949",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Exposes euphemism, 'doublethink,' and Newspeak—showing how political language is designed 'to make lies sound truthful and murder respectable.'",
        summary:
          "From passive bureaucratic euphemisms ('pacification') to the Ministry of Truth's memory holes, Orwell warned that corrupting vocabulary shrinks the very range of rebellious thought.",
        repliesTo: [
          {
            id: "rhet-soviet-agitprop",
            note: "Satirizes Stalinist ideological orthodoxy, rewritten history, and Party slogan-speak.",
          },
          {
            id: "rhet-goebbels-riefenstahl",
            note: "Condemns totalitarian euphemisms and state ministries of truth that invert reality.",
          },
        ],
      },
      {
        id: "rhet-burke-motives",
        title: "A Rhetoric of Motives",
        author: "Kenneth Burke",
        year: "1950",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Redefines rhetoric's key term from 'persuasion' to 'identification' (consubstantiality)—revealing how symbols unite allies by naming shared enemies.",
        summary:
          "Expanding rhetoric across literature, advertising, and ideology, Burke argued that humans persuade one another by sharing identities and 'terministic screens'—even when masking material hierarchy.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Broadens classical explicit persuasion to encompass unconscious symbolic identification.",
          },
          {
            id: "rhet-orwell-language",
            note: "Analyzes how ideological vocabularies and scapegoating structure political allegiance.",
          },
        ],
      },
      {
        id: "rhet-lazarsfeld-hovland",
        title: "Personal Influence (Two-Step Flow) & Communication and Persuasion",
        author: "Paul Lazarsfeld, Elihu Katz & Carl Hovland",
        year: "1953–1955",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "mass-publics",
        tagline: "Refutes the naive 'hypodermic needle' myth—showing media filters through local opinion leaders and measurable source credibility.",
        summary:
          "Empirical election surveys (Lazarsfeld/Katz) and Yale laboratory experiments (Hovland) proved audiences resist direct propaganda unless reinforced by social networks, fear appeals, and credible cues.",
        repliesTo: [
          {
            id: "rhet-lasswell-model",
            note: "Tests Lasswell's 'with what effect' question via controlled experiments and panel surveys.",
          },
          {
            id: "rhet-tarde-opinion",
            note: "Empirically confirms Tarde's insight that interpersonal conversation mediates print and broadcast messages.",
          },
        ],
      },
      {
        id: "rhet-barthes-mythologies",
        title: "Mythologies & Rhetoric of the Image",
        author: "Roland Barthes",
        year: "1957–1964",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Decodes everyday ads, magazine covers, and wrestling matches as semiotic 'myths' that disguise bourgeois ideology as timeless nature.",
        summary:
          "Applying Saussurean linguistics to consumer culture, Barthes showed how photographs, pasta ads, and colonial salutes persuade silently by turning historical power into 'common sense.'",
        repliesTo: [
          {
            id: "rhet-orwell-language",
            note: "Extends critique of political euphemism from words to visual photography and consumer objects.",
          },
          {
            id: "rhet-bernays-propaganda",
            note: "Unmasks the semiotic codes behind modern advertising and staged public spectacles.",
          },
        ],
      },
      {
        id: "rhet-packard-persuaders",
        title: "The Hidden Persuaders & Madison Avenue Motivational Research",
        author: "Vance Packard & Ernest Dichter",
        year: "1957",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "state-propaganda",
        tagline: "Exposes how Madison Avenue motivational researchers probed subconscious insecurities to sell cars, cake mixes, and political candidates.",
        summary:
          "Spotlighting Ernest Dichter's depth interviews and focus groups, Packard alarmed postwar America by showing how consumer ad agencies treated voters and shoppers as manipulable bundles of irrational triggers.",
        repliesTo: [
          {
            id: "rhet-bernays-propaganda",
            note: "Documents the postwar corporate industrializing of Bernays's Freudian PR techniques.",
          },
          {
            id: "rhet-lazarsfeld-hovland",
            note: "Popularizes—and criticizes—the commercial deployment of behavioral persuasion research.",
          },
        ],
      },
      {
        id: "rhet-perelman-new-rhetoric",
        title: "The New Rhetoric: A Treatise on Argumentation",
        author: "Chaïm Perelman & Lucie Olbrechts-Tyteca",
        year: "1958",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "classical-rhetoric",
        tagline: "Rehabilitates practical reason after WWII—grounding law, ethics, and politics in reasoned persuasion aimed at a 'universal audience.'",
        summary:
          "Rejecting positivism's claim that value judgments are purely irrational propaganda, Perelman and Olbrechts-Tyteca restored Aristotelian argumentation as the non-violent alternative to force.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Revives Aristotle's dialectic and rhetoric for post-war legal and ethical reasoning.",
          },
          {
            id: "rhet-ramus-dialectic",
            note: "Undoes Ramus's split by placing invention and practical reasoning back inside rhetoric.",
          },
          {
            id: "rhet-burke-motives",
            note: "Shares a 20th-century return to rhetoric while emphasizing rational audience adherence over symbolic identification.",
          },
        ],
      },
      {
        id: "rhet-ellul-propaganda",
        title: "Propaganda: The Formation of Men's Attitudes",
        author: "Jacques Ellul",
        year: "1962",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Argues modern propaganda is not an aberration of dictatorships but a sociological necessity of technological mass democracies.",
        summary:
          "Distinguishing agitation from subtle 'integration propaganda,' Ellul contended that educated, media-saturated citizens are the most susceptible—craving simple totalizing frameworks to cope with modern complexity.",
        repliesTo: [
          {
            id: "rhet-goebbels-riefenstahl",
            note: "Refuses to isolate propaganda as a uniquely Nazi phenomenon, seeing it as structural to modern mass society.",
          },
          {
            id: "rhet-bernays-propaganda",
            note: "Critiques democratic PR as 'sociological propaganda' that integrates citizens into technological conformity.",
          },
          {
            id: "rhet-packard-persuaders",
            note: "Synthesizes advertising, news, and cinema into a single total environment of attitude formation.",
          },
        ],
      },
      {
        id: "rhet-mcluhan-medium",
        title: "Understanding Media: The Extensions of Man",
        author: "Marshall McLuhan",
        year: "1964",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Proclaims 'the medium is the message'—arguing television, radio, and print rewire human sense ratios far deeper than explicit arguments.",
        summary:
          "Comparing 'hot' print and radio with 'cool' participatory television, McLuhan shifted persuasion studies from message content to the sensory architecture of communication technologies themselves.",
        repliesTo: [
          {
            id: "rhet-lippmann-public-opinion",
            note: "Moves beyond Lippmann's content stereotypes to how electronic media environments reshape perception.",
          },
          {
            id: "rhet-barthes-mythologies",
            note: "Broadens semiotic decoding from individual images to entire technological media infrastructures.",
          },
        ],
      },
      {
        id: "rhet-debord-spectacle",
        title: "The Society of the Spectacle",
        author: "Guy Debord",
        year: "1967",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Diagnoses late capitalism as an autonomous 'spectacle'—a social relationship mediated by hypnotic images that turns citizens into passive spectators.",
        summary:
          "Blending Marx and avant-garde critique, Debord argued that both consumerist Western media ('diffuse spectacle') and state-bureaucratic propaganda ('concentrated spectacle') pacify politics into image consumption.",
        repliesTo: [
          {
            id: "rhet-barthes-mythologies",
            note: "Radicalizes Barthes's bourgeois myths into a totalizing critique of commodity-image society.",
          },
          {
            id: "rhet-packard-persuaders",
            note: "Reframes consumer advertising not as isolated tricks, but as society's overarching reality principle.",
          },
          {
            id: "rhet-mcluhan-medium",
            note: "Politicizes McLuhan's electronic media environment as alienated capitalist domination.",
          },
        ],
      },
      {
        id: "rhet-cialdini-influence",
        title: "Influence: The Psychology of Persuasion",
        author: "Robert B. Cialdini",
        year: "1984",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "behavioral-digital",
        tagline: "Codifies six universal cognitive shortcuts—reciprocity, commitment, social proof, authority, liking, and scarcity—used by compliance professionals.",
        summary:
          "Going undercover inside sales rooms, charities, and cults, experimental psychologist Cialdini mapped the 'click, whirr' automatic heuristics humans use to say yes without deliberating.",
        repliesTo: [
          {
            id: "rhet-aristotle-rhetoric",
            note: "Translates classical ethos and pathos into experimentally verified psychological compliance triggers.",
          },
          {
            id: "rhet-lazarsfeld-hovland",
            note: "Builds on mid-century attitude experiments through field observation of real-world persuaders.",
          },
          {
            id: "rhet-packard-persuaders",
            note: "Replaces anecdotal Freudian ad lore with rigorous experimental behavioral psychology.",
          },
        ],
      },
      {
        id: "rhet-herman-chomsky",
        title: "Manufacturing Consent: The Political Economy of the Mass Media",
        author: "Edward S. Herman & Noam Chomsky",
        year: "1988",
        era: "rhet-20c-propaganda",
        universalEra: "twentieth-century",
        tradition: "critical-semiotics",
        tagline: "Propounds the 'propaganda model'—showing how corporate ownership, advertising, sourcing, flak, and ideology filter news without overt censorship.",
        summary:
          "Using paired historical cases of 'worthy' vs. 'unworthy' victims, Herman and Chomsky argued that commercial press markets structurally align news framing with elite state and corporate interests.",
        repliesTo: [
          {
            id: "rhet-lippmann-public-opinion",
            note: "Turns Lippmann's phrase 'manufacture of consent' into a sharp structural critique of elite media.",
          },
          {
            id: "rhet-ellul-propaganda",
            note: "Grounds Ellul's democratic propaganda thesis in concrete ownership, ad-funding, and sourcing filters.",
          },
          {
            id: "rhet-bernays-propaganda",
            note: "Traces how corporate PR flak and official sources discipline newsroom boundaries.",
          },
        ],
      },

      // === ERA 7: FRAMING, MEMETICS, ALGORITHMIC FEEDS & AI PERSUASION (10) ===
      {
        id: "rhet-dawkins-memetics",
        title: "The Selfish Gene (Memetics) & Internet Meme Culture",
        author: "Richard Dawkins & Susan Blackmore",
        year: "1976–1999",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Coins 'meme' for cultural replicators that evolve via imitation—anticipating viral image macros, remixed slogans, and internet subcultures.",
        summary:
          "What Dawkins sketched as an evolutionary metaphor for catchy tunes and ideas became the literal grammar of digital persuasion, where ironic remixes bypass traditional ideological defenses.",
        repliesTo: [
          {
            id: "rhet-tarde-opinion",
            note: "Gives Tarde's laws of social imitation a Darwinian unit of cultural replication.",
          },
          {
            id: "rhet-mcluhan-medium",
            note: "Illustrates how participatory digital networks turn audiences into remixing media transmitters.",
          },
        ],
      },
      {
        id: "rhet-lakoff-framing",
        title: "Moral Politics & Don't Think of an Elephant!",
        author: "George Lakoff",
        year: "1996–2004",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Shows that facts bounce off unframed minds—arguing political persuasion activates unconscious 'strict father' or 'nurturant parent' metaphors.",
        summary:
          "Applying cognitive linguistics, Lakoff demonstrated that negating an opponent's slogan ('I am not a crook') only strengthens their neural frame, urging campaigns to build deep value-frames first.",
        repliesTo: [
          {
            id: "rhet-orwell-language",
            note: "Provides cognitive neuroscience backing for Orwell's insight into how phrasing shapes thought.",
          },
          {
            id: "rhet-burke-motives",
            note: "Empiricalizes Burke's 'terministic screens' as embodied neural metaphors and frames.",
          },
          {
            id: "rhet-ellul-propaganda",
            note: "Explains why pre-existing deep cultural frames defeat isolated rational counter-facts.",
          },
        ],
      },
      {
        id: "rhet-sunstein-echo",
        title: "Republic.com & Echo Chambers",
        author: "Cass R. Sunstein",
        year: "2001–2007",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "mass-publics",
        tagline: "Warns that personalized 'Daily Me' filters fragment shared public fora into self-reinforcing ideological enclaves prone to group polarization.",
        summary:
          "Before smartphones and Facebook feeds, Sunstein argued that frictionless self-sorting eliminates accidental civic encounters, causing like-minded groups to drift toward extreme positions.",
        repliesTo: [
          {
            id: "rhet-enlightenment-public",
            note: "Warns that digital customization erodes the shared public commons of the Enlightenment ideal.",
          },
          {
            id: "rhet-mcluhan-medium",
            note: "Examines how hyper-personalized web architecture rewires civic attention.",
          },
          {
            id: "rhet-lazarsfeld-hovland",
            note: "Extends selective-exposure findings into algorithmic digital self-sorting.",
          },
        ],
      },
      {
        id: "rhet-thaler-sunstein-nudge",
        title: "Nudge: Improving Decisions About Health, Wealth, and Happiness",
        author: "Richard H. Thaler & Cass R. Sunstein",
        year: "2008",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Proposes 'libertarian paternalism'—using defaults, framing, and choice architecture to steer System 1 habits without banning options.",
        summary:
          "Drawing on Kahneman and Tversky's heuristics, Thaler and Sunstein inspired government 'nudge units' and UX dark patterns alike, shifting persuasion from spoken arguments to silent interface design.",
        repliesTo: [
          {
            id: "rhet-cialdini-influence",
            note: "Translates psychological compliance heuristics into institutional defaults and choice architecture.",
          },
          {
            id: "rhet-packard-persuaders",
            note: "Moves motivational behavioral nudging from Madison Avenue ads into state policy and UX design.",
          },
        ],
      },
      {
        id: "rhet-tufekci-networked",
        title: "Twitter and Tear Gas: The Power and Fragility of Networked Protest",
        author: "Zeynep Tufekci",
        year: "2017",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "mass-publics",
        tagline: "Shows how social media lets movements scale overnight—yet leaves them tactically brittle while inviting algorithmic censorship and narrative hijack.",
        summary:
          "Studying Tahrir Square, Gezi Park, and Hong Kong, Tufekci revealed both the insurgent reach of hashtag publics and how states adapt from crude blocking to flooding attention.",
        repliesTo: [
          {
            id: "rhet-sunstein-echo",
            note: "Complicates echo-chamber pessimism by tracing real-world networked mobilization and its vulnerabilities.",
          },
          {
            id: "rhet-dawkins-memetics",
            note: "Analyzes how viral hashtags and visual memes coordinate leaderless protest at high speed.",
          },
          {
            id: "rhet-herman-chomsky",
            note: "Updates gatekeeper analysis for a hybrid ecosystem of legacy press and platform algorithms.",
          },
        ],
      },
      {
        id: "rhet-computational-disinfo",
        title: "Computational Propaganda, Troll Farms & Active Measures",
        author: "Samuel Woolley, Philip Howard & Internet Research Agency Studies",
        year: "2016–2018",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "state-propaganda",
        tagline: "Automates astroturfing via botnets, sockpuppets, and state troll farms—simulating grassroots consensus to polarize foreign elections.",
        summary:
          "Documenting Russia's Internet Research Agency and global cyber-troops, researchers showed how states weaponize fake accounts, hijacked hashtags, and staged protests to inflame existing domestic fractures.",
        repliesTo: [
          {
            id: "rhet-soviet-agitprop",
            note: "Digitizes Soviet 'active measures' and covert disinformation for borderless social platforms.",
          },
          {
            id: "rhet-dawkins-memetics",
            note: "Seeds hyper-partisan memes across opposing subcultures to maximize outrage and mutual distrust.",
          },
          {
            id: "rhet-ellul-propaganda",
            note: "Exploits pre-existing domestic grievances just as Ellul's integration theory predicted.",
          },
        ],
      },
      {
        id: "rhet-cambridge-analytica",
        title: "Psychographic Microtargeting & Cambridge Analytica",
        author: "Michal Kosinski, Christopher Wylie & Data-Driven Campaigning",
        year: "2013–2018",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Harvests social-graph data to infer Big Five personality traits—delivering invisible, voter-specific 'dark ads' tuned to individual fears.",
        summary:
          "Combining Kosinski's digital-footprint psychometrics with behavioral ad-bidding, Cambridge Analytica promised campaigns tailored emotional appeals hidden from public scrutiny and counter-argument.",
        repliesTo: [
          {
            id: "rhet-bernays-propaganda",
            note: "Replaces one-size-fits-all mass PR with hyper-segmented individual psychological profiling.",
          },
          {
            id: "rhet-cialdini-influence",
            note: "Pairs automated A/B testing with personality-matched persuasion triggers.",
          },
          {
            id: "rhet-lakoff-framing",
            note: "Customizes moral framing per voter profile inside unmonitored 'dark post' feeds.",
          },
        ],
      },
      {
        id: "rhet-algorithmic-feeds",
        title: "Engagement-Maximizing Feeds, Outrage Virality & Attention Extraction",
        author: "Shoshana Zuboff, Tim Wu & Social Platform Studies",
        year: "2016–Present",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Discovers that recommender algorithms optimizing watch-time naturally amplify moral outrage, conspiracy, and tribal hatred.",
        summary:
          "Surveillance capitalism turns every pause, scroll, and fury-click into training data—creating non-human rhetorical editors that reward extreme affect over reasoned deliberation.",
        repliesTo: [
          {
            id: "rhet-debord-spectacle",
            note: "Upgrades passive broadcast spectacle into interactive, data-harvesting behavioral feedback loops.",
          },
          {
            id: "rhet-sunstein-echo",
            note: "Shows recommender engines actively engineer polarization rather than merely reflecting user choice.",
          },
          {
            id: "rhet-thaler-sunstein-nudge",
            note: "Weaponizes infinite scroll, variable rewards, and frictionless sharing as commercial dark nudges.",
          },
        ],
      },
      {
        id: "rhet-flood-the-zone",
        title: "Post-Truth Epistemology & 'Flood the Zone' Disinformation",
        author: "Peter Pomerantsev, Steve Bannon & Asymmetric Media Polarization",
        year: "2014–Present",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "state-propaganda",
        tagline: "Shifts propaganda's aim from convincing people of a single lie to drowning attention in noise—until audiences conclude 'nothing is true.'",
        summary:
          "From 'firehose of falsehood' state TV to 'flood the zone with shit' media tactics, modern disinformation exploits skepticism itself to induce epistemic exhaustion and civic cynicism.",
        repliesTo: [
          {
            id: "rhet-herman-chomsky",
            note: "Replaces curated consensus manufacturing with deliberate epistemic chaos and institutional delegitimation.",
          },
          {
            id: "rhet-computational-disinfo",
            note: "Combines state-backed noise flooding with hyper-partisan domestic influencer ecosystems.",
          },
          {
            id: "rhet-algorithmic-feeds",
            note: "Thrives inside rapid, volume-rewarding algorithmic feeds that outpace fact-checking.",
          },
        ],
      },
      {
        id: "rhet-ai-persuasion",
        title: "Generative AI Persuasion, Personalized LLM Microtargeting & Synthetic Consensus",
        author: "Frontier Persuasion Studies & Synthetic Astroturfing",
        year: "2022–Present",
        era: "rhet-digital-ai",
        universalEra: "later",
        tradition: "behavioral-digital",
        tagline: "Deploys conversational AI, voice cloning, and autonomous bot swarms that adapt arguments in real time—outperforming static human propaganda.",
        summary:
          "Empirical trials show frontier LLMs rival or surpass human debaters when given demographic cues, while cheap multimodal deepfakes and synthetic comment floods erode the last cues of authentic public speech.",
        repliesTo: [
          {
            id: "rhet-cambridge-analytica",
            note: "Automates real-time conversational adaptation beyond static psychographic ad templates.",
          },
          {
            id: "rhet-algorithmic-feeds",
            note: "Pairs generative content factories with algorithmic distribution for closed-loop persuasion.",
          },
          {
            id: "rhet-flood-the-zone",
            note: "Scales synthetic voice, video, and astroturfed consensus toward zero marginal cost.",
          },
        ],
      },
    ],
  });
})();

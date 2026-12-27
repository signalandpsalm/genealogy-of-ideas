(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "education",
    name: "Education & Pedagogy",
    shortName: "Education",
    color: "#3b82f6",
    soft: "#dbeafe",
    subtitle:
      "How humanity learned to transmit knowledge and cultivate minds—from scribal houses, Confucian cultivation, Greek paideia, imperial exams, and madrasas through Enlightenment Bildung, progressive laboratories, critical liberation, and AI tutoring.",
    emptyIntro:
      "Pick any thinker, school, or pedagogical milestone to trace how ideas of teaching, childhood, and the university reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:education",
      progress: "ptree_progress_v1:education",
    },
    traditions: [
      { id: "classical-liberal", label: "Paideia, Humanism & Liberal Arts", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "asian-global", label: "Asian, Islamic & Global Traditions", color: "#0f766e", soft: "#ccfbf1" },
      { id: "state-institutional", label: "Universities, State Schooling & Testing", color: "#b45309", soft: "#fef3c7" },
      { id: "child-progressive", label: "Child-Centered & Progressive Pedagogy", color: "#15803d", soft: "#dcfce7" },
      { id: "cognitive-science", label: "Learning Science, Constructivism & Tech", color: "#7c3aed", soft: "#ede9fe" },
      { id: "critical-emancipatory", label: "Critical, Radical & Liberation Pedagogy", color: "#be123c", soft: "#ffe4e6" },
    ],
    eras: [
      { id: "edu-ancient-paideia", label: "Oral Craft, Moral Cultivation & Classical Paideia", period: "c. 2000 – 300 BC", universalEra: "antiquity-roots" },
      { id: "edu-imperial-classical", label: "Imperial Rhetoric, Early Academies & Monastic Scholarship", period: "c. 124 BC – 600 AD", universalEra: "classical-late" },
      { id: "edu-medieval-madrasa", label: "Imperial Examinations, Madrasas & Medieval Universities", period: "c. 605 – 1425", universalEra: "medieval" },
      { id: "edu-renaissance-early-modern", label: "Humanism, Universal Method & Empirical Childhood", period: "1511 – 1694", universalEra: "renaissance-reformation" },
      { id: "edu-enlightenment-bildung", label: "Natural Childhood, Bildung & the Common School", period: "1762 – 1861", universalEra: "revolution-idealism" },
      { id: "edu-progressive-cognitive", label: "Progressive Reform, Developmental Science & Liberation", period: "1895 – 1980", universalEra: "twentieth-century" },
      { id: "edu-critical-digital-ai", label: "Transgressive Classrooms, Global Testing & AI Tutoring", period: "1983 – Present", universalEra: "later" },
    ],
    corePath: [
      "edu-confucius-analects",
      "edu-socrates-plato",
      "edu-aristotle-lyceum",
      "edu-quintilian",
      "edu-keju-exams",
      "edu-madrasas-qarawiyyin",
      "edu-bologna-paris",
      "edu-erasmus-humanism",
      "edu-comenius-didactica",
      "edu-locke-thoughts",
      "edu-rousseau-emile",
      "edu-humboldt-bildung",
      "edu-horace-mann",
      "edu-washington-dubois",
      "edu-montessori-method",
      "edu-dewey-democracy",
      "edu-piaget-constructivism",
      "edu-vygotsky-zpd",
      "edu-freire-oppressed",
      "edu-hooks-transgress",
      "edu-ai-tutoring",
    ],
    books: [
      // === ERA 1: ORAL CRAFT, MORAL CULTIVATION & CLASSICAL PAIDEIA (8) ===
      {
        id: "edu-scribal-eduba",
        title: "Mesopotamian Eduba & Egyptian Per-Ankh (Scribal Houses)",
        author: "Sumerian & Egyptian Master Scribes",
        year: "c. 2000–1200 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "state-institutional",
        tagline: "Invents the physical schoolhouse—training state administrators through clay-tablet drills, copying, and strict discipline.",
        summary:
          "Before philosophy, palace and temple bureaucracies created the 'Tablet House' (eduba) and 'House of Life' (per-ankh), standardizing literacy, accounting, and vocational apprenticeship.",
        repliesTo: [],
      },
      {
        id: "edu-vedic-gurukula",
        title: "The Upanishads & Vedic Gurukula Tradition",
        author: "Vedic Rishis & Guru-Shishya Lineages",
        year: "c. 1000–500 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "asian-global",
        tagline: "Turns residential life with a teacher into sacred oral mastery—preserving vast texts through prosody, debate, and contemplative living.",
        summary:
          "In forest ashramas, students lived alongside a guru for years of memorized recitation, phonetic precision, and dialogical inquiry ('sitting near'—upanishad) into reality and duty.",
        repliesTo: [],
      },
      {
        id: "edu-confucius-analects",
        title: "The Analects (Lunyu) & Moral Cultivation of the Junzi",
        author: "Confucius (Kong Qiu) & Disciples",
        year: "c. 479 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "asian-global",
        tagline: "Opens learning to anyone eager to study—defining education as lifelong moral self-cultivation through ritual, music, and dialogue.",
        summary:
          "Rejecting noble birth as the measure of leadership, Confucius taught individualized dialogue ('teaching according to the student's capacity') to form humane, principled exemplars (junzi).",
        repliesTo: [],
      },
      {
        id: "edu-sophists-isocrates",
        title: "Civic Rhetoric, Arete & Against the Sophists",
        author: "Protagoras & Isocrates",
        year: "c. 440–390 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "classical-liberal",
        tagline: "Professionalizes higher education in democratic Athens—teaching persuasive speech, political judgment, and civic excellence (arete).",
        summary:
          "While itinerant Sophists taught fee-paying citizens how to win assembly debates, Isocrates founded a permanent school uniting rhetoric with ethical statesmanship.",
        repliesTo: [],
      },
      {
        id: "edu-socrates-plato",
        title: "Socratic Elenchus, Paideia & the Academy (Republic)",
        author: "Socrates & Plato",
        year: "c. 387–375 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "classical-liberal",
        tagline: "Redefines teaching as midwifery of the soul—using questioning to expose false certainty and turn attention toward truth and justice.",
        summary:
          "In the Republic and at his Athenian Academy, Plato mapped a lifelong curriculum of gymnastics, music, mathematics, and dialectic as paideia: the holistic formation of a citizen's character and intellect.",
        repliesTo: [
          {
            id: "edu-sophists-isocrates",
            note: "Attacks Sophistic persuasion-for-hire, arguing education must pursue truth rather than rhetorical victory.",
          },
        ],
      },
      {
        id: "edu-aristotle-lyceum",
        title: "The Lyceum, Nicomachean Ethics & Politics (Book VIII)",
        author: "Aristotle",
        year: "c. 335 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "classical-liberal",
        tagline: "Grounds education in empirical observation, habit formation, and public responsibility—organizing research across every branch of knowledge.",
        summary:
          "At the Lyceum, Aristotle paired theoretical lectures with collective natural-history research, arguing in the Politics that cities must educate all citizens through habituation before reason.",
        repliesTo: [
          {
            id: "edu-socrates-plato",
            note: "Shifts from Platonic abstract Forms to empirical inquiry, habituated virtue, and staged child development.",
          },
        ],
      },
      {
        id: "edu-mencius-xunzi",
        title: "Sprouts of Goodness vs. Straightening Crooked Wood",
        author: "Mencius (Mengzi) & Xunzi",
        year: "c. 300–230 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "asian-global",
        tagline: "Launches East Asia's foundational debate on human nature: should teachers nurture innate moral sprouts or reshape unruly impulses through ritual?",
        summary:
          "Mencius likened pedagogy to tending tender shoots with patience rather than yanking them upward; Xunzi countered that moral order is an acquired craft requiring strict ritual and teachers.",
        repliesTo: [
          {
            id: "edu-confucius-analects",
            note: "Splits Confucian pedagogy into developmental nurture (Mencius) versus disciplined cultural artifice (Xunzi).",
          },
        ],
      },
      {
        id: "edu-xueji",
        title: "Xueji ('Record on the Subject of Education', Book of Rites)",
        author: "Confucian Ritual Scholars (Liji)",
        year: "c. 300–200 BC",
        era: "edu-ancient-paideia",
        universalEra: "antiquity-roots",
        tradition: "asian-global",
        tagline: "Authors the world's earliest systematic treatise on pedagogy—championing timely guidance, mutual growth of teacher and student, and non-coercion.",
        summary:
          "The Xueji outlines school calendars, progressive examinations, and the principle of 'teaching and learning advancing together' (jiaoxue xiangzhang), warning against rote cramming.",
        repliesTo: [
          {
            id: "edu-confucius-analects",
            note: "Systematizes Confucius's conversational maxims into an institutional theory of curriculum and instruction.",
          },
          {
            id: "edu-mencius-xunzi",
            note: "Synthesizes developmental timing with structured ritual schooling.",
          },
        ],
      },

      // === ERA 2: IMPERIAL RHETORIC, EARLY ACADEMIES & MONASTIC SCHOLARSHIP (7) ===
      {
        id: "edu-taixue-han",
        title: "The Imperial Academy (Taixue) & Five Classics Curriculum",
        author: "Emperor Wu of Han & Dong Zhongshu",
        year: "124 BC",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "state-institutional",
        tagline: "Links classical literacy directly to imperial statecraft—establishing state-funded Confucian academies and meritocratic scholar-official training.",
        summary:
          "Accepting Dong Zhongshu's memorial, the Han court created the Taixue with Erudites (Boshi) teaching the Five Classics, turning moral-textual mastery into a pathway to public office.",
        repliesTo: [
          {
            id: "edu-confucius-analects",
            note: "Institutionalizes private Confucian discipleship into an official state academy.",
          },
          {
            id: "edu-xueji",
            note: "Realizes the Xueji's blueprint of a tiered national school system tied to civic governance.",
          },
        ],
      },
      {
        id: "edu-cicero-artes",
        title: "De Oratore & Humanitas (Roman Liberal Education)",
        author: "Marcus Tullius Cicero",
        year: "55 BC",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "classical-liberal",
        tagline: "Translates Greek paideia into Roman humanitas—uniting broad literary culture, philosophy, law, and eloquent public service.",
        summary:
          "Cicero argued that the ideal orator-statesman cannot be a narrow technician; only wide learning across history, ethics, and literature makes speech wise and humane.",
        repliesTo: [
          {
            id: "edu-sophists-isocrates",
            note: "Adapts Isocrates's marriage of rhetoric and civic leadership to the Roman Republic.",
          },
          {
            id: "edu-aristotle-lyceum",
            note: "Reconciles philosophical inquiry with practical political rhetoric.",
          },
        ],
      },
      {
        id: "edu-quintilian",
        title: "Institutio Oratoria (Institutes of Oratory)",
        author: "Marcus Fabius Quintilianus",
        year: "c. 95 AD",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "classical-liberal",
        tagline: "Composes Rome's masterwork on schooling from infancy—defending public schools, playful early literacy, and banning corporal punishment.",
        summary:
          "Quintilian's twelve-book treatise traces the 'good person skilled in speaking' from ivory letter-blocks and peer classrooms to advanced rhetoric, insisting teachers adapt to each child's temperament.",
        repliesTo: [
          {
            id: "edu-cicero-artes",
            note: "Turns Cicero's ideal of the philosophical orator into a step-by-step cradle-to-forum curriculum.",
          },
          {
            id: "edu-socrates-plato",
            note: "Echoes Plato's call for early moral formation while rejecting private isolation in favor of school camaraderie.",
          },
        ],
      },
      {
        id: "edu-plutarch-moralia",
        title: "On the Education of Children & Listening to Lectures",
        author: "Plutarch & Pseudo-Plutarch (Moralia)",
        year: "c. 100 AD",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "child-progressive",
        tagline: "Fashions the famous maxim that 'the mind is not a vessel to be filled, but a fire to be kindled'—urging gentle encouragement over blows.",
        summary:
          "Moralia essays on youth warn parents against cheap tutors and harsh beatings, counseling active listening, praise, and balanced study and play.",
        repliesTo: [
          {
            id: "edu-socrates-plato",
            note: "Reaffirms Socratic active questioning against passive memorization.",
          },
          {
            id: "edu-quintilian",
            note: "Reinforces Quintilian's critique of flogging and his plea for attentive child-rearing.",
          },
        ],
      },
      {
        id: "edu-augustine-magistro",
        title: "De Magistro (The Teacher) & De Doctrina Christiana",
        author: "Augustine of Hippo",
        year: "389–426 AD",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "classical-liberal",
        tagline: "Questions whether words ever teach anything directly—arguing external signs only prompt an inner illumination of truth.",
        summary:
          "In De Magistro, Augustine distinguishes outer verbal instruction from inner understanding, while De Doctrina Christiana salvages pagan liberal arts as tools for interpreting scripture.",
        repliesTo: [
          {
            id: "edu-socrates-plato",
            note: "Reinterprets Platonic recollection as inner divine illumination sparked by dialogue.",
          },
          {
            id: "edu-cicero-artes",
            note: "Repurposes Ciceronian rhetoric and liberal studies for Christian hermeneutics and preaching.",
          },
        ],
      },
      {
        id: "edu-martianus-capella",
        title: "The Seven Liberal Arts (Trivium & Quadrivium)",
        author: "Martianus Capella & Boethius",
        year: "c. 410–524 AD",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "classical-liberal",
        tagline: "Codifies Europe's canonical curriculum for a millennium—grammar, logic, and rhetoric paired with arithmetic, geometry, music, and astronomy.",
        summary:
          "Through Martianus Capella's Marriage of Philology and Mercury and Boethius's textbooks, late antiquity distilled classical learning into the seven arts that structured medieval schooling.",
        repliesTo: [
          {
            id: "edu-cicero-artes",
            note: "Organizes Cicero's broad humanitas into a formal seven-discipline syllabus.",
          },
          {
            id: "edu-quintilian",
            note: "Standardizes the preparatory verbal and mathematical stages before specialized study.",
          },
        ],
      },
      {
        id: "edu-nalanda-mahavihara",
        title: "Nalanda Mahavihara & Monastic Centers of Debate",
        author: "Gupta & Pala Patrons, Dharmapala & Shantarakshita",
        year: "c. 427–1197 AD",
        era: "edu-imperial-classical",
        universalEra: "classical-late",
        tradition: "asian-global",
        tagline: "Builds one of the world's first residential international universities—drawing thousands of scholars across Asia for rigorous logic, medicine, and debate.",
        summary:
          "At Nalanda in Bihar, strict oral entrance interviews admitted students from China, Tibet, Korea, and Central Asia into multi-story libraries and daily public philosophical disputations.",
        repliesTo: [
          {
            id: "edu-vedic-gurukula",
            note: "Scales the intimate guru-shishya ashrama into a cosmopolitan, endowed residential university.",
          },
        ],
      },

      // === ERA 3: IMPERIAL EXAMINATIONS, MADRASAS & MEDIEVAL UNIVERSITIES (7) ===
      {
        id: "edu-cassiodorus",
        title: "Institutions of Divine and Secular Learning",
        author: "Cassiodorus",
        year: "c. 562",
        era: "edu-imperial-classical",
        universalEra: "early-medieval",
        tradition: "classical-liberal",
        tagline: "A retired statesman teaches monks to copy books and tells them which ones to read.",
        summary: "At his monastery of Vivarium in Calabria, Cassiodorus paired a guide to the Bible with a short course in the seven liberal arts. He called copying a way of fighting the devil with pen and ink.",
        repliesTo: [
          {
            id: "edu-martianus-capella",
            note: "Uses the same seven arts and makes them a preparation for reading Scripture.",
            cross: false
          },
          {
            id: "edu-augustine-magistro",
            note: "Puts into a reading list Augustine's view that Christians may take what is useful from pagan learning.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Christian school at Nisibis"
        ]
      },
      {
        id: "edu-keju-exams",
        title: "The Imperial Civil Service Examination System (Keju)",
        author: "Sui, Tang & Song Dynasty Courts",
        year: "605–1905",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "state-institutional",
        tagline: "Pioneers high-stakes anonymous written testing—replacing aristocratic heredity with thirteen centuries of meritocratic, exam-driven schooling.",
        summary:
          "Using sealed papers and copied scripts to block favoritism, the Keju tested poetry, policy essays, and classical exegesis, inspiring both deep literacy and relentless 'exam-prep' anxiety.",
        repliesTo: [
          {
            id: "edu-taixue-han",
            note: "Replaces Han recommendation-based officeholding with open, standardized written competition.",
          },
          {
            id: "edu-confucius-analects",
            note: "Operationalizes Confucius's meritocratic ideal while narrowing study toward examination formulas.",
          },
        ],
      },
      {
        id: "edu-alcuin-carolingian",
        title: "Carolingian Palace Schools & Admonitio Generalis",
        author: "Alcuin of York & Charlemagne",
        year: "c. 782–804",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "state-institutional",
        tagline: "Rebuilds Western European literacy through monastery and cathedral schools—standardizing Caroline minuscule script and clerical curricula.",
        summary:
          "Summoned to Aachen, Alcuin crafted dialogical textbooks and promoted local parish schools to rescue Latin literacy, forming the network from which later cathedral universities emerged.",
        repliesTo: [
          {
            id: "edu-cassiodorus",
            note: "Carolingian schools used Cassiodorus's outline of the liberal arts."
          },
          {
            id: "edu-martianus-capella",
            note: "Deploys the Trivium and Quadrivium as the core syllabus for monastic and cathedral classrooms.",
          },
          {
            id: "edu-augustine-magistro",
            note: "Frames liberal-arts literacy as essential preparation for sacred reading.",
          },
        ],
      },
      {
        id: "edu-dhuoda",
        title: "Liber manualis (Handbook for William)",
        author: "Dhuoda",
        year: "841 – 843",
        era: "edu-medieval-madrasa",
        universalEra: "early-medieval",
        tradition: "classical-liberal",
        tagline: "A mother separated from her son writes him a book on how to live at court and before God.",
        summary: "Written at Uzès during the civil wars of Charlemagne's grandsons, it is the only long work by a laywoman known from the Carolingian age. She mixes prayer, number puzzles, family duty and advice on serving one's lord.",
        repliesTo: [
          {
            id: "edu-augustine-magistro",
            kind: "inheritance",
            note: "Applies Augustine's programme of Christian reading and moral self-examination to the lay life of a young nobleman.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Alcuin's Carolingian court schools and On the Virtues and Vices",
          "The Psalms, Isidore of Seville and the Christian poets"
        ]
      },
      {
        id: "edu-madrasas-qarawiyyin",
        title: "Al-Qarawiyyin, Al-Azhar & the Islamic Madrasa Tradition",
        author: "Fatima al-Fihri, Fatimid & Seljuk Patrons, Al-Zarnuji",
        year: "859–1200",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "asian-global",
        tagline: "Establishes waqf-endowed mosques and madrasas as enduring degree-granting centers—certifying mastery through personal ijazah licenses.",
        summary:
          "From Al-Qarawiyyin in Fez (founded by Fatima al-Fihri) and Cairo's Al-Azhar to Baghdad's Nizamiyya, Islamic higher learning united law, theology, medicine, and astronomy while Al-Zarnuji wrote classic guides on study ethics.",
        repliesTo: [
          {
            id: "edu-nalanda-mahavihara",
            note: "Parallels and extends endowed residential scholarship across the Islamic world from Morocco to Central Asia.",
          },
          {
            id: "edu-scribal-eduba",
            note: "Transforms state-bound scribal training into autonomous, charitably endowed (waqf) scholarly institutions.",
          },
        ],
      },
      {
        id: "edu-farabi-sciences",
        title: "The Enumeration of the Sciences (Iḥṣāʾ al-ʿulūm)",
        author: "al-Fārābī",
        year: "c. 900 – 950",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "asian-global",
        tagline: "What are the sciences, what does each one contain, and in which order should they be learned?",
        summary: "The short survey puts language and logic first, then mathematics, natural science and metaphysics, then politics, law and theology. Its Latin versions of the twelfth century shaped how European teachers divided knowledge.",
        repliesTo: [
          {
            id: "edu-aristotle-lyceum",
            note: "Orders the curriculum by Aristotle's divisions of knowledge, and finds a place in it for Islamic law and theology.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The Alexandrian teaching tradition carried on in Baghdad"
        ]
      },
      {
        id: "edu-zhu-xi-academies",
        title: "White Deer Grotto Academy & the Four Books Curriculum",
        author: "Zhu Xi",
        year: "1179",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "asian-global",
        tagline: "Reclaims private academies (shuyuan) from cram-school careerism—reordering Confucian study around the Four Books and self-reflective reading.",
        summary:
          "Appalled by superficial exam-drilling, Neo-Confucian master Zhu Xi posted the Articles of the White Deer Grotto Academy, centering personal moral inquiry, step-by-step reading, and quiet contemplation.",
        repliesTo: [
          {
            id: "edu-keju-exams",
            note: "Rebels against rote Keju test-prep, even as his own Four Books commentaries later became the new exam canon.",
          },
          {
            id: "edu-xueji",
            note: "Revives the Xueji's insistence on sequenced, unhurried understanding.",
          },
        ],
      },
      {
        id: "edu-bologna-paris",
        title: "The Medieval Studium Generale: Bologna & Paris",
        author: "Guilds of Students (Bologna) & Masters (Paris)",
        year: "1088–1215",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "state-institutional",
        tagline: "Invents the self-governing corporate university (universitas)—creating faculties, academic degrees, lectures, and cross-border mobility.",
        summary:
          "Whether organized by fee-paying law students in Bologna or theology masters in Paris, medieval universities won papal and royal charters granting legal autonomy and the license to teach anywhere.",
        repliesTo: [
          {
            id: "edu-farabi-sciences",
            note: "Latin translations of the Enumeration helped medieval scholars classify the sciences."
          },
          {
            id: "edu-martianus-capella",
            note: "Places the seven liberal arts in the preparatory Faculty of Arts beneath law, medicine, and theology.",
          },
          {
            id: "edu-alcuin-carolingian",
            note: "Grows directly out of urban cathedral schools spurred by the Carolingian revival.",
          },
          {
            id: "edu-madrasas-qarawiyyin",
            note: "Echoes Islamic madrasa endowments, disputation culture, and the personal teaching license (ijazah / licentia docendi).",
          },
        ],
      },
      {
        id: "edu-scholasticism-aquinas",
        title: "Sic et Non, Quaestio Disputata & De Magistro",
        author: "Peter Abelard & Thomas Aquinas",
        year: "c. 1121–1259",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "classical-liberal",
        tagline: "Turns contradiction into a rigorous classroom engine—staging formal pro-and-contra disputations to sharpen logical precision.",
        summary:
          "Abelard taught students to confront clashing authorities ('By doubting we come to inquiry'), while Aquinas's De Magistro likened the teacher to a physician who aids the learner's own active intellect.",
        repliesTo: [
          {
            id: "edu-aristotle-lyceum",
            note: "Integrates recovered Aristotelian logic and psychology into Christian university pedagogy.",
          },
          {
            id: "edu-augustine-magistro",
            note: "Modifies Augustine's inner-teacher doctrine by crediting the human teacher with real causal guidance.",
          },
          {
            id: "edu-bologna-paris",
            note: "Supplies the signature classroom method—lectio and disputatio—of the medieval university.",
          },
        ],
      },
      {
        id: "edu-da-feltre-casa",
        title: "La Casa Giocosa (The Joyous House)",
        author: "Vittorino da Feltre",
        year: "1423",
        era: "edu-medieval-madrasa",
        universalEra: "medieval",
        tradition: "child-progressive",
        tagline: "Creates an early Renaissance boarding school of joy—pairing classical humanities with daily games, music, nature, and rich-poor mixing.",
        summary:
          "Invited by the Gonzaga court in Mantua, Vittorino replaced gloomy medieval barracks with sunlit meadows, individualized pacing, physical exercise, and free scholarships for poor boys.",
        repliesTo: [
          {
            id: "edu-quintilian",
            note: "Brings Quintilian's newly rediscovered complete text directly to life in a cheerful school.",
          },
          {
            id: "edu-plutarch-moralia",
            note: "Practices Plutarch's balance of gentle motivation, athletics, and moral mentorship.",
          },
        ],
      },

      // === ERA 4: HUMANISM, UNIVERSAL METHOD & EMPIRICAL CHILDHOOD (7) ===
      {
        id: "edu-erasmus-humanism",
        title: "De Pueris Instituendis & Renaissance Humanist Liberal Arts",
        author: "Desiderius Erasmus",
        year: "1511–1529",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "classical-liberal",
        tagline: "Champions humane classical philology over scholastic hair-splitting—calling harsh schoolmasters 'torturers' who make children hate learning.",
        summary:
          "Erasmus's textbooks and essays popularized studia humanitatis—history, poetry, rhetoric, and moral philosophy in crisp Latin and Greek—insisting that 'human beings are not born, but fashioned' by gentle education.",
        repliesTo: [
          {
            id: "edu-quintilian",
            note: "Reclaims Quintilian's anti-flogging ethos and early playful language instruction for print-era Europe.",
          },
          {
            id: "edu-da-feltre-casa",
            note: "Broadcasts Italian humanist school practice across Northern Europe via printed manuals.",
          },
        ],
      },
      {
        id: "edu-luther-melanchthon",
        title: "To the Councilmen of All Cities & Saxony School Plan",
        author: "Martin Luther & Philipp Melanchthon",
        year: "1524–1530",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "state-institutional",
        tagline: "Demands tax-supported municipal schools for boys and girls—tying universal vernacular literacy to both salvation and civic order.",
        summary:
          "Arguing every Christian must read scripture directly, Luther urged magistrates to compel school attendance, while 'Preceptor of Germany' Melanchthon designed graded Latin and vernacular gymnasia.",
        repliesTo: [
          {
            id: "edu-erasmus-humanism",
            note: "Borrows Erasmus's humanist languages and textbooks while shifting responsibility from private tutors to civic governments.",
          },
          {
            id: "edu-alcuin-carolingian",
            note: "Expands medieval parish literacy into compulsory town-funded schooling.",
          },
        ],
      },
      {
        id: "edu-yi-hwang",
        title: "Ten Diagrams on Sage Learning (聖學十圖)",
        author: "Yi Hwang (Toegye)",
        year: "1568",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "asian-global",
        tagline: "Ten pictures on a screen should teach a sixteen-year-old king to keep his mind attentive.",
        summary: "Yi Hwang arranged diagrams by Zhou Dunyi, Zhu Xi and others, two of them wholly or partly his own, as a course from the cosmos to daily conduct. It is the best-known summary of Korean Neo-Confucianism, and he was later much read in Tokugawa Japan.",
        repliesTo: [
          {
            id: "edu-zhu-xi-academies",
            note: "Follows Zhu Xi's programme of study; Yi Hwang also won royal support for private academies on the model of the White Deer Grotto.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Four-Seven debate on principle and feeling with Gi Dae-seung"
        ]
      },
      {
        id: "edu-yi-i",
        title: "Essentials of the Learning of the Sages & Gyeongmong yogyeol (擊蒙要訣)",
        author: "Yi I (Yulgok)",
        year: "1575 – 1577",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "asian-global",
        tagline: "A primer for beginners and an anthology for the king share one message: set your will first.",
        summary: "Yi I wrote the anthology for King Seonjo and the short primer for pupils in the country. He asks scholars to deal with practical affairs, and in theory he keeps principle and material force together where Yi Hwang separated them.",
        repliesTo: [
          {
            id: "edu-yi-hwang",
            note: "Had met Yi Hwang in 1558 and later argued against his view that principle can issue on its own.",
            cross: false
          },
          {
            id: "edu-zhu-xi-academies",
            note: "Builds his reading order on Zhu Xi's Four Books and Elementary Learning.",
            cross: false
          }
        ]
      },
      {
        id: "edu-montaigne-pedantry",
        title: "Of the Education of Children & Of Pedantry",
        author: "Michel de Montaigne",
        year: "1580",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "child-progressive",
        tagline: "Pleads for 'a well-made head rather than a well-filled one'—mocking parrot-like memorization in favor of judgment, travel, and conversation.",
        summary:
          "In his Essays, Montaigne urges tutors to let pupils taste ideas and test them in daily life: knowing by heart is not knowing, and fear-ridden classrooms only breed servile minds.",
        repliesTo: [
          {
            id: "edu-erasmus-humanism",
            note: "Warns that even humanist grammar can degenerate into dry verbal pedantry if divorced from judgment.",
          },
          {
            id: "edu-scholasticism-aquinas",
            note: "Rejects syllogistic jargon and bookish authority in favor of skeptical lived experience.",
          },
        ],
      },
      {
        id: "edu-ratio-studiorum",
        title: "Ratio Studiorum (The Jesuit Plan of Studies)",
        author: "Society of Jesus / Claudio Acquaviva",
        year: "1599",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "state-institutional",
        tagline: "Builds the first global standardized school network—combining humanist theater and rhetoric with graded classes, prelection, and peer rivalry.",
        summary:
          "Refined across hundreds of colleges from Rome to Goa and Lima, the Ratio Studiorum codified daily lesson cycles, student debating teams, regular reviews, and tuition-free instruction.",
        repliesTo: [
          {
            id: "edu-bologna-paris",
            note: "Adapts the Parisian collegiate system into tightly sequenced secondary and higher grades.",
          },
          {
            id: "edu-erasmus-humanism",
            note: "Fuses Renaissance classical eloquence with Counter-Reformation philosophical rigor.",
          },
        ],
      },
      {
        id: "edu-comenius-didactica",
        title: "Didactica Magna (The Great Didactic) & Orbis Pictus",
        author: "Jan Amos Comenius",
        year: "1632–1658",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "child-progressive",
        tagline: "Invents modern systematic didactics and the illustrated children's textbook—proclaiming 'everything to everyone thoroughly' (pansophia).",
        summary:
          "Exiled Moravian bishop Comenius proposed a four-stage universal school ladder (including girls and the poor), sensory object lessons, gentle pacing aligned with nature, and the first picture-book encyclopedia.",
        repliesTo: [
          {
            id: "edu-luther-melanchthon",
            note: "Universalizes Reformation schooling to all classes, both sexes, and all abilities.",
          },
          {
            id: "edu-da-feltre-casa",
            note: "Turns joyful, sensory schooling into a replicable classroom science and textbook technology.",
          },
        ],
      },
      {
        id: "edu-fenelon-astell",
        title: "Education of Girls, Serious Proposal & Response to Sor Filotea",
        author: "François Fénelon, Mary Astell & Sor Juana Inés de la Cruz",
        year: "1687–1694",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "critical-emancipatory",
        tagline: "Challenges women's intellectual exclusion—defending girls' right to reason, science, and scholarly communities across Europe and New Spain.",
        summary:
          "While Fénelon urged playful, reasoned schooling for girls, Mary Astell proposed an all-female college in England, and Sor Juana fiercely defended women's right to study philosophy and theology.",
        repliesTo: [
          {
            id: "edu-erasmus-humanism",
            note: "Extends humanist moral and literary cultivation beyond the male Latin grammar school.",
          },
          {
            id: "edu-montaigne-pedantry",
            note: "Embraces independent judgment and vernacular learning against exclusionary academic gatekeeping.",
          },
        ],
      },
      {
        id: "edu-locke-thoughts",
        title: "Some Thoughts Concerning Education",
        author: "John Locke",
        year: "1693",
        era: "edu-renaissance-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "child-progressive",
        tagline: "Applies empiricist psychology to child-rearing—treating the child's mind as receptive to experience, habit, curiosity, and reasoned esteem.",
        summary:
          "Writing to a gentleman friend, Locke prioritizes character, health, and practical judgment over Latin memorization, recommending play-based reading dice and appealing to children's dignity rather than shame.",
        repliesTo: [
          {
            id: "edu-montaigne-pedantry",
            note: "Shares Montaigne's scorn for pedantic cramming and elevates practical wisdom and character.",
          },
          {
            id: "edu-comenius-didactica",
            note: "Anchors sensory, playful early instruction in an explicit empiricist theory of how ideas form.",
          },
        ],
      },

      // === ERA 5: NATURAL CHILDHOOD, BILDUNG & THE COMMON SCHOOL (8) ===
      {
        id: "edu-rousseau-emile",
        title: "Émile, or On Education",
        author: "Jean-Jacques Rousseau",
        year: "1762",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "child-progressive",
        tagline: "Stages a Copernican revolution in pedagogy—declaring childhood has its own ways of seeing, thinking, and feeling that adult haste destroys.",
        summary:
          "Through the fictional pupil Émile, Rousseau advocates 'negative education': protecting innate curiosity from premature books, letting natural consequences teach, and delaying abstract reasoning until adolescence.",
        repliesTo: [
          {
            id: "edu-locke-thoughts",
            note: "Rejects Locke's plan to 'reason with children' early, insisting childhood operates by sensation before abstract logic.",
          },
          {
            id: "edu-comenius-didactica",
            note: "Radicalizes Comenius's 'follow nature' maxim by placing the child's developmental stages above curriculum.",
          },
        ],
      },
      {
        id: "edu-wollstonecraft-rights",
        title: "A Vindication of the Rights of Woman (National Education)",
        author: "Mary Wollstonecraft",
        year: "1792",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "critical-emancipatory",
        tagline: "Exposes Rousseau's double standard for 'Sophie'—demanding coeducational national day schools that cultivate women's reason and civic equality.",
        summary:
          "Wollstonecraft argued that girls taught only charm and submission are crippled by false education; only shared, rigorous schooling for both sexes can produce rational citizens.",
        repliesTo: [
          {
            id: "edu-rousseau-emile",
            note: "Embraces Rousseau's critique of artificial manners while dismantling his patriarchal domestic curriculum for girls.",
          },
          {
            id: "edu-fenelon-astell",
            note: "Transforms elite women's college proposals into a democratic blueprint for state coeducation.",
          },
        ],
      },
      {
        id: "edu-pestalozzi-gertrude",
        title: "How Gertrude Teaches Her Children (Head, Heart & Hand)",
        author: "Johann Heinrich Pestalozzi",
        year: "1801",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "child-progressive",
        tagline: "Translates Rousseau's romance into real schools for war orphans—uniting intellectual, moral, and manual learning through direct sense-impression (Anschauung).",
        summary:
          "In Stans and Yverdon, Pestalozzi demonstrated that impoverished children thrive through loving attachment, hands-on object lessons, and integrated education of 'head, heart, and hand.'",
        repliesTo: [
          {
            id: "edu-rousseau-emile",
            note: "Turns Émile's solitary elite tutoring into practical, compassionate group classrooms for poor children.",
          },
          {
            id: "edu-comenius-didactica",
            note: "Deepens Comenius's sensory method into Anschauung—building concepts from direct concrete observation.",
          },
        ],
      },
      {
        id: "edu-humboldt-bildung",
        title: "Bildung, Lehrfreiheit & the Berlin Research University",
        author: "Wilhelm von Humboldt",
        year: "1809–1810",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "classical-liberal",
        tagline: "Reinvents the university around free, open-ended research—joining teaching and inquiry (Einheit von Forschung und Lehre) for holistic self-formation (Bildung).",
        summary:
          "As Prussian education minister, Humboldt founded the University of Berlin on academic freedom for professors and students alike, distinguishing general human cultivation (Bildung) from narrow job training.",
        repliesTo: [
          {
            id: "edu-bologna-paris",
            note: "Replaces medieval doctrinal transmission with modern original research seminars and laboratories.",
          },
          {
            id: "edu-rousseau-emile",
            note: "Adapts Enlightenment self-development into an institutional ideal of autonomous scholarly inquiry.",
          },
        ],
      },
      {
        id: "edu-prussian-volksschule",
        title: "The Prussian Compulsory Schooling System (Volksschule & Gymnasium)",
        author: "Prussian Ministry of Culture & Karl vom Stein zum Altenstein",
        year: "1817–1834",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "state-institutional",
        tagline: "Creates the modern industrial-age school bureaucracy—mandating tax-funded attendance, trained teachers, age-graded classes, and state exams (Abitur).",
        summary:
          "Born from post-Napoleonic reform, Prussia built a dual-track system pairing universal Pestalozzian Volksschulen for the masses with elite humanist Gymnasien—a template copied from Tokyo to Boston.",
        repliesTo: [
          {
            id: "edu-luther-melanchthon",
            note: "Completes the Reformation dream of universal schooling under centralized bureaucratic state supervision.",
          },
          {
            id: "edu-pestalozzi-gertrude",
            note: "Adopts Pestalozzian teacher-training seminaries while embedding them inside strict civic obedience.",
          },
          {
            id: "edu-humboldt-bildung",
            note: "Codifies Humboldt's Gymnasien and Abitur exit exam into a rigid state-administered credential ladder.",
          },
        ],
      },
      {
        id: "edu-froebel-kindergarten",
        title: "The Education of Man & Invention of the Kindergarten",
        author: "Friedrich Fröbel",
        year: "1826–1840",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "child-progressive",
        tagline: "Invents the 'children's garden' (Kindergarten)—elevating early play, songs, gardening, and geometric 'Gifts' into the foundation of human learning.",
        summary:
          "Studying under Pestalozzi, Fröbel designed wooden spheres, cubes, weaving, and movement games so young children actively discover pattern, symmetry, and community before formal reading.",
        repliesTo: [
          {
            id: "edu-pestalozzi-gertrude",
            note: "Creates a dedicated pre-primary institution extending Pestalozzi's loving, hands-on method to ages three to six.",
          },
          {
            id: "edu-rousseau-emile",
            note: "Gives Rousseau's organic growth metaphor a literal garden and structured creative play materials.",
          },
        ],
      },
      {
        id: "edu-horace-mann",
        title: "Annual Reports to the Massachusetts Board (The Common School)",
        author: "Horace Mann",
        year: "1837–1848",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "state-institutional",
        tagline: "Celebrates public education as 'the great equalizer of the conditions of men'—forging America's tax-funded, nonsectarian common school.",
        summary:
          "Drawing lessons from his 1843 tour of Prussian classrooms, Mann championed state normal schools for teachers, uniform school years, and shared civic classrooms bridging class divides.",
        repliesTo: [
          {
            id: "edu-prussian-volksschule",
            note: "Imports Prussia's teacher-training seminaries and age-graded public schools while stripping away rigid class tracking.",
          },
          {
            id: "edu-pestalozzi-gertrude",
            note: "Promotes gentle, Pestalozzian teacher-student rapport over Calvinist harshness.",
          },
        ],
      },
      {
        id: "edu-spencer-worth",
        title: "Education: Intellectual, Moral, and Physical ('What Knowledge Is of Most Worth?')",
        author: "Herbert Spencer",
        year: "1861",
        era: "edu-enlightenment-bildung",
        universalEra: "revolution-idealism",
        tradition: "cognitive-science",
        tagline: "Challenges the classical Latin-and-Greek monopoly—arguing modern curriculum must prioritize natural science, health, and practical life skills.",
        summary:
          "Spencer's utilitarian manifesto ranked knowledge by survival and social utility, propelling laboratory science, physiology, and evolutionary psychology into the center of modern schooling.",
        repliesTo: [
          {
            id: "edu-locke-thoughts",
            note: "Pushes Locke's utilitarian skepticism of dead languages into a full scientific curriculum.",
          },
          {
            id: "edu-humboldt-bildung",
            note: "Contests neo-humanist classical Bildung on behalf of empirical science and industrial utility.",
          },
        ],
      },

      // === ERA 6: PROGRESSIVE REFORM, DEVELOPMENTAL SCIENCE & LIBERATION (15) ===
      {
        id: "edu-washington-dubois",
        title: "Industrial Education vs. The Talented Tenth",
        author: "Booker T. Washington & W. E. B. Du Bois",
        year: "1895–1903",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "critical-emancipatory",
        tagline: "Defines the great post-Emancipation debate on race and schooling: economic self-reliance through trades at Tuskegee vs. full liberal arts and civic equality.",
        summary:
          "In Up from Slavery and The Souls of Black Folk, Washington built vocational empowerment within Jim Crow realities, while Du Bois insisted higher liberal education was vital to train leaders and claim full human dignity.",
        repliesTo: [
          {
            id: "edu-horace-mann",
            note: "Exposes the racial exclusion inside the Common School ideal and debates how Black Americans should claim education's promise.",
          },
          {
            id: "edu-humboldt-bildung",
            note: "Du Bois directly defends Humboldtian higher liberal arts against reducing Black schooling to manual labor.",
          },
        ],
      },
      {
        id: "edu-montessori-method",
        title: "The Montessori Method & Casa dei Bambini",
        author: "Maria Montessori",
        year: "1909",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "child-progressive",
        tagline: "Redesigns the classroom to child scale—replacing desks and lectures with self-correcting tactile materials and uninterrupted, self-chosen work.",
        summary:
          "Trained as a physician in Rome's slums, Montessori observed 'sensitive periods' in early childhood, crafting a prepared environment where mixed-age peers learn independence, concentration, and literacy organically.",
        repliesTo: [
          {
            id: "edu-froebel-kindergarten",
            note: "Shifts from Fröbel's teacher-led circle play to scientifically observed, self-directed work with tactile apparatuses.",
          },
          {
            id: "edu-pestalozzi-gertrude",
            note: "Extends Pestalozzi's rescue of poor children through clinical observation and sensory self-teaching.",
          },
        ],
      },
      {
        id: "edu-dewey-democracy",
        title: "Democracy and Education",
        author: "John Dewey",
        year: "1916",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "child-progressive",
        tagline: "Declares education is not preparation for life, but life itself—uniting inquiry-driven problem-solving with democratic community.",
        summary:
          "Testing ideas at his Chicago Laboratory School, Dewey dismantled false splits between child and curriculum, mind and hand, arguing schools must be miniature democratic societies where students learn by doing and reflecting.",
        repliesTo: [
          {
            id: "edu-rousseau-emile",
            note: "Grounds Rousseau's child-centeredness in social cooperation rather than isolated naturalism.",
          },
          {
            id: "edu-horace-mann",
            note: "Deepens the Common School from shared access into participatory democratic classroom practice.",
          },
          {
            id: "edu-froebel-kindergarten",
            note: "Adopts purposeful activity and play while shedding Fröbel's mystical symbolism for pragmatist inquiry.",
          },
        ],
      },
      {
        id: "edu-steiner-waldorf",
        title: "Waldorf Education & Anthroposophical Pedagogy",
        author: "Rudolf Steiner",
        year: "1919",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "child-progressive",
        tagline: "Weaves storytelling, eurythmy, handwork, and main-lesson blocks into a developmental rhythm—delaying early academics to protect imagination.",
        summary:
          "Founded for workers' children at Stuttgart's Waldorf-Astoria factory, Steiner's schools keep one class teacher across eight years, integrating painting, music, and farming across seven-year developmental stages.",
        repliesTo: [
          {
            id: "edu-froebel-kindergarten",
            note: "Extends Fröbel's holistic, artistic, and spiritual vision of early childhood across all twelve grades.",
          },
          {
            id: "edu-pestalozzi-gertrude",
            note: "Echoes Pestalozzi's triad of thinking, feeling, and willing (head, heart, and hand).",
          },
        ],
      },
      {
        id: "edu-neill-summerhill",
        title: "Summerhill: A Radical Approach to Child Rearing",
        author: "A. S. Neill",
        year: "1921–1960",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "critical-emancipatory",
        tagline: "Makes every class optional and runs the school by one-person-one-vote assemblies—trusting children's emotional freedom above adult coercion.",
        summary:
          "At his English boarding school Summerhill, Neill argued that happiness precedes academic ambition; students voted on community rules alongside staff and attended lessons only when ready.",
        repliesTo: [
          {
            id: "edu-rousseau-emile",
            note: "Pushes Rousseau's hatred of premature coercion into full institutional self-government.",
          },
          {
            id: "edu-montessori-method",
            note: "Celebrates child autonomy while rejecting structured academic work-tasks in favor of pure emotional play.",
          },
        ],
      },
      {
        id: "edu-piaget-constructivism",
        title: "Genetic Epistemology & Cognitive Constructivism",
        author: "Jean Piaget",
        year: "1923–1952",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Proves children are active scientists constructing mental schemas through assimilation and accommodation across distinct cognitive stages.",
        summary:
          "Through clinical interviews and conservation experiments, Piaget showed learners do not passively absorb adult facts; true understanding happens when learners actively rebuild their own mental structures.",
        repliesTo: [
          {
            id: "edu-rousseau-emile",
            note: "Supplies rigorous empirical psychology for Rousseau's claim that children think differently from adults.",
          },
          {
            id: "edu-montessori-method",
            note: "Formalizes the developmental stages underlying Montessori's self-directed discovery.",
          },
        ],
      },
      {
        id: "edu-vygotsky-zpd",
        title: "Mind in Society & the Zone of Proximal Development",
        author: "Lev Vygotsky",
        year: "c. 1930–1934",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Places language, culture, and guided collaboration at the center of thought—showing instruction leads development across the Zone of Proximal Development.",
        summary:
          "Vygotsky argued every higher mental function appears first socially between people and only later inside the child; with timely scaffolding from teachers or peers, learners achieve tomorrow what they need help for today.",
        repliesTo: [
          {
            id: "edu-piaget-constructivism",
            note: "Critiques Piaget's solo-child stage model, arguing social language and instruction drive—rather than merely trail—cognitive growth.",
          },
          {
            id: "edu-dewey-democracy",
            note: "Gives Dewey's social classroom a precise sociocultural mechanism linking dialogue, tools, and inner thought.",
          },
        ],
      },
      {
        id: "edu-tyler-rationale",
        title: "Basic Principles of Curriculum and Instruction (The Tyler Rationale)",
        author: "Ralph W. Tyler",
        year: "1949",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "state-institutional",
        tagline: "Distills modern curriculum design into four disciplined questions: objectives, learning experiences, organization, and evaluation.",
        summary:
          "Evolving out of the Eight-Year Study, Tyler's concise syllabus became the operational grammar of modern school districts, aligning measurable instructional goals with classroom assessment.",
        repliesTo: [
          {
            id: "edu-dewey-democracy",
            note: "Translates progressive student-centered experience into structured, measurable curriculum engineering.",
          },
          {
            id: "edu-spencer-worth",
            note: "Turns Spencer's demand for purposeful schooling into systematic behavioral objectives.",
          },
        ],
      },
      {
        id: "edu-skinner-programmed",
        title: "The Science of Learning & Programmed Instruction",
        author: "B. F. Skinner",
        year: "1954–1968",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Invents teaching machines and immediate-feedback micro-steps—applying operant conditioning to personalize pace and eliminate punitive grading.",
        summary:
          "Disillusioned by crowded classrooms where students waited days for feedback, Skinner broke lessons into tiny 'frames' offering instant reinforcement, foreshadowing adaptive digital drill software.",
        repliesTo: [
          {
            id: "edu-spencer-worth",
            note: "Treats pedagogy as an exact behavioral science of observable outcomes.",
          },
          {
            id: "edu-tyler-rationale",
            note: "Automates Tyler's behavioral objectives into step-by-step mechanical feedback loops.",
          },
        ],
      },
      {
        id: "edu-bloom-taxonomy",
        title: "Bloom's Taxonomy, Mastery Learning & the 2-Sigma Problem",
        author: "Benjamin S. Bloom",
        year: "1956–1984",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Classifies thinking from recall to synthesis—and proves one-on-one mastery tutoring lifts average students two standard deviations above lectures.",
        summary:
          "Bloom's Taxonomy gave teachers a shared map of higher-order thinking, while his 1984 '2-Sigma Problem' challenged education to replicate private-tutoring gains at whole-class scale.",
        repliesTo: [
          {
            id: "edu-tyler-rationale",
            note: "Expands Tyler's evaluation framework into a hierarchical taxonomy of cognitive complexity.",
          },
          {
            id: "edu-skinner-programmed",
            note: "Refines self-paced feedback into Mastery Learning: fixed standards paired with flexible time and formative feedback.",
          },
        ],
      },
      {
        id: "edu-bruner-spiral",
        title: "The Process of Education & the Spiral Curriculum",
        author: "Jerome Bruner",
        year: "1960",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Declares any subject can be taught honestly to any child at any stage—launching cognitive discovery learning and scaffolded spiral curricula.",
        summary:
          "Sparked by post-Sputnik curriculum reform, Bruner argued students learn best by grasping deep disciplinary structures through enactive, iconic, and symbolic modes revisited at rising complexity.",
        repliesTo: [
          {
            id: "edu-piaget-constructivism",
            note: "Challenges rigid Piagetian age-limits, showing early learners can intuit deep concepts when represented aptly.",
          },
          {
            id: "edu-vygotsky-zpd",
            note: "Coins 'scaffolding' to bring Vygotsky's Zone of Proximal Development into Western cognitive psychology.",
          },
          {
            id: "edu-dewey-democracy",
            note: "Updates Deweyan discovery inquiry with cognitive structure and cultural narrative.",
          },
        ],
      },
      {
        id: "edu-freire-oppressed",
        title: "Pedagogy of the Oppressed",
        author: "Paulo Freire",
        year: "1968",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "critical-emancipatory",
        tagline: "Denounces 'banking education'—turning adult literacy circles in Brazil into problem-posing dialogue for critical consciousness (conscientização).",
        summary:
          "Refusing to treat learners as empty accounts awaiting teacher deposits, Freire taught peasants to read the word by reading their world, transforming pedagogy into collective political liberation.",
        repliesTo: [
          {
            id: "edu-dewey-democracy",
            note: "Radicalizes Dewey's democratic dialogue by confronting class domination and colonial power directly.",
          },
          {
            id: "edu-washington-dubois",
            note: "Advances Du Bois's insistence on education for dignity and systemic emancipation rather than accommodation.",
          },
        ],
      },
      {
        id: "edu-illich-deschooling",
        title: "Deschooling Society",
        author: "Ivan Illich",
        year: "1971",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "critical-emancipatory",
        tagline: "Attacks compulsory schooling itself as a credential monopoly—proposing decentralized 'learning webs' of peer matching, skill exchanges, and open libraries.",
        summary:
          "Illich argued schools confuse teaching with learning and diplomas with competence; true education requires disestablishing the school monopoly in favor of convivial, lifelong peer networks.",
        repliesTo: [
          {
            id: "edu-freire-oppressed",
            note: "Shares Freire's anti-authoritarianism while doubting that state school institutions can ever be liberated from within.",
          },
          {
            id: "edu-horace-mann",
            note: "Directly indicts the compulsory Common School as a bureaucratic gatekeeper of social status.",
          },
          {
            id: "edu-neill-summerhill",
            note: "Extends Summerhill's rejection of compulsion from a single boarding school to all of society.",
          },
        ],
      },
      {
        id: "edu-bourdieu-reproduction",
        title: "Reproduction in Education, Society and Culture",
        author: "Pierre Bourdieu & Jean-Claude Passeron",
        year: "1970",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "critical-emancipatory",
        tagline: "Unmasks how supposedly neutral exams convert inherited 'cultural capital' into legitimate academic privilege—reproducing class inequality.",
        summary:
          "Through empirical sociology of French schools, Bourdieu showed classrooms reward elite language, tastes, and habitus as 'natural talent,' disguising social inheritance as pure meritocracy.",
        repliesTo: [
          {
            id: "edu-prussian-volksschule",
            note: "Exposes how state schooling and exit exams perpetuate class stratification beneath meritocratic rhetoric.",
          },
          {
            id: "edu-keju-exams",
            note: "Reveals the hidden flaw in anonymous exam meritocracies: unequal family preparation behind the 'fair' test.",
          },
          {
            id: "edu-freire-oppressed",
            note: "Supplies structural sociological theory explaining how 'symbolic violence' operates inside classrooms.",
          },
        ],
      },
      {
        id: "edu-papert-mindstorms",
        title: "Mindstorms: Children, Computers, and Powerful Ideas (Constructionism)",
        author: "Seymour Papert",
        year: "1980",
        era: "edu-progressive-cognitive",
        universalEra: "twentieth-century",
        tradition: "cognitive-science",
        tagline: "Invents Constructionism and the Logo Turtle—letting children program computers rather than letting computers program children.",
        summary:
          "Having worked alongside Piaget, Papert argued learners construct ideas most powerfully when building shareable public artifacts—debugging geometry and code as natural 'Mathland' play.",
        repliesTo: [
          {
            id: "edu-piaget-constructivism",
            note: "Evolves Piaget's constructivism into 'constructionism': learning deepens by making tangible, debuggable artifacts.",
          },
          {
            id: "edu-dewey-democracy",
            note: "Reimagines Deweyan hands-on workshop learning for the personal-computing age.",
          },
          {
            id: "edu-skinner-programmed",
            note: "Reverses Skinner's teaching machine: instead of software drilling the child, the child programs the machine.",
          },
        ],
      },

      // === ERA 7: TRANSGRESSIVE CLASSROOMS, GLOBAL TESTING & AI TUTORING (6) ===
      {
        id: "edu-gardner-intelligences",
        title: "Frames of Mind: The Theory of Multiple Intelligences",
        author: "Howard Gardner",
        year: "1983",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "cognitive-science",
        tagline: "Dethrones the single IQ score—mapping plural human capacities across linguistic, spatial, musical, kinesthetic, and interpersonal domains.",
        summary:
          "Drawing on brain research and cross-cultural talent, Gardner urged schools to move beyond uniform linguistic-logical testing toward plural entry points and authentic project portfolios.",
        repliesTo: [
          {
            id: "edu-bruner-spiral",
            note: "Gardner worked with Bruner as a student and credits him with turning him to psychology."
          },
          {
            id: "edu-piaget-constructivism",
            note: "Broadens Piaget's single logical-scientific endpoint into multiple distinct cognitive profiles.",
          },
          {
            id: "edu-bloom-taxonomy",
            note: "Complements Bloom's cognitive hierarchy with diverse modalities of human understanding.",
          },
        ],
      },
      {
        id: "edu-hooks-transgress",
        title: "Teaching to Transgress: Education as the Practice of Freedom",
        author: "bell hooks",
        year: "1994",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "critical-emancipatory",
        tagline: "Brings Black feminist theory, bodily presence, and joy into critical pedagogy—insisting engaged classrooms transform both teachers and students.",
        summary:
          "In dialogue with Paulo Freire and Thich Nhat Hanh, bell hooks challenged disembodied academic authority, calling for classrooms where every voice is heard and mutual vulnerability fuels liberation.",
        repliesTo: [
          {
            id: "edu-freire-oppressed",
            note: "Honors Freire as mentor while confronting his blind spots on gender, race, and embodied emotion.",
          },
          {
            id: "edu-wollstonecraft-rights",
            note: "Expands feminist educational liberation through an explicitly intersectional, anti-racist lens.",
          },
          {
            id: "edu-washington-dubois",
            note: "Recalls segregated Black schools of her youth as spaces of fierce caring threatened by sterile desegregated bureaucracy.",
          },
        ],
      },
      {
        id: "edu-pisa-testing",
        title: "Standardized Accountability, High-Stakes Testing & PISA",
        author: "OECD, No Child Left Behind & Global Assessment Regimes",
        year: "2000–Present",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "state-institutional",
        tagline: "Turns national school systems into a global metric race—ranking reading, math, and science while fueling fierce debates over teaching to the test.",
        summary:
          "Since the OECD launched PISA in 2000 alongside national accountability mandates, international league tables have reshaped curriculum policy, surfacing equity gaps while narrowing non-tested arts and play.",
        repliesTo: [
          {
            id: "edu-keju-exams",
            note: "Scales the imperial examination's faith in standardized metrics to global inter-state benchmarking.",
          },
          {
            id: "edu-tyler-rationale",
            note: "Hardens Tyler's measurable objectives into high-stakes school ratings and audit culture.",
          },
          {
            id: "edu-bourdieu-reproduction",
            note: "Confronts Bourdieu's dilemma: standardized metrics expose hidden inequity yet often reinforce socio-economic sorting.",
          },
        ],
      },
      {
        id: "edu-khan-moocs",
        title: "Flipped Classrooms, Khan Academy & MOOCs",
        author: "Salman Khan, Coursera & edX",
        year: "2008–2012",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "cognitive-science",
        tagline: "Unbundles the lecture onto global video networks—inverting homework and class time while testing whether mastery can scale online.",
        summary:
          "By moving direct explanations to pauseable videos and adaptive exercises, Khan Academy and university MOOCs opened elite courses to millions, though low completion rates exposed the enduring need for human community.",
        repliesTo: [
          {
            id: "edu-bloom-taxonomy",
            note: "Explicitly chases Bloom's 2-Sigma mastery goal by letting students pause, repeat, and reach 100% before advancing.",
          },
          {
            id: "edu-skinner-programmed",
            note: "Realizes Skinner's adaptive feedback frames at internet scale.",
          },
          {
            id: "edu-papert-mindstorms",
            note: "Uses digital networks for wide access, though often reverting to instructional delivery rather than Papert's open-ended making.",
          },
        ],
      },
      {
        id: "edu-oer-decolonizing",
        title: "Open Educational Resources & Decolonizing the Curriculum",
        author: "UNESCO OER, Rhodes Must Fall & Global South Educators",
        year: "2012–Present",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "critical-emancipatory",
        tagline: "Reclaims knowledge as a global commons—dismantling paywalled textbooks and Eurocentric canons to center plural, local epistemologies.",
        summary:
          "Combining Creative Commons open textbooks with student-led movements from Cape Town to London, modern educators question whose histories, languages, and sciences count as universal knowledge.",
        repliesTo: [
          {
            id: "edu-illich-deschooling",
            note: "Builds Illich's vision of open, non-proprietary knowledge webs using digital commons licensing.",
          },
          {
            id: "edu-hooks-transgress",
            note: "Operationalizes bell hooks's call to center marginalized voices across university syllabi.",
          },
          {
            id: "edu-khan-moocs",
            note: "Critiques Silicon Valley's one-way export of Western lectures, demanding co-created, localized open knowledge.",
          },
        ],
      },
      {
        id: "edu-ai-tutoring",
        title: "Generative AI Tutors & Post-Homework Education",
        author: "Socratic LLM Tutors, Adaptive Agents & Assessment Reformers",
        year: "2022–Present",
        era: "edu-critical-digital-ai",
        universalEra: "later",
        tradition: "cognitive-science",
        tagline: "Forces the deepest reset of schooling since print—putting an always-available Socratic tutor in every pocket while shattering take-home essays.",
        summary:
          "As large language models draft essays and step-by-step proofs on demand, educators face both the promise of solving Bloom's 2-Sigma tutoring problem and the urgent shift toward oral defense, process portfolios, and human judgment.",
        repliesTo: [
          {
            id: "edu-bloom-taxonomy",
            note: "Promises to solve Bloom's 2-Sigma Problem with ubiquitous conversational tutoring—while demanding higher-order human judgment.",
          },
          {
            id: "edu-khan-moocs",
            note: "Upgrades static video lectures and fixed hints into fluid, personalized dialogue.",
          },
          {
            id: "edu-socrates-plato",
            note: "Revives Socratic questioning in silicon—testing whether an AI can truly act as intellectual midwife rather than answer-giver.",
          },
          {
            id: "edu-papert-mindstorms",
            note: "Challenges schools to keep learners as active builders and critics rather than passive prompt-consumers.",
          },
        ],
      },
    ],
  });
})();

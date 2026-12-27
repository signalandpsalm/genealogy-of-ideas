(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "biology-medicine",
    name: "Biology, Medicine & Ecology",
    shortName: "Bio & Med",
    color: "#16a34a",
    soft: "#dcfce7",
    subtitle:
      "How the sciences of life, healing, and the biosphere evolved from ancient medical canons, humoral theory, and natural history through anatomical dissection, microscopy, evolution, germ theory, DNA, and programmable biotechnology.",
    emptyIntro:
      "Pick any medical canon, naturalist treatise, or biological breakthrough to trace how anatomy, physiology, ecology, genetics, and medicine reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:biology-medicine",
      progress: "ptree_progress_v1:biology-medicine",
    },
    traditions: [
      { id: "anatomy-medicine", label: "Clinical Medicine, Anatomy & Therapeutics", color: "#dc2626", soft: "#fee2e2" },
      { id: "global-healing", label: "Asian, Islamic & Global Medical Traditions", color: "#0f766e", soft: "#ccfbf1" },
      { id: "cell-microbiology", label: "Cell Theory, Microbiology & Immunology", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "evolution-taxonomy", label: "Natural History, Taxonomy & Evolution", color: "#15803d", soft: "#dcfce7" },
      { id: "ecology-conservation", label: "Biogeography, Ecology & Conservation", color: "#b45309", soft: "#fef3c7" },
      { id: "genetics-biotech", label: "Genetics, Molecular Biology & Biotech", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      { id: "bio-ancient-roots", label: "Ancient Healing, Humors & Natural History", period: "c. 1550 BC – 200 AD", universalEra: "antiquity-roots" },
      { id: "bio-medieval-canon", label: "Islamic Canon, Asian Forensics & Scholastic Anatomy", period: "c. 900 – 1363", universalEra: "medieval" },
      { id: "bio-renaissance-microscopy", label: "Anatomical Renaissance, Circulation & Microscopy", period: "1527 – 1690", universalEra: "renaissance-reformation" },
      { id: "bio-enlightenment-naturalist", label: "Taxonomy, Vaccination & Deep Natural History", period: "1735 – 1835", universalEra: "revolution-idealism" },
      { id: "bio-nineteenth-century", label: "Cell Theory, Germ Theory & Darwinian Evolution", period: "1838 – 1899", universalEra: "radical-19c" },
      { id: "bio-early-mid-20c", label: "Antibiotics, Modern Synthesis & Molecular Biology", period: "1908 – 1973", universalEra: "twentieth-century" },
      { id: "bio-genomics-biotech", label: "Three Domains, Genomics & Programmable Life", period: "1975 – Present", universalEra: "later" },
    ],
    corePath: [
      "bio-huangdi-neijing",
      "bio-hippocrates",
      "bio-aristotle",
      "bio-galen",
      "bio-ibn-sina",
      "bio-ibn-al-nafis",
      "bio-vesalius",
      "bio-harvey",
      "bio-hooke",
      "bio-linnaeus",
      "bio-cell-theory",
      "bio-darwin-wallace",
      "bio-mendel",
      "bio-pasteur",
      "bio-penicillin",
      "bio-modern-synthesis",
      "bio-dna-helix",
      "bio-carson",
      "bio-human-genome",
      "bio-crispr",
    ],
    books: [
      // === ERA 1: ANCIENT HEALING, HUMORS & NATURAL HISTORY (9) ===
      {
        id: "bio-egyptian-papyri",
        title: "The Edwin Smith & Ebers Papyri",
        author: "Ancient Egyptian Physicians",
        year: "c. 1550 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "anatomy-medicine",
        tagline: "Separates rational trauma surgery—examination, diagnosis, and prognosis—from ritual incantations while cataloging over 700 remedies.",
        summary:
          "Copied from Old Kingdom sources, the Edwin Smith Papyrus classifies 48 head and spinal injuries by whether they can be treated, contended with, or not treated, while the Ebers Papyrus compiles botanical and mineral pharmacology.",
        repliesTo: [],
      },
      {
        id: "bio-huangdi-neijing",
        title: "Huangdi Neijing (The Yellow Emperor's Inner Canon)",
        author: "Warring States & Han Medical Compilers",
        year: "c. 300–100 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "global-healing",
        tagline: "Founds classical Chinese medicine around yin-yang balance, five phases, qi circulation, and meridian diagnosis.",
        summary:
          "Structured as dialogues between the Yellow Emperor and his minister Qi Bo, the Suwen and Lingshu interpret health as dynamic resonance between bodily organs, seasons, lifestyle, and acupuncture meridians.",
        repliesTo: [],
      },
      {
        id: "bio-charaka-sushruta",
        title: "Charaka Samhita & Sushruta Samhita",
        author: "Charaka, Sushruta & the Atreya Tradition",
        year: "c. 400 BC – 100 AD",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "global-healing",
        tagline: "Codifies Ayurvedic tridosha physiology alongside cataract couching, reconstructive rhinoplasty, and 120 surgical instruments.",
        summary:
          "Together, the Charaka Samhita (internal medicine, diet, and balancing vata, pitta, and kapha) and Sushruta Samhita (anatomy, dissection, and plastic surgery) anchor South Asia's classical medical science.",
        repliesTo: [],
      },
      {
        id: "bio-hippocrates",
        title: "The Hippocratic Corpus (Airs, Waters, Places & Epidemics)",
        author: "Hippocrates of Kos & the Hippocratic School",
        year: "c. 430–380 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "anatomy-medicine",
        tagline: "Rejects divine wrath as the cause of epilepsy and grounds clinical medicine in bedside observation, environmental influence, and the four humors.",
        summary:
          "By tracking fevers day by day, correlating disease with climate and water, and articulating medical ethics in the Oath, the Hippocratic authors turned healing into a naturalistic craft.",
        repliesTo: [
          {
            id: "bio-egyptian-papyri",
            note: "Expands systematic clinical prognosis into a full naturalistic theory of humoral balance and environmental causation.",
          },
        ],
      },
      {
        id: "bio-aristotle",
        title: "History of Animals & Parts of Animals",
        author: "Aristotle of Stagira",
        year: "c. 343–330 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "evolution-taxonomy",
        tagline: "Founds comparative zoology by dissecting over 500 species and ordering life along a graded Scala Naturae.",
        summary:
          "Conducting fieldwork around Lesbos, Aristotle documented cephalopod reproduction, placental sharks, and chick embryology while explaining anatomical form through functional purpose.",
        repliesTo: [
          {
            id: "bio-hippocrates",
            note: "Applies empirical naturalism beyond human disease to systematic comparative animal anatomy and embryology.",
          },
        ],
      },
      {
        id: "bio-theophrastus",
        title: "Enquiry into Plants (Historia Plantarum)",
        author: "Theophrastus of Eresos",
        year: "c. 300 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "evolution-taxonomy",
        tagline: "Establishes scientific botany by classifying over 500 plants by growth form, leaf structure, propagation, and habitat.",
        summary:
          "Inheriting Aristotle's Lyceum, Theophrastus distinguished monocotyledonous from dicotyledonous germination and described plant pollination, ecology, and medicinal uses.",
        repliesTo: [
          {
            id: "bio-aristotle",
            note: "Extends Aristotle's comparative empirical method from the animal kingdom to systematic botany.",
          },
        ],
      },
      {
        id: "bio-herophilus-erasistratus",
        title: "Alexandrian Anatomical Treatises (Fragments)",
        author: "Herophilus of Chalcedon & Erasistratus of Ceos",
        year: "c. 280–250 BC",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "anatomy-medicine",
        tagline: "Pioneers systematic human dissection in Ptolemaic Alexandria—distinguishing sensory from motor nerves, arteries from veins, and brain ventricles.",
        summary:
          "Overturning the taboo against opening human bodies, Herophilus measured pulse rates with a water clock and located intellect in the brain, while Erasistratus traced heart valves as one-way gates.",
        repliesTo: [
          {
            id: "bio-aristotle",
            note: "Replaces Aristotle's cardiocentric theory and animal-only dissections with direct human neuroanatomy.",
          },
        ],
      },
      {
        id: "bio-dioscorides",
        title: "De Materia Medica",
        author: "Pedanius Dioscorides",
        year: "c. 65 AD",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "anatomy-medicine",
        tagline: "Catalogs roughly 600 medicinal plants, minerals, and animal products across five books—serving as the standard pharmacopoeia for 1,500 years.",
        summary:
          "Serving as a Roman military physician, Dioscorides organized remedies by physiological action rather than alphabet, stressing firsthand botanical identification and preparation.",
        repliesTo: [
          {
            id: "bio-theophrastus",
            note: "Converts Theophrastus's descriptive botany into an empirical pharmacological handbook for clinical practice.",
          },
        ],
      },
      {
        id: "bio-galen",
        title: "On Anatomical Procedures & On the Usefulness of the Parts",
        author: "Galen of Pergamon",
        year: "c. 165–195 AD",
        era: "bio-ancient-roots",
        universalEra: "antiquity-roots",
        tradition: "anatomy-medicine",
        tagline: "Synthesizes Hippocratic humors, animal dissection, and teleological physiology into the dominant medical orthodoxy of Europe and Islam for 1,400 years.",
        summary:
          "Through public experiments severing spinal cords and laryngeal nerves in pigs and macaques, Galen proved the brain controls speech and motion, though his reliance on animal anatomy introduced lasting human errors.",
        repliesTo: [
          {
            id: "bio-hippocrates",
            note: "Elevates the four Hippocratic humors into an exhaustive physiological and temperamental doctrine.",
          },
          {
            id: "bio-herophilus-erasistratus",
            note: "Adopts Alexandrian nerve and valve discoveries while asserting blood flows through invisible septal pores.",
          },
        ],
      },

      // === ERA 2: ISLAMIC CANON, ASIAN FORENSICS & SCHOLASTIC ANATOMY (6) ===
      {
        id: "bio-sun-simiao",
        title: "Essential Formulas Worth a Thousand Gold (Beiji qianjin yaofang, 備急千金要方)",
        author: "Sun Simiao",
        year: "652",
        era: "bio-medieval-canon",
        universalEra: "early-medieval",
        tradition: "global-healing",
        tagline: "A human life is worth more than a thousand pieces of gold, and a doctor must treat rich and poor alike.",
        summary: "Sun collected thousands of prescriptions and placed the diseases of women and children first. His chapter on the sincerity of great physicians is often called the Chinese counterpart of the Hippocratic oath.",
        repliesTo: [
          {
            id: "bio-huangdi-neijing",
            note: "Requires physicians to master the Inner Classic and orders its theory for daily practice.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Zhang Zhongjing's Treatise on Cold Damage",
          "Buddhist and Daoist ethics"
        ]
      },
      {
        id: "bio-hunayn",
        title: "Ten Treatises on the Eye & the Arabic Galen",
        author: "Ḥunayn ibn Isḥāq",
        year: "c. 840 – 873",
        era: "bio-medieval-canon",
        universalEra: "early-medieval",
        tradition: "global-healing",
        tagline: "A Christian physician in Baghdad compares manuscripts, translates Galen and writes the first ordered textbook on the eye.",
        summary: "Ḥunayn listed 129 works of Galen and said which he had translated and from what manuscripts. His Questions on Medicine, known in Latin under the name Johannitius, opened the medical course in Europe.",
        repliesTo: [
          {
            id: "bio-galen",
            note: "Translates Galen into Syriac and Arabic and builds his account of the eye on Galen's anatomy.",
            cross: true
          },
          {
            id: "bio-hippocrates",
            note: "Translates Hippocratic texts together with Galen's commentaries.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The medical school of Gondishapur"
        ]
      },
      {
        id: "bio-al-jahiz",
        title: "The Book of Animals (Kitāb al-Ḥayawān)",
        author: "al-Jāḥiẓ",
        year: "c. 847 – 867",
        era: "bio-medieval-canon",
        universalEra: "early-medieval",
        tradition: "evolution-taxonomy",
        tagline: "Seven volumes on animals, food chains and habits, with jokes, poems and theology in between.",
        summary: "Al-Jāḥiẓ watched animals, tested reports and described how creatures prey on one another. Modern claims that he foresaw natural selection are disputed; his aim was to show the wisdom of the creator.",
        repliesTo: [
          {
            id: "bio-aristotle",
            note: "Uses the Arabic Aristotle on animals often and corrects him from observation and from Bedouin knowledge.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Arabic poetry and Muʿtazilite theology"
        ]
      },
      {
        id: "bio-al-razi",
        title: "Kitab al-Hawi & Treatise on Smallpox and Measles",
        author: "Abu Bakr Muhammad ibn Zakariya al-Razi (Rhazes)",
        year: "c. 910",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "global-healing",
        tagline: "Distinguishes smallpox from measles clinically for the first time and tests treatments with controlled hospital comparison groups.",
        summary:
          "Chief physician of Baghdad's hospitals, al-Razi recorded candid case histories and explicitly challenged Galenic authority in his Doubts About Galen whenever clinical observation contradicted ancient texts.",
        repliesTo: [
          {
            id: "bio-galen",
            note: "Critiques Galenic dogma through bedside observation, controlled bleeding trials, and differential diagnosis.",
          },
        ],
      },
      {
        id: "bio-ibn-sina",
        title: "The Canon of Medicine (Al-Qanun fi al-Tibb)",
        author: "Ibn Sina (Avicenna)",
        year: "1025",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "anatomy-medicine",
        tagline: "Unifies Greco-Roman and Islamic medicine into five encyclopedic volumes featuring seven strict rules for testing drug efficacy.",
        summary:
          "Translated into Latin in the twelfth century, the Canon recognized airborne contagion, quarantine, and psychosomatic illness, becoming the core medical curriculum from Baghdad to Padua.",
        repliesTo: [
          {
            id: "bio-hunayn",
            note: "The Arabic Galen on which Avicenna worked came largely from Ḥunayn's circle."
          },
          {
            id: "bio-galen",
            note: "Organizes Galenic physiology and Aristotelian natural philosophy into a rigorous scholastic synthesis.",
          },
          {
            id: "bio-al-razi",
            note: "Systematizes clinical pharmacology and hospital-tested therapeutics into a single authoritative reference.",
          },
        ],
      },
      {
        id: "bio-trotula-hildegard",
        title: "The Trotula & Physica (Liber Simplicis Medicinae)",
        author: "Trotula of Salerno & Hildegard of Bingen",
        year: "c. 1150",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "anatomy-medicine",
        tagline: "Brings women's medicine, obstetrics, and monastic herbal empiricism into medieval European medical literature.",
        summary:
          "The Salernitan Trotula treatises addressed gynecology and childbirth directly from female clinical practice, while Hildegard's Physica documented central European herbs, stones, and humoral therapies.",
        repliesTo: [
          {
            id: "bio-ibn-sina",
            note: "Adapts Arabic-Galenic humoral theory translated at Salerno to practical obstetrics and European botanical pharmacy.",
          },
        ],
      },
      {
        id: "bio-song-ci",
        title: "Collected Cases of Injustice Rectified (Xiyuan Jilu)",
        author: "Song Ci",
        year: "1247",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "global-healing",
        tagline: "Creates the world's first systematic manual of forensic medicine—using entomology, postmortem examination, and wound analysis in criminal law.",
        summary:
          "Serving as a Song Dynasty judicial commissioner, Song Ci explained how to distinguish drowning from postmortem submersion, strangulation from suicide, and even used blowflies on sickles to identify a murder weapon.",
        repliesTo: [
          {
            id: "bio-huangdi-neijing",
            note: "Applies classical Chinese anatomical and physiological knowledge to empirical autopsy and legal investigation.",
          },
        ],
      },
      {
        id: "bio-ibn-al-nafis",
        title: "Commentary on Anatomy in Avicenna's Canon",
        author: "Ibn al-Nafis",
        year: "1242",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "global-healing",
        tagline: "Discovers the pulmonary circulation of blood—demonstrating that blood travels from the right ventricle through the lungs to the left ventricle.",
        summary:
          "Examining the solid muscular septum of the heart, Ibn al-Nafis rejected Galen's invisible cardiac pores and deduced that venous blood is aerated in the lungs before returning to the heart.",
        repliesTo: [
          {
            id: "bio-galen",
            note: "Overturns Galen's core cardiovascular claim that blood seeps directly across the heart's septum.",
          },
          {
            id: "bio-ibn-sina",
            note: "Uses a line-by-line anatomical commentary on the Canon to correct Avicenna's Galenic heart physiology.",
          },
        ],
      },
      {
        id: "bio-mondino",
        title: "Anothomia Mundini",
        author: "Mondino de Luzzi",
        year: "1316",
        era: "bio-medieval-canon",
        universalEra: "medieval",
        tradition: "anatomy-medicine",
        tagline: "Revives public human dissection in European medical faculties with the first practical medieval dissection manual.",
        summary:
          "Teaching in Bologna, Mondino sequenced dissection from perishable abdominal viscera to thorax and head, inaugurating institutional anatomical instruction even as readings stayed anchored to Galen and Avicenna.",
        repliesTo: [
          {
            id: "bio-ibn-sina",
            note: "Translates the anatomical sections of Avicenna's Canon into a step-by-step university dissection protocol.",
          },
        ],
      },

      // === ERA 3: ANATOMICAL RENAISSANCE, CIRCULATION & MICROSCOPY (10) ===
      {
        id: "bio-paracelsus",
        title: "Opus Paramirum & Seven Defenses",
        author: "Paracelsus (Theophrastus von Hohenheim)",
        year: "1531–1538",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "anatomy-medicine",
        tagline: "Burns Galenic textbooks in public and pioneers chemical medicine (iatrochemistry)—declaring that dosage alone distinguishes remedy from poison.",
        summary:
          "Arguing that diseases are specific external entities rather than humoral imbalances, Paracelsus introduced targeted mineral compounds like mercury and antimony and studied occupational miners' lung disease.",
        repliesTo: [
          {
            id: "bio-galen",
            note: "Breaks with 1,300 years of herbal-humoral Galenic orthodoxy in favor of targeted chemical therapeutics.",
          },
        ],
      },
      {
        id: "bio-vesalius",
        title: "De Humani Corporis Fabrica",
        author: "Andreas Vesalius",
        year: "1543",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "anatomy-medicine",
        tagline: "Corrects over 200 Galenic errors through hands-on human dissection and breathtaking woodcut plates—rebuilding anatomy on direct observation.",
        summary:
          "Stepping down from the professorial lectern to wield the scalpel himself in Padua, Vesalius showed that Galen had described dogs, pigs, and apes rather than human bones, muscles, and blood vessels.",
        repliesTo: [
          {
            id: "bio-galen",
            note: "Proves Galen's anatomy relied on animal dissections and lacked the supposed human rete mirabile and septal pores.",
          },
          {
            id: "bio-mondino",
            note: "Replaces Mondino's text-bound demonstrations with direct anatomical correction and visual atlas precision.",
          },
        ],
      },
      {
        id: "bio-pare",
        title: "Method of Treating Wounds & Oeuvres",
        author: "Ambroise Paré",
        year: "1545–1575",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "anatomy-medicine",
        tagline: "Transforms barber-surgery into empirical clinical art—replacing boiling oil cauterization with soothing dressings and silk arterial ligatures.",
        summary:
          "After running out of boiling oil during a siege and seeing untreated soldiers heal far better, Paré championed gentle wound care, prosthetic limbs, and Vesalian anatomy for surgeons.",
        repliesTo: [
          {
            id: "bio-vesalius",
            note: "Brings Vesalius's accurate human anatomy directly onto the battlefield and into surgical practice.",
          },
        ],
      },
      {
        id: "bio-li-shizhen",
        title: "Bencao Gangmu (Compendium of Materia Medica)",
        author: "Li Shizhen",
        year: "1578",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "global-healing",
        tagline: "Classifies 1,892 medicinal substances across 16 divisions from 'water to man'—surpassing all prior pharmacopoeias in empirical rigor.",
        summary:
          "Spending 27 years traveling and verifying remedies firsthand, Li Shizhen corrected centuries of Ming herbal errors, described distillation and variolation precursors, and ordered nature systematically.",
        repliesTo: [
          {
            id: "bio-huangdi-neijing",
            note: "Synthesizes classical Chinese medical theory with rigorous Ming-era botanical and mineral verification.",
          },
          {
            id: "bio-dioscorides",
            note: "Creates an East Asian counterpart to De Materia Medica that classifies nearly triple the number of drugs.",
          },
        ],
      },
      {
        id: "bio-heo-jun",
        title: "Donguibogam (Mirror of Eastern Medicine, 東醫寶鑑)",
        author: "Heo Jun",
        year: "1610 – 1613",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "global-healing",
        tagline: "After a ruinous war, the king orders a medical book that ordinary Koreans can use.",
        summary: "Heo Jun arranged the medicine of China and Korea by parts of the body, put prevention first, and gave the local names of Korean plants. It was reprinted in China and Japan and is on UNESCO's Memory of the World register.",
        repliesTo: [
          {
            id: "bio-li-shizhen",
            kind: "parallel",
            note: "Both compile East Asian medicine at the end of the sixteenth century; Heo relied chiefly on earlier Chinese works."
          },
          {
            id: "bio-huangdi-neijing",
            note: "Quotes the Inner Classic throughout and opens with its care of the inner body before the cure of disease.",
            cross: true
          },
          {
            id: "bio-sun-simiao",
            note: "Collects prescriptions from Sun Simiao's Thousand Gold formulas among its many named sources.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The Korean collection of local prescriptions Hyangyak jipseongbang (1433)"
        ]
      },
      {
        id: "bio-harvey",
        title: "De Motu Cordis (On the Motion of the Heart and Blood)",
        author: "William Harvey",
        year: "1628",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "anatomy-medicine",
        tagline: "Proves the heart acts as a muscular pump driving blood in a closed, continuous systemic circuit.",
        summary:
          "Calculating that the heart pumps far more blood per hour than food could ever manufacture, and demonstrating venous one-way valves with arm tourniquets, Harvey founded quantitative experimental physiology.",
        repliesTo: [
          {
            id: "bio-ibn-al-nafis",
            note: "Extends pulmonary circulation into a unified closed systemic loop driven by ventricular contraction.",
          },
          {
            id: "bio-vesalius",
            note: "Moves Paduan structural anatomy into dynamic functional physiology.",
          },
        ],
      },
      {
        id: "bio-hooke",
        title: "Micrographia",
        author: "Robert Hooke",
        year: "1665",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "cell-microbiology",
        tagline: "Opens the microscopic world with copperplate engravings of fleas and cork pores—coining the word 'cell' in biology.",
        summary:
          "Using an illuminated compound microscope for the Royal Society, Hooke revealed compound insect eyes, fungal spores, and the honeycombed compartments of cork tissue.",
        repliesTo: [
          {
            id: "bio-vesalius",
            note: "Pushes anatomical visualization past naked-eye dissection into cellular micro-architecture.",
          },
        ],
      },
      {
        id: "bio-redi",
        title: "Experiments on the Generation of Insects",
        author: "Francesco Redi",
        year: "1668",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "cell-microbiology",
        tagline: "Disproves spontaneous generation of macroscopic organisms through controlled open, sealed, and gauze-covered meat jars.",
        summary:
          "Demonstrating that maggots appear only where adult flies can lay eggs, Redi established one of biology's earliest controlled experimental designs.",
        repliesTo: [
          {
            id: "bio-aristotle",
            note: "Refutes Aristotle's long-standing doctrine that insects arise spontaneously from decaying matter.",
          },
        ],
      },
      {
        id: "bio-malpighi",
        title: "De Pulmonibus & Anatome Plantarum",
        author: "Marcello Malpighi",
        year: "1661–1675",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "cell-microbiology",
        tagline: "Discovers microscopic capillaries in frog lungs—completing Harvey's blood circuit—while pioneering plant histology and embryology.",
        summary:
          "Observing red blood cells squeezing through tiny vessels linking arteries to veins, Malpighi also identified kidney glomeruli, insect tracheae, and plant stomata.",
        repliesTo: [
          {
            id: "bio-harvey",
            note: "Supplies the physical capillary bridge required to close Harvey's systemic circulation.",
          },
          {
            id: "bio-hooke",
            note: "Turns microscopy into systematic comparative histology across plants, insects, and vertebrate organs.",
          },
        ],
      },
      {
        id: "bio-leeuwenhoek",
        title: "Letters on Animalcules to the Royal Society",
        author: "Antonie van Leeuwenhoek",
        year: "1674–1683",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "cell-microbiology",
        tagline: "Discovers bacteria, protozoa, red blood cells, and spermatozoa using hand-ground single-lens microscopes—founding microbiology.",
        summary:
          "Inspecting pond water, pepper infusions, and his own dental plaque, the Delft draper achieved magnifications near 300x and unveiled an entire invisible biosphere.",
        repliesTo: [
          {
            id: "bio-hooke",
            note: "Surpasses Hooke's compound optics with tiny bead lenses capable of resolving single-celled bacteria.",
          },
        ],
      },
      {
        id: "bio-ray",
        title: "Historia Plantarum & Methodus Plantarum Nova",
        author: "John Ray",
        year: "1682–1686",
        era: "bio-renaissance-microscopy",
        universalEra: "renaissance-reformation",
        tradition: "evolution-taxonomy",
        tagline: "Defines biological species by true-breeding descent and classifies over 18,000 plants into monocots and dicots.",
        summary:
          "Moving beyond herbal utility, Ray built a natural system based on shared anatomical features of seeds, flowers, and fruits, laying the groundwork for modern systematics.",
        repliesTo: [
          {
            id: "bio-theophrastus",
            note: "Replaces ancient growth-habit groupings with a rigorous reproductive definition of biological species.",
          },
        ],
      },

      // === ERA 4: TAXONOMY, VACCINATION & DEEP NATURAL HISTORY (8) ===
      {
        id: "bio-linnaeus",
        title: "Systema Naturae",
        author: "Carl Linnaeus",
        year: "1735–1758",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "evolution-taxonomy",
        tagline: "Institutes nested taxonomic ranks (kingdom to species) and universal Latin binomial nomenclature—placing Homo sapiens inside Primates.",
        summary:
          "From an initial 12-page folio to the landmark tenth edition, Linnaeus gave biologists worldwide a shared naming system that later proved compatible with evolutionary trees.",
        repliesTo: [
          {
            id: "bio-ray",
            note: "Standardizes Ray's natural species concept into universal two-part Latin binomials and sexual plant taxonomy.",
          },
        ],
      },
      {
        id: "bio-buffon",
        title: "Histoire Naturelle, Générale et Particulière",
        author: "Georges-Louis Leclerc, Comte de Buffon",
        year: "1749–1788",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "evolution-taxonomy",
        tagline: "Proposes that Earth is far older than biblical chronology and that distinct continents generate distinct faunas that degenerate or adapt over time.",
        summary:
          "Directing the Jardin du Roi in Paris, Buffon defined species by fertile interbreeding, formulated Buffon's Law of regional biogeography, and estimated Earth's age from cooling iron spheres.",
        repliesTo: [
          {
            id: "bio-linnaeus",
            note: "Rejects Linnaean artificial classification as rigid and introduces historical flux and biogeographic variation.",
          },
        ],
      },
      {
        id: "bio-lind",
        title: "A Treatise of the Scurvy",
        author: "James Lind",
        year: "1753",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "anatomy-medicine",
        tagline: "Conducts a landmark controlled clinical trial aboard HMS Salisbury—proving oranges and lemons rapidly cure scurvy.",
        summary:
          "Dividing twelve scorbutic sailors into six pairs receiving identical basic rations plus different supplements, Lind demonstrated systematic comparative trial methodology.",
        repliesTo: [
          {
            id: "bio-al-razi",
            note: "Formalizes medieval comparative clinical observation into a prospective six-arm controlled human trial.",
          },
        ],
      },
      {
        id: "bio-galvani-bichat",
        title: "Commentary on Animal Electricity & General Anatomy",
        author: "Luigi Galvani & Marie François Xavier Bichat",
        year: "1791–1801",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "anatomy-medicine",
        tagline: "Reveals intrinsic bioelectricity in nerves and muscles while founding histology around 21 distinct bodily tissues.",
        summary:
          "Galvani's frog-leg experiments launched electrophysiology, while Bichat shifted pathology from whole organs to specific tissue membranes through hundreds of Parisian autopsies.",
        repliesTo: [
          {
            id: "bio-harvey",
            note: "Supplements Harvey's mechanical hydraulics with electrical nerve signaling and tissue-level pathology.",
          },
        ],
      },
      {
        id: "bio-humboldt",
        title: "Essay on the Geography of Plants",
        author: "Alexander von Humboldt",
        year: "1807",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "ecology-conservation",
        tagline: "Visualizes Mount Chimborazo's vegetation belts alongside temperature, pressure, and altitude—founding plant biogeography and Earth-system ecology.",
        summary:
          "Mapping how climate shapes analogous plant communities across continents, Humboldt conceived nature as an interconnected living web vulnerable to human deforestation.",
        repliesTo: [
          {
            id: "bio-linnaeus",
            note: "Transforms static museum taxonomy into quantitative spatial mapping of living communities across climates.",
          },
        ],
      },
      {
        id: "bio-lamarck",
        title: "Philosophie Zoologique",
        author: "Jean-Baptiste Lamarck",
        year: "1809",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "evolution-taxonomy",
        tagline: "Advances the first full-scale evolutionary theory—arguing species transform over vast time through adaptation and inheritance of acquired traits.",
        summary:
          "Coined 'biologie' independently alongside Treviranus, Lamarck broke with species fixity by proposing that changing environments drive anatomical modification across generations.",
        repliesTo: [
          {
            id: "bio-buffon",
            note: "Turns Buffon's hints of species degeneration into a comprehensive evolutionary mechanism of organismal change.",
          },
        ],
      },
      {
        id: "bio-cuvier",
        title: "Researches on Fossil Bones & The Animal Kingdom",
        author: "Georges Cuvier",
        year: "1812–1817",
        era: "bio-enlightenment-naturalist",
        universalEra: "revolution-idealism",
        tradition: "evolution-taxonomy",
        tagline: "Proves biological extinction is real from fossil mammoths and divides animals into four irreducible anatomical plans.",
        summary:
          "Applying the principle of correlation of parts to reconstruct extinct beasts from single bones, Cuvier founded vertebrate paleontology while fiercely opposing Lamarckian transmutation.",
        repliesTo: [
          {
            id: "bio-aristotle",
            note: "Replaces the single linear Scala Naturae with four distinct anatomical embranchements.",
          },
          {
            id: "bio-lamarck",
            note: "Uses functional integration and abrupt fossil turnovers to argue against gradual species transformation.",
          },
        ],
      },

      // === ERA 5: CELL THEORY, GERM THEORY & DARWINIAN EVOLUTION (13) ===
      {
        id: "bio-cell-theory",
        title: "Microscopic Investigations & Cellular Pathology",
        author: "Matthias Schleiden, Theodor Schwann & Rudolf Virchow",
        year: "1838–1858",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "cell-microbiology",
        tagline: "Unifies all plants, animals, and diseases under Cell Theory: every living organism is built of cells, and every cell arises from a preexisting cell.",
        summary:
          "Schleiden and Schwann proved plants and animals share cellular organization, while Virchow's 'omnis cellula e cellula' eliminated spontaneous blastema formation and grounded pathology in cellular dysfunction.",
        repliesTo: [
          {
            id: "bio-hooke",
            note: "Elevates Hooke's passive cork chambers into the universal living, dividing unit of all organisms.",
          },
          {
            id: "bio-galvani-bichat",
            note: "Resolves Bichat's 21 tissues down to cellular divisions and cellular disease mechanisms.",
          },
        ],
      },
      {
        id: "bio-darwin-wallace",
        title: "On the Origin of Species & The Ternate Essay",
        author: "Charles Darwin & Alfred Russel Wallace",
        year: "1858–1859",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "evolution-taxonomy",
        tagline: "Establishes common descent and natural selection as the engine of biological adaptation, speciation, and the branching tree of life.",
        summary:
          "Drawing independently on island biogeography, Malthusian population pressure, artificial breeding, and fossil records, Darwin and Wallace explained complex design without supernatural intervention.",
        repliesTo: [
          {
            id: "bio-linnaeus",
            note: "Reinterprets Linnaeus's nested hierarchy as a literal branching tree of common descent.",
          },
          {
            id: "bio-humboldt",
            note: "Explains Humboldtian geographic patterns and island endemism through dispersal and local selection.",
          },
          {
            id: "bio-lamarck",
            note: "Replaces internal adaptive striving with variation, differential survival, and branching common ancestry.",
          },
          {
            id: "bio-cuvier",
            note: "Reinterprets Cuvier's fossil extinctions and anatomical homologies as evolutionary lineages.",
          },
        ],
      },
      {
        id: "bio-claude-bernard",
        title: "An Introduction to the Study of Experimental Medicine",
        author: "Claude Bernard",
        year: "1865",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "anatomy-medicine",
        tagline: "Formulates the constancy of the 'milieu intérieur' (internal environment) and codifies hypothesis-driven physiological experimentation.",
        summary:
          "Discovering liver glycogen synthesis and vasomotor nerve regulation, Bernard argued that living organisms maintain stable internal conditions—later termed homeostasis—against external flux.",
        repliesTo: [
          {
            id: "bio-galvani-bichat",
            note: "Moves beyond descriptive tissue anatomy to dynamic experimental physiology and internal self-regulation.",
          },
        ],
      },
      {
        id: "bio-mendel",
        title: "Experiments on Plant Hybridization",
        author: "Gregor Mendel",
        year: "1866",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "genetics-biotech",
        tagline: "Discovers the laws of segregation and independent assortment across 28,000 pea plants—proving heredity is particulate, not blended.",
        summary:
          "Working quietly in Brno, Mendel quantified dominant and recessive ratios across generations, providing the mathematical rules of inheritance that Darwinism lacked.",
        repliesTo: [
          {
            id: "bio-darwin-wallace",
            note: "Supplies the discrete hereditary mechanism needed to preserve variation against blending inheritance.",
          },
        ],
      },
      {
        id: "bio-haeckel",
        title: "Generelle Morphologie der Organismen",
        author: "Ernst Haeckel",
        year: "1866",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "ecology-conservation",
        tagline: "Coins 'ecology' (Ökologie) for the economy of nature and draws the first sweeping phylogenetic trees of life.",
        summary:
          "Synthesizing Darwinian evolution with Humboldtian environmental science, Haeckel defined ecology as the study of organisms' total relations with organic and inorganic surroundings.",
        repliesTo: [
          {
            id: "bio-humboldt",
            note: "Formalizes Humboldt's holistic web of organisms and environment as a distinct biological discipline.",
          },
          {
            id: "bio-darwin-wallace",
            note: "Translates Darwin's 'struggle for existence' into ecological interdependence and branching phylogeny.",
          },
        ],
      },
      {
        id: "bio-pasteur",
        title: "Memoir on Fermentation & Germ Theory of Disease",
        author: "Louis Pasteur",
        year: "1861–1885",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "cell-microbiology",
        tagline: "Disproves microbial spontaneous generation with swan-neck flasks and proves specific microbes cause fermentation, spoilage, and infectious disease.",
        summary:
          "Extending microbial science from wine and silkworms to anthrax and human rabies, Pasteur demonstrated that weakened pathogens could serve as laboratory-engineered vaccines.",
        repliesTo: [
          {
            id: "bio-redi",
            note: "Completes Redi's refutation of spontaneous generation at the microscopic level.",
          },
          {
            id: "bio-leeuwenhoek",
            note: "Transforms Leeuwenhoek's curiosity-cabinet 'animalcules' into the causal agents of chemistry and pathology.",
          },
        ],
      },
      {
        id: "bio-lister",
        title: "On the Antiseptic Principle in the Practice of Surgery",
        author: "Joseph Lister",
        year: "1867",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "anatomy-medicine",
        tagline: "Introduces carbolic acid antisepsis for wounds, instruments, and surgical wards—dramatically slashing fatal hospital gangrene.",
        summary:
          "Reading Pasteur's fermentation papers in Glasgow, Lister reasoned that airborne microbes caused wound putrefaction and created chemical barriers that made major surgery survivable.",
        repliesTo: [
          {
            id: "bio-pasteur",
            note: "Translates Pasteur's germ theory directly into sterile surgical technique and hospital antisepsis.",
          },
        ],
      },
      {
        id: "bio-koch",
        title: "The Etiology of Anthrax & Tuberculosis",
        author: "Robert Koch",
        year: "1876–1882",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "cell-microbiology",
        tagline: "Establishes pure-culture agar plating and Koch's postulates—isolating the specific bacilli behind anthrax, tuberculosis, and cholera.",
        summary:
          "Using solid media developed in his Berlin lab with Angelina and Walther Hesse plus Julius Petri, Koch turned medical bacteriology into a reproducible laboratory science.",
        repliesTo: [
          {
            id: "bio-pasteur",
            note: "Codifies strict experimental criteria (Koch's postulates) to prove one microbe causes one specific disease.",
          },
        ],
      },
      {
        id: "bio-metchnikoff-ehrlich",
        title: "Immunity in Infective Diseases & Side-Chain Theory",
        author: "Élie Metchnikoff & Paul Ehrlich",
        year: "1884–1908",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "cell-microbiology",
        tagline: "Founds cellular and humoral immunology—discovering phagocytes, antibody receptors, and Salvarsan, the first targeted antimicrobial 'magic bullet.'",
        summary:
          "Metchnikoff showed white blood cells actively engulf invaders while Ehrlich modeled selective chemical lock-and-key binding, uniting host defense with targeted chemotherapy.",
        repliesTo: [
          {
            id: "bio-pasteur",
            note: "Explains the cellular and molecular mechanisms behind Pasteur's acquired immunity and vaccination.",
          },
          {
            id: "bio-koch",
            note: "Extends Koch's selective bacterial staining into selective antimicrobial drugs that spare host cells.",
          },
        ],
      },
      {
        id: "bio-cajal",
        title: "Texture of the Nervous System of Man and the Vertebrates",
        author: "Santiago Ramón y Cajal",
        year: "1888–1899",
        era: "bio-nineteenth-century",
        universalEra: "radical-19c",
        tradition: "cell-microbiology",
        tagline: "Proves the nervous system consists of discrete, polarized cells communicating across gaps—establishing the Neuron Doctrine.",
        summary:
          "Refining Camillo Golgi's silver stain on embryonic brains, Cajal mapped dendritic spines, growth cones, and unidirectional signal flow, overturning the continuous reticular net theory.",
        repliesTo: [
          {
            id: "bio-cell-theory",
            note: "Extends Cell Theory into the brain, proving neurons are autonomous cellular units rather than a fused syncytium.",
          },
        ],
      },

      // === ERA 6: ANTIBIOTICS, MODERN SYNTHESIS & MOLECULAR BIOLOGY (11) ===
      {
        id: "bio-morgan",
        title: "The Mechanism of Mendelian Heredity",
        author: "Thomas Hunt Morgan, Alfred Sturtevant & Nettie Stevens",
        year: "1910–1915",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "genetics-biotech",
        tagline: "Proves genes sit in linear order along chromosomes using Drosophila fruit-fly mutants and recombination mapping.",
        summary:
          "Following Stevens's discovery of X/Y sex chromosomes, Morgan's Fly Room showed sex-linked white-eye traits and crossover frequencies reveal physical gene positions.",
        repliesTo: [
          {
            id: "bio-mendel",
            note: "Anchors Mendel's abstract hereditary factors onto physical nuclear chromosomes.",
          },
          {
            id: "bio-cell-theory",
            note: "Unifies cellular cytology of mitosis and meiosis with Mendelian inheritance ratios.",
          },
        ],
      },
      {
        id: "bio-penicillin",
        title: "On the Antibacterial Action of Penicillium & Clinical Purification",
        author: "Alexander Fleming, Howard Florey & Ernst Chain",
        year: "1928–1945",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "anatomy-medicine",
        tagline: "Discovers and mass-produces penicillin—launching the antibiotic era and turning once-fatal bacterial sepsis and pneumonia into curable infections.",
        summary:
          "After Fleming noticed mold lysing staphylococci on a forgotten Petri dish, Florey and Chain's Oxford team purified penicillin and scaled fermentation during World War II.",
        repliesTo: [
          {
            id: "bio-koch",
            note: "Delivers broad-spectrum bactericidal cures for the deadly bacterial pathogens isolated by Koch's school.",
          },
          {
            id: "bio-metchnikoff-ehrlich",
            note: "Realizes Ehrlich's 'magic bullet' ideal using natural microbial chemical warfare.",
          },
        ],
      },
      {
        id: "bio-tansley",
        title: "The Use and Abuse of Vegetational Concepts and Terms",
        author: "Arthur Tansley",
        year: "1935",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "ecology-conservation",
        tagline: "Coins 'ecosystem' to replace mystical 'superorganism' metaphors—treating organisms and physical energy-nutrient fluxes as one coupled system.",
        summary:
          "Challenging Frederic Clements's view of plant communities as quasi-organisms, Tansley forged modern systems ecology, later quantified by Raymond Lindeman's trophic-dynamic energy pyramids.",
        repliesTo: [
          {
            id: "bio-haeckel",
            note: "Sharpens Haeckel's broad ecology into an analytical framework uniting biotic communities and abiotic physics.",
          },
        ],
      },
      {
        id: "bio-modern-synthesis",
        title: "Genetical Theory, Genetics and the Origin of Species & Systematics",
        author: "Ronald Fisher, Theodosius Dobzhansky & Ernst Mayr",
        year: "1930–1942",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "evolution-taxonomy",
        tagline: "Fuses Darwinian selection, Mendelian genetics, population mathematics, and geographic speciation into the Modern Evolutionary Synthesis.",
        summary:
          "Alongside J. B. S. Haldane, Sewall Wright, and George Gaylord Simpson, Fisher, Dobzhansky, and Mayr demonstrated that macroevolutionary patterns arise from allele frequency shifts and reproductive isolation.",
        repliesTo: [
          {
            id: "bio-darwin-wallace",
            note: "Places Darwinian natural selection on a rigorous mathematical and genetic foundation.",
          },
          {
            id: "bio-mendel",
            note: "Reconciles discontinuous Mendelian alleles with continuous adaptive variation in wild populations.",
          },
          {
            id: "bio-morgan",
            note: "Carries chromosomal genetics out of the laboratory into wild populations and speciation theory.",
          },
        ],
      },
      {
        id: "bio-avery",
        title: "Studies on the Chemical Nature of the Transforming Principle",
        author: "Oswald Avery, Colin MacLeod & Maclyn McCarty",
        year: "1944",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "genetics-biotech",
        tagline: "Proves DNA—not protein—is the chemical carrier of heritable genetic information in pneumococcal bacteria.",
        summary:
          "Systematically destroying proteins, RNA, lipids, and carbohydrates with enzymes, Avery's Rockefeller team showed only deoxyribonuclease stopped non-virulent bacteria from transforming into virulent strains.",
        repliesTo: [
          {
            id: "bio-morgan",
            note: "Identifies which chemical component of Morgan's chromosomes actually encodes hereditary traits.",
          },
        ],
      },
      {
        id: "bio-leopold",
        title: "A Sand County Almanac",
        author: "Aldo Leopold",
        year: "1949",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "ecology-conservation",
        tagline: "Articulates the Land Ethic—expanding moral community to soils, waters, plants, and animals based on ecological interdependence.",
        summary:
          "Drawing on decades of forestry and wildlife restoration in Wisconsin, Leopold famously warned that 'to keep every cog and wheel is the first precaution of intelligent tinkering.'",
        repliesTo: [
          {
            id: "bio-tansley",
            note: "Translates Tansley's trophic ecosystem science into environmental ethics and conservation management.",
          },
        ],
      },
      {
        id: "bio-dna-helix",
        title: "Molecular Structure of Nucleic Acids (DNA Double Helix)",
        author: "Rosalind Franklin, James Watson, Francis Crick & Maurice Wilkins",
        year: "1953",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "genetics-biotech",
        tagline: "Decodes DNA's antiparallel double helix and complementary A-T / G-C base pairing—revealing the physical copying mechanism of heredity.",
        summary:
          "Combining Franklin's X-ray diffraction Photo 51 and hydration measurements with Chargaff's base ratios and stereochemical modeling, the 1953 Nature papers inaugurated molecular biology.",
        repliesTo: [
          {
            id: "bio-modern-synthesis",
            note: "Identifies the physical molecular substrate behind abstract Mendelian-Darwinian genes.",
          },
          {
            id: "bio-avery",
            note: "Explains the three-dimensional structure that enables Avery's DNA molecule to store and replicate genetic code.",
          },
        ],
      },
      {
        id: "bio-jacob-monod",
        title: "Genetic Regulatory Mechanisms in the Synthesis of Proteins",
        author: "François Jacob & Jacques Monod",
        year: "1961",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "genetics-biotech",
        tagline: "Formulates the operon model and messenger RNA—showing cells dynamically switch genes on and off in response to environmental signals.",
        summary:
          "Investigating how E. coli adapts to lactose, Jacob and Monod discovered repressor proteins and operator sites, explaining how identical genomes produce different cellular states.",
        repliesTo: [
          {
            id: "bio-dna-helix",
            note: "Moves from static DNA replication to the dynamic regulatory logic linking genes to protein synthesis.",
          },
        ],
      },
      {
        id: "bio-carson",
        title: "Silent Spring",
        author: "Rachel Carson",
        year: "1962",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "ecology-conservation",
        tagline: "Exposes bioaccumulation of synthetic pesticides like DDT through food chains—catalyzing environmental toxicology and modern ecological politics.",
        summary:
          "Synthesizing ornithological, toxicological, and agricultural evidence, Carson demonstrated that indiscriminate chemical spraying ravages ecosystems and human health alike.",
        repliesTo: [
          {
            id: "bio-leopold",
            note: "Demonstrates the real-world consequences of violating Leopold's land ethic with industrial biocides.",
          },
        ],
      },
      {
        id: "bio-macarthur-wilson",
        title: "The Theory of Island Biogeography",
        author: "Robert MacArthur & E. O. Wilson",
        year: "1967",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "ecology-conservation",
        tagline: "Models species diversity on islands as a dynamic equilibrium between immigration and extinction—shaping modern conservation reserve design.",
        summary:
          "Predicting biodiversity from island area and isolation, MacArthur and Wilson turned descriptive natural history into quantitative predictive community ecology.",
        repliesTo: [
          {
            id: "bio-humboldt",
            note: "Formalizes Humboldtian species-area and geographic diversity observations into mathematical equilibrium theory.",
          },
          {
            id: "bio-tansley",
            note: "Applies quantitative systems modeling to biodiversity turnover across fragmented habitats.",
          },
        ],
      },
      {
        id: "bio-margulis",
        title: "On the Origin of Mitosing Cells (Endosymbiotic Theory)",
        author: "Lynn Margulis",
        year: "1967",
        era: "bio-early-mid-20c",
        universalEra: "twentieth-century",
        tradition: "evolution-taxonomy",
        tagline: "Proves mitochondria and chloroplasts originated as free-living bacteria engulfed into permanent symbiosis—powering the rise of complex eukaryotic cells.",
        summary:
          "Initially rejected by fifteen journals, Margulis's symbiogenesis model was later confirmed by organelle DNA sequencing, proving cooperation drives major evolutionary leaps.",
        repliesTo: [
          {
            id: "bio-cell-theory",
            note: "Explains the evolutionary genesis of the eukaryotic cell's specialized internal organelles.",
          },
          {
            id: "bio-modern-synthesis",
            note: "Supplements gradual mutation-selection models with abrupt evolutionary mergers via symbiosis.",
          },
        ],
      },

      // === ERA 7: THREE DOMAINS, GENOMICS & PROGRAMMABLE LIFE (10) ===
      {
        id: "bio-wilson-dawkins",
        title: "Sociobiology & The Selfish Gene",
        author: "E. O. Wilson & Richard Dawkins",
        year: "1975–1976",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "evolution-taxonomy",
        tagline: "Reframes animal sociality and altruism through kin selection and a gene-centered view of natural selection.",
        summary:
          "Building on W. D. Hamilton's inclusive fitness and Robert Trivers's reciprocal altruism, Wilson synthesized animal social behavior while Dawkins popularized organisms as survival vehicles for replicating genes.",
        repliesTo: [
          {
            id: "bio-modern-synthesis",
            note: "Extends Modern Synthesis population genetics to explain cooperative behavior, insect eusociality, and sexual conflict.",
          },
        ],
      },
      {
        id: "bio-woese",
        title: "Phylogenetic Structure of the Prokaryotic Domain (Three Domains)",
        author: "Carl Woese & George Fox",
        year: "1977",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "evolution-taxonomy",
        tagline: "Discovers Archaea via ribosomal RNA sequencing—redrawing the universal tree of life into Bacteria, Archaea, and Eukarya.",
        summary:
          "Using 16S rRNA as a molecular chronometer, Woese shattered the prokaryote-eukaryote dichotomy and revealed an ancient domain of extremophiles distinct from true bacteria.",
        repliesTo: [
          {
            id: "bio-linnaeus",
            note: "Replaces morphology-based kingdoms with a universal molecular phylogeny spanning all cellular life.",
          },
          {
            id: "bio-margulis",
            note: "Supplies the genomic tree showing eukaryotes emerged from an ancient archaeal-bacterial partnership.",
          },
        ],
      },
      {
        id: "bio-sanger",
        title: "DNA Sequencing with Chain-Terminating Inhibitors",
        author: "Frederick Sanger",
        year: "1977",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Invents dideoxy sequencing—enabling scientists to read exact nucleotide letter sequences directly from DNA molecules.",
        summary:
          "Having previously sequenced insulin and RNA, Sanger used chain-terminating nucleotides to read the complete genome of bacteriophage phiX174, launching the genomic information age.",
        repliesTo: [
          {
            id: "bio-dna-helix",
            note: "Turns the chemical base-pairing structure of DNA into a readable digital text.",
          },
        ],
      },
      {
        id: "bio-mullis-pcr",
        title: "Specific Enzymatic Amplification of DNA (PCR)",
        author: "Kary Mullis & Cetus Team",
        year: "1983–1985",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Multiplies a single DNA molecule into billions of copies in hours through thermal cycling and heat-stable Taq polymerase.",
        summary:
          "Harnessing an enzyme from the hot-spring bacterium Thermus aquaticus, PCR revolutionized infectious disease testing, ancient DNA paleogenomics, and criminal forensics.",
        repliesTo: [
          {
            id: "bio-dna-helix",
            note: "Exploits reversible thermal strand separation and primer base-pairing to copy targeted DNA exponentially.",
          },
          {
            id: "bio-sanger",
            note: "Generates abundant clean DNA templates that accelerated sequencing and clinical diagnostics.",
          },
        ],
      },
      {
        id: "bio-human-genome",
        title: "Initial Sequencing and Analysis of the Human Genome",
        author: "International Human Genome Sequencing Consortium & Celera",
        year: "2001–2003",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Maps the three billion base pairs of human DNA—revealing only ~20,000 protein-coding genes and vast regulatory architecture.",
        summary:
          "Completed through public international collaboration alongside Craig Venter's shotgun sequencing push, the Human Genome Project transformed medicine, evolutionary anthropology, and precision oncology.",
        repliesTo: [
          {
            id: "bio-sanger",
            note: "Scales automated capillary Sanger chemistry to assemble an entire mammalian genome.",
          },
          {
            id: "bio-mullis-pcr",
            note: "Depends on PCR amplification and high-throughput robotics to sequence and verify genomic clones.",
          },
        ],
      },
      {
        id: "bio-evodevo-epigenetics",
        title: "Developmental Genetics, Evo-Devo & Epigenetic Histone Code",
        author: "Christiane Nüsslein-Volhard, Eric Wieschaus, Sean B. Carroll & C. David Allis",
        year: "1980–2005",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Shows conserved Hox regulatory switches sculpt diverse animal bodies while chemical chromatin marks regulate gene expression without mutating DNA.",
        summary:
          "Uniting embryology with evolutionary genetics and chromatin biology, Evo-Devo and epigenetics revealed how altering gene regulation and timing generates vast morphological diversity.",
        repliesTo: [
          {
            id: "bio-jacob-monod",
            note: "Scales prokaryotic operon regulation to master embryonic Hox switches and eukaryotic chromatin marks.",
          },
          {
            id: "bio-modern-synthesis",
            note: "Expands the Modern Synthesis by showing how developmental constraints and regulatory evolution channel body plans.",
          },
        ],
      },
      {
        id: "bio-microbiome-systems",
        title: "The Human Microbiome & Systems Biology",
        author: "Jeffrey Gordon, Leroy Hood & Human Microbiome Consortium",
        year: "2005–2012",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "cell-microbiology",
        tagline: "Reframes human health around dynamic multi-omic networks and trillions of symbiotic gut microbes co-regulating metabolism and immunity.",
        summary:
          "Using shotgun metagenomics, Gordon linked gut microbial communities to obesity and malnutrition, while systems biologists modeled interacting gene, protein, and metabolic networks.",
        repliesTo: [
          {
            id: "bio-pasteur",
            note: "Balances Pasteur's pathogen-hunting paradigm with a holistic ecology of beneficial resident microbiota.",
          },
          {
            id: "bio-human-genome",
            note: "Integrates the 'second genome' of microbial symbionts with human multi-omic network analysis.",
          },
        ],
      },
      {
        id: "bio-crispr",
        title: "A Programmable Dual-RNA-Guided DNA Endonuclease (CRISPR-Cas9)",
        author: "Jennifer Doudna & Emmanuelle Charpentier",
        year: "2012",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Repurposes a bacterial antiviral defense into a precise, programmable molecular scalpel capable of editing almost any genome.",
        summary:
          "Fusing bacterial crRNA and tracrRNA into a single guide RNA directing Cas9 cleavage, Doudna and Charpentier—building on Mojica, Horvath, and Šikšnys—unlocked gene therapy for sickle-cell disease and agricultural engineering.",
        repliesTo: [
          {
            id: "bio-dna-helix",
            note: "Advances Watson-Crick-Franklin's base-pairing code from structure to programmable genome editing.",
          },
          {
            id: "bio-mullis-pcr",
            note: "Shifts biotechnology from copying and reading DNA to editing living genomes at chosen coordinates.",
          },
          {
            id: "bio-human-genome",
            note: "Turns the Human Genome Project's catalog of disease variants into actionable targets for genetic correction.",
          },
        ],
      },
      {
        id: "bio-mrna-vaccines",
        title: "Nucleoside-Modified mRNA & Lipid-Nanoparticle Vaccines",
        author: "Katalin Karikó & Drew Weissman",
        year: "2005–2020",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "anatomy-medicine",
        tagline: "Replaces uridine with pseudouridine to silence inflammatory mRNA sensors—enabling rapid programmable vaccines against COVID-19 and beyond.",
        summary:
          "Overcoming decades of skepticism about fragile RNA, Karikó and Weissman paired modified mRNA with lipid nanoparticles, turning human cells into temporary vaccine factories.",
        repliesTo: [
          {
            id: "bio-jacob-monod",
            note: "Transforms messenger RNA from an object of molecular theory into a tunable therapeutic platform.",
          },
        ],
      },
      {
        id: "bio-alphafold-synbio",
        title: "AlphaFold Protein Prediction & Synthetic Biology",
        author: "Demis Hassabis, John Jumper, George Church & J. Craig Venter",
        year: "2010–Present",
        era: "bio-genomics-biotech",
        universalEra: "later",
        tradition: "genetics-biotech",
        tagline: "Solves the 50-year protein-folding challenge with deep learning while minimal synthetic cells engineer biological circuits from scratch.",
        summary:
          "From Venter's chemically synthesized bacterial genome to AlphaFold predicting over 200 million protein structures, biology now bridges evolutionary reading with AI-guided molecular design.",
        repliesTo: [
          {
            id: "bio-human-genome",
            note: "Translates linear genomic sequence databases into atomic-resolution 3D protein structures and engineered minimal genomes.",
          },
          {
            id: "bio-crispr",
            note: "Pairs computational protein design with programmable gene editing to build bespoke enzymes, therapeutics, and biosensors.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "chemistry-earth",
    name: "Chemistry & Earth Science",
    shortName: "Chemistry & Earth",
    color: "#92400e",
    soft: "#fef3c7",
    subtitle: "What things are made of and how the Earth came to be as it is: from alchemy and assaying to the periodic table, the chemical bond, deep time and plate tectonics.",
    emptyIntro: "Pick a work to see how matter and the Earth were taken apart, dated and put back together.",
    storageKeys: {
      books: "ptree_custom_books_v1:chemistry-earth",
      progress: "ptree_progress_v1:chemistry-earth"
    },
    traditions: [
      {
        id: "elements-reactions",
        label: "Elements & Reactions",
        color: "#b45309",
        soft: "#fef3c7"
      },
      {
        id: "structure-bonding",
        label: "Structure & Bonding",
        color: "#6d28d9",
        soft: "#ede9fe"
      },
      {
        id: "materials-industry",
        label: "Materials & Industry",
        color: "#475569",
        soft: "#f1f5f9"
      },
      {
        id: "earth-deep-time",
        label: "Earth & Deep Time",
        color: "#15803d",
        soft: "#dcfce7"
      },
      {
        id: "alchemy-assaying",
        label: "Alchemy & Assaying",
        color: "#a16207",
        soft: "#fef9c3"
      }
    ],
    eras: [
      {
        id: "chem-antiquity-roots",
        label: "Ancient Foundations",
        period: "to c. 100 BC",
        universalEra: "antiquity-roots"
      },
      {
        id: "chem-classical-late",
        label: "Han, Rome & Late Antiquity",
        period: "c. 100 BC – 524 AD",
        universalEra: "classical-late"
      },
      {
        id: "chem-early-medieval",
        label: "Byzantium, Tang & the Abbasid World",
        period: "524 – 900",
        universalEra: "early-medieval"
      },
      {
        id: "chem-medieval",
        label: "Medieval Learning",
        period: "900 – 1450",
        universalEra: "medieval"
      },
      {
        id: "chem-renaissance-reformation",
        label: "Renaissance",
        period: "1450 – 1620",
        universalEra: "renaissance-reformation"
      },
      {
        id: "chem-early-modern",
        label: "The Scientific Revolution",
        period: "1620 – 1775",
        universalEra: "early-modern"
      },
      {
        id: "chem-revolution-idealism",
        label: "Enlightenment & Revolution",
        period: "1775 – 1840",
        universalEra: "revolution-idealism"
      },
      {
        id: "chem-radical-19c",
        label: "The 19th Century",
        period: "1840 – 1899",
        universalEra: "radical-19c"
      },
      {
        id: "chem-twentieth-century",
        label: "The 20th Century",
        period: "1900 – 1989",
        universalEra: "twentieth-century"
      },
      {
        id: "chem-later",
        label: "Since 1990",
        period: "1990 – Present",
        universalEra: "later"
      }
    ],
    corePath: [
      "chem-aristotle-meteorology",
      "chem-zosimos",
      "chem-ge-hong",
      "chem-jabir-seventy",
      "chem-agricola-fossils",
      "sci-boyle-hooke",
      "sci-lavoisier",
      "sci-dalton",
      "sci-hutton-lyell",
      "sci-mendeleev",
      "chem-pauling",
      "sci-plate-tectonics"
    ],
    books: [
      {
        id: "chem-mesopotamian-recipes",
        title: "Cuneiform Recipes for Glass and Perfume",
        author: "Mesopotamian glassmakers and perfumers, including Tappūtī",
        year: "c. 1700 – 650 BC",
        era: "chem-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "materials-industry",
        tagline: "Clay tablets record how to make coloured glass and scented oils, with steps, quantities and furnace instructions.",
        summary: "A perfume tablet from Assur of about 1200 BC names Tappūtī-Bēlet-ekalle, a woman who oversaw palace perfume making. The main glass recipes survive from the library at Nineveh.",
        repliesTo: []
      },
      {
        id: "chem-aristotle-meteorology",
        title: "On Generation and Corruption & Meteorology",
        author: "Aristotle",
        year: "c. 340 BC",
        era: "chem-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "elements-reactions",
        tagline: "Explains matter by four elements that change into one another through hot, cold, wet and dry.",
        summary: "The Meteorology adds two exhalations from the Earth that form minerals and metals below ground and cause earthquakes and weather above. It also says that sea and land slowly change places.",
        repliesTo: []
      },
      {
        id: "chem-theophrastus-stones",
        title: "On Stones",
        author: "Theophrastus of Eresos",
        year: "c. 315 BC",
        era: "chem-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "earth-deep-time",
        tagline: "The earliest surviving treatise on minerals sorts stones by how they behave in fire and how they are used.",
        summary: "It describes gems, pigments and the touchstone for testing gold, and gives a recipe for white lead. Theophrastus led Aristotle's school after him.",
        repliesTo: [
          {
            id: "chem-aristotle-meteorology",
            note: "Takes up the class of things dug from the earth, which Aristotle had promised to treat in detail.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-pliny",
        title: "Natural History, Books 33 – 37",
        author: "Pliny the Elder",
        year: "77 – 79",
        era: "chem-classical-late",
        universalEra: "classical-late",
        tradition: "earth-deep-time",
        tagline: "Describes metals, pigments, stones and gems, with their mines, uses, prices and frauds.",
        summary: "Pliny compiled from hundreds of authors and complained of the moral cost of digging for gold. He died in the eruption of Vesuvius that his nephew described.",
        repliesTo: [
          {
            id: "chem-theophrastus-stones",
            note: "Names Theophrastus as a source and repeats much of his account of stones.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "chem-cantongqi",
        title: "Cantong qi (The Kinship of the Three)",
        author: "Wei Boyang (attributed)",
        year: "c. 142 (attributed)",
        era: "chem-classical-late",
        universalEra: "classical-late",
        tradition: "alchemy-assaying",
        tagline: "Joins the Book of Changes, Daoist thought and the making of an elixir from lead and mercury in one cryptic poem.",
        summary: "It became the most influential text of Chinese alchemy. Scholars think that parts of the received version are later than its traditional date.",
        repliesTo: [],
        repliesToExternal: [
          "The Yijing (Book of Changes)",
          "Huang-Lao Daoist thought"
        ]
      },
      {
        id: "chem-leyden-papyri",
        title: "The Leyden and Stockholm Papyri",
        author: "Anonymous Egyptian craftsmen, in Greek",
        year: "c. 300",
        era: "chem-classical-late",
        universalEra: "classical-late",
        tradition: "alchemy-assaying",
        tagline: "Some 250 workshop recipes for alloys, dyes and imitation gems, many meant to pass for the real thing.",
        summary: "The recipes are practical and contain almost none of the philosophy of alchemy. They show which skills the first alchemists knew.",
        repliesTo: [
          {
            id: "chem-mesopotamian-recipes",
            note: "Continues the ancient practice of writing down craft recipes, though no direct line from the cuneiform texts is known.",
            cross: false,
            kind: "parallel"
          }
        ],
        repliesToExternal: [
          "Bolos of Mendes, Physika kai mystika"
        ]
      },
      {
        id: "chem-zosimos",
        title: "Authentic Memoirs and Letters to Theosebeia",
        author: "Zosimos of Panopolis, citing Maria the Jewess",
        year: "c. 300",
        era: "chem-classical-late",
        universalEra: "classical-late",
        tradition: "alchemy-assaying",
        tagline: "The oldest alchemical author with surviving books describes stills and furnaces and gives the work a religious meaning.",
        summary: "Zosimos quotes Maria the Jewess, whose apparatus is remembered in the bain-marie. Many of his writings are addressed to a woman called Theosebeia.",
        repliesTo: [
          {
            id: "chem-leyden-papyri",
            note: "Draws on the same Egyptian craft of colouring metals, but turns it into a search for transformation of matter and soul.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-aristotle-meteorology",
            note: "Greek alchemists explained changes of metal by the ancient theory that one element can become another.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "chem-ge-hong",
        title: "Baopuzi (The Master Who Embraces Simplicity)",
        author: "Ge Hong",
        year: "c. 317 – 343",
        era: "chem-classical-late",
        universalEra: "classical-late",
        tradition: "alchemy-assaying",
        tagline: "A southern Chinese scholar argues that immortality can be reached and that elixirs of gold and cinnabar are the best way.",
        summary: "The Inner Chapters preserve recipes and discuss the reversible change of cinnabar into mercury. Ge Hong also wrote a practical handbook of emergency medicine.",
        repliesTo: [],
        repliesToExternal: [
          "The Taiqing (Great Clarity) scriptures handed down in his family"
        ]
      },
      {
        id: "chem-mappae-clavicula",
        title: "Compositiones Lucenses & Mappae clavicula",
        author: "Anonymous",
        year: "c. 800",
        era: "chem-early-medieval",
        universalEra: "early-medieval",
        tradition: "alchemy-assaying",
        tagline: "Latin manuscripts keep alive the ancient recipes for pigments, gilding, glass, mosaic and metal alloys.",
        summary: "The Lucca manuscript is of about 800. The Mappae clavicula grew over several centuries, and a twelfth-century copy contains an early reference to distilled alcohol.",
        repliesTo: [
          {
            id: "chem-leyden-papyri",
            note: "Several recipes agree closely with those of the Greek papyri, through lost intermediate collections.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "chem-jabir-seventy",
        title: "The Seventy Books (Kitāb al-Sabʿīn)",
        author: "Jābir ibn Ḥayyān (attributed)",
        year: "c. 850 – 900 (attributed to the 8th c.)",
        era: "chem-early-medieval",
        universalEra: "early-medieval",
        tradition: "alchemy-assaying",
        tagline: "Separates animal, plant and mineral substances into parts by distillation in order to rebuild them in new proportions.",
        summary: "Most scholars think that the works under Jābir's name were written by several hands. They hold that metals form from sulfur and mercury, and give a central place to sal ammoniac. Gerard of Cremona translated the Seventy Books into Latin.",
        repliesTo: [
          {
            id: "chem-aristotle-meteorology",
            note: "Turns Aristotle's four qualities into things that can be isolated and measured, and his two exhalations into sulfur and mercury.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-zosimos",
            note: "Inherits apparatus and ideas from Greek alchemy, whose authors, Zosimos among them, were translated into Arabic.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "The Book of the Secret of Creation, ascribed to Apollonius of Tyana (Balīnūs)"
        ]
      },
      {
        id: "chem-tang-gunpowder",
        title: "Zhenyuan miaodao yaolüe (Essentials of the Mysterious Dao of the True Origin)",
        author: "Anonymous Daoist alchemists",
        year: "c. 850",
        era: "chem-early-medieval",
        universalEra: "early-medieval",
        tradition: "alchemy-assaying",
        tagline: "Warns experimenters that heating sulfur, realgar, saltpetre and honey together has burned hands, faces and houses.",
        summary: "It is among the earliest accounts of a mixture like gunpowder. By 1044 the Song military manual Wujing zongyao printed formulas for use in war.",
        repliesTo: [
          {
            id: "chem-ge-hong",
            note: "Belongs to the tradition of elixir making with sulfur, realgar and saltpetre that Ge Hong recorded.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "chem-rasaratna",
        title: "Rasaratnasamuccaya",
        author: "Vāgbhaṭa (attributed)",
        year: "c. 13th – 14th c.",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "alchemy-assaying",
        tagline: "A Sanskrit handbook of mercury, minerals and laboratory practice, aimed at medicine and long life.",
        summary: "It sets out how to equip a laboratory, describes purified mercury and ash preparations, and gives a method for extracting zinc by downward distillation.",
        repliesTo: [],
        repliesToExternal: [
          "The Rasārṇava and other tantric works on mercury"
        ]
      },
      {
        id: "chem-al-razi",
        title: "Kitāb al-Asrār (The Book of Secrets)",
        author: "Abū Bakr al-Rāzī (Rhazes)",
        year: "c. 900 – 925",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "alchemy-assaying",
        tagline: "A physician's manual sorts substances into classes and lists laboratory equipment and operations in plain language.",
        summary: "Al-Rāzī divided minerals into spirits, metals, stones, vitriols, boraxes and salts. He believed in transmutation but avoided the allegory of other alchemists.",
        repliesTo: [
          {
            id: "chem-jabir-seventy",
            note: "Shares its substances and procedures with the Jābirian works but leaves out their number theory and symbolism.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-ibn-sina-minerals",
        title: "On Minerals (De congelatione), from the Book of Healing",
        author: "Ibn Sīnā (Avicenna)",
        year: "c. 1021 – 1027",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "earth-deep-time",
        tagline: "Explains how mountains and stones form over long ages, and denies that alchemists can really change one metal into another.",
        summary: "Avicenna wrote that valleys are cut by water and that many stones began as mud. In Latin the text circulated as part of Aristotle's Meteorology, so its attack on alchemy carried Aristotle's name.",
        repliesTo: [
          {
            id: "chem-aristotle-meteorology",
            note: "Fills the gap where Aristotle had promised but not given an account of minerals and mountains.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-jabir-seventy",
            note: "Accepts the sulfur and mercury theory but says that art can only imitate the colours of gold and silver.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-biruni-gems",
        title: "Kitāb al-Jamāhir (The Book on Gems) and Measurements of Specific Gravity",
        author: "Abū Rayḥān al-Bīrūnī",
        year: "c. 1040",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "earth-deep-time",
        tagline: "Weighs stones and metals against water to tell true gems from false ones.",
        summary: "Al-Bīrūnī's overflow vessel gave densities close to modern values. The book also reports on mines, traders and craftsmen from India to East Africa.",
        repliesTo: [
          {
            id: "chem-al-razi",
            note: "Uses al-Rāzī's writings on stones among many sources, which he compares and criticises.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "al-Kindī on gems",
          "Archimedes' principle of floating bodies"
        ]
      },
      {
        id: "chem-theophilus",
        title: "De diversis artibus (On Various Arts)",
        author: "Theophilus Presbyter",
        year: "c. 1120",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "materials-industry",
        tagline: "A monk who works with his hands explains painting, stained glass and metalwork from the preparation of materials to the finished object.",
        summary: "It has the first clear European account of oil painting media, bell casting and the separation of gold from silver. Theophilus may be the goldsmith Roger of Helmarshausen.",
        repliesTo: [
          {
            id: "chem-mappae-clavicula",
            note: "Belongs to the same recipe tradition but adds the order of work and the author's own workshop practice.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-pseudo-geber",
        title: "Summa perfectionis magisterii",
        author: "Pseudo-Geber (perhaps Paul of Taranto)",
        year: "c. 1300",
        era: "chem-medieval",
        universalEra: "medieval",
        tradition: "alchemy-assaying",
        tagline: "A Latin manual explains metals as compounds of tiny particles of sulfur and mercury and tests them by assayers' methods.",
        summary: "The author wrote under the Latin form of Jābir's name. He describes cupellation and cementation in detail and was read for more than three centuries.",
        repliesTo: [
          {
            id: "chem-al-razi",
            note: "Models its classification and laboratory practice on works by al-Rāzī in Latin translation.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "chem-jabir-seventy",
            note: "Takes the name of Jābir and the sulfur and mercury theory but is a new Latin work.",
            cross: false,
            kind: "reception"
          },
          {
            id: "chem-ibn-sina-minerals",
            note: "Replies to Avicenna's claim that human art cannot change the species of metals.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-biringuccio",
        title: "De la pirotechnia",
        author: "Vannoccio Biringuccio",
        year: "1540",
        era: "chem-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "materials-industry",
        tagline: "The first printed book to cover the whole craft of metals: ores, smelting, assaying, casting guns and bells, and gunpowder.",
        summary: "Biringuccio ran the papal foundry in his last years. He wrote in Italian from practice and was sceptical of alchemists' promises, though he valued their discoveries.",
        repliesTo: [
          {
            id: "chem-pseudo-geber",
            note: "Rejects the promise of gold-making while using the operations that alchemists and assayers shared.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Workshop practice in Siena, Venice and the German mines"
        ]
      },
      {
        id: "chem-agricola-fossils",
        title: "De ortu et causis subterraneorum & De natura fossilium",
        author: "Georgius Agricola",
        year: "1544 – 1546",
        era: "chem-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "earth-deep-time",
        tagline: "A physician in a mining town classifies minerals by their colour, weight, hardness and shape, not by magic or alphabet.",
        summary: "'Fossil' here means anything dug from the ground. Agricola explained ore veins as deposits from circulating water. His handbook of mining, De re metallica, followed in 1556.",
        repliesTo: [
          {
            id: "chem-aristotle-meteorology",
            note: "Criticises Aristotle's exhalations as an explanation of metals.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-pliny",
            note: "Tests and reorders the mineral reports of Pliny and other ancient writers.",
            cross: false,
            kind: "reception"
          },
          {
            id: "chem-ibn-sina-minerals",
            note: "Discusses Avicenna's juice and heat as causes of stones and revises them.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-ercker",
        title: "Treatise on Ores and Assaying",
        author: "Lazarus Ercker",
        year: "1574",
        era: "chem-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "alchemy-assaying",
        tagline: "A mining official in Bohemia writes the first systematic manual for testing ores, coins, acids and saltpetre.",
        summary: "Its instructions on balances, small furnaces and the parting of gold from silver were reprinted into the eighteenth century and translated into English in 1683.",
        repliesTo: [
          {
            id: "chem-agricola-fossils",
            note: "Continues Agricola's plan of describing mining knowledge openly, with more precise instructions for the assayer.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-biringuccio",
            note: "Covers the same operations of testing and parting metals from direct practice.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-barba",
        title: "El arte de los metales (The Art of Metals)",
        author: "Álvaro Alonso Barba",
        year: "1640",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "materials-industry",
        tagline: "A priest at Potosí in the Andes explains how to extract silver from ore with mercury in heated copper vessels.",
        summary: "It was the most important work on metallurgy written in colonial South America and was translated into English, German and French. The mines it served ran on forced Indigenous labour.",
        repliesTo: [
          {
            id: "chem-agricola-fossils",
            note: "Uses the learned tradition on ores and corrects it from local experience.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Bartolomé de Medina's patio process (1554)",
          "Andean smelting with the huayra furnace"
        ]
      },
      {
        id: "chem-van-helmont",
        title: "Ortus medicinae",
        author: "Jan Baptist van Helmont",
        year: "1648",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "elements-reactions",
        tagline: "Weighs a willow tree and its soil for five years, and invents the word 'gas' for the spirits given off by burning and fermenting.",
        summary: "He concluded that the tree was made of water. He rejected the four elements and used the balance in many trials, while still claiming to have seen transmutation.",
        repliesTo: [
          {
            id: "chem-pseudo-geber",
            note: "Belongs to the alchemical tradition that explained matter by small particles and checked its results by weight.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "chem-aristotle-meteorology",
            note: "Denies that fire and earth are elements and keeps only water and air.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Paracelsus's three principles"
        ]
      },
      {
        id: "sci-boyle-hooke",
        title: "The Sceptical Chymist & Micrographia",
        author: "Robert Boyle & Robert Hooke",
        year: "1661 / 1665",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "elements-reactions",
        tagline: "Establishes corpuscular chemistry, Boyle's gas law, and the microscopic discovery of biological 'cells.'",
        summary: "With the Royal Society's air pump Boyle studied the pressure of gases, and in The Sceptical Chymist he questioned the elements of both Aristotle and Paracelsus. Hooke's microscope showed the 'cells' of cork and the bodies of insects.",
        repliesTo: [
          {
            id: "chem-pseudo-geber",
            note: "Takes over the particles of the medieval alchemists and combines them with the new mechanical philosophy; Boyle himself pursued transmutation.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "chem-aristotle-meteorology",
            note: "Denies that fire separates bodies into Aristotle's four elements.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-van-helmont",
            note: "Repeats and discusses van Helmont's experiment with a growing plant and his doubts about fire analysis.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-steno",
        title: "De solido (Prodromus)",
        author: "Nicolaus Steno (Niels Steensen)",
        year: "1669",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "earth-deep-time",
        tagline: "Argues that layers of rock were laid down flat, one on top of another, and that shapes like shark teeth inside them are real remains.",
        summary: "From these rules Steno worked out the history of the hills of Tuscany in six stages. He kept that history within the span of the Bible.",
        repliesTo: [
          {
            id: "chem-agricola-fossils",
            note: "Rejects the older idea, still open in Agricola, that shapes in stone may grow within the rock.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Fabio Colonna on fossil shark teeth",
          "Descartes on the formation of the Earth's crust"
        ]
      },
      {
        id: "chem-stahl",
        title: "Zymotechnia fundamentalis & Fundamenta chymiae",
        author: "Georg Ernst Stahl",
        year: "1697 – 1723",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "elements-reactions",
        tagline: "Explains burning and the rusting of metals alike as the loss of one substance, phlogiston.",
        summary: "The theory linked smelting, combustion and breathing for the first time. It ran into trouble when metals were found to gain weight on heating.",
        repliesTo: [
          {
            id: "sci-boyle-hooke",
            note: "Prefers principles that explain chemical operations to Boyle's particles, which he thought true but of little use to chemists.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Johann Joachim Becher's inflammable earth (1669)"
        ]
      },
      {
        id: "chem-pneumatic",
        title: "Experiments on Fixed, Inflammable and Dephlogisticated Air",
        author: "Joseph Black, Henry Cavendish & Joseph Priestley",
        year: "1756 – 1774",
        era: "chem-early-modern",
        universalEra: "early-modern",
        tradition: "elements-reactions",
        tagline: "Air turns out not to be one element: carbon dioxide, hydrogen and oxygen are collected and told apart.",
        summary: "Black followed fixed air by weighing, Cavendish measured inflammable air, and Priestley found that a candle burns brilliantly in air from heated mercury calx. Scheele had prepared oxygen earlier but published later.",
        repliesTo: [
          {
            id: "chem-van-helmont",
            note: "Gives exact study to the 'gases' that van Helmont had named but could not hold.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-stahl",
            note: "Priestley and Cavendish explain the new airs by the presence or absence of phlogiston.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Stephen Hales, Vegetable Staticks (1727)"
        ]
      },
      {
        id: "sci-hutton-lyell",
        title: "Theory of the Earth & Principles of Geology",
        author: "James Hutton & Charles Lyell",
        year: "1788 / 1830",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "earth-deep-time",
        tagline: "Discovers 'deep time' and uniformitarianism: slow erosion and uplift explain Earth's crust.",
        summary: "Seeing 'no vestige of a beginning, no prospect of an end' in Siccar Point's unconformity, Hutton and Lyell gave Darwin the vast timescale evolution required.",
        repliesTo: [
          {
            id: "chem-steno",
            note: "Builds on the reading of strata as a history; Lyell reviews Steno in his historical introduction.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "chem-pneumatic",
            note: "Hutton's friend Joseph Black supplied ideas about heat and limestone that supported his theory of rocks fused under pressure.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "chem-smith-anning",
            note: "Lyell uses fossils to order the younger rocks, as Smith had done for older ones.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-ibn-sina-minerals",
            note: "Lyell quotes Avicenna on the origin of mountains in his history of geology.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "sci-lavoisier",
        title: "Traité Élémentaire de Chimie",
        author: "Antoine-Laurent & Marie-Anne Lavoisier",
        year: "1789",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "elements-reactions",
        tagline: "Overthrows phlogiston with oxygen combustion, conservation of mass, and modern chemical nomenclature.",
        summary: "Weighing reactants in sealed vessels, the Lavoisiers proved combustion combines oxygen and defined elements operationally as substances not yet decomposed.",
        repliesTo: [
          {
            id: "sci-boyle-hooke",
            note: "Defines an element in practice as whatever has not yet been broken down, close to Boyle's sceptical wording.",
            cross: false
          },
          {
            id: "chem-stahl",
            note: "Rejects Stahl's phlogiston: burning adds oxygen and does not release a substance.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-pneumatic",
            note: "Repeats Priestley's experiment with mercury calx and gives the new air its modern meaning.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-fulhame",
        title: "An Essay on Combustion",
        author: "Elizabeth Fulhame",
        year: "1794",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "elements-reactions",
        tagline: "Finds that metals can be reduced from solution with the help of water at room temperature, and that the water is formed again.",
        summary: "Fulhame began by trying to colour cloth with gold and silver. Her account of water taking part and being restored is an early description of catalysis.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Accepts that oxygen is central but argues that Lavoisier missed the part played by water.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-stahl",
            note: "Rejects the phlogiston explanation of the same reactions.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-marcet",
        title: "Conversations on Chemistry",
        author: "Jane Marcet",
        year: "1806",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "elements-reactions",
        tagline: "Two girls and their teacher discuss the new chemistry in a book that brought it to a very wide public.",
        summary: "Marcet wrote after attending Humphry Davy's lectures and tried the experiments at home. The book appeared without her name at first and was much copied in America.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Teaches the elements and names of the new French chemistry in ordinary English.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Humphry Davy's lectures at the Royal Institution"
        ]
      },
      {
        id: "chem-davy",
        title: "On Some New Phenomena of Chemical Changes Produced by Electricity",
        author: "Humphry Davy",
        year: "1807 – 1808",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "elements-reactions",
        tagline: "Splits potash and soda with an electric current and finds two new metals, potassium and sodium.",
        summary: "Davy went on to isolate calcium, magnesium, strontium and barium. The results suggested that chemical attraction is electrical in nature.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Isolates the metals that Lavoisier had suspected in the earths, and later disproves his claim that every acid contains oxygen.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Volta's electric pile (1800)"
        ]
      },
      {
        id: "sci-dalton",
        title: "A New System of Chemical Philosophy",
        author: "John Dalton",
        year: "1808",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "structure-bonding",
        tagline: "Revives atomism quantitatively: each element consists of atoms with characteristic relative weights.",
        summary: "Explaining fixed-proportion combining ratios in gases and oxides, Dalton turned speculative ancient atomism into a testable chemical bookkeeping system.",
        repliesTo: [
          {
            id: "sci-lavoisier",
            note: "Explains the conservation of weight and fixed proportions by atoms of definite weight.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Newton's particles of gases",
          "Joseph Proust's law of definite proportions"
        ]
      },
      {
        id: "chem-avogadro",
        title: "The Molecular Hypothesis and the Chemical Symbols",
        author: "Amedeo Avogadro & Jöns Jacob Berzelius",
        year: "1811 – 1814",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "structure-bonding",
        tagline: "One proposes that equal volumes of gas hold equal numbers of molecules; the other weighs the elements and gives them letters.",
        summary: "Avogadro's idea was mostly ignored for fifty years, in part because Berzelius' electrical theory left no room for two like atoms joined together. Cannizzaro revived it in 1858.",
        repliesTo: [
          {
            id: "sci-dalton",
            note: "Avogadro reconciles Dalton's atoms with Gay-Lussac's volumes of gases; Berzelius replaces his circles by letters and improves his weights.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Joseph Louis Gay-Lussac's law of combining volumes (1808)"
        ]
      },
      {
        id: "chem-smith-anning",
        title: "The Geological Map of England and the Fossil Reptiles of Lyme Regis",
        author: "William Smith & Mary Anning",
        year: "1811 – 1829",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "earth-deep-time",
        tagline: "A canal surveyor maps a whole country by its fossils, and a collector on the Dorset coast finds the first well-known ichthyosaurs and plesiosaurs.",
        summary: "Smith's map of 1815 showed that each layer has its own set of fossils. Anning's finds were bought and described by gentlemen geologists who often failed to name her.",
        repliesTo: [
          {
            id: "chem-steno",
            note: "Turns Steno's rule of ordered layers into a practical method of tracing them across a country; Smith reached it from fieldwork.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-wohler",
        title: "On the Artificial Production of Urea",
        author: "Friedrich Wöhler",
        year: "1828",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "elements-reactions",
        tagline: "Makes a substance known only from living bodies out of an ordinary inorganic salt.",
        summary: "Wöhler wrote to Berzelius that he could make urea without a kidney. The later story that this one result ended belief in a vital force is an exaggeration.",
        repliesTo: [
          {
            id: "chem-avogadro",
            note: "Studied under Berzelius; the result showed that urea and ammonium cyanate have the same composition, a problem that led Berzelius to define isomerism.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-agassiz",
        title: "Études sur les glaciers",
        author: "Louis Agassiz",
        year: "1840",
        era: "chem-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "earth-deep-time",
        tagline: "Argues from scratched rocks and stray boulders that ice once covered much of Europe.",
        summary: "The idea drew on the observations of Swiss mountaineers and engineers. Agassiz later opposed Darwin and promoted racial theories that science has rejected.",
        repliesTo: [
          {
            id: "sci-hutton-lyell",
            note: "Proposes a past climate unlike the present one, which sat badly with Lyell's steady processes; Lyell wavered for years.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Jean de Charpentier & Ignaz Venetz on Alpine glaciers"
        ]
      },
      {
        id: "chem-vant-hoff",
        title: "Molecular Asymmetry and the Tetrahedral Carbon Atom",
        author: "Louis Pasteur; Jacobus van 't Hoff & Joseph Le Bel",
        year: "1848 / 1874",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "structure-bonding",
        tagline: "Molecules have a shape in space, and some exist in left-handed and right-handed forms.",
        summary: "Pasteur separated two kinds of mirror-image crystals by hand. Van 't Hoff and Le Bel explained such pairs by four bonds that point to the corners of a tetrahedron.",
        repliesTo: [
          {
            id: "chem-kekule",
            note: "Extends Kekulé's flat formulas into three dimensions.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Jean-Baptiste Biot on polarised light"
        ]
      },
      {
        id: "chem-foote",
        title: "Circumstances Affecting the Heat of the Sun's Rays",
        author: "Eunice Newton Foote",
        year: "1856",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "earth-deep-time",
        tagline: "Puts thermometers in glass cylinders in sunlight and finds that carbonic acid gas heats most and cools slowest.",
        summary: "Foote suggested that an atmosphere with more of the gas would have made the Earth warmer. The paper was read for her by Joseph Henry in Albany and was then forgotten until 2010.",
        repliesTo: [
          {
            id: "chem-pneumatic",
            note: "Compares the separate gases of the atmosphere that eighteenth-century chemists had distinguished.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-perkin",
        title: "Mauve and the Synthetic Dye Industry",
        author: "William Henry Perkin",
        year: "1856",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "materials-industry",
        tagline: "An eighteen-year-old trying to make quinine gets a purple dye from coal tar and builds a factory for it.",
        summary: "The dye industry that followed moved mostly to Germany, where firms set up the first large research laboratories. Their products later included medicines, explosives and poison gas.",
        repliesTo: [
          {
            id: "chem-wohler",
            note: "Follows the hope of making natural products from simple materials, set by his teacher Hofmann.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "August Wilhelm Hofmann's work on aniline and coal tar"
        ]
      },
      {
        id: "chem-kekule",
        title: "Carbon Chains and the Structure of Benzene",
        author: "August Kekulé, Archibald Scott Couper & Josef Loschmidt",
        year: "1858 – 1865",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "structure-bonding",
        tagline: "Carbon atoms join four others and link to each other in chains and rings, so a formula can show how atoms are connected.",
        summary: "Couper reached the linking of carbon independently, but his paper was delayed. Kekulé told decades later of a dream of a snake that bites its tail; historians treat the story with caution.",
        repliesTo: [
          {
            id: "sci-dalton",
            note: "Gives Dalton's atoms fixed powers of combination and places them in a structure.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-wohler",
            note: "Explains how substances of equal composition, like Wöhler's pair, can differ.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Edward Frankland on combining power (1852)"
        ]
      },
      {
        id: "chem-tyndall",
        title: "On the Absorption and Radiation of Heat by Gases and Vapours",
        author: "John Tyndall",
        year: "1859 – 1861",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "earth-deep-time",
        tagline: "Measures which gases stop radiant heat and finds that water vapour and carbonic acid do so strongly, while oxygen and nitrogen hardly do.",
        summary: "Tyndall concluded that small changes in these gases could have caused changes of climate. He does not mention Foote, and whether he knew of her paper is uncertain.",
        repliesTo: [
          {
            id: "chem-foote",
            note: "Studies the same gases three years later but with heat radiation from dark sources, which Foote's apparatus could not separate from sunlight.",
            cross: false,
            kind: "parallel"
          },
          {
            id: "chem-agassiz",
            note: "Offers changes in the atmosphere as a possible cause of the ice ages that Agassiz described.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Fourier and Claude Pouillet on the heat of the Earth"
        ]
      },
      {
        id: "chem-kelvin-age",
        title: "On the Secular Cooling of the Earth",
        author: "William Thomson (Lord Kelvin)",
        year: "1862",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "earth-deep-time",
        tagline: "Calculates from the flow of heat out of the ground that the Earth cannot be older than some hundreds of millions of years.",
        summary: "Kelvin later narrowed the figure to about 20 to 40 million years. John Perry showed in 1895 that the result depended on assuming a solid Earth that conducts heat evenly.",
        repliesTo: [
          {
            id: "sci-hutton-lyell",
            note: "Attacks the unlimited time assumed by Lyell's school as contrary to the laws of heat.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Fourier's equation for the conduction of heat"
        ]
      },
      {
        id: "sci-mendeleev",
        title: "The Periodic Table of Elements",
        author: "Dmitri Mendeleev",
        year: "1869",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "elements-reactions",
        tagline: "Arranges elements by atomic weight and valence, boldly leaving gaps to predict undiscovered elements.",
        summary: "Mendeleev's periodic law predicted the exact properties of gallium, scandium, and germanium before their discovery, turning chemistry into a predictive science.",
        repliesTo: [
          {
            id: "sci-dalton",
            note: "Orders the elements by the atomic weights that Dalton had introduced.",
            cross: false
          },
          {
            id: "chem-avogadro",
            note: "Uses weights corrected by Cannizzaro's revival of Avogadro, which Mendeleev heard him defend at Karlsruhe in 1860.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-arrhenius",
        title: "On the Influence of Carbonic Acid in the Air upon the Temperature of the Ground",
        author: "Svante Arrhenius",
        year: "1896",
        era: "chem-radical-19c",
        universalEra: "radical-19c",
        tradition: "earth-deep-time",
        tagline: "Calculates by hand how much the Earth would cool or warm if the carbon dioxide in the air changed.",
        summary: "He estimated five to six degrees of warming for a doubling, somewhat above most modern values. His aim was to explain the ice ages; he later thought that slow warming from coal would be welcome in the north.",
        repliesTo: [
          {
            id: "chem-tyndall",
            note: "Turns Tyndall's finding that carbon dioxide absorbs heat into a numerical model of the Earth.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-agassiz",
            note: "Seeks a cause for the ice ages and finds it in the changing gases of the air.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Samuel Langley's measurements of moonlight",
          "Arvid Högbom on the carbon cycle"
        ]
      },
      {
        id: "chem-holmes",
        title: "The Age of the Earth and Radioactive Dating",
        author: "Bertram Boltwood & Arthur Holmes",
        year: "1905 – 1931",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "The decay of uranium into lead is used as a clock and makes the oldest rocks more than a billion years old.",
        summary: "Boltwood published the first ages in 1907 and Holmes built a time scale in 1913. Holmes later proposed slow currents in the hot mantle as a force that could move continents.",
        repliesTo: [
          {
            id: "chem-kelvin-age",
            note: "Radioactivity supplies both a source of heat and a clock, neither of which entered Kelvin's calculation.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-hutton-lyell",
            note: "Gives numbers to the long ages that Hutton and Lyell had argued for.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Ernest Rutherford's suggestion of dating minerals by helium (1904 – 1905)"
        ]
      },
      {
        id: "chem-bakelite",
        title: "Bakelite, or The Synthesis, Constitution, and Uses of Bakelite",
        author: "Leo Baekeland",
        year: "1907 – 1909",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "materials-industry",
        tagline: "Controls a reaction that chemists had thought useless and makes the first fully synthetic plastic.",
        summary: "The hard resin of phenol and formaldehyde insulated the growing electrical industry. Like later plastics it does not decay.",
        repliesTo: [
          {
            id: "chem-perkin",
            note: "Applies organic chemistry to coal-tar products, as the dye industry had, to make a new material.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Adolf von Baeyer on phenol and aldehydes (1872)",
          "John Wesley Hyatt's celluloid"
        ]
      },
      {
        id: "sci-plate-tectonics",
        title: "Plate Tectonics & Continental Drift",
        author: "Alfred Wegener, Marie Tharp, Harry Hess & Tuzo Wilson",
        year: "1912 / 1963 – 1968",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "Seafloor spreading and lithospheric plates unify earthquakes, volcanoes, and continental drift.",
        summary: "Wegener's drifting continents lacked an accepted cause. Marie Tharp's maps of the rift in the ocean floor and the magnetic stripes beside it led to the theory of moving plates in the 1960s.",
        repliesTo: [
          {
            id: "chem-holmes",
            note: "Hess's spreading sea floor takes up the convection currents that Holmes had proposed; dated reversals of magnetism supplied the test.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-hutton-lyell",
            note: "Finds the cause of mountain building and of the uplift that Lyell had described.",
            cross: false
          },
          {
            id: "chem-smith-anning",
            note: "Wegener used matching fossils and rock layers on opposite coasts, a method that rests on mapping strata by fossils.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "chem-moseley",
        title: "The High-Frequency Spectra of the Elements",
        author: "Henry Moseley",
        year: "1913",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "elements-reactions",
        tagline: "X-rays show that an element's place in the table is set by the charge of its nucleus, not by its weight.",
        summary: "Moseley's rule fixed how many elements were still missing. He was killed at Gallipoli in 1915 at the age of twenty-seven.",
        repliesTo: [
          {
            id: "sci-mendeleev",
            note: "Explains why a few elements in the table had to be placed against the order of their weights.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Bohr's atom and Antonius van den Broek's idea of nuclear charge"
        ]
      },
      {
        id: "chem-pauling",
        title: "The Atom and the Molecule & The Nature of the Chemical Bond",
        author: "Gilbert N. Lewis; Linus Pauling",
        year: "1916 / 1939",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "structure-bonding",
        tagline: "A bond is a pair of shared electrons, and quantum mechanics explains its length, direction and strength.",
        summary: "Lewis drew electrons as dots in 1916. Pauling added resonance, hybrid orbitals and a scale of electronegativity; the rival molecular orbital method later proved easier to compute.",
        repliesTo: [
          {
            id: "chem-kekule",
            note: "Gives a physical meaning to the lines in structural formulas and explains benzene as a blend of Kekulé's two forms.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-vant-hoff",
            note: "Derives the tetrahedral carbon atom from hybrid orbitals.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Walter Heitler & Fritz London on the hydrogen molecule (1927)"
        ]
      },
      {
        id: "chem-staudinger",
        title: "Macromolecules, Neoprene and Nylon",
        author: "Hermann Staudinger & Wallace Carothers",
        year: "1920 – 1938",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "materials-industry",
        tagline: "Rubber and silk are giant chain molecules, and chemists learn to build such chains link by link.",
        summary: "Most chemists at first thought that polymers were loose clusters of small molecules. Carothers' group at DuPont settled the matter by making them step by step, with nylon as the best-known product.",
        repliesTo: [
          {
            id: "chem-kekule",
            note: "Extends the idea of linked carbon atoms to chains of thousands of units.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-bakelite",
            note: "Explains what kind of substance the early plastics were.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-bosch-pressure",
        title: "The Development of the Chemical High Pressure Method (Nobel Lecture)",
        author: "Carl Bosch",
        year: "1932",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "materials-industry",
        tagline: "Tells how a laboratory result was made into an industry with new steels, new furnaces and thousands of catalyst trials.",
        summary: "Bosch describes the double-walled reactor and Alwin Mittasch's search for an iron catalyst. The method fed crops and also supplied explosives and synthetic fuel in two world wars.",
        repliesTo: [
          {
            id: "chem-vant-hoff",
            note: "Rests on the thermodynamics of chemical equilibrium that van 't Hoff and others developed after his work on structure.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Fritz Haber & Robert Le Rossignol's ammonia experiments (1909)",
          "Walther Nernst on equilibria at high pressure"
        ]
      },
      {
        id: "chem-lehmann",
        title: "P′ (P-Prime)",
        author: "Inge Lehmann",
        year: "1936",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "Faint earthquake waves show that the Earth has a solid inner core inside its liquid one.",
        summary: "Lehmann noticed the waves in records of a 1929 New Zealand earthquake, at places that should have been in shadow. She ran the Danish seismological stations for twenty-five years.",
        repliesTo: [],
        repliesToExternal: [
          "Richard Dixon Oldham's discovery of the core (1906)",
          "Beno Gutenberg & Harold Jeffreys on the core's edge"
        ]
      },
      {
        id: "chem-hodgkin",
        title: "The X-Ray Structures of Penicillin, Vitamin B12 and Insulin",
        author: "Dorothy Crowfoot Hodgkin",
        year: "1945 – 1969",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "structure-bonding",
        tagline: "Works out where every atom sits in complex natural molecules from the pattern of scattered X-rays.",
        summary: "Hodgkin took on molecules that others thought too large for the method and used early computers. She received the Nobel Prize in Chemistry in 1964.",
        repliesTo: [
          {
            id: "chem-vant-hoff",
            note: "Settles the arrangement of atoms in space directly, which earlier chemists had to infer.",
            cross: false,
            kind: "development"
          },
          {
            id: "chem-pauling",
            note: "Measured bond lengths in crystals confirm and test the rules that Pauling set out.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "William & Lawrence Bragg on crystals",
          "J. D. Bernal's protein photographs"
        ]
      },
      {
        id: "chem-libby",
        title: "Radiocarbon Dating",
        author: "Willard Libby, with James Arnold & Ernest Anderson",
        year: "1949 – 1952",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "The slow decay of carbon-14 tells how long ago a plant or animal died.",
        summary: "The team tested the method on wood of known age from Egyptian tombs. Later work with tree rings showed that raw dates need correction.",
        repliesTo: [
          {
            id: "chem-holmes",
            note: "Brings dating by radioactivity from the scale of rocks to that of human history.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Serge Korff on neutrons from cosmic rays",
          "Martin Kamen & Sam Ruben's discovery of carbon-14 (1940)"
        ]
      },
      {
        id: "chem-patterson",
        title: "Age of Meteorites and the Earth",
        author: "Clair Patterson",
        year: "1956",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "Lead in meteorites gives the Earth an age of 4.55 billion years, a figure that has barely changed since.",
        summary: "To get clean measurements Patterson had to keep out the lead that was everywhere in modern air. He then campaigned against leaded petrol, against strong industry resistance.",
        repliesTo: [
          {
            id: "chem-holmes",
            note: "Completes the attempt to date the Earth by uranium and lead that Holmes had begun.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Harrison Brown's programme on lead isotopes"
        ]
      },
      {
        id: "chem-tu-youyou",
        title: "Artemisinin (Qinghaosu)",
        author: "Tu Youyou and the Project 523 teams",
        year: "1972 – 1979",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "elements-reactions",
        tagline: "A search through old Chinese medical books leads to a new drug against malaria.",
        summary: "Tu's group in Beijing found that extraction with ether at low temperature kept the substance active. She tested the extract on herself and received the Nobel Prize in 2015.",
        repliesTo: [
          {
            id: "chem-ge-hong",
            note: "A passage in Ge Hong's handbook of emergency prescriptions, which tells the reader to soak the herb and wring out its juice, suggested avoiding heat.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "chem-alvarez",
        title: "Extraterrestrial Cause for the Cretaceous–Tertiary Extinction",
        author: "Luis & Walter Alvarez, Frank Asaro & Helen Michel",
        year: "1980",
        era: "chem-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "earth-deep-time",
        tagline: "A thin layer of clay rich in iridium suggests that an asteroid ended the age of the dinosaurs.",
        summary: "The crater at Chicxulub in Mexico was tied to the event in 1991. Some geologists still give volcanic eruptions in India a share of the cause.",
        repliesTo: [
          {
            id: "sci-hutton-lyell",
            note: "Reopens the case for sudden catastrophes, which Lyell's school had shut out of geology.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "chem-lithium-ion",
        title: "The Lithium-Ion Battery",
        author: "M. Stanley Whittingham, John Goodenough & Akira Yoshino",
        year: "1980 – 1991",
        era: "chem-later",
        universalEra: "later",
        tradition: "materials-industry",
        tagline: "Lithium ions shuttle between two layered materials and give a light battery that can be charged many times.",
        summary: "Goodenough's group in Oxford found the cobalt oxide cathode in 1980, Yoshino built a safe cell in 1985, and Sony sold the first in 1991. Mining for lithium and cobalt has raised new disputes.",
        repliesTo: [
          {
            id: "chem-davy",
            note: "Uses the alkali metals and the link between chemistry and electricity that Davy explored.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Rachid Yazami on lithium in graphite"
        ]
      },
      {
        id: "chem-green-chemistry",
        title: "Green Chemistry: Theory and Practice",
        author: "Paul Anastas & John Warner",
        year: "1998",
        era: "chem-later",
        universalEra: "later",
        tradition: "materials-industry",
        tagline: "Twelve principles ask chemists to design out waste and danger instead of cleaning up afterwards.",
        summary: "The programme grew from work at the US Environmental Protection Agency. Critics note that the principles do not say how to weigh one harm against another.",
        repliesTo: [
          {
            id: "chem-perkin",
            note: "Questions the wasteful and toxic routes that the synthetic chemical industry had taken for granted.",
            cross: false,
            kind: "reception"
          },
          {
            id: "chem-staudinger",
            note: "Asks that polymers and other products be made to break down after use.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Barry Trost on atom economy (1991)"
        ]
      },
      {
        id: "chem-click",
        title: "Click Chemistry and Bioorthogonal Reactions",
        author: "K. Barry Sharpless, Morten Meldal & Carolyn Bertozzi",
        year: "2001 – 2003",
        era: "chem-later",
        universalEra: "later",
        tradition: "elements-reactions",
        tagline: "A few fast, clean reactions join molecules like buckles, even inside living cells.",
        summary: "Sharpless called for simple reliable joining steps in place of ever longer syntheses. Bertozzi found versions that need no toxic copper and used them to watch sugars on cell surfaces.",
        repliesTo: [
          {
            id: "chem-staudinger",
            note: "Bertozzi's first cell reaction adapted one that Staudinger had found between azides and phosphines in 1919.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Rolf Huisgen's cycloadditions"
        ]
      },
      {
        id: "chem-graphene",
        title: "Electric Field Effect in Atomically Thin Carbon Films",
        author: "Andre Geim, Konstantin Novoselov and colleagues",
        year: "2004",
        era: "chem-later",
        universalEra: "later",
        tradition: "materials-industry",
        tagline: "Sticky tape peels graphite down to a single sheet of atoms, a material that had not been expected to be stable.",
        summary: "Graphene is very strong and conducts electricity in unusual ways. Large commercial uses have come more slowly than early reports promised.",
        repliesTo: [
          {
            id: "chem-pauling",
            note: "Pauling had described graphite as giant flat molecules stacked in layers; the experiment studies one of them alone.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "P. R. Wallace's band theory of graphite (1947)"
        ]
      }
    ]
  });
})();

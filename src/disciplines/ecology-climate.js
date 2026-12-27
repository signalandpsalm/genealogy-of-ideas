(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];
  window.GenealogyDisciplines.push({
    "id": "ecology-climate",
    "name": "Ecology & Climate",
    "shortName": "Ecology & Climate",
    "color": "#216643",
    "soft": "#dcfce7",
    "subtitle": "How scientists measure changes in living systems and how communities debate responsibility for land, resources and a changing atmosphere.",
    "emptyIntro": "Select a work to explore the arguments it answers and the debates that followed.",
    "storageKeys": {
      "books": "ptree_custom_books_v1:ecology-climate",
      "progress": "ptree_progress_v1:ecology-climate"
    },
    "traditions": [
      {
        "id": "natural-history",
        "label": "Natural History & Ecology",
        "color": "#0f766e",
        "soft": "#ccfbf1"
      },
      {
        "id": "eco-philosophy",
        "label": "Environmental Philosophy",
        "color": "#1d4ed8",
        "soft": "#dbeafe"
      },
      {
        "id": "conservation",
        "label": "Conservation",
        "color": "#b91c1c",
        "soft": "#fee2e2"
      },
      {
        "id": "earth-climate",
        "label": "Earth Systems & Climate",
        "color": "#7e22ce",
        "soft": "#f3e8ff"
      },
      {
        "id": "limits-economy",
        "label": "Resources & Growth",
        "color": "#a16207",
        "soft": "#fef3c7"
      },
      {
        "id": "eco-justice",
        "label": "Environmental Justice",
        "color": "#be185d",
        "soft": "#fce7f3"
      }
    ],
    "eras": [
      {
        "id": "eco-antiquity-roots",
        "label": "Ancient Roots",
        "period": "Before 300 BCE",
        "universalEra": "antiquity-roots"
      },
      {
        "id": "eco-early-medieval",
        "label": "Early Middle Ages",
        "period": "500 – 999",
        "universalEra": "early-medieval"
      },
      {
        "id": "eco-early-modern",
        "label": "Early Modern",
        "period": "1600 – 1769",
        "universalEra": "early-modern"
      },
      {
        "id": "eco-revolution-idealism",
        "label": "Revolution & Reform",
        "period": "1770 – 1839",
        "universalEra": "revolution-idealism"
      },
      {
        "id": "eco-radical-19c",
        "label": "The Long 19th Century",
        "period": "1840 – 1899",
        "universalEra": "radical-19c"
      },
      {
        "id": "eco-twentieth-century",
        "label": "The 20th Century",
        "period": "1900 – 1969",
        "universalEra": "twentieth-century"
      },
      {
        "id": "eco-later",
        "label": "Contemporary Debates",
        "period": "1970 onward",
        "universalEra": "later"
      }
    ],
    "corePath": [
      "eco-critias",
      "eco-marsh",
      "eco-warming",
      "eco-gleason",
      "eco-lindeman",
      "eco-keeling",
      "eco-manabe",
      "eco-limits",
      "eco-maathai",
      "eco-ipcc",
      "eco-planetary",
      "eco-paris"
    ],
    "books": [
      {
        "id": "eco-critias",
        "title": "Critias (the Stripped Hills of Attica)",
        "author": "Plato",
        "year": "c. 360 BC",
        "era": "eco-antiquity-roots",
        "universalEra": "antiquity-roots",
        "tradition": "natural-history",
        "tagline": "Describes Attica as a body wasted by disease, its soil washed off the hills.",
        "summary": "In an unfinished dialogue about Atlantis, Plato says the once wooded mountains around Athens lost their earth and springs, leaving bones where there had been flesh. The passage is widely quoted as an early account of erosion, though it is set in myth.",
        "repliesTo": []
      },
      {
        "id": "eco-ikhwan",
        "title": "The Case of the Animals versus Man",
        "author": "The Brethren of Purity (Ikhwān al-Ṣafāʾ)",
        "year": "c. 960 – 980",
        "era": "eco-early-medieval",
        "universalEra": "early-medieval",
        "tradition": "eco-philosophy",
        "tagline": "The animals take humankind to court and ask by what right they are enslaved.",
        "summary": "In this fable from the Epistles, beasts and birds plead before the king of the jinn against human mastery. Humans win in the end, but only because some of them can attain holiness, not because of strength or skill.",
        "repliesTo": [
          {
            "id": "eco-critias",
            "note": "Both make a story carry a judgement on human use of the living world; no direct debt to the Critias is known.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Qurʾanic verses on animals as communities, and the Indian animal fables of Kalīla wa-Dimna"
        ]
      },
      {
        "id": "eco-banzan",
        "title": "Daigaku wakumon (Questions on the Great Learning)",
        "author": "Kumazawa Banzan",
        "year": "c. 1686 – 1687",
        "era": "eco-early-modern",
        "universalEra": "early-modern",
        "tradition": "conservation",
        "tagline": "Warns a shogun's government that bare mountains bring floods and ruin.",
        "summary": "Banzan, who had served in Okayama, argued that felling and overuse of the hills silted rivers and weakened the country, and urged planting and restraint. The memorial's criticism of policy led to his confinement.",
        "repliesTo": [
          {
            "id": "eco-critias",
            "note": "Observes a similar chain from lost forest to lost soil and water, independently.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The Confucian Great Learning and the ideal of benevolent government"
        ]
      },
      {
        "id": "eco-carlowitz",
        "title": "Sylvicultura oeconomica",
        "author": "Hans Carl von Carlowitz",
        "year": "1713",
        "era": "eco-early-modern",
        "universalEra": "early-modern",
        "tradition": "conservation",
        "tagline": "Asks for a use of forests that is 'continual, steady and sustained'.",
        "summary": "A Saxon mining official facing a shortage of timber for smelters urged sowing and planting so that cutting never exceeded growth. The German forestry term Nachhaltigkeit, sustainability, goes back to his wording.",
        "repliesTo": [
          {
            "id": "eco-banzan",
            "note": "Another official answering wood shortage with replanting in the same decades, without contact.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "John Evelyn's Sylva (1664) and Colbert's French forest ordinance (1669)"
        ]
      },
      {
        "id": "eco-oeconomia",
        "title": "Oeconomia naturae (The Economy of Nature)",
        "author": "Carl Linnaeus (defended by Isaac Biberg)",
        "year": "1749",
        "era": "eco-early-modern",
        "universalEra": "early-modern",
        "tradition": "natural-history",
        "tagline": "Pictures nature as a divinely balanced household in which every species has its office.",
        "summary": "The Uppsala dissertation described propagation, preservation and destruction keeping species in proportion. The balance was God's design, but the questions it raised, about food, numbers and place, became those of ecology.",
        "repliesTo": [],
        "repliesToExternal": [
          "Physico-theology: John Ray's and William Derham's proofs of design in nature"
        ]
      },
      {
        "id": "eco-gilbert-white",
        "title": "The Natural History and Antiquities of Selborne",
        "author": "Gilbert White",
        "year": "1789",
        "era": "eco-revolution-idealism",
        "universalEra": "revolution-idealism",
        "tradition": "natural-history",
        "tagline": "A country curate watches one parish closely for decades.",
        "summary": "White's letters record swifts, harvest mice and earthworms alive in their setting instead of dead in a cabinet. He saw that worms, though despised, keep the soil open and fertile.",
        "repliesTo": [
          {
            "id": "eco-oeconomia",
            "note": "Follows living relations in one place where Linnaeus had set out a general economy of nature.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-walden",
        "title": "Walden; or, Life in the Woods",
        "author": "Henry David Thoreau",
        "year": "1854",
        "era": "eco-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "eco-philosophy",
        "tagline": "Two years by a pond test how little a person needs.",
        "summary": "Thoreau joined an economy of simple living to exact notes on ice, plants and animals. Scientists now use his Concord flowering records to measure warming; critics point out how near he stayed to town and family support.",
        "repliesTo": [
          {
            "id": "eco-gilbert-white",
            "note": "Owned and read Selborne, and brings its close local record to a New England town.",
            "kind": "inheritance",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Emerson's Nature (1836)"
        ]
      },
      {
        "id": "eco-marsh",
        "title": "Man and Nature",
        "author": "George Perkins Marsh",
        "year": "1864",
        "era": "eco-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "conservation",
        "tagline": "Shows that human action, above all clearing forests, can ruin whole countries.",
        "summary": "Drawing on Vermont and the Mediterranean, Marsh argued that people disturb harmonies they do not understand and must restore what they damage. The book influenced American forest reserves.",
        "repliesTo": [
          {
            "id": "eco-carlowitz",
            "note": "Builds on the European forestry literature that descended from Carlowitz's generation.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-critias",
            "note": "Reads the Mediterranean's bare hills as the consequence of ancient land use, as Plato's passage had pictured them.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-mobius",
        "title": "Die Auster und die Austernwirthschaft",
        "author": "Karl Möbius",
        "year": "1877",
        "era": "eco-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "natural-history",
        "tagline": "An oyster bank is a community of living things, a biocoenosis.",
        "summary": "Asked whether oyster farming could be extended on the German coast, Möbius explained that each bed holds a characteristic set of species in numbers fixed by conditions, and that overfishing had destroyed rich beds elsewhere.",
        "repliesTo": [
          {
            "id": "eco-oeconomia",
            "note": "Replaces the providential balance of nature with a measurable community limited by its surroundings.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-warming",
        "title": "Plantesamfund (Plant Communities)",
        "author": "Eugenius Warming",
        "year": "1895",
        "era": "eco-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "natural-history",
        "tagline": "The first textbook of ecology asks why plants grow together where they do.",
        "summary": "From field work in Brazil, Greenland and Denmark, Warming explained vegetation by water, soil, light and the relations between plants. German and English versions spread it to Tansley, Clements and Cowles.",
        "repliesTo": [
          {
            "id": "eco-mobius",
            "note": "Takes up the community concept and works it out for plants.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-muir",
        "title": "Our National Parks",
        "author": "John Muir",
        "year": "1901",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "conservation",
        "tagline": "Tells tired city people that going to the mountains is going home.",
        "summary": "Collected from magazine essays, the book won support for protecting wild scenery for its own sake and for the spirit. Muir's parks were also Native homelands, a fact he largely passed over.",
        "repliesTo": [
          {
            "id": "eco-walden",
            "note": "Read and annotated Thoreau, and turns his praise of wildness into a political campaign.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "eco-marsh",
            "note": "Shares the alarm over forests but defends them for beauty and worship, not only for water and timber.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-pinchot",
        "title": "The Fight for Conservation",
        "author": "Gifford Pinchot",
        "year": "1910",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "conservation",
        "tagline": "Conservation means use, for the greatest good of the greatest number for the longest time.",
        "summary": "The first chief of the US Forest Service defended managed use of forests and water against private waste. He supported the Hetch Hetchy dam in Yosemite, over which he and Muir finally parted.",
        "repliesTo": [
          {
            "id": "eco-muir",
            "note": "Opposes preservation without use: resources are to be developed for the present generation as well as the next.",
            "cross": false
          },
          {
            "id": "eco-carlowitz",
            "note": "Trained in the French and German forestry of sustained yield and applied it to federal land.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "eco-marsh",
            "note": "Called Man and Nature epoch-making.",
            "kind": "reception",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-minakata",
        "title": "Letters against the Merging of Shrines (Minakata nisho)",
        "author": "Minakata Kumagusu",
        "year": "1911",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "conservation",
        "tagline": "Defends village shrine groves as places where plants, customs and people depend on each other.",
        "summary": "The naturalist opposed a government policy that closed small shrines and sold their old trees. He used the word 'ecology' in his protest, and was briefly jailed; Kashima island was later protected.",
        "repliesTo": [
          {
            "id": "eco-warming",
            "note": "Uses the new science of ecology, which he knew from Western literature, to defend a grove as an interrelated whole.",
            "kind": "borrowing",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-clements",
        "title": "Plant Succession",
        "author": "Frederic Clements",
        "year": "1916",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "natural-history",
        "tagline": "Vegetation grows, matures and heals like an organism until it reaches a climax.",
        "summary": "Clements described the stages by which bare ground turns into the stable community set by its climate. The idea shaped range management and conservation for decades.",
        "repliesTo": [
          {
            "id": "eco-warming",
            "note": "Turns Warming's description of communities into a law of their development.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-gleason",
        "title": "The Individualistic Concept of the Plant Association",
        "author": "Henry Gleason",
        "year": "1926",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "natural-history",
        "tagline": "A plant community is a coincidence of species, not an organism.",
        "summary": "Gleason argued that each species arrives and survives on its own terms, so no two stands are alike. Ignored at first, the view gained ground in the 1950s through gradient studies.",
        "repliesTo": [
          {
            "id": "eco-clements",
            "note": "Denies that vegetation is a super-organism with a predictable life cycle.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-vernadsky",
        "title": "The Biosphere (Биосфера)",
        "author": "Vladimir Vernadsky",
        "year": "1926",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "earth-climate",
        "tagline": "Living matter is a geological force that has remade the planet's surface and air.",
        "summary": "The Russian mineralogist treated life as a whole that captures solar energy and moves elements through the crust, oceans and atmosphere. Little known in the West for decades, the book was later claimed as a forerunner of Gaia and Earth system science.",
        "repliesTo": [],
        "repliesToExternal": [
          "Eduard Suess's word 'biosphere' (1875) and Vasily Dokuchaev's soil science"
        ]
      },
      {
        "id": "eco-callendar",
        "title": "The Artificial Production of Carbon Dioxide and Its Influence on Temperature",
        "author": "Guy Stewart Callendar",
        "year": "1938",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "earth-climate",
        "tagline": "A steam engineer says burning coal has already warmed the world.",
        "summary": "Callendar compiled station records and carbon dioxide measurements and calculated that emissions explained part of a half-degree rise. Meteorologists were sceptical, and he himself thought the warming would be helpful.",
        "repliesTo": [],
        "repliesToExternal": [
          "Svante Arrhenius's 1896 calculation, and the later belief that oceans and saturated absorption made it irrelevant"
        ]
      },
      {
        "id": "eco-lindeman",
        "title": "The Trophic-Dynamic Aspect of Ecology",
        "author": "Raymond Lindeman",
        "year": "1942",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "natural-history",
        "tagline": "Follows energy through a bog lake from sunlight to predators.",
        "summary": "Lindeman measured how much energy each feeding level passes to the next and how much is lost. First rejected as too theoretical, the paper appeared after his death at 27, with support from G. Evelyn Hutchinson.",
        "repliesTo": [
          {
            "id": "eco-mobius",
            "note": "Turns the community of species into a system of energy flows.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-vernadsky",
            "note": "Hutchinson, his mentor, brought Vernadsky's biogeochemistry to Yale.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-vogt-osborn",
        "title": "Road to Survival & Our Plundered Planet",
        "author": "William Vogt & Fairfield Osborn",
        "year": "1948",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "limits-economy",
        "tagline": "Two bestsellers warn that people are outrunning the soil that feeds them.",
        "summary": "Vogt popularized carrying capacity as a limit on nations; Osborn described worldwide soil loss. Both linked conservation to population control, and Vogt's harsh remarks about aid to poor countries were criticized at once.",
        "repliesTo": [
          {
            "id": "eco-marsh",
            "note": "Repeats Marsh's warning on a world scale after the Dust Bowl and the war.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-odum",
        "title": "Fundamentals of Ecology",
        "author": "Eugene Odum (with Howard T. Odum)",
        "year": "1953",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "natural-history",
        "tagline": "Teaches ecology from the whole system down, beginning with the ecosystem.",
        "summary": "The textbook made energy flow and nutrient cycles the core of the field and trained a generation of environmentalists. Later ecologists doubted its picture of nature moving toward balance.",
        "repliesTo": [
          {
            "id": "eco-lindeman",
            "note": "Makes the energy approach the framework of the whole subject.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-clements",
            "note": "Keeps the idea that ecosystems develop toward a mature, stable state.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-revelle",
        "title": "Carbon Dioxide Exchange between Atmosphere and Ocean",
        "author": "Roger Revelle & Hans Suess",
        "year": "1957",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "earth-climate",
        "tagline": "Humanity is carrying out a large-scale geophysical experiment that cannot be repeated.",
        "summary": "The authors found that sea water's chemistry resists taking up extra carbon dioxide, so much of what is burned may stay in the air. Revelle then helped to fund continuous measurement.",
        "repliesTo": [
          {
            "id": "eco-callendar",
            "note": "Takes up Callendar's claim that carbon dioxide is accumulating and tests how much the oceans remove.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-keeling",
        "title": "The Concentration and Isotopic Abundances of Carbon Dioxide in the Atmosphere",
        "author": "Charles David Keeling",
        "year": "1958 – 1960",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "earth-climate",
        "tagline": "Precise measurements show the air breathing with the seasons and filling with carbon.",
        "summary": "Starting at Mauna Loa and the South Pole in 1958, Keeling found a regular yearly cycle and a small rise. The curve has been continued since and is the basic record of fossil carbon in the air.",
        "repliesTo": [
          {
            "id": "eco-revelle",
            "note": "Was hired at Scripps in the programme Revelle set up, and supplies the direct record his argument needed.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-callendar",
            "note": "Replaces the scattered old measurements on which Callendar had relied.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-bookchin",
        "title": "Ecology and Revolutionary Thought",
        "author": "Murray Bookchin",
        "year": "1964",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "eco-philosophy",
        "tagline": "The domination of nature begins in the domination of human by human.",
        "summary": "Bookchin argued that ecology is a critical science whose demands for diversity and local balance point to a decentralized, stateless society. The idea became social ecology.",
        "repliesTo": [],
        "repliesToExternal": [
          "Peter Kropotkin's anarchism and Marx's critique of capitalism"
        ]
      },
      {
        "id": "eco-lynn-white",
        "title": "The Historical Roots of Our Ecologic Crisis",
        "author": "Lynn White Jr.",
        "year": "1967",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "eco-philosophy",
        "tagline": "Blames Western Christianity's view of human mastery for the environmental crisis.",
        "summary": "A historian of medieval technology argued that science joined to technology inherited the belief that nature exists to serve people, and proposed Francis of Assisi as patron saint of ecologists. Theologians and historians have disputed the thesis ever since.",
        "repliesTo": [
          {
            "id": "eco-marsh",
            "note": "Moves the cause of damage from ignorance to religious belief.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-manabe",
        "title": "Thermal Equilibrium of the Atmosphere with a Given Distribution of Relative Humidity",
        "author": "Syukuro Manabe & Richard Wetherald",
        "year": "1967",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "earth-climate",
        "tagline": "A computer model of a column of air gives doubled carbon dioxide a temperature: about two degrees.",
        "summary": "By including convection and water vapour the model avoided the errors of surface-only calculations. It also predicted a warming lower and a cooling upper atmosphere, later observed. Manabe shared the 2021 Nobel Prize in Physics.",
        "repliesTo": [
          {
            "id": "eco-callendar",
            "note": "Replaces the surface energy balance with one for the whole column of air.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-ehrlich",
        "title": "The Population Bomb",
        "author": "Paul Ehrlich (with Anne Ehrlich)",
        "year": "1968",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "limits-economy",
        "tagline": "Predicts that hundreds of millions will starve in the 1970s.",
        "summary": "The bestseller called for population control, by compulsion if need be. Famines on the scale predicted did not come, birth rates fell, and critics hold that such alarm helped to justify coercive sterilization, notably in India.",
        "repliesTo": [
          {
            "id": "eco-vogt-osborn",
            "note": "Ehrlich read Vogt as a student and renews his warning.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-hardin",
        "title": "The Tragedy of the Commons",
        "author": "Garrett Hardin",
        "year": "1968",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "limits-economy",
        "tagline": "Each herder gains by adding a cow, and together they ruin the pasture.",
        "summary": "Hardin used an 1833 example by William Forster Lloyd to argue that freedom in a commons, including freedom to breed, brings ruin to all, and that only private property or coercion helps. He later admitted he should have said 'unmanaged' commons; his views on immigration drew lasting criticism.",
        "repliesTo": [
          {
            "id": "eco-vogt-osborn",
            "note": "Gives the postwar population warning a general model of individual gain and collective loss.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "William Forster Lloyd's Two Lectures on the Checks to Population (1833)"
        ]
      },
      {
        "id": "eco-minamata",
        "title": "Kugai jōdo (Paradise in the Sea of Sorrow)",
        "author": "Ishimure Michiko",
        "year": "1969",
        "era": "eco-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "eco-justice",
        "tagline": "Speaks for fishing families poisoned by a chemical factory's mercury.",
        "summary": "Ishimure mixed testimony, medical reports and dialect voices from Minamata, where Chisso's waste had contaminated fish and people. She turned down a major prize for the book and worked beside the patients in their campaign.",
        "repliesTo": [
          {
            "id": "eco-minakata",
            "note": "Stands in a line of local Japanese protest that joins living places to the communities who use them.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The poisoning at Minamata, officially recognized in 1956"
        ]
      },
      {
        "id": "eco-georgescu",
        "title": "The Entropy Law and the Economic Process",
        "author": "Nicholas Georgescu-Roegen",
        "year": "1971",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Economies run on low entropy and cannot escape the second law of thermodynamics.",
        "summary": "The Romanian-born economist argued that production turns useful resources into waste irreversibly, so standard models of circular flow are misleading. The book founded much of ecological economics.",
        "repliesTo": [],
        "repliesToExternal": [
          "Neoclassical production theory and classical thermodynamics"
        ]
      },
      {
        "id": "eco-limits",
        "title": "The Limits to Growth",
        "author": "Donella Meadows, Dennis Meadows, Jørgen Randers & William Behrens",
        "year": "1972",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "A computer model links population, industry, food, resources and pollution, and usually overshoots.",
        "summary": "Commissioned by the Club of Rome, the MIT team ran scenarios, not forecasts: with growth unchanged, decline came within a century, but early limits could avoid it. Economists objected that prices and technology were left out.",
        "repliesTo": [
          {
            "id": "eco-ehrlich",
            "note": "Replaces the prophecy of famine with a system of interacting feedbacks.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-hardin",
            "note": "Shares the concern with exponential growth in a finite world.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-naess",
        "title": "The Shallow and the Deep, Long-Range Ecology Movement",
        "author": "Arne Næss",
        "year": "1973",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-philosophy",
        "tagline": "Asks for more than cleaner rivers for rich countries: an equal right of all life to live and blossom.",
        "summary": "The Norwegian philosopher contrasted a shallow fight against pollution with a deep movement that rejects the picture of humans as separate from their environment. He named Rachel Carson as its starting point and Spinoza and Gandhi among its sources.",
        "repliesTo": [
          {
            "id": "eco-lynn-white",
            "note": "Accepts that the crisis lies in worldview, and offers a new one.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Spinoza's Ethics and Gandhi's nonviolence"
        ]
      },
      {
        "id": "eco-molina",
        "title": "Stratospheric Sink for Chlorofluoromethanes",
        "author": "Mario Molina & F. Sherwood Rowland",
        "year": "1974",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Harmless spray-can gases drift upward and destroy ozone.",
        "summary": "The Nature paper showed that chlorine freed from CFCs in the stratosphere would break down ozone in a long chain. Industry contested it until the Antarctic ozone hole was reported in 1985; the authors shared the 1995 Nobel Prize in Chemistry.",
        "repliesTo": [
          {
            "id": "eco-keeling",
            "note": "Like the carbon record, starts from the fact that a gas released at ground level accumulates worldwide; Lovelock had measured CFCs in the air.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Paul Crutzen's work on nitrogen oxides and ozone (1970)"
        ]
      },
      {
        "id": "eco-chipko",
        "title": "The Chipko Movement",
        "author": "Gaura Devi, Chandi Prasad Bhatt, Sunderlal Bahuguna & the villagers of Garhwal",
        "year": "1973 – 1974",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "Himalayan villagers hold on to trees to stop the loggers.",
        "summary": "In 1974 Gaura Devi and other women of Reni turned back a felling crew. The movement asked for local control of forests and led to a felling ban in the hills; later writers disagree over whether it was mainly ecological, feminist or economic.",
        "repliesTo": [],
        "repliesToExternal": [
          "Gandhian constructive work in the hills and earlier forest protests under colonial rule"
        ]
      },
      {
        "id": "eco-gaia",
        "title": "Atmospheric Homeostasis by and for the Biosphere: the Gaia Hypothesis",
        "author": "James Lovelock & Lynn Margulis",
        "year": "1974 / 1979",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Life keeps the planet fit for life.",
        "summary": "Comparing Earth's strange air with that of dead Mars, Lovelock suggested that organisms regulate climate and chemistry; Margulis supplied the microbes. His 1979 book made the idea famous and controversial.",
        "repliesTo": [
          {
            "id": "eco-vernadsky",
            "note": "Reaches a similar view of life as a planetary force; Lovelock learned of Vernadsky only later.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "NASA's search for life on Mars"
        ]
      },
      {
        "id": "eco-maathai",
        "title": "The Green Belt Movement",
        "author": "Wangari Maathai",
        "year": "1977 –",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "Kenyan women are paid to plant trees, and learn to challenge a government.",
        "summary": "Tree nurseries run by rural women provided fuel, soil cover and income, and became a school for democracy. Maathai was beaten and jailed for opposing land grabs, and received the 2004 Nobel Peace Prize.",
        "repliesTo": [
          {
            "id": "eco-chipko",
            "note": "Arises independently in the same years from rural women's need for wood and water.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-charney",
        "title": "Carbon Dioxide and Climate: A Scientific Assessment",
        "author": "Jule Charney & the US National Research Council study group",
        "year": "1979",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Finds no reason to doubt that doubled carbon dioxide will warm the world by about three degrees.",
        "summary": "The panel compared the models of Manabe and James Hansen and gave a range of 1.5 to 4.5 degrees. It warned that the ocean's delay means waiting to see the change could be waiting too long.",
        "repliesTo": [
          {
            "id": "eco-manabe",
            "note": "Uses Manabe's models as one of its two main sources.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-keeling",
            "note": "Takes the measured rise in carbon dioxide as its starting point.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-merchant",
        "title": "The Death of Nature: Women, Ecology and the Scientific Revolution",
        "author": "Carolyn Merchant",
        "year": "1980",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-philosophy",
        "tagline": "Traces how a living mother earth became a machine to be opened and used.",
        "summary": "Merchant linked the mechanical science of the seventeenth century, early capitalism and the control of women. Historians of science have disputed her reading of Francis Bacon's metaphors.",
        "repliesTo": [
          {
            "id": "eco-lynn-white",
            "note": "Moves the turning point from medieval Christianity to the Scientific Revolution.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-simon",
        "title": "The Ultimate Resource",
        "author": "Julian Simon",
        "year": "1980 – 1981",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Human ingenuity makes resources more plentiful, not less.",
        "summary": "Simon argued that scarcity raises prices, prices call forth substitutes, and more people mean more inventors. In 1980 he bet Ehrlich that five metals would become cheaper by 1990, and won; other start dates would have given other results.",
        "repliesTo": [
          {
            "id": "eco-ehrlich",
            "note": "Rejects the claim that population growth brings scarcity, and settles one test of it by wager.",
            "cross": false
          },
          {
            "id": "eco-limits",
            "note": "Denies that fixed resource stocks are a meaningful limit.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-doolittle",
        "title": "Is Nature Really Motherly? & The Extended Phenotype",
        "author": "W. Ford Doolittle & Richard Dawkins",
        "year": "1981 – 1982",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Asks how natural selection could ever produce a planet that looks after itself.",
        "summary": "Doolittle and Dawkins objected that Earth does not compete with other planets and that organisms do not act for the common good. Lovelock replied with Daisyworld, a model in which regulation arises without foresight.",
        "repliesTo": [
          {
            "id": "eco-gaia",
            "note": "Rejects the hypothesis as teleological and without a mechanism in evolution.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-brundtland",
        "title": "Our Common Future",
        "author": "World Commission on Environment and Development (Gro Harlem Brundtland)",
        "year": "1987",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Meet present needs without preventing future generations from meeting theirs.",
        "summary": "The report made 'sustainable development' the common language of diplomacy and joined poverty to environment. Critics say that by calling for more growth it avoided the conflict it described.",
        "repliesTo": [
          {
            "id": "eco-limits",
            "note": "Replaces the call to halt growth with a call to change its quality.",
            "cross": false
          },
          {
            "id": "eco-carlowitz",
            "note": "Extends to the whole economy a principle first formulated for forests; the line runs through the forestry term.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-montreal",
        "title": "Montreal Protocol on Substances that Deplete the Ozone Layer",
        "author": "24 states and the European Community (UNEP)",
        "year": "1987",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Governments agree to phase out profitable chemicals before all the evidence is in.",
        "summary": "The treaty set timetables, gave developing countries a delay and later a fund, and could be tightened as science advanced. It is now ratified by every UN member, and the ozone layer is slowly recovering.",
        "repliesTo": [
          {
            "id": "eco-molina",
            "note": "Puts into law the limits that the 1974 finding implied.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-shiva",
        "title": "Staying Alive: Women, Ecology and Survival in India",
        "author": "Vandana Shiva",
        "year": "1988",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "Calls Western development 'maldevelopment' that destroys women's knowledge and work.",
        "summary": "Shiva criticized scientific forestry, dams and the Green Revolution, taking Chipko as evidence that peasant women defend life. Bina Agarwal and others replied that she treats Indian women as one and overlooks class, caste and property.",
        "repliesTo": [
          {
            "id": "eco-chipko",
            "note": "Took part in the movement and presents it as women's ecological resistance.",
            "kind": "reception",
            "cross": false
          },
          {
            "id": "eco-merchant",
            "note": "Extends Merchant's account of the Scientific Revolution to colonial and development policy.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-guha",
        "title": "Radical American Environmentalism and Wilderness Preservation: A Third World Critique",
        "author": "Ramachandra Guha",
        "year": "1989",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "Tells deep ecologists that saving wilderness can mean evicting the poor.",
        "summary": "Guha argued that American preservation, exported as tiger reserves and parks, ignores overconsumption and militarism, while movements in India and Germany join ecology to livelihood and equity.",
        "repliesTo": [
          {
            "id": "eco-naess",
            "note": "Criticizes deep ecology, chiefly in its American form, for putting wilderness before social justice.",
            "cross": false
          },
          {
            "id": "eco-muir",
            "note": "Treats the national park ideal as a product of one country's history, not a universal model.",
            "cross": false
          },
          {
            "id": "eco-chipko",
            "note": "Relies on his own history of the Himalayan forest protests.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-ipcc",
        "title": "The IPCC Assessment Reports",
        "author": "Intergovernmental Panel on Climate Change",
        "year": "1990 –",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Thousands of studies are weighed, and governments approve the summary line by line.",
        "summary": "Set up in 1988, the panel issued its first assessment in 1990 and stated in 2021 that human influence on warming is unequivocal. Critics have said both that its consensus process is too cautious and that it is too close to politics.",
        "repliesTo": [
          {
            "id": "eco-charney",
            "note": "Repeats Charney's kind of expert judgement at world scale; its first sensitivity range was the same.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-montreal",
            "note": "Follows the example of joining periodic scientific assessment to negotiation.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-env-justice",
        "title": "Toxic Wastes and Race, Dumping in Dixie & the Principles of Environmental Justice",
        "author": "Robert Bullard; United Church of Christ; First National People of Color Environmental Leadership Summit",
        "year": "1987 – 1991",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "Shows that hazardous waste in the United States is sited by race.",
        "summary": "After protests in Warren County, North Carolina, in 1982, the church's study found race the strongest predictor of where commercial waste facilities stood. Bullard's book documented Southern Black communities, and the 1991 summit wrote seventeen principles.",
        "repliesTo": [
          {
            "id": "eco-muir",
            "note": "Redefines environment as where people live, work and play, not only the distant wilderness of the older movement.",
            "cross": false
          },
          {
            "id": "eco-minamata",
            "note": "Both begin with communities poisoned because they counted for little; no direct influence is documented here.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The US civil rights movement"
        ]
      },
      {
        "id": "eco-cronon",
        "title": "The Trouble with Wilderness",
        "author": "William Cronon",
        "year": "1995",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-philosophy",
        "tagline": "Wilderness is a human invention, and worshipping it lets us off the hook at home.",
        "summary": "The historian traced the idea from biblical waste to romantic sublime and American frontier myth, and noted that parks were made by removing Native peoples. Several conservationists feared he was giving arguments to their opponents.",
        "repliesTo": [
          {
            "id": "eco-muir",
            "note": "Reads Muir's sacred wilderness as a cultural product of the late nineteenth century.",
            "cross": false
          },
          {
            "id": "eco-walden",
            "note": "Questions the use made of Thoreau's line that in wildness is the preservation of the world.",
            "cross": false
          },
          {
            "id": "eco-guha",
            "note": "Agrees that the cult of wilderness does harm when exported.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-anthropocene",
        "title": "The 'Anthropocene'",
        "author": "Paul Crutzen & Eugene Stoermer",
        "year": "2000",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Proposes that humans have ended the Holocene and begun a new epoch.",
        "summary": "The two-page note listed human changes to land, rivers, nitrogen and climate, and suggested the late eighteenth century as a start. In 2024 geologists voted down a formal epoch starting in the 1950s, but the word has spread far beyond geology.",
        "repliesTo": [
          {
            "id": "eco-vernadsky",
            "note": "Cites Vernadsky among those who had already seen humanity as a growing geological force.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "eco-marsh",
            "note": "Cites Marsh as an early witness to human modification of the Earth.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-lomborg",
        "title": "The Skeptical Environmentalist",
        "author": "Bjørn Lomborg",
        "year": "1998 / 2001",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Argues with statistics that most environmental trends are getting better.",
        "summary": "The Danish political scientist set out to refute Julian Simon and came to agree with much of what he said. Scientists accused him of selective use of evidence; a Danish finding against the book was later set aside by the science ministry.",
        "repliesTo": [
          {
            "id": "eco-simon",
            "note": "Began as a test of Simon's claims and ends by defending many of them.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-limits",
            "note": "Attacks what he calls the litany of ever-worsening scarcity.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-latouche",
        "title": "Petit traité de la décroissance sereine (Farewell to Growth)",
        "author": "Serge Latouche",
        "year": "2007",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Rich societies should plan to produce and consume less.",
        "summary": "Latouche presented degrowth as leaving the religion of growth, not as recession, through re-evaluating, relocalizing and sharing. Critics on left and right ask how jobs, welfare and poor countries would fare.",
        "repliesTo": [
          {
            "id": "eco-georgescu",
            "note": "Takes the word décroissance from the 1979 French edition of Georgescu-Roegen's essays.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "eco-brundtland",
            "note": "Calls sustainable development a contradiction in terms.",
            "cross": false
          },
          {
            "id": "eco-limits",
            "note": "Revives the case against endless growth.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-planetary",
        "title": "A Safe Operating Space for Humanity",
        "author": "Johan Rockström, Will Steffen & colleagues",
        "year": "2009",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Names nine boundaries the Earth system should not be pushed across.",
        "summary": "The Nature article proposed numbers for climate, biodiversity loss, nitrogen, ozone and other processes, and judged three already exceeded. Critics doubt that some have global thresholds, or object that the scheme says little about who caused the damage.",
        "repliesTo": [
          {
            "id": "eco-limits",
            "note": "Replaces running out of resources with destabilizing the Earth system.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-anthropocene",
            "note": "Defines the safe state as the Holocene that the Anthropocene is ending.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-oreskes",
        "title": "Merchants of Doubt",
        "author": "Naomi Oreskes & Erik Conway",
        "year": "2010",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Follows a few physicists from defending tobacco to denying warming.",
        "summary": "The historians showed that the same Cold War scientists and institutes questioned findings on smoking, acid rain, ozone and climate, driven by opposition to regulation. Some of those named, and their defenders, rejected the account.",
        "repliesTo": [
          {
            "id": "eco-ipcc",
            "note": "Explains why public dispute continued after the scientific assessments agreed.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-montreal",
            "note": "Uses the ozone controversy as one of its cases.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-kimmerer",
        "title": "Braiding Sweetgrass",
        "author": "Robin Wall Kimmerer",
        "year": "2013",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "eco-justice",
        "tagline": "A Potawatomi botanist asks what the plants would say about gratitude and giving back.",
        "summary": "Kimmerer sets Indigenous teaching beside plant science, as in her student's experiment showing that sweetgrass grows better where it is harvested with care. The honourable harvest replaces resource use with reciprocity.",
        "repliesTo": [
          {
            "id": "eco-cronon",
            "note": "Answers the split between people and wild nature with a tradition in which human use can help the land.",
            "kind": "parallel",
            "cross": false
          },
          {
            "id": "eco-hardin",
            "note": "Presents shared land under obligations of gift, against the picture of a commons doomed by self-interest.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Potawatomi and Haudenosaunee teachings, including the Thanksgiving Address"
        ]
      },
      {
        "id": "eco-ecomodernist",
        "title": "An Ecomodernist Manifesto",
        "author": "John Asafu-Adjaye, Stewart Brand, Michael Shellenberger, Ted Nordhaus & others",
        "year": "2015",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Use technology to shrink the human footprint and leave more room for nature.",
        "summary": "Eighteen authors argued for cities, intensive farming and nuclear power as ways to decouple prosperity from environmental harm. Degrowth writers answered that decoupling fast enough has not been shown.",
        "repliesTo": [
          {
            "id": "eco-latouche",
            "note": "Rejects shrinking the economy as a way to protect nature.",
            "cross": false
          },
          {
            "id": "eco-naess",
            "note": "Rejects living in closer harmony with nature as a programme for billions of people.",
            "cross": false
          },
          {
            "id": "eco-simon",
            "note": "Shares his confidence in invention, but in the service of conservation.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-paris",
        "title": "The Paris Agreement",
        "author": "Parties to the UN Framework Convention on Climate Change",
        "year": "2015",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "earth-climate",
        "tagline": "Every country sets its own target to hold warming well below two degrees.",
        "summary": "The agreement aims for 1.5 degrees if possible and asks for new pledges every five years, without penalties. Island states won the lower figure; the pledges made so far would miss it.",
        "repliesTo": [
          {
            "id": "eco-ipcc",
            "note": "Rests on the panel's assessments and asked it for the 2018 report on 1.5 degrees.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "eco-montreal",
            "note": "Gives up the binding timetables that worked for ozone and relies on national pledges.",
            "cross": false
          }
        ]
      },
      {
        "id": "eco-saito",
        "title": "Hitoshinsei no 'Shihonron' (Capital in the Anthropocene; Slow Down)",
        "author": "Saitō Kōhei (斎藤幸平)",
        "year": "2020",
        "era": "eco-later",
        "universalEra": "later",
        "tradition": "limits-economy",
        "tagline": "Reads the late Marx as a degrowth communist and sells half a million copies in Japan.",
        "summary": "From Marx's notebooks on soil science and communal societies Saitō argued that green growth cannot stop warming and that the commons should be democratically managed. Other Marxists dispute both the reading of Marx and the politics.",
        "repliesTo": [
          {
            "id": "eco-latouche",
            "note": "Joins degrowth to a critique of capitalism that he finds missing in its first generation.",
            "cross": false
          },
          {
            "id": "eco-ecomodernist",
            "note": "Rejects the reliance on technology and decoupling, including its left-wing version.",
            "cross": false
          },
          {
            "id": "eco-anthropocene",
            "note": "Takes the term but names capital, not humanity in general, as the cause.",
            "cross": false
          }
        ]
      }
    ]
  });
})();

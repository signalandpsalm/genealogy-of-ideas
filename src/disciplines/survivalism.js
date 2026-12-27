(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];
  window.GenealogyDisciplines.push({
    "id": "survivalism",
    "name": "Survivalism & Self-Reliance",
    "shortName": "Survivalism",
    "color": "#3f6212",
    "soft": "#ecfccb",
    "subtitle": "How people have prepared for disaster and learned to live without help, and the argument over whether safety lies in a retreat or in neighbours.",
    "emptyIntro": "Select a work to see which earlier plans, manuals and stories it answers.",
    "storageKeys": {
      "books": "ptree_custom_books_v1:survivalism",
      "progress": "ptree_progress_v1:survivalism"
    },
    "traditions": [
      {
        "id": "self-reliance",
        "label": "Self-Reliance & Homesteading",
        "color": "#15803d",
        "soft": "#dcfce7"
      },
      {
        "id": "field-craft",
        "label": "Woodcraft & Field Survival",
        "color": "#a16207",
        "soft": "#fef3c7"
      },
      {
        "id": "civil-defence",
        "label": "Civil Defence & State Planning",
        "color": "#1d4ed8",
        "soft": "#dbeafe"
      },
      {
        "id": "retreat",
        "label": "Retreats & Prepping",
        "color": "#b91c1c",
        "soft": "#fee2e2"
      },
      {
        "id": "collapse",
        "label": "Collapse & Disaster Studies",
        "color": "#7e22ce",
        "soft": "#f3e8ff"
      },
      {
        "id": "fiction",
        "label": "Survival Stories",
        "color": "#0f766e",
        "soft": "#ccfbf1"
      }
    ],
    "eras": [
      {
        "id": "sv-antiquity-roots",
        "label": "Ancient Stores",
        "period": "Antiquity",
        "universalEra": "antiquity-roots"
      },
      {
        "id": "sv-early-modern",
        "label": "The Castaway",
        "period": "1700 – 1775",
        "universalEra": "early-modern"
      },
      {
        "id": "sv-revolution-idealism",
        "label": "Last Men",
        "period": "1775 – 1840",
        "universalEra": "revolution-idealism"
      },
      {
        "id": "sv-radical-19c",
        "label": "Self-Reliance & Woodcraft",
        "period": "1840 – 1899",
        "universalEra": "radical-19c"
      },
      {
        "id": "sv-twentieth-early",
        "label": "Scouts & Homesteads",
        "period": "1900 – 1949",
        "universalEra": "twentieth-century"
      },
      {
        "id": "sv-twentieth-century",
        "label": "Bomb Shelters & Retreats",
        "period": "1950 – 1989",
        "universalEra": "twentieth-century"
      },
      {
        "id": "sv-later",
        "label": "Preppers & Critics",
        "period": "Since 1990",
        "universalEra": "later"
      }
    ],
    "corePath": [
      "sv-defoe",
      "sv-emerson",
      "sv-kephart",
      "sv-kahn",
      "sv-shelter-ethics",
      "sv-tappan",
      "sv-mitchell",
      "sv-solnit"
    ],
    "books": [
      {
        "id": "sv-joseph",
        "title": "Joseph's Granaries (Genesis 41)",
        "author": "Israelite tradition",
        "year": "c. 6th – 5th c. BC",
        "era": "sv-antiquity-roots",
        "universalEra": "antiquity-roots",
        "tradition": "civil-defence",
        "tagline": "Store grain in seven good years to live through seven lean ones.",
        "summary": "Joseph reads Pharaoh's dream as a warning and has a fifth of each good harvest stored in the cities. When famine comes Egypt can eat, but the people sell their land to Pharaoh for food. Preppers quote the first half of the story; critics of central stores quote the second.",
        "repliesTo": []
      },
      {
        "id": "sv-aesop",
        "title": "The Ant and the Grasshopper",
        "author": "Attributed to Aesop",
        "year": "c. 6th c. BC (written down later)",
        "era": "sv-antiquity-roots",
        "universalEra": "antiquity-roots",
        "tradition": "self-reliance",
        "tagline": "Work in summer or go hungry in winter.",
        "summary": "An ant that stored food all summer refuses a hungry insect that spent the season singing. Most versions side with the ant, though later writers have found it heartless. Both readings return in modern quarrels over whether the prepared owe anything to the unprepared.",
        "repliesTo": []
      },
      {
        "id": "sv-defoe",
        "title": "Robinson Crusoe",
        "author": "Daniel Defoe",
        "year": "1719",
        "era": "sv-early-modern",
        "universalEra": "early-modern",
        "tradition": "fiction",
        "tagline": "A castaway rebuilds a household from wreckage, tools and careful lists.",
        "summary": "Crusoe survives on an island for twenty-eight years by salvage, farming, bookkeeping and prayer. The novel became the model for stories of solitary self-sufficiency. Later readers noticed what it takes for granted: a shipload of European goods, and mastery over Friday.",
        "repliesToExternal": [
          "Reports of the castaway Alexander Selkirk"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-last-man",
        "title": "The Last Man",
        "author": "Mary Shelley",
        "year": "1826",
        "era": "sv-revolution-idealism",
        "universalEra": "revolution-idealism",
        "tradition": "fiction",
        "tagline": "Plague empties the world until one man is left.",
        "summary": "Shelley sets a pandemic in the late twenty-first century that no government, faith or refuge can stop. Written after the deaths of her husband and most of her children, it is one of the first modern novels of human extinction, and it offers no comfort in survival itself.",
        "repliesTo": [
          {
            "id": "sv-defoe",
            "note": "Turns the lone survivor from a triumph of industry into a figure of grief.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-emerson",
        "title": "Self-Reliance",
        "author": "Ralph Waldo Emerson",
        "year": "1841",
        "era": "sv-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "self-reliance",
        "tagline": "Trust yourself: society conspires against the independence of its members.",
        "summary": "Emerson's essay is about thinking for oneself, not storing food. Yet it gave American self-sufficiency its name and its moral tone: dependence on property, crowds and governments weakens character. Later homesteaders and survivalists read it as practical advice.",
        "repliesToExternal": [
          "Social conformity in New England"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-galton",
        "title": "The Art of Travel",
        "author": "Francis Galton",
        "year": "1855",
        "era": "sv-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "field-craft",
        "tagline": "Shifts and contrivances for staying alive in wild country.",
        "summary": "Galton, back from south-west Africa, collected methods for finding water, making fire, building shelter and travelling light. Much of it came from soldiers, explorers and local people. It is an ancestor of the modern survival manual, by a man later notorious as the founder of eugenics.",
        "repliesToExternal": [
          "British exploration in Africa"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-nessmuk",
        "title": "Woodcraft",
        "author": "George Washington Sears (Nessmuk)",
        "year": "1884",
        "era": "sv-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "field-craft",
        "tagline": "Go light: skill weighs less than equipment.",
        "summary": "A small, often sick shoemaker, Sears canoed the Adirondacks alone and mocked campers who hauled their houses with them. His book taught Americans to treat the woods as a place of comfort for those who know how. Its rule of going light still shapes bushcraft.",
        "repliesTo": [
          {
            "id": "sv-galton",
            "note": "Moves from equipping expeditions to what one skilled person can carry.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-jefferies",
        "title": "After London; or, Wild England",
        "author": "Richard Jefferies",
        "year": "1885",
        "era": "sv-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "fiction",
        "tagline": "Nature takes England back, and people start again.",
        "summary": "After an unexplained disaster forests and a great lake cover England, London is a poisonous swamp, and small tyrannies fight over what is left. The opening chapters describe the wild return of the land in loving detail. The book helped found the fiction of life after collapse.",
        "repliesTo": [
          {
            "id": "sv-last-man",
            "note": "Continues after the catastrophe: people remain, but civilization does not.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-kropotkin",
        "title": "Mutual Aid: A Factor of Evolution",
        "author": "Peter Kropotkin",
        "year": "1902",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "collapse",
        "tagline": "Those who cooperate survive best.",
        "summary": "Against popular Darwinism, Kropotkin gathered cases of help among animals, villages, guilds and lifeboat crews. In harsh conditions, he argued, struggle is mostly against the environment, and sociable species win. It remains the main answer to the survivalist picture of everyone for themselves.",
        "repliesToExternal": [
          "T. H. Huxley's The Struggle for Existence (1888)"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-kephart",
        "title": "The Book of Camping and Woodcraft",
        "author": "Horace Kephart",
        "year": "1906",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "field-craft",
        "tagline": "A working manual for living out of doors.",
        "summary": "After his career as a librarian and his marriage broke down, Kephart went to live in the Smoky Mountains and learned from his neighbours. His book, enlarged over the following years, covers fire, food, shelter, knives and getting lost. It stayed in use for a century.",
        "repliesTo": [
          {
            "id": "sv-nessmuk",
            "note": "Dedicated to Nessmuk, whose light, skilful camping it develops into a full manual.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-baden-powell",
        "title": "Scouting for Boys",
        "author": "Robert Baden-Powell",
        "year": "1908",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "field-craft",
        "tagline": "Be prepared: field skills as training for citizens.",
        "summary": "Baden-Powell turned military scouting into games, tracking, fires and first aid for boys, with a good deal of imperial patriotism. The movement spread worldwide within a few years. Its motto, 'Be Prepared', passed into ordinary speech and later into prepping.",
        "repliesTo": [
          {
            "id": "sv-galton",
            "note": "Passes on the explorer’s field skills to children as education.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-borsodi",
        "title": "Flight from the City",
        "author": "Ralph Borsodi",
        "year": "1933",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "self-reliance",
        "tagline": "In the Depression, a family homestead is security.",
        "summary": "Borsodi left New York in 1920 and measured what his family could produce at home. Small machines, he argued, made much home production cheaper than buying. The book found readers among the unemployed and inspired cooperative homesteads, though his own at Dayton ended in quarrels.",
        "repliesTo": [
          {
            "id": "sv-emerson",
            "note": "Works out independence in bread, cloth and household accounts.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-lds-storage",
        "title": "The Church Welfare Plan and Home Food Storage",
        "author": "The Church of Jesus Christ of Latter-day Saints",
        "year": "1936 onward",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "Keep a store at home, and care for those who have none.",
        "summary": "During the Depression the Church organized farms, storehouses and work for members in need, and later urged households to keep reserves of food, often for a year. It joined private preparation to a duty towards neighbours. Its canning and storage know-how spread far beyond the Church.",
        "repliesTo": [
          {
            "id": "sv-joseph",
            "note": "Leaders cite Joseph’s seven years of plenty as the pattern for storing food.",
            "cross": true
          }
        ]
      },
      {
        "id": "sv-stewart",
        "title": "Earth Abides",
        "author": "George R. Stewart",
        "year": "1949",
        "era": "sv-twentieth-early",
        "universalEra": "twentieth-century",
        "tradition": "fiction",
        "tagline": "Survivors live on, but their civilization does not.",
        "summary": "A disease kills almost everyone, and Ish tries to pass on reading and science to a small tribe in Berkeley. The children would rather hunt. Stewart, a scholar of place names and landscape, makes the slow loss of knowledge the real catastrophe.",
        "repliesTo": [
          {
            "id": "sv-last-man",
            "note": "Replaces the last man with the first ancestor of a new people.",
            "cross": true
          },
          {
            "id": "sv-jefferies",
            "note": "Shows, year by year, how nature takes a modern city back.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-duck-cover",
        "title": "Duck and Cover",
        "author": "US Federal Civil Defense Administration",
        "year": "1951 – 1952",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "civil-defence",
        "tagline": "Teach every schoolchild what to do when the bomb falls.",
        "summary": "A cartoon turtle showed children how to drop and shield themselves from an atomic flash. Officials wanted to replace panic with habit. Critics thought it offered false comfort. For a generation it made preparing for the end of the world an ordinary school exercise.",
        "repliesToExternal": [
          "The first Soviet atomic test (1949)"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-nearing",
        "title": "Living the Good Life",
        "author": "Helen & Scott Nearing",
        "year": "1954",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "self-reliance",
        "tagline": "Four hours of bread labour a day, and a stone house built by hand.",
        "summary": "Dismissed from teaching for his radical politics, Scott Nearing moved with Helen to a poor Vermont farm in 1932. They built in stone, grew their food and sold maple syrup. The book became a guide for the back-to-the-land movement, though critics noted the outside money behind the experiment.",
        "repliesTo": [
          {
            "id": "sv-borsodi",
            "note": "Shares the homestead but wants it to be a way out of the profit economy.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-army-manual",
        "title": "FM 21-76: Survival",
        "author": "US Department of the Army",
        "year": "1957",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "field-craft",
        "tagline": "The will to live comes first; then water, fire, food and shelter.",
        "summary": "The Army's field manual condensed wartime experience into advice for soldiers cut off from their units: plants, traps, navigation, evasion and morale. As a public document it could be freely reprinted, and it became one of the most widely owned survival books among civilians.",
        "repliesTo": [
          {
            "id": "sv-kephart",
            "note": "Turns camp skills into instructions for people who never chose to be there.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-frank",
        "title": "Alas, Babylon",
        "author": "Pat Frank",
        "year": "1959",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "fiction",
        "tagline": "A small Florida town gets through the year after nuclear war.",
        "summary": "Frank had written about defence policy and wanted readers to picture a war that would kill most Americans. His town survives through salt, fish, a doctor, armed patrols and neighbours who share. The novel became a favourite of preppers and of school reading lists.",
        "repliesTo": [
          {
            "id": "sv-duck-cover",
            "note": "Shows what the drills left out: the months afterwards.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-kahn",
        "title": "On Thermonuclear War",
        "author": "Herman Kahn",
        "year": "1960",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "civil-defence",
        "tagline": "Nuclear war would be terrible, but not equally terrible: preparation changes the outcome.",
        "summary": "Kahn, a RAND analyst, compared wars with two million and with a hundred and sixty million dead and asked whether the survivors would envy the dead. Shelters, he argued, could decide between such cases. Critics charged that planning to survive made war easier to accept.",
        "repliesTo": [
          {
            "id": "sv-duck-cover",
            "note": "Demands real shelters and planning in place of reassurance.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-shelter-ethics",
        "title": "Ethics at the Shelter Doorway",
        "author": "L. C. McHugh, S.J.",
        "year": "1961",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "civil-defence",
        "tagline": "May you shut out your neighbour, by force if need be?",
        "summary": "During the Berlin crisis a Jesuit wrote in America magazine that a family might rightly defend its shelter against intruders. The article caused a national argument. Other clergy replied that a Christian could not lock out a neighbour. The question has followed prepping ever since.",
        "repliesTo": [
          {
            "id": "sv-aesop",
            "note": "Asks the fable’s question again: what does the prepared household owe the one outside?",
            "cross": true
          },
          {
            "id": "sv-kahn",
            "note": "Moves the argument about shelters from numbers of survivors to the person at the door.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-whole-earth",
        "title": "Whole Earth Catalog",
        "author": "Stewart Brand",
        "year": "1968",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "self-reliance",
        "tagline": "Access to tools, so that people can shape their own lives.",
        "summary": "Brand's catalogue reviewed books, stoves, tents, looms and calculators for people moving to communes and small farms. It treated self-sufficiency as something learned from others and shared. Many of its readers later built the culture of personal computing.",
        "repliesTo": [
          {
            "id": "sv-nearing",
            "note": "Supplies the tools for the way of life the Nearings described.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-browne",
        "title": "How You Can Profit from the Coming Devaluation",
        "author": "Harry Browne",
        "year": "1970",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "Expect a money crisis: hold gold and silver, and have a place to go.",
        "summary": "Browne, later a Libertarian candidate for president, warned that the dollar would lose value and advised metals, foreign accounts and a stocked retreat. The end of the dollar's link to gold in 1971 made his name. Financial collapse joined nuclear war as a reason to prepare.",
        "repliesToExternal": [
          "Inflation and the weakening dollar"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-foxfire",
        "title": "The Foxfire Book",
        "author": "Eliot Wigginton and his students",
        "year": "1972",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "self-reliance",
        "tagline": "Pupils record how their grandparents lived with little.",
        "summary": "High-school students in the Georgia mountains interviewed elders about log cabins, hog dressing, planting by signs and home remedies. The collected articles sold in the millions. The book saved practical knowledge by treating poor rural people as experts.",
        "repliesTo": [
          {
            "id": "sv-kephart",
            "note": "Records the same mountain skills, told by the people who practised them.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-quarantelli",
        "title": "When Disaster Strikes (It Isn’t Much Like What You’ve Heard and Read About)",
        "author": "E. L. Quarantelli & Russell Dynes",
        "year": "1972",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "collapse",
        "tagline": "People in disasters rarely panic or loot. They help.",
        "summary": "The founders of the Disaster Research Center reported what field studies had found: survivors usually act sensibly, search for others and share. Mass panic and looting are mostly myths, spread by films and news, and they lead officials to plan badly.",
        "repliesTo": [
          {
            "id": "sv-kropotkin",
            "note": "Field research bears out much of what Kropotkin said about help under pressure.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-saxon",
        "title": "The Survivor",
        "author": "Kurt Saxon",
        "year": "1970s",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "A newsletter of old trades and weapons for the coming collapse.",
        "summary": "Saxon reprinted nineteenth-century trade manuals beside instructions for improvised weapons, and claimed to have coined the word 'survivalist'. He had belonged to the American Nazi Party and other far-right groups. His part in the story explains why the word soon sounded sinister.",
        "repliesTo": [
          {
            "id": "sv-browne",
            "note": "Expects a violent breakdown of society, not only of money.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-seymour",
        "title": "The Complete Book of Self-Sufficiency",
        "author": "John Seymour",
        "year": "1976",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "self-reliance",
        "tagline": "What can be grown, brewed and mended on one acre or five.",
        "summary": "Seymour drew on his smallholding in Wales to explain ploughing, bees, bread and beer with detailed pictures. He wanted fewer dependent consumers, not lone fortresses: his later writing favours neighbours trading their skills. It became the standard British book on smallholding.",
        "repliesTo": [
          {
            "id": "sv-borsodi",
            "note": "Continues the case for home production, now against industrial farming.",
            "cross": false
          },
          {
            "id": "sv-nearing",
            "note": "Offers a cheerful, beer-brewing alternative to the Nearings’ austerity.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-tappan",
        "title": "Survival Guns & Tappan on Survival",
        "author": "Mel Tappan",
        "year": "1976 / 1981",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "Do not flee to the wilds: move to a small town before trouble comes.",
        "summary": "Tappan advised readers to settle early in a farming community, learn a useful trade and be able to defend a home. His columns and newsletter made the armed rural retreat the centre of the movement. He distrusted both lone wilderness escape and last-minute flight.",
        "repliesTo": [
          {
            "id": "sv-browne",
            "note": "Turns the investor’s emergency retreat into a permanent way of life.",
            "cross": false
          },
          {
            "id": "sv-army-manual",
            "note": "Argues that field survival is a last resort, not a plan.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-lucifer",
        "title": "Lucifer's Hammer",
        "author": "Larry Niven & Jerry Pournelle",
        "year": "1977",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "fiction",
        "tagline": "A comet strikes, and a valley must choose whom to feed.",
        "summary": "After the impact a California ranch community weighs each refugee's usefulness and fights to save a nuclear power station. Pournelle also wrote columns for survivalist readers. The novel has been criticized for its racial politics as well as praised for its practical detail.",
        "repliesTo": [
          {
            "id": "sv-frank",
            "note": "Repeats the community that holds out, with harsher rules at the gate.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-ruff",
        "title": "How to Prosper During the Coming Bad Years",
        "author": "Howard Ruff",
        "year": "1979",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "Store food, buy metals and get out of the way of inflation.",
        "summary": "In the year of an oil crisis and double-digit inflation Ruff told middle-class families to begin with a food supply and then protect their savings. It sold in the millions. Prepping reached the suburbs as household finance, without camouflage.",
        "repliesTo": [
          {
            "id": "sv-browne",
            "note": "Brings the hard-money warning to ordinary families.",
            "cross": false
          },
          {
            "id": "sv-lds-storage",
            "note": "Begins his plan with the food storage he knew as a Latter-day Saint.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-kearny",
        "title": "Nuclear War Survival Skills",
        "author": "Cresson H. Kearny",
        "year": "1979",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "civil-defence",
        "tagline": "Tested instructions for shelters that untrained families can dig.",
        "summary": "At Oak Ridge National Laboratory Kearny had ordinary families build shelters, air pumps and a radiation meter from household materials, and published only what worked. He attacked the belief that nuclear war must kill everyone. Copies were freely reprinted by private groups.",
        "repliesTo": [
          {
            "id": "sv-kahn",
            "note": "Supplies the practical skills for the survivable war that Kahn had described.",
            "cross": false
          },
          {
            "id": "sv-duck-cover",
            "note": "Replaces slogans with methods tested on families.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-protect-survive",
        "title": "Protect and Survive",
        "author": "UK Central Office of Information",
        "year": "1980",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "civil-defence",
        "tagline": "Whitewash the windows and build a refuge under a door.",
        "summary": "The British booklet told households how to make a fallout room and store water and food for fourteen days. Published after press reports, it was widely mocked. E. P. Thompson answered with Protest and Survive, and the campaign for disarmament grew.",
        "repliesTo": [
          {
            "id": "sv-duck-cover",
            "note": "Gives British households the kind of advice American schools had given.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-clayton",
        "title": "Life After Doomsday",
        "author": "Bruce D. Clayton",
        "year": "1980",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "retreat",
        "tagline": "Calculate the danger, then prepare for it.",
        "summary": "An ecologist examined maps of likely targets, fallout and long-term effects and concluded that well-prepared people in the right places could live through a nuclear war. He gave the retreat movement a more scientific footing, while other scientists soon warned of nuclear winter.",
        "repliesTo": [
          {
            "id": "sv-kearny",
            "note": "Uses the shelter research to choose and equip a retreat.",
            "cross": false
          },
          {
            "id": "sv-tappan",
            "note": "Checks the retreat idea against data on targets and fallout.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-wiseman",
        "title": "The SAS Survival Handbook",
        "author": "John “Lofty” Wiseman",
        "year": "1986",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "field-craft",
        "tagline": "Survival anywhere, on land or at sea.",
        "summary": "Wiseman had spent twenty-six years in the British Special Air Service and trained its soldiers in survival. His illustrated guide covers climate, knots, edible plants, rescue and disasters at home. It carried military survival training to a worldwide popular audience.",
        "repliesTo": [
          {
            "id": "sv-army-manual",
            "note": "Recasts the military manual for the general reader.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-kochanski",
        "title": "Northern Bushcraft",
        "author": "Mors Kochanski",
        "year": "1987",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "field-craft",
        "tagline": "The more you know, the less you carry.",
        "summary": "Kochanski taught in the forests of Alberta and wrote about fire, axe, knife, birch and spruce with a teacher's precision. Bushcraft here is a way to be at home in the forest, not an escape from disaster. His book helped give the modern revival its name.",
        "repliesTo": [
          {
            "id": "sv-nessmuk",
            "note": "Keeps the rule of skill over gear, adapted to the boreal forest.",
            "cross": true
          }
        ]
      },
      {
        "id": "sv-tainter",
        "title": "The Collapse of Complex Societies",
        "author": "Joseph Tainter",
        "year": "1988",
        "era": "sv-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "collapse",
        "tagline": "Societies solve problems by adding complexity until it no longer pays.",
        "summary": "Comparing Rome, the Maya and Chaco Canyon, Tainter argued that each layer of administration and technology brings smaller returns, until breaking up becomes the cheaper choice. Collapse is a loss of complexity, not always a disaster for everyone. The book is a favourite source for later collapse writers.",
        "repliesToExternal": [
          "Earlier theories of the fall of civilizations"
        ],
        "repliesTo": []
      },
      {
        "id": "sv-parable",
        "title": "Parable of the Sower",
        "author": "Octavia E. Butler",
        "year": "1993",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "fiction",
        "tagline": "When the walls fall, build a community that can move.",
        "summary": "In a California of drought, fire and armed poverty, Lauren Olamina packs a survival bag, studies plants and maps, and gathers strangers into a new faith whose god is change. Walls and private guards fail. What lasts is a group that learns and looks after its members.",
        "repliesTo": [
          {
            "id": "sv-lucifer",
            "note": "Answers the guarded enclave: here it falls, and the refugees are the heroes.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-krakauer",
        "title": "Into the Wild",
        "author": "Jon Krakauer",
        "year": "1996",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "fiction",
        "tagline": "A young man walks into Alaska with too little and dies there.",
        "summary": "Krakauer traced Christopher McCandless, who gave away his savings, took a new name and starved in an abandoned bus in 1992. Some readers see a seeker in the line of Thoreau, others a careless death that a map might have prevented. The book keeps both readings open.",
        "repliesTo": [
          {
            "id": "sv-emerson",
            "note": "Follows a reader of the self-reliance tradition who took it literally.",
            "cross": true
          }
        ]
      },
      {
        "id": "sv-yourdon",
        "title": "Time Bomb 2000",
        "author": "Edward Yourdon & Jennifer Yourdon",
        "year": "1998",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "retreat",
        "tagline": "If the computers fail on 1 January 2000, how long could you cope?",
        "summary": "A respected software engineer and his daughter asked families to plan for power, food and money failing for days, months or years. Many stocked up. Large repair programmes were carried out and little went wrong, and people still argue whether the fear was foolish or useful.",
        "repliesTo": [
          {
            "id": "sv-ruff",
            "note": "Makes the same household plan, with software in the place of inflation.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-rawles",
        "title": "Patriots & SurvivalBlog",
        "author": "James Wesley Rawles",
        "year": "1998 / 2005",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "retreat",
        "tagline": "A group with a plan, a retreat and trained members outlasts the collapse.",
        "summary": "A former Army intelligence officer wrote a novel that doubles as a manual, first shared online, and then started one of the most widely read prepper websites. In 2011 he urged Christians and Jews of conservative views to move to an 'American Redoubt' in the inland Northwest.",
        "repliesTo": [
          {
            "id": "sv-tappan",
            "note": "Builds on Tappan’s rural retreat and extends it to a whole region.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-mitchell",
        "title": "Dancing at Armageddon",
        "author": "Richard G. Mitchell Jr.",
        "year": "2002",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "collapse",
        "tagline": "Survivalists tell stories in which their own skills matter again.",
        "summary": "A sociologist spent years among survivalist groups and found less violence and less certainty than the headlines suggested. Imagining collapse, he argued, lets people practise craft and purpose in a society that gives them few chances to use them.",
        "repliesTo": [
          {
            "id": "sv-tappan",
            "note": "Studies as a culture the movement that Tappan had helped to shape.",
            "cross": false
          },
          {
            "id": "sv-saxon",
            "note": "Separates the ordinary participants from the image set by the violent fringe.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-gonzales",
        "title": "Deep Survival",
        "author": "Laurence Gonzales",
        "year": "2003",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "field-craft",
        "tagline": "Who lives, who dies, and why: the mind matters most.",
        "summary": "Gonzales studied accidents at sea, in mountains and in the air and drew on brain research to explain why trained people make fatal mistakes and novices sometimes live. Survivors, he argued, accept the situation they are in, take small steps and stay curious. Hindsight makes such lessons hard to test.",
        "repliesTo": [
          {
            "id": "sv-wiseman",
            "note": "Looks past techniques to the state of mind that decides whether they are used.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-diamond",
        "title": "Collapse: How Societies Choose to Fail or Succeed",
        "author": "Jared Diamond",
        "year": "2005",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "collapse",
        "tagline": "Societies can destroy the environment they live on, or decide not to.",
        "summary": "Diamond compared Easter Island, the Greenland Norse and the Maya with societies that managed their forests and soils. He stresses choice: elites often see the danger too late because they are shielded from it. Archaeologists have disputed several cases, Easter Island above all.",
        "repliesTo": [
          {
            "id": "sv-tainter",
            "note": "Gives the environment and political choice the weight that Tainter gave to complexity.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-road",
        "title": "The Road",
        "author": "Cormac McCarthy",
        "year": "2006",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "fiction",
        "tagline": "A father and son walk through ash, trying to stay the good guys.",
        "summary": "Nothing grows, and most of the living prey on each other. The father knows every trick of staying alive; the boy keeps asking whom they should help. The novel strips survival of its adventure and asks what would make it worth having.",
        "repliesTo": [
          {
            "id": "sv-frank",
            "note": "Takes away the friendly town: no community is left to rebuild.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-hopkins",
        "title": "The Transition Handbook",
        "author": "Rob Hopkins",
        "year": "2008",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "self-reliance",
        "tagline": "Prepare for oil shortage and climate change as a town, not a bunker.",
        "summary": "Starting from Kinsale and Totnes, Hopkins proposed that communities plan together for local food, energy and skills. He directly rejected the survivalist answer of leaving with a store of tins. Hundreds of towns joined the network, with mixed results.",
        "repliesTo": [
          {
            "id": "sv-seymour",
            "note": "Moves self-sufficiency from the single holding to the whole town.",
            "cross": false
          },
          {
            "id": "sv-tappan",
            "note": "Rejects the private retreat in favour of neighbours preparing together.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-svalbard",
        "title": "The Svalbard Global Seed Vault",
        "author": "Cary Fowler, the Norwegian government and the Crop Trust",
        "year": "2008",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "civil-defence",
        "tagline": "A backup of the world’s crops under Arctic rock.",
        "summary": "Gene banks send duplicate seeds to a tunnel in the permafrost, where they remain the property of the senders. The first withdrawal came in 2015, to replace a collection cut off by the war in Syria. It is survival planning for agriculture itself, open to every country.",
        "repliesTo": [
          {
            "id": "sv-joseph",
            "note": "Stores seed instead of grain, for all peoples and not one kingdom.",
            "cross": true
          }
        ]
      },
      {
        "id": "sv-solnit",
        "title": "A Paradise Built in Hell",
        "author": "Rebecca Solnit",
        "year": "2009",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "collapse",
        "tagline": "Disaster often brings out generosity, and the powerful panic.",
        "summary": "From San Francisco in 1906 to New Orleans after Katrina, Solnit describes improvised kitchens, rescues and a surprising joy in being useful. The worst violence often came from authorities and vigilantes who expected savagery. She takes this as evidence of what people want from society.",
        "repliesTo": [
          {
            "id": "sv-quarantelli",
            "note": "Tells for a wide public what disaster researchers had found.",
            "cross": false
          },
          {
            "id": "sv-kropotkin",
            "note": "Revives mutual aid as the ordinary human response to catastrophe.",
            "cross": true
          }
        ]
      },
      {
        "id": "sv-doomsday-preppers",
        "title": "Doomsday Preppers",
        "author": "National Geographic Channel",
        "year": "2012 – 2014",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "retreat",
        "tagline": "Prepping becomes television, scored by experts.",
        "summary": "Each episode showed households preparing for a different disaster and gave them a score. It drew large audiences for the channel. Many preppers complained that it chose the strangest cases, but the word 'prepper' now replaced 'survivalist' in everyday use.",
        "repliesTo": [
          {
            "id": "sv-rawles",
            "note": "Puts on screen a movement that had grown through blogs and forums.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-osnos",
        "title": "Doomsday Prep for the Super-Rich",
        "author": "Evan Osnos",
        "year": "2017",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "retreat",
        "tagline": "Silicon Valley buys land in New Zealand and a place in a missile silo.",
        "summary": "Reporting for The New Yorker, Osnos met investors who kept helicopters fuelled and executives who treated escape as insurance. Others he spoke to thought the money would be better spent on keeping society from breaking. Prepping, he showed, was no longer a poor man's hobby.",
        "repliesTo": [
          {
            "id": "sv-doomsday-preppers",
            "note": "Finds the same fears among people too rich and discreet for television.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-sweden",
        "title": "If Crisis or War Comes",
        "author": "Swedish Civil Contingencies Agency (MSB)",
        "year": "2018 / 2024",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "civil-defence",
        "tagline": "Every household should manage for a week without help.",
        "summary": "Sweden sent a booklet to all households with advice on water, food, warmth, cash and false information, and a stronger edition in 2024. Being ready, it says, frees help for those who need it most. Prepping appears here as a civic duty, not a sign of distrust.",
        "repliesTo": [
          {
            "id": "sv-protect-survive",
            "note": "Returns to the household booklet, now within a wider plan for total defence.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-garrett",
        "title": "Bunker: Building for the End Times",
        "author": "Bradley Garrett",
        "year": "2020",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "collapse",
        "tagline": "The new bunkers sell hope as well as concrete.",
        "summary": "A geographer toured luxury silos, desert compounds and bug-out trucks and talked with the 'dread merchants' who sell them. He found cynics and also thoughtful people who had lost faith in governments. The book appeared as a pandemic made stocking up seem ordinary.",
        "repliesTo": [
          {
            "id": "sv-mitchell",
            "note": "Repeats the fieldwork a generation later, when shelter has become an industry.",
            "cross": false
          },
          {
            "id": "sv-osnos",
            "note": "Goes inside the bunkers that wealthy buyers had been reported to want.",
            "cross": false
          }
        ]
      },
      {
        "id": "sv-rushkoff",
        "title": "Survival of the Richest",
        "author": "Douglas Rushkoff",
        "year": "2022",
        "era": "sv-later",
        "universalEra": "later",
        "tradition": "collapse",
        "tagline": "Billionaires plan to escape the world their own business is breaking.",
        "summary": "Rushkoff was paid to advise five wealthy men who asked how to keep control of their guards after 'the Event'. He calls their outlook the Mindset: the belief that technology and money can carry a few away from everyone else. His advice was to treat the guards well now.",
        "repliesTo": [
          {
            "id": "sv-osnos",
            "note": "Turns the reported escape plans into a critique of technology’s richest people.",
            "cross": false
          },
          {
            "id": "sv-solnit",
            "note": "Shares the view that safety lies in neighbours, not in walls.",
            "cross": false
          }
        ]
      }
    ]
  });
})();

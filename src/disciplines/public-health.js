(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];
  window.GenealogyDisciplines.push({
    "id": "public-health",
    "name": "Public Health & Epidemiology",
    "shortName": "Public Health",
    "color": "#be185d",
    "soft": "#fce7f3",
    "subtitle": "How societies learned to protect whole populations: quarantine, sanitation, vaccination, counting the sick and the dead, and the argument over who is responsible for health.",
    "emptyIntro": "Pick a report, campaign or method to see what evidence it answered and what policy followed.",
    "storageKeys": {
      "books": "ptree_custom_books_v1:public-health",
      "progress": "ptree_progress_v1:public-health"
    },
    "traditions": [
      {
        "id": "sanitation-environment",
        "label": "Sanitation & Environment",
        "color": "#0f766e",
        "soft": "#ccfbf1"
      },
      {
        "id": "epidemiology-statistics",
        "label": "Epidemiology & Statistics",
        "color": "#1d4ed8",
        "soft": "#dbeafe"
      },
      {
        "id": "vaccines-infection",
        "label": "Vaccines & Infection Control",
        "color": "#b91c1c",
        "soft": "#fee2e2"
      },
      {
        "id": "work-ethics",
        "label": "Occupational Health & Ethics",
        "color": "#7e22ce",
        "soft": "#f3e8ff"
      },
      {
        "id": "health-systems",
        "label": "Health Systems",
        "color": "#a16207",
        "soft": "#fef3c7"
      },
      {
        "id": "social-medicine",
        "label": "Social Medicine",
        "color": "#be185d",
        "soft": "#fce7f3"
      }
    ],
    "eras": [
      {
        "id": "ph-medieval",
        "label": "Middle Ages",
        "period": "1000 – 1399",
        "universalEra": "medieval"
      },
      {
        "id": "ph-renaissance-reformation",
        "label": "Renaissance & Reformation",
        "period": "1400 – 1599",
        "universalEra": "renaissance-reformation"
      },
      {
        "id": "ph-early-modern",
        "label": "Early Modern",
        "period": "1600 – 1769",
        "universalEra": "early-modern"
      },
      {
        "id": "ph-revolution-idealism",
        "label": "Revolution & Reform",
        "period": "1770 – 1839",
        "universalEra": "revolution-idealism"
      },
      {
        "id": "ph-radical-19c",
        "label": "The Long 19th Century",
        "period": "1840 – 1899",
        "universalEra": "radical-19c"
      },
      {
        "id": "ph-twentieth-century",
        "label": "The 20th Century",
        "period": "1900 – 1969",
        "universalEra": "twentieth-century"
      },
      {
        "id": "ph-later",
        "label": "Contemporary Debates",
        "period": "1970 onward",
        "universalEra": "later"
      }
    ],
    "corePath": [
      "ph-ragusa",
      "ph-graunt",
      "bio-jenner",
      "ph-chadwick",
      "bio-semmelweis",
      "bio-john-snow",
      "bio-nightingale",
      "ph-doll-hill",
      "ph-alma-ata",
      "ph-smallpox",
      "ph-rose",
      "ph-farmer"
    ],
    "books": [
      {
        "id": "ph-ibn-al-khatib",
        "title": "Muqniʿat al-sāʾil ʿan al-maraḍ al-hāʾil (On the Plague)",
        "author": "Lisān al-Dīn Ibn al-Khaṭīb",
        "year": "after 1348 (c. 1360s)",
        "era": "ph-medieval",
        "universalEra": "medieval",
        "tradition": "vaccines-infection",
        "tagline": "Argues from observation in Granada that plague passes from person to person.",
        "summary": "Writing after the Black Death reached al-Andalus, the Granadan statesman and physician pointed to infection through clothing, vessels and contact, and to the safety of isolated groups. He held that a religious report denying contagion had to be interpreted when it conflicted with the evidence of the senses.",
        "repliesTo": [],
        "repliesToExternal": [
          "The Black Death in al-Andalus (1348–1349)",
          "The prophetic report 'no contagion' and the legal debate around it"
        ]
      },
      {
        "id": "ph-ragusa",
        "title": "The Trentino: Isolation Decree against Plague",
        "author": "Great Council of Ragusa",
        "year": "1377",
        "era": "ph-medieval",
        "universalEra": "medieval",
        "tradition": "vaccines-infection",
        "tagline": "A trading city orders arrivals from plague areas to wait a month before entering.",
        "summary": "Ragusa (Dubrovnik) required people coming from infected places to spend thirty days on nearby islets or in Cavtat. The period was later extended to forty days elsewhere, which gave quarantine its name.",
        "repliesTo": [
          {
            "id": "ph-ibn-al-khatib",
            "note": "Turns the same experience of the Black Death into a rule: separate the possibly infected. No contact between the Granadan treatise and the Ragusan council is documented.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Repeated plague outbreaks in Adriatic ports after 1348"
        ]
      },
      {
        "id": "ph-fracastoro",
        "title": "De contagione et contagiosis morbis",
        "author": "Girolamo Fracastoro",
        "year": "1546",
        "era": "ph-renaissance-reformation",
        "universalEra": "renaissance-reformation",
        "tradition": "vaccines-infection",
        "tagline": "Proposes that diseases spread by specific 'seeds' through touch, objects or distance.",
        "summary": "The Veronese physician sorted contagion into direct contact, contact with contaminated objects (fomites) and transmission at a distance. His seeds were not microbes in the modern sense, but the classification gave quarantine a theory.",
        "repliesTo": [
          {
            "id": "ph-ragusa",
            "note": "Supplies a general account of why the isolation and airing of goods practised by Italian and Adriatic ports might work.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-graunt",
        "title": "Natural and Political Observations Made upon the Bills of Mortality",
        "author": "John Graunt",
        "year": "1662",
        "era": "ph-early-modern",
        "universalEra": "early-modern",
        "tradition": "epidemiology-statistics",
        "tagline": "Reads London's weekly death lists as data and finds regularities in them.",
        "summary": "A London haberdasher compared decades of burial and christening records, tested their reliability, and described stable patterns by sex, season, age and cause. The book is a starting point for demography and epidemiology.",
        "repliesTo": [
          {
            "id": "ph-ragusa",
            "note": "Uses records that existed because plague had made cities watch their dead; the London bills began as plague warnings.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The London Bills of Mortality, issued weekly in the 17th century"
        ]
      },
      {
        "id": "ph-ramazzini",
        "title": "De morbis artificum diatriba (Diseases of Workers)",
        "author": "Bernardino Ramazzini",
        "year": "1700",
        "era": "ph-early-modern",
        "universalEra": "early-modern",
        "tradition": "work-ethics",
        "tagline": "Tells doctors to ask every patient one more question: what is your work?",
        "summary": "Ramazzini visited workshops and described the illnesses of miners, potters, cesspit cleaners, midwives, scribes and dozens of other trades, linking them to dust, metals, posture and repeated motion.",
        "repliesTo": [],
        "repliesToExternal": [
          "The Hippocratic advice on questions to ask a patient, which he extends",
          "Georgius Agricola and Paracelsus on the diseases of miners"
        ]
      },
      {
        "id": "ph-montagu",
        "title": "Smallpox Inoculation: the Turkish Letter and the Boston Trial",
        "author": "Lady Mary Wortley Montagu; Onesimus, Cotton Mather & Zabdiel Boylston",
        "year": "1717 / 1721",
        "era": "ph-early-modern",
        "universalEra": "early-modern",
        "tradition": "vaccines-infection",
        "tagline": "Ottoman and West African practice brings deliberate smallpox inoculation to London and Boston.",
        "summary": "Montagu described inoculation in a letter from Edirne in 1717 and had her daughter inoculated in London in 1721. In Boston the enslaved man Onesimus told Mather of the practice he knew from Africa, and Boylston's 1721 trial compared deaths among the inoculated with deaths from natural smallpox.",
        "repliesTo": [
          {
            "id": "ph-graunt",
            "note": "Boston's defenders argued with counted deaths, inoculated against not inoculated, the kind of numerical comparison that bills of mortality had made familiar.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Inoculation as practised in the Ottoman Empire and West Africa"
        ]
      },
      {
        "id": "ph-bernoulli",
        "title": "Essai d'une nouvelle analyse de la mortalité causée par la petite vérole",
        "author": "Daniel Bernoulli",
        "year": "1760 (pub. 1766)",
        "era": "ph-early-modern",
        "universalEra": "early-modern",
        "tradition": "epidemiology-statistics",
        "tagline": "Calculates how much life expectancy would rise if everyone were inoculated.",
        "summary": "Using a life table and assumptions about smallpox attack and death rates, Bernoulli estimated a gain of about three years of average life. D'Alembert objected that people do not weigh an immediate risk and a distant benefit in this way.",
        "repliesTo": [
          {
            "id": "ph-montagu",
            "note": "Answers the public dispute over whether inoculation's risk was worth taking with a mathematical model of its gains.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-graunt",
            "note": "Works in the line of life tables that began with Graunt; the table he used was Edmond Halley's.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-frank",
        "title": "System einer vollständigen medicinischen Policey",
        "author": "Johann Peter Frank",
        "year": "1779 – 1827",
        "era": "ph-revolution-idealism",
        "universalEra": "revolution-idealism",
        "tradition": "health-systems",
        "tagline": "Makes the health of the population a duty of the state from birth to burial.",
        "summary": "In volumes published over nearly five decades Frank proposed public rules for childbirth, schools, food, water, housing, accidents and hospitals. In a 1790 address he named poverty 'the mother of diseases'.",
        "repliesTo": [
          {
            "id": "ph-ramazzini",
            "note": "Extends attention from the illnesses of particular trades to the living conditions of whole populations.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The cameralist science of administration ('Policey') in the German states"
        ]
      },
      {
        "id": "bio-jenner",
        "title": "An Inquiry into the Causes and Effects of the Variolae Vaccinae",
        "author": "Edward Jenner",
        "year": "1798",
        "era": "ph-revolution-idealism",
        "universalEra": "revolution-idealism",
        "tradition": "vaccines-infection",
        "tagline": "Demonstrates that inoculation with mild cowpox protects against deadly smallpox—launching vaccination and preventive immunology.",
        "summary": "Testing dairymaids' folklore by inoculating eight-year-old James Phipps with cowpox and later challenging him with live smallpox, Jenner initiated the path toward global smallpox eradication.",
        "repliesTo": [
          {
            "id": "ph-montagu",
            "note": "Jenner tests cowpox as a way to confer protection without inoculating patients with smallpox.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-villerme",
        "title": "Tableau de l'état physique et moral des ouvriers",
        "author": "Louis-René Villermé",
        "year": "1840",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "social-medicine",
        "tagline": "Documents how illness and early death follow wages and housing in the textile towns.",
        "summary": "Villermé had already shown that death rates across Paris districts tracked poverty better than climate or crowding. This survey of cotton, wool and silk workers fed the debate that led to the French child labour law of 1841.",
        "repliesTo": [
          {
            "id": "ph-frank",
            "note": "Tests with district figures and factory visits what Frank had asserted in general terms about poverty and disease.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-ramazzini",
            "note": "Returns to the diseases of workers, now asking about wages, hours and children's labour as well as the hazards of a trade.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-chadwick",
        "title": "Report on the Sanitary Condition of the Labouring Population of Great Britain",
        "author": "Edwin Chadwick",
        "year": "1842",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "sanitation-environment",
        "tagline": "Argues that dirt, not only poverty, kills, and that drains and water are cheaper than relief.",
        "summary": "Using reports from Poor Law officers, Chadwick compared average ages at death by class and place, and called for sewers, piped water and a public authority. His belief that smells cause disease was wrong, but the engineering reduced waterborne infection.",
        "repliesTo": [
          {
            "id": "ph-villerme",
            "note": "Uses the same kind of class and district mortality comparisons, but draws the opposite lesson: filth causes disease, and disease causes poverty.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-frank",
            "note": "Shares the idea of public responsibility for health, through a central board and engineers instead of a general medical police.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "bio-semmelweis",
        "title": "The Etiology, Concept, and Prophylaxis of Childbed Fever",
        "author": "Ignaz Semmelweis",
        "year": "1847–1861",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "vaccines-infection",
        "tagline": "Cuts maternity ward mortality below 2% by proving doctors carry 'cadaveric particles' from autopsies unless they wash with chlorinated lime.",
        "summary": "Comparing physician-staffed and midwife-staffed clinics in Vienna, Semmelweis pioneered hospital infection control decades before bacteria were widely accepted as pathogens.",
        "repliesTo": [],
        "repliesToExternal": [
          "Jakob Kolletschka’s death after an autopsy wound in Vienna (1847)"
        ]
      },
      {
        "id": "ph-virchow",
        "title": "Report on the Typhus Epidemic in Upper Silesia",
        "author": "Rudolf Virchow",
        "year": "1848",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "social-medicine",
        "tagline": "Prescribes democracy, education and prosperity for an epidemic.",
        "summary": "Sent by the Prussian government to a famine region, Virchow blamed poverty, landlords, church and an absent state for the epidemic. In the same year he wrote that medicine is a social science and politics nothing but medicine on a large scale.",
        "repliesTo": [
          {
            "id": "ph-frank",
            "note": "Keeps the claim that poverty breeds disease but rejects paternal medical policing: the remedy is self-government, not regulation from above.",
            "cross": false
          },
          {
            "id": "ph-villerme",
            "note": "Belongs to the same European literature of social inquiry into workers' health, with a political conclusion Villermé avoided.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "bio-john-snow",
        "title": "On the Mode of Communication of Cholera",
        "author": "John Snow",
        "year": "1849 / 1855",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "epidemiology-statistics",
        "tagline": "Snow traces cholera to contaminated water through a neighborhood outbreak and a comparison of London water suppliers.",
        "summary": "Refuting airborne miasma dogma with spatial clustering and a natural experiment comparing Southwark and Lambeth water supplies, Snow proved cholera spreads via sewage-contaminated water.",
        "repliesTo": [
          {
            "id": "ph-farr",
            "note": "The second edition uses mortality records to compare households supplied by different water companies.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-farr",
        "title": "Report on the Mortality of Cholera in England, 1848–49",
        "author": "William Farr",
        "year": "1852",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "epidemiology-statistics",
        "tagline": "National death registration becomes a tool for testing explanations of an epidemic.",
        "summary": "At the General Register Office, Farr classified causes of death and compared districts. He found that cholera deaths fell with elevation above the Thames and read this as support for bad air; in the 1866 outbreak his own figures led him to accept transmission by water.",
        "repliesTo": [
          {
            "id": "ph-graunt",
            "note": "Does with compulsory national registration what Graunt had done with the irregular London bills.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-chadwick",
            "note": "Supplies the sanitary movement with district death rates, while disputing Chadwick over whether hunger was being hidden as a cause of death.",
            "cross": false
          }
        ]
      },
      {
        "id": "bio-nightingale",
        "title": "Notes on Nursing & Mortality of the British Army",
        "author": "Florence Nightingale",
        "year": "1858–1859",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "epidemiology-statistics",
        "tagline": "Nightingale uses polar area diagrams to show how many soldiers died of preventable disease.",
        "summary": "Combining hospital architecture, ventilation, sanitation, and persuasive data visualization, Nightingale professionalized nursing and turned public health into a statistical science.",
        "repliesTo": [
          {
            "id": "ph-farr",
            "note": "Working with Farr, Nightingale compares military death rates with those of civilians.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-finlay",
        "title": "The Mosquito Hypothetically Considered as the Agent of Transmission of Yellow Fever",
        "author": "Carlos Finlay; confirmed by Walter Reed's commission",
        "year": "1881 / 1900",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "vaccines-infection",
        "tagline": "A Havana physician names the mosquito that carries yellow fever, two decades before it is confirmed.",
        "summary": "Finlay presented his hypothesis in 1881 but his early experiments did not convince others. In 1900 the US Army commission led by Walter Reed, using mosquito eggs Finlay supplied, confirmed it with human volunteers, and mosquito control in Havana followed.",
        "repliesTo": [
          {
            "id": "bio-john-snow",
            "note": "Like Snow, infers a hidden route of transmission from the pattern of cases, here an insect instead of water.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The dispute over whether yellow fever spread by contact or by bad air"
        ]
      },
      {
        "id": "ph-pettenkofer",
        "title": "The Localist Theory of Cholera (and the 1892 Self-Experiment)",
        "author": "Max von Pettenkofer",
        "year": "1855 – 1892",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "sanitation-environment",
        "tagline": "Insists that soil and local conditions, not a germ alone, produce an epidemic.",
        "summary": "Pettenkofer built Munich's scientific hygiene around clean ground, water and air. To refute Koch he drank a culture of cholera bacteria in 1892 and had only mild illness. His theory failed, though his point that a microbe alone does not explain who falls ill survived.",
        "repliesTo": [
          {
            "id": "bio-john-snow",
            "note": "Rejects drinking water as the direct route of cholera and puts changes in soil and groundwater in its place.",
            "cross": false
          },
          {
            "id": "ph-chadwick",
            "note": "Gives the sanitary programme a laboratory science of hygiene.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-biggs",
        "title": "Preventive Medicine in the City of New York",
        "author": "Hermann Biggs",
        "year": "1893 – 1897",
        "era": "ph-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "vaccines-infection",
        "tagline": "A city laboratory turns germ theory into daily administration.",
        "summary": "Biggs described New York's bacteriological laboratory, free diphtheria diagnosis and antitoxin, and the notification of tuberculosis cases, which many doctors opposed as an intrusion on their patients.",
        "repliesTo": [
          {
            "id": "bio-semmelweis",
            "note": "Works from the principle that a specific, transmissible agent can be interrupted, now identified by culture and enforced by a city.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-chadwick",
            "note": "Shifts the target of public health from general filth to the infected person and the identified germ.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-cruz",
        "title": "The Rio Sanitary Campaigns and the Vaccine Revolt",
        "author": "Oswaldo Cruz; opponents in Rio de Janeiro",
        "year": "1903 – 1904",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "vaccines-infection",
        "tagline": "Compulsory vaccination meets a city already angry at demolitions and forced entry.",
        "summary": "Cruz's teams fought yellow fever, plague and smallpox in Rio. The 1904 compulsory vaccination law set off several days of rioting, and the obligation was withdrawn, although vaccination was accepted again after a severe smallpox outbreak in 1908.",
        "repliesTo": [
          {
            "id": "ph-finlay",
            "note": "Organizes mosquito brigades on the finding confirmed in Havana.",
            "kind": "borrowing",
            "cross": false
          },
          {
            "id": "bio-jenner",
            "note": "Tries to impose Jenner's vaccine by law and shows the political cost of doing so without consent.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-flexner",
        "title": "Medical Education in the United States and Canada",
        "author": "Abraham Flexner",
        "year": "1910",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "health-systems",
        "tagline": "Rebuilds medical training around laboratories and universities, and closes many schools.",
        "summary": "The Carnegie Foundation report judged schools against a scientific standard. It raised quality, but it also hastened the closing of most Black medical schools and of many schools that admitted women, and it left public health largely outside the new curriculum.",
        "repliesTo": [
          {
            "id": "ph-biggs",
            "note": "Demands that every physician be trained in the laboratory sciences that city health work had begun to use.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The German university medical school and Johns Hopkins as models"
        ]
      },
      {
        "id": "ph-ross",
        "title": "The Prevention of Malaria",
        "author": "Ronald Ross",
        "year": "1910",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "epidemiology-statistics",
        "tagline": "Shows with equations that malaria can fade without killing every mosquito.",
        "summary": "Ross, who had traced malaria parasites in mosquitoes in India, set out methods of control and a mathematical 'theory of happenings'. Below a critical density of mosquitoes, he argued, the disease cannot sustain itself.",
        "repliesTo": [
          {
            "id": "ph-bernoulli",
            "note": "Takes up mathematical modelling of an infection, now for transmission between hosts and insects.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-finlay",
            "note": "Applies the insect-vector idea to malaria; Ross's own 1897–98 discovery came from his work in India with Patrick Manson's guidance.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-wu-lien-teh",
        "title": "The Manchurian Plague Campaign and the Mukden Conference",
        "author": "Wu Lien-teh",
        "year": "1910 – 1911",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "vaccines-infection",
        "tagline": "Identifies plague spread by breath and answers with masks, isolation and cremation.",
        "summary": "Sent to Harbin, Wu concluded that this plague passed directly between people through the air. Gauze masks, travel limits and mass cremation were followed by the end of the epidemic, and scientists from eleven countries met in Mukden (Shenyang) in 1911.",
        "repliesTo": [
          {
            "id": "ph-ragusa",
            "note": "Uses the old tools of isolation and travel control, directed by a laboratory diagnosis.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-biggs",
            "note": "Joins bacteriology to emergency administration outside the cities where that model was formed.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-winslow",
        "title": "The Untilled Fields of Public Health",
        "author": "C.-E. A. Winslow",
        "year": "1920",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "health-systems",
        "tagline": "Defines public health as organized community effort, not only the control of germs.",
        "summary": "The Yale bacteriologist's definition covered sanitation, infection control, hygiene education, medical and nursing services, and the social machinery to secure an adequate standard of living.",
        "repliesTo": [
          {
            "id": "ph-biggs",
            "note": "Widens the laboratory-centred programme of the previous generation to services and social conditions.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "bio-nightingale",
            "note": "Gives organized nursing a central place in prevention.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-goldberger",
        "title": "The Pellagra Studies in South Carolina Mill Villages",
        "author": "Joseph Goldberger, Edgar Sydenstricker & G. A. Wheeler",
        "year": "1914 – 1920",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "social-medicine",
        "tagline": "Shows that a feared 'infection' of the poor is caused by what their income lets them eat.",
        "summary": "Goldberger produced and prevented pellagra by diet, and the mill village surveys tied its frequency to family income and local food supply. Many Southern leaders rejected the finding as an insult to the region.",
        "repliesTo": [
          {
            "id": "ph-villerme",
            "note": "Carries household income surveys further by measuring food, wages and disease in the same families.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-biggs",
            "note": "Resists the habit of seeking a germ for every epidemic.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-hamilton",
        "title": "Industrial Poisons in the United States",
        "author": "Alice Hamilton",
        "year": "1925",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "work-ethics",
        "tagline": "Makes the dangerous trades visible in American factories, lead first of all.",
        "summary": "From the Illinois survey of 1910–11 onward Hamilton traced poisonings by visiting plants, hospitals and workers' homes. This textbook gathered the evidence; in the same year she publicly opposed leaded petrol.",
        "repliesTo": [
          {
            "id": "ph-ramazzini",
            "note": "Brings his method of asking about work into the chemical industries and adds plant inspection and laboratory evidence.",
            "kind": "inheritance",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Life at Hull House, the Chicago settlement, and British factory inspection"
        ]
      },
      {
        "id": "ph-kermack",
        "title": "A Contribution to the Mathematical Theory of Epidemics",
        "author": "W. O. Kermack & A. G. McKendrick",
        "year": "1927",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "epidemiology-statistics",
        "tagline": "Explains why epidemics end before everyone has been infected.",
        "summary": "The model follows people from susceptible to infected to removed, and finds a threshold density below which an outbreak dies out. Simplified as the SIR model, it is still the starting point of epidemic modelling.",
        "repliesTo": [
          {
            "id": "ph-ross",
            "note": "McKendrick had worked with Ross on malaria; the paper generalizes the threshold idea to diseases passed between people.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-allende",
        "title": "La realidad médico-social chilena",
        "author": "Salvador Allende",
        "year": "1939",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "social-medicine",
        "tagline": "A health minister reads infant deaths and tuberculosis as results of wages, land and housing.",
        "summary": "Written while Allende was minister of health in the Popular Front government, the book linked maternal and infant mortality, infectious disease and addiction to working and living conditions, and proposed social reform before narrow medical programmes.",
        "repliesTo": [
          {
            "id": "ph-virchow",
            "note": "Restates the social medicine position that disease calls for political reform; Max Westenhöfer, a pupil of Virchow, had taught pathology in Santiago.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-bhore",
        "title": "Report of the Health Survey and Development Committee",
        "author": "Joseph Bhore & the Health Survey and Development Committee",
        "year": "1946",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "health-systems",
        "tagline": "Plans a tax-funded service for colonial India, built on village health centres.",
        "summary": "The report documented extreme mortality and too few doctors, and proposed primary health centres that joined prevention with treatment, free at the point of use. Independent India adopted the structure but never funded it at the proposed level.",
        "repliesTo": [
          {
            "id": "ph-winslow",
            "note": "Applies the idea of public health as an organized service, joining cure and prevention, to a mainly rural country.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Soviet and British plans for state health services, and Henry Sigerist's advice to the committee"
        ]
      },
      {
        "id": "ph-who-constitution",
        "title": "Constitution of the World Health Organization",
        "author": "International Health Conference",
        "year": "1946",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "health-systems",
        "tagline": "Defines health as well-being, not merely the absence of disease, and as a right.",
        "summary": "Signed in New York by 61 states and in force from 1948, it replaced a patchwork of quarantine conventions with one agency. Critics have since said that 'complete' well-being would make almost everyone unhealthy.",
        "repliesTo": [
          {
            "id": "ph-winslow",
            "note": "Turns a broad professional definition of public health into the mandate of an intergovernmental body.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-ragusa",
            "note": "Takes over from the sanitary conferences that had tried to harmonize quarantine since 1851.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-doll-hill",
        "title": "Smoking and Carcinoma of the Lung",
        "author": "Richard Doll & Austin Bradford Hill",
        "year": "1950",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "epidemiology-statistics",
        "tagline": "Compares cancer patients with other patients and finds the difference is tobacco.",
        "summary": "The case-control study in London hospitals found lung cancer strongly related to the amount smoked. A long follow-up of British doctors confirmed it, and in 1965 Hill listed considerations for judging when an association is causal.",
        "repliesTo": [
          {
            "id": "bio-john-snow",
            "note": "Applies comparison of exposed and unexposed people to a chronic disease with a long delay.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-farr",
            "note": "Starts from the rise in lung cancer deaths visible in the national registration that Farr had organized.",
            "kind": "inheritance",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-malaria-eradication",
        "title": "The Global Malaria Eradication Programme",
        "author": "World Health Organization",
        "year": "1955 – 1969",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "vaccines-infection",
        "tagline": "Trusts one insecticide to end malaria, and has to give up the goal.",
        "summary": "DDT spraying ended malaria in much of southern Europe and cut it sharply in South Asia, but mosquito resistance, falling funds and weak health services brought it back in many places. Most of Africa was never included. In 1969 the WHO returned to control.",
        "repliesTo": [
          {
            "id": "ph-ross",
            "note": "Relies on models descended from Ross's, reworked by George Macdonald, to argue that shortening mosquito lives would break transmission.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-who-constitution",
            "note": "Is the new agency's first attempt to remove a disease worldwide.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-framingham",
        "title": "The Framingham Heart Study: Factors of Risk",
        "author": "Thomas Dawber, William Kannel & colleagues",
        "year": "1948 – 1961",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "epidemiology-statistics",
        "tagline": "Follows one town for decades and gives medicine the 'risk factor'.",
        "summary": "About 5,200 residents were examined every two years. The 1961 report tied high blood pressure and cholesterol to later coronary disease. Its almost entirely white sample limited how far its scores could be applied elsewhere.",
        "repliesTo": [
          {
            "id": "ph-doll-hill",
            "note": "Runs alongside the British doctors study in establishing the long-term cohort as a method.",
            "kind": "parallel",
            "cross": false
          },
          {
            "id": "ph-farr",
            "note": "Moves from death records to following living people before they fall ill.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-kark",
        "title": "A Practice of Social Medicine: the Pholela Health Centre",
        "author": "Sidney & Emily Kark",
        "year": "1940 – 1962",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "social-medicine",
        "tagline": "A rural Zulu community's health centre treats families, gardens and epidemiology as one job.",
        "summary": "At Pholela the Karks combined clinical care with household surveys, health workers from the community and food growing. The apartheid state ended support for the model, and the Karks carried it to Jerusalem.",
        "repliesTo": [
          {
            "id": "ph-virchow",
            "note": "Practises the claim that illness is social, in one district and under a hostile government.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-winslow",
            "note": "Joins nursing, education, care and sanitation at the scale of a neighbourhood.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-surgeon-general",
        "title": "Smoking and Health",
        "author": "US Surgeon General's Advisory Committee (Luther Terry)",
        "year": "1964",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "social-medicine",
        "tagline": "A government weighs thousands of studies and says cigarettes cause cancer.",
        "summary": "The committee stated its criteria for causation and concluded that smoking caused lung cancer in men. Warning labels and a broadcast advertising ban followed, while the tobacco industry funded doubt for decades.",
        "repliesTo": [
          {
            "id": "ph-doll-hill",
            "note": "Accepts the British findings with the American cohort studies and turns them into official policy.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-beecher",
        "title": "Ethics and Clinical Research",
        "author": "Henry K. Beecher",
        "year": "1966",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "work-ethics",
        "tagline": "Lists published American experiments that put unknowing patients at risk.",
        "summary": "Beecher's article described 22 studies, among them the infection of institutionalized children with hepatitis, and argued that abuses were not confined to wartime Germany. It gave no names, but colleagues soon identified them.",
        "repliesTo": [],
        "repliesToExternal": [
          "The Nuremberg Code (1947) and the Declaration of Helsinki (1964)"
        ]
      },
      {
        "id": "ph-barefoot",
        "title": "The Barefoot Doctors",
        "author": "Mao Zedong's June 26 Directive and the rural cooperative medical system",
        "year": "1965 – 1968",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "health-systems",
        "tagline": "Trains villagers for a few months to give basic care where no doctors go.",
        "summary": "After Mao attacked the health ministry for serving cities, over a million rural health workers were trained in simple Western and Chinese treatment, vaccination and hygiene. Quality varied widely, and the system shrank when collective farming ended around 1980.",
        "repliesTo": [
          {
            "id": "ph-kark",
            "note": "Also relies on local health workers and joins prevention with treatment; no direct influence is documented here.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "C. C. Chen's rural health workers at Dingxian in the 1930s"
        ]
      },
      {
        "id": "ph-ort",
        "title": "Oral Maintenance Therapy for Cholera in Adults",
        "author": "David Nalin, Richard Cash, Rafiqul Islam, Majid Molla & Robert Phillips",
        "year": "1968",
        "era": "ph-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "vaccines-infection",
        "tagline": "Sugar, salt and water by mouth replace most of the intravenous drip.",
        "summary": "Trials in Dhaka and nearby Matlab showed that a glucose and salt solution could match cholera's fluid loss. Dilip Mahalanabis used it widely among refugees in 1971, and BRAC later taught it house to house in Bangladesh.",
        "repliesTo": [
          {
            "id": "bio-john-snow",
            "note": "Snow explained how cholera spreads; this makes it survivable where clean water and hospitals are missing.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-cochrane",
        "title": "Effectiveness and Efficiency: Random Reflections on Health Services",
        "author": "Archie Cochrane",
        "year": "1972",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "epidemiology-statistics",
        "tagline": "Asks health services to prove that what they do works.",
        "summary": "Cochrane argued that the National Health Service should pay for treatments shown to be effective, preferably by randomized trials, and share them fairly. The Cochrane Collaboration, founded in 1993, took his name.",
        "repliesTo": [
          {
            "id": "ph-doll-hill",
            "note": "Extends the randomized trial, which Hill had established in medicine with the 1948 streptomycin study, to whole health services.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The British National Health Service (1948)"
        ]
      },
      {
        "id": "ph-mckeown",
        "title": "The Role of Medicine: Dream, Mirage or Nemesis?",
        "author": "Thomas McKeown",
        "year": "1976",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "social-medicine",
        "tagline": "Claims most of the fall in mortality came before effective medical treatment.",
        "summary": "From English death records McKeown argued that tuberculosis and other infections declined mainly because people were better fed. The thesis unsettled confidence in clinical medicine and was later challenged on its evidence.",
        "repliesTo": [
          {
            "id": "ph-farr",
            "note": "Reinterprets the very series of registered deaths that Farr set up.",
            "cross": false
          },
          {
            "id": "ph-chadwick",
            "note": "Gives sanitation only a secondary share of the credit that reformers had claimed for it.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-alma-ata",
        "title": "Declaration of Alma-Ata",
        "author": "International Conference on Primary Health Care (WHO & UNICEF)",
        "year": "1978",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "health-systems",
        "tagline": "Calls for primary care for all by the year 2000, and calls inequality unacceptable.",
        "summary": "Delegates from 134 governments endorsed care close to home, community participation and action across government. The declaration tied health to a fairer world economic order; its date passed without its goal being met.",
        "repliesTo": [
          {
            "id": "ph-barefoot",
            "note": "The Chinese scheme was the best-known example behind the interest in community health workers.",
            "kind": "reception",
            "cross": false
          },
          {
            "id": "ph-malaria-eradication",
            "note": "Turns away from single-disease campaigns after malaria eradication failed.",
            "cross": false
          },
          {
            "id": "ph-bhore",
            "note": "Generalizes the health centre plan that India and other countries had tried.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-belmont",
        "title": "The Tuskegee Exposure and the Belmont Report",
        "author": "Peter Buxtun & Jean Heller; US National Commission for the Protection of Human Subjects",
        "year": "1972 / 1979",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "work-ethics",
        "tagline": "A forty-year study that left Black men with syphilis untreated forces rules for research.",
        "summary": "From 1932 the US Public Health Service watched the disease in hundreds of men in Alabama without telling them or offering penicillin. After the press report of 1972, the Belmont Report set out respect for persons, beneficence and justice as principles for research.",
        "repliesTo": [
          {
            "id": "ph-beecher",
            "note": "Answers in law and principle the abuses Beecher had shown to be common, which professional conscience alone had not stopped.",
            "kind": "development",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The Nuremberg Code (1947)"
        ]
      },
      {
        "id": "ph-walsh-warren",
        "title": "Selective Primary Health Care",
        "author": "Julia Walsh & Kenneth Warren",
        "year": "1979",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "health-systems",
        "tagline": "Says poor countries should start with the few measures that save most lives.",
        "summary": "The article ranked diseases by burden and cost of control and favoured vaccination, oral rehydration, breastfeeding and malaria drugs. It shaped UNICEF's child survival campaign; critics called it a retreat to vertical programmes.",
        "repliesTo": [
          {
            "id": "ph-alma-ata",
            "note": "Accepts the goal but calls comprehensive primary care unaffordable, offering an 'interim strategy' a year later.",
            "cross": false
          },
          {
            "id": "ph-ort",
            "note": "Counts oral rehydration among the cheap measures to deliver first.",
            "kind": "borrowing",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-smallpox",
        "title": "The Eradication of Smallpox",
        "author": "D. A. Henderson, William Foege, Viktor Zhdanov & national teams",
        "year": "1967 – 1980",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "vaccines-infection",
        "tagline": "Finds every outbreak, vaccinates around it, and ends a disease.",
        "summary": "The intensified programme used freeze-dried vaccine, the bifurcated needle and surveillance with ring containment. The last natural case was in Somalia in 1977, and the World Health Assembly declared eradication in 1980. Coercion was used in some of the final campaigns in South Asia.",
        "repliesTo": [
          {
            "id": "bio-jenner",
            "note": "Completes the outcome Jenner had predicted in 1801.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-malaria-eradication",
            "note": "Had to overcome the doubt left by malaria, and chose a disease with no animal host and a stable vaccine.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-rose",
        "title": "Sick Individuals and Sick Populations",
        "author": "Geoffrey Rose",
        "year": "1985",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "epidemiology-statistics",
        "tagline": "The causes of cases are not the causes of a population's rate of disease.",
        "summary": "Rose showed that many people at small risk may produce more cases than the few at high risk, so shifting a whole population a little can prevent more. The cost is the prevention paradox: most people who change gain little themselves.",
        "repliesTo": [
          {
            "id": "ph-framingham",
            "note": "Criticizes the search for high-risk individuals that risk factor scores encourage.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-ottawa",
        "title": "Ottawa Charter for Health Promotion",
        "author": "First International Conference on Health Promotion (WHO)",
        "year": "1986",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "social-medicine",
        "tagline": "Moves health policy into housing, schools, work and city planning.",
        "summary": "The charter named five fields of action: healthy public policy, supportive environments, community action, personal skills and reoriented health services. Critics note that governments often kept only the part about personal lifestyle.",
        "repliesTo": [
          {
            "id": "ph-alma-ata",
            "note": "Builds openly on Alma-Ata and applies its approach to industrialized countries.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-virchow",
            "note": "Repeats in diplomatic form the view that health depends on politics outside medicine.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-act-up",
        "title": "Silence = Death and the Seize Control of the FDA Action",
        "author": "ACT UP (Larry Kramer and others)",
        "year": "1987 – 1988",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "work-ethics",
        "tagline": "Patients become experts and change how drugs are tested.",
        "summary": "Founded in New York in 1987, ACT UP used civil disobedience and technical study to demand faster approval, wider trial access and lower prices. Its members later sat on the committees that planned AIDS research.",
        "repliesTo": [
          {
            "id": "ph-belmont",
            "note": "Turns the protection of research subjects around: people with AIDS claimed a right to enter trials as well as to be shielded from them.",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The Denver Principles of people with AIDS (1983)"
        ]
      },
      {
        "id": "ph-szreter",
        "title": "The Importance of Social Intervention in Britain's Mortality Decline",
        "author": "Simon Szreter",
        "year": "1988",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "sanitation-environment",
        "tagline": "Puts town councils, sewers and local politics back into the history of longer lives.",
        "summary": "Szreter re-examined the cause-of-death figures and argued that McKeown had undervalued waterborne disease and local public health work. Economic growth in early industrial towns, he held, worsened health until politics intervened.",
        "repliesTo": [
          {
            "id": "ph-mckeown",
            "note": "Challenges the nutrition thesis through its own data, above all its handling of respiratory diseases and tuberculosis.",
            "cross": false
          },
          {
            "id": "ph-chadwick",
            "note": "Restores sanitary reform as a main cause, but credits municipal politics more than Chadwick's central board.",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-marmot",
        "title": "The Whitehall Studies and Closing the Gap in a Generation",
        "author": "Michael Marmot & colleagues",
        "year": "1978 / 1991 / 2008",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "social-medicine",
        "tagline": "Even among office workers with secure jobs, each step down the ladder shortens life.",
        "summary": "British civil servants in lower grades died earlier, and smoking, blood pressure and cholesterol explained only part of the difference. Marmot later chaired the WHO commission whose 2008 report called for action on the social determinants of health.",
        "repliesTo": [
          {
            "id": "ph-rose",
            "note": "Rose worked with Marmot on the first Whitehall study; the gradient is another case of risk spread across a population.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "ph-framingham",
            "note": "Uses a cohort like Framingham's to show how much risk its standard factors leave unexplained.",
            "cross": false
          },
          {
            "id": "ph-villerme",
            "note": "Finds at every level of a rich society the gradient Villermé had mapped between rich and poor districts.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The Black Report on inequalities in health (1980)"
        ]
      },
      {
        "id": "ph-ebm",
        "title": "Evidence-Based Medicine: A New Approach to Teaching the Practice of Medicine",
        "author": "Gordon Guyatt, David Sackett & the Evidence-Based Medicine Working Group",
        "year": "1992",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "epidemiology-statistics",
        "tagline": "Trains doctors to rank evidence instead of deferring to authority.",
        "summary": "The McMaster group asked clinicians to search and appraise studies, giving randomized trials the greatest weight. Critics answered that averages do not settle individual cases and that commercial interests shape what is studied.",
        "repliesTo": [
          {
            "id": "ph-cochrane",
            "note": "Brings Cochrane's demand for trial evidence from the planning of services to the bedside.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-flexner",
            "note": "Presents itself as a change in medical training comparable in ambition to Flexner's, moving from laboratory mechanism to clinical trials.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "ph-tac",
        "title": "Minister of Health v Treatment Action Campaign",
        "author": "Treatment Action Campaign (Zackie Achmat and others)",
        "year": "1998 – 2002",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "work-ethics",
        "tagline": "A court orders a government to supply the drug that protects newborns from HIV.",
        "summary": "TAC fought both drug company prices and President Mbeki's doubts about the cause of AIDS. In 2002 South Africa's Constitutional Court held that the constitutional right to health required wider provision of nevirapine to pregnant women.",
        "repliesTo": [
          {
            "id": "ph-act-up",
            "note": "Takes up patient expertise and confrontation, and adds mass organization and constitutional litigation.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "ph-alma-ata",
            "note": "Enforces through a court what Alma-Ata had only declared, that health is a right.",
            "kind": "parallel",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "The anti-apartheid movement and the 1996 South African Constitution"
        ]
      },
      {
        "id": "ph-farmer",
        "title": "Pathologies of Power: Health, Human Rights, and the New War on the Poor",
        "author": "Paul Farmer",
        "year": "2003",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "social-medicine",
        "tagline": "Calls the diseases of the poor a form of structural violence.",
        "summary": "Drawing on Haiti, Chiapas and Russian prisons, Farmer argued that tuberculosis and AIDS follow lines of power, and that saying treatment is 'not cost-effective' for the poor is a political choice.",
        "repliesTo": [
          {
            "id": "ph-virchow",
            "note": "Names Virchow as a model for the doctor as advocate for the poor.",
            "kind": "inheritance",
            "cross": false
          },
          {
            "id": "ph-walsh-warren",
            "note": "Rejects ranking care by what poor countries are said to afford.",
            "cross": false
          }
        ],
        "repliesToExternal": [
          "Liberation theology's 'preferential option for the poor'"
        ]
      },
      {
        "id": "ph-covid",
        "title": "The Great Barrington Declaration and the John Snow Memorandum",
        "author": "Jay Bhattacharya, Sunetra Gupta & Martin Kulldorff; Deepti Gurdasani and others",
        "year": "2020",
        "era": "ph-later",
        "universalEra": "later",
        "tradition": "epidemiology-statistics",
        "tagline": "Two open letters disagree on whether to shield the vulnerable or suppress the virus.",
        "summary": "The first letter wanted those at low risk to live normally while the old and ill were protected. The second, published in The Lancet, called uncontrolled spread dangerous and separation of the vulnerable unworkable. Most public health bodies sided with the second.",
        "repliesTo": [
          {
            "id": "ph-kermack",
            "note": "Both sides argue about herd immunity, an idea tied to the epidemic threshold.",
            "kind": "development",
            "cross": false
          },
          {
            "id": "bio-john-snow",
            "note": "The memorandum takes Snow's name as a sign of acting on transmission.",
            "kind": "reception",
            "cross": false
          },
          {
            "id": "ph-ragusa",
            "note": "Reopens an old question about who bears the cost when movement is restricted.",
            "kind": "parallel",
            "cross": false
          }
        ]
      }
    ]
  });
})();

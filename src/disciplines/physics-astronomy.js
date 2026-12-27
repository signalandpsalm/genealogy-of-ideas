(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "physics-astronomy",
    name: "Physics, Astronomy & Scientific Method",
    shortName: "Physics",
    color: "#0284c7",
    soft: "#e0f2fe",
    subtitle: "How people explained motion, light, matter and the sky, and how they decided what counts as knowing it: from Aristotle and Ptolemy to relativity, quanta and cosmology.",
    emptyIntro: "Pick a theory or observation to trace what it overturned, what it kept, and what was built on it.",
    storageKeys: {
      books: "ptree_custom_books_v1:physics-astronomy",
      progress: "ptree_progress_v1:physics-astronomy"
    },
    traditions: [
      {
        id: "astronomy-cosmology",
        label: "Astronomy & Cosmology",
        color: "#1d4ed8",
        soft: "#dbeafe"
      },
      {
        id: "mechanics-relativity",
        label: "Mechanics & Relativity",
        color: "#0284c7",
        soft: "#e0f2fe"
      },
      {
        id: "light-fields",
        label: "Light & Fields",
        color: "#ca8a04",
        soft: "#fef9c3"
      },
      {
        id: "heat-matter-quanta",
        label: "Heat, Matter & Quanta",
        color: "#b91c1c",
        soft: "#fee2e2"
      },
      {
        id: "scientific-method",
        label: "Scientific Method",
        color: "#0f766e",
        soft: "#ccfbf1"
      }
    ],
    eras: [
      {
        id: "phys-antiquity-roots",
        label: "Ancient Foundations",
        period: "to c. 100 BC",
        universalEra: "antiquity-roots"
      },
      {
        id: "phys-classical-late",
        label: "Han, Rome & Late Antiquity",
        period: "c. 100 BC – 524 AD",
        universalEra: "classical-late"
      },
      {
        id: "phys-early-medieval",
        label: "Byzantium, India, Tang & the Abbasid World",
        period: "524 – 900",
        universalEra: "early-medieval"
      },
      {
        id: "phys-medieval",
        label: "Medieval Learning",
        period: "900 – 1450",
        universalEra: "medieval"
      },
      {
        id: "phys-renaissance-reformation",
        label: "Renaissance",
        period: "1450 – 1620",
        universalEra: "renaissance-reformation"
      },
      {
        id: "phys-early-modern",
        label: "The Scientific Revolution",
        period: "1620 – 1775",
        universalEra: "early-modern"
      },
      {
        id: "phys-revolution-idealism",
        label: "Enlightenment & Revolution",
        period: "1775 – 1840",
        universalEra: "revolution-idealism"
      },
      {
        id: "phys-radical-19c",
        label: "The 19th Century",
        period: "1840 – 1899",
        universalEra: "radical-19c"
      },
      {
        id: "phys-twentieth-century",
        label: "The 20th Century",
        period: "1900 – 1989",
        universalEra: "twentieth-century"
      },
      {
        id: "phys-later",
        label: "Since 1990",
        period: "1990 – Present",
        universalEra: "later"
      }
    ],
    corePath: [
      "phys-mul-apin",
      "sci-aristotle",
      "sci-ptolemy",
      "sci-ibn-al-haytham",
      "sci-copernicus",
      "sci-galileo",
      "sci-newton-leibniz",
      "sci-faraday-maxwell",
      "sci-carnot-boltzmann",
      "sci-einstein",
      "sci-quantum-mechanics",
      "phys-leavitt-hubble"
    ],
    books: [
      {
        id: "phys-mul-apin",
        title: "The Venus Tablet and MUL.APIN",
        author: "Babylonian scholars",
        year: "c. 1600 – 1000 BC",
        era: "phys-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "astronomy-cosmology",
        tagline: "Scribes record the risings and settings of Venus and compile a systematic guide to stars, seasons and planets.",
        summary: "The Venus observations belong to the omen series Enūma Anu Enlil and MUL.APIN is a compendium of star lists and calendar schemes. Dated observation in the service of divination prepared the way for mathematical astronomy.",
        repliesTo: []
      },
      {
        id: "sci-aristotle",
        title: "Physics, Posterior Analytics & History of Animals",
        author: "Aristotle",
        year: "c. 340 – 322 BC",
        era: "phys-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "mechanics-relativity",
        tagline: "Codifies syllogistic demonstration, four causes, geocentric physics, and comparative marine biology.",
        summary: "Aristotle built an encyclopedic natural philosophy combining deductive logic with systematic empirical dissection of hundreds of animal species.",
        repliesTo: []
      },
      {
        id: "phys-aristarchus",
        title: "On the Sizes and Distances of the Sun and Moon & the Sun-Centred Hypothesis",
        author: "Aristarchus of Samos",
        year: "c. 280 – 250 BC",
        era: "phys-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "astronomy-cosmology",
        tagline: "Measures the relative distances of the Sun and Moon by geometry and proposes that the Earth goes round the Sun.",
        summary: "The surviving treatise finds the Sun about 19 times as far as the Moon, far too little but argued from sound principles. The heliocentric proposal is known mainly from Archimedes.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Sets the Earth moving, against Aristotle's argument that it rests at the centre.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-archimedes",
        title: "On Floating Bodies, The Method & Sand Reckoner",
        author: "Archimedes of Syracuse",
        year: "c. 250 – 212 BC",
        era: "phys-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "mechanics-relativity",
        tagline: "Fuses mechanical equilibrium with exhaustion proofs, prefiguring integral calculus and hydrostatics.",
        summary: "Archimedes used levers, centers of gravity, and infinitesimal slicing ('the Method') to compute areas and volumes, then proved them rigorously via Euclid's method of exhaustion.",
        repliesTo: []
      },
      {
        id: "phys-hipparchus",
        title: "Star Catalogue, Precession and the Table of Chords",
        author: "Hipparchus of Nicaea",
        year: "c. 147 – 127 BC",
        era: "phys-antiquity-roots",
        universalEra: "antiquity-roots",
        tradition: "astronomy-cosmology",
        tagline: "Turns Greek models of the heavens into predictions by fitting them to numbers, many of them Babylonian.",
        summary: "Hipparchus discovered the slow shift of the equinoxes by comparing his observations with older ones. Nearly all his writings are lost and are known through Ptolemy.",
        repliesTo: [
          {
            id: "phys-mul-apin",
            note: "Uses Babylonian eclipse records and month lengths that grew out of this long practice of observation.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "phys-aristarchus",
            note: "Reworks the problem of the Moon's and Sun's distances and gets a much better value for the Moon.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-zhoubi",
        title: "The Gnomon of the Zhou (Zhoubi suanjing)",
        author: "Anonymous Han authors",
        year: "c. 100 BC – AD 100",
        era: "phys-classical-late",
        universalEra: "classical-late",
        tradition: "astronomy-cosmology",
        tagline: "Calculates the size of the heavens from the shadow of a pole, on the model of a sky like a canopy above the Earth.",
        summary: "The text joins the 3-4-5 right triangle, the calendar and a cosmology in which the Sun circles a central pole. Its shadow rule was later tested by surveys and found false.",
        repliesTo: [],
        repliesToExternal: [
          "Warring States and early Han calendar astronomy"
        ]
      },
      {
        id: "phys-zhang-heng-lingxian",
        title: "Lingxian (The Spiritual Constitution of the Universe)",
        author: "Zhang Heng",
        year: "c. 120",
        era: "phys-classical-late",
        universalEra: "classical-late",
        tradition: "astronomy-cosmology",
        tagline: "Describes the heavens as a sphere that surrounds the Earth, and explains moonlight as reflected sunlight.",
        summary: "As court astronomer Zhang counted some 2,500 bright stars and explained lunar eclipses by the Earth's shadow. He built an armillary sphere to match the theory.",
        repliesTo: [
          {
            id: "phys-zhoubi",
            note: "Favours the spherical-heaven theory over the canopy model that the Zhoubi defends.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-ptolemy",
        title: "Almagest (Mathematike Syntaxis)",
        author: "Claudius Ptolemy",
        year: "c. 150 AD",
        era: "phys-classical-late",
        universalEra: "classical-late",
        tradition: "astronomy-cosmology",
        tagline: "Geocentric epicycles and equants predict planetary longitudes with unprecedented trigonometric precision.",
        summary: "Building on Hipparchus's chord tables, Ptolemy created a complete mathematical model of the heavens that remained authoritative across Islamic and European astronomy for 1,400 years.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Keeps the Earth at the centre with circular motions, but puts mathematical prediction first.",
            cross: false
          },
          {
            id: "phys-hipparchus",
            note: "Takes over Hipparchus' solar theory, observations and discovery of precession, and says so.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "phys-aristarchus",
            note: "Considers the possibility that the Earth turns, and rejects it on physical grounds.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "phys-philoponus",
        title: "Commentary on Aristotle's Physics & Against Aristotle on the Eternity of the World",
        author: "John Philoponus",
        year: "517 – 534",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "mechanics-relativity",
        tagline: "Argues that a thrown body moves by a force given to it, not by the push of the air, and that weights fall at nearly the same speed.",
        summary: "The Christian philosopher of Alexandria used thought experiments and simple trials against Aristotle. Galileo later cited him by name.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Comments on the Physics line by line and rejects its accounts of projectiles, the void and the eternal heavens.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-varahamihira",
        title: "Pañcasiddhāntikā (Treatise on Five Astronomical Systems)",
        author: "Varāhamihira",
        year: "c. 550 – 575",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "astronomy-cosmology",
        tagline: "Summarises five astronomical systems then current in India, two of which carry Greek or Roman names.",
        summary: "The work preserves parts of siddhāntas that are otherwise lost, including the Romaka and the Pauliśa. It is a main source for the spread of Greek astronomy to India before Ptolemy became known there.",
        repliesTo: [
          {
            id: "phys-hipparchus",
            note: "The Romaka system uses the length of year found by Hipparchus.",
            cross: false,
            kind: "borrowing"
          },
          {
            id: "phys-mul-apin",
            note: "The Vasiṣṭha and Pauliśa parts hold planetary schemes that go back to Babylonian arithmetic methods.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "phys-yixing",
        title: "The Dayan Calendar and the Meridian Survey",
        author: "Yi Xing",
        year: "724 – 729",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "astronomy-cosmology",
        tagline: "A Buddhist monk directs shadow measurements over some 2,500 kilometres and builds a new calendar from them.",
        summary: "The survey, led in the field by Nangong Yue, proved that shadow length does not change evenly with distance. Yi Xing also built a water-driven celestial globe with Liang Lingzan.",
        repliesTo: [
          {
            id: "phys-zhoubi",
            note: "Refutes by measurement the rule that a noon shadow changes one inch for each thousand li, on which the Zhoubi had relied.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-zhang-heng-lingxian",
            note: "Continues the tradition of the spherical heaven and the water-driven instrument.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Indian astronomers at the Tang court, including Gautama Siddha"
        ]
      },
      {
        id: "phys-bede",
        title: "De temporum ratione (The Reckoning of Time)",
        author: "Bede",
        year: "725",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "astronomy-cosmology",
        tagline: "A Northumbrian monk teaches the calendar and shows that the tides follow the Moon with a delay that differs from port to port.",
        summary: "The book explained how to compute Easter and spread the practice of dating by Anno Domini. Its account of tides used reports from along the English coast.",
        repliesTo: [],
        repliesToExternal: [
          "Pliny's Natural History",
          "Irish texts on the Easter calculation"
        ]
      },
      {
        id: "phys-al-kindi-optics",
        title: "De aspectibus (On Optics)",
        author: "al-Kindī",
        year: "c. 850",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "light-fields",
        tagline: "Proves with geometry and simple trials that light spreads in every direction from each point of a shining body.",
        summary: "Al-Kindī still held that vision goes out from the eye, but his analysis of radiation from points became basic to later optics. The work survives in Latin.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Rejects Aristotle's view that forms simply arrive in the eye, because a circle seen edge-on would then look round.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Euclid's Optics",
          "Theon of Alexandria's version of Euclid's Optics"
        ]
      },
      {
        id: "phys-al-battani",
        title: "Kitāb az-Zīj (The Sabian Tables)",
        author: "al-Battānī",
        year: "c. 900",
        era: "phys-early-medieval",
        universalEra: "early-medieval",
        tradition: "astronomy-cosmology",
        tagline: "Forty years of observation at Raqqa correct Ptolemy's values for the year, the seasons and the Sun's path.",
        summary: "Al-Battānī used sines where Ptolemy used chords and found that the Sun's farthest point moves. Copernicus cites him repeatedly.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Keeps the models of the Almagest but replaces many of their numbers with new observations.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Indian sine tables"
        ]
      },
      {
        id: "phys-al-sufi",
        title: "The Book of Fixed Stars",
        author: "ʿAbd al-Raḥmān al-Ṣūfī",
        year: "964",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "astronomy-cosmology",
        tagline: "Revises Ptolemy's star catalogue by eye and draws each constellation both as seen from Earth and as on a globe.",
        summary: "Written in Shiraz for the ruler ʿAḍud al-Dawla, it gives the first known record of the Andromeda galaxy, described as a little cloud. It joined Greek constellations to Arabic star names.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Checks the position and brightness of the stars listed in the Almagest and marks where it disagrees.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-ibn-al-haytham",
        title: "Book of Optics (Kitab al-Manazir)",
        author: "Ibn al-Haytham (Alhazen)",
        year: "c. 1021",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "light-fields",
        tagline: "Explains vision by light entering the eye, and supports the theory with geometry and controlled observations.",
        summary: "Refuting Greek extramission theories, Ibn al-Haytham pioneered controlled experimental verification (i'tibar) and geometric optics, profoundly shaping Roger Bacon and Kepler.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Rejects the theory of rays sent out by the eye, which Ptolemy's Optics had used, and redoes his experiments on refraction.",
            cross: false
          },
          {
            id: "phys-al-kindi-optics",
            note: "Uses the principle that light goes out in all directions from every point of an object, which al-Kindī had argued.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-aristotle",
            note: "Joins the natural philosophers' view that something enters the eye to the mathematicians' geometry of rays.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-shen-kuo",
        title: "Dream Pool Essays (Mengxi Bitan)",
        author: "Shen Kuo (沈括)",
        year: "1088",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "scientific-method",
        tagline: "Documents magnetic compass declination, fossil-based geological uplift, and movable-type printing.",
        summary: "Song polymath Shen Kuo inferred ancient climate shifts from bamboo fossils in dry northern cliffs and distinguished true north from magnetic north.",
        repliesTo: [
          {
            id: "phys-zhang-heng-lingxian",
            note: "Discusses the armillary sphere and explains the Moon's phases by reflected sunlight, as Zhang Heng had.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "phys-yixing",
            note: "Praises and criticises the Dayan calendar while reforming the calendar at the Song Bureau of Astronomy.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Reports by craftsmen and officials, including the printer Bi Sheng's method"
        ]
      },
      {
        id: "phys-maya-dresden",
        title: "The Venus and Eclipse Tables of the Dresden Codex",
        author: "Maya scribes of Yucatán",
        year: "c. 1200 – 1400",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "astronomy-cosmology",
        tagline: "Bark-paper tables follow Venus over 65 cycles, with corrections, and list the days on which eclipses may occur.",
        summary: "The scribes used a place-value count in twenties with a sign for zero. The surviving copy is late, but its Venus table refers to dates several centuries earlier.",
        repliesTo: [
          {
            id: "phys-mul-apin",
            note: "Babylonians and Maya each tracked Venus for omens over long periods, with no contact between them.",
            cross: false,
            kind: "parallel"
          }
        ],
        repliesToExternal: [
          "Classic Maya inscriptions and lunar reckoning"
        ]
      },
      {
        id: "phys-maragha",
        title: "The Maragha School: al-Tadhkira and The Final Quest",
        author: "Naṣīr al-Dīn al-Ṭūsī, Muʾayyad al-Dīn al-ʿUrḍī & Ibn al-Shāṭir",
        year: "1261 – c. 1350",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "astronomy-cosmology",
        tagline: "Rebuilds the planetary models from uniform circular motions alone, without Ptolemy's equant.",
        summary: "Al-Ṭūsī showed how two circles can produce a straight-line motion, a device now called the Tusi couple. Ibn al-Shāṭir in Damascus produced models that also fitted the Moon's distance far better.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Rejects the equant and the lunar model as physically impossible while keeping the Earth at the centre.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-ibn-al-haytham",
            note: "Answers the challenge of Ibn al-Haytham's Doubts Concerning Ptolemy, which listed these contradictions.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-al-farisi",
        title: "Tanqīḥ al-Manāẓir (The Revision of the Optics)",
        author: "Kamāl al-Dīn al-Fārisī",
        year: "c. 1309",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "light-fields",
        tagline: "Explains the rainbow by light that is refracted twice and reflected inside a drop, tested with a water-filled glass sphere.",
        summary: "Al-Fārisī traced the primary and secondary bows separately. Theodoric of Freiberg reached much the same explanation in Germany at nearly the same time.",
        repliesTo: [
          {
            id: "sci-ibn-al-haytham",
            note: "Comments on the whole Book of Optics and corrects its explanation of the rainbow.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Quṭb al-Dīn al-Shīrāzī, his teacher"
        ]
      },
      {
        id: "phys-merton-oresme",
        title: "The Mean Speed Theorem, Impetus and the Turning Earth",
        author: "William Heytesbury, Jean Buridan & Nicole Oresme",
        year: "c. 1335 – 1377",
        era: "phys-medieval",
        universalEra: "medieval",
        tradition: "mechanics-relativity",
        tagline: "Scholars at Oxford and Paris analyse speed as a quantity, draw it as a graph, and ask whether the Earth might spin.",
        summary: "The Oxford calculators stated that a uniformly accelerated body covers the same distance as one moving at its middle speed. Oresme proved this with a diagram and argued that no observation could rule out a daily turning of the Earth.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Arises from university commentaries on Aristotle and departs from him on projectiles and speed.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-philoponus",
            note: "Buridan's impetus resembles the impressed force of Philoponus, whose idea reached the Latin world indirectly through Arabic writers.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "phys-nilakantha",
        title: "Tantrasaṅgraha",
        author: "Nīlakaṇṭha Somayājī",
        year: "1501",
        era: "phys-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "astronomy-cosmology",
        tagline: "Revises the planetary models of Kerala so that Mercury and Venus are carried round with the Sun in a consistent way.",
        summary: "In a related commentary he describes the five planets as moving round the Sun, which itself goes round the Earth. The work also contains the series developed by Mādhava's school.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Improves the motion of the inner planets by a different route from Greek astronomy; no contact with Ptolemy's text is shown.",
            cross: false,
            kind: "parallel"
          }
        ],
        repliesToExternal: [
          "Āryabhaṭa's Āryabhaṭīya and Parameśvara's observations"
        ]
      },
      {
        id: "sci-copernicus",
        title: "De revolutionibus orbium coelestium",
        author: "Nicolaus Copernicus",
        year: "1543",
        era: "phys-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "astronomy-cosmology",
        tagline: "Places the Sun at the center of the planetary system, turning Earth into a moving planet.",
        summary: "To eliminate Ptolemy's equant and unify planetary retrograde loops, Copernicus proposed a heliocentric cosmos that triggered the Scientific Revolution.",
        repliesTo: [
          {
            id: "sci-ptolemy",
            note: "Follows the plan of the Almagest while replacing its Earth-centred models and the equant.",
            cross: false
          },
          {
            id: "phys-maragha",
            note: "Uses devices equivalent to the Tusi couple and Ibn al-Shāṭir's lunar model; the similarity is close, but the route by which he learned of them is not established.",
            cross: false,
            kind: "parallel"
          },
          {
            id: "phys-aristarchus",
            note: "Named Aristarchus as a forerunner in a passage that he cut before printing.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "phys-al-battani",
            note: "Cites al-Battānī's observations many times.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "phys-tycho",
        title: "De nova stella & Astronomiae instauratae progymnasmata",
        author: "Tycho Brahe",
        year: "1573 – 1602",
        era: "phys-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "astronomy-cosmology",
        tagline: "Shows that a new star and a comet lie beyond the Moon, and measures planetary positions more exactly than anyone before.",
        summary: "From his island observatory of Hven, Tycho proposed that the planets circle the Sun while the Sun circles the Earth. His sister Sophia assisted with some of the observations.",
        repliesTo: [
          {
            id: "phys-nilakantha",
            kind: "parallel",
            note: "Both let the planets circle a sun that itself circles the Earth; no contact is documented."
          },
          {
            id: "sci-copernicus",
            note: "Admires Copernicus' mathematics but finds no sign of the Earth's motion and offers a compromise system.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-ptolemy",
            note: "Replaces the star positions handed down from the Almagest with new ones.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-aristotle",
            note: "The new star of 1572 contradicts the belief that nothing in the heavens changes.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-gilbert",
        title: "De Magnete",
        author: "William Gilbert",
        year: "1600",
        era: "phys-renaissance-reformation",
        universalEra: "renaissance-reformation",
        tradition: "light-fields",
        tagline: "Concludes from trials with a spherical lodestone that the Earth itself is a great magnet.",
        summary: "Gilbert separated magnetism from the attraction of rubbed amber and coined the Latin word behind 'electricity'. He tested sailors' lore, such as the claim that garlic weakens a magnet, and rejected it.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Attacks the schools for reasoning about nature from books and gives the Earth an active power.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Petrus Peregrinus, Letter on the Magnet (1269)",
          "Robert Norman on the dip of the needle (1581)"
        ]
      },
      {
        id: "sci-kepler",
        title: "Astronomia Nova & Harmonices Mundi",
        author: "Johannes Kepler",
        year: "1609 / 1619",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "astronomy-cosmology",
        tagline: "Discovers planets move in ellipses—not circles—obeying three exact mathematical laws.",
        summary: "Using Tycho Brahe's observations of Mars, Kepler abandoned two millennia of circular-orbit dogma and sought physical forces emanating from the Sun.",
        repliesTo: [
          {
            id: "phys-tycho",
            note: "Finds the ellipse because Tycho's positions for Mars were too exact to allow an error of eight arc minutes.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-copernicus",
            note: "Accepts the central Sun but replaces circles by ellipses.",
            cross: false
          },
          {
            id: "phys-gilbert",
            note: "Models the Sun's pull on the planets on Gilbert's magnetism.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "sci-galileo",
        title: "Sidereus Nuncius & Two New Sciences",
        author: "Galileo Galilei",
        year: "1610 / 1638",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "mechanics-relativity",
        tagline: "Turns the telescope skyward and discovers the law of falling bodies (d ∝ t²) and inertia.",
        summary: "Jupiter's moons and the phases of Venus told against the old cosmology, though they did not alone prove Copernicus right. The Two New Sciences treats falling and thrown bodies mathematically.",
        repliesTo: [
          {
            id: "sci-copernicus",
            note: "Offers telescopic evidence for the Sun-centred system and answers objections to a moving Earth.",
            cross: false
          },
          {
            id: "sci-archimedes",
            note: "Takes the mathematical mechanics of Archimedes as his model against Aristotle's physics.",
            cross: false
          },
          {
            id: "phys-merton-oresme",
            note: "Uses a mean speed argument and diagram like Oresme's; how he learned of them is debated.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "phys-philoponus",
            note: "Cites Philoponus in his early writings on motion.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "sci-bacon",
        title: "Novum Organum",
        author: "Francis Bacon",
        year: "1620",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "scientific-method",
        tagline: "Champions inductive experimental tables and collaborative science to master nature.",
        summary: "Warning against 'idols of the mind,' Bacon outlined an inductive method of systematic observation and negative instances to replace sterile scholastic syllogisms.",
        repliesTo: [
          {
            id: "sci-aristotle",
            note: "Names his book a New Organon in open challenge to Aristotle's logic of deduction.",
            cross: false
          },
          {
            id: "phys-gilbert",
            note: "Criticises Gilbert for building a whole philosophy on the lodestone, as an example of generalising too soon.",
            cross: false,
            kind: "reception"
          },
          {
            id: "sci-ibn-al-haytham",
            note: "Both ask for systematic trials; Bacon does not appear to have drawn on the Book of Optics.",
            cross: false,
            kind: "parallel"
          }
        ]
      },
      {
        id: "phys-newton-opticks",
        title: "Opticks",
        author: "Isaac Newton",
        year: "1672 / 1704",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "light-fields",
        tagline: "Proves with prisms that white light is a mixture of rays, each with its own colour and bending.",
        summary: "The book is written in English as a chain of experiments. Its closing Queries speculate about light as particles, forces between atoms and the use of induction.",
        repliesTo: [
          {
            id: "phys-al-farisi",
            kind: "parallel",
            note: "Newton explained the rainbow with refraction in drops and a theory of colour; he did not know al-Fārisī's work."
          },
          {
            id: "phys-huygens",
            note: "Argues in the Queries against a pure wave theory because light does not spread round corners as sound does.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-bacon",
            note: "Presents its conclusions as drawn from experiments by induction, in the spirit the Royal Society claimed from Bacon.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Robert Boyle on colours and Robert Hooke's criticism"
        ]
      },
      {
        id: "phys-huygens",
        title: "Horologium Oscillatorium & Treatise on Light",
        author: "Christiaan Huygens",
        year: "1673 / 1690",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "light-fields",
        tagline: "Works out the physics of the pendulum clock and explains reflection and refraction by spreading waves.",
        summary: "Each point of a wavefront acts as the source of a new wavelet. The theory also explained the double refraction of Iceland spar.",
        repliesTo: [
          {
            id: "sci-galileo",
            note: "Corrects Galileo's claim that a circular pendulum keeps perfect time and finds the curve that does.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-ibn-al-haytham",
            note: "Gives a physical reason for the laws of reflection and refraction studied in the optical tradition that began with him.",
            cross: false,
            kind: "inheritance"
          }
        ],
        repliesToExternal: [
          "Descartes on light and refraction"
        ]
      },
      {
        id: "sci-newton-leibniz",
        title: "Principia Mathematica & Calculus",
        author: "Isaac Newton & Gottfried Wilhelm Leibniz",
        year: "1684 – 1687",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "mechanics-relativity",
        tagline: "Unifies terrestrial and celestial mechanics via three laws of motion, universal gravitation, and calculus.",
        summary: "Newton's Principia derived Kepler's ellipses from an inverse-square gravity law, while Newton (fluxions) and Leibniz (dx/dy differentials) independently created infinitesimal calculus.",
        repliesTo: [
          {
            id: "sci-galileo",
            note: "Brings Galileo's results on falling bodies and projectiles under general laws of motion.",
            cross: false
          },
          {
            id: "sci-kepler",
            note: "Derives Kepler's planetary laws from inverse-square gravitation.",
            cross: false
          },
          {
            id: "phys-huygens",
            note: "Uses Huygens' work on circular motion and the pendulum; Leibniz learned advanced mathematics from him in Paris.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-du-chatelet",
        title: "Institutions de physique & the French Principia",
        author: "Émilie du Châtelet",
        year: "1740 / 1759",
        era: "phys-early-modern",
        universalEra: "early-modern",
        tradition: "mechanics-relativity",
        tagline: "Translates Newton into French with her own commentary and argues that a moving body's force grows with the square of its speed.",
        summary: "Du Châtelet finished the translation shortly before her death in 1749. It is still the standard complete French version.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Translates the Principia, restates its proofs in the calculus of Leibniz, and defends Leibniz's living force against Newton's followers.",
            cross: false,
            kind: "reception"
          }
        ],
        repliesToExternal: [
          "Willem 's Gravesande's experiments with falling balls"
        ]
      },
      {
        id: "phys-herschel",
        title: "On the Construction of the Heavens & the Catalogues of Nebulae",
        author: "William & Caroline Herschel",
        year: "1785 – 1802",
        era: "phys-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "astronomy-cosmology",
        tagline: "A brother and sister sweep the sky with home-made telescopes and draw the first plan of the Milky Way.",
        summary: "William had found Uranus in 1781. Caroline recorded and reduced the observations, discovered several comets, and corrected Flamsteed's star catalogue.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Extends gravitation to the stars by showing that some double stars orbit each other and that clusters gather over time.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-galileo",
            note: "Continues the telescopic survey of the Milky Way that Galileo had resolved into stars.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-laplace-fourier",
        title: "Mécanique Céleste & Analytic Theory of Heat",
        author: "Pierre-Simon Laplace & Joseph Fourier",
        year: "1799 / 1822",
        era: "phys-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "astronomy-cosmology",
        tagline: "Perfects Newtonian determinism and probability while Fourier series decompose any wave into sines.",
        summary: "Laplace showed planetary perturbations stabilize over time and formalized Bayesian probability; Fourier modeled heat flow by representing arbitrary functions as trigonometric sums.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Extends Newtonian mechanics to the long-term stability of the solar system and to partial differential equations.",
            cross: false
          }
        ]
      },
      {
        id: "phys-oersted-ampere",
        title: "The Electric Pile and Electromagnetism",
        author: "Alessandro Volta, Hans Christian Ørsted & André-Marie Ampère",
        year: "1800 – 1827",
        era: "phys-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "light-fields",
        tagline: "A steady current moves a compass needle, and within months electricity and magnetism have one mathematical theory.",
        summary: "Volta's pile of 1800 supplied the current. Ørsted published the effect in 1820, and Ampère showed that currents attract and repel each other.",
        repliesTo: [
          {
            id: "phys-gilbert",
            note: "Rejoins electricity and magnetism, which Gilbert had separated.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-newton-leibniz",
            note: "Ampère models the force between pieces of current on Newton's law of gravitation.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Schelling's philosophy of nature (for Ørsted)",
          "Luigi Galvani on animal electricity"
        ]
      },
      {
        id: "phys-young-fresnel",
        title: "The Wave Theory of Light and Interference",
        author: "Thomas Young & Augustin-Jean Fresnel",
        year: "1801 – 1819",
        era: "phys-revolution-idealism",
        universalEra: "revolution-idealism",
        tradition: "light-fields",
        tagline: "Shows that light added to light can make darkness, and works out the mathematics of its waves.",
        summary: "When Fresnel entered the Paris Academy's prize contest, Poisson objected that a round shadow would then have a bright spot at its centre. Arago looked and found it.",
        repliesTo: [
          {
            id: "phys-newton-opticks",
            note: "Reinterprets Newton's own measurements of coloured rings as evidence for waves instead of particles.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-huygens",
            note: "Joins Huygens' wavelets to the principle of interference.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-carnot-boltzmann",
        title: "Thermodynamics & Statistical Mechanics (S = k log W)",
        author: "Sadi Carnot, Rudolf Clausius & Ludwig Boltzmann",
        year: "1824 / 1865 / 1877",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "heat-matter-quanta",
        tagline: "Introduces entropy, the arrow of time, and probability as the micro-origin of heat.",
        summary: "Tracing heat-engine efficiency limits, Clausius coined entropy while Boltzmann derived the Second Law statistically from molecular microstates.",
        repliesTo: [
          {
            id: "phys-joule-helmholtz",
            note: "Clausius and Kelvin reconcile Carnot's principle with the conservation of energy, which gives the first and second laws.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-laplace-fourier",
            note: "Explains why heat flows only one way, a fact that Fourier's equation describes but does not explain.",
            cross: false
          }
        ]
      },
      {
        id: "sci-faraday-maxwell",
        title: "Experimental Researches & Treatise on Electricity and Magnetism",
        author: "Michael Faraday & James Clerk Maxwell",
        year: "1831 / 1873",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "light-fields",
        tagline: "Replaces action-at-a-distance with physical fields, proving light is an electromagnetic wave.",
        summary: "Faraday's lines of force and electromagnetic induction were translated by Maxwell into four field equations unifying electricity, magnetism, and optics.",
        repliesTo: [
          {
            id: "phys-oersted-ampere",
            note: "Faraday reverses Ørsted's discovery by producing a current from a changing magnet, and Maxwell rewrites Ampère's law.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-young-fresnel",
            note: "Identifies the light waves of Young and Fresnel as electromagnetic.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-laplace-fourier",
            note: "Replaces forces acting at a distance, as in Laplace's physics, by a field that fills space.",
            cross: false
          }
        ]
      },
      {
        id: "phys-joule-helmholtz",
        title: "The Conservation of Energy",
        author: "Julius Robert Mayer, James Prescott Joule & Hermann von Helmholtz",
        year: "1842 – 1847",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "heat-matter-quanta",
        tagline: "Heat, motion, electricity and chemical action are shown to be exchangeable at a fixed rate, with nothing lost.",
        summary: "Mayer argued it from physiology, Joule measured it with falling weights and paddles, and Helmholtz gave it mathematical form. A quarrel over priority followed.",
        repliesTo: [
          {
            id: "phys-du-chatelet",
            note: "Generalises the conservation of living force, which du Châtelet and others had defended for mechanics.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "sci-laplace-fourier",
            note: "Replaces the theory of heat as an indestructible fluid, which Laplace had used.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Benjamin Thompson (Count Rumford) on heat from boring cannon"
        ]
      },
      {
        id: "phys-kirchhoff-huggins",
        title: "Chemical Analysis by Spectral Observations",
        author: "Gustav Kirchhoff & Robert Bunsen; William Huggins",
        year: "1859 – 1864",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "light-fields",
        tagline: "Each element is found to have its own bright and dark lines, so the Sun and stars can be analysed from a distance.",
        summary: "Kirchhoff explained the dark lines that Fraunhofer had mapped in sunlight. Huggins, later working with Margaret Lindsay Huggins, applied the method to stars and showed that some nebulae are glowing gas.",
        repliesTo: [
          {
            id: "phys-newton-opticks",
            note: "Turns Newton's spectrum into a tool of chemical analysis.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-herschel",
            note: "Settles that some of Herschel's nebulae are gas and not unresolved stars.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Joseph Fraunhofer's map of the solar lines (1814)"
        ]
      },
      {
        id: "phys-mach",
        title: "The Science of Mechanics",
        author: "Ernst Mach",
        year: "1883",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "scientific-method",
        tagline: "A critical history of mechanics argues that absolute space and time cannot be observed and should be dropped.",
        summary: "Mach held that inertia depends on the other masses of the universe. He also refused for most of his life to accept atoms as more than a convenience.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "Examines Newton's bucket experiment and denies that it proves absolute space.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "George Berkeley's criticism of absolute motion"
        ]
      },
      {
        id: "phys-michelson-morley",
        title: "On the Relative Motion of the Earth and the Luminiferous Ether",
        author: "Albert Michelson & Edward Morley",
        year: "1887",
        era: "phys-radical-19c",
        universalEra: "radical-19c",
        tradition: "light-fields",
        tagline: "A very exact optical experiment looks for the Earth's motion through the ether and finds none.",
        summary: "Light beams sent along two perpendicular arms came back without the expected shift. Lorentz and FitzGerald saved the ether by supposing that moving bodies contract.",
        repliesTo: [
          {
            id: "phys-young-fresnel",
            note: "Tests the ether that the wave theory required as the medium of light.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-faraday-maxwell",
            note: "Follows a suggestion by Maxwell on how the Earth's speed through the ether might be detected.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-curie",
        title: "Researches on Radioactive Substances",
        author: "Marie Curie, with Pierre Curie",
        year: "1898 – 1911",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Measures the rays from uranium minerals, infers unknown elements and isolates radium from tonnes of ore.",
        summary: "Marie Curie coined the word radioactivity and treated it as a property of atoms. She received Nobel Prizes in physics (1903) and in chemistry (1911).",
        repliesTo: [
          {
            id: "sci-faraday-maxwell",
            note: "Tracks the rays by the faint electric current that they produce in air, not by their mark on a photographic plate.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Henri Becquerel's uranium rays (1896)"
        ]
      },
      {
        id: "sci-quantum-mechanics",
        title: "Quantum Mechanics (Planck, Bohr, Heisenberg, Schrödinger, Dirac)",
        author: "Max Planck, Niels Bohr, Werner Heisenberg, Erwin Schrödinger & Paul Dirac",
        year: "1900 / 1925–1928",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Replaces classical determinism with quantized energy, wavefunctions, uncertainty, and antimatter.",
        summary: "Starting from Planck's blackbody quanta and Einstein's photons, quantum mechanics rebuilt atomic physics and chemistry around probability amplitudes and non-commuting observables.",
        repliesTo: [
          {
            id: "sci-carnot-boltzmann",
            note: "Planck used Boltzmann's statistical entropy to fit the spectrum of heat radiation.",
            cross: false
          },
          {
            id: "sci-einstein",
            note: "Extends Einstein's light quanta to atoms, while he objected to its reliance on chance.",
            cross: false
          },
          {
            id: "phys-rutherford",
            note: "Bohr's first theory explains why Rutherford's nuclear atom does not collapse.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-kirchhoff-huggins",
            note: "Accounts for the spectral lines and for Kirchhoff's question about black-body radiation.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-einstein",
        title: "Special & General Relativity (Annus Mirabilis & 1915)",
        author: "Albert Einstein",
        year: "1905 / 1915",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "mechanics-relativity",
        tagline: "Unifies space and time via constant light speed, then explains gravity as curved spacetime.",
        summary: "Resolving Maxwell-Newton clashes, Einstein replaced absolute space and Newtonian force with E = mc² and gravitational field equations on a Riemannian spacetime manifold.",
        repliesTo: [
          {
            id: "sci-faraday-maxwell",
            note: "Makes the constant speed of light in Maxwell's theory a principle that holds for every observer.",
            cross: false
          },
          {
            id: "phys-mach",
            note: "Credited Mach's criticism of absolute space as an encouragement; Mach's idea of inertia guided the search for general relativity.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-michelson-morley",
            note: "Makes the ether unnecessary; Einstein gave differing accounts of how much this experiment mattered to him.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-newton-leibniz",
            note: "Replaces the force of gravity by the curvature of spacetime, with Newton's law as an approximation.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-rutherford",
        title: "The Scattering of α and β Particles by Matter and the Structure of the Atom",
        author: "Ernest Rutherford",
        year: "1911",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Explains why some alpha particles bounce back from gold foil: the atom has a tiny charged centre.",
        summary: "The scattering was observed by Hans Geiger and Ernest Marsden in Manchester. Bohr used the nuclear atom in 1913 to explain the spectrum of hydrogen.",
        repliesTo: [
          {
            id: "phys-curie",
            note: "Uses the radiation studied by the Curies as a probe of the atom; Rutherford and Soddy had already explained it as one element changing into another.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "J. J. Thomson's electron and model of the atom"
        ]
      },
      {
        id: "phys-leavitt-hubble",
        title: "The Period–Luminosity Relation and the Recession of the Nebulae",
        author: "Henrietta Swan Leavitt & Edwin Hubble",
        year: "1912 – 1929",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "Pulsating stars become a measuring rod that shows other galaxies exist, and that the farther they are the faster they recede.",
        summary: "Leavitt found the rule from photographs of the Magellanic Clouds at Harvard. Hubble used it to place Andromeda outside the Milky Way and then to compare distances with Vesto Slipher's velocities.",
        repliesTo: [
          {
            id: "phys-herschel",
            note: "Settles the old question whether the nebulae the Herschels catalogued include other star systems.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-kirchhoff-huggins",
            note: "Uses shifted spectral lines to measure velocity.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "phys-lemaitre",
        title: "The Expanding Universe and the Primeval Atom",
        author: "Alexander Friedmann & Georges Lemaître",
        year: "1922 – 1931",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "Shows that Einstein's equations allow a universe that grows, and suggests that it began from a dense first state.",
        summary: "Friedmann found the solutions mathematically. Lemaître, a physicist and Catholic priest, linked them to the redshifts of galaxies in 1927 and warned against using the idea as proof of creation.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Solves Einstein's equations without his assumption of a static universe; Einstein at first rejected both papers.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-leavitt-hubble",
            note: "Interprets the recession of the galaxies as the expansion of space.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-bose",
        title: "Planck's Law and the Hypothesis of Light Quanta",
        author: "Satyendra Nath Bose",
        year: "1924",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Derives Planck's radiation law by counting light quanta as particles that cannot be told apart.",
        summary: "Writing from Dacca, Bose sent the paper to Einstein, who translated it into German and extended the method to atoms. Particles that follow this counting are now called bosons.",
        repliesTo: [
          {
            id: "sci-carnot-boltzmann",
            note: "Keeps Boltzmann's method of counting states but changes what counts as a different state.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-einstein",
            note: "Takes Einstein's light quanta literally and removes the last classical step from Planck's law.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "phys-payne-gaposchkin",
        title: "Stellar Atmospheres",
        author: "Cecilia Payne-Gaposchkin",
        year: "1925",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "Finds that stars are made mostly of hydrogen and helium, against the belief that they resemble the Earth.",
        summary: "Henry Norris Russell persuaded her to call the result almost certainly not real, and confirmed it himself four years later. She later became the first woman to head a department at Harvard.",
        repliesTo: [
          {
            id: "phys-kirchhoff-huggins",
            note: "Reads the lines in Harvard's collection of spectra with a theory of temperature and ionisation, not only as signs of an element's presence.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-quantum-mechanics",
            note: "Relies on the new atomic physics of energy levels.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Meghnad Saha's ionisation equation (1920)",
          "Annie Jump Cannon's classification of stars"
        ]
      },
      {
        id: "phys-chandrasekhar",
        title: "The Maximum Mass of Ideal White Dwarfs & An Introduction to the Study of Stellar Structure",
        author: "Subrahmanyan Chandrasekhar",
        year: "1931 – 1939",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "Calculates that a dead star above about 1.4 solar masses cannot hold itself up.",
        summary: "Chandrasekhar worked out the idea on the voyage from India to England at nineteen. Arthur Eddington ridiculed the conclusion in public in 1935; it is now the standard starting point for neutron stars and black holes.",
        repliesTo: [
          {
            id: "sci-quantum-mechanics",
            note: "Applies the exclusion principle and relativistic quantum statistics to a whole star.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-einstein",
            note: "Shows that special relativity sets a limit which the earlier theory of R. H. Fowler had missed.",
            cross: false,
            kind: "development"
          }
        ]
      },
      {
        id: "sci-popper-kuhn",
        title: "Logic of Scientific Discovery & Structure of Scientific Revolutions",
        author: "Karl Popper & Thomas S. Kuhn",
        year: "1934 / 1962",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "scientific-method",
        tagline: "Falsifiability versus paradigm shifts: how science actually tests and overturns worldviews.",
        summary: "Inspired by Einstein's eclipse test, Popper defined science by bold falsifiable conjectures; Kuhn replied that normal science works within paradigms until anomalies trigger revolutions.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Takes Einstein's overthrow of Newton as the prime case study of scientific demarcation and revolution.",
            cross: false
          },
          {
            id: "sci-bacon",
            note: "Dismantles Baconian naive inductivism with falsificationism and historical paradigm shifts.",
            cross: true
          }
        ]
      },
      {
        id: "phys-epr-bell",
        title: "Can Quantum-Mechanical Description Be Considered Complete? & On the Einstein Podolsky Rosen Paradox",
        author: "Albert Einstein, Boris Podolsky & Nathan Rosen; John Bell",
        year: "1935 / 1964",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "A thought experiment against quantum mechanics becomes a test that can be carried out in the laboratory.",
        summary: "Einstein and his colleagues held that quantum theory leaves something out. Bell proved that no local completion can match all its predictions, and experiments since 1972 have sided with quantum mechanics.",
        repliesTo: [
          {
            id: "sci-quantum-mechanics",
            note: "Challenges the claim of Bohr and Heisenberg that the wave function says all that can be said.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "David Bohm's hidden-variable theory (1952)",
          "Grete Hermann's criticism of von Neumann's proof (1935)"
        ]
      },
      {
        id: "phys-meitner",
        title: "Disintegration of Uranium by Neutrons: A New Type of Nuclear Reaction",
        author: "Lise Meitner & Otto Frisch",
        year: "1939",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Explains the strange chemistry found by Hahn and Strassmann: the uranium nucleus has split in two.",
        summary: "Meitner had fled Berlin in 1938 because she was of Jewish descent. She calculated the energy released and Frisch named the process fission; the Nobel Prize went to Hahn alone.",
        repliesTo: [
          {
            id: "phys-rutherford",
            note: "Treats the nucleus as a drop that can stretch and divide, something not expected in earlier work on Rutherford's nucleus.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-einstein",
            note: "Uses the equivalence of mass and energy to account for the energy released.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Otto Hahn & Fritz Strassmann's radiochemical results",
          "Bohr's and Gamow's liquid-drop model"
        ]
      },
      {
        id: "sci-standard-model",
        title: "The Standard Model of Particle Physics & QED",
        author: "Richard Feynman, Murray Gell-Mann, Steven Weinberg & Abdus Salam",
        year: "1948 / 1964 – 1973",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Gauge symmetries unite electromagnetism, the weak force, and quarks into one quantum field theory.",
        summary: "Renormalized quantum field theory and SU(3)×SU(2)×U(1) gauge symmetry predicted the W/Z bosons, top quark, and Higgs boson with astonishing precision.",
        repliesTo: [
          {
            id: "sci-quantum-mechanics",
            note: "Combines quantum mechanics with special relativity in a theory of fields.",
            cross: false
          },
          {
            id: "phys-wu",
            note: "Builds the difference between left and right found by Wu into the theory of the weak force.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-rutherford",
            note: "Repeats at higher energy Rutherford's method of scattering to find quarks inside the proton.",
            cross: false,
            kind: "inheritance"
          }
        ]
      },
      {
        id: "phys-cmb",
        title: "The Cosmic Microwave Background",
        author: "Ralph Alpher & Robert Herman; Arno Penzias & Robert Wilson",
        year: "1948 / 1965",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "A hiss that a radio antenna picks up from every direction turns out to be heat left from the early universe.",
        summary: "Alpher and Herman had predicted such radiation in 1948 but were largely forgotten. Penzias and Wilson found it by accident in New Jersey, and Robert Dicke's group in Princeton explained it.",
        repliesTo: [
          {
            id: "phys-lemaitre",
            note: "Gives strong evidence for a hot dense beginning and against the rival steady-state theory.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-quantum-mechanics",
            note: "The radiation follows Planck's law for a body about three degrees above absolute zero.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Hoyle, Bondi & Gold's steady-state theory (1948)"
        ]
      },
      {
        id: "phys-wu",
        title: "Experimental Test of Parity Conservation in Beta Decay",
        author: "Chien-Shiung Wu, with T. D. Lee & C. N. Yang",
        year: "1956 – 1957",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "heat-matter-quanta",
        tagline: "Cold cobalt nuclei send out electrons mostly in one direction, so nature does distinguish left from right.",
        summary: "Lee and Yang had pointed out that mirror symmetry was untested in weak interactions. Wu designed the experiment with a low-temperature group in Washington; the 1957 Nobel Prize went to Lee and Yang only.",
        repliesTo: [
          {
            id: "sci-quantum-mechanics",
            note: "Overturns the assumption, normal in quantum theory since the 1920s, that all its laws are the same in a mirror.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-curie",
            note: "Uses the beta rays of a radioactive source as evidence about a basic law.",
            cross: false,
            kind: "borrowing"
          }
        ],
        repliesToExternal: [
          "Enrico Fermi's theory of beta decay (1934)"
        ]
      },
      {
        id: "phys-penrose-hawking",
        title: "Gravitational Collapse and Space-Time Singularities & Particle Creation by Black Holes",
        author: "Roger Penrose & Stephen Hawking",
        year: "1965 – 1975",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "mechanics-relativity",
        tagline: "Proves that collapse must end in a singularity, then finds that black holes should give off heat.",
        summary: "Penrose showed that singularities do not depend on perfect symmetry, and Hawking applied the argument to the beginning of the universe. Hawking radiation has not been observed.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Derives consequences of general relativity that Einstein himself had doubted.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-chandrasekhar",
            note: "Addresses what happens to stars too heavy to become white dwarfs or neutron stars.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-carnot-boltzmann",
            note: "Gives black holes a temperature and an entropy, following Jacob Bekenstein.",
            cross: false,
            kind: "borrowing"
          }
        ]
      },
      {
        id: "phys-lakatos-feyerabend",
        title: "Methodology of Scientific Research Programmes & Against Method",
        author: "Imre Lakatos & Paul Feyerabend",
        year: "1970 / 1975",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "scientific-method",
        tagline: "Two friends disagree: one seeks rules for judging whole research programmes, the other holds that no rule has never been broken.",
        summary: "Lakatos judged programmes by whether they predict new facts. Feyerabend used Galileo as his main example to argue that great advances violate every proposed method.",
        repliesTo: [
          {
            id: "sci-popper-kuhn",
            note: "Lakatos tries to reconcile Popper's criticism with Kuhn's history; Feyerabend rejects both the rules and the reconstruction.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-galileo",
            note: "Feyerabend claims that Galileo won by persuasion and new interpretations as much as by evidence.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "phys-rubin",
        title: "The Rotation of the Andromeda Nebula and of 21 Spiral Galaxies",
        author: "Vera Rubin & W. Kent Ford",
        year: "1970 – 1980",
        era: "phys-twentieth-century",
        universalEra: "twentieth-century",
        tradition: "astronomy-cosmology",
        tagline: "Stars far from the centres of galaxies move as fast as those closer in, which points to large amounts of unseen matter.",
        summary: "Rubin and Ford measured galaxy after galaxy with a sensitive spectrograph. Most astronomers infer dark matter; a minority propose to change the law of gravity instead.",
        repliesTo: [
          {
            id: "sci-newton-leibniz",
            note: "The visible mass cannot account for these speeds if Newton's law of gravitation holds.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-leavitt-hubble",
            note: "Studies how the galaxies that Hubble placed outside our own turn, using their spectra.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Fritz Zwicky on missing mass in the Coma cluster (1933)"
        ]
      },
      {
        id: "phys-accelerating-universe",
        title: "Observational Evidence from Supernovae for an Accelerating Universe",
        author: "Adam Riess, Brian Schmidt, Saul Perlmutter & their teams",
        year: "1998",
        era: "phys-later",
        universalEra: "later",
        tradition: "astronomy-cosmology",
        tagline: "Distant exploding stars are fainter than expected, which suggests that the expansion of the universe is speeding up.",
        summary: "Two rival teams reached the same result within months. The cause is called dark energy, and its nature is unknown.",
        repliesTo: [
          {
            id: "phys-cmb",
            note: "Maps of the background radiation confirmed the expansion history the supernovae had suggested."
          },
          {
            id: "phys-rubin",
            note: "Dark matter from galaxy rotation and dark energy from supernovae together form the present standard cosmology."
          },
          {
            id: "phys-lemaitre",
            note: "Measures how the expansion has changed over time and finds that it is not slowing.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-leavitt-hubble",
            note: "Extends the relation of distance and redshift to far greater distances with a new kind of standard candle.",
            cross: false,
            kind: "development"
          },
          {
            id: "sci-einstein",
            note: "Brings back the cosmological constant that Einstein had introduced and then abandoned.",
            cross: false,
            kind: "reception"
          }
        ]
      },
      {
        id: "phys-ligo",
        title: "Observation of Gravitational Waves from a Binary Black Hole Merger",
        author: "The LIGO & Virgo Collaborations",
        year: "2016",
        era: "phys-later",
        universalEra: "later",
        tradition: "mechanics-relativity",
        tagline: "Two detectors in the United States feel space stretch as two black holes merge more than a billion light-years away.",
        summary: "The signal arrived on 14 September 2015 and lasted a fraction of a second. The arms of each detector changed by far less than the width of a proton.",
        repliesTo: [
          {
            id: "sci-einstein",
            note: "Confirms directly the waves that Einstein derived in 1916 and at times doubted.",
            cross: false,
            kind: "development"
          },
          {
            id: "phys-michelson-morley",
            note: "Uses a kilometre-scale descendant of Michelson's interferometer.",
            cross: false,
            kind: "inheritance"
          },
          {
            id: "phys-penrose-hawking",
            note: "Gives direct evidence for the black holes studied in theory since the 1960s.",
            cross: false,
            kind: "development"
          }
        ],
        repliesToExternal: [
          "Rainer Weiss, Kip Thorne & Ronald Drever's detector proposals"
        ]
      }
    ]
  });
})();

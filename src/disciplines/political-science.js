(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "political-science",
    name: "Political Science",
    shortName: "Political Science",
    color: "#b45309",
    soft: "#fef3c7",
    subtitle:
      "How founding texts reply to each other — from Jerusalem (The Bible), Athens (Greece & Rome), and the separate roots of China and India",
    emptyIntro:
      "The political genealogy starts from Jerusalem (The Bible) and Athens (Thucydides, Plato & Aristotle), which merge in Augustine and al-Fārābī, alongside separate roots in China (Confucius, Mencius, Han Fei) and India (Kautilya) that meet the Western chain again in Tokugawa and Meiji Japan, Gandhi and Ambedkar.",
    storageKeys: {
      books: "ptree_custom_books_v1",
      progress: "ptree_progress_v1",
    },
    traditions: [
      {
        id: "jerusalem",
        label: "Jerusalem (Bible)",
        color: "#b45309",
        soft: "#fef3c7",
        rootBookIds: ["bible"],
      },
      {
        id: "athens",
        label: "Athens (Greece & Rome)",
        color: "#1d4ed8",
        soft: "#dbeafe",
        rootBookIds: ["thucydides-war", "plato-republic", "aristotle-politics"],
      },
      {
        id: "synthesis",
        label: "Both / Synthesis",
        color: "#0f766e",
        soft: "#ccfbf1",
        isSynthesis: true,
      },
      {
        id: "beyond",
        label: "Beyond the West",
        color: "#be123c",
        soft: "#ffe4e6",
        // Only Confucius is traced as a root: Weber's one remark on Kautilya would
        // otherwise tag every reply to Weber (Schmitt, Strauss, Habermas…) as non-Western.
        rootBookIds: ["confucius-analects"],
      },
    ],
    rootSplit: {
      eraId: "roots",
      columns: [
        {
          tradition: "jerusalem",
          label: "Root I · Jerusalem (The Bible)",
          bookIds: ["bible"],
        },
        {
          tradition: "athens",
          label: "Root II · Athens & Rome",
          bookIds: [
            "thucydides-war",
            "plato-republic",
            "aristotle-politics",
            "polybius-histories",
            "cicero-republic",
          ],
        },
        {
          tradition: "beyond",
          label: "Root III · China & India",
          bookIds: ["confucius-analects", "mencius-mandate", "han-feizi", "kautilya-arthashastra"],
        },
      ],
    },
    eras: [
      { id: "roots", label: "The Starting Points", period: "Antiquity", universalEra: "antiquity-roots" },
      { id: "merge", label: "The Roots Merge: Christendom & Islam", period: "426 – 1377", universalEra: "medieval" },
      { id: "break", label: "The Break", period: "1513 – 1576", universalEra: "renaissance-reformation" },
      { id: "contract", label: "Sovereignty & the Social Contract", period: "1625 – 1762", universalEra: "early-modern" },
      { id: "revolution", label: "Revolution & Reaction", period: "1787 – 1840", universalEra: "revolution-idealism" },
      { id: "radical", label: "Liberty & the Radical Turn", period: "1840 – 1887", universalEra: "radical-19c" },
      { id: "modern", label: "The 20th Century", period: "1905 – 1988", universalEra: "twentieth-century" },
      { id: "contemporary", label: "After the Cold War", period: "1989 – Present", universalEra: "later" },
    ],
    corePath: [
      "plato-republic",
      "hobbes-leviathan",
      "locke-two-treatises",
      "rousseau-social-contract",
      "marx-capital",
      "schmitt-political",
    ],
    books: [
      {
        id: "bible",
        title: "The Bible (1 Samuel, Matthew, Romans)",
        author: "Biblical Tradition (Jerusalem)",
        year: "Antiquity",
        era: "roots",
        tradition: "jerusalem",
        tagline: "What do we owe God, and what do we owe the earthly ruler?",
        summary:
          "Sets the foundational biblical questions of political authority. In 1 Samuel 8, Israel demands a king and God warns what kings will seize; in Matthew 22, Jesus distinguishes rendering unto Caesar from rendering unto God; in Romans 13, Paul commands subjection to governing authorities as ordained by God.",
        repliesTo: [],
      },
      {
        id: "thucydides-war",
        title: "History of the Peloponnesian War (the Melian Dialogue)",
        author: "Thucydides",
        year: "c. 400 BC",
        era: "roots",
        tradition: "athens",
        tagline: "The strong do what they can and the weak suffer what they must.",
        summary:
          "The founding text of political realism. Thucydides explains the war between Athens and Sparta by fear, honour and interest, and in the Melian Dialogue (Book V) has Athenian envoys tell a small island that justice only applies between equals in power. Plato's Thrasymachus argues the same thesis, and Hobbes made his name by translating the book in 1629.",
        repliesTo: [],
      },
      {
        id: "plato-republic",
        title: "Republic",
        author: "Plato",
        year: "c. 375 BC",
        era: "roots",
        tradition: "athens",
        tagline: "Justice, the ideal city, and rule by philosopher-kings.",
        summary:
          "The separate Greek root (Athens), answering both the Sophists (Thrasymachus's claim that justice is the advantage of the stronger) and Athenian democracy, which executed Socrates. Envisions a hierarchical polis governed by reason and philosopher-kings with shared property among guardians.",
        repliesTo: [],
      },
      {
        id: "aristotle-politics",
        title: "Politics",
        author: "Aristotle",
        year: "c. 350 BC",
        era: "roots",
        tradition: "athens",
        tagline: "Man is a political animal; study real constitutions, not utopias.",
        summary:
          "Directly challenges Plato's ideal city in Book II—defending private property, the family, and civic plurality. Grounded in empirical comparison of actual constitutions, Aristotle argues that the polis exists by nature for the good life.",
        repliesTo: [
          {
            id: "plato-republic",
            note: "Book II directly attacks Plato's ideal city, shared property, and communal families in favor of empirical constitutions.",
          },
        ],
      },
      {
        id: "polybius-histories",
        title: "Histories, Book VI (the mixed constitution)",
        author: "Polybius",
        year: "c. 150 BC",
        era: "roots",
        tradition: "athens",
        tagline: "Every simple constitution decays in a cycle; Rome escaped by mixing all three.",
        summary:
          "A Greek hostage in Rome explains how the Romans conquered the known world in under 53 years. Monarchy, aristocracy and democracy each decay into tyranny, oligarchy and mob rule in a fixed cycle (anacyclosis); Rome's consuls, Senate and popular assemblies check one another and so hold the decay off. The source of the mixed-constitution idea behind Cicero, Machiavelli's Discourses, Montesquieu and the American founders.",
        repliesTo: [
          {
            id: "plato-republic",
            note: "Draws his cycle of decaying regimes from Republic VIII, naming Plato as his predecessor.",
          },
          {
            id: "aristotle-politics",
            note: "Builds on Aristotle's three good and three corrupt constitutions and his praise of a mixed polity.",
          },
        ],
      },
      {
        id: "cicero-republic",
        title: "On the Republic / On the Laws",
        author: "Marcus Tullius Cicero",
        year: "54 – 51 BC",
        era: "roots",
        universalEra: "classical-late",
        tradition: "athens",
        tagline: "A commonwealth is a people joined by agreement on law; true law is right reason in agreement with nature.",
        summary:
          "Rome's answer to Plato, written as the Republic was collapsing. A commonwealth (res publica) is 'the property of a people', a multitude joined by agreement on law and shared interest; Scipio defends Rome's mixed constitution as the best. Book III preserves the sceptic Carneades' attack on justice, and On the Laws defines true law as right reason in agreement with nature, binding on all peoples: the bridge from Stoicism to medieval natural law.",
        repliesTo: [
          {
            id: "polybius-histories",
            note: "Scipio, Polybius's friend and patron, defends Rome's mixed constitution in Polybian terms.",
          },
          {
            id: "plato-republic",
            note: "Modelled on Plato's dialogue, and ends with the Dream of Scipio as Plato ends with the Myth of Er.",
          },
        ],
      },
      {
        id: "confucius-analects",
        title: "Analects (論語) — on government",
        author: "Confucius (Kongzi)",
        year: "c. 500 BC (compiled later)",
        era: "roots",
        tradition: "beyond",
        tagline: "Govern by virtue and ritual, not by laws and punishments; first rectify the names.",
        summary:
          "The root of the Chinese political tradition, separate from Jerusalem and Athens. Lead the people with laws and punishments and they will stay out of trouble but feel no shame; lead them with virtue and ritual and they will correct themselves (2.3). Asked what he would do first in government, Confucius answers 'rectify the names' (13.3); elsewhere: let the ruler be a ruler, the minister a minister, the father a father (12.11). Rule rests on moral example and the people's trust.",
        repliesTo: [],
      },
      {
        id: "mencius-mandate",
        title: "Mencius (孟子) — the Mandate of Heaven",
        author: "Mencius (Mengzi)",
        year: "c. 300 BC",
        era: "roots",
        tradition: "beyond",
        tagline: "The people matter most, the ruler least; a tyrant loses Heaven's mandate.",
        summary:
          "Confucius's great successor turns his ethics into a theory of legitimacy. Heaven sees as the people see, so a ruler keeps the Mandate of Heaven only while he cares for them. Asked whether it was right to kill the last tyrant of the Shang, Mencius answers that he has heard of the punishment of a mere ruffian, not the murder of a king (1B.8). Huang Zongxi and later Chinese reformers built on this right to remove a tyrant.",
        repliesTo: [
          {
            id: "confucius-analects",
            note: "Turns Confucius's rule by virtue into a test of legitimacy: a ruler who abandons benevolence forfeits Heaven's mandate.",
          },
        ],
      },
      {
        id: "han-feizi",
        title: "Han Feizi (韓非子) — Legalist statecraft",
        author: "Han Feizi",
        year: "c. 240 BC",
        era: "roots",
        tradition: "beyond",
        tagline: "Rule by law, technique and the power of position; virtue is no basis for a state.",
        summary:
          "The Legalist answer to the Confucians, written by a student of Xunzi. Since people follow their interest, the ruler should govern by clear laws with sure rewards and punishments (fa), by techniques for controlling his ministers (shu), and by the power of his position (shi). Han Fei counts Confucian scholars among the 'five vermin' of the state. The Qin used his doctrine to unify China in 221 BC.",
        repliesTo: [
          {
            id: "confucius-analects",
            note: "Mocks rule by the ancient kings' virtue as waiting by a tree stump for another rabbit to run into it.",
          },
          {
            id: "mencius-mandate",
            note: "Rejects the Mencian faith that benevolent rule wins the people: reward and punishment, not kindness, secure obedience.",
          },
        ],
      },
      {
        id: "kautilya-arthashastra",
        title: "Arthaśāstra — the science of the state",
        author: "Kautilya (Chāṇakya)",
        year: "c. 300 BC – 200 AD",
        era: "roots",
        tradition: "beyond",
        tagline: "The seven limbs of the state, the circle of kings, and a king whose happiness lies in his subjects' happiness.",
        summary:
          "India's great treatise on statecraft, a root of its own. It defines the state by seven elements (king, ministers, territory, fort, treasury, army and ally), maps foreign policy as a circle (maṇḍala) in which a neighbour is a natural enemy and the neighbour's neighbour a natural friend, and sets out spies, diplomacy and war with cold precision, while insisting that the king's good lies in the welfare of his subjects. Max Weber judged Machiavelli harmless by comparison.",
        repliesTo: [],
      },
      {
        id: "augustine-city-of-god",
        title: "City of God",
        author: "Augustine of Hippo",
        year: "426",
        era: "merge",
        universalEra: "classical-late",
        tradition: "synthesis",
        tagline: "No earthly state is truly just; politics is a consequence of sin.",
        summary:
          "Replies to pagans blaming Christianity for the 410 sack of Rome, merging Scripture with Platonism. Distinguishes the earthly city (driven by love of self) from the heavenly city, arguing against Cicero that true justice cannot exist in any earthly commonwealth.",
        repliesTo: [
          {
            id: "bible",
            note: "Draws on Scripture to contrast the heavenly city with fallen earthly kingdoms.",
          },
          {
            id: "plato-republic",
            note: "Synthesizes Platonism with Christian theology while denying Plato's claim that an earthly polis can realize true justice.",
          },
          {
            id: "cicero-republic",
            note: "Books II and XIX test Cicero's definition of a republic as a people united by agreement on justice, and conclude that Rome never was one.",
          },
        ],
      },
      {
        id: "shotoku-constitution",
        title: "The Seventeen-Article Constitution (十七条憲法)",
        author: "attributed to Prince Shōtoku",
        year: "604",
        era: "merge",
        universalEra: "early-medieval",
        tradition: "beyond",
        tagline: "Harmony is to be valued, and important matters should be decided after discussion with many.",
        summary: "The text is a list of moral rules for officials, not a constitution in the modern sense. It survives only in the Nihon shoki of 720, and many historians doubt that it was written in 604.",
        repliesTo: [
          {
            id: "confucius-analects",
            note: "Opens with a phrase on harmony that is close to a line in the Analects, and asks officials for ritual and good faith.",
            cross: true
          },
          {
            id: "han-feizi",
            kind: "inheritance",
            note: "Some articles on reward, punishment and one ruler are close to Legalist teaching.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Buddhism, which the second article calls the final refuge of all beings"
        ]
      },
      {
        id: "farabi-virtuous-city",
        title: "The Virtuous City (Ārāʾ ahl al-madīna al-fāḍila)",
        author: "Al-Fārābī",
        year: "c. 942 – 950",
        era: "merge",
        tradition: "beyond",
        tagline: "Plato's philosopher-king becomes the prophet-lawgiver of a virtuous city.",
        summary:
          "The founder of political philosophy in Islam, called the 'Second Teacher' after Aristotle. Al-Fārābī recasts Plato's Republic for a world of revealed law: the first ruler of the virtuous city unites philosophy and prophecy, and religion gives the many, in images, what philosophy knows by demonstration. He sets the virtuous city against ignorant, wicked and errant cities. Leo Strauss later took him as the model of careful writing under persecution.",
        repliesTo: [
          {
            id: "plato-republic",
            note: "Recasts the philosopher-king as the prophet-lawgiver, keeping Plato's analogy between the soul and the city.",
          },
          {
            id: "aristotle-politics",
            note: "Joins Aristotle's city, where human happiness is achieved, to Plato's ideal ruler.",
          },
        ],
      },
      {
        id: "aquinas-summa",
        title: "Summa Theologica / On Kingship",
        author: "Thomas Aquinas",
        year: "1270s",
        era: "merge",
        tradition: "synthesis",
        tagline: "Politics is natural and good; natural law bridges divine and human law.",
        summary:
          "Using the newly rediscovered Aristotle, Aquinas revises Augustine's view of politics as merely a remedy for sin. Natural law harmonizes reason and revelation, making political community part of human flourishing under God.",
        repliesTo: [
          {
            id: "augustine-city-of-god",
            note: "Rejects the idea that politics is only a consequence of sin, treating political life as natural and good.",
          },
          {
            id: "aristotle-politics",
            note: "Integrates the newly recovered Aristotle into Christian theology via natural law.",
          },
        ],
      },
      {
        id: "marsilius-defensor-pacis",
        title: "Defensor Pacis",
        author: "Marsilius of Padua",
        year: "1324",
        era: "merge",
        tradition: "athens",
        tagline: "Legitimate authority comes from the citizens, not the Pope.",
        summary:
          "Attacks papal claims to temporal supremacy over kings and secular states. Turning Aristotle's Politics against ecclesiastical hierarchy, Marsilius argues that the human legislator—the whole body of citizens—is the true source of law.",
        repliesTo: [
          {
            id: "aquinas-summa",
            note: "Challenges medieval papal-theological supremacy and separates secular law from ecclesiastical jurisdiction.",
          },
          {
            id: "aristotle-politics",
            note: "Deploys Aristotle's civic framework against the Church to ground law in the citizen body.",
            cross: true,
          },
        ],
      },
      {
        id: "ibn-khaldun-asabiyya",
        title: "Muqaddimah — group feeling and the cycle of dynasties",
        author: "Ibn Khaldūn",
        year: "1377",
        era: "merge",
        tradition: "beyond",
        tagline: "Group feeling builds dynasties; luxury dissolves them within three or four generations.",
        summary:
          "Written in a North Africa of rising and falling dynasties. Ibn Khaldūn explains power by ʿasabiyya, the solidarity of a kin group hardened by desert life: a tribe with strong group feeling conquers the cities, founds a dynasty, softens in luxury and is conquered in turn, usually within three or four generations. Politics is studied as it actually is, through a new science of human society (ʿilm al-ʿumrān), not as the philosophers' ideal city.",
        repliesTo: [
          {
            id: "farabi-virtuous-city",
            note: "Sets aside the philosophers' virtuous city as a hypothesis that almost never occurs, and studies real dynasties instead.",
          },
          {
            id: "aristotle-politics",
            note: "Starts from the philosophers' maxim that man is political by nature and cannot live without society, then asks what makes rule last.",
          },
        ],
      },
      {
        id: "machiavelli-prince",
        title: "The Prince / Discourses on Livy",
        author: "Niccolò Machiavelli",
        year: "1513 / c. 1517",
        era: "break",
        tradition: "synthesis",
        tagline: "Politics separated from morality; learn how not to be good.",
        summary:
          "Breaks with the classical and Christian 'mirrors for princes' tradition that instructed rulers in virtue. In Chapter 15 of The Prince, Machiavelli dismisses 'imagined republics' like Plato's and Augustine's, focusing instead on effectual truth, power, and necessity. The Discourses on Livy, written in the same years and published in 1531, a year before The Prince, praise the free and turbulent Roman Republic, where conflict between nobles and people kept liberty alive.",
        repliesTo: [
          {
            id: "augustine-city-of-god",
            note: "Dismisses imagined Christian/classical republics in Chapter 15 in favor of how rulers actually hold power.",
          },
          {
            id: "plato-republic",
            note: "Rejects Plato's philosophical idealism and virtue-centered politics for 'effectual truth'.",
            cross: true,
          },
          {
            id: "polybius-histories",
            note: "Discourses I.2 retells Polybius's cycle of constitutions almost word for word, and praises Rome's mixed order.",
          },
        ],
      },
      {
        id: "more-utopia",
        title: "Utopia",
        author: "Thomas More",
        year: "1516",
        era: "break",
        tradition: "synthesis",
        tagline: "An island without private property, imagined to shame Christian Europe.",
        summary:
          "A Christian humanist answers Plato with a satire. Book I attacks England for hanging thieves and for the enclosures in which sheep 'devour men'; Book II describes an island with common property, a six-hour working day and religious toleration, run by pagans who live better than Christians. Whether More meant it as a model or a joke is still debated. Written three years after The Prince, it is the idealist pole of the age.",
        repliesTo: [
          {
            id: "plato-republic",
            note: "His narrator praises Plato's community of property and builds a whole island on it.",
          },
        ],
      },
      {
        id: "luther-secular-authority",
        title: "On Secular Authority",
        author: "Martin Luther",
        year: "1523",
        era: "break",
        tradition: "jerusalem",
        tagline: "Two kingdoms: temporal rulers govern bodies, not souls.",
        summary:
          "Replies to the Catholic Church and Catholic princes attempting to suppress the Reformation. Through a radical re-reading of Romans 13, Luther separates the spiritual kingdom of Christ from the coercive sword of the state, helping trigger Europe's religious wars.",
        repliesTo: [
          {
            id: "aquinas-summa",
            note: "Breaks with Catholic scholastic synthesis of spiritual and temporal hierarchy.",
          },
          {
            id: "bible",
            note: "Formulates the two-kingdoms doctrine through a new reading of Romans 13.",
            cross: true,
          },
        ],
      },
      {
        id: "bodin-six-books",
        title: "Six Books of the Commonwealth",
        author: "Jean Bodin",
        year: "1576",
        era: "break",
        tradition: "synthesis",
        tagline: "Sovereignty is the absolute and perpetual power of a commonwealth, and it cannot be divided.",
        summary:
          "Written four years after the St Bartholomew's Day Massacre, while France tore itself apart over religion. Bodin gives the first systematic theory of sovereignty: a single supreme power that makes law for all and is not bound by its own laws, though it remains bound by divine and natural law. A mixed constitution is therefore impossible, because there must always be one final authority. Hobbes built on him.",
        repliesTo: [
          {
            id: "machiavelli-prince",
            note: "His preface condemns Machiavelli for teaching tyranny and impiety, and grounds power in law instead of cunning.",
          },
          {
            id: "polybius-histories",
            note: "Denies that Rome or any state was ever truly mixed: sovereignty is indivisible.",
          },
        ],
      },
      {
        id: "grotius-war-peace",
        title: "On the Law of War and Peace — the law of nations",
        author: "Hugo Grotius",
        year: "1625",
        era: "contract",
        tradition: "synthesis",
        tagline: "Natural law would bind even if God did not exist; war itself has rules.",
        summary:
          "Written in exile during the Thirty Years' War, and the founding text of international law. Against the sceptic Carneades, Grotius argues that natural law flows from human sociability and would hold even if we granted, impiously, that there is no God. Sovereign states form a society under law: a war is just only for defence, recovery of property or punishment, and must be fought within limits.",
        repliesTo: [
          {
            id: "cicero-republic",
            note: "Opens by refuting Carneades, whose speech against justice survived in Book III of Cicero's Republic.",
          },
          {
            id: "aquinas-summa",
            note: "Inherits scholastic natural law and just-war doctrine but frees them from theology ('even if God did not exist').",
          },
        ],
      },
      {
        id: "hobbes-leviathan",
        title: "Leviathan",
        author: "Thomas Hobbes",
        year: "1651",
        era: "contract",
        tradition: "synthesis",
        tagline: "The state of nature, the social contract, and the absolute sovereign.",
        summary:
          "Written amid the English Civil War and Europe's wars of religion. Constructs sovereignty from individual fear of violent death rather than Aristotelian nature—and devotes Parts III–IV to reinterpreting Scripture so the civil sovereign, not the clergy, holds final authority.",
        repliesTo: [
          {
            id: "luther-secular-authority",
            note: "Answers post-Reformation religious wars by denying churches independent political authority over subjects.",
          },
          {
            id: "machiavelli-prince",
            note: "Adopts unsentimental realism about power while grounding obedience in a scientific social contract.",
          },
          {
            id: "bible",
            note: "Dedicates Parts III–IV to biblical exegesis proving the sovereign commands external religious obedience.",
            cross: true,
          },
          {
            id: "aristotle-politics",
            note: "Rejects Aristotle's 'political animal' and scholasticism as 'vain philosophy'.",
            cross: true,
          },
          {
            id: "thucydides-war",
            note: "His first published work was a 1629 translation of Thucydides, chosen to show the folly of democracy.",
          },
          {
            id: "bodin-six-books",
            note: "Takes over Bodin's single, undivided sovereign and grounds it in a contract instead of in the household.",
          },
        ],
      },
      {
        id: "huang-zongxi",
        title: "Waiting for the Dawn (明夷待訪錄)",
        author: "Huang Zongxi",
        year: "1663",
        era: "contract",
        tradition: "beyond",
        tagline: "The ruler exists for the people, not the people for the ruler.",
        summary:
          "Written by a Ming loyalist after the Manchu conquest. Huang argues that the ancient kings served the world, but later rulers treated the empire as their family's private property and its laws as 'the laws of one family'. He calls for ministers who serve the people rather than the emperor, schools where scholars may criticise the court, and a strong chief minister. Late-Qing reformers reprinted it as China's own case against despotism.",
        repliesTo: [
          {
            id: "mencius-mandate",
            note: "Builds on Mencius's 'the people matter most' to call a ruler who exploits the world its greatest enemy.",
          },
          {
            id: "han-feizi",
            note: "Attacks the Legalist autocracy of the Qin and its heirs, whose laws serve one dynasty rather than the realm.",
          },
        ],
      },
      {
        id: "spinoza-ttp",
        title: "Theological-Political Treatise",
        author: "Baruch Spinoza",
        year: "1670",
        era: "contract",
        tradition: "synthesis",
        tagline: "The purpose of the state is freedom: let everyone think what they like and say what they think.",
        summary:
          "Published anonymously in the Dutch Republic and soon banned. Spinoza reads the Bible historically, as a human text written for its time, to free philosophy from theology. Like Hobbes he equates natural right with power, but concludes that the best state is a democracy that lets people think and speak freely, because no one can hand over their own judgement.",
        repliesTo: [
          {
            id: "hobbes-leviathan",
            note: "Accepts Hobbes's natural right as power but, as he told a correspondent, keeps natural right intact inside the state.",
          },
          {
            id: "bible",
            note: "Treats Scripture as a historical document that teaches obedience, not truth, so it cannot rule philosophy or the state.",
          },
        ],
      },
      {
        id: "filmer-patriarcha",
        title: "Patriarcha",
        author: "Robert Filmer",
        year: "1680",
        era: "contract",
        tradition: "jerusalem",
        tagline: "Kings inherit Adam's God-given patriarchal rule from Genesis.",
        summary:
          "Written before the Civil War and published in 1680. Defends the divine right of kings against natural-freedom consent theorists such as Bellarmine and Suárez; his Observations (1652) later turned the attack on Hobbes. Argues from Genesis that no one is born free: all political authority descends directly from Adam's absolute fatherly dominion over his children.",
        repliesTo: [
          {
            id: "hobbes-leviathan",
            note: "His Observations on Hobbes (1652) reject the premise that humans are naturally equal and create sovereignty by contract.",
          },
          {
            id: "bible",
            note: "Builds the divine right of kings directly on Adam's patriarchal authority in Genesis.",
            cross: true,
          },
        ],
      },
      {
        id: "locke-two-treatises",
        title: "Two Treatises of Government",
        author: "John Locke",
        year: "1689",
        era: "contract",
        tradition: "synthesis",
        tagline: "Natural rights, property, consent, and the right to resist tyranny.",
        summary:
          "The First Treatise is a line-by-line refutation of Filmer's Genesis arguments. The Second Treatise answers Hobbes: the state of nature is governed by natural law, individuals retain rights to life, liberty, and property, and citizens may dissolve a tyrannical government.",
        repliesTo: [
          {
            id: "filmer-patriarcha",
            note: "The First Treatise demolishes Filmer's biblical defense of patriarchal divine right line by line.",
          },
          {
            id: "hobbes-leviathan",
            note: "The Second Treatise counters Hobbes: the state of nature isn't total war, and rights limit the sovereign.",
          },
        ],
      },
      {
        id: "sorai-seidan",
        title: "Discourse on Government (政談 Seidan)",
        author: "Ogyū Sorai",
        year: "c. 1727",
        era: "contract",
        tradition: "beyond",
        tagline: "The Way is not a law of nature but institutions the sage-kings invented to order society.",
        summary:
          "Written for the shogun Tokugawa Yoshimune. Sorai rejects the Neo-Confucian claim that social order mirrors a natural principle: the Way of the ancient kings was made by them, as rites, music, laws and institutions for keeping the realm at peace. He proposes concrete reforms, such as registering the population, settling the samurai back on the land and curbing the money economy that was ruining them. Maruyama Masao saw in this turn from nature to invention the seed of Japanese political modernity.",
        repliesTo: [
          {
            id: "confucius-analects",
            note: "Goes back to the ancient sage-kings Confucius revered, and reads their Way as human institutions rather than inner morality.",
          },
          {
            id: "mencius-mandate",
            note: "Turns away from Mencius's appeal to innate goodness: order comes from rites and laws, not from the heart.",
          },
        ],
      },
      {
        id: "montesquieu-spirit",
        title: "The Spirit of the Laws",
        author: "Montesquieu",
        year: "1748",
        era: "contract",
        tradition: "synthesis",
        tagline: "Power must check power: separate the legislative, executive and judicial.",
        summary:
          "A comparative science of laws as they suit each people's climate, religion, commerce and customs. Montesquieu sorts governments into republics (moved by virtue), monarchies (honour) and despotisms (fear), and finds in England a constitution aimed at political liberty, secured by separating legislative, executive and judicial power so that power checks power. He was the most cited secular author in American political writing of the founding era.",
        repliesTo: [
          {
            id: "hobbes-leviathan",
            note: "Book I rejects Hobbes's war of all against all: natural man is timid, and war begins only with society.",
          },
          {
            id: "locke-two-treatises",
            note: "Turns Locke's division of legislative and executive power into a full separation of three powers, read off the English constitution.",
          },
          {
            id: "machiavelli-prince",
            note: "His Considerations on the Romans (1734) rewrites the Discourses' story of Rome's greatness and decline.",
          },
        ],
      },
      {
        id: "hume-original-contract",
        title: "Of the Original Contract / Idea of a Perfect Commonwealth",
        author: "David Hume",
        year: "1748 / 1752",
        era: "contract",
        tradition: "synthesis",
        tagline: "Governments rest on opinion and habit, not on any contract.",
        summary:
          "Hume takes apart the Whig theory of the social contract. Almost every government began in usurpation or conquest, and hardly any subject ever consented; a poor peasant who knows no foreign language cannot choose to leave, so 'tacit consent' is a fiction. Allegiance rests on opinion, habit and the usefulness of order. His 'Idea of a Perfect Commonwealth' argued, against the received view, that a large republic could be more stable than a small one, an idea Madison took up.",
        repliesTo: [
          {
            id: "locke-two-treatises",
            note: "Shows that Lockean consent, express or tacit, describes almost no real government.",
          },
        ],
      },
      {
        id: "rousseau-social-contract",
        title: "Discourse on Inequality / The Social Contract",
        author: "Jean-Jacques Rousseau",
        year: "1755 / 1762",
        era: "contract",
        tradition: "synthesis",
        tagline: "Property corrupted us; legitimacy belongs only to the general will.",
        summary:
          "Argues that Hobbes and Locke projected greedy, civilized man backward onto the 'state of nature.' Private property and social comparison produced inequality and chains; genuine freedom requires popular sovereignty governed by the general will.",
        repliesTo: [
          {
            id: "locke-two-treatises",
            note: "Critiques Locke's defense of unequal property accumulation and representative limits on popular rule.",
          },
          {
            id: "hobbes-leviathan",
            note: "Argues Hobbes mistook corrupted socialized humans for natural man and rejects alienating sovereignty to a monarch.",
          },
          {
            id: "montesquieu-spirit",
            note: "Book III weighs Montesquieu's principle that liberty is not a fruit of every climate.",
          },
        ],
      },
      {
        id: "federalist-papers",
        title: "The Federalist Papers",
        author: "Alexander Hamilton, James Madison & John Jay",
        year: "1787 – 1788",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Ambition must be made to counteract ambition; a large republic tames faction.",
        summary:
          "Eighty-five newspaper essays urging New York to ratify the US Constitution. Madison's No. 10 argues that a large republic, by multiplying factions, stops any one of them from oppressing the rest; No. 51 builds checks and balances on the premise that men are not angels; Hamilton defends an energetic executive and judicial review. The most influential commentary ever written on a written constitution.",
        repliesTo: [
          {
            id: "montesquieu-spirit",
            note: "Nos. 9 and 47 claim Montesquieu for the Constitution, against opponents who cited his view that republics must be small.",
          },
          {
            id: "hume-original-contract",
            note: "Madison's extended republic in No. 10 follows Hume's 'Idea of a Perfect Commonwealth'.",
          },
        ],
      },
      {
        id: "burke-reflections",
        title: "Reflections on the Revolution in France",
        author: "Edmund Burke",
        year: "1790",
        era: "revolution",
        tradition: "synthesis",
        tagline: "The founding text of conservatism: inherited institutions over abstract rights.",
        summary:
          "Attacks the French Revolution, Richard Price's pro-revolutionary sermon, and Rousseauian theories of sweeping rationalist redesign. Argues that society is a delicate partnership across the dead, the living, and the unborn—prudence and prescription outweigh abstract rights.",
        repliesTo: [
          {
            id: "rousseau-social-contract",
            note: "Condemns abstract 'rights of man' and Rousseau-inspired revolutionary blueprints as destructive of social order.",
          },
        ],
      },
      {
        id: "wollstonecraft-rights-of-men",
        title: "A Vindication of the Rights of Men",
        author: "Mary Wollstonecraft",
        year: "1790",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Reason and universal human rights against aristocratic tradition.",
        summary:
          "One of the earliest direct rebuttals to Burke's Reflections (preceding her Rights of Woman). Exposes Burke's defense of inherited privilege and property as sentimental apology for inequality, arguing instead for rational universal rights.",
        repliesTo: [
          {
            id: "burke-reflections",
            note: "Immediate rebuttal attacking Burke's reverence for rank, inherited property, and prejudice over reason.",
          },
        ],
      },
      {
        id: "paine-rights-of-man",
        title: "Rights of Man",
        author: "Thomas Paine",
        year: "1791",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Every generation is free to choose its own government.",
        summary:
          "A fierce popular reply to Burke defending the French Revolution and republican democracy. Paine argues that the dead have no authority over the living, hereditary monarchy is absurd, and legitimate constitutions rest on equal natural rights.",
        repliesTo: [
          {
            id: "burke-reflections",
            note: "Direct point-by-point reply rejecting Burke's claim that past generations bind the living.",
          },
        ],
      },
      {
        id: "kant-perpetual-peace",
        title: "Toward Perpetual Peace",
        author: "Immanuel Kant",
        year: "1795",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Republics, a federation of free states and a right to hospitality can end war.",
        summary:
          "Written after Prussia and revolutionary France made peace at Basel, in the form of a treaty. Every state's constitution shall be republican, since citizens who bear the costs of war will be slow to declare it; the law of nations shall rest on a federation of free states; and cosmopolitan right shall be limited to hospitality toward strangers. The source of today's democratic-peace theory and of the League of Nations idea.",
        repliesTo: [
          {
            id: "grotius-war-peace",
            note: "Calls Grotius, Pufendorf and Vattel 'sorry comforters', whose codes are cited to justify wars and never stop one.",
          },
          {
            id: "rousseau-social-contract",
            note: "Builds on Rousseau's republic of self-given law and his commentary on the Abbé de Saint-Pierre's plan for perpetual peace.",
          },
          {
            id: "hobbes-leviathan",
            note: "Agrees that states face each other in a Hobbesian state of nature, but argues they can leave it by law.",
          },
        ],
      },
      {
        id: "maistre-considerations",
        title: "Considerations on France",
        author: "Joseph de Maistre",
        year: "1797",
        era: "revolution",
        tradition: "jerusalem",
        tagline: "Constitutions are made by Providence and time, not by reason; the Revolution is a divine punishment.",
        summary:
          "Written by a Savoyard magistrate driven into exile by the French armies. De Maistre reads the Revolution as Providence punishing France, and argues that no assembly can write a constitution, because real constitutions grow out of history and God. 'Man' in general does not exist: he says he has met Frenchmen, Italians and Russians, but never man. His later works defend papal supremacy and the executioner as the cornerstone of order.",
        repliesTo: [
          {
            id: "rousseau-social-contract",
            note: "Attacks Rousseau's idea that a people can make its own constitution by an act of will.",
          },
          {
            id: "burke-reflections",
            note: "Shares Burke's reverence for tradition but gives it a darker, providential and theocratic turn.",
          },
        ],
      },
      {
        id: "jeong-yak-yong-mongmin",
        title: "Mongmin simseo (Admonitions on Governing the People, 牧民心書)",
        author: "Jeong Yak-yong (Dasan)",
        year: "1818",
        era: "revolution",
        universalEra: "revolution-idealism",
        tradition: "beyond",
        tagline: "The magistrate exists for the people, not the people for the magistrate.",
        summary: "Written during eighteen years of exile, the handbook takes a county governor from his appointment to his departure and shows how taxes, grain loans and clerks were used to cheat villagers. Dasan was the leading mind of Korean practical learning (silhak).",
        repliesTo: [
          {
            id: "mencius-mandate",
            note: "Rests on Mencius's teaching that the people come first, and carries it into the details of local office.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Chinese and Korean handbooks for magistrates",
          "Yi Ik's reform proposals"
        ]
      },
      {
        id: "constant-liberty",
        title: "The Liberty of the Ancients Compared with That of the Moderns",
        author: "Benjamin Constant",
        year: "1819",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Ancient liberty was a share in power; modern liberty is private independence protected from power.",
        summary:
          "A lecture in Paris after Napoleon's fall. The ancients were free when they shared directly in the sovereign power of a small city, even though the city controlled their private lives; moderns, absorbed in commerce and private life, want security in their own affairs, and representative government to protect it. Forcing ancient liberty on modern people, as the Jacobins did in Rousseau's name, produced the Terror.",
        repliesTo: [
          {
            id: "rousseau-social-contract",
            note: "Blames Rousseau (and Mably) for transplanting ancient collective sovereignty into a modern nation, which armed the Terror.",
          },
          {
            id: "aristotle-politics",
            note: "Ancient liberty is Aristotle's citizen, who shares in ruling and being ruled; moderns want something else.",
          },
        ],
      },
      {
        id: "hegel-philosophy-of-right",
        title: "Elements of the Philosophy of Right",
        author: "G.W.F. Hegel",
        year: "1820",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Real freedom is realized in ethical life and the rational state.",
        summary:
          "Replies to Rousseau, Kant, and the French Revolution's Reign of Terror. Argues that purely negative or abstract contractual freedom collapses into destruction unless mediated through family, civil society, and the constitutional state.",
        repliesTo: [
          {
            id: "rousseau-social-contract",
            note: "Argues Rousseau's abstract general will led to the Terror and seeks concrete freedom in ethical institutions.",
          },
        ],
      },
      {
        id: "tocqueville-democracy",
        title: "Democracy in America",
        author: "Alexis de Tocqueville",
        year: "1835 / 1840",
        era: "revolution",
        tradition: "synthesis",
        tagline: "Equality is coming everywhere; it can bring freedom or a soft despotism.",
        summary:
          "A French aristocrat's study of the United States after a nine-month journey. Equality of conditions is an irresistible, providential trend; the question is whether it brings freedom or servitude. America shows how local self-government, voluntary associations, religion and a free press can keep a democracy free, but Tocqueville warns of the tyranny of the majority and of a mild, tutelary despotism that keeps citizens in perpetual childhood.",
        repliesTo: [
          {
            id: "montesquieu-spirit",
            note: "Follows Montesquieu's method of explaining laws by mores and social conditions, applied to a new kind of society.",
          },
          {
            id: "federalist-papers",
            note: "Relies on The Federalist to explain the federal Constitution, while doubting that anything can restrain a sovereign majority.",
          },
        ],
      },
      {
        id: "proudhon-property",
        title: "What Is Property?",
        author: "Pierre-Joseph Proudhon",
        year: "1840",
        era: "radical",
        tradition: "synthesis",
        tagline: "Property is theft, says the first person to call himself an anarchist.",
        summary:
          "A self-taught printer from Besançon answers his own question: property is theft. He takes apart the claims that ownership comes from first occupancy or from labour, distinguishes the possession a worker needs from property that collects rent and interest without working, and declares himself an anarchist, the first to adopt the word as a badge. He later proposed mutual banks and federalism in place of the state.",
        repliesTo: [
          {
            id: "locke-two-treatises",
            note: "Turns the labour theory of property around: if labour creates ownership, the workers should own what they make.",
          },
          {
            id: "rousseau-social-contract",
            note: "Extends Rousseau's indictment of property, and later (1851) attacks the social contract as a new mask for government.",
          },
        ],
      },
      {
        id: "marx-capital",
        title: "Critique of Hegel / Communist Manifesto / Capital",
        author: "Karl Marx (& Friedrich Engels)",
        year: "1843–1867",
        era: "radical",
        tradition: "synthesis",
        tagline: "Class struggle and material production drive history, not Hegelian Spirit.",
        summary:
          "Turns Hegel 'right side up'—grounding the state not in rational Spirit but in class conflict and capitalist relations of production. In his Critique of Hegel's Philosophy of Right, Marx calls religion 'the opium of the people,' keeping the biblical critique alive inside historical materialism.",
        repliesTo: [
          {
            id: "hegel-philosophy-of-right",
            note: "Inverts Hegel's idealism, treating the state as an expression of material class relations rather than Spirit.",
          },
          {
            id: "bible",
            note: "Critiques religious consolation ('opium of the people') as inverted consciousness of a fallen social world.",
            cross: true,
          },
          {
            id: "proudhon-property",
            note: "Praised What Is Property? in 1845, then attacked Proudhon in The Poverty of Philosophy (1847).",
          },
        ],
      },
      {
        id: "mill-liberty",
        title: "On Liberty / The Subjection of Women",
        author: "John Stuart Mill",
        year: "1859 / 1869",
        era: "radical",
        tradition: "synthesis",
        tagline: "The only reason to coerce anyone is to prevent harm to others.",
        summary:
          "Mill argues that in democratic times the danger to freedom comes less from government than from the tyranny of public opinion. The harm principle lets society restrict a person's liberty only to prevent harm to others; free speech matters because a silenced opinion may be true, and even a false one keeps the truth alive. The Subjection of Women, shaped by Harriet Taylor, demands full legal equality of the sexes. Yet On Liberty also calls despotism a legitimate way to govern 'barbarians'.",
        repliesTo: [
          {
            id: "tocqueville-democracy",
            note: "Takes the 'tyranny of the majority' from Tocqueville, whose book he reviewed twice, and extends it to social conformity.",
          },
          {
            id: "wollstonecraft-rights-of-men",
            note: "The Subjection of Women takes up the cause of her Vindication of the Rights of Woman (1792).",
          },
        ],
      },
      {
        id: "bakunin-statism",
        title: "Statism and Anarchy",
        author: "Mikhail Bakunin",
        year: "1873",
        era: "radical",
        tradition: "synthesis",
        tagline: "A workers' state will breed a new ruling class of red bureaucrats.",
        summary:
          "Written a year after Marx's faction expelled Bakunin from the First International. Bakunin warns that a 'dictatorship of the proletariat' would mean rule by a small group of former workers and learned socialists, who would soon stop being workers and look down on the people: a despotism worse than the old one. Freedom must be built from below by free federations of communes, without any state.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Predicts that Marx's workers' state would create a new privileged class of officials.",
          },
          {
            id: "proudhon-property",
            note: "Turns Proudhon's mutualist anarchism into collectivist, revolutionary anarchism.",
          },
        ],
      },
      {
        id: "fukuzawa-civilization",
        title: "An Outline of a Theory of Civilization (文明論之概略)",
        author: "Fukuzawa Yukichi",
        year: "1875",
        era: "radical",
        tradition: "beyond",
        tagline: "A nation is independent only if its people are independent.",
        summary:
          "The leading voice of the Meiji Enlightenment, whose face was on the 10,000-yen note from 1984 to 2024. Civilization is the progress in knowledge and virtue of a whole people; Japan must learn Western civilization to keep its independence, and that needs citizens who think for themselves instead of deferring to rulers. Fukuzawa blames the Confucian learning of the Tokugawa era for teaching submission. His earlier An Encouragement of Learning opens with the line that Heaven does not create one person above another.",
        repliesTo: [
          {
            id: "mill-liberty",
            note: "Draws on Mill, Guizot and Buckle: each person's independence of mind is the ground of the nation's independence.",
          },
          {
            id: "confucius-analects",
            note: "Blames Confucian learning for teaching deference to rulers and blocking the spirit of independence.",
          },
        ],
      },
      {
        id: "nietzsche-genealogy",
        title: "On the Genealogy of Morals",
        author: "Friedrich Nietzsche",
        year: "1887",
        era: "radical",
        tradition: "jerusalem",
        tagline: "Democracy and socialism are secularized Christian 'slave morality'.",
        summary:
          "Launches the most direct attack on the biblical root in the modern canon. Traces equality, pity, and universal rights to a 'slave revolt in morality' born in ancient Judaism and Christianity—arguing that modern democracy and socialism are merely Christian values without God.",
        repliesTo: [
          {
            id: "bible",
            note: "Attacks the biblical root directly as a 'slave revolt in morality' driven by ressentiment.",
            cross: false,
          },
          {
            id: "rousseau-social-contract",
            note: "Diagnoses modern egalitarian democracy as secularized Christian slave morality.",
            cross: true,
          },
        ],
      },
      {
        id: "weber-vocation",
        title: "The Protestant Ethic / Politics as a Vocation",
        author: "Max Weber",
        year: "1905 / 1919",
        era: "modern",
        tradition: "synthesis",
        tagline: "Ideas shape capitalism; the state holds the monopoly on legitimate violence.",
        summary:
          "Answers Marx's economic determinism by showing how Calvinist asceticism helped forge modern capitalism, while absorbing Nietzsche's tragic view of value conflict and power. Defines the modern state by its monopoly on the legitimate use of physical force.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Counters pure materialist determinism by showing Protestant religious ethics helped propel capitalism.",
          },
          {
            id: "nietzsche-genealogy",
            note: "Absorbs Nietzsche's diagnosis of disenchantment, irreconcilable value conflict, and politics as power struggle.",
          },
          {
            id: "kautilya-arthashastra",
            note: "Politics as a Vocation calls the Arthaśāstra truly radical 'Machiavellianism', next to which The Prince is harmless.",
          },
        ],
      },
      {
        id: "gandhi-hind-swaraj",
        title: "Hind Swaraj (Indian Home Rule)",
        author: "Mohandas K. Gandhi",
        year: "1909",
        era: "modern",
        tradition: "beyond",
        tagline: "Real home rule is self-rule: not English rule without the English, but freedom from modern civilization.",
        summary:
          "Written in ten days on a ship from London to South Africa, as a dialogue between an editor and a reader. Gandhi rejects the idea that India needs British-style parliaments, railways, lawyers and doctors, calling modern civilization a disease; swaraj means ruling oneself. Since the means shape the end, freedom must be won by satyagraha, nonviolent resistance and the willingness to suffer, not by the bomb.",
        repliesTo: [
          {
            id: "bible",
            note: "Draws nonviolence from the Sermon on the Mount, as read by Tolstoy, alongside the Bhagavad Gita.",
          },
          {
            id: "mill-liberty",
            note: "Rejects the liberal model of progress, Mill's included, that India must copy English institutions before it can rule itself.",
          },
        ],
      },
      {
        id: "lenin-state-revolution",
        title: "The State and Revolution",
        author: "Vladimir Lenin",
        year: "1917",
        era: "modern",
        tradition: "synthesis",
        tagline: "Smash the bourgeois state; the dictatorship of the proletariat will then wither away.",
        summary:
          "Written in hiding between the February and October Revolutions. The state is an organ of class rule, so the workers must smash the existing state machine rather than take it over, and replace it with a dictatorship of the proletariat modelled on the Paris Commune, which will wither away as classes disappear. Within months Lenin's party ruled through a one-party state and a secret police.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Gathers Marx's and Engels's remarks on the Paris Commune and the 'withering away' of the state into a programme.",
          },
          {
            id: "bakunin-statism",
            note: "Answers the anarchists: the state cannot be abolished overnight, only smashed and left to wither.",
          },
        ],
      },
      {
        id: "schmitt-political",
        title: "Political Theology / The Concept of the Political",
        author: "Carl Schmitt",
        year: "1922 / 1932",
        era: "modern",
        tradition: "jerusalem",
        tagline: "Modern state concepts are secularized theology; politics is friend vs. enemy.",
        summary:
          "Replies to liberalism, Kelsen's legal positivism, and Weber's seminars. Declares that 'sovereign is he who decides on the exception' and that all major concepts of modern state theory are secularized theological concepts—bringing the Jerusalem thread full circle.",
        repliesTo: [
          {
            id: "weber-vocation",
            note: "Radicalizes Weber's account of sovereignty and power against liberal legalism and parliamentarism.",
          },
          {
            id: "hobbes-leviathan",
            note: "Draws on Hobbes's sovereign decisionism while rejecting his liberal-individualist openings.",
            cross: true,
          },
          {
            id: "bible",
            note: "Explicitly links modern sovereignty to theology: 'All significant concepts of the modern theory of the state are secularized theological concepts.'",
            cross: true,
          },
          {
            id: "maistre-considerations",
            note: "Political Theology's last chapter praises the counter-revolutionaries de Maistre, Bonald and Donoso Cortés for their decisionism.",
          },
        ],
      },
      {
        id: "gramsci-prison-notebooks",
        title: "Prison Notebooks",
        author: "Antonio Gramsci",
        year: "1929 – 1935",
        era: "modern",
        tradition: "synthesis",
        tagline: "The ruling class rules the West by hegemony, consent built in culture, not by force alone.",
        summary:
          "Written in a Fascist prison, after the prosecutor demanded that 'this brain' be stopped from working for twenty years. Gramsci asks why revolution succeeded in Russia but failed in the West. His answer is hegemony: ruling classes win consent through schools, churches, newspapers and common sense, so the left must wage a long 'war of position' in civil society. The revolutionary party is a 'modern Prince'.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Gives culture and civil society real force instead of treating them as a mere reflection of the economic base.",
          },
          {
            id: "machiavelli-prince",
            note: "Reads The Prince as a manifesto for a collective actor: the party is the 'modern Prince'.",
          },
          {
            id: "lenin-state-revolution",
            note: "Contrasts Russia, where the state was everything and could be stormed, with the West's dense civil society.",
          },
        ],
      },
      {
        id: "strauss-notes",
        title: "Notes on Schmitt / Jerusalem and Athens",
        author: "Leo Strauss",
        year: "1932 / 1967",
        era: "modern",
        tradition: "synthesis",
        tagline: "The Western tradition lives in the permanent tension between Jerusalem and Athens.",
        summary:
          "Critiques Schmitt's Concept of the Political for remaining trapped inside the horizon of liberalism (prompts Schmitt to revise his text). Later frames the entire political-philosophical tradition as the irreconcilable, fertile tension between biblical revelation (Jerusalem) and Greek reason (Athens).",
        repliesTo: [
          {
            id: "schmitt-political",
            note: "Critiques Schmitt as still bound to liberal presuppositions, prompting Schmitt to revise The Concept of the Political.",
          },
          {
            id: "bible",
            note: "Identifies Jerusalem (revelation and obedience) as one of the two permanent poles of Western thought.",
            cross: true,
          },
          {
            id: "plato-republic",
            note: "Identifies Athens (philosophic reason and natural right) as the other pole against historicism.",
            cross: true,
          },
          {
            id: "farabi-virtuous-city",
            note: "His studies of al-Fārābī's Plato (1945) and Persecution and the Art of Writing (1952) take al-Fārābī as the model of writing between the lines.",
          },
        ],
      },
      {
        id: "ambedkar-annihilation",
        title: "Annihilation of Caste",
        author: "B. R. Ambedkar",
        year: "1936",
        era: "modern",
        tradition: "beyond",
        tagline: "Democracy cannot stand on a society of graded inequality; caste must be destroyed, not reformed.",
        summary:
          "A speech written for a Hindu reform conference, which cancelled it when it read the text, so Ambedkar printed it himself. Born an 'untouchable', he argues that caste is a division of labourers, not of labour, sanctioned by scripture, and that India cannot have democracy without liberty, equality and fraternity in social life. Gandhi replied in defence of an idealised varna, and Ambedkar rebutted him in the next edition. He went on to chair the committee that drafted India's constitution.",
        repliesTo: [
          {
            id: "gandhi-hind-swaraj",
            note: "Rejects Gandhi's defence of varna as an ideal division of duties; Gandhi answered in Harijan and Ambedkar replied in the 1937 edition.",
          },
          {
            id: "marx-capital",
            note: "His last essay, 'Buddha or Karl Marx' (1956), weighs Marx's goal of ending exploitation against the Buddha's nonviolent means.",
          },
        ],
      },
      {
        id: "popper-open-society",
        title: "The Open Society and Its Enemies",
        author: "Karl Popper",
        year: "1945",
        era: "modern",
        tradition: "athens",
        tagline: "Plato, Hegel, and Marx as the intellectual enemies of the open society.",
        summary:
          "Written during World War II as a defense of liberal democracy and piecemeal social engineering. Traces totalitarian historicism back through three towering thinkers—Plato, Hegel, and Marx—whose closed utopias sacrifice individual freedom to historical destiny.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Critiques Marxist historicism and prophecy as enemies of critical rationalism and the open society.",
          },
          {
            id: "hegel-philosophy-of-right",
            note: "Attacks Hegelian state-worship and historical determinism as roots of modern authoritarianism.",
            cross: true,
          },
          {
            id: "plato-republic",
            note: "Volume I indicts Plato's closed ideal city and philosopher-king blueprint as proto-totalitarian.",
            cross: true,
          },
        ],
      },
      {
        id: "maruyama-ultranationalism",
        title: "Theory and Psychology of Ultra-Nationalism (超国家主義の論理と心理)",
        author: "Maruyama Masao",
        year: "1946",
        era: "modern",
        tradition: "beyond",
        tagline: "Imperial Japan never became a neutral state: power and morality fused in the emperor, and no one was responsible.",
        summary:
          "Published months after Japan's surrender, and the founding essay of postwar Japanese political science. Unlike the European state, which had become neutral on questions of value, the Meiji state claimed to embody truth and morality in the emperor. Everyone measured their worth by nearness to the throne, and pressure from above was passed down onto the weakest, a structure Maruyama later called a 'system of irresponsibility'. He spent his life looking for the roots of independent citizenship in Sorai and Fukuzawa.",
        repliesTo: [
          {
            id: "schmitt-political",
            note: "Borrows Schmitt's idea of the European 'neutral state' to show what the Japanese state never became.",
          },
          {
            id: "sorai-seidan",
            note: "His wartime studies traced Japan's modern turn to Sorai's separation of politics from Confucian morality.",
          },
          {
            id: "fukuzawa-civilization",
            note: "Holds up Fukuzawa's independent individual as the civic spirit imperial Japan had lacked.",
          },
        ],
      },
      {
        id: "oakeshott-rationalism",
        title: "Rationalism in Politics",
        author: "Michael Oakeshott",
        year: "1947 / 1962",
        era: "modern",
        tradition: "synthesis",
        tagline: "Politics is a practice learned like cooking, not a technique applied from a book.",
        summary:
          "Oakeshott attacks the rationalist who thinks politics can be run from an ideology or a plan, ignoring the practical knowledge carried in traditions of behaviour. The title essay appeared in 1947 and the collection in 1962; its essay 'On Being Conservative' describes a disposition to prefer the familiar to the unknown. He also wrote a celebrated 1946 introduction to Hobbes's Leviathan.",
        repliesTo: [
          {
            id: "burke-reflections",
            note: "Renews Burke's distrust of abstract designs, recast as a theory of practical knowledge.",
          },
          {
            id: "hobbes-leviathan",
            note: "His introduction to Leviathan reads Hobbes as the philosopher of civil association, not of absolutism.",
          },
        ],
      },
      {
        id: "morgenthau-politics-nations",
        title: "Politics Among Nations",
        author: "Hans Morgenthau",
        year: "1948",
        era: "modern",
        tradition: "athens",
        tagline: "International politics is a struggle for power; statesmen think in terms of interest defined as power.",
        summary:
          "The textbook that founded realism in American international relations, by a German-Jewish lawyer who fled the Nazis. Politics is governed by laws rooted in human nature, states pursue interest defined as power, and universal moral principles cannot be applied to states in the abstract. Peace comes from the balance of power and skilled diplomacy, not from law or world government. He later opposed the Vietnam War on realist grounds.",
        repliesTo: [
          {
            id: "thucydides-war",
            note: "Takes Thucydides' interest and power as the timeless core of relations between states.",
          },
          {
            id: "schmitt-political",
            note: "His 1933 book on the concept of the political argued with Schmitt, who he believed had taken ideas from him.",
          },
        ],
      },
      {
        id: "arendt-human-condition",
        title: "Origins of Totalitarianism / The Human Condition",
        author: "Hannah Arendt",
        year: "1951 / 1958",
        era: "modern",
        tradition: "athens",
        tagline: "Recovering public political action against totalitarianism and labor-obsessed modernity.",
        summary:
          "Analyzes the unprecedented terror of 20th-century totalitarianism, then critiques Marx's reduction of human life to labor and necessity. Returns to the Greek polis to recover speech, plurality, and shared political action as the core of human freedom.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Critiques Marx for elevating labor over public action and collapsing politics into economic necessity.",
          },
          {
            id: "aristotle-politics",
            note: "Returns to the Greek polis and Aristotle's distinction between household necessity and civic speech/action.",
            cross: true,
          },
        ],
      },
      {
        id: "berlin-two-concepts",
        title: "Two Concepts of Liberty",
        author: "Isaiah Berlin",
        year: "1958",
        era: "modern",
        tradition: "synthesis",
        tagline: "Negative liberty is freedom from interference; positive liberty, self-mastery, has been twisted into tyranny.",
        summary:
          "Berlin's Oxford inaugural lecture. Negative liberty asks how large an area I am left alone in; positive liberty asks who governs me, and seeks mastery by a 'higher', rational self. The second, Berlin argues, has repeatedly let rulers coerce people in the name of what they would 'really' want. Because human values are many and can clash, no single ideal should be imposed, and pluralism needs negative liberty.",
        repliesTo: [
          {
            id: "constant-liberty",
            note: "Names Constant as the most eloquent defender of individual freedom and privacy.",
          },
          {
            id: "rousseau-social-contract",
            note: "Makes Rousseau's citizen 'forced to be free' the prime case of positive liberty turning into coercion.",
          },
          {
            id: "mill-liberty",
            note: "Defends Mill's area of non-interference while doubting Mill's link between liberty and progress.",
          },
        ],
      },
      {
        id: "hayek-constitution",
        title: "The Constitution of Liberty",
        author: "Friedrich Hayek",
        year: "1960",
        era: "modern",
        tradition: "synthesis",
        tagline: "Freedom means living under general, known rules rather than anyone's arbitrary will.",
        summary:
          "Hayek's positive political philosophy, written after The Road to Serfdom. Liberty is the absence of coercion by another's arbitrary will, best secured by the rule of law: general, abstract rules known in advance, which bind the legislature too. He sets an empirical British tradition of liberty (Hume, Smith, Burke) against a rationalist French one (Descartes, Rousseau) that ends in tyranny, and closes with a postscript, 'Why I Am Not a Conservative'.",
        repliesTo: [
          {
            id: "hume-original-contract",
            note: "Claims Hume's account of rules and institutions as conventions that evolve, not designs, as the core of the British tradition.",
          },
          {
            id: "rousseau-social-contract",
            note: "Places Rousseau in the rationalist French tradition whose unlimited popular sovereignty threatens liberty.",
          },
          {
            id: "tocqueville-democracy",
            note: "Takes Tocqueville and Constant as the French liberals who understood the British tradition.",
          },
        ],
      },
      {
        id: "fanon-wretched",
        title: "Black Skin, White Masks / The Wretched of the Earth",
        author: "Frantz Fanon",
        year: "1952 / 1961",
        era: "modern",
        tradition: "beyond",
        tagline: "Colonialism is violence; decolonization remakes the colonized, but beware the national bourgeoisie.",
        summary:
          "A psychiatrist from Martinique who joined the Algerian revolution. Black Skin, White Masks dissects colonial racism through psychoanalysis and Hegel. The Wretched of the Earth, published as Fanon was dying of leukaemia, with a preface by Sartre, argues that colonialism is violence and its overthrow will be violent, finds revolutionary force in the peasantry rather than the urban workers, and warns that new nations may be captured by a national bourgeoisie that imitates the colonizer.",
        repliesTo: [
          {
            id: "marx-capital",
            note: "Stretches Marxism for the colonies: the peasantry and the uprooted poor, not the industrial proletariat, carry the revolution.",
          },
          {
            id: "gandhi-hind-swaraj",
            note: "Treats nonviolence as a bargain struck between the colonial power and native elites, the opposite of Gandhi's satyagraha.",
          },
        ],
      },
      {
        id: "habermas-public-sphere",
        title: "The Structural Transformation of the Public Sphere / Between Facts and Norms",
        author: "Jürgen Habermas",
        year: "1962 / 1992",
        era: "modern",
        tradition: "synthesis",
        tagline: "Legitimacy comes from free public discussion among equals, not from a sovereign decision.",
        summary:
          "Habermas traces how 18th-century coffee houses, salons and newspapers created a public sphere where private people reasoned together about public matters, and how mass media and organised interests later hollowed it out. Between Facts and Norms grounds the democratic constitutional state in procedures of discussion that everyone affected could accept, treating private rights and popular sovereignty as born together.",
        repliesTo: [
          {
            id: "arendt-human-condition",
            note: "Builds on Arendt's public realm and her idea of power as people acting together in speech.",
          },
          {
            id: "schmitt-political",
            note: "Answers Schmitt's verdict that parliamentary discussion is dead by rebuilding democracy on public discourse.",
          },
          {
            id: "rawls-justice",
            note: "Between Facts and Norms and his 1995 exchange with Rawls set a procedure of discourse against the original position.",
          },
        ],
      },
      {
        id: "rawls-justice",
        title: "A Theory of Justice",
        author: "John Rawls",
        year: "1971",
        era: "modern",
        tradition: "synthesis",
        tagline: "Justice as fairness behind the veil of ignorance.",
        summary:
          "Revived normative political philosophy against utilitarianism by reimagining the social contract of Locke, Rousseau, and Kant. Behind a 'veil of ignorance' hiding one's talents and class, rational parties choose equal basic liberties and the difference principle.",
        repliesTo: [
          {
            id: "locke-two-treatises",
            note: "Revives and abstracts the Lockean–Rousseauian social contract tradition to defeat utilitarianism.",
            cross: false,
          },
          {
            id: "rousseau-social-contract",
            note: "Draws on Rousseau's general will and Kantian autonomy to model impartial moral agreement.",
            cross: true,
          },
        ],
      },
      {
        id: "nozick-anarchy",
        title: "Anarchy, State, and Utopia",
        author: "Robert Nozick",
        year: "1974",
        era: "modern",
        tradition: "synthesis",
        tagline: "A libertarian minimal state against Rawlsian redistribution.",
        summary:
          "Written by Rawls's Harvard colleague as an immediate libertarian counter-blast. Arguing from Lockean self-ownership and historical entitlement, Nozick contends that only a minimal 'night-watchman' state is justified and patterned redistribution violates individual rights.",
        repliesTo: [
          {
            id: "rawls-justice",
            note: "Direct Harvard colleague rebuttal rejecting Rawls's difference principle in favor of entitlement theory.",
          },
          {
            id: "locke-two-treatises",
            note: "Reclaims Lockean self-ownership and property rights against welfare-state liberalism.",
            cross: true,
          },
        ],
      },
      {
        id: "foucault-discipline",
        title: "Discipline and Punish / Society Must Be Defended",
        author: "Michel Foucault",
        year: "1975 / 1976",
        era: "modern",
        tradition: "synthesis",
        tagline: "Power is not held by a sovereign; it runs through prisons, schools and clinics and produces the people it governs.",
        summary:
          "Foucault opens with a public execution in 1757 and shows how, within a century, punishment moved into the prison, the timetable and the examination: a discipline that trains bodies and normalises souls, pictured in Bentham's Panopticon. In 1976 he argued that political theory had still not 'cut off the king's head', and that year's lectures introduce biopolitics, power over life and whole populations.",
        repliesTo: [
          {
            id: "hobbes-leviathan",
            note: "Rejects Leviathan's model of sovereignty as the key to modern power; the 1976 lectures read Hobbes against the grain.",
          },
          {
            id: "marx-capital",
            note: "Refuses to reduce power to class rule and the state apparatus, while tracing how discipline produced docile workers.",
          },
          {
            id: "nietzsche-genealogy",
            note: "Takes Nietzsche's genealogy as his method: the history of punishment as a history of the soul.",
          },
        ],
      },
      {
        id: "macintyre-after-virtue",
        title: "After Virtue",
        author: "Alasdair MacIntyre",
        year: "1981",
        era: "modern",
        tradition: "athens",
        tagline: "The Enlightenment project failed; return to Aristotle's virtue ethics.",
        summary:
          "Declares that modern liberal morality—from Locke to Rawls—is fragmented and incoherent after stripping away human purpose (telos). Framing the choice as 'Nietzsche or Aristotle,' MacIntyre urges a return to Aristotelian virtue and community, looping the chain back to Athens.",
        repliesTo: [
          {
            id: "rawls-justice",
            note: "Critiques modern liberal individualism and Enlightenment moral theory as philosophically exhausted.",
          },
          {
            id: "aristotle-politics",
            note: "Loops the entire 2,400-year chain back to Aristotle's teleological ethics and civic community.",
            cross: true,
          },
        ],
      },
      {
        id: "sandel-liberalism",
        title: "Liberalism and the Limits of Justice",
        author: "Michael Sandel",
        year: "1982",
        era: "modern",
        tradition: "synthesis",
        tagline: "Critique of Rawls's 'unencumbered self'—community shapes who we are.",
        summary:
          "Challenges the core premise of Rawls's veil of ignorance: that we can understand justice by imagining an 'unencumbered self' detached from history, tradition, and constitutive community. Helped spark the liberal–communitarian debate.",
        repliesTo: [
          {
            id: "rawls-justice",
            note: "Argues Rawls's 'unencumbered self' cannot account for moral obligations rooted in community and shared history.",
          },
        ],
      },
      {
        id: "pateman-sexual-contract",
        title: "The Sexual Contract",
        author: "Carole Pateman",
        year: "1988",
        era: "modern",
        tradition: "synthesis",
        tagline: "The social contract was also a sexual contract that gave men right over women.",
        summary:
          "Pateman rereads the classic contract theorists and finds the missing half of the story. The social contract between free and equal brothers presupposes a prior sexual contract that gives men right of access to women's bodies, in marriage and beyond. Locke defeated Filmer's father-right only to keep a fraternal, conjugal patriarchy. Contract, she argues, has been a way of creating subordination, not of ending it.",
        repliesTo: [
          {
            id: "locke-two-treatises",
            note: "Argues Locke beat Filmer's father-right only to keep husbands' conjugal right over wives.",
          },
          {
            id: "filmer-patriarcha",
            note: "Takes Filmer seriously: he saw that political right begins in sex-right, which contract theorists then hid.",
          },
          {
            id: "rousseau-social-contract",
            note: "Shows how Rousseau's free citizen depends on Sophie, the dependent wife he designs for Emile.",
          },
        ],
      },
      {
        id: "fukuyama-end-history",
        title: "The End of History and the Last Man",
        author: "Francis Fukuyama",
        year: "1989 / 1992",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Liberal democracy may be the end point of humanity's ideological evolution.",
        summary:
          "First an essay published months before the Berlin Wall fell, then a book. Reading Hegel through Alexandre Kojève, Fukuyama argues that history, understood as the contest between big ideas about how to organise society, has ended in the victory of liberal democracy and the market, because they best satisfy the human desire for recognition. The danger is Nietzsche's 'last man', comfortable and without any longing for greatness.",
        repliesTo: [
          {
            id: "hegel-philosophy-of-right",
            note: "Takes Hegel's end of history (via Kojève) and the struggle for recognition as the engine of history.",
          },
          {
            id: "marx-capital",
            note: "Reverses Marx: history ends in liberal capitalism, not in communism.",
          },
          {
            id: "nietzsche-genealogy",
            note: "Borrows Nietzsche's 'last man' as the danger hidden inside the liberal victory.",
          },
        ],
      },
      {
        id: "huntington-clash",
        title: "The Clash of Civilizations",
        author: "Samuel P. Huntington",
        year: "1993 / 1996",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "After the Cold War, conflict will run along the fault lines between civilizations.",
        summary:
          "Huntington's answer to the optimism of 1989. The great conflicts of the future will be between civilizations (Western, Sinic, Islamic, Hindu, Orthodox, Latin American, Japanese and possibly African) defined above all by religion and culture. Modernization does not mean Westernization; the West's universalism is itself a danger, and the West should renew itself rather than try to remake the world.",
        repliesTo: [
          {
            id: "fukuyama-end-history",
            note: "Written against the End of History by Fukuyama's former teacher: culture, not ideology, will drive conflict.",
          },
        ],
      },
      {
        id: "mouffe-democratic-paradox",
        title: "The Return of the Political / The Democratic Paradox",
        author: "Chantal Mouffe",
        year: "1993 / 2000",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Democracy should turn enemies into adversaries, not abolish conflict by consensus.",
        summary:
          "A left-wing reader of Carl Schmitt. With Ernesto Laclau she reworked Gramsci's hegemony in Hegemony and Socialist Strategy (1985); on her own she argues that liberal theories of rational consensus, such as Rawls's and Habermas's, deny the antagonism at the heart of politics. Democracy needs 'agonistic' conflict between adversaries who share a commitment to liberty and equality but fight over what they mean. When that conflict is suppressed, it returns as populism.",
        repliesTo: [
          {
            id: "schmitt-political",
            note: "Accepts Schmitt's friend–enemy distinction but tames it into democratic rivalry between adversaries.",
          },
          {
            id: "habermas-public-sphere",
            note: "Rejects deliberative consensus as an illusion that hides who has been excluded.",
          },
          {
            id: "gramsci-prison-notebooks",
            note: "Rebuilds Gramsci's hegemony without its class determinism (with Laclau, 1985).",
          },
        ],
      },
      {
        id: "agamben-homo-sacer",
        title: "Homo Sacer / State of Exception",
        author: "Giorgio Agamben",
        year: "1995 / 2003",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Sovereign power rests on 'bare life' that can be killed with impunity; the camp is the hidden model of modern politics.",
        summary:
          "Agamben joins Schmitt's sovereign exception to Foucault's biopolitics. Archaic Roman law knew the homo sacer, a man who could be killed but not sacrificed; sovereignty works by including bare life in the law through its exclusion, and the concentration camp, where the exception becomes the rule, is the hidden model of modern politics. State of Exception (2003) turned the argument on the emergency laws passed after 2001.",
        repliesTo: [
          {
            id: "schmitt-political",
            note: "Starts from Schmitt's sovereign who decides on the exception, and argues that the exception has become the rule.",
          },
          {
            id: "foucault-discipline",
            note: "Carries Foucault's biopolitics back to the origin of sovereignty itself.",
          },
          {
            id: "aristotle-politics",
            note: "Builds on the Greek split between zoē (bare life) and bios (political life) at the opening of the Politics.",
          },
          {
            id: "arendt-human-condition",
            note: "Takes up Arendt's analysis of the camps and of stateless people reduced to bare humanity.",
          },
        ],
      },
      {
        id: "bell-china-model",
        title: "The China Model: Political Meritocracy and the Limits of Democracy",
        author: "Daniel A. Bell",
        year: "2015",
        era: "contemporary",
        tradition: "beyond",
        tagline: "Select leaders by tested merit, Confucian-style: democracy at the bottom, experiment in the middle, meritocracy at the top.",
        summary:
          "A Canadian political theorist teaching in China defends political meritocracy as a serious rival to electoral democracy. Drawing on the Confucian ideal of rule by the worthy, he argues that top leaders should be chosen and promoted for proven ability and virtue, with democracy at the local level and experiment in between, while admitting the problems of corruption, ossification and legitimacy. His critics answer that without free elections nothing checks the selectors.",
        repliesTo: [
          {
            id: "confucius-analects",
            note: "Grounds selection by merit in the Confucian ideal of government by the worthy and able.",
          },
          {
            id: "fukuyama-end-history",
            note: "Challenges the claim that liberal electoral democracy is the only legitimate end point.",
          },
        ],
      },
      {
        id: "waltz-theory-international",
        title: "Theory of International Politics",
        author: "Kenneth Waltz",
        year: "1979",
        era: "modern",
        tradition: "athens",
        tagline: "Anarchy, not human nature, makes states compete: structural realism.",
        summary:
          "Waltz moved realism's explanation from the lust for power in human nature to the structure of the international system. With no government above states, each must look to its own security; the distribution of capabilities among the great powers, not their ideologies, shapes how they behave, and a bipolar world is the most stable. 'Neorealism' set the terms of international-relations theory for decades, and its rivals (neoliberal institutionalism, constructivism) defined themselves against it.",
        repliesTo: [
          { id: "morgenthau-politics-nations", note: "Rebuilds Morgenthau's realism on the structure of the system instead of human nature." },
          { id: "hobbes-leviathan", note: "States without a common power are in Hobbes's state of nature." },
        ],
      },
      {
        id: "hardt-negri-empire",
        title: "Empire",
        author: "Michael Hardt & Antonio Negri",
        year: "2000",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Sovereignty has become a decentred global network; against it stands the multitude.",
        summary:
          "Written by an American literary theorist and an Italian Marxist then under house arrest, Empire argued that globalization had replaced imperialism centred on nation-states with a new, networked sovereignty without outside, combining global markets, supranational institutions and biopolitical control. The revolutionary subject is no longer the working class but the 'multitude' of all productive singularities. Published just before the Seattle-era anti-globalization movement peaked, it became its best-known theory.",
        repliesTo: [
          { id: "foucault-discipline", note: "Builds on Foucault's biopower and Deleuze's societies of control." },
          { id: "marx-capital", note: "Recasts Marx's analysis of capital for a globalized, immaterial economy." },
          { id: "lenin-state-revolution", note: "Rejects Lenin's account of imperialism as rivalry among nation-states." },
        ],
      },
      {
        id: "mearsheimer-tragedy",
        title: "The Tragedy of Great Power Politics",
        author: "John Mearsheimer",
        year: "2001",
        era: "contemporary",
        tradition: "athens",
        tagline: "Great powers seek regional hegemony; China cannot rise peacefully.",
        summary:
          "Mearsheimer's 'offensive realism' holds that because states can never be sure of others' intentions, great powers maximize their relative power and seek to dominate their own region while preventing rivals from doing the same elsewhere. He predicted intense US–China security competition, and in 2014 he blamed Western expansion of NATO for the Ukraine crisis, an argument that made him one of the most debated scholars after Russia's 2022 invasion.",
        repliesTo: [
          { id: "waltz-theory-international", note: "Argues against Waltz's 'defensive realism' that states maximize power, not just security." },
          { id: "thucydides-war", note: "A modern version of the Athenian thesis that the strong do what they can." },
        ],
      },
      {
        id: "acemoglu-robinson-nations",
        title: "Why Nations Fail",
        author: "Daron Acemoglu & James A. Robinson",
        year: "2012",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Inclusive institutions make nations rich; extractive ones keep them poor.",
        summary:
          "Comparing cases such as the two Nogaleses on the US–Mexico border and North and South Korea, the authors argue that prosperity depends on political and economic institutions that distribute power broadly and protect property and opportunity, while elites who capture the state build 'extractive' institutions that block growth. Their work on colonial origins and institutions won the 2024 Nobel Prize in economics, with Simon Johnson.",
        repliesTo: [
          { id: "fukuyama-end-history", note: "Explains why liberal institutions take hold in some places and not others." },
          { id: "tocqueville-democracy", note: "Echoes Tocqueville's comparative study of how institutions shape a society." },
        ],
      },
      {
        id: "levitsky-ziblatt-democracies",
        title: "How Democracies Die",
        author: "Steven Levitsky & Daniel Ziblatt",
        year: "2018",
        era: "contemporary",
        tradition: "synthesis",
        tagline: "Democracies now die slowly, at the hands of elected leaders, when unwritten norms erode.",
        summary:
          "Drawing on cases from interwar Europe to Venezuela, Hungary and Turkey, two Harvard political scientists argued that modern democracies rarely fall to coups. Elected autocrats capture referees, sideline opponents and change the rules, and constitutions hold only with two unwritten norms: mutual toleration of rivals and forbearance in using power. Written after Trump's election, it became the most read political science book of its time and framed the debate about 'democratic backsliding'.",
        repliesTo: [
          { id: "federalist-papers", note: "Argues Madison's checks and balances depend on norms the constitution does not write down." },
          { id: "schmitt-political", note: "Describes how leaders exploit emergencies and exceptions, as Schmitt theorized, to subvert democracy." },
          { id: "fukuyama-end-history", note: "Questions whether liberal democracy's victory was final." },
        ],
      },
      {
        id: "deneen-liberalism-failed",
        title: "Why Liberalism Failed",
        author: "Patrick Deneen",
        year: "2018",
        era: "contemporary",
        tradition: "jerusalem",
        tagline: "Liberalism failed because it succeeded: it dissolved the communities it depended on.",
        summary:
          "Deneen argued that liberalism, in both its market and its state forms, set out to liberate individuals from family, place, religion and tradition, and in succeeding produced atomized citizens, a technocratic state and an entitled meritocracy. Praised by Barack Obama and read widely on the post-liberal right, it became a manifesto of the 'postliberal' turn; Regime Change (2023) proposed a 'common good' alternative.",
        repliesTo: [
          {
            id: "oakeshott-rationalism",
            kind: "parallel",
            note: "Both distrust politics built from abstract design; the link is one of family resemblance."
          },
          { id: "macintyre-after-virtue", note: "Extends MacIntyre's critique of the liberal self." },
          { id: "tocqueville-democracy", note: "Takes up Tocqueville's fear of individualism and a soft despotism." },
          { id: "rawls-justice", note: "Rejects the liberal neutrality Rawls theorized." },
        ],
      },
    ],
  });
})();

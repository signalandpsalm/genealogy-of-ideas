(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "law",
    name: "Law & Jurisprudence",
    shortName: "Law",
    color: "#1e40af",
    soft: "#dbeafe",
    subtitle:
      "How legal thought evolved from ancient codes and Roman jurisprudence through natural law, codification, positivism, realism, and algorithmic governance.",
    emptyIntro:
      "Pick any code, treatise, or landmark judgment to trace how legal reasoning, rights, and institutions developed across civilizations.",
    storageKeys: {
      books: "ptree_custom_books_v1:law",
      progress: "ptree_progress_v1:law",
    },
    traditions: [
      { id: "ancient-codes", label: "Ancient Codes & Roman Law", color: "#b45309", soft: "#fef3c7" },
      { id: "natural-law", label: "Natural Law & Canon", color: "#991b1b", soft: "#fee2e2" },
      { id: "common-constitutional", label: "Common Law & Constitutionalism", color: "#0369a1", soft: "#e0f2fe" },
      { id: "positivism", label: "Positivism & Civil Code", color: "#1e3a8a", soft: "#dbeafe" },
      { id: "realism-critical", label: "Realism, Rights & Critique", color: "#6d28d9", soft: "#ede9fe" },
      { id: "non-western-law", label: "Islamic, East Asian & Global", color: "#0f766e", soft: "#ccfbf1" },
    ],
    eras: [
      { id: "law-ancient", label: "Ancient Codes & Roman Law", period: "1750 BC – 534 AD", universalEra: "antiquity-roots" },
      { id: "law-medieval", label: "Medieval & Islamic Jurisprudence", period: "7th – 14th c.", universalEra: "medieval" },
      { id: "law-early-modern", label: "Natural Law & Constitutionalism", period: "16th – 18th c.", universalEra: "early-modern" },
      { id: "law-codification", label: "Codification & Legal Positivism", period: "1765 – 1900", universalEra: "revolution-idealism" },
      { id: "law-20c-debates", label: "Realism, Pure Law, Crisis & Nuremberg", period: "1881 – 1948", universalEra: "twentieth-century" },
      { id: "law-rights-econ", label: "Rights, Economics & Critique", period: "1954 – 1986", universalEra: "twentieth-century" },
      { id: "law-global-digital", label: "Global & Algorithmic Law", period: "1989 – Present", universalEra: "later" },
    ],
    corePath: [
      "law-hammurabi",
      "law-twelve-tables",
      "law-justinian",
      "law-gratian",
      "law-aquinas",
      "law-grotius",
      "law-montesquieu",
      "law-blackstone",
      "law-code-napoleon",
      "law-austin",
      "law-holmes",
      "law-kelsen",
      "law-hart",
      "law-dworkin",
      "law-lessig",
    ],
    books: [
      // === ERA 1: ANCIENT CODES & ROMAN LAW (6) ===
      {
        id: "law-hammurabi",
        title: "Code of Hammurabi",
        author: "Hammurabi of Babylon",
        year: "c. 1750 BC",
        era: "law-ancient",
        universalEra: "antiquity-roots",
        tradition: "ancient-codes",
        tagline: "Publicly inscribed royal law replaces private vengeance with proportional statutory remedies.",
        summary:
          "Carved on a diorite stele in Akkadian, Hammurabi's 282 provisions publicized fixed penalties, commercial rules, and family obligations so subjects could read the king's justice.",
        repliesTo: [],
      },
      {
        id: "law-twelve-tables",
        title: "The Twelve Tables",
        author: "Roman Decemviri",
        year: "450 BC",
        era: "law-ancient",
        universalEra: "antiquity-roots",
        tradition: "ancient-codes",
        tagline: "Written republican statutes check patrician monopoly over unwritten custom.",
        summary:
          "Drafted after plebeian secession, the Twelve Tables posted civil procedure, property, debt, and delict rules in the Roman Forum, founding the Roman civil-law tradition.",
        repliesTo: [],
      },
      {
        id: "law-tang-legalism",
        title: "The Tang Code (Tanglü Shuyi)",
        author: "Zhangsun Wuji et al.",
        year: "653 AD",
        era: "law-medieval",
        universalEra: "early-medieval",
        tradition: "non-western-law",
        tagline: "Imperial China fuses Legalist statutory precision with Confucian status ethics.",
        summary:
          "Synthesizing centuries of Qin-Han statutes and Confucian ritual hierarchy, the Tang Code established the enduring East Asian model of codified penal and administrative law.",
        repliesToExternal: ["The Sui Kaihuang Code (581) and the earlier Qin and Han codes"],
        repliesTo: [],
      },
      {
        id: "law-cicero",
        title: "De Legibus (On the Laws)",
        author: "Marcus Tullius Cicero",
        year: "c. 52 BC",
        era: "law-ancient",
        universalEra: "classical-late",
        tradition: "natural-law",
        tagline: "True law is right reason in agreement with nature, binding all nations.",
        summary:
          "Adapting Stoic philosophy to Roman jurisprudence, Cicero argues that statutes contradicting universal natural justice are not genuine law at all.",
        repliesTo: [
          {
            id: "law-twelve-tables",
            note: "Subordinates positive Roman civil statutes to a universal standard of natural reason.",
          },
        ],
      },
      {
        id: "law-gaius",
        title: "Institutes (Institutiones)",
        author: "Gaius",
        year: "c. 161 AD",
        era: "law-ancient",
        universalEra: "classical-late",
        tradition: "ancient-codes",
        tagline: "Systematizes Roman private law into persons, things, and actions.",
        summary:
          "Gaius's teaching manual organized sprawling praetorian edicts and juristic opinions into a clean tripartite taxonomy that still structures modern civil codes.",
        repliesTo: [
          {
            id: "law-twelve-tables",
            note: "Transforms archaic Twelve Tables actions into a coherent doctrinal system of private law.",
          },
        ],
      },
      {
        id: "law-justinian",
        title: "Corpus Juris Civilis",
        author: "Emperor Justinian & Tribonian",
        year: "529–534 AD",
        era: "law-ancient",
        universalEra: "classical-late",
        tradition: "ancient-codes",
        tagline: "Codifies a millennium of Roman juristic science into the Digest, Code, and Institutes.",
        summary:
          "Commissioned in Constantinople, Justinian's compilation preserved classical Roman legal reasoning and became the foundational text of European legal scholarship.",
        repliesTo: [
          {
            id: "law-gaius",
            note: "Adopts Gaius's tripartite structure for the Institutes while distilling classical jurists in the Digest.",
          },
          {
            id: "law-cicero",
            note: "Incorporates natural-law definitions alongside imperial legislation in the opening books.",
          },
        ],
      },

      // === ERA 2: MEDIEVAL & ISLAMIC JURISPRUDENCE (5) ===
      {
        id: "law-taiho-yoro",
        title: "The Taihō and Yōrō Codes (大宝律令・養老律令)",
        author: "Prince Osakabe, Fujiwara no Fuhito and others",
        year: "701 – 757",
        era: "law-medieval",
        universalEra: "early-medieval",
        tradition: "non-western-law",
        tagline: "Japan writes down a Chinese-style state: offices, land shares, taxes and punishments.",
        summary: "The Taihō code of 701 set up two highest councils, one of them for the gods. The revised Yōrō code came into force in 757 and stayed formally valid until the nineteenth century, long after practice had moved on.",
        repliesTo: [
          {
            id: "law-tang-legalism",
            note: "Takes its penal law closely from the Tang codes, with milder punishments, and changes the administrative law to suit the Japanese court.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Asuka Kiyomihara code of 689"
        ]
      },
      {
        id: "law-shafii",
        title: "Al-Risala (Principles of Islamic Jurisprudence)",
        author: "Muhammad ibn Idris al-Shafi'i",
        year: "c. 814",
        era: "law-medieval",
        universalEra: "early-medieval",
        tradition: "non-western-law",
        tagline: "Establishes usul al-fiqh: Quran, Sunnah, consensus (ijma), and analogy (qiyas).",
        summary:
          "Al-Shafi'i systematized Islamic legal theory by disciplining regional juristic discretion under a four-source hierarchy of revealed texts and analogical reasoning.",
        repliesToExternal: ["The Medinan and Iraqi schools, which grounded law in local practice and opinion"],
        repliesTo: [],
      },
      {
        id: "law-gratian",
        title: "Decretum Gratiani",
        author: "Gratian of Bologna",
        year: "c. 1140",
        era: "law-medieval",
        universalEra: "medieval",
        tradition: "natural-law",
        tagline: "Harmonizes discordant church canons into a systematic science of canon law.",
        summary:
          "Using scholastic dialectic, Gratian reconciled centuries of papal decretals and conciliar canons, launching the medieval university study of both canon and Roman law.",
        repliesTo: [
          {
            id: "law-justinian",
            note: "Borrows the newly rediscovered Digest's juristic method to systematize ecclesiastical law.",
            cross: false,
          },
        ],
      },
      {
        id: "law-magna-carta",
        title: "Magna Carta",
        author: "English Barons & King John",
        year: "1215",
        era: "law-medieval",
        universalEra: "medieval",
        tradition: "common-constitutional",
        tagline: "Subjects the monarch to the law of the land and due process by peers.",
        summary:
          "Forced at Runnymede, Magna Carta's Clause 39 prohibited arbitrary imprisonment or dispossession except by lawful judgment or the law of the land.",
        repliesTo: [
          {
            id: "law-gratian",
            note: "Draws on ecclesiastical liberties and feudal legalism to constrain royal prerogative.",
          },
        ],
      },
      {
        id: "law-aquinas",
        title: "Treatise on Law (Summa Theologiae I-II, qq. 90–97)",
        author: "Thomas Aquinas",
        year: "c. 1270",
        era: "law-medieval",
        universalEra: "medieval",
        tradition: "natural-law",
        tagline: "Defines law as an ordinance of reason for the common good across four tiers.",
        summary:
          "Aquinas distinguishes eternal, natural, human, and divine law, arguing that human statutes derive moral authority only insofar as they participate in natural reason.",
        repliesTo: [
          {
            id: "law-cicero",
            note: "Integrates Stoic natural reason into an Aristotelian-Christian teleology of the common good.",
            cross: false,
          },
          {
            id: "law-gratian",
            note: "Refines canonist distinctions between natural, customary, and enacted positive law.",
          },
        ],
      },
      {
        id: "law-bartolus",
        title: "Commentaries on the Corpus Juris",
        author: "Bartolus of Sassoferrato",
        year: "c. 1350",
        era: "law-medieval",
        universalEra: "medieval",
        tradition: "ancient-codes",
        tagline: "Adapts Roman law to medieval city-states and invents conflict-of-laws doctrine.",
        summary:
          "Leading the Post-Glossators, Bartolus bridged Justinian's texts and living municipal statutes, pioneering rules for when local versus foreign laws govern cross-border disputes.",
        repliesTo: [
          {
            id: "law-justinian",
            note: "Transforms Justinian's imperial text into a flexible ius commune for autonomous Italian communes.",
            cross: false,
          },
          {
            id: "law-gratian",
            note: "Coordinates secular Roman jurisprudence with canonist procedure across European courts.",
          },
        ],
      },

      // === ERA 3: NATURAL LAW & CONSTITUTIONALISM (7) ===
      {
        id: "law-gyeongguk-daejeon",
        title: "Gyeongguk Daejeon (Grand Code for State Administration, 經國大典)",
        author: "Officials of King Sejo and King Seongjong",
        year: "1485",
        era: "law-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "non-western-law",
        tagline: "Joseon Korea joins its scattered edicts into one permanent code in six parts.",
        summary: "Begun under Sejo and completed under Seongjong, the code follows the six ministries, from personnel to public works. It records Korean customs, such as inheritance shares for daughters, beside Confucian rules.",
        repliesTo: [
          {
            id: "law-tang-legalism",
            kind: "inheritance",
            note: "Orders general criminal cases to follow the Great Ming Code, a descendant of the Tang tradition, and adds Korean statutes.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The Great Ming Code",
          "Jeong Do-jeon's draft code of 1394"
        ]
      },
      {
        id: "law-vitoria-suarez",
        title: "De Indis & De Legibus",
        author: "Francisco de Vitoria & Francisco Suárez",
        year: "1539 / 1612",
        era: "law-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "natural-law",
        tagline: "Extends natural rights and the law of nations (ius gentium) to non-European peoples.",
        summary:
          "The School of Salamanca challenged imperial conquest by grounding indigenous property and sovereignty in universal natural law and framing international law as custom among states.",
        repliesTo: [
          {
            id: "law-aquinas",
            note: "Applies Thomistic natural law to Spanish colonization and emerging sovereign statehood.",
            cross: false,
          },
        ],
      },
      {
        id: "law-coke",
        title: "Institutes of the Lawes of England",
        author: "Sir Edward Coke",
        year: "1628–1644",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "common-constitutional",
        tagline: "Common law is 'artificial reason' above the king's arbitrary will.",
        summary:
          "Defending judicial independence against Stuart absolutism, Coke revived Magna Carta as a fundamental constitutional shield and declared that common law controls royal acts.",
        repliesTo: [
          {
            id: "law-magna-carta",
            note: "Reinterprets feudal baronial liberties as universal constitutional rights of English subjects.",
            cross: false,
          },
        ],
      },
      {
        id: "law-grotius",
        title: "De Jure Belli ac Pacis (On the Law of War and Peace)",
        author: "Hugo Grotius",
        year: "1625",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "natural-law",
        tagline: "Secularizes natural law and founds modern public international law.",
        summary:
          "Writing amid Europe's Wars of Religion, Grotius argued natural law would bind even if God did not exist, basing treaties and just-war limits on rational sociability and pacta sunt servanda.",
        repliesTo: [
          {
            id: "law-vitoria-suarez",
            note: "Builds on Salamanca's ius gentium while detaching international obligation from papal authority.",
          },
          {
            id: "law-bartolus",
            note: "Repurposes Roman civil-law categories of property and contract for relations between sovereign states.",
            cross: true,
          },
        ],
      },
      {
        id: "law-hobbes-dialogue",
        title: "A Dialogue Between a Philosopher and a Student of the Common Laws",
        author: "Thomas Hobbes",
        year: "1681",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "positivism",
        tagline: "It is not wisdom, but authority that makes a law.",
        summary:
          "Attacking Coke's 'artificial reason' of judges, Hobbes insists that sovereign command alone creates valid law, laying the conceptual groundwork for legal positivism.",
        repliesTo: [
          {
            id: "law-coke",
            note: "Rejects Coke's claim that common-law judges possess an independent reason superior to the sovereign.",
          },
        ],
      },
      {
        id: "law-pufendorf",
        title: "De Jure Naturae et Gentium",
        author: "Samuel von Pufendorf",
        year: "1672",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "natural-law",
        tagline: "Separates natural law as a science of moral entities from revealed theology.",
        summary:
          "Holding Europe's first chair in natural and international law, Pufendorf systematized duties to self, others, and the state through human sociability and sovereign obligation.",
        repliesTo: [
          {
            id: "law-grotius",
            note: "Systematizes Grotius's natural-law principles into a unified Enlightenment legal science.",
          },
        ],
      },
      {
        id: "law-domat",
        title: "Les Lois civiles dans leur ordre naturel",
        author: "Jean Domat",
        year: "1689",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "positivism",
        tagline: "Reorders Roman private law by rational principles, prefiguring the French Civil Code.",
        summary:
          "Domat distinguished immutable natural rules of private obligation from arbitrary public regulations, creating the conceptual architecture later adopted by Napoleonic codifiers.",
        repliesTo: [
          {
            id: "law-justinian",
            note: "Reorganizes the chaotic Digest into a deductive sequence of obligations and successions.",
            cross: true,
          },
          {
            id: "law-pufendorf",
            note: "Applies rationalist natural-law ordering directly to French Roman-law jurisprudence.",
          },
        ],
      },
      {
        id: "law-montesquieu",
        title: "The Spirit of the Laws",
        author: "Charles-Louis de Montesquieu",
        year: "1748",
        era: "law-early-modern",
        universalEra: "early-modern",
        tradition: "common-constitutional",
        tagline: "Liberty requires separated powers and laws tailored to climate, commerce, and custom.",
        summary:
          "Pioneering comparative legal sociology, Montesquieu argued that legislative, executive, and judicial powers must check one another if citizens are to enjoy political liberty.",
        repliesTo: [
          {
            id: "law-coke",
            note: "Elevates English judicial independence and mixed government into a general constitutional theory.",
          },
          {
            id: "law-pufendorf",
            note: "Counters abstract universal natural law with empirical attention to local institutions and mores.",
          },
        ],
      },

      // === ERA 4: CODIFICATION & LEGAL POSITIVISM (9) ===
      {
        id: "law-blackstone",
        title: "Commentaries on the Laws of England",
        author: "Sir William Blackstone",
        year: "1765–1769",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "common-constitutional",
        tagline: "Distills English common law into four readable volumes that trained American lawyers.",
        summary:
          "Blackstone organized writs, property, private wrongs, and criminal law into an elegant civilian-style treatise, making common law teachable across Britain and North America.",
        repliesTo: [
          {
            id: "law-coke",
            note: "Replaces Coke's dense glosses with a lucid, systematic exposition of English common law.",
            cross: false,
          },
          {
            id: "law-montesquieu",
            note: "Adopts Montesquieu's praise of balanced English constitutionalism.",
            cross: false,
          },
        ],
      },
      {
        id: "law-beccaria",
        title: "On Crimes and Punishments",
        author: "Cesare Beccaria",
        year: "1764",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "positivism",
        tagline: "Condemns torture and the death penalty; demands clear, proportionate, deterrent statutes.",
        summary:
          "Applying social-contract utilitarianism to criminal justice, Beccaria argued that certainty of punishment—not cruelty—prevents crime and that only legislatures may define offenses.",
        repliesTo: [
          {
            id: "law-montesquieu",
            note: "Extends Montesquieu's critique of despotic criminal justice into a full program of penal reform.",
            cross: false,
          },
        ],
      },
      {
        id: "law-bentham",
        title: "Of Laws in General & Fragment on Government",
        author: "Jeremy Bentham",
        year: "1776 / 1782",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "positivism",
        tagline: "Demands utility-maximizing codification and mocks natural rights as 'nonsense upon stilts.'",
        summary:
          "Bentham attacked Blackstone's complacency toward judge-made common law, distinguishing law as it is (expository) from law as it ought to be (censorial).",
        repliesTo: [
          {
            id: "law-blackstone",
            note: "Savages Blackstone's natural-law apologetics for archaic common-law fictions.",
          },
          {
            id: "law-beccaria",
            note: "Generalizes Beccaria's utilitarian calculus from criminal punishment to all legislation.",
          },
        ],
      },
      {
        id: "law-us-constitution-marbury",
        title: "U.S. Constitution & Marbury v. Madison",
        author: "Philadelphia Convention / Chief Justice John Marshall",
        year: "1787 / 1803",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "common-constitutional",
        tagline: "Establishes written supreme constitutional law enforced by judicial review.",
        summary:
          "Combining federalist separation of powers with Marshall's ruling in Marbury v. Madison, American constitutionalism empowered ordinary courts to strike down unconstitutional statutes.",
        repliesTo: [
          {
            id: "law-montesquieu",
            note: "Institutionalizes Montesquieu's separation of powers in a written federal charter.",
            cross: false,
          },
          {
            id: "law-blackstone",
            note: "Breaks with Blackstone's parliamentary supremacy by making the written constitution higher law.",
          },
        ],
      },
      {
        id: "law-code-napoleon",
        title: "Code Civil (Napoleonic Code)",
        author: "Jean-Étienne-Marie Portalis et al.",
        year: "1804",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "positivism",
        tagline: "Replaces feudal custom with clear, uniform civil equality, property, and contract.",
        summary:
          "Synthesizing Domat's rationalism and revolutionary equality before the law, the French Civil Code became the template for civil-law jurisdictions across Europe, Latin America, and beyond.",
        repliesTo: [
          {
            id: "law-domat",
            note: "Enacts Domat's rational ordering of Roman obligations and property into statutory code.",
            cross: false,
          },
        ],
      },
      {
        id: "law-savigny",
        title: "Of the Vocation of Our Age for Legislation and Jurisprudence",
        author: "Friedrich Carl von Savigny",
        year: "1814",
        era: "law-codification",
        universalEra: "revolution-idealism",
        tradition: "ancient-codes",
        tagline: "Law grows organically from the Volksgeist (national spirit), not abstract codes.",
        summary:
          "Opposing proposals to copy the Napoleonic Code in Germany, Savigny founded the Historical School of Jurisprudence, arguing jurists must study historical Roman and customary sources first.",
        repliesTo: [
          {
            id: "law-code-napoleon",
            note: "Rejects French rationalist codification as an artificial imposition on living legal culture.",
          },
        ],
      },
      {
        id: "law-austin",
        title: "The Province of Jurisprudence Determined",
        author: "John Austin",
        year: "1832",
        era: "law-codification",
        universalEra: "radical-19c",
        tradition: "positivism",
        tagline: "Defines positive law as the command of a sovereign backed by habitual obedience and sanction.",
        summary:
          "Formalizing Bentham's analytical jurisprudence, Austin strictly separated positive law from morality, making sovereign command the core concept of Victorian legal positivism.",
        repliesTo: [
          {
            id: "law-hobbes-dialogue",
            note: "Turns Hobbes's sovereign-command thesis into an analytical taxonomy of legal rules.",
            cross: true,
          },
          {
            id: "law-bentham",
            note: "Systematizes Bentham's distinction between existing law and moral criticism.",
          },
        ],
      },
      {
        id: "law-jhering",
        title: "The Struggle for Law & Law as a Means to an End",
        author: "Rudolf von Jhering",
        year: "1872 / 1877",
        era: "law-codification",
        universalEra: "radical-19c",
        tradition: "realism-critical",
        tagline: "Breaks with conceptual formalism: purpose, not logic, is the creator of all law.",
        summary:
          "Turning against German 'jurisprudence of concepts,' Jhering argued that legal rules are tools forged in social conflict to protect concrete human interests.",
        repliesTo: [
          {
            id: "law-savigny",
            note: "Replaces Savigny's quietist Volksgeist with active social conflict and purposive interest balancing.",
          },
        ],
      },
      {
        id: "law-bgb",
        title: "Bürgerliches Gesetzbuch (German Civil Code)",
        author: "Bernhard Windscheid, Gottlieb Planck et al.",
        year: "1896 / 1900",
        era: "law-codification",
        universalEra: "radical-19c",
        tradition: "positivism",
        tagline: "Monument of Pandectist legal science: abstract, rigorous, and built for jurists.",
        summary:
          "Crowning a century of German Roman-law scholarship, the BGB's General Part extracted overarching doctrines of legal acts and capacity, influencing East Asian and European codes.",
        repliesTo: [
          {
            id: "law-savigny",
            note: "Paradoxically fulfills German codification using the Pandectist science Savigny's Historical School built.",
          },
          {
            id: "law-code-napoleon",
            note: "Offers a more technical, conceptually layered alternative to the accessible Napoleonic style.",
          },
        ],
      },

      // === ERA 5: REALISM, PURE LAW & CRISIS (8) ===
      {
        id: "law-holmes",
        title: "The Common Law & The Path of the Law",
        author: "Oliver Wendell Holmes Jr.",
        year: "1881 / 1897",
        era: "law-20c-debates",
        universalEra: "radical-19c",
        tradition: "realism-critical",
        tagline: "The life of the law has not been logic; it has been experience.",
        summary:
          "Urging lawyers to view law from the 'bad man's' predictive standpoint, Holmes dismantled formalist deduction and launched American Legal Realism.",
        repliesTo: [
          {
            id: "law-austin",
            note: "Shifts Austin's sovereign command into predictions of what courts will actually do in fact.",
            cross: false,
          },
          {
            id: "law-jhering",
            note: "Parallels Jhering's revolt against conceptualism within the American common law.",
            cross: false,
          },
        ],
      },
      {
        id: "law-ehrlich",
        title: "Fundamental Principles of the Sociology of Law",
        author: "Eugen Ehrlich",
        year: "1913",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "The center of gravity of legal development lies not in legislation, but in society itself.",
        summary:
          "Observing Bukovina's multi-ethnic communities, Ehrlich contrasted state-enacted statutes with 'living law'—the informal norms actually structuring everyday associations.",
        repliesTo: [
          {
            id: "law-jhering",
            note: "Pushes Jhering's interest-based jurisprudence into empirical sociology of non-state norms.",
            cross: false,
          },
        ],
      },
      {
        id: "law-hohfeld",
        title: "Fundamental Legal Conceptions",
        author: "Wesley Newcomb Hohfeld",
        year: "1913–1917",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "positivism",
        tagline: "Disaggregates 'rights' into eight precise jural correlatives and opposites.",
        summary:
          "Hohfeld proved that judges routinely conflate claim-rights, privileges (liberties), powers, and immunities, giving analytical jurisprudence and property theory a sharp logical grammar.",
        repliesTo: [
          {
            id: "law-austin",
            note: "Refines analytical jurisprudence's vocabulary beyond Austin's blunt command-and-duty pair.",
            cross: false,
          },
          {
            id: "law-holmes",
            note: "Supplies analytical rigor to Holmes's realist critique of vague 'rights' talk.",
          },
        ],
      },
      {
        id: "law-meiji-codes",
        title: "Meiji Constitution & Japanese Civil Code",
        author: "Itō Hirobumi, Hozumi Nobushige et al.",
        year: "1889 / 1898",
        era: "law-20c-debates",
        universalEra: "radical-19c",
        tradition: "non-western-law",
        tagline: "East Asia synthesizes German Pandectist codes with imperial constitutionalism.",
        summary:
          "To end unequal treaties and modernize state capacity, Meiji jurists grafted Prussian constitutional law and BGB-inspired civil law onto Japanese family and commercial practice.",
        repliesTo: [
          {
            id: "law-tang-legalism",
            note: "Transitions East Asian law from the classical Chinese imperial code tradition to Westernized statutory codification.",
            cross: false,
          },
          {
            id: "law-bgb",
            note: "Adopts the German BGB's Pandectist structure for East Asia's first modern civil code.",
          },
        ],
      },
      {
        id: "law-schmitt",
        title: "Political Theology & Constitutional Theory",
        author: "Carl Schmitt",
        year: "1922 / 1928",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "Sovereign is he who decides on the exception; norms cannot govern chaos.",
        summary:
          "Attacking Weimar liberal constitutionalism, Schmitt argued that every legal order rests not on a self-grounding norm, but on an existential political decision.",
        repliesTo: [
          {
            id: "law-hobbes-dialogue",
            note: "Radicalizes Hobbesian sovereignty around the state of emergency.",
            cross: true,
          },
          {
            id: "law-ehrlich",
            note: "Counters sociological pluralism by insisting sovereign unity precedes legal norms.",
          },
        ],
      },
      {
        id: "law-llewellyn",
        title: "The Bramble Bush & Uniform Commercial Code",
        author: "Karl Llewellyn",
        year: "1930 / 1952",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "Paper rules mask judicial 'situation-sense' and commercial practice.",
        summary:
          "Leading American Legal Realism, Llewellyn showed how appellate judges decide from factual patterns and later drafted UCC Article 2 around merchant custom rather than rigid doctrine.",
        repliesTo: [
          {
            id: "law-holmes",
            note: "Develops Holmes's predictive theory into systematic empirical skepticism of formal rules.",
          },
          {
            id: "law-ehrlich",
            note: "Channels 'living law' commercial custom directly into the Uniform Commercial Code.",
          },
        ],
      },
      {
        id: "law-kelsen",
        title: "Pure Theory of Law (Reine Rechtslehre)",
        author: "Hans Kelsen",
        year: "1934",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "positivism",
        tagline: "Law is a self-contained hierarchy of 'ought' norms grounded in a presupposed Grundnorm.",
        summary:
          "Purging jurisprudence of both natural-law morality and sociological facts, Kelsen modeled legal systems as a pyramid of validity culminating in a Basic Norm.",
        repliesTo: [
          {
            id: "law-austin",
            note: "Replaces Austin's psychological 'habit of obedience' with normative validity.",
            cross: false,
          },
          {
            id: "law-schmitt",
            note: "Defends normativist constitutionalism and constitutional courts against Schmitt's decisionism.",
          },
        ],
      },
      {
        id: "law-radbruch",
        title: "Statutory Lawlessness and Supra-Statutory Law",
        author: "Gustav Radbruch",
        year: "1946",
        era: "law-20c-debates",
        universalEra: "twentieth-century",
        tradition: "natural-law",
        tagline: "When positive statute becomes intolerably unjust, it loses its character as law.",
        summary:
          "Writing after Nazi atrocities, former positivist Radbruch formulated his famous 'Radbruch Formula,' empowering postwar courts to invalidate sham statutes that deny basic equality.",
        repliesTo: [
          {
            id: "law-kelsen",
            note: "Rejects pure normativism's claim that any content whatsoever can be valid law.",
          },
          {
            id: "law-aquinas",
            note: "Revives Aquinas's 'lex iniusta non est lex' threshold for extreme statutory injustice.",
            cross: true,
          },
        ],
      },

      // === ERA 6: RIGHTS, ECONOMICS & CRITIQUE (9) ===
      {
        id: "law-hayek",
        title: "The Constitution of Liberty & Law, Legislation and Liberty",
        author: "F. A. Hayek",
        year: "1960 / 1973",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "common-constitutional",
        tagline: "Distinguishes evolved rules of just conduct (nomos) from state-planned commands (thesis).",
        summary:
          "Hayek championed the common law's spontaneous evolution over legislative constructivism, arguing the Rule of Law protects individual freedom only through general, abstract rules.",
        repliesTo: [
          {
            id: "law-kelsen",
            note: "Attacks Kelsen's positivism for equating the Rule of Law with any state-enacted statute.",
          },
        ],
      },
      {
        id: "law-hart",
        title: "The Concept of Law",
        author: "H. L. A. Hart",
        year: "1961",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "positivism",
        tagline: "Law is the union of primary duty-imposing rules and secondary rules of recognition.",
        summary:
          "Rescuing positivism from Austin's gunman model, Hart introduced the internal point of view and the Rule of Recognition while maintaining a conceptual separation between law and morals.",
        repliesTo: [
          {
            id: "law-austin",
            note: "Replaces Austin's sovereign commands and sanctions with social rules and the Rule of Recognition.",
            cross: false,
          },
          {
            id: "law-radbruch",
            note: "Debates Radbruch and Fuller over whether Nazi atrocities are better resisted by moral candor than redefining 'law.'",
          },
        ],
      },
      {
        id: "law-fuller",
        title: "The Morality of Law",
        author: "Lon L. Fuller",
        year: "1964",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "natural-law",
        tagline: "Law carries an 'inner morality' of generality, publicity, clarity, and non-retroactivity.",
        summary:
          "Debating Hart, Fuller argued that a system of secret, contradictory, or retroactive decrees fails the procedural craft required to count as a legal system at all.",
        repliesTo: [
          {
            id: "law-hart",
            note: "Challenges Hart's separation thesis by showing procedural fairness is internal to legality.",
          },
          {
            id: "law-radbruch",
            note: "Translates postwar natural-law revival into secular, procedural criteria of legality.",
          },
        ],
      },
      {
        id: "law-calabresi",
        title: "The Costs of Accidents & Property Rules, Liability Rules",
        author: "Guido Calabresi & A. Douglas Melamed",
        year: "1970 / 1972",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "Frames tort law as minimizing accident and prevention costs through entitlement rules.",
        summary:
          "Calabresi launched modern Law and Economics by placing liability on the 'cheapest cost avoider' and classifying entitlements into property, liability, and inalienability rules.",
        repliesTo: [
          {
            id: "law-hohfeld",
            note: "Operationalizes Hohfeld's entitlement categories into economic choice between injunctions and damages.",
            cross: false,
          },
        ],
      },
      {
        id: "law-rawls",
        title: "A Theory of Justice (Legal & Constitutional Theory)",
        author: "John Rawls",
        year: "1971",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "common-constitutional",
        tagline: "Grounds constitutional essentials and the rule of law in fairness behind a veil of ignorance.",
        summary:
          "Rawls's four-stage sequence moves from original-position principles to a constitutional convention, legislation, and judicial application, anchoring modern liberal jurisprudence.",
        repliesTo: [
          {
            id: "law-hart",
            note: "Builds on Hart's 'justice as fairness' and rule-following analysis to reconstruct substantive rights.",
          },
        ],
      },
      {
        id: "law-posner",
        title: "Economic Analysis of Law",
        author: "Richard A. Posner",
        year: "1973",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "Common law doctrines implicitly evolve to maximize aggregate wealth and efficiency.",
        summary:
          "Extending Coase and Calabresi across contracts, torts, crime, and procedure, Posner turned neoclassical price theory into the dominant interdisciplinary lens of American law schools.",
        repliesTo: [
          {
            id: "law-calabresi",
            note: "Expands Calabresi's accident-cost analysis into a comprehensive efficiency theory of all law.",
          },
          {
            id: "law-holmes",
            note: "Fulfills Holmes's prophecy that the jurist of the future would be the statistician and economist.",
            cross: false,
          },
        ],
      },
      {
        id: "law-dworkin",
        title: "Taking Rights Seriously & Law's Empire",
        author: "Ronald Dworkin",
        year: "1977 / 1986",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "common-constitutional",
        tagline: "Rights are 'trumps' over utility; judging is constructive interpretation ('law as integrity').",
        summary:
          "Dworkin argued that in hard cases judges are bound not just by Hart's pedigree rules, but by moral principles that show the community's legal history in its best light.",
        repliesTo: [
          {
            id: "law-rawls",
            note: "Dworkin's reading of Rawls helped shape his own view that equality comes before liberty."
          },
          {
            id: "law-hart",
            note: "Attacks Hart's Rule of Recognition and judicial discretion as unable to account for binding legal principles.",
          },
          {
            id: "law-posner",
            note: "Rejects wealth maximization as a normative goal; individual rights trump aggregate efficiency.",
          },
        ],
      },
      {
        id: "law-finnis",
        title: "Natural Law and Natural Rights",
        author: "John Finnis",
        year: "1980",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "natural-law",
        tagline: "Reconstructs Thomistic natural law analytically around self-evident basic human goods.",
        summary:
          "Answering positivist charges that natural law commits the is-ought fallacy, Finnis grounded legal authority in practical reasonableness serving seven basic goods.",
        repliesTo: [
          {
            id: "law-aquinas",
            note: "Restates Aquinas's natural law in the analytical idiom of postwar Oxford jurisprudence.",
            cross: false,
          },
          {
            id: "law-hart",
            note: "Adapts Hart's 'internal point of view' to argue the central case of law is morally good.",
          },
        ],
      },
      {
        id: "law-unger",
        title: "The Critical Legal Studies Movement",
        author: "Roberto Mangabeira Unger",
        year: "1983",
        era: "law-rights-econ",
        universalEra: "twentieth-century",
        tradition: "realism-critical",
        tagline: "Legal doctrine is indeterminate and masks political choices behind neutral formalism.",
        summary:
          "Leading Critical Legal Studies, Unger exposed how every liberal legal principle contains a counter-principle, urging institutional imagination beyond market and state orthodoxy.",
        repliesTo: [
          {
            id: "law-llewellyn",
            note: "Radicalizes Legal Realism's rule-skepticism into a structural critique of liberal legalism.",
            cross: false,
          },
          {
            id: "law-dworkin",
            note: "Denies Dworkin's claim that constructive interpretation yields coherent, non-ideological right answers.",
          },
        ],
      },

      // === ERA 7: GLOBAL & ALGORITHMIC LAW (4) ===
      {
        id: "law-crenshaw",
        title: "Demarginalizing the Intersection of Race and Sex",
        author: "Kimberlé Crenshaw",
        year: "1989",
        era: "law-global-digital",
        universalEra: "later",
        tradition: "realism-critical",
        tagline: "Single-axis antidiscrimination law erases compounded subordination; coins intersectionality.",
        summary:
          "Analyzing Title VII employment cases where Black women fell between race and sex claims, Crenshaw founded Critical Race Theory's intersectional critique of formal equality.",
        repliesTo: [
          {
            id: "law-unger",
            note: "Turns Critical Legal Studies' indeterminacy critique toward lived racial and gendered subordination.",
            cross: false,
          },
        ],
      },
      {
        id: "law-rome-statute",
        title: "Rome Statute of the International Criminal Court",
        author: "UN Diplomatic Conference",
        year: "1998",
        era: "law-global-digital",
        universalEra: "later",
        tradition: "non-western-law",
        tagline: "Establishes a permanent court holding individuals accountable for genocide and war crimes.",
        summary:
          "Fulfilling Nuremberg's legacy, the Rome Statute created permanent international criminal jurisdiction complementary to national courts, piercing sovereign immunity for atrocity crimes.",
        repliesTo: [
          {
            id: "law-grotius",
            note: "Institutionalizes Grotius's vision of enforceable international norms binding sovereign actors.",
            cross: true,
          },
          {
            id: "law-radbruch",
            note: "Codifies universal accountability for state-sanctioned atrocity crimes.",
            cross: false,
          },
        ],
      },
      {
        id: "law-lessig",
        title: "Code and Other Laws of Cyberspace",
        author: "Lawrence Lessig",
        year: "1999",
        era: "law-global-digital",
        universalEra: "later",
        tradition: "common-constitutional",
        tagline: "'Code is law': software architecture regulates behavior as powerfully as statutes.",
        summary:
          "Identifying four modalities of regulation—law, norms, market, and architecture—Lessig warned that digital code quietly embeds constitutional choices without democratic debate.",
        repliesTo: [
          {
            id: "law-us-constitution-marbury",
            note: "Asks how constitutional values survive when software architecture replaces public legislation.",
            cross: false,
          },
          {
            id: "law-posner",
            note: "Adds architectural code alongside markets and legal rules in regulatory analysis.",
            cross: false,
          },
        ],
      },
      {
        id: "law-de-filippi-lex-cryptographia",
        title: "Blockchain and the Law (Lex Cryptographia)",
        author: "Primavera De Filippi & Aaron Wright",
        year: "2018",
        era: "law-global-digital",
        universalEra: "later",
        tradition: "non-western-law",
        tagline: "Self-executing smart contracts shift from 'code is law' to 'law is code.'",
        summary:
          "Examining decentralized autonomous organizations and cryptographic enforcement, De Filippi and Wright trace how lex cryptographia bypasses territorial courts while creating new governance dilemmas.",
        repliesTo: [
          {
            id: "law-lessig",
            note: "Updates Lessig's 'code is law' for autonomous, tamper-resistant blockchain protocols.",
          },
        ],
      },
      {
        id: "law-nuremberg-udhr",
        title: "The Nuremberg Charter and the Universal Declaration of Human Rights",
        author: "The Allied powers; the UN Commission on Human Rights (Eleanor Roosevelt, René Cassin, P. C. Chang, Charles Malik)",
        year: "1945 / 1948",
        era: "law-20c-debates",
        tradition: "non-western-law",
        tagline: "Crimes against humanity are punishable, and every human being has rights, whatever their state's law says.",
        summary:
          "The London Charter of August 1945 created the Nuremberg tribunal and defined crimes against peace, war crimes and crimes against humanity, rejecting the defence of obeying superior orders or state law. On 10 December 1948 the UN General Assembly adopted the Universal Declaration of Human Rights, drafted by a commission chaired by Eleanor Roosevelt, by 48 votes with 8 abstentions; the Genocide Convention, using Raphael Lemkin's new word, had been adopted the day before. Together they founded modern international human rights and criminal law.",
        repliesTo: [
          { id: "law-radbruch", note: "Puts into practice Radbruch's argument that extreme injustice is not law." },
          { id: "law-grotius", note: "Revives the natural-law idea of a law above states that Grotius gave to international law." },
          { id: "law-kelsen", note: "Kelsen argued for an international court; the trials raised his question of retroactive law." },
        ],
      },
      {
        id: "law-brown",
        title: "Brown v. Board of Education",
        author: "The US Supreme Court (Chief Justice Earl Warren); Thurgood Marshall and the NAACP",
        year: "1954",
        era: "law-rights-econ",
        tradition: "common-constitutional",
        tagline: "Separate educational facilities are inherently unequal.",
        summary:
          "After a long litigation campaign led by Thurgood Marshall, a unanimous Court held that racial segregation in public schools violated the Fourteenth Amendment's equal protection clause, overruling the 'separate but equal' doctrine of Plessy v. Ferguson (1896). Its famous footnote cited social-science evidence of segregation's harm to Black children. Resisted for years in the South, it became the model of courts protecting minorities' rights, and the starting point of debates about judicial activism.",
        repliesTo: [
          { id: "law-us-constitution-marbury", note: "Uses the judicial review Marbury established to strike down state laws." },
          { id: "law-holmes", note: "Draws on the realist view that law must look to social facts." },
        ],
      },
      {
        id: "law-rights-of-nature",
        title: "Should Trees Have Standing? and the Rights of Nature",
        author: "Christopher D. Stone; the Constitution of Ecuador",
        year: "1972 / 2008",
        era: "law-rights-econ",
        tradition: "non-western-law",
        tagline: "Rivers and forests as legal persons with rights of their own.",
        summary:
          "Stone's article argued that natural objects should have legal standing, as corporations do, represented by guardians; Justice Douglas cited it in his dissent in Sierra Club v. Morton (1972). In 2008 Ecuador's constitution recognized the rights of nature (Pachamama), drawing on Andean Indigenous thought, and in 2017 New Zealand made the Whanganui River a legal person in settlement with Māori iwi. The idea has spread through courts and constitutions as a response to environmental crisis.",
        repliesTo: [
          { id: "law-hohfeld", note: "Extends the analysis of who can hold legal rights beyond human beings." },
          { id: "law-calabresi", note: "Answers the economic approach to environmental harm with rights." },
        ],
        repliesToExternal: ["Andean Indigenous ideas of Pachamama and Māori relations to the Whanganui River"],
      },
      {
        id: "law-scalia",
        title: "A Matter of Interpretation: Originalism and Textualism",
        author: "Antonin Scalia",
        year: "1997",
        era: "law-global-digital",
        tradition: "common-constitutional",
        tagline: "Judges should apply the words of the law as originally understood, not their own values.",
        summary:
          "In his Tanner Lectures, published with replies from critics, Scalia argued that judges should interpret statutes by their text, not legislative intent or purpose, and the Constitution by its original public meaning, not as a 'living' document. Originalism, developed since Robert Bork (1971) and Edwin Meese (1985), became the dominant method of the US Supreme Court's conservative majority, leading to decisions such as Heller (2008) on guns and Dobbs (2022), which overruled Roe v. Wade.",
        repliesTo: [
          { id: "law-dworkin", note: "Rejects Dworkin's moral reading of the Constitution." },
          { id: "law-us-constitution-marbury", note: "Ties judicial review to the text and its original meaning." },
          { id: "law-brown", note: "Critics asked whether Brown could be justified on originalist grounds." },
        ],
      },
      {
        id: "law-gdpr",
        title: "The General Data Protection Regulation",
        author: "The European Union",
        year: "2016 / 2018",
        era: "law-global-digital",
        tradition: "non-western-law",
        tagline: "Personal data belongs to the person: consent, access, erasure, and fines up to 4% of turnover.",
        summary:
          "Adopted in 2016 and applied from May 2018, the GDPR gave everyone in the EU rights over their personal data, including access, correction, portability and erasure ('the right to be forgotten'), required a legal basis for processing, and allowed fines of up to 4% of a company's worldwide turnover. Because global firms found it easier to apply one standard everywhere, it became a model copied from California to Brazil and India, the 'Brussels effect'.",
        repliesTo: [
          { id: "law-lessig", note: "Regulates the code-based architecture of cyberspace Lessig described." },
          { id: "law-nuremberg-udhr", note: "Grounds data protection in the right to privacy of human rights law." },
        ],
      },
      {
        id: "law-vermeule",
        title: "Common Good Constitutionalism",
        author: "Adrian Vermeule",
        year: "2020 / 2022",
        era: "law-global-digital",
        tradition: "natural-law",
        tagline: "Read the Constitution in light of the common good, not originalism or liberal rights.",
        summary:
          "Vermeule, a Harvard law professor and Catholic convert, argued in The Atlantic (2020) and then in a book that conservatives should abandon originalism for the classical legal tradition, in which law is a reasoned ordering to the common good and officials have broad authority to promote peace, justice and abundance. The proposal set off a fierce debate among both conservatives and liberals about the future of American constitutional law.",
        repliesTo: [
          { id: "law-scalia", note: "Rejects Scalia's originalism as an empty, positivist method." },
          { id: "law-finnis", note: "Draws on the natural-law tradition revived by Finnis." },
          { id: "law-aquinas", note: "Takes Aquinas's definition of law as an ordinance of reason for the common good." },
        ],
      },
      {
        id: "law-eu-ai-act",
        title: "The EU Artificial Intelligence Act",
        author: "The European Union",
        year: "2024",
        era: "law-global-digital",
        tradition: "non-western-law",
        tagline: "The first comprehensive AI law: rules scaled to risk, with some uses banned outright.",
        summary:
          "In force from August 2024, the AI Act sorts AI systems by risk. Some practices are banned, such as social scoring and most real-time facial recognition in public spaces; high-risk uses in areas like hiring, credit, policing and medical devices face obligations of data quality, documentation and human oversight; general-purpose models such as large language models must meet transparency duties, with more for those posing 'systemic risk'. Like the GDPR, it was meant to set a global standard.",
        repliesTo: [
          { id: "law-gdpr", note: "Extends the EU's GDPR model of digital regulation to AI." },
          { id: "law-lessig", note: "Regulates the code that increasingly governs behaviour." },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "warrior-philosophy",
    name: "Warrior Philosophy",
    shortName: "Warrior",
    color: "#991b1b",
    soft: "#fee2e2",
    subtitle:
      "The warrior's inner life (courage, death, duty, mind) and war itself (strategy & politics) — answering each other across traditions",
    emptyIntro:
      "Warrior Philosophy weaves together two recurring dialogues: the warrior's inner discipline (from Homer, the Bhagavad Gītā, and Stoics to Zen Bushidō) and the logic of strategy and war (from Sun Tzu and Kautilya to Clausewitz, Mao, Liddell Hart, and John Boyd).",
    storageKeys: {
      books: "ptree_custom_books_v1:warrior-philosophy",
      progress: "ptree_progress_v1:warrior-philosophy",
    },
    traditions: [
      { id: "china", label: "China: Strategists", color: "#b91c1c", soft: "#fee2e2" },
      { id: "india", label: "India", color: "#d97706", soft: "#fef3c7" },
      { id: "greco-roman", label: "Greece & Rome", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "medieval", label: "Christian & Norse", color: "#7c2d12", soft: "#ffedd5" },
      { id: "japan", label: "Japan: Bushidō", color: "#6d28d9", soft: "#ede9fe" },
      { id: "modern-west", label: "Modern Strategy & War", color: "#334155", soft: "#e2e8f0" },
    ],
    eras: [
      {
        id: "ancient-war",
        label: "Ancient Warriors & Strategists",
        period: "c. 800 – 200 BC",
        universalEra: "antiquity-roots",
      },
      {
        id: "roman-stoic-late",
        label: "Rome & Late Antiquity",
        period: "1st – 5th c. AD",
        universalEra: "classical-late",
      },
      {
        id: "medieval-chivalry",
        label: "Medieval Knighthood, Norse & Early Samurai",
        period: "9th – 14th c.",
        universalEra: "medieval",
      },
      {
        id: "tokugawa-early-modern",
        label: "Early Modern Stratagems & Bushidō",
        period: "16th – 18th c.",
        universalEra: "early-modern",
      },
      {
        id: "modern-strategy",
        label: "Modern Strategy & Total War",
        period: "1800 – 1989",
        universalEra: "twentieth-century",
      },
      {
        id: "later",
        label: "After the Cold War: Unrestricted, Hybrid and Autonomous War",
        period: "1990 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "war-sun-tzu",
      "war-homer",
      "war-plato",
      "war-gita",
      "war-augustine",
      "war-zen-samurai",
      "war-musashi",
      "war-hagakure",
      "war-clausewitz",
      "war-mao",
      "war-boyd",
    ],
    books: [
      // ================= CHINA: THE STRATEGISTS (4) =================
      {
        id: "war-sun-tzu",
        title: "The Art of War (孫子兵法)",
        author: "Sun Tzu (Sunzi)",
        year: "c. 500 BC",
        era: "ancient-war",
        tradition: "china",
        tagline: "All warfare is deception; supreme excellence is winning without fighting.",
        summary:
          "Replies to the old aristocratic ideal of war as a chivalric ritual contest of honor. Treats war as a grave matter of state survival governed by calculation, intelligence, and deception—know the enemy and know yourself, strike emptiness, and subdue without battle.",
        repliesToExternal: ["Aristocratic ritual warfare"],
        repliesTo: [],
      },
      {
        id: "war-wuzi",
        title: "Wuzi (吳子)",
        author: "Wu Qi",
        year: "c. 400 BC",
        era: "ancient-war",
        tradition: "china",
        tagline: "Answers Sun Tzu's coldness with Confucian virtue: armies win through trust and moral governance.",
        summary:
          "Counters Sun Tzu's amoral cunning by weaving Confucian statecraft into military command. Argues that discipline and victory rest first on internal moral order, the general's integrity, and winning the people's trust before taking the field.",
        repliesTo: [
          {
            id: "war-sun-tzu",
            note: "Tempers Sun Tzu's pure deception with Confucian moral cultivation and civic trust.",
          },
        ],
      },
      {
        id: "war-laozi",
        title: "Daodejing (On War & Yielding)",
        author: "Laozi",
        year: "c. 5th – 4th c. BC",
        era: "ancient-war",
        tradition: "china",
        tagline: "Weapons are instruments of misfortune; victory must be mourned like a funeral.",
        summary:
          "Replies directly to the strategists' celebration of military prowess. War is a tragic failure of harmony—to be waged only without triumphalism—and just as water wears down stone, yielding and softness outlast brute force.",
        repliesTo: [
          {
            id: "war-sun-tzu",
            note: "Rejects glorifying military victory, calling weapons ill-omened tools used only in necessity.",
          },
          {
            id: "war-wuzi",
            note: "Questions state-building military discipline in favor of wu wei and yielding like water.",
          },
        ],
      },
      {
        id: "war-strategikon",
        title: "Strategikon",
        author: "attributed to Emperor Maurice",
        year: "c. 600",
        era: "medieval-chivalry",
        universalEra: "early-medieval",
        tradition: "medieval",
        tagline: "A Byzantine manual on cavalry, ambush, bad weather and the customs of the enemy.",
        summary: "The handbook drills combined units of lancers and archers, prefers cunning to pitched battle, and has a famous section on how Persians, Avars, Franks and Slavs fight.",
        repliesTo: [
          {
            id: "war-vegetius",
            kind: "parallel",
            note: "Belongs to the same late Roman genre of military handbook but rebuilds the army around cavalry where Vegetius had praised the old legion.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The wars of the sixth century with Persians and Avars",
          "Older Greek tactical manuals"
        ]
      },
      {
        id: "war-36-stratagems",
        title: "The Thirty-Six Stratagems (三十六計)",
        author: "Ming Military Tradition",
        year: "c. 16th – 17th c.",
        era: "tokugawa-early-modern",
        tradition: "china",
        tagline: "Distills Sun Tzu's principles into 36 concrete tactical ruses and maneuvers.",
        summary:
          "Translates classical Chinese strategic philosophy into a compact, proverb-driven handbook of deception, psychological leverage, and misdirection—from 'cross the sea without the emperor's knowledge' to 'fleeing is the best stratagem.'",
        repliesTo: [
          {
            id: "war-sun-tzu",
            note: "Turns Sun Tzu's doctrine that all warfare is deception into 36 memorable tactical maneuvers.",
            cross: false,
          },
        ],
      },

      // ================= INDIA (2) =================
      {
        id: "war-gita",
        title: "Bhagavad Gītā (The Warrior's Duty)",
        author: "Vyāsa / Epic Tradition",
        year: "c. 200 BC",
        era: "ancient-war",
        tradition: "india",
        tagline: "The soul cannot be slain; a warrior must act in dharma without attachment to victory or loss.",
        summary:
          "On the battlefield of Kurukṣetra, Arjuna drops his bow rather than kill his kin. Krishna answers with a profound inner warrior philosophy: do not flee your duty (svadharma), act with steady equanimity, and surrender attachment to outcomes.",
        repliesToExternal: ["Renunciation & pacifist hesitation"],
        repliesTo: [],
      },
      {
        id: "war-kautilya",
        title: "Arthaśāstra",
        author: "Kautilya (Chāṇakya)",
        year: "c. 300 BC – 200 AD",
        era: "ancient-war",
        tradition: "india",
        tagline: "India's Machiavelli 1,800 years early: realpolitik, espionage, and the mandala of states.",
        summary:
          "Replies to idealized moralistic kingship with unsentimental statecraft. Analyzes secret intelligence, covert assassination, economic mobilization, and the 'circle of kings' (maṇḍala) to calculate exactly when to make peace, ally, or strike.",
        repliesToExternal: ["Idealized dharmic kingship"],
        repliesTo: [],
      },

      // ================= GREECE & ROME (7) =================
      {
        id: "war-homer",
        title: "The Iliad",
        author: "Homer",
        year: "c. 8th c. BC",
        era: "ancient-war",
        tradition: "greco-roman",
        tagline: "The original Western warrior ethic: Achilles chooses a brief life of undying glory (kleos).",
        summary:
          "Establishes the heroic code of honor, wrath, and mortality before later philosophers interrogate it. Facing certain death at Troy, Achilles chooses short-lived brilliance and eternal fame (kleos) over a long, forgotten obscurity.",
        repliesTo: [],
      },
      {
        id: "war-tyrtaeus",
        title: "Elegies (Spartan Phalanx Ethic)",
        author: "Tyrtaeus of Sparta",
        year: "c. 7th c. BC",
        era: "ancient-war",
        tradition: "greco-roman",
        tagline: "Not Homeric solo glory — true excellence is holding the phalanx line for the city.",
        summary:
          "Replies to Homer's individualistic champion-heroes on behalf of Sparta's hoplite phalanx. Redefines courage (andreia) as civic solidarity: standing foot-to-foot and shield-to-shield without breaking ranks for the survival of the polis.",
        repliesTo: [
          {
            id: "war-homer",
            note: "Replaces Achilles's personal glory-seeking with collective hoplite discipline in the phalanx.",
          },
        ],
      },
      {
        id: "war-heraclitus",
        title: "Fragments ('War Is the Father of All')",
        author: "Heraclitus",
        year: "c. 500 BC",
        era: "ancient-war",
        tradition: "greco-roman",
        tagline: "'War (Polemos) is the father of all and king of all' — creative strife orders reality.",
        summary:
          "Elevates conflict from heroic storytelling into cosmic principle. While Homer lamented discord, Heraclitus argues that tension and struggle (polemos) generate distinction, rank, and dynamic order across nature and human affairs.",
        repliesTo: [
          {
            id: "war-homer",
            note: "Turns Homer's lament over strife into a cosmic law: conflict creates all order and distinction.",
          },
        ],
      },
      {
        id: "war-plato",
        title: "Laches & Republic (Thumos & The Guardians)",
        author: "Plato",
        year: "c. 390 – 375 BC",
        era: "ancient-war",
        tradition: "greco-roman",
        tagline: "Courage is knowing what is truly worth fearing; spirited energy (thumos) trained by philosophy.",
        summary:
          "Replies to generals who equate courage with stubbornly standing one's ground. In Laches and Republic, courage becomes a form of moral wisdom—knowing what truly deserves fear—and the guardian class harnesses spiritedness (thumos) like disciplined watchdogs.",
        repliesTo: [
          {
            id: "war-homer",
            note: "Censors Homer's undisciplined heroes and subordinates warrior pride to rational philosophy.",
          },
          {
            id: "war-tyrtaeus",
            note: "Deepens civic courage from unthinking obedience into philosophical knowledge of good and evil.",
          },
        ],
      },
      {
        id: "war-aristotle",
        title: "Nicomachean Ethics (Book III — Courage)",
        author: "Aristotle",
        year: "c. 340 BC",
        era: "ancient-war",
        tradition: "greco-roman",
        tagline: "Courage is the mean between cowardice and rashness, finest when facing death for a noble end.",
        summary:
          "Refines Plato's intellectualized courage into an embodied virtue of character. True courage is neither recklessness nor mere fearlessness, but choosing to endure mortal danger in battle with clear-eyed judgment for the sake of the noble (to kalon).",
        repliesTo: [
          {
            id: "war-plato",
            note: "Shifts courage from pure knowledge of what to fear to a habituated mean between cowardice and rashness.",
          },
        ],
      },
      {
        id: "war-stoic-soldiers",
        title: "Meditations & Enchiridion (The Soldier's Stoicism)",
        author: "Marcus Aurelius & Epictetus",
        year: "1st – 2nd c. AD",
        era: "roman-stoic-late",
        tradition: "greco-roman",
        tagline: "Written on frontier campaigns: master your own mind, for death and pain are not evils.",
        summary:
          "Forges philosophy into armor for camp and command. Emperor Marcus Aurelius composed his Meditations in military tents along the Danube frontier, drawing on Epictetus's rule of control to treat duty, hardship, and death with unshakeable inner calm.",
        repliesTo: [
          {
            id: "war-heraclitus",
            note: "Inherits Heraclitus's cosmic logos and flux to accept hardship and mortality calmly on campaign.",
            cross: false,
          },
          {
            id: "war-aristotle",
            note: "Radicalizes Aristotelian endurance into the Stoic doctrine that virtue alone is good and pain is indifferent.",
            cross: true,
          },
        ],
      },
      {
        id: "war-vegetius",
        title: "De Re Militari (Epitoma Rei Militaris)",
        author: "Publius Flavius Vegetius Renatus",
        year: "c. 400 AD",
        era: "roman-stoic-late",
        tradition: "greco-roman",
        tagline: "'If you want peace, prepare for war' — Roman discipline for a crumbling empire.",
        summary:
          "Written to restore forgotten drill, fortification, and logistics to a faltering late Roman army. Coined 'si vis pacem, para bellum' and became the single most copied and studied military handbook throughout medieval Europe.",
        repliesTo: [
          {
            id: "war-tyrtaeus",
            note: "Codifies civic military drill, training, and disciplined formation for late Roman armies.",
            cross: false,
          },
        ],
      },

      // ================= CHRISTIAN, MEDIEVAL & NORSE (5) =================
      {
        id: "war-augustine",
        title: "Just War Doctrine (City of God / Against Faustus)",
        author: "Augustine of Hippo",
        year: "c. 400 – 426 AD",
        era: "roman-stoic-late",
        tradition: "medieval",
        tagline: "Answers Christian pacifism: war can be just with right authority, just cause, and right intention.",
        summary:
          "Reconciles Christian love of neighbor with the tragic necessity of defending peace in a fallen world. Lays down the foundational criteria of Just War theory—legitimate authority, just cause, and inward love free of cruelty.",
        repliesToExternal: ["Early Christian pacifism"],
        repliesTo: [
          {
            id: "war-plato",
            note: "Adapts classical civic order into Christian just war aimed at restoring peace rather than earthly glory.",
            cross: false,
          },
        ],
      },
      {
        id: "war-havamal",
        title: "Hávamál (Sayings of the High One)",
        author: "Old Norse Eddic Tradition",
        year: "c. 9th – 13th c.",
        era: "medieval-chivalry",
        tradition: "medieval",
        tagline: "Cattle die, kinsmen die, you yourself will die — only one thing never dies: the fame of your deeds.",
        summary:
          "An independent pagan Northern warrior ethic forged outside Greco-Roman and Christian frameworks. Counsels prudence, alertness, hospitality, and stoic acceptance of fate—because reputation earned through courage outlives mortality.",
        repliesToExternal: ["The oral wisdom of the Viking Age, which the poem puts in Odin's mouth"],
        repliesTo: [],
      },
      {
        id: "war-bernard",
        title: "In Praise of the New Knighthood",
        author: "Bernard of Clairvaux",
        year: "c. 1130",
        era: "medieval-chivalry",
        tradition: "medieval",
        tagline: "Answers vain, violent knights with the warrior-monk (the Templar) fighting solely for God.",
        summary:
          "Condemns secular feudal knights who fight for greed, vanity, and display, and champions instead the Knights Templar—combining monastic discipline, poverty, and obedience with armed defense of pilgrims.",
        repliesTo: [
          {
            id: "war-augustine",
            note: "Extends Augustine's justified force into a consecrated monastic vocation of spiritualized warfare.",
            cross: false,
          },
        ],
      },
      {
        id: "war-llull",
        title: "Book of the Order of Chivalry",
        author: "Ramon Llull",
        year: "c. 1275",
        era: "medieval-chivalry",
        tradition: "medieval",
        tagline: "Transforms knighthood into an ethical vocation: defend the weak and uphold justice.",
        summary:
          "Writes a moral and spiritual manual for European chivalry—treating every piece of a knight's armor as a symbol of virtue (faith, justice, prudence, courage) meant to protect widows, orphans, and peace.",
        repliesTo: [
          {
            id: "war-bernard",
            note: "Secularizes Bernard's warrior-monk ideal into an ethical code for lay chivalry.",
          },
          {
            id: "war-vegetius",
            note: "Pairs medieval moral chivalry with Vegetius's emphasis on rigorous martial training.",
            cross: true,
          },
        ],
      },
      {
        id: "war-aquinas",
        title: "Summa Theologica (II-II, Q. 40: On War)",
        author: "Thomas Aquinas",
        year: "1270s",
        era: "medieval-chivalry",
        tradition: "medieval",
        tagline: "Codifies Augustine's just war rules — still the backbone of modern international law.",
        summary:
          "Systematizes Christian just war doctrine into three crisp conditions—sovereign authority, just cause, and right intention—plus limits on deception and non-combatant harm that still underlie modern laws of armed conflict.",
        repliesTo: [
          {
            id: "war-augustine",
            note: "Distills Augustine's scattered writings into the classic three-part legal test for a just war.",
            cross: false,
          },
          {
            id: "war-aristotle",
            note: "Grounds military prudence and civic defense within Aristotelian natural law and virtue.",
            cross: true,
          },
        ],
      },

      // ================= JAPAN: BUSHIDŌ (9) =================
      {
        id: "war-heike",
        title: "The Tale of the Heike (『平家物語』)",
        author: "Kamakura Epic Tradition",
        year: "13th c.",
        era: "medieval-chivalry",
        tradition: "japan",
        tagline: "Warrior glory framed by Buddhist impermanence (諸行無常) — even the mighty vanish like spring dreams.",
        summary:
          "Opens with the Gion bell tolling impermanence (shogyō mujō): the rise and catastrophic fall of the Taira clan imbues Japanese warrior culture with tragic beauty, compassion for fallen foes, and awareness of fleeting life.",
        repliesToExternal: ["Buddhist impermanence (諸行無常)"],
        repliesTo: [],
      },
      {
        id: "war-zen-samurai",
        title: "Zen and the Samurai",
        author: "Kamakura Warrior-Zen Tradition",
        year: "13th – 14th c.",
        era: "medieval-chivalry",
        tradition: "japan",
        tagline: "Samurai adopt Zen meditation as direct mental training to face death without flinching.",
        summary:
          "As power shifted from court nobles to Kamakura warriors, samurai embraced Rinzai Zen's direct simplicity and sitting discipline to cut through hesitation, fear of death, and self-conscious ego in combat.",
        repliesTo: [
          {
            id: "war-heike",
            note: "Turns Heike's tragic awareness of impermanence into active Zen composure in the face of death.",
          },
        ],
      },
      {
        id: "war-takuan",
        title: "The Unfettered Mind (『不動智神妙録』)",
        author: "Takuan Sōhō",
        year: "c. 1632",
        era: "tokugawa-early-modern",
        tradition: "japan",
        tagline: "Advice to Yagyū Munenori: the mind must never 'stop' (止まる) on sword, opponent, or technique.",
        summary:
          "A Zen master's letter to the shogun's fencing instructor explaining 'immovable wisdom' (fudōchi): the moment your mind freezes on an enemy's blade or your own stance, you are defeated; fluid awareness everywhere means being caught nowhere.",
        repliesTo: [
          {
            id: "war-zen-samurai",
            note: "Articulates Kamakura warrior-Zen into a clear psychology of fluid, non-stopping awareness.",
            cross: false,
          },
        ],
      },
      {
        id: "war-yagyu",
        title: "A Hereditary Book on the Art of War (『兵法家伝書』)",
        author: "Yagyū Munenori",
        year: "1632",
        era: "tokugawa-early-modern",
        tradition: "japan",
        tagline: "The sword that kills vs. the sword that gives life (殺人刀・活人剣) — uniting swordsmanship and statecraft.",
        summary:
          "Applies Takuan's Zen teaching to both dueling and shogunal governance. True mastery transcends the 'sword that kills' to become the 'life-giving sword'—reading conflict early so one stroke or wise policy prevents widespread bloodshed.",
        repliesTo: [
          {
            id: "war-takuan",
            note: "Translates Takuan's 'unfettered mind' into swordsmanship doctrine and Tokugawa statecraft.",
          },
        ],
      },
      {
        id: "war-musashi",
        title: "The Book of Five Rings (『五輪書』) & Dokkōdō",
        author: "Miyamoto Musashi",
        year: "1645",
        era: "tokugawa-early-modern",
        tradition: "japan",
        tagline: "Critiques showy sword schools in the 'Wind' scroll: train relentlessly, see clearly, win by any means.",
        summary:
          "Written in a cave at the end of his undefeated life. In the Wind scroll, Musashi mocks ornate, rigid rival schools; his Way is stripped-down realism, rhythm, and daily discipline—crowned by Dokkōdō's austere self-reliance: 'Respect the Buddhas and gods without relying on them.'",
        repliesTo: [
          {
            id: "war-yagyu",
            note: "Rejects courtly, institutionalized sword-school forms (including Yagyū traditions) for unadorned combat realism.",
          },
          {
            id: "war-zen-samurai",
            note: "Distills Zen directness into solitary practical training and unblinking perception.",
            cross: true,
          },
        ],
      },
      {
        id: "war-yamaga-soko",
        title: "Shidō (士道 — The Way of the Samurai in Peacetime)",
        author: "Yamaga Sokō",
        year: "c. 1665",
        era: "tokugawa-early-modern",
        tradition: "japan",
        tagline: "In an era without war, the samurai must justify his stipends as a Confucian moral exemplar.",
        summary:
          "Replies to the identity crisis of Tokugawa samurai turned bureaucrats during long peace. Synthesizes martial readiness with Confucian ethics: the warrior's duty is moral self-cultivation, righteousness, and serving as society's ethical model (shidō).",
        repliesTo: [
          {
            id: "war-zen-samurai",
            note: "Reorients samurai identity from battlefield Zen preparedness to peacetime Confucian civic virtue.",
            cross: false,
          },
        ],
      },
      {
        id: "war-hagakure",
        title: "Hagakure (『葉隠』)",
        author: "Yamamoto Tsunetomo",
        year: "1716",
        era: "tokugawa-early-modern",
        tradition: "japan",
        tagline: "'The way of the samurai is found in death' — immediate, uncalculating resolve against bookish bushidō.",
        summary:
          "Dictated in retirement as a fierce protest against Yamaga Sokō's calculating, literary Confucian bushidō. Urges dying every morning in thought so one acts instantaneously without weighing odds—even faulting the 47 rōnin for delaying too long.",
        repliesTo: [
          {
            id: "war-yamaga-soko",
            note: "Rebels against Sokō's bookish, calculating peacetime bushidō in favor of pure, immediate resolve unto death.",
          },
          {
            id: "war-zen-samurai",
            note: "Radicalizes Zen immediacy into daily meditation on death before action.",
            cross: true,
          },
        ],
      },
      {
        id: "war-nitobe",
        title: "Bushido: The Soul of Japan",
        author: "Nitobe Inazō",
        year: "1900",
        era: "modern-strategy",
        tradition: "japan",
        tagline: "Explains Japanese ethics to the West as Japan's chivalry — helping invent modern unified 'bushidō'.",
        summary:
          "Written in English by a Quaker-educated Japanese scholar asked how Japan taught morality without Christianity. Frames bushidō as an unwritten national code of rectitude, courage, and honor comparable to European chivalry—a modern synthesis that deeply shaped global perceptions.",
        repliesTo: [
          {
            id: "war-yamaga-soko",
            note: "Draws on Confucianized samurai ethics to present bushidō as Japan's universal moral backbone.",
            cross: false,
          },
          {
            id: "war-llull",
            note: "Explicitly compares Japanese samurai ethics to European chivalry for Western readers.",
            cross: true,
          },
        ],
      },
      {
        id: "war-mishima",
        title: "On Hagakure (『葉隠入門』)",
        author: "Mishima Yukio",
        year: "1967",
        era: "modern-strategy",
        tradition: "japan",
        tagline: "Revives Hagakure's death-resolve as a polemic against postwar consumerism and pacifism.",
        summary:
          "Replies to Japan's postwar economic miracle and comfortable pacifism by reclaiming Yamamoto Tsunetomo's radical aesthetic of action, body, and death—culminating in Mishima's controversial 1970 seppuku.",
        repliesTo: [
          {
            id: "war-hagakure",
            note: "Reclaims Hagakure's fierce immediacy to attack postwar Japanese materialism and spiritual complacency.",
            cross: false,
          },
          {
            id: "war-nitobe",
            note: "Rejects Nitobe's polite, Christianized chivalry in favor of Tsunetomo's uncompromising death-ethic.",
            cross: true,
          },
        ],
      },

      // ================= MODERN WEST (7) =================
      {
        id: "war-jomini",
        title: "Summary of the Art of War",
        author: "Antoine-Henri Jomini",
        year: "1804 – 1838",
        era: "modern-strategy",
        universalEra: "revolution-idealism",
        tradition: "modern-west",
        tagline: "Distills Napoleon's campaigns into timeless geometric rules and decisive lines of operation.",
        summary:
          "Replies to the shock of Napoleonic mass warfare by codifying strategy as an exact science of interior lines, bases, and decisive points—dominating 19th-century military academies from West Point to Europe.",
        repliesTo: [
          {
            id: "war-vegetius",
            note: "Updates classical military rules into an Enlightenment geometry of Napoleonic lines of operation.",
            cross: false,
          },
        ],
      },
      {
        id: "war-clausewitz",
        title: "On War (Vom Kriege)",
        author: "Carl von Clausewitz",
        year: "1832",
        era: "modern-strategy",
        universalEra: "revolution-idealism",
        tradition: "modern-west",
        tagline: "War resists geometric rules — ruled by 'friction' and 'fog', war is politics by other means.",
        summary:
          "Replies directly to Jomini's rule-book geometry. War is a chaotic clash of living wills governed by danger, chance, 'friction,' and the 'fog of war'—and remains fundamentally 'the continuation of politics by other means.'",
        repliesTo: [
          {
            id: "war-jomini",
            note: "Rejects Jomini's geometric formulas, emphasizing friction, fog, morale, and political supremacy.",
          },
        ],
      },
      {
        id: "war-nietzsche",
        title: "Master Morality & 'Warriors of Knowledge'",
        author: "Friedrich Nietzsche",
        year: "1882 – 1887",
        era: "modern-strategy",
        universalEra: "radical-19c",
        tradition: "modern-west",
        tagline: "Attacks Christian/bourgeois softness: noble agon, master morality, 'what does not kill me makes me stronger.'",
        summary:
          "Revives the Homeric and Heraclitean spirit of agon (contest) against comfortable bourgeois safety and slave morality. Celebrates self-overcoming, nobility in danger, and the courage to affirm harsh existence.",
        repliesTo: [
          {
            id: "war-homer",
            note: "Revives Homeric contest (agon) and aristocratic nobility against Christian humility.",
            cross: false,
          },
          {
            id: "war-heraclitus",
            note: "Adopts Heraclitus's innocent cosmic play of strife and becoming.",
            cross: true,
          },
        ],
      },
      {
        id: "war-junger",
        title: "Storm of Steel (In Stahlgewittern)",
        author: "Ernst Jünger",
        year: "1920",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "Industrial trench warfare as an inner crucible forging a hardened post-bourgeois human type.",
        summary:
          "A stark frontline account of WWI mechanized slaughter that rejects both pacifist lament and romantic illusion. Draws on Nietzschean hardness to treat total industrial war as an existential test—deeply intertwined with Carl Schmitt's circle.",
        repliesTo: [
          {
            id: "war-nietzsche",
            note: "Applies Nietzsche's endurance and 'that which does not kill me' to mechanized trench warfare.",
            cross: false,
          },
        ],
      },
      {
        id: "war-mao",
        title: "On Guerrilla Warfare & On Protracted War",
        author: "Mao Zedong",
        year: "1937 – 1938",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "Synthesizes Sun Tzu and Clausewitz: the weak defeat the strong via time, space, and the people.",
        summary:
          "Fuses Sun Tzu's deception and mobility with Clausewitz's political primacy of war. The weaker force trades space for time across three stages of protracted people's war—moving 'among the people as a fish swims in the sea.'",
        repliesTo: [
          {
            id: "war-sun-tzu",
            note: "Adapts Sun Tzu's deception, maneuver, and avoiding strength into modern revolutionary insurgency.",
            cross: false,
          },
          {
            id: "war-clausewitz",
            note: "Radicalizes Clausewitz's 'war is politics' by mobilizing the entire population as the decisive center of gravity.",
            cross: false,
          },
        ],
      },
      {
        id: "war-liddell-hart",
        title: "Strategy: The Indirect Approach",
        author: "B.H. Liddell Hart",
        year: "1929 / 1954",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "Blames Clausewitzian mass collision for WWI slaughter — returns to Sun Tzu's indirect approach.",
        summary:
          "Replies sharply to Clausewitz's focus on crushing the enemy's main army, which Liddell Hart blamed for Somme and Verdun. Turns back to Sun Tzu: dislocate the enemy psychologically and physically along the line of least expectation.",
        repliesTo: [
          {
            id: "war-clausewitz",
            note: "Attacks Clausewitzian 'decisive battle' doctrine as responsible for WWI attritional slaughter.",
            cross: false,
          },
          {
            id: "war-sun-tzu",
            note: "Champions Sun Tzu's winning without direct collision as the supreme principle of grand strategy.",
            cross: true,
          },
        ],
      },
      {
        id: "war-boyd",
        title: "Patterns of Conflict (The OODA Loop)",
        author: "John Boyd",
        year: "1976 – 1987",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "Observe, Orient, Decide, Act faster than the adversary — folding Sun Tzu into maneuver theory.",
        summary:
          "Distills fighter combat, Sun Tzu, German Auftragstaktik, and Clausewitzian friction into the OODA loop. Victory belongs to the side that cycles through Observe–Orient–Decide–Act faster, shattering the opponent's mental orientation.",
        repliesTo: [
          {
            id: "war-liddell-hart",
            note: "Translates Liddell Hart's psychological dislocation into rapid temporal decision cycles.",
          },
          {
            id: "war-sun-tzu",
            note: "Incorporates Sun Tzu's speed, deception, and shaping the enemy's perception.",
            cross: true,
          },
          {
            id: "war-clausewitz",
            note: "Uses fast OODA orientation to exploit and amplify the enemy's Clausewitzian friction.",
            cross: true,
          },
        ],
      },
      {
        id: "war-schelling",
        title: "The Strategy of Conflict and Arms and Influence",
        author: "Thomas Schelling",
        year: "1960 / 1966",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "The power to hurt is bargaining power: deterrence as a game of commitment.",
        summary:
          "Schelling, an economist, treated conflict as bargaining in which both sides share an interest in avoiding mutual disaster. Credible commitment, even deliberately limiting one's own options, and 'the threat that leaves something to chance' shape what the adversary does. His ideas on deterrence, coercion and focal points guided Cold War nuclear strategy and arms control, including the Washington–Moscow hotline, and won him the 2005 Nobel Prize in economics.",
        repliesTo: [
          { id: "war-clausewitz", note: "Updates Clausewitz's war as politics for an age when total war means annihilation." },
          { id: "war-liddell-hart", note: "Shifts strategy from winning battles to influencing the enemy's choices." },
        ],
      },
      {
        id: "war-lind-4gw",
        title: "The Changing Face of War: Into the Fourth Generation",
        author: "William S. Lind and US Marine Corps officers",
        year: "1989",
        era: "modern-strategy",
        tradition: "modern-west",
        tagline: "War is passing from states and armies to networks fighting in the cultural and moral domain.",
        summary:
          "In the Marine Corps Gazette, Lind and his co-authors described three generations of modern war (massed manpower, massed firepower, manoeuvre) and predicted a fourth in which the distinction between war and peace, soldier and civilian dissolves, and non-state actors attack an enemy's will and culture directly. After 2001 '4GW' became a standard frame for terrorism and insurgency.",
        repliesTo: [
          { id: "war-boyd", note: "Builds on Boyd's manoeuvre warfare and moral conflict." },
          { id: "war-mao", note: "Generalizes Mao's people's war to a world of non-state networks." },
        ],
      },
      {
        id: "war-qiao-wang",
        title: "Unrestricted Warfare (超限战)",
        author: "Qiao Liang & Wang Xiangsui",
        year: "1999",
        era: "later",
        tradition: "china",
        tagline: "After the Gulf War, the weak must fight with everything: finance, law, networks, terror.",
        summary:
          "Two Chinese air force colonels, studying the American victory in the 1991 Gulf War, argued that a weaker power could not match the US on the battlefield and should combine military and non-military means, including financial attacks, cyberwar, lawfare, media and terrorism, with no fixed boundary between war and non-war. Translated and widely read in the West after 2001, it became a reference point in debates about 'gray zone' and hybrid war.",
        repliesTo: [
          { id: "war-sun-tzu", note: "Takes Sunzi's indirect, all-means strategy into the information age." },
          { id: "war-36-stratagems", note: "Continues the Chinese tradition of stratagem." },
          { id: "war-lind-4gw", kind: "parallel", note: "Reaches a similar picture of borderless war from the other side." },
        ],
      },
      {
        id: "war-fm-3-24",
        title: "FM 3-24: Counterinsurgency",
        author: "David Petraeus, James Mattis and the US Army and Marine Corps; David Kilcullen",
        year: "2006",
        era: "later",
        tradition: "modern-west",
        tagline: "Protect the population; the more you protect your force, the less secure you may be.",
        summary:
          "Faced with a failing occupation of Iraq, Petraeus and Mattis oversaw a new field manual that put the population, not the enemy, at the centre of war: legitimacy, security for civilians and political solutions mattered more than killing insurgents. Written with academics and published by a university press, it guided the 2007 'surge' in Iraq and the campaign in Afghanistan. Kilcullen's The Accidental Guerrilla (2009) developed its ideas; the Taliban's return in 2021 put them in question.",
        repliesTo: [
          { id: "war-mao", note: "Learns from Mao's people's war how to counter it." },
          { id: "war-lind-4gw", note: "Answers fourth-generation war with population-centred counterinsurgency." },
          { id: "war-clausewitz", note: "Insists, with Clausewitz, that war is subordinate to political aims." },
        ],
        repliesToExternal: ["David Galula, Counterinsurgency Warfare (1964), and T. E. Lawrence"],
      },
      {
        id: "war-gerasimov",
        title: "The Value of Science Is in the Foresight (the 'Gerasimov Doctrine')",
        author: "Valery Gerasimov; named by Mark Galeotti",
        year: "2013 / 2014",
        era: "later",
        tradition: "modern-west",
        tagline: "Non-military means now often outweigh force: hybrid war and its myth.",
        summary:
          "In a 2013 article Russia's chief of the general staff observed that in modern conflicts, such as the Arab Spring, political, economic, informational and humanitarian measures outweigh military force by four to one. After the seizure of Crimea in 2014 the analyst Mark Galeotti dubbed this the 'Gerasimov doctrine', a phrase he later regretted, since Gerasimov was describing what he believed the West did. The full-scale invasion of Ukraine in 2022 showed the limits of hybrid war and the return of mass, attritional combat.",
        repliesTo: [
          { id: "war-qiao-wang", kind: "parallel", note: "A Russian counterpart to the Chinese colonels' unrestricted warfare." },
          { id: "war-clausewitz", note: "Russian military thought remained deeply Clausewitzian." },
        ],
      },
      {
        id: "war-autonomous",
        title: "Army of None and the Drone War in Ukraine",
        author: "Paul Scharre; the Ukrainian and Russian armed forces",
        year: "2018 / 2022 – present",
        era: "later",
        tradition: "modern-west",
        tagline: "Cheap drones and autonomy remake the battlefield, and the question of who decides to kill.",
        summary:
          "Scharre, a former Army Ranger who helped write the Pentagon's 2012 policy on autonomous weapons, explained how machines that select and engage targets on their own were becoming feasible and asked where humans must stay in the loop. In Ukraine after 2022, cheap commercial and first-person-view drones became the main killers on the front, electronic warfare pushed both sides toward autonomy, and the speed of the observation–decision cycle became decisive. Debates over 'killer robots' moved from the UN to the battlefield.",
        repliesTo: [
          { id: "war-boyd", note: "The fight to cycle through the OODA loop faster, now at machine speed." },
          { id: "war-junger", note: "Jünger's war of technology and 'total mobilization' reaches automation." },
        ],
      },
    ],
  });
})();

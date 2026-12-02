(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "world-philosophy",
    name: "World Philosophy",
    shortName: "World",
    color: "#0f766e",
    soft: "#ccfbf1",
    subtitle:
      "India, China, Japan, Islamic & Persian, and Africa — interconnected reply chains and East–West crossings",
    emptyIntro:
      "World Philosophy traces parallel traditions across India, China, Japan, the Islamic/Persian world, and Africa — showing Buddhism's transformation from Nāgārjuna through Chan to Dōgen and Nishitani, Neo-Confucian orthodoxy and its critics, Illuminationist metaphysics, and African rationalism.",
    storageKeys: {
      books: "ptree_custom_books_v1:world-philosophy",
      progress: "ptree_progress_v1:world-philosophy",
    },
    traditions: [
      { id: "india", label: "India", color: "#d97706", soft: "#fef3c7" },
      { id: "china", label: "China", color: "#b91c1c", soft: "#fee2e2" },
      { id: "japan", label: "Japan", color: "#6d28d9", soft: "#ede9fe" },
      { id: "islamic-persian", label: "Islamic & Persian", color: "#0f766e", soft: "#ccfbf1" },
      { id: "africa", label: "Africa", color: "#15803d", soft: "#dcfce7" },
      { id: "americas", label: "Latin America", color: "#c026d3", soft: "#fae8ff" },
    ],
    eras: [
      {
        id: "ancient-foundations",
        label: "Ancient Foundations",
        period: "c. 800 – 200 BC",
        universalEra: "antiquity-roots",
      },
      {
        id: "classical-synthesis",
        label: "Classical Debates & Buddhist Crossings",
        period: "c. 200 – 900 AD",
        universalEra: "classical-late",
      },
      {
        id: "medieval-systems",
        label: "Medieval Systems, Neo-Confucianism & Illumination",
        period: "1000 – 1400",
        universalEra: "medieval",
      },
      {
        id: "early-modern-critics",
        label: "Early Modern Breaks & Rationalism",
        period: "1472 – 1800",
        universalEra: "early-modern",
      },
      {
        id: "modern-crossings",
        label: "Modernity & Global Crossings",
        period: "1890 – 1989",
        universalEra: "twentieth-century",
      },
      {
        id: "later",
        label: "Since 1990: Decolonial and Global Philosophies",
        period: "1990 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "world-upanishads",
      "world-buddha",
      "world-nagarjuna",
      "world-confucius",
      "world-laozi",
      "world-chinese-buddhism",
      "world-zhu-xi",
      "world-dogen",
      "world-wang-yangming",
      "world-jinsai-sorai",
      "world-nishida",
      "world-nishitani",
      "world-maruyama",
    ],
    books: [
      // ================= INDIA (14) =================
      {
        id: "world-upanishads",
        title: "The Upanishads",
        author: "Vedic Philosophical Tradition",
        year: "c. 800 – 500 BC",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "Ultimate reality (Brahman) and the true self (Atman) are one and the same.",
        summary:
          "The reflective, philosophical culmination of the Vedas. Turns inward from external ritual sacrifice to inquire into the imperishable ground of reality (Brahman) and its identity with the innermost self (Atman).",
        repliesToExternal: ["Vedic ritualism"],
        repliesTo: [],
      },
      {
        id: "world-buddha",
        title: "The Four Noble Truths & Dependent Origination",
        author: "Siddhārtha Gautama (The Buddha)",
        year: "5th c. BC",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "No permanent self (anatta); everything arises in dependence, and suffering ends with craving.",
        summary:
          "Replies directly to the Upanishadic doctrine of an eternal Atman. Teaches non-self (anatta), impermanence (anicca), and dependent origination (pratītyasamutpāda)—suffering ceases when clinging and ignorance cease.",
        repliesTo: [
          {
            id: "world-upanishads",
            note: "Rejects the eternal substantial self (Atman) in favor of non-self (anatta) and dependent arising.",
          },
        ],
      },
      {
        id: "world-mahavira",
        title: "Anekāntavāda & Ahimsā (Jainism)",
        author: "Mahāvīra",
        year: "c. 5th c. BC",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "Reality is many-sided (anekāntavāda); non-violence (ahimsā) is the supreme rule.",
        summary:
          "Replies to Vedic orthodoxy and rival absolutisms with many-sidedness (anekāntavāda)—every perspective captures only one partial facet of reality—paired with uncompromising ascetic non-violence toward all living beings.",
        repliesTo: [
          {
            id: "world-upanishads",
            note: "Counters Vedic monism and ritualism with plural souls, perspectival truth, and radical ahimsā.",
          },
        ],
      },
      {
        id: "world-charvaka",
        title: "Lokayata / Bṛhaspati Sūtras",
        author: "Chārvāka School",
        year: "c. 6th – 3rd c. BC",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "Only matter is real, only direct perception counts as knowledge, and there is no afterlife.",
        summary:
          "Replies sharply to the Vedas and every spiritual or karmic school. Rejects inference of invisible realms, scripture, rebirth, and karma, arguing that consciousness emerges from physical elements and dissolves at death.",
        repliesTo: [
          {
            id: "world-upanishads",
            note: "Denies Brahman, Atman, Vedic authority, and rebirth in favor of strict materialism and empiricism.",
          },
        ],
      },
      {
        id: "world-gita",
        title: "Bhagavad Gītā",
        author: "Vyāsa / Epic Tradition",
        year: "c. 200 BC",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "Do not flee the world: perform your duty (dharma) without attachment to its fruits.",
        summary:
          "Answers the tension between Vedic social duty and Buddhist/Jain monastic renunciation. Teaches Arjuna that true renunciation is inner detachment (nishkāma karma)—acting dutifully in the world as devotion to the divine.",
        repliesTo: [
          {
            id: "world-buddha",
            note: "Counters monastic withdrawal by defending engaged worldly duty performed without selfish craving.",
          },
          {
            id: "world-mahavira",
            note: "Reconciles moral action and warrior duty with spiritual liberation against total world-renunciation.",
          },
          {
            id: "world-upanishads",
            note: "Integrates Upanishadic non-duality with devotion (bhakti) and selfless action (karma yoga).",
          },
        ],
      },
      {
        id: "world-classical-indian",
        title: "Sāṃkhya Kārikā, Yoga Sūtras & Nyāya Sūtras",
        author: "Sāṃkhya, Yoga (Patañjali) & Nyāya Schools",
        year: "c. 2nd c. BC – 4th c. AD",
        era: "ancient-foundations",
        tradition: "india",
        tagline: "Spirit/matter dualism (Sāṃkhya), meditative liberation (Yoga), and formal logic (Nyāya).",
        summary:
          "Three foundational Hindu philosophical schools (darśanas): Sāṃkhya maps reality into pure consciousness (puruṣa) and dynamic matter (prakṛti); Patañjali's Yoga systematizes mental discipline to disentangle them; Nyāya establishes formal rules of reasoning and valid knowledge (pramāṇas).",
        repliesTo: [
          {
            id: "world-upanishads",
            note: "Systematizes Upanishadic metaphysics into dualist ontology, contemplative psychology, and formal logic.",
          },
        ],
      },
      {
        id: "world-nagarjuna",
        title: "Mūlamadhyamakakārikā (Fundamental Verses on the Middle Way)",
        author: "Nāgārjuna",
        year: "c. 200 AD",
        era: "classical-synthesis",
        tradition: "india",
        tagline: "All things are empty (śūnyatā) of independent essence — including emptiness itself.",
        summary:
          "Replies to Abhidharma Buddhist scholastics who treated dharmas as ultimate irreducible building blocks. Demonstrates dialectically that dependent origination implies total emptiness (śūnyatā) of own-being—and warns against reifying emptiness into a new absolute.",
        repliesTo: [
          {
            id: "world-buddha",
            note: "Defends the Buddha's Middle Way against Abhidharma essentialism by radicalizing dependent origination into śūnyatā.",
            cross: false,
          },
        ],
      },
      {
        id: "world-vasubandhu",
        title: "Twenty & Thirty Verses (Yogācāra)",
        author: "Vasubandhu",
        year: "c. 4th – 5th c. AD",
        era: "classical-synthesis",
        tradition: "india",
        tagline: "Consciousness-only (vijñapti-mātra): external objects are transformations of mind.",
        summary:
          "Replies to Nāgārjuna's sweeping emptiness critique—worrying it risked sliding into nihilism—by analyzing how illusion and experience actually arise inside the storehouse consciousness (ālaya-vijñāna). What exists is consciousness-only.",
        repliesTo: [
          {
            id: "world-nagarjuna",
            note: "Reframes emptiness positively through mind-only phenomenology to guard against nihilistic misreading.",
          },
        ],
      },
      {
        id: "world-dignaga-dharmakirti",
        title: "Pramāṇasamuccaya & Pramāṇavārttika",
        author: "Dignāga & Dharmakīrti",
        year: "5th – 7th c. AD",
        era: "classical-synthesis",
        tradition: "india",
        tagline: "Buddhist logic and epistemology forged in centuries-long debate with Nyāya.",
        summary:
          "Replies to the realist logic of Nyāya with a rigorous Buddhist theory of perception and inference, restricting valid knowledge to raw momentary particulars and conceptual exclusion (apoha). Sparked the central epistemological debate of classical India.",
        repliesTo: [
          {
            id: "world-classical-indian",
            note: "Challenges Nyāya's realist universals and four pramāṇas with a strict two-source Buddhist epistemology.",
            cross: false,
          },
          {
            id: "world-vasubandhu",
            note: "Builds Yogācāra logical and epistemic rigor to defend Buddhism in public scholastic debate.",
          },
        ],
      },
      {
        id: "world-shankara",
        title: "Brahmasūtra Bhāṣya (Advaita Vedānta)",
        author: "Ādi Śaṅkara",
        year: "8th c. AD",
        era: "classical-synthesis",
        universalEra: "early-medieval",
        tradition: "india",
        tagline: "Only non-dual Brahman is real; the manifold world of separate things is māyā.",
        summary:
          "Replies to both Buddhist anti-essentialism and Vedic ritual literalists. Defends radical non-dualism (Advaita): multiplicity is illusory appearance (māyā), while liberating knowledge reveals that Atman is solely Brahman—leading rival schools to dub him a 'hidden Buddhist.'",
        repliesTo: [
          {
            id: "world-nagarjuna",
            note: "Absorbs Madhyamaka dialectic against multiplicity while anchoring reality in eternal non-dual Brahman.",
          },
          {
            id: "world-vasubandhu",
            note: "Critiques Yogācāra's fleeting consciousness-moments as needing an unchanging witness-consciousness.",
          },
          {
            id: "world-upanishads",
            note: "Reclaims the Upanishadic identity of Atman and Brahman against ritualist Mimāṃsā.",
            cross: true,
          },
        ],
      },
      {
        id: "world-ramanuja",
        title: "Śrībhāṣya (Viśiṣṭādvaita / Qualified Non-Dualism)",
        author: "Rāmānuja",
        year: "11th – 12th c. AD",
        era: "medieval-systems",
        tradition: "india",
        tagline: "Souls and the world are real — they form the living body of God.",
        summary:
          "Replies to Śaṅkara's illusionism (māyā). Argues that an attribute-less Brahman makes scripture and loving devotion incoherent; individual souls and matter are genuinely real, distinct yet inseparably united with God as body to soul.",
        repliesTo: [
          {
            id: "world-shankara",
            note: "Rejects Śaṅkara's world-denying māyā and qualityless Brahman to ground personal bhakti devotion.",
            cross: false,
          },
        ],
      },
      {
        id: "world-madhva",
        title: "Dvaita Vedānta (Dualism)",
        author: "Madhvācārya",
        year: "13th c. AD",
        era: "medieval-systems",
        tradition: "india",
        tagline: "God, individual souls, and matter are eternally distinct, in five real differences.",
        summary:
          "Replies to both Śaṅkara and Rāmānuja by rejecting non-dualism altogether. Insists on five eternal real differences—between God, souls, and matter, and among souls and things—defending real difference as the basis of genuine worship.",
        repliesTo: [
          {
            id: "world-ramanuja",
            note: "Pushes beyond qualified non-dualism to assert absolute ontological distinction between God and souls.",
          },
          {
            id: "world-shankara",
            note: "Refutes Advaita monism as indistinguishable from Buddhist emptiness.",
            cross: true,
          },
        ],
      },
      {
        id: "world-gangesha",
        title: "Tattvacintāmaṇi (Navya-Nyāya / New Logic)",
        author: "Gaṅgeśa Upādhyāya",
        year: "14th c. AD",
        era: "medieval-systems",
        tradition: "india",
        tagline: "Refines Nyāya into an ultra-precise formal 'New Logic' of relations and definition.",
        summary:
          "Answers centuries of Buddhist and Vedāntic logical attacks by transforming classical Nyāya into Navya-Nyāya ('New Logic')—developing a technical vocabulary of delimitors, invariable concomitance, and error-free definition.",
        repliesTo: [
          {
            id: "world-dignaga-dharmakirti",
            note: "Counter-attacks Buddhist logical critiques with hyper-precise formal analysis of inference and perception.",
            cross: false,
          },
          {
            id: "world-classical-indian",
            note: "Overhauls Gautama's ancient Nyāya into a systematic formal epistemology.",
            cross: true,
          },
        ],
      },
      {
        id: "world-vivekananda-gandhi",
        title: "Modern Vedānta, Integral Yoga & Satyāgraha",
        author: "Vivekananda, Sri Aurobindo & M.K. Gandhi",
        year: "1893 – 1948",
        era: "modern-crossings",
        tradition: "india",
        tagline: "Reworks Vedānta, evolution, and active non-violence to answer Western colonialism.",
        summary:
          "Reimagines classical Indian philosophy for the modern world: Vivekananda presents practical Vedānta globally; Aurobindo integrates Advaita with evolutionary ascent of consciousness; Gandhi turns ahimsā and Gītā-style selfless duty into mass anti-colonial political resistance (satyāgraha).",
        repliesToExternal: ["Western colonialism & Orientalism"],
        repliesTo: [
          {
            id: "world-shankara",
            note: "Vivekananda and Aurobindo reinterpret Advaita Vedānta as socially engaged and world-affirming.",
            cross: false,
          },
          {
            id: "world-gita",
            note: "Gandhi reads the Bhagavad Gītā as an allegory for selfless, non-violent public duty.",
            cross: true,
          },
          {
            id: "world-mahavira",
            note: "Gandhi draws directly on Jain ahimsā and perspectival humility to forge satyāgraha.",
            cross: true,
          },
        ],
      },

      // ================= CHINA (16) =================
      {
        id: "world-i-ching",
        title: "I Ching (Book of Changes)",
        author: "Zhou Dynasty Cosmological Tradition",
        year: "c. 1000 – 500 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Yin and yang in ceaseless cyclical transformation — the shared grammar of Chinese thought.",
        summary:
          "From divination hexagrams to philosophical cosmology, the I Ching models reality as dynamic balance and reversal between complementary polarities (yin and yang). Almost every later Confucian, Daoist, and Neo-Confucian thinker draws on it.",
        repliesTo: [],
      },
      {
        id: "world-confucius",
        title: "Analects (論語)",
        author: "Confucius (Kongzi)",
        year: "c. 500 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Heal political chaos through humaneness (ren), ritual (li), and self-cultivation.",
        summary:
          "Replies to the collapse of Zhou dynasty order and incessant warfare. Rather than coercion, Confucius locates social harmony in moral character (ren), cultured ritual propriety (li), filial piety, and exemplary leadership by the cultivated person (junzi).",
        repliesToExternal: ["Zhou dynasty political collapse"],
        repliesTo: [
          {
            id: "world-i-ching",
            note: "Treasures the Book of Changes as moral wisdom for cultivating harmony with heaven and society.",
          },
        ],
      },
      {
        id: "world-mozi",
        title: "Mozi (墨子 — Impartial Care)",
        author: "Mozi",
        year: "c. 470 – 391 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Care for everyone equally (jian ai), cut wasteful rituals, and judge by benefit — early consequentialism.",
        summary:
          "Replies sharply to Confucian partiality toward family and elaborate aristocratic funerals. Proposes impartial care (jian ai), anti-aggression, frugality, and evaluating all doctrines by their concrete benefit (li) to the common people.",
        repliesTo: [
          {
            id: "world-confucius",
            note: "Attacks Confucian graded love and costly rituals as elitist, proposing impartial consequentialism instead.",
          },
        ],
      },
      {
        id: "world-laozi",
        title: "Daodejing (道德經)",
        author: "Laozi",
        year: "c. 5th – 4th c. BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "When the Dao is lost, people preach virtue — act by wu wei (non-forcing) and return to simplicity.",
        summary:
          "Replies to Confucian moralizing and clever statecraft. When artificial rules and righteousness proliferate, harmony has already broken; the sage aligns with the nameless Dao through effortless action (wu wei), softness, and uncarved simplicity.",
        repliesTo: [
          {
            id: "world-confucius",
            note: "Parodies Confucian ritual and self-conscious moralizing as symptoms of having lost natural Dao.",
          },
          {
            id: "world-i-ching",
            note: "Deepens cyclical reversal—high yields to low, soft overcomes hard—into a way of non-forcing.",
          },
        ],
      },
      {
        id: "world-mencius",
        title: "Mencius (孟子)",
        author: "Mencius (Mengzi)",
        year: "c. 372 – 289 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Human nature is innately good; moral cultivation nurtures four innate sprouts.",
        summary:
          "Defends Confucius against both Mozi's impartialism (which would abolish special filial love) and Yang Zhu's egoism. Argues all humans possess four innate moral 'sprouts' (compassion, shame, deference, discernment) that grow naturally when properly tended.",
        repliesToExternal: ["Yang Zhu (egoism)"],
        repliesTo: [
          {
            id: "world-confucius",
            note: "Grounds Confucius's ethics in an optimistic moral psychology of innate goodness.",
          },
          {
            id: "world-mozi",
            note: "Refutes Mohist impartial care as unnatural erasure of family affection and filial duty.",
          },
        ],
      },
      {
        id: "world-school-of-names",
        title: "Paradoxes ('A White Horse Is Not a Horse')",
        author: "School of Names (Hui Shi & Gongsun Long)",
        year: "c. 350 – 250 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Challenges sloppy language with sharp logical paradoxes on naming and reality.",
        summary:
          "Replies to loose political and moral rhetoric across all Warring States schools. Examines how names (ming) latch onto objects (shi), famously arguing 'a white horse is not a horse' and exploring infinities and relativity.",
        repliesTo: [
          {
            id: "world-mozi",
            note: "Extends Mohist standards of disputation into pure semantic and logical paradoxes.",
          },
          {
            id: "world-confucius",
            note: "Radicalizes the Confucian 'rectification of names' into formal puzzles of reference.",
          },
        ],
      },
      {
        id: "world-zhuangzi",
        title: "Zhuangzi (莊子 — Free and Easy Wandering)",
        author: "Zhuangzi",
        year: "c. 369 – 286 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Every viewpoint is relative — the butterfly dream and effortless mastery.",
        summary:
          "Laughs at Confucians, Mohists, and the School of Names alike for mistaking partial human conventions ('this' vs. 'that') for cosmic truth. Through the butterfly dream and Cook Ding's knife, teaches perspectival freedom and spontaneous harmony with transformation.",
        repliesTo: [
          {
            id: "world-laozi",
            note: "Transforms Laozi's Daoism into playful perspectivism, spontaneity, and spiritual freedom.",
          },
          {
            id: "world-confucius",
            note: "Satirizes Confucian rigid propriety and moral seriousness as cramped human artifice.",
          },
          {
            id: "world-mozi",
            note: "Shows Confucian vs. Mohist 'right and wrong' debates cancel out from a wider perspective.",
          },
          {
            id: "world-school-of-names",
            note: "Engages his friend Hui Shi's logic while showing word-games cannot grasp lived Dao.",
          },
        ],
      },
      {
        id: "world-xunzi",
        title: "Xunzi (荀子 — Human Nature Is Bad)",
        author: "Xunzi",
        year: "c. 310 – 235 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Human nature is selfish and disorderly; ritual and education bend it into goodness.",
        summary:
          "Replies directly to Mencius: left to raw impulse, humans chase appetite and clash. Morality is therefore a deliberate human achievement—like steaming and bending crooked wood—crafted by the sage-kings through ritual, music, and strict education.",
        repliesTo: [
          {
            id: "world-mencius",
            note: "Rejects Mencius's innate goodness, arguing virtue is artificial discipline shaped by ritual.",
          },
        ],
      },
      {
        id: "world-han-feizi",
        title: "Han Feizi (韓非子 — Legalism)",
        author: "Han Feizi",
        year: "c. 280 – 233 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "If humans are selfish, rule by clear law (fa), administrative technique, and reward/punishment.",
        summary:
          "Pushes his teacher Xunzi's realism about human selfishness to a cold political conclusion: moral persuasion cannot govern an empire. Only transparent laws, institutional leverage, and strict rewards and punishments work—the blueprint of the Qin dynasty.",
        repliesTo: [
          {
            id: "world-xunzi",
            note: "Accepts Xunzi's premise that human nature is selfish, but replaces moral ritual with impersonal law and power.",
          },
        ],
      },
      {
        id: "world-dong-zhongshu",
        title: "Luxuriant Dew of the Spring and Autumn Annals",
        author: "Dong Zhongshu",
        year: "c. 179 – 104 BC",
        era: "ancient-foundations",
        tradition: "china",
        tagline: "Replies to Qin Legalism by establishing Confucianism fused with yin–yang cosmology as Han orthodoxy.",
        summary:
          "Following the brutal collapse of Legalist Qin, Dong Zhongshu persuades Emperor Wu of Han to elevate Confucianism as state ideology—weaving human ethics, imperial legitimacy, and cosmic resonance into one yin–yang and Five Phases framework.",
        repliesTo: [
          {
            id: "world-han-feizi",
            note: "Rejects harsh Qin Legalist coercion in favor of moral governance backed by cosmic resonance.",
          },
          {
            id: "world-confucius",
            note: "Elevates Confucius's teachings into Han imperial state orthodoxy.",
          },
          {
            id: "world-i-ching",
            note: "Fuses Confucian ethics with yin–yang and Five Phases correlative cosmology.",
          },
        ],
      },
      {
        id: "world-xuanxue",
        title: "Xuanxue ('Neo-Daoism' — Commentary on Laozi & Zhuangzi)",
        author: "Wang Bi & Guo Xiang",
        year: "3rd – 4th c. AD",
        era: "classical-synthesis",
        tradition: "china",
        tagline: "Reinterprets Laozi and Zhuangzi metaphysically through 'non-being' (wu) and self-transformation.",
        summary:
          "After the fall of the Han dynasty, Xuanxue ('Dark Learning') thinkers pivot from Han cosmological portents to pure ontology: Wang Bi grounds all beings in original non-being (wu), while Guo Xiang argues things self-transform spontaneously without a creator.",
        repliesTo: [
          {
            id: "world-laozi",
            note: "Wang Bi turns the Daodejing into a rigorous ontology of non-being (wu) as the root of all things.",
            cross: false,
          },
          {
            id: "world-zhuangzi",
            note: "Guo Xiang's commentary reshapes Zhuangzi around spontaneous self-transformation (duhua).",
            cross: false,
          },
          {
            id: "world-i-ching",
            note: "Wang Bi strips Han omen-lore from the I Ching to read it philosophically.",
            cross: true,
          },
        ],
      },
      {
        id: "world-chinese-buddhism",
        title: "Tiantai, Huayan & Chan (Platform Sutra)",
        author: "Zhiyi, Fazang & Huineng",
        year: "6th – 8th c. AD",
        era: "classical-synthesis",
        universalEra: "early-medieval",
        tradition: "china",
        tagline: "Sinifies Indian Buddhism via Daoist sensibilities — mutual containment and sudden awakening.",
        summary:
          "Transforms Indian Madhyamaka and Yogācāra into uniquely Chinese schools: Tiantai unifies the Three Truths; Huayan teaches the Indra's Net interpenetration of all phenomena; Chan (Huineng's Platform Sutra) cuts through scripture toward direct, sudden awakening.",
        repliesTo: [
          {
            id: "world-nagarjuna",
            note: "Reinterprets Madhyamaka emptiness positively as the mutual interpenetration of all things.",
          },
          {
            id: "world-vasubandhu",
            note: "Synthesizes Yogācāra mind-only with universal Buddha-nature.",
          },
          {
            id: "world-xuanxue",
            note: "Borrows Xuanxue concepts of non-being, principle, and spontaneity to translate Buddhist emptiness.",
          },
          {
            id: "world-zhuangzi",
            note: "Chan absorbs Zhuangzi's iconoclasm, paradox, and natural everyday spontaneity.",
            cross: true,
          },
        ],
      },
      {
        id: "world-zhu-xi",
        title: "Neo-Confucian Synthesis (Principle & Qi)",
        author: "Zhu Xi (朱熹)",
        year: "1130 – 1200",
        era: "medieval-systems",
        tradition: "china",
        tagline: "Absorbs Buddhism and Daoism into Confucianism: reality is li (principle) and qi (vital energy).",
        summary:
          "Answers centuries of Buddhist and Daoist metaphysical dominance by constructing a comprehensive Confucian ontology of principle (li) and material force (qi), reached by 'investigating things' (gewu). Became examination orthodoxy in China (1313–1905) and Korea, and official learning in Tokugawa Japan.",
        repliesTo: [
          {
            id: "world-chinese-buddhism",
            note: "Critiques Buddhist emptiness as world-denying while silently absorbing its metaphysics of mind and principle.",
            cross: false,
          },
          {
            id: "world-mencius",
            note: "Elevates the Four Books (including Mencius) as the core curriculum of Confucian self-cultivation.",
            cross: true,
          },
          {
            id: "world-i-ching",
            note: "Builds the Supreme Ultimate (Taiji) cosmology on the Book of Changes.",
            cross: true,
          },
        ],
      },
      {
        id: "world-wang-yangming",
        title: "Instructions for Practical Living (Unity of Knowledge & Action)",
        author: "Wang Yangming (王陽明)",
        year: "1472 – 1529",
        era: "early-modern-critics",
        universalEra: "renaissance-reformation",
        tradition: "china",
        tagline: "Mind is principle (心即理); true knowledge and moral action are inseparable (知行合一).",
        summary:
          "Replies to Zhu Xi's scholarly 'investigation of external things.' After failing to gain enlightenment by staring at bamboo, Wang declares that principle resides inside the innate moral mind (liangzhi)—knowing the good truly means acting on it immediately.",
        repliesTo: [
          {
            id: "world-zhu-xi",
            note: "Rejects Zhu Xi's externalist 'investigation of things' in favor of the mind as principle and unity of knowledge and action.",
            cross: false,
          },
        ],
      },
      {
        id: "world-dai-zhen",
        title: "Evidential Inquiry into the Meaning of Mencius",
        author: "Dai Zhen (戴震)",
        year: "1777",
        era: "early-modern-critics",
        tradition: "china",
        tagline: "Neo-Confucian 'principle' became an ideological weapon to crush natural human desires.",
        summary:
          "Replies sharply to Song-Ming Neo-Confucianism from philological rigor. Argues that Zhu Xi split 'heavenly principle' from 'human desire' under covert Buddhist influence—turning abstract 'principle' into a tool by which the powerful oppress the weak.",
        repliesTo: [
          {
            id: "world-zhu-xi",
            note: "Exposes Zhu Xi's principle/desire dualism as covertly Buddhist and socially oppressive.",
            cross: false,
          },
          {
            id: "world-wang-yangming",
            note: "Critiques intuitive 'mind-learning' for lacking empirical philological grounding.",
          },
        ],
      },
      {
        id: "world-mou-zongsan",
        title: "Phenomenon and Thing-in-Itself (New Confucianism)",
        author: "Mou Zongsan (牟宗三)",
        year: "1975",
        era: "modern-crossings",
        tradition: "china",
        tagline: "Answers Kant from Confucianism: moral intellectual intuition grants access to the noumenal.",
        summary:
          "Engages Kant's Critique of Pure Reason from within the Confucian-Buddhist tradition. Argues that while Kant rightly denied intellectual intuition to theoretical reason, Wang Yangming's moral mind demonstrates that humans possess practical intellectual intuition.",
        repliesToExternal: ["Immanuel Kant (Western Philosophy)"],
        repliesTo: [
          {
            id: "world-wang-yangming",
            note: "Draws on Wang Yangming's innate moral knowing (liangzhi) to answer Kant's limit on noumenal knowledge.",
            cross: false,
          },
          {
            id: "world-zhu-xi",
            note: "Reassesses Zhu Xi as a secondary orthodox branch relative to Mencius–Wang Yangming moral subjectivity.",
            cross: true,
          },
        ],
      },

      // ================= JAPAN (11) =================
      {
        id: "world-kukai",
        title: "Attaining Enlightenment in This Very Existence (即身成仏)",
        author: "Kūkai (Shingon Buddhism)",
        year: "c. 817",
        era: "classical-synthesis",
        universalEra: "early-medieval",
        tradition: "japan",
        tagline: "Systematizes Chinese esoteric Buddhism: awakening is possible in this very body, here and now.",
        summary:
          "Synthesizes Tang Chinese esoteric Buddhism (Mikkyō) in Japan. Rejects the view that enlightenment takes countless lifetimes, teaching that the cosmic Buddha Mahāvairocana pervades all sound, ritual, and matter—making liberation realizable in this very body.",
        repliesTo: [
          {
            id: "world-chinese-buddhism",
            note: "Systematizes Tang esoteric Buddhism beyond exoteric Tiantai/Huayan scholasticism.",
          },
        ],
      },
      {
        id: "world-honen-shinran",
        title: "Pure Land & Tannishō (Other-Power / Tariki)",
        author: "Hōnen & Shinran",
        year: "1175 – 1262",
        era: "medieval-systems",
        tradition: "japan",
        tagline: "Salvation through Amida's vow (tariki), not elite monastic self-effort; 'even more so the wicked'.",
        summary:
          "Replies to aristocratic, effort-heavy Tendai and Shingon monasticism in an age of crisis. Hōnen opens salvation to everyone through trusting recitation (nembutsu), and his disciple Shinran radicalizes grace: 'If even good people are saved, how much more the wicked!'",
        repliesTo: [
          {
            id: "world-kukai",
            note: "Replaces elite monastic ritual mastery with democratic trust in Amida's Other-Power (tariki).",
            cross: false,
          },
          {
            id: "world-chinese-buddhism",
            note: "Builds on Chinese Pure Land practice while stripping away self-power merit.",
            cross: true,
          },
        ],
      },
      {
        id: "world-dogen",
        title: "Shōbōgenzō (『正法眼蔵』 — Practice Is Enlightenment)",
        author: "Dōgen",
        year: "1231 – 1253",
        era: "medieval-systems",
        tradition: "japan",
        tagline: "Practice is not a means to an end — sitting itself is enlightenment (修証一等); being is time (有時).",
        summary:
          "Resolves the paradox of 'if we already have Buddha-nature, why practice?' by dismantling the means–end split: practice and awakening are one (shushō-ittō). In his masterwork Shōbōgenzō, Dōgen articulates 'being-time' (uji) in luminous philosophical Japanese.",
        repliesTo: [
          {
            id: "world-chinese-buddhism",
            note: "Transmits Song Chan (Sōtō Zen) while rejecting gradualist or instrumental views of awakening.",
            cross: false,
          },
        ],
      },
      {
        id: "world-hayashi-razan",
        title: "Tokugawa Zhu Xi Orthodoxy",
        author: "Hayashi Razan",
        year: "1607 – 1657",
        era: "early-modern-critics",
        tradition: "japan",
        tagline: "Establishes Zhu Xi's Neo-Confucianism as the official moral order of the Tokugawa shogunate.",
        summary:
          "Separates Confucianism from Zen monastery scholarship and installs Zhu Xi's hierarchical metaphysics of principle (li) and social duty as the ideological backbone of Tokugawa samurai governance.",
        repliesTo: [
          {
            id: "world-zhu-xi",
            note: "Adapts Song Neo-Confucianism into the official state philosophy of Tokugawa Japan.",
            cross: false,
          },
        ],
      },
      {
        id: "world-jinsai-sorai",
        title: "Ancient Learning (Kogaku) — The Way as Human Institutions",
        author: "Itō Jinsai & Ogyū Sorai",
        year: "1662 – 1728",
        era: "early-modern-critics",
        tradition: "japan",
        tagline: "Return past Zhu Xi to the original classics; Sorai treats the Way as crafted political institutions.",
        summary:
          "Replies to Hayashi Razan and Zhu Xi's Buddhist-tinged metaphysics by returning philologically to Confucius's own texts. Sorai takes the decisive step of treating the Way not as eternal natural law, but as historical rites, music, and institutions invented by the ancient sage-kings.",
        repliesTo: [
          {
            id: "world-hayashi-razan",
            note: "Dismantles official Tokugawa Zhu Xi orthodoxy as a speculative distortion of the classics.",
          },
          {
            id: "world-zhu-xi",
            note: "Rejects Zhu Xi's static 'principle' in favor of living human reality and political craft.",
            cross: true,
          },
          {
            id: "world-confucius",
            note: "Recovers the Analects directly beneath centuries of Song commentary.",
            cross: true,
          },
        ],
      },
      {
        id: "world-norinaga",
        title: "Kokugaku (Kojikiden & Mono no Aware)",
        author: "Motoori Norinaga",
        year: "1763 – 1798",
        era: "early-modern-critics",
        tradition: "japan",
        tagline: "Rejects imported Chinese rationalism (漢意) to recover native sensitivity — mono no aware.",
        summary:
          "Replies to Chinese learning as a whole—Confucian moralizing and Neo-Confucian 'Chinese mind' (karagokoro)—by turning to Japan's own classics (the Kojiki and The Tale of Genji). Celebrates mono no aware, the poignant emotional receptivity to fleeting things.",
        repliesTo: [
          {
            id: "world-jinsai-sorai",
            note: "Adopts Sorai's philological method against Neo-Confucianism, then turns it against Chinese classics themselves.",
          },
          {
            id: "world-zhu-xi",
            note: "Condemns Neo-Confucian rationalism as artificial 'Chinese-mindedness' imposed on human feeling.",
            cross: true,
          },
        ],
      },
      {
        id: "world-nishida",
        title: "An Inquiry into the Good (『善の研究』) & Logic of Basho",
        author: "Nishida Kitarō",
        year: "1911 – 1945",
        era: "modern-crossings",
        tradition: "japan",
        tagline: "Pure experience prior to subject and object, rooted in the 'place of absolute nothingness'.",
        summary:
          "Founder of the Kyoto School. Answers German Idealism, William James, and Zen practice by starting from 'pure experience' before any split between knower and known—later developing the logic of place (basho) grounded in absolute nothingness (zettai mu).",
        repliesToExternal: ["William James", "German Idealism", "Zen practice"],
        repliesTo: [
          {
            id: "world-dogen",
            note: "Draws on Zen non-duality and Dōgen's lived practice to overcome Western subject–object dualism.",
            cross: false,
          },
          {
            id: "world-chinese-buddhism",
            note: "Absorbs Huayan interpenetration and Chan directness into modern philosophical logic.",
            cross: true,
          },
        ],
      },
      {
        id: "world-tanabe",
        title: "Philosophy as Metanoetics (『懺悔道としての哲学』)",
        author: "Tanabe Hajime",
        year: "1946",
        era: "modern-crossings",
        tradition: "japan",
        tagline: "Replies to Nishida after WWII: reason breaks open into 'philosophy as repentance' (zangedō).",
        summary:
          "Replies deeply to his teacher Nishida Kitarō in the wake of Japan's wartime catastrophe. Critiques Nishida's contemplative 'logic of place' as too static and builds 'metanoetics'—philosophy born from reason's self-shattering and grace (Other-Power / tariki).",
        repliesTo: [
          {
            id: "world-nishida",
            note: "Critiques Nishida's intuitive 'logic of place' in favor of historical mediation and repentance.",
          },
          {
            id: "world-honen-shinran",
            note: "Draws explicitly on Shinran's tariki (Other-Power) to transform modern philosophy after wartime failure.",
            cross: true,
          },
        ],
      },
      {
        id: "world-watsuji",
        title: "Climate and Culture (『風土』) & Ethics (『倫理学』)",
        author: "Watsuji Tetsurō",
        year: "1935 – 1949",
        era: "modern-crossings",
        tradition: "japan",
        tagline: "Replies to Heidegger: humans exist 'between' each other (aidagara) in shared climate and space.",
        summary:
          "Replies directly to Heidegger's Being and Time: Heidegger focused overwhelmingly on solitary individual temporality while neglecting spatiality and human relationality. Watsuji defines the human (ningen) as 'betweenness' (aidagara) shaped by climate and lived community.",
        repliesToExternal: ["Martin Heidegger (Western Philosophy)"],
        repliesTo: [
          {
            id: "world-nishida",
            note: "Shares Kyoto School engagement with European phenomenology while emphasizing spatial ethics and culture.",
          },
        ],
      },
      {
        id: "world-nishitani",
        title: "Religion and Nothingness (『宗教とは何か』)",
        author: "Nishitani Keiji",
        year: "1961",
        era: "modern-crossings",
        tradition: "japan",
        tagline: "Studied under Heidegger and answers Nietzsche's nihilism through Zen emptiness (śūnyatā).",
        summary:
          "Replies to both his teacher Heidegger and Nietzsche's diagnosis of European nihilism. Argues that Western modernity gets stuck in the abyss of relative nothingness (nihility), which can only be overcome by passing through into Buddhist emptiness (śūnyatā)—affirming things right where they stand.",
        repliesToExternal: ["Martin Heidegger & Friedrich Nietzsche (Western Philosophy)"],
        repliesTo: [
          {
            id: "world-nishida",
            note: "Carries forward Nishida's absolute nothingness into direct dialogue with European existential nihilism.",
          },
          {
            id: "world-dogen",
            note: "Draws on Dōgen's dropping off body-and-mind to answer Western nihilism.",
            cross: true,
          },
        ],
      },
      {
        id: "world-maruyama",
        title: "Studies in the Intellectual History of Tokugawa Japan",
        author: "Maruyama Masao (丸山眞男)",
        year: "1940 – 1952",
        era: "modern-crossings",
        tradition: "japan",
        tagline: "Reads Ogyū Sorai against Zhu Xi as the birth of modern political consciousness in Japan.",
        summary:
          "Links the Japanese philosophical genealogy directly to modern political science. Shows how Ogyū Sorai's separation of political 'invention' (sakui) from Zhu Xi's natural order cracked open Tokugawa orthodoxy—paralleling Europe's early modern break toward Hobbes and Weber.",
        repliesToExternal: ["Max Weber & Thomas Hobbes (Political Science)"],
        repliesTo: [
          {
            id: "world-jinsai-sorai",
            note: "Identifies Sorai's shift from natural order to political artifice as the seed of Japanese modernity.",
            cross: false,
          },
          {
            id: "world-hayashi-razan",
            note: "Traces the intellectual disintegration of Tokugawa Zhu Xi orthodoxy.",
            cross: true,
          },
        ],
      },

      // ================= ISLAMIC & PERSIAN (5) =================
      {
        id: "world-suhrawardi",
        title: "The Philosophy of Illumination (Ḥikmat al-Ishrāq)",
        author: "Shihāb al-Dīn al-Suhrawardī",
        year: "1186",
        era: "medieval-systems",
        tradition: "islamic-persian",
        tagline: "Reality is degrees of Light; true knowledge comes by direct presence, not Aristotelian definitions.",
        summary:
          "Replies to Avicenna's Peripatetic Aristotelianism. Replaces abstract essence-and-substance definitions with a metaphysics of Light (nūr) and 'knowledge by presence' (al-'ilm al-ḥuḍūrī), uniting Greek wisdom with ancient Persian light symbolism.",
        repliesToExternal: ["Avicenna (Western Philosophy)", "Ancient Persian wisdom"],
        repliesTo: [],
      },
      {
        id: "world-ibn-arabi",
        title: "Bezels of Wisdom & The Unity of Being (Waḥdat al-Wujūd)",
        author: "Ibn 'Arabī",
        year: "1229",
        era: "medieval-systems",
        tradition: "islamic-persian",
        tagline: "The Unity of Being: all creatures are self-disclosures (theophanies) of the one Real.",
        summary:
          "Synthesizes Sufi mystical insight with philosophical rigor into the doctrine of waḥdat al-wujūd (Unity of Being). Everything in the cosmos is a mirror reflecting divine names—transcending both dry scholasticism and sheer world-denial.",
        repliesToExternal: ["Al-Ghazali (Western Philosophy)", "Sufi mysticism"],
        repliesTo: [],
      },
      {
        id: "world-ibn-khaldun",
        title: "Muqaddimah (Prolegomena to History)",
        author: "Ibn Khaldūn",
        year: "1377",
        era: "medieval-systems",
        tradition: "islamic-persian",
        tagline: "Group solidarity (asabiyyah) drives the cyclical rise and fall of dynasties — founding sociology.",
        summary:
          "Replies to idealized philosophical histories and mirrors-for-princes by founding a new science of human civilization ('ilm al-'umrān). Explains historical change through material geography, economic surplus, and the rise and decay of tribal solidarity (asabiyyah).",
        repliesToExternal: ["Averroes & Aristotelian idealized histories (Western Philosophy)"],
        repliesTo: [],
      },
      {
        id: "world-mulla-sadra",
        title: "The Four Journeys (Substantial Motion)",
        author: "Mullā Ṣadrā",
        year: "c. 1628",
        era: "early-modern-critics",
        tradition: "islamic-persian",
        tagline: "Synthesizes Avicenna, Suhrawardī, and Ibn 'Arabī: existence precedes essence and is in constant motion.",
        summary:
          "Builds Transcendent Theosophy (al-ḥikma al-muta'āliya) by uniting Peripatetic logic, Illuminationism, and Ibn 'Arabī's mysticism. Reverses essentialism by arguing existence is primary (aṣālat al-wujūd) and undergoes continuous 'substantial motion' (al-ḥaraka al-jawhariyya).",
        repliesToExternal: ["Avicenna (Western Philosophy)"],
        repliesTo: [
          {
            id: "world-suhrawardi",
            note: "Inverts Suhrawardī's primacy of essence/quiddity into the primacy and dynamism of existence.",
            cross: false,
          },
          {
            id: "world-ibn-arabi",
            note: "Translates Ibn 'Arabī's mystical Unity of Being into rigorous philosophical demonstration.",
            cross: false,
          },
        ],
      },
      {
        id: "world-iqbal",
        title: "The Reconstruction of Religious Thought in Islam",
        author: "Muhammad Iqbal",
        year: "1930",
        era: "modern-crossings",
        tradition: "islamic-persian",
        tagline: "Answers Nietzsche, Bergson, and Islamic stagnation with a dynamic, creative self (khudi).",
        summary:
          "Engages modern physics, Bergson's creative duration, and Nietzsche's critique of passivity alongside classical Islamic thought. Calls for reconstructing Islamic philosophy around an active, self-affirming human ego (khudi) participating in an open, unfinished universe.",
        repliesToExternal: ["Friedrich Nietzsche & Henri Bergson (Western Philosophy)"],
        repliesTo: [
          {
            id: "world-mulla-sadra",
            note: "Continues dynamic process metaphysics of becoming against static medieval scholasticism.",
            cross: false,
          },
          {
            id: "world-ibn-arabi",
            note: "Challenges quietist pantheistic readings of waḥdat al-wujūd with an active, personal self.",
            cross: true,
          },
        ],
      },

      // ================= AFRICA (3) =================
      {
        id: "world-zera-yacob",
        title: "Hatata (Inquiry)",
        author: "Zera Yacob",
        year: "1667",
        era: "early-modern-critics",
        tradition: "africa",
        tagline: "An Ethiopian rationalist contemporary with Descartes: test every religious dogma by natural reason.",
        summary:
          "Shaped by two years hiding in a cave during religious persecution, the Hatata rejects blind appeal to authority across Christian, Islamic, and Jewish disputes alike. Insists that God implanted natural reason equally in all humans—male and female—as the sole test of truth and justice.",
        repliesToExternal: ["Sectarian religious dogmatism"],
        repliesTo: [],
      },
      {
        id: "world-ubuntu-tempels",
        title: "Bantu Philosophy & Ubuntu Ethic",
        author: "Placide Tempels & Ubuntu Tradition",
        year: "1945",
        era: "modern-crossings",
        tradition: "africa",
        tagline: "'A person is a person through other persons' — communal ontology and vital force.",
        summary:
          "Articulates the communal African philosophical outlook known as Ubuntu ('umuntu ngumuntu ngabantu') alongside Tempels's Bantu Philosophy (1945), framing reality through relational vital force and shared personhood—later termed 'ethnophilosophy.'",
        repliesToExternal: ["Western colonial views of Africa"],
        repliesTo: [],
      },
      {
        id: "world-hountondji-wiredu",
        title: "African Philosophy: Myth and Reality & Conceptual Decolonization",
        author: "Paulin Hountondji & Kwasi Wiredu",
        year: "1976 – 1996",
        era: "modern-crossings",
        tradition: "africa",
        tagline: "Replies to ethnophilosophy: African philosophy must be critical debate by individual thinkers.",
        summary:
          "Critiques Tempels and collective 'ethnophilosophy' for reducing African thought to anonymous, unchanging folk belief. Hountondji champions explicit, critical, written philosophical argument, while Wiredu pursues 'conceptual decolonization' across Akan and English thought.",
        repliesTo: [
          {
            id: "world-ubuntu-tempels",
            note: "Rejects anonymous collective 'ethnophilosophy' in favor of rigorous individual critical inquiry.",
          },
        ],
      },
      {
        id: "world-mariategui",
        title: "Seven Interpretive Essays on Peruvian Reality",
        author: "José Carlos Mariátegui",
        year: "1928",
        era: "modern-crossings",
        tradition: "americas",
        tagline: "Socialism in Peru must be 'heroic creation', built on the Indigenous commune.",
        summary:
          "The Peruvian journalist argued that Peru's problem was the land and the Indian: colonial landlordism had crushed the communal ayllu of Andean peoples, which could become the basis of a socialism that was 'neither copy nor imitation'. His essays adapted Marxism to Latin American conditions, against both European orthodoxy and liberal modernizers, and are read as the starting point of Latin American critical thought.",
        repliesTo: [],
        repliesToExternal: ["Marx and Sorel; the Andean ayllu and the indigenista movement"],
      },
      {
        id: "world-negritude",
        title: "Notebook of a Return to the Native Land and the Négritude Movement",
        author: "Aimé Césaire & Léopold Sédar Senghor",
        year: "1939 / 1948",
        era: "modern-crossings",
        tradition: "africa",
        tagline: "Reclaiming Blackness as a culture and a value against colonial contempt.",
        summary:
          "Students in Paris in the 1930s, the Martinican Césaire and the Senegalese Senghor coined 'négritude' to affirm African and Caribbean cultures against French assimilation. Césaire's long poem (1939) and Senghor's anthology of Black poetry in French (1948), prefaced by Sartre's 'Black Orpheus', made it a movement. Senghor became Senegal's first president; Césaire's Discourse on Colonialism (1950) shaped Fanon, who later criticized négritude's essentialism.",
        repliesTo: [
          { id: "world-ubuntu-tempels", note: "Both affirm an African philosophy and culture that colonial thought denied." },
        ],
      },
      {
        id: "world-ambedkar-buddha",
        title: "The Buddha and His Dhamma",
        author: "B. R. Ambedkar",
        year: "1956",
        era: "modern-crossings",
        tradition: "india",
        tagline: "Buddhism reinterpreted as a social philosophy of equality, and a mass conversion out of caste.",
        summary:
          "The Dalit leader who chaired the drafting of India's constitution concluded that Hinduism could not be reformed from within. On 14 October 1956 in Nagpur he and several hundred thousand followers converted to Buddhism. His last book, published after his death, reread the Buddha as a rational social reformer whose dhamma was about justice and the abolition of caste, setting aside karma and rebirth as traditionally taught. His 'Navayāna' Buddhism has millions of followers.",
        repliesTo: [
          { id: "world-buddha", note: "Reinterprets the Buddha's teaching as a social gospel of equality." },
          { id: "world-vivekananda-gandhi", note: "Rejects Gandhi's defence of a reformed caste order." },
          { id: "world-gita", note: "Reads the Gītā as a defence of caste duty, which he opposes." },
        ],
      },
      {
        id: "world-qutb",
        title: "Milestones (Maʿālim fī al-Ṭarīq)",
        author: "Sayyid Qutb",
        year: "1964",
        era: "modern-crossings",
        tradition: "islamic-persian",
        tagline: "Modern societies, Muslim ones included, live in jāhiliyya; sovereignty belongs to God alone.",
        summary:
          "Written largely in Nasser's prisons, Qutb's manifesto declared that every existing society, including nominally Muslim ones, had returned to pre-Islamic ignorance (jāhiliyya) by putting human rule in place of God's sovereignty (ḥākimiyya), and called for a vanguard to restore Islam. Qutb was hanged in 1966. The book became the most influential text of radical Islamism, read by the founders of al-Qaeda.",
        repliesTo: [
          { id: "world-iqbal", note: "Rejects Iqbal's modernist reconstruction for a return to divine sovereignty." },
          { id: "world-ibn-khaldun", note: "Answers the cycle of decline with a call to revolutionary renewal." },
        ],
        repliesToExternal: ["Abul A'la Maududi's political theology"],
      },
      {
        id: "world-nyerere",
        title: "Ujamaa and the Arusha Declaration",
        author: "Julius Nyerere",
        year: "1962 / 1967",
        era: "modern-crossings",
        tradition: "africa",
        tagline: "African socialism built on the extended family, self-reliance and the village.",
        summary:
          "Tanzania's first president argued that socialism was an attitude of mind rooted in the traditional African family (ujamaa, 'familyhood'), not a European import. The Arusha Declaration (1967) nationalized banks and major industries and called for self-reliance; villagization followed, often by force, and the economy faltered. His ideas shaped African socialism and Pan-Africanism, and he stepped down voluntarily in 1985.",
        repliesTo: [
          { id: "world-ubuntu-tempels", note: "Grounds politics in the communal ethic that ubuntu names." },
          { id: "world-negritude", note: "Shares Senghor's search for an African socialism." },
        ],
      },
      {
        id: "world-freire",
        title: "Pedagogy of the Oppressed",
        author: "Paulo Freire",
        year: "1968",
        era: "modern-crossings",
        tradition: "americas",
        tagline: "Education as liberation: not depositing facts but naming the world together.",
        summary:
          "Freire, who had taught peasants in northeast Brazil to read in weeks by starting from words of their own lives, wrote in exile after the 1964 coup. He rejected 'banking' education, in which teachers deposit knowledge in passive students, for dialogue that raises critical consciousness (conscientização) of oppression. One of the most cited books in the social sciences, it shaped adult literacy campaigns, liberation theology and critical pedagogy worldwide.",
        repliesTo: [
          { id: "world-mariategui", note: "Continues the Latin American search for a liberation grounded in the people's own experience." },
        ],
        repliesToExternal: ["Hegel's master–slave dialectic, Marx and Fanon"],
      },
      {
        id: "world-shariati",
        title: "Return to the Self and Red Shiʿism",
        author: "Ali Shariati",
        year: "1969 – 1977",
        era: "modern-crossings",
        tradition: "islamic-persian",
        tagline: "Shiʿism as a religion of revolt against tyranny, not of clerical quietism.",
        summary:
          "Trained in Paris, where he translated Fanon and met Third World thinkers, Shariati lectured to packed halls in Tehran's Hosseiniyeh Ershad. He contrasted the revolutionary 'Red Shiʿism' of the martyr Husayn with the 'Black Shiʿism' of the Safavid state and the clergy, and called on intellectuals to return to their own culture. He died in 1977; his ideas mobilized the young generation of the 1979 revolution, which then took a clerical form he had opposed.",
        repliesTo: [
          { id: "world-iqbal", note: "Wrote on Iqbal as a model of Muslim self-renewal." },
          { id: "world-qutb", kind: "parallel", note: "A Shiʿite, leftist counterpart to Qutb's Islamic revolution." },
        ],
      },
      {
        id: "world-dussel",
        title: "Philosophy of Liberation",
        author: "Enrique Dussel",
        year: "1977",
        era: "modern-crossings",
        tradition: "americas",
        tagline: "Before 'I think' came 'I conquer': philosophy from the underside of modernity.",
        summary:
          "The Argentine philosopher, exiled to Mexico after a bomb attack in 1973, argued that European modernity began in 1492 with the conquest of the Americas, so that Descartes's ego cogito was preceded by an ego conquiro. Philosophy must start from the 'exteriority' of the excluded victim, the poor and colonized. Drawing on Levinas and Marx, he became a founder of decolonial thought.",
        repliesTo: [
          { id: "world-freire", note: "Shares Freire's starting point in the oppressed." },
          { id: "world-mariategui", note: "Continues the Latin American tradition of critical thought." },
        ],
        repliesToExternal: ["Emmanuel Levinas's ethics of the Other"],
      },
      {
        id: "world-li-zehou",
        title: "Critique of Critical Philosophy and The Path of Beauty",
        author: "Li Zehou (李泽厚)",
        year: "1979 / 1981",
        era: "modern-crossings",
        tradition: "china",
        tagline: "Reason 'sediments' from practice: Kant and Marx read through Confucian culture.",
        summary:
          "Li Zehou's study of Kant, published as China reopened after the Cultural Revolution, argued that the forms of human understanding are 'sedimented' over history from collective practice, joining Kant's subject to Marx's labour. The Path of Beauty traced Chinese aesthetics as an expression of this culture-psychological formation. He was the leading thinker of the 1980s 'culture fever', went into exile in the US after 1989, and proposed a revived 'Confucianism of emotion'.",
        repliesTo: [
          { id: "world-mou-zongsan", note: "Offers a materialist reading of Kant and Confucianism against Mou's idealist one." },
          { id: "world-confucius", note: "Reads Confucian ritual as the sedimented psychology of Chinese culture." },
        ],
      },
      {
        id: "world-spivak",
        title: "Can the Subaltern Speak?",
        author: "Gayatri Chakravorty Spivak",
        year: "1988",
        era: "modern-crossings",
        tradition: "india",
        tagline: "Those silenced by colonialism and patriarchy cannot be heard through those who speak for them.",
        summary:
          "Taking the debate over widow-burning (sati) in colonial India, Spivak showed that the woman herself was spoken for both by British reformers ('white men saving brown women from brown men') and by Indian traditionalists, and asked whether the subaltern could represent herself at all. The essay, by the translator of Derrida's Of Grammatology, became a founding text of postcolonial theory, alongside the Subaltern Studies historians.",
        repliesTo: [
          { id: "world-vivekananda-gandhi", note: "Questions the nationalist recovery of an authentic Indian voice." },
          { id: "world-ambedkar-buddha", note: "Like Ambedkar, attends to those whom elite nationalism excluded." },
        ],
        repliesToExternal: ["Ranajit Guha and the Subaltern Studies collective (1982 –)"],
      },
      {
        id: "world-soroush",
        title: "The Theoretical Contraction and Expansion of Sharia",
        author: "Abdolkarim Soroush",
        year: "1990",
        era: "later",
        tradition: "islamic-persian",
        tagline: "Religion is eternal, but our knowledge of religion is human and historical.",
        summary:
          "Soroush, once a figure of the Islamic Republic's cultural revolution, argued that religion itself must be distinguished from religious knowledge, which grows and changes with human science and philosophy. No interpretation, including the clergy's, can claim final authority. His essays became the intellectual basis of Iran's reformist movement of the 1990s and of debates on Islam and democracy; he left Iran in 2000.",
        repliesTo: [
          { id: "world-shariati", note: "Criticizes Shariati's ideologization of religion." },
          { id: "world-mulla-sadra", note: "Draws on the Persian philosophical tradition and on Rumi." },
        ],
        repliesToExternal: ["Karl Popper's philosophy of science"],
      },
      {
        id: "world-quijano",
        title: "Coloniality of Power, Eurocentrism and Latin America",
        author: "Aníbal Quijano (with Walter Mignolo)",
        year: "1992 / 2000",
        era: "later",
        tradition: "americas",
        tagline: "Colonialism ended; coloniality, the racial ranking of the world, did not.",
        summary:
          "The Peruvian sociologist argued that the conquest of America created a global order based on the classification of humanity by race, joined to capitalism and Eurocentric knowledge, which outlived formal colonialism as the 'coloniality of power'. With Mignolo, Lugones and others he founded the 'decolonial' school, whose calls to decolonize knowledge spread through universities worldwide.",
        repliesTo: [
          { id: "world-dussel", note: "Builds on Dussel's account of modernity beginning in 1492." },
          { id: "world-mariategui", note: "Continues Mariátegui's analysis of race and land in Peru." },
        ],
      },
      {
        id: "world-mbembe",
        title: "On the Postcolony and Necropolitics",
        author: "Achille Mbembe",
        year: "2001 / 2003",
        era: "later",
        tradition: "africa",
        tagline: "Postcolonial power rules through excess and the right to decide who may die.",
        summary:
          "The Cameroonian philosopher analysed postcolonial African rule as a 'commandement' in which rulers and ruled share an obscene, carnivalesque intimacy, rather than a simple opposition of domination and resistance. His essay 'Necropolitics' (2003) extended Foucault's biopower: modern sovereignty includes the power to expose populations to death, from the plantation and colony to occupied territories. He is among the most influential African thinkers today.",
        repliesTo: [
          { id: "world-hountondji-wiredu", note: "Moves African philosophy from the debate over ethnophilosophy to the analysis of power." },
          { id: "world-negritude", note: "Rejects nativist answers to colonialism, négritude included." },
        ],
        repliesToExternal: ["Michel Foucault's biopower and Frantz Fanon"],
      },
      {
        id: "world-zhao-tingyang",
        title: "The Tianxia System",
        author: "Zhao Tingyang (赵汀阳)",
        year: "2005",
        era: "later",
        tradition: "china",
        tagline: "All-under-heaven: a world order that includes everyone and has no outside.",
        summary:
          "Zhao argued that the Western system of competing nation-states cannot solve global problems, and revived the Zhou idea of tianxia, 'all under heaven', as a world order based on inclusion and relations rather than enemies. The book launched a large debate in and beyond China; critics saw in it a justification of Chinese hierarchy, supporters a genuine alternative to Westphalian sovereignty.",
        repliesTo: [
          { id: "world-confucius", note: "Draws on Zhou and Confucian ideas of a moral world order." },
          { id: "world-li-zehou", note: "Part of the post-1980s search for a Chinese philosophy of modernity." },
        ],
      },
      {
        id: "world-karatani",
        title: "The Structure of World History",
        author: "Karatani Kōjin (柄谷行人)",
        year: "2010",
        era: "later",
        tradition: "japan",
        tagline: "History read through modes of exchange, not modes of production.",
        summary:
          "Karatani, Japan's best-known critic, reorganized Marx's history around four modes of exchange: reciprocity of the gift, plunder and redistribution by the state, commodity exchange in the market, and a fourth, 'X', which returns to reciprocity at a higher level as in universal religions and a future world republic. Capital, nation and state form an interlocking 'Borromean knot'. He received the Berggruen Prize in 2022.",
        repliesTo: [
          { id: "world-maruyama", note: "Continues Japanese critical theory of the state and modernity." },
          { id: "world-nishida", note: "Rejects the Kyoto School's nationalist philosophy of world history." },
        ],
        repliesToExternal: ["Marx, Kant's perpetual peace and Marcel Mauss's gift"],
      },
    ],
  });
})();

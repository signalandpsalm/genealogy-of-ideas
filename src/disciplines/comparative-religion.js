(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "comparative-religion",
    name: "Comparative Religion",
    shortName: "Religions",
    color: "#ca8a04",
    soft: "#fef9c3",
    subtitle:
      "The Vedas, Pali Canon, Talmud, Qur'an and Hadith, Daozang and Kojiki: how the world's scriptures were fixed into canons, and how people learned to compare them",
    emptyIntro:
      "This tree follows two stories. The first is how traditions turned revelation, recitation and teaching into fixed canons: the Vedas kept by memory, the Pali Canon written down in Sri Lanka, the Mishnah and the two Talmuds, the Uthmanic Qur'an and the Hadith collections, the Daoist canon from Lu Xiujing's catalogue to the Zhengtong Daozang, Japan's Kojiki and Engishiki, and the printed Buddhist canons of China, Korea and Tibet. The second is how people compared religions: Ashoka's edicts, al-Bīrūnī's India, Akbar's debates, Dara Shikoh's Persian Upanishads, Max Müller's 'science of religion', the 1893 Parliament, Otto and Eliade, and the critics who asked whether 'religion' and 'world religions' are Western inventions.",
    storageKeys: {
      books: "ptree_custom_books_v1:comparative-religion",
      progress: "ptree_progress_v1:comparative-religion",
    },
    traditions: [
      { id: "indic", label: "Vedic & Hindu", color: "#ea580c", soft: "#ffedd5" },
      { id: "buddhist", label: "Buddhist & Jain", color: "#ca8a04", soft: "#fef9c3" },
      { id: "abrahamic", label: "Jewish & Christian", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "islamic", label: "Islamic, Bábí & Bahá'í", color: "#15803d", soft: "#dcfce7" },
      { id: "east-asian", label: "Daoist, Shinto & East Asian", color: "#b91c1c", soft: "#fee2e2" },
      { id: "iranian-new", label: "Iranian, Sikh & New Revelations", color: "#7c3aed", soft: "#ede9fe" },
      { id: "comparative", label: "Comparison, Dialogue & the Study of Religion", color: "#475569", soft: "#e2e8f0" },
    ],
    eras: [
      { id: "rel-oral", label: "Oral Scriptures and the Axial Age", period: "c. 1500 – 250 BC", universalEra: "antiquity-roots" },
      { id: "rel-canons", label: "The Great Canons Take Shape", period: "c. 29 BC – AD 600", universalEra: "classical-late" },
      { id: "rel-revelation", label: "Qur'an, Hadith and the Courts of Scripture", period: "c. 610 – 983", universalEra: "early-medieval" },
      { id: "rel-medieval", label: "Codes, Printed Canons and the First Comparers", period: "c. 1030 – 1453", universalEra: "medieval" },
      { id: "rel-encounter", label: "Encounters: Codes, Gurus and Emperors", period: "1565 – 1757", universalEra: "renaissance-reformation" },
      { id: "rel-science", label: "The Science of Religion", period: "1801 – 1893", universalEra: "revolution-idealism" },
      { id: "rel-twentieth", label: "The Sacred, Dialogue and Pluralism", period: "1902 – 1989", universalEra: "twentieth-century" },
      { id: "rel-later", label: "Questioning 'Religion' Itself", period: "1990 – Present", universalEra: "later" },
    ],
    corePath: [
      "rel-vedas",
      "rel-ashoka",
      "rel-pali-canon",
      "rel-mishnah",
      "rel-babylonian-talmud",
      "rel-quran",
      "rel-hadith",
      "rel-biruni",
      "rel-akbar",
      "rel-dara-shikoh",
      "rel-muller",
      "rel-parliament",
      "rel-otto",
      "rel-eliade",
      "rel-asad",
    ],
    books: [
      // ── Oral Scriptures and the Axial Age ──
      {
        id: "rel-vedas",
        title: "The Four Vedas: Saṃhitās and Brāhmaṇas",
        author: "Vedic poets and priestly schools (śākhās)",
        year: "c. 1500 – 500 BC",
        era: "rel-oral",
        tradition: "indic",
        tagline: "Śruti, 'what was heard': a scripture kept for three thousand years by memory alone.",
        summary:
          "The Rig, Sāma, Yajur and Atharva Vedas collect hymns, chants and formulas for the fire sacrifice; the Brāhmaṇas explain the ritual. Brahmin schools preserved them orally with interlocking recitation methods (pāṭhas) so exact that the texts have come down almost without variation; writing them down was long avoided. Later Hinduism took the Vedas as eternal, authorless revelation (śruti), the standard by which orthodox schools were defined. UNESCO lists Vedic chanting as intangible heritage.",
        repliesTo: [],
      },
      {
        id: "rel-gathas",
        title: "The Gāthās and the Avesta",
        author: "Zarathustra (attributed) and Zoroastrian priests",
        year: "c. 1200 – 600 BC (oral); written c. AD 500",
        era: "rel-oral",
        tradition: "iranian-new",
        tagline: "A prophet's hymns to the Wise Lord, and a world divided between truth and the lie.",
        summary:
          "The seventeen Gāthās, in an archaic language close to the Rigveda's, are attributed to Zarathustra himself. They proclaim Ahura Mazdā, the Wise Lord, and call each person to choose between truth (aša) and the lie (druj). Preserved orally by priests for well over a thousand years, the Avesta was written down under the Sasanians in a script invented for the purpose. Ideas of a final judgment, heaven and hell and a coming saviour have been traced from Zoroastrianism into Judaism, Christianity and Islam, though how much passed is debated.",
        repliesTo: [
          { id: "rel-vedas", kind: "parallel", note: "Shares the Indo-Iranian language, ritual and gods of the Vedas, but turns the daēvas into demons." },
        ],
      },
      {
        id: "rel-upanishads",
        title: "The Principal Upaniṣads",
        author: "Yājñavalkya, Uddālaka Āruṇi and the forest teachers",
        year: "c. 800 – 300 BC",
        era: "rel-oral",
        tradition: "indic",
        tagline: "The end of the Veda: the self (ātman) is the ground of all (brahman).",
        summary:
          "Appended to the Vedic ritual texts, the Upaniṣads turn from sacrifice to knowledge: the inner self is identical with brahman, the reality behind everything, and knowing this frees one from the cycle of rebirth (saṃsāra) driven by action (karma). As Vedānta, 'the end of the Veda', they became the basis of most later Hindu theology, and in Dara Shikoh's Persian and Anquetil-Duperron's Latin they were the first Indian scriptures Europe read.",
        repliesTo: [
          { id: "rel-vedas", note: "Reinterprets the Vedic sacrifice as inner knowledge." },
        ],
      },
      {
        id: "rel-tanakh",
        title: "The Torah and the Hebrew Bible Canon",
        author: "Ezra and the scribes; the rabbis",
        year: "c. 450 BC – AD 100",
        era: "rel-oral",
        tradition: "abrahamic",
        tagline: "A people organized around a written book: the Torah, the Prophets and the Writings.",
        summary:
          "By the Persian period the Torah, the five books of Moses, was being read publicly as the law of the Judean community (Nehemiah 8 describes Ezra reading it). The Prophets were added as authoritative by about 200 BC and the Writings by about AD 100. The result, the Tanakh, made Judaism the first tradition defined by a closed written canon studied by a whole community, the model for later scriptural religions.",
        repliesTo: [],
        repliesToExternal: ["Ancient Near Eastern law codes and temple literature"],
      },
      {
        id: "rel-jainism",
        title: "The Teaching of Mahāvīra and the Jain Āgamas",
        author: "Mahāvīra and his disciples",
        year: "c. 5th c. BC (teaching); AD 453/466 (written at Valabhī)",
        era: "rel-oral",
        tradition: "buddhist",
        tagline: "Non-violence to all living beings, and a canon whose authority the two Jain sects dispute.",
        summary:
          "Mahāvīra, a contemporary of the Buddha, taught that liberation comes through strict non-violence (ahiṃsā), asceticism and non-attachment. His teachings were passed down orally as the Āgamas. The Śvetāmbara community wrote them down at the council of Valabhī in Gujarat in the 5th century AD; the Digambaras hold that the original canon was lost and rely on later works. Jain ahiṃsā later shaped Gandhi.",
        repliesTo: [
          { id: "rel-vedas", note: "Rejects Vedic authority and animal sacrifice." },
          { id: "rel-upanishads", note: "Shares the framework of karma and rebirth but denies a creator and the identity of self and brahman." },
        ],
      },
      {
        id: "rel-daodejing",
        title: "Daodejing and Zhuangzi as Scripture",
        author: "Laozi (attributed); Zhuangzi",
        year: "c. 4th – 3rd c. BC",
        era: "rel-oral",
        tradition: "east-asian",
        tagline: "The Way that can be spoken is not the constant Way.",
        summary:
          "The Daodejing, whose oldest known version is on bamboo slips from a Guodian tomb of about 300 BC, teaches a nameless Way (dao) and effortless action (wuwei); the Zhuangzi adds stories of spontaneity, transformation and the relativity of viewpoints. Philosophical texts at first, they became scripture when the Celestial Masters made Laozi a deified teacher in the 2nd century AD, and they head every later Daoist canon.",
        repliesTo: [],
        repliesToExternal: ["Zhou ritual and the cosmology of Heaven (tian)"],
      },
      {
        id: "rel-ashoka",
        title: "The Edicts of Ashoka",
        author: "Ashoka Maurya",
        year: "c. 268 – 232 BC",
        era: "rel-oral",
        tradition: "comparative",
        tagline: "An emperor carves in stone: honour other sects, for in doing so you honour your own.",
        summary:
          "After his bloody conquest of Kalinga, the Mauryan emperor turned to Buddhism and inscribed edicts on rocks and pillars across his empire promoting dhamma: non-violence, care for animals and humane rule. Rock Edict XII asks people of every sect to restrain their speech, praise others' doctrines and learn from them. Ashoka sent missions abroad, traditionally including his son Mahinda to Sri Lanka. The edicts are the earliest surviving state statement of religious toleration.",
        repliesTo: [
          { id: "rel-jainism", note: "Addresses Jains, Ājīvikas and Brahmins as well as Buddhists in his call for mutual respect." },
          { id: "rel-upanishads", note: "Governs an India of rival renouncer and Brahmin movements." },
        ],
      },

      // ── The Great Canons Take Shape ──
      {
        id: "rel-pali-canon",
        title: "The Pali Canon (Tipiṭaka)",
        author: "The Theravāda saṅgha; written at Aluvihāra, Sri Lanka",
        year: "c. 29 BC (written down)",
        era: "rel-canons",
        tradition: "buddhist",
        tagline: "Three baskets of discipline, discourses and analysis, written down in a time of famine.",
        summary:
          "Tradition holds that the Buddha's monks recited his teachings at a council after his death and preserved them orally for centuries. The Sri Lankan chronicles record that, fearing loss during famine and war, monks wrote the canon down at Aluvihāra in the 1st century BC. Its three baskets (Vinaya, Sutta, Abhidhamma) in the Pali language are the only complete early Buddhist canon in an Indian language, and Buddhaghosa's commentaries (5th c.) fixed its Theravāda interpretation.",
        repliesTo: [
          { id: "rel-ashoka", note: "The Sri Lankan line began, in tradition, with Ashoka's son Mahinda." },
          { id: "rel-upanishads", note: "The discourses answer the Upaniṣads: there is no permanent self (anattā)." },
        ],
      },
      {
        id: "rel-christian-canon",
        title: "The New Testament Canon: Athanasius's Festal Letter",
        author: "Athanasius of Alexandria",
        year: "367",
        era: "rel-canons",
        tradition: "abrahamic",
        tagline: "The first list of exactly the 27 books Christians now call the New Testament.",
        summary:
          "Gospels and apostolic letters circulated from the 1st century, and Marcion's short canon (c. 140) and other challenges pushed churches to define their scripture. Athanasius's 39th Festal Letter (367) is the first surviving list of exactly the 27 books of the New Testament, alongside the Old Testament; councils at Hippo (393) and Carthage (397) confirmed similar lists. Christianity took over the Jewish scriptures as its Old Testament and added a second canon.",
        repliesTo: [
          { id: "rel-tanakh", note: "Takes the Jewish scriptures, in Greek translation, as its Old Testament." },
        ],
      },
      {
        id: "rel-lotus-sutra",
        title: "The Mahāyāna Sūtras and the Lotus Sutra",
        author: "Anonymous Mahāyāna authors; translated by Kumārajīva",
        year: "c. 1st c. BC – AD 2nd c.; Chinese 406",
        era: "rel-canons",
        tradition: "buddhist",
        tagline: "New sutras claim the Buddha's final teaching: one vehicle, and buddhahood for all.",
        summary:
          "From around the 1st century BC new texts presented as the Buddha's words taught the bodhisattva path and emptiness. The Lotus Sutra declares that the earlier paths were 'skilful means' leading to one vehicle by which all beings can become buddhas, and that the Buddha's life is immeasurable. Kumārajīva's Chinese translation (406) made it the most influential scripture of East Asian Buddhism, central to Tiantai, Nichiren and modern lay movements such as Sōka Gakkai.",
        repliesTo: [
          { id: "rel-pali-canon", note: "Presents the older teaching as a lesser vehicle (Hīnayāna), surpassed by its own." },
        ],
      },
      {
        id: "rel-celestial-masters",
        title: "The Celestial Masters and the Xiang'er Commentary",
        author: "Zhang Daoling and his successors",
        year: "142 / c. 200",
        era: "rel-canons",
        tradition: "east-asian",
        tagline: "Laozi revealed as a god: the founding of organized Daoist religion.",
        summary:
          "In 142, according to tradition, the deified Laozi appeared to Zhang Daoling in Sichuan and made him Celestial Master. The movement organized communities into parishes with priests, confession of sins and healing, and in about 200 the Xiang'er commentary read the Daodejing as moral and physiological instruction from a god. Its leaders still claim descent from Zhang Daoling, and it is the institutional root of Daoism.",
        repliesTo: [
          { id: "rel-daodejing", note: "Turns the Daodejing into revealed scripture and Laozi into a deity." },
        ],
      },
      {
        id: "rel-mishnah",
        title: "The Mishnah",
        author: "Rabbi Judah ha-Nasi and the Tannaim",
        year: "c. 200",
        era: "rel-canons",
        tradition: "abrahamic",
        tagline: "The Oral Torah written down after the Temple fell.",
        summary:
          "After the Romans destroyed the Temple in 70 and crushed the Bar Kokhba revolt in 135, the rabbis preserved Jewish law through study. Judah the Prince edited the Mishnah, organizing generations of teachings into six orders (agriculture, festivals, women, damages, holy things, purity), often recording disagreements without deciding them. It is the core of the Oral Torah, which rabbinic Judaism holds was given at Sinai alongside the written Torah.",
        repliesTo: [
          { id: "rel-tanakh", note: "Systematizes the law of the written Torah and the traditions said to have come with it." },
        ],
      },
      {
        id: "rel-mani",
        title: "The Scriptures of Mani",
        author: "Mani",
        year: "c. 240 – 274",
        era: "rel-canons",
        tradition: "iranian-new",
        tagline: "A prophet who wrote his own canon, to avoid what had happened to Buddha, Zoroaster and Jesus.",
        summary:
          "Mani, born in Mesopotamia, claimed to be the last in a line of apostles that included the Buddha, Zoroaster and Jesus, whose teachings had been corrupted because they never wrote them down. He therefore wrote and illustrated his own scriptures, teaching a cosmic struggle between Light and Darkness. Manichaeism spread from Roman North Africa (the young Augustine was a follower) to China, where it survived in the south for a thousand years. It was the first deliberately universal, multi-cultural religion.",
        repliesTo: [
          { id: "rel-gathas", note: "Radicalizes Zoroastrian dualism of good and evil." },
          { id: "rel-pali-canon", note: "Counts the Buddha among the earlier apostles." },
          { id: "rel-christian-canon", note: "Calls himself an apostle of Jesus Christ." },
        ],
      },
      {
        id: "rel-jerusalem-talmud",
        title: "The Jerusalem Talmud (Yerushalmi)",
        author: "The Amoraim of Tiberias, Sepphoris and Caesarea",
        year: "c. 350 – 400",
        era: "rel-canons",
        tradition: "abrahamic",
        tagline: "The first Talmud, compiled in the Land of Israel and left unfinished.",
        summary:
          "The sages of Roman Palestine discussed and expanded the Mishnah in Aramaic. Their discussions were compiled around 400, apparently in haste as the Jewish community declined under Christian rule, and the work is terser and less edited than its Babylonian counterpart. It remains the main source for the agricultural laws of the Land of Israel.",
        repliesTo: [
          { id: "rel-mishnah", note: "A commentary on the Mishnah, the 'Gemara' of the Land of Israel." },
        ],
      },
      {
        id: "rel-lu-xiujing",
        title: "The Three Caverns Catalogue",
        author: "Lu Xiujing",
        year: "437 / 471",
        era: "rel-canons",
        tradition: "east-asian",
        tagline: "The first Daoist canon, modelled in part on the Buddhist one.",
        summary:
          "Faced with a growing Buddhist canon and many competing revelations, the Daoist master Lu Xiujing listed and ranked scriptures, presenting a catalogue to the emperor in 471. He sorted them into Three Caverns: the Shangqing, Lingbao and Sanhuang revelations. Every later Daoist canon, up to the Zhengtong Daozang of 1445, follows this structure, with four supplements added in the 6th century.",
        repliesTo: [
          { id: "rel-celestial-masters", note: "Brings the Celestial Masters' texts and the newer revelations into one canon." },
          { id: "rel-lotus-sutra", note: "Responds to the authority of the translated Buddhist sutras, which the Lingbao scriptures borrowed from." },
        ],
      },
      {
        id: "rel-babylonian-talmud",
        title: "The Babylonian Talmud (Bavli)",
        author: "The Amoraim of Sura and Pumbedita; the Savoraim",
        year: "c. 500 – 600",
        era: "rel-canons",
        universalEra: "early-medieval",
        tradition: "abrahamic",
        tagline: "Two and a half million words of argument that became the curriculum of Jewish life.",
        summary:
          "In the academies of Sasanian Babylonia, generations of rabbis debated the Mishnah, and editors wove their arguments, stories and digressions into a single dialectical text. The Bavli became the authoritative Talmud. Studied page by page in yeshivas, and since 1923 in the daily cycle of Daf Yomi, it shaped Jewish law, thought and the habit of argument for fifteen centuries.",
        repliesTo: [
          { id: "rel-mishnah", note: "Its Gemara comments on and argues over the Mishnah." },
          { id: "rel-jerusalem-talmud", note: "Overtakes the Jerusalem Talmud as the authoritative one." },
        ],
      },

      // ── Qur'an, Hadith and the Courts of Scripture ──
      {
        id: "rel-quran",
        title: "The Qur'an and the Uthmanic Codex",
        author: "Revealed to Muhammad (in Islamic belief); compiled under Abu Bakr and Uthman",
        year: "610 – 632; codex c. 650",
        era: "rel-revelation",
        tradition: "islamic",
        tagline: "Recited revelation, gathered into one standard book.",
        summary:
          "Muslims believe the Qur'an ('recitation') was revealed to Muhammad by Gabriel over twenty-three years and memorized by his companions. Tradition holds that Abu Bakr had it collected after many reciters died in battle, and that Uthman (r. 644–656) sent standard copies to the main cities and ordered variant copies burned. Radiocarbon dates of early manuscripts such as the Birmingham folios are consistent with this. Recited in Arabic in every prayer, it is for Muslims the uncreated speech of God and the model of eloquence.",
        repliesTo: [
          { id: "rel-tanakh", note: "Presents itself as confirming the Torah given to Moses, while correcting the People of the Book." },
          { id: "rel-christian-canon", note: "Honours Jesus as a prophet and the Gospel (Injīl) as revelation, but denies his divinity." },
        ],
      },
      {
        id: "rel-wonhyo",
        title: "Commentary on the Awakening of Faith & Treatise on Ten Approaches to Reconciling Disputes",
        author: "Wŏnhyo (元曉)",
        year: "c. 660 – 686",
        era: "rel-revelation",
        universalEra: "early-medieval",
        tradition: "buddhist",
        tagline: "The schools quarrel because each sees one side; the one mind holds them all.",
        summary: "The Silla monk wrote in simple terms about how opposed doctrines can be 'harmonised' (hwajaeng) and sang the name of the Buddha in villages. His commentary was read in China and used by the Huayan master Fazang.",
        repliesTo: [
          {
            id: "rel-lotus-sutra",
            note: "Applies the Lotus Sūtra's idea of one vehicle to the quarrels between the Buddhist schools.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Awakening of Faith in the Mahāyāna"
        ]
      },
      {
        id: "rel-uisang",
        title: "Diagram of the Dharma Realm of the One Vehicle (華嚴一乘法界圖)",
        author: "Ŭisang (義湘)",
        year: "668",
        era: "rel-revelation",
        universalEra: "early-medieval",
        tradition: "buddhist",
        tagline: "Two hundred and ten characters wind through a square maze and end where they began.",
        summary: "Ŭisang wrote this poem and its commentary while studying in China under Zhiyan, beside Fazang. It condenses the Flower Garland teaching that one is all and all is one, and it is still chanted in Korean temples.",
        repliesTo: [
          {
            id: "rel-wonhyo",
            kind: "parallel",
            note: "He was Wŏnhyo's friend and set out for China with him; he brought back the scholastic Hwaŏm that Wŏnhyo studied at home.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Flower Garland (Avataṃsaka) Sūtra and his teacher Zhiyan"
        ]
      },
      {
        id: "rel-shantideva",
        title: "Bodhicaryāvatāra (A Guide to the Bodhisattva's Way of Life)",
        author: "Śāntideva",
        year: "c. 700",
        era: "rel-revelation",
        universalEra: "early-medieval",
        tradition: "buddhist",
        tagline: "All suffering comes from wanting one's own happiness; all joy comes from wanting the happiness of others.",
        summary: "The poem leads the reader from the wish for awakening through patience and effort to the practice of exchanging self and other. A long chapter argues for emptiness. It became a basic text of Tibetan Buddhism.",
        repliesTo: [
          {
            id: "rel-lotus-sutra",
            note: "Turns the bodhisattva ideal of the Mahāyāna sūtras into a daily moral training.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Nāgārjuna's Madhyamaka philosophy",
          "The monastic university of Nālandā"
        ]
      },
      {
        id: "rel-kojiki",
        title: "Kojiki and Nihon Shoki as Shinto Scripture",
        author: "Ō no Yasumaro; Prince Toneri and the court compilers",
        year: "712 / 720",
        era: "rel-revelation",
        tradition: "east-asian",
        tagline: "The age of the gods, and the descent of the emperors from the Sun Goddess.",
        summary:
          "The Kojiki and Nihon shoki set out the creation of Japan by Izanagi and Izanami and the descent of the imperial line from the sun goddess Amaterasu, combining clan myths into a state ideology alongside Buddhism and Chinese law. Shinto had no founder and no canon; these chronicles became its nearest thing to scripture when Motoori Norinaga's Kojiki-den (1798) made the Kojiki the foundation of the 'national learning' movement and of Meiji State Shinto.",
        repliesTo: [
          { id: "rel-lotus-sutra", note: "Compiled as Buddhism became the court's protective religion; the two coexisted for a thousand years." },
        ],
        repliesToExternal: ["Clan (uji) traditions and the Chinese dynastic histories"],
      },
      {
        id: "rel-xian-stele",
        title: "The Xi'an Stele of the Church of the East (大秦景教流行中國碑)",
        author: "Jingjing (Adam)",
        year: "781",
        era: "rel-revelation",
        universalEra: "early-medieval",
        tradition: "abrahamic",
        tagline: "A stone in Chinese and Syriac records 150 years of Christianity in Tang China.",
        summary: "The text tells how the monk Alopen reached the capital in 635 and explains Christian teaching with Daoist and Buddhist terms. It was found again in the 1620s, and European sceptics long called it a Jesuit forgery.",
        repliesTo: [
          {
            id: "rel-christian-canon",
            kind: "inheritance",
            note: "Says that the church had brought its scriptures, and names twenty-seven books, the New Testament count.",
            cross: false
          },
          {
            id: "rel-daodejing",
            note: "Describes the unnameable true God in language taken from the Daodejing.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The East Syriac church of Persia"
        ]
      },
      {
        id: "rel-hadith",
        title: "The Hadith Collections: Ṣaḥīḥ al-Bukhārī and Ṣaḥīḥ Muslim",
        author: "Muḥammad al-Bukhārī; Muslim ibn al-Ḥajjāj",
        year: "c. 846 / c. 875",
        era: "rel-revelation",
        tradition: "islamic",
        tagline: "The Prophet's words and deeds, sifted by their chains of transmitters.",
        summary:
          "Reports of what Muhammad said and did were transmitted with chains of narrators (isnād). Al-Bukhārī is said to have sifted some 600,000 reports to select about 7,000 (with repetitions) whose chains he judged sound; Muslim produced a parallel collection. Together with four other books they form the Sunni canon of the Six Books, second only to the Qur'an as a source of law. Shi'ite Islam compiled its own collections, such as al-Kulaynī's al-Kāfī. Al-Shāfiʿī (d. 820) had argued that the Sunna is binding revelation.",
        repliesTo: [
          { id: "rel-quran", note: "The Sunna explains and supplements the Qur'an." },
        ],
      },
      {
        id: "rel-kaibao",
        title: "The Kaibao Canon: the First Printed Tripiṭaka",
        author: "Emperor Taizu of Song and the Chengdu workshops",
        year: "971 – 983",
        era: "rel-revelation",
        universalEra: "medieval",
        tradition: "buddhist",
        tagline: "130,000 woodblocks for the whole Chinese Buddhist canon.",
        summary:
          "The founding Song emperor ordered the entire Chinese Buddhist canon carved in Chengdu, about 5,000 fascicles on some 130,000 blocks. Copies were given to Korea, Japan and Vietnam. It fixed the canon's order and became the model for the Khitan, Korean and later Chinese editions; East Asian Buddhism became a tradition with a printed, standardized canon centuries before Protestant Bibles were printed.",
        repliesTo: [
          { id: "rel-lotus-sutra", note: "Prints the Mahāyāna sutras with the rest of the Chinese canon, in catalogue order fixed in the Tang (730)." },
        ],
      },
      {
        id: "rel-engishiki",
        title: "The Engishiki: Shinto Prayers and the Register of Shrines",
        author: "Fujiwara no Tokihira, Tadahira and the court",
        year: "927",
        era: "rel-revelation",
        universalEra: "medieval",
        tradition: "east-asian",
        tagline: "The rites of the kami codified: norito prayers and 2,861 official shrines.",
        summary:
          "The Engishiki, a code of procedures under the ritsuryō state, devotes its first ten books to the Office of Divinities: the annual cycle of court rituals, the oldest surviving norito prayers, and a register of 2,861 shrines receiving state offerings. Shrines listed in it are still called 'Shikinaisha'. It is the main source for early Shinto ritual.",
        repliesTo: [
          { id: "rel-kojiki", note: "Codifies the worship of the kami whose genealogies the chronicles recorded." },
        ],
      },

      // ── Codes, Printed Canons and the First Comparers ──
      {
        id: "rel-saadia",
        title: "The Book of Beliefs and Opinions (Kitāb al-Amānāt wa-l-Iʿtiqādāt)",
        author: "Saadia Gaon",
        year: "933",
        era: "rel-medieval",
        universalEra: "medieval",
        tradition: "abrahamic",
        tagline: "Reason and revelation teach the same truths, so doubt can be healed by argument.",
        summary: "Writing in Arabic, the head of the academy of Sura defends creation, commandment and resurrection against sceptics, dualists and Karaites. It is the first systematic work of medieval Jewish theology.",
        repliesTo: [
          {
            id: "rel-babylonian-talmud",
            note: "Defends the oral law of the rabbis against the Karaites, who accepted only the written Bible.",
            cross: false
          },
          {
            id: "rel-quran",
            note: "Uses the methods of Islamic kalām theology, itself formed in debate over the Qurʾan.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Muʿtazilite theologians"
        ]
      },
      {
        id: "rel-biruni",
        title: "India (Taḥqīq mā li-l-Hind)",
        author: "Abū Rayḥān al-Bīrūnī",
        year: "c. 1030",
        era: "rel-medieval",
        tradition: "comparative",
        tagline: "The first study of another religion from its own texts: 'I shall not argue, only report'.",
        summary:
          "Taken to India in the train of Maḥmūd of Ghazni's raids, al-Bīrūnī learned Sanskrit and wrote a detailed account of Hindu beliefs, philosophy, astronomy, castes and customs from Hindu texts such as the Bhagavad Gītā, Patañjali and the Purāṇas. He set out to describe rather than refute, distinguished learned doctrine from popular practice, and compared Hindu ideas with Greek and Sufi ones. He is often called the first scholar of comparative religion.",
        repliesTo: [
          { id: "rel-upanishads", note: "Reports Vedānta and the Gītā from Sanskrit sources." },
          { id: "rel-quran", note: "Writes as a Muslim scholar, comparing without polemic." },
          { id: "rel-ashoka", kind: "parallel", note: "A second early model of describing other faiths respectfully, from outside India." },
        ],
      },
      {
        id: "rel-shahrastani",
        title: "The Book of Religions and Sects (Kitāb al-Milal wa-l-Niḥal)",
        author: "Muḥammad al-Shahrastānī",
        year: "1127",
        era: "rel-medieval",
        tradition: "comparative",
        tagline: "A systematic survey of every religion and school known to the medieval Islamic world.",
        summary:
          "Al-Shahrastānī classified the religions and philosophies known to him: the Muslim sects, the People of the Book, Zoroastrians and Manichaeans, Greek philosophers, Sabians and Indian schools, setting out each one's doctrines with unusual fairness. The work became a standard reference in Islamic scholarship and, translated in the 19th century, one of the sources of Western historiography of religion.",
        repliesTo: [
          { id: "rel-biruni", note: "Extends al-Bīrūnī's descriptive method into a survey of all religions and sects." },
          { id: "rel-mani", note: "Includes the Manichaeans and other dualists among the religions he describes." },
        ],
      },
      {
        id: "rel-maimonides",
        title: "Mishneh Torah",
        author: "Moses Maimonides",
        year: "1180",
        era: "rel-medieval",
        tradition: "abrahamic",
        tagline: "All of Jewish law in one code, so that no one would need anything but the Torah and this.",
        summary:
          "Maimonides organized the entire law of the Talmud into fourteen books in clear Hebrew, giving rulings without the debates or sources, and opened it with his principles of belief. Critics such as Abraham ben David objected that it cut readers off from the arguments, but it became one of the foundational codes of Jewish law. His Guide for the Perplexed (1190) addressed the philosophy of religion.",
        repliesTo: [
          {
            id: "rel-saadia",
            note: "Maimonides knew Saadia's rationalist defence of Judaism and criticised its kalam arguments."
          },
          { id: "rel-babylonian-talmud", note: "Codifies the Talmud's law as decisions." },
          { id: "rel-quran", note: "Written in the Islamic world; his principles of faith parallel Muslim creeds." },
        ],
      },
      {
        id: "rel-jinul",
        title: "Encouragement to Practice & Secrets on Cultivating the Mind",
        author: "Chinul (知訥)",
        year: "1190 – 1210",
        era: "rel-medieval",
        universalEra: "medieval",
        tradition: "buddhist",
        tagline: "Awakening is sudden, but the habits of a lifetime take years to change.",
        summary: "Chinul left the monastic career of the capital, founded a community on Mount Chogye and joined Sŏn meditation with the study of the scriptures. His teaching still marks the Chogye Order, the largest in Korea.",
        repliesTo: [
          {
            id: "rel-uisang",
            note: "Jinul drew on Huayan teaching when joining doctrine to Sŏn practice."
          },
          {
            id: "rel-wonhyo",
            kind: "inheritance",
            note: "Continues the Korean effort to reconcile doctrine and practice that Wŏnhyo had begun.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Platform Sūtra, Zongmi and Li Tongxuan",
          "The hwadu meditation of Dahui Zonggao"
        ]
      },
      {
        id: "rel-tripitaka-koreana",
        title: "The Tripitaka Koreana",
        author: "The Goryeo court and the monk Sugi",
        year: "1237 – 1251",
        era: "rel-medieval",
        tradition: "buddhist",
        tagline: "81,258 woodblocks carved to ask the Buddha's protection against the Mongols.",
        summary:
          "After the Mongols burned Korea's first canon, the Goryeo court in exile on Ganghwa Island had the whole Buddhist canon carved again, on over 81,000 blocks, as an act of devotion for the country's protection. The monk Sugi collated it against the Kaibao and Khitan editions, making it the most accurate East Asian canon. The blocks survive at Haeinsa temple and were the basis of the modern Taishō edition.",
        repliesTo: [
          { id: "rel-kaibao", note: "Recarves and corrects the Kaibao canon, which Korea had received." },
        ],
      },
      {
        id: "rel-kangyur",
        title: "The Kangyur and Tengyur",
        author: "Bu ston Rin chen grub and Tibetan editors",
        year: "c. 1310 – 1334",
        era: "rel-medieval",
        tradition: "buddhist",
        tagline: "The Tibetan canon: the Buddha's words and the Indian treatises, preserved in translation.",
        summary:
          "Tibetans had translated Indian Buddhist texts systematically since the 8th century, with a fixed technical vocabulary. In the early 14th century editors at Narthang and the historian Buton organized them into the Kangyur, the Buddha's word, and the Tengyur, the treatises of Indian masters such as Nāgārjuna and Dharmakīrti. Because so many Sanskrit originals were lost when Buddhism declined in India, the Tibetan canon preserves late Indian Buddhism.",
        repliesTo: [
          { id: "rel-lotus-sutra", note: "Includes the Mahāyāna sutras alongside the tantras." },
          { id: "rel-kaibao", kind: "parallel", note: "A second great canon built independently of the Chinese one." },
        ],
      },
      {
        id: "rel-daozang",
        title: "The Zhengtong Daozang (Daoist Canon)",
        author: "Commissioned by the Yongle and Zhengtong emperors; Zhang Yuchu",
        year: "1445",
        era: "rel-medieval",
        tradition: "east-asian",
        tagline: "About 1,500 Daoist texts in 5,305 fascicles: the canon that survived.",
        summary:
          "Earlier Daoist canons were lost, the last one partly burned after Khubilai Khan's 1281 order against Daoist texts. The Ming emperors commissioned a new canon, completed and printed in 1445 with a supplement in 1607, following Lu Xiujing's Three Caverns and four supplements. It contains scriptures, ritual, alchemy, medicine and philosophy. A Shanghai reprint of 1923–26 made it available to scholars, and it is the basis of modern Daoist studies.",
        repliesTo: [
          { id: "rel-lu-xiujing", note: "Keeps Lu Xiujing's Three Caverns as its structure." },
          { id: "rel-kaibao", note: "Printed like the Buddhist canons it competed with." },
        ],
      },
      {
        id: "rel-cusa",
        title: "On the Peace of Faith (De pace fidei)",
        author: "Nicholas of Cusa",
        year: "1453",
        era: "rel-medieval",
        universalEra: "renaissance-reformation",
        tradition: "comparative",
        tagline: "One religion in a variety of rites: a heavenly council of the nations.",
        summary:
          "Written weeks after the fall of Constantinople, Cusa's dialogue imagines representatives of seventeen nations and faiths (Greek, Italian, Arab, Indian, Chaldean, Jew, Persian, Tartar and others) meeting in heaven before the Word, who shows them that their faiths all presuppose one God, so that there is 'one religion in the variety of rites'. The unity is Christian in content, but the work is a landmark of interreligious dialogue. Cusa also commissioned a study of the Qur'an (Cribratio Alkorani, 1461).",
        repliesTo: [
          { id: "rel-quran", note: "Includes Muslims among the parties to the heavenly council and later studies the Qur'an." },
          { id: "rel-christian-canon", note: "Argues that all faiths implicitly agree with Christian doctrine." },
        ],
      },

      // ── Encounters: Codes, Gurus and Emperors ──
      {
        id: "rel-shulchan-aruch",
        title: "Shulchan Aruch (The Set Table)",
        author: "Joseph Karo; glosses by Moses Isserles",
        year: "1565",
        era: "rel-encounter",
        tradition: "abrahamic",
        tagline: "The code of Jewish law, printed, with Sephardi and Ashkenazi practice on one page.",
        summary:
          "Karo, a refugee from the expulsion of Spain who settled in Safed, condensed his vast commentary into a practical code. The Kraków rabbi Moses Isserles added glosses (the Mappah, the 'tablecloth') giving Ashkenazi practice where it differed. Printed and spread quickly, the combined work became the standard code of Jewish law for Orthodox communities to this day.",
        repliesTo: [
          { id: "rel-maimonides", note: "Draws chiefly on Maimonides and two other great codifiers to decide the law." },
          { id: "rel-babylonian-talmud", note: "Gives the practical outcome of the Talmud's debates." },
        ],
      },
      {
        id: "rel-akbar",
        title: "The House of Worship and Universal Peace (Ṣulḥ-i Kull)",
        author: "Akbar; recorded by Abu'l-Faẓl and Badāʾūnī",
        year: "1575 – 1582",
        era: "rel-encounter",
        tradition: "comparative",
        tagline: "A Mughal emperor hosts Muslim, Hindu, Jain, Zoroastrian and Jesuit debaters.",
        summary:
          "In 1575 Akbar built the Ibādat Khāna at Fatehpur Sikri, first for Muslim scholars and soon for Hindus, Jains, Zoroastrians, Jews and Jesuit missionaries from Goa. He abolished the jizya tax on non-Muslims (1564), had the Mahābhārata and Rāmāyaṇa translated into Persian, and proclaimed a policy of 'universal peace' (ṣulḥ-i kull). Abu'l-Faẓl presented it as enlightened kingship; the orthodox Badāʾūnī saw apostasy. His circle around the Dīn-i Ilāhī (1582) was small.",
        repliesTo: [
          { id: "rel-biruni", note: "Continues the Persianate tradition of learning about Hindu religion, now as imperial policy." },
          { id: "rel-ashoka", kind: "parallel", note: "Like Ashoka, an emperor of India who makes toleration a principle of rule." },
        ],
      },
      {
        id: "rel-ricci",
        title: "The True Meaning of the Lord of Heaven and the Chinese Rites",
        author: "Matteo Ricci; the Chinese Rites controversy",
        year: "1603 / 1704 – 1742",
        era: "rel-encounter",
        tradition: "comparative",
        tagline: "Christianity explained in the language of Confucius, until Rome forbade it.",
        summary:
          "The Jesuit Ricci, who lived in China from 1582 until his death in 1610, presented Christianity in Chinese as the fulfilment of ancient Confucian belief in a supreme Lord, and treated ancestral and Confucian rites as civil, not religious. Dominicans and Franciscans objected, and in 1704 and 1742 the popes banned the rites, after which the Kangxi emperor restricted missions. The controversy raised what counts as 'religion' versus custom, a question Europeans then put to every culture.",
        repliesTo: [
          { id: "rel-daodejing", note: "Rejects Daoism and Buddhism while presenting Christianity as the true ancient Confucianism." },
          { id: "rel-cusa", note: "Puts into practice the search for a shared faith beneath different rites." },
        ],
        repliesToExternal: ["The Confucian classics"],
      },
      {
        id: "rel-adi-granth",
        title: "The Ādi Granth / Guru Granth Sahib",
        author: "Guru Arjan; Guru Gobind Singh",
        year: "1604 / 1708",
        era: "rel-encounter",
        tradition: "iranian-new",
        tagline: "A scripture that includes Hindu and Muslim saints, and becomes the living Guru.",
        summary:
          "The fifth Sikh Guru, Arjan, compiled the hymns of Guru Nanak and his successors, together with those of saints from other traditions such as the weaver Kabir, the Muslim Sufi Farid and the cobbler Ravidas, and installed the book in the Harmandir Sahib (the Golden Temple) in 1604. Before his death in 1708 the tenth Guru, Gobind Singh, declared that after him the scripture itself would be the Guru. Sikhs treat it as a living presence.",
        repliesTo: [
          { id: "rel-upanishads", note: "Teaches one formless God and liberation from rebirth, rejecting caste and ritual." },
          { id: "rel-quran", note: "Includes Sufi poetry and rejects the division between Hindu and Muslim." },
        ],
      },
      {
        id: "rel-dara-shikoh",
        title: "The Mingling of the Two Oceans and the Great Secret",
        author: "Dara Shikoh",
        year: "1655 / 1657",
        era: "rel-encounter",
        universalEra: "early-modern",
        tradition: "comparative",
        tagline: "A Mughal prince finds in the Upanishads the 'hidden book' the Qur'an speaks of.",
        summary:
          "Akbar's great-grandson, a Sufi of the Qādirī order, argued in Majmaʿ al-Baḥrayn (1655) that Sufism and Vedānta express the same truth in different terms. With Benares pandits he translated fifty Upaniṣads into Persian as Sirr-i Akbar (1657), suggesting they were the 'hidden book' mentioned in the Qur'an. His brother Aurangzeb had him executed for apostasy in 1659. His translation reached Europe through Anquetil-Duperron.",
        repliesTo: [
          { id: "rel-akbar", note: "Inherits Akbar's universalism and translation program." },
          { id: "rel-upanishads", note: "Translates fifty Upaniṣads into Persian." },
          { id: "rel-quran", note: "Reads Sura 56's 'hidden book' as the Upaniṣads." },
        ],
      },
      {
        id: "rel-hume",
        title: "The Natural History of Religion",
        author: "David Hume",
        year: "1757",
        era: "rel-encounter",
        universalEra: "early-modern",
        tradition: "comparative",
        tagline: "Religion has its origins in hope and fear, and polytheism came first.",
        summary:
          "Setting aside the question of religion's truth, Hume asked about its origin in human nature. The first religion was polytheism, born of hopes and fears about unknown causes; monotheism grew out of flattery of one god, and the two swing back and forth. He judged polytheism more tolerant and monotheism more given to persecution. It is often taken as the founding text of the naturalistic study of religion.",
        repliesTo: [
          { id: "rel-ricci", note: "Uses the European reports of other peoples' religions that missions and travel had produced." },
          { id: "rel-cusa", note: "Replaces the search for one true faith under many rites with a natural history of belief." },
        ],
      },

      // ── The Science of Religion ──
      {
        id: "rel-anquetil",
        title: "Oupnek'hat: the Upanishads in Latin",
        author: "Abraham Hyacinthe Anquetil-Duperron",
        year: "1801 – 1802",
        era: "rel-science",
        tradition: "comparative",
        tagline: "Europe reads the Upanishads, via Dara Shikoh's Persian.",
        summary:
          "Anquetil-Duperron had travelled to India in 1755 and brought back and translated the Zend-Avesta (1771), the first Zoroastrian scripture known in Europe. His Latin version of Dara Shikoh's Persian Upanishads appeared in 1801–02. Schopenhauer read it every night and called it the consolation of his life. With William Jones's Asiatic Society (1784) and Charles Wilkins's Bhagavad Gita (1785), it opened what was later called the 'Oriental Renaissance'.",
        repliesTo: [
          { id: "rel-dara-shikoh", note: "Translates Dara Shikoh's Persian Sirr-i Akbar into Latin." },
          { id: "rel-gathas", note: "His Zend-Avesta (1771) first brought Zoroastrian scripture to Europe." },
        ],
      },
      {
        id: "rel-book-of-mormon",
        title: "The Book of Mormon",
        author: "Joseph Smith",
        year: "1830",
        era: "rel-science",
        tradition: "iranian-new",
        tagline: "A new scripture of ancient America, published in upstate New York.",
        summary:
          "Smith said an angel had led him to golden plates which he translated by divine power. The book tells of Israelites who sailed to the Americas and were visited by the risen Christ. It founded the Latter Day Saint movement, which grew from a persecuted sect into a worldwide church of more than 17 million members, and it is the most successful new scripture of the modern era, adding to the Bible a second testament.",
        repliesTo: [
          { id: "rel-christian-canon", note: "Claims to be 'another testament of Jesus Christ' alongside the Bible." },
        ],
        repliesToExternal: ["The religious revivals of upstate New York's 'Burned-over District'"],
      },
      {
        id: "rel-donghak",
        title: "Donggyeong Daejeon (Bible of Eastern Learning, 東經大全)",
        author: "Ch'oe Che-u (Choe Je-u)",
        year: "1860 – 1880",
        era: "rel-science",
        universalEra: "radical-19c",
        tradition: "iranian-new",
        tagline: "Everyone carries the Lord of Heaven within; therefore serve people as heaven.",
        summary: "Choe founded Donghak (Eastern Learning) after a vision in 1860, against both Catholic 'Western Learning' and the decay of the Joseon order. He was executed in 1864. The teaching inspired the peasant war of 1894 and became Cheondogyo.",
        repliesTo: [
          {
            id: "rel-ricci",
            note: "Names itself against Western Learning, the Catholicism that Koreans had first met in Ricci's book, but uses a similar word for the Lord of Heaven.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Neo-Confucian self-cultivation, Korean shamanism and Daoist talismans"
        ]
      },
      {
        id: "rel-legge",
        title: "The Chinese Classics",
        author: "James Legge",
        year: "1861 – 1872",
        era: "rel-science",
        universalEra: "radical-19c",
        tradition: "comparative",
        tagline: "A missionary translates Confucius, and becomes Oxford's first professor of Chinese.",
        summary:
          "The Scottish missionary in Hong Kong, working with the Chinese scholar Wang Tao, translated the Confucian Four Books and Five Classics with Chinese text and commentary. In 1876 he became Oxford's first professor of Chinese, and he translated Daoist texts, including the Daodejing and Zhuangzi, for Müller's Sacred Books of the East. His versions remained standard for a century.",
        repliesTo: [
          { id: "rel-ricci", note: "Takes up the Jesuit question whether the ancient Chinese knew God." },
          { id: "rel-daodejing", note: "His translations of the Daodejing and Zhuangzi in the Sacred Books of the East were standard for decades." },
        ],
      },
      {
        id: "rel-bahaullah",
        title: "The Báb and the Kitáb-i-Aqdas",
        author: "The Báb; Bahá'u'lláh",
        year: "1844 / 1873",
        era: "rel-science",
        universalEra: "radical-19c",
        tradition: "islamic",
        tagline: "A new revelation after Islam: the unity of God, of religion and of humanity.",
        summary:
          "In 1844 the Báb announced in Shiraz that he was the gate to a coming Promised One; he was executed in 1850. Bahá'u'lláh, exiled from Iran to Baghdad, Constantinople and Acre, declared himself that figure and in 1873 wrote the Kitáb-i-Aqdas, the 'Most Holy Book' of laws. The Bahá'í Faith teaches progressive revelation through Abraham, Moses, Buddha, Zoroaster, Jesus, Muhammad and others, and the unity of all religions.",
        repliesTo: [
          { id: "rel-quran", note: "Declares a revelation after Muhammad, which Muslim authorities reject." },
          { id: "rel-mani", kind: "parallel", note: "Another universal prophet who wrote his own scripture and counts the earlier founders as his predecessors." },
        ],
      },
      {
        id: "rel-muller",
        title: "Introduction to the Science of Religion and The Sacred Books of the East",
        author: "Friedrich Max Müller",
        year: "1873 / 1879 – 1910",
        era: "rel-science",
        universalEra: "radical-19c",
        tradition: "comparative",
        tagline: "'He who knows one, knows none': the founding of comparative religion.",
        summary:
          "The German-born Oxford philologist, editor of the Rigveda, argued that religions should be studied comparatively, as languages were, adapting Goethe's line that whoever knows one language knows none. He edited fifty volumes of translations, the Sacred Books of the East (1879–1910), covering Hindu, Buddhist, Jain, Zoroastrian, Confucian, Daoist and Islamic scriptures. The series defined the scriptural canon of 'world religions' and gave the field its name, Religionswissenschaft.",
        repliesTo: [
          { id: "rel-vedas", note: "First printed edition of the Rigveda with Sāyaṇa's commentary (1849–74)." },
          { id: "rel-anquetil", note: "Builds the philological study of Eastern scripture that Anquetil and Jones began." },
          { id: "rel-legge", note: "Commissions Legge's Confucian and Daoist volumes for the series." },
        ],
      },
      {
        id: "rel-parliament",
        title: "The World's Parliament of Religions",
        author: "John Henry Barrows; Swami Vivekananda, Anagarika Dharmapala and others",
        year: "1893",
        era: "rel-science",
        universalEra: "radical-19c",
        tradition: "comparative",
        tagline: "'Sisters and brothers of America': Asian teachers address the West in Chicago.",
        summary:
          "Held alongside the Chicago World's Fair, the Parliament brought together representatives of many traditions, though organized by liberal Protestants who expected Christianity to come out on top. Vivekananda's speeches on the harmony of religions and Vedānta made him famous, and Dharmapala and the Zen abbot Shaku Sōen began Buddhist missions to the West. It is taken as the start of the modern interfaith movement.",
        repliesTo: [
          {
            id: "rel-bahaullah",
            kind: "reception",
            note: "The 1893 Parliament included an early public mention of the Bahá'í faith in America."
          },
          { id: "rel-muller", note: "Müller sent a paper; the Parliament put his comparative ideal on stage." },
          { id: "rel-upanishads", note: "Vivekananda presents Vedānta as a universal religion." },
        ],
      },

      // ── The Sacred, Dialogue and Pluralism ──
      {
        id: "rel-james",
        title: "The Varieties of Religious Experience",
        author: "William James",
        year: "1902",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "Religion studied through individual experience: conversion, saintliness, mysticism.",
        summary:
          "In his Gifford Lectures James defined religion as the feelings, acts and experiences of individuals in relation to whatever they consider divine, and studied conversions, 'sick souls' and 'healthy-minded' ones, saints and mystics from many traditions. He judged religion by its fruits for life rather than its origins. The book founded the psychology of religion and shaped the idea of a universal mystical experience.",
        repliesTo: [
          { id: "rel-hume", note: "Studies religion naturalistically but argues for its value." },
          { id: "rel-parliament", note: "Draws examples from Vedānta, Sufism and Buddhism, which were newly visible in the West." },
        ],
      },
      {
        id: "rel-han-yongun",
        title: "On the Reform of Korean Buddhism (朝鮮佛敎維新論)",
        author: "Han Yong-un",
        year: "1913",
        era: "rel-twentieth",
        universalEra: "twentieth-century",
        tradition: "buddhist",
        tagline: "Break the old temples in the mind before you rebuild the faith.",
        summary: "The monk and poet calls for education, work instead of begging, a return to towns and even marriage for monks, so that Buddhism could survive in a modern world. He later co-signed the 1919 Declaration of Independence.",
        repliesTo: [
          {
            id: "rel-jinul",
            note: "Wants to renew the tradition that goes back to Chinul, and criticises how meditation halls had declined.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Liang Qichao's writings on reform and on Kant",
          "The reforms of Japanese Buddhism in the Meiji period"
        ]
      },
      {
        id: "rel-weber",
        title: "The Economic Ethics of the World Religions",
        author: "Max Weber",
        year: "1915 – 1920",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "Why did only the West rationalize? Confucianism, Hinduism, Buddhism and ancient Judaism compared.",
        summary:
          "After The Protestant Ethic, Weber compared how the religions of China, India and ancient Israel shaped economic conduct, asking why systematic, rational capitalism arose only in the West. He classified salvation paths (mystical and ascetic, this-worldly and other-worldly) and charismatic, traditional and legal authority. The studies founded the comparative sociology of religion.",
        repliesTo: [
          { id: "rel-muller", note: "Uses the translated scriptures, such as Legge's, that the science of religion made available." },
          { id: "rel-legge", note: "His study of Confucianism relies on Legge's translations." },
        ],
      },
      {
        id: "rel-otto",
        title: "The Idea of the Holy (Das Heilige)",
        author: "Rudolf Otto",
        year: "1917",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "The numinous: a mystery that terrifies and fascinates.",
        summary:
          "The Lutheran theologian, who had travelled in India and Japan, argued that the holy is a category of its own, not reducible to morality or reason. Its core is the 'numinous', experienced as mysterium tremendum et fascinans, a mystery that overwhelms and attracts. He compared Eckhart with Śaṅkara (Mysticism East and West, 1926). The book was one of the most widely read works on religion of the century and the basis of the phenomenology of religion.",
        repliesTo: [
          { id: "rel-james", note: "Like James, starts from experience, but insists the holy is sui generis." },
          { id: "rel-upanishads", note: "Compares Śaṅkara's Advaita with Christian mysticism." },
        ],
      },
      {
        id: "rel-taisho",
        title: "The Taishō Tripiṭaka",
        author: "Takakusu Junjirō and Watanabe Kaigyoku",
        year: "1924 – 1934",
        era: "rel-twentieth",
        tradition: "buddhist",
        tagline: "The standard modern edition of the East Asian Buddhist canon, now digital.",
        summary:
          "Takakusu, a student of Max Müller at Oxford, led the edition of the whole Chinese Buddhist canon in 100 volumes, based on the Tripitaka Koreana and collated with other editions, with Japanese additions. Scholars worldwide still cite texts by Taishō number, and its digitization by CBETA and the SAT project put the entire canon online.",
        repliesTo: [
          {
            id: "rel-kaibao",
            note: "The Taishō edition took as its base the Korean canon, which descends from the Kaibao printing."
          },
          { id: "rel-tripitaka-koreana", note: "Uses the Tripitaka Koreana as its base text." },
          { id: "rel-muller", note: "Takakusu learned the methods of scriptural philology under Müller." },
        ],
      },
      {
        id: "rel-nag-hammadi",
        title: "The Nag Hammadi Library and the Dead Sea Scrolls",
        author: "Discovered by farmers and Bedouin shepherds; edited by international teams",
        year: "1945 / 1947",
        era: "rel-twentieth",
        tradition: "abrahamic",
        tagline: "Lost gospels and the library of a Second Temple sect come out of the sand.",
        summary:
          "In 1945 Egyptian farmers found thirteen codices of Coptic texts, including the Gospel of Thomas and many Gnostic works, near Nag Hammadi. In 1947 Bedouin found the first Dead Sea Scrolls in caves at Qumran, which eventually yielded the oldest surviving manuscripts of the Hebrew Bible and the writings of a Jewish sect. Both finds transformed the study of early Judaism and Christianity, showing far more diversity than the canons suggested.",
        repliesTo: [
          { id: "rel-christian-canon", note: "Recovers some of the texts that the canon-makers excluded." },
          { id: "rel-tanakh", note: "The scrolls include biblical manuscripts a thousand years older than those previously known." },
        ],
      },
      {
        id: "rel-eliade",
        title: "Patterns in Comparative Religion and The Sacred and the Profane",
        author: "Mircea Eliade",
        year: "1949 / 1957",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "Hierophanies, sacred space and time, and the eternal return to the beginning.",
        summary:
          "The Romanian historian of religions, who later led the Chicago school, argued that religious people experience the sacred breaking into the world (hierophany), organize space around a sacred centre, and relive the time of origins through myth and ritual. He compared symbols across cultures, from shamanism to yoga. His influence was enormous, through his books and the Encyclopedia of Religion (1987), though critics faulted his generalizations and his involvement with Romania's fascist Iron Guard in the 1930s.",
        repliesTo: [
          { id: "rel-otto", note: "Builds on Otto's idea of the sacred as a category of its own." },
          { id: "rel-muller", note: "Continues the comparative program on a global scale." },
        ],
      },
      {
        id: "rel-huston-smith",
        title: "The Religions of Man (The World's Religions)",
        author: "Huston Smith",
        year: "1958",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "The world's great traditions presented sympathetically, one chapter each.",
        summary:
          "Born to missionaries in China, Smith presented Hinduism, Buddhism, Confucianism, Daoism, Islam, Judaism and Christianity at their best, as wisdom traditions with a shared core. Revised as The World's Religions (1991), it sold millions of copies and was the standard introductory textbook for decades. Its 'world religions' format was later criticized for ignoring practice and local diversity.",
        repliesTo: [
          { id: "rel-parliament", note: "Makes the Parliament's world-religions ideal into a textbook." },
          { id: "rel-muller", note: "Popularizes the canon of world religions defined by the Sacred Books of the East." },
        ],
      },
      {
        id: "rel-wc-smith",
        title: "The Meaning and End of Religion",
        author: "Wilfred Cantwell Smith",
        year: "1962",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "There is no such thing as 'a religion': only personal faith and cumulative traditions.",
        summary:
          "The Canadian Islamicist showed that the idea of religions as separate, bounded systems ('Hinduism', 'Buddhism') was a modern Western construction, mostly of the 17th to 19th centuries. He proposed to speak instead of personal faith and the 'cumulative traditions' that carry it. The book began the critical history of the concept of religion.",
        repliesTo: [
          { id: "rel-muller", note: "Questions the -isms that the science of religion classified." },
          { id: "rel-huston-smith", note: "Undercuts the textbook picture of 'the world's religions' as bounded systems." },
        ],
      },
      {
        id: "rel-nostra-aetate",
        title: "Nostra Aetate",
        author: "The Second Vatican Council",
        year: "1965",
        era: "rel-twentieth",
        tradition: "abrahamic",
        tagline: "The Church 'rejects nothing that is true and holy' in other religions.",
        summary:
          "The shortest document of the Council speaks with respect of Hinduism, Buddhism and Islam and repudiates the charge that Jews collectively were guilty of Christ's death, condemning antisemitism. It transformed Catholic relations with Judaism and Islam and opened official interreligious dialogue; Pope John Paul II's prayer meeting at Assisi (1986) followed from it.",
        repliesTo: [
          { id: "rel-cusa", note: "Renews Cusa's search for truth in other faiths as official teaching." },
          { id: "rel-parliament", note: "Brings the Catholic Church into the interfaith movement it had stood aside from." },
        ],
      },
      {
        id: "rel-hick",
        title: "An Interpretation of Religion",
        author: "John Hick",
        year: "1989",
        era: "rel-twentieth",
        tradition: "comparative",
        tagline: "The great traditions are different human responses to one ultimate Real.",
        summary:
          "Hick had called earlier for a 'Copernican revolution' in theology, putting God, not Christianity, at the centre of the universe of faiths (1973). In his Gifford Lectures he argued, using Kant's distinction between things in themselves and appearances, that the world religions are culturally shaped responses to a single transcendent Real, equally effective in turning people from self toward it. His religious pluralism was much debated by exclusivists, inclusivists and critics who saw it as a liberal Protestant metatheory.",
        repliesTo: [
          { id: "rel-nostra-aetate", note: "Goes beyond Vatican II's inclusivism to full pluralism." },
          { id: "rel-wc-smith", note: "Takes up Smith's idea of faith and tradition." },
        ],
      },

      // ── Questioning 'Religion' Itself ──
      {
        id: "rel-asad",
        title: "Genealogies of Religion",
        author: "Talal Asad",
        year: "1993",
        era: "rel-later",
        tradition: "comparative",
        tagline: "A universal definition of religion is itself the product of modern Christian history.",
        summary:
          "Asad, an anthropologist of Islam, argued that the very idea of religion as a private set of beliefs and symbols, separate from politics and practice, came out of the Reformation and Enlightenment. His critique of Clifford Geertz's definition of religion became famous. Studying medieval Christian discipline and modern Islam, he showed how authority and bodily practice form religious subjects. With Formations of the Secular (2003) he reshaped the study of religion and secularism.",
        repliesTo: [
          { id: "rel-wc-smith", note: "Develops Smith's history of the concept of religion into a genealogy of power." },
          { id: "rel-eliade", note: "Rejects the idea of the sacred as a universal category." },
        ],
      },
      {
        id: "rel-boyer",
        title: "Religion Explained",
        author: "Pascal Boyer",
        year: "2001",
        era: "rel-later",
        tradition: "comparative",
        tagline: "Gods and spirits as by-products of ordinary mental systems.",
        summary:
          "Boyer argued that religious concepts recur across cultures because they are 'minimally counterintuitive': a person who can walk through walls is memorable yet easy to reason about, and our intuitive systems for detecting agents and tracking social obligations make such beings compelling. With Justin Barrett, Scott Atran and Ara Norenzayan's Big Gods (2013) the book founded the cognitive science of religion.",
        repliesTo: [
          { id: "rel-hume", note: "A naturalistic history of religion based in cognitive psychology." },
          { id: "rel-eliade", note: "Explains cross-cultural patterns by how minds work, not by a sacred reality." },
        ],
      },
      {
        id: "rel-masuzawa",
        title: "The Invention of World Religions",
        author: "Tomoko Masuzawa",
        year: "2005",
        era: "rel-later",
        tradition: "comparative",
        tagline: "How European universalism was preserved in the language of pluralism.",
        summary:
          "Masuzawa traced how 19th-century European scholarship replaced a fourfold scheme (Christians, Jews, Muslims, heathens) with a list of 'world religions' such as Buddhism and Hinduism, and how this classification, with Christianity as the implicit model of what a religion is, was carried into textbooks and syllabi. The book became a reference point for criticism of the world-religions paradigm in teaching.",
        repliesTo: [
          { id: "rel-muller", note: "Analyses how Müller's generation invented the category of world religions." },
          { id: "rel-huston-smith", note: "Criticizes the world-religions textbook model." },
          { id: "rel-asad", note: "Extends Asad's genealogy of 'religion' to the list of religions." },
        ],
      },
      {
        id: "rel-common-word",
        title: "A Common Word Between Us and You",
        author: "138 Muslim scholars; Prince Ghazi bin Muhammad",
        year: "2007",
        era: "rel-later",
        tradition: "islamic",
        tagline: "Love of God and love of neighbour as shared ground for Muslims and Christians.",
        summary:
          "After Pope Benedict XVI's 2006 Regensburg lecture angered many Muslims, 138 Muslim scholars and leaders wrote an open letter to Christian leaders arguing that the two commandments of love of God and love of neighbour, found in both the Bible and the Qur'an, form a common basis for peace. It led to new Catholic–Muslim forums and was one of the most widely endorsed interfaith initiatives. The Document on Human Fraternity (Abu Dhabi, 2019), signed by Pope Francis and al-Azhar's Grand Imam, followed in its line.",
        repliesTo: [
          { id: "rel-nostra-aetate", note: "Answers Vatican II's call for dialogue from the Muslim side." },
          { id: "rel-quran", note: "Takes its title from Qur'an 3:64." },
        ],
      },
    ],
  });
})();

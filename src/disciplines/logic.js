(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "logic",
    name: "Logic",
    shortName: "Logic",
    color: "#047857",
    soft: "#d1fae5",
    subtitle:
      "From the Eleatics, the Organon and the Nyāya Sūtra to Gödel, Turing and machine-checked proofs: how each theory of valid reasoning answered the last",
    emptyIntro:
      "Logic grew up in three places at once: Greece (Aristotle's syllogism and the Stoics' logic of 'if' and 'or'), India (the Nyāya school's five-membered argument, the Buddhist logicians and the Jains) and China (the Mohists and the School of Names). The Greek line passed through Boethius and the Arabic logicians to the scholastics, and Kant thought it complete. Then Boole made logic algebra, Frege gave it quantifiers, Russell found the paradox at its foundations, and Hilbert's program to secure mathematics was answered by Gödel's incompleteness and Turing's undecidability, which also defined the computer. Since then logic has divided into modal and non-classical logics, and the proofs-as-programs line that now runs proof assistants and AI theorem provers.",
    storageKeys: {
      books: "ptree_custom_books_v1:logic",
      progress: "ptree_progress_v1:logic",
    },
    traditions: [
      { id: "greek", label: "Term Logic: Greek, Arabic & Scholastic", color: "#b45309", soft: "#fef3c7" },
      { id: "propositional", label: "Propositional & Algebraic", color: "#0f766e", soft: "#ccfbf1" },
      { id: "indian", label: "Indian: Nyāya, Buddhist, Jain", color: "#c2410c", soft: "#ffedd5" },
      { id: "chinese", label: "Chinese: Mohists & Names", color: "#b91c1c", soft: "#fee2e2" },
      { id: "method", label: "Induction & Method", color: "#4d7c0f", soft: "#ecfccb" },
      { id: "foundations", label: "Foundations of Mathematics", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "nonclassical", label: "Modal & Non-Classical", color: "#7c3aed", soft: "#ede9fe" },
      { id: "computation", label: "Computation & Proof Machines", color: "#475569", soft: "#e2e8f0" },
    ],
    eras: [
      { id: "logic-ancient", label: "Antiquity: Paradox, Syllogism and Disputation", period: "c. 475 – 250 BC", universalEra: "antiquity-roots" },
      { id: "logic-late-antique", label: "Commentators and the Indian Schools", period: "c. 150 – 660 AD", universalEra: "classical-late" },
      { id: "logic-medieval", label: "Arabic, Scholastic and Navya-Nyāya Logic", period: "c. 1020 – 1325", universalEra: "medieval" },
      { id: "logic-early-modern", label: "Method, Combination and Critique", period: "1620 – 1800", universalEra: "early-modern" },
      { id: "logic-algebra", label: "The Algebra of Logic", period: "1837 – 1899", universalEra: "radical-19c" },
      { id: "logic-foundations", label: "The Foundations Crisis", period: "1899 – 1938", universalEra: "twentieth-century" },
      { id: "logic-postwar", label: "Models, Modalities and Machines", period: "1943 – 1987", universalEra: "twentieth-century" },
      { id: "logic-later", label: "Machines That Check Proofs", period: "1990 – Present", universalEra: "later" },
    ],
    corePath: [
      "logic-aristotle",
      "logic-stoics",
      "logic-boethius",
      "logic-avicenna",
      "logic-ockham",
      "logic-leibniz",
      "logic-boole",
      "logic-frege",
      "logic-russell",
      "logic-godel",
      "logic-church-turing",
      "logic-kripke",
      "logic-lean",
    ],
    books: [
      // ── Antiquity ──
      {
        id: "logic-eleatics",
        title: "On Nature and the Paradoxes of Motion",
        author: "Parmenides & Zeno of Elea",
        year: "c. 475 – 450 BC",
        era: "logic-ancient",
        tradition: "greek",
        tagline: "What is not cannot be thought: the first arguments that win by refuting the opposite.",
        summary:
          "Parmenides argued from reason alone that what is not cannot be, so change and plurality are illusions. His pupil Zeno defended him with paradoxes (Achilles and the tortoise, the arrow, the dichotomy) that derive absurdities from the opponent's own premises. This is reductio ad absurdum, the first method of argument that compels assent; Aristotle called Zeno the inventor of dialectic.",
        repliesTo: [],
      },
      {
        id: "logic-names",
        title: "'White Horse Is Not Horse' and the School of Names",
        author: "Gongsun Long & Hui Shi",
        year: "c. 300 BC",
        era: "logic-ancient",
        tradition: "chinese",
        tagline: "Paradoxes about how names fit things.",
        summary:
          "The 'School of Names' (名家, Míngjiā) argued paradoxes about how words relate to things. Gongsun Long's dialogue claims that a white horse is not a horse, since 'white horse' names a colour together with a shape. Hui Shi's ten theses, preserved in the Zhuangzi, include claims about infinite divisibility close to Zeno's.",
        repliesTo: [],
      },
      {
        id: "logic-mohists",
        title: "The Mohist Canons (墨經)",
        author: "The Later Mohists",
        year: "c. 300 BC",
        era: "logic-ancient",
        tradition: "chinese",
        tagline: "Disputation as a discipline: definitions, analogies, and where 'this is that' breaks down.",
        summary:
          "The Later Mohist chapters of the Mozi define disputation (辯, biàn) as deciding which of two contradictory claims fits the facts, since one of them must be right. They give definitions of key terms and rules for extending a claim by analogy (riding a white horse is riding a horse), and they note where such inferences fail: robbers are people, but killing robbers is not killing people. After the Qin unification these texts were neglected for almost two thousand years.",
        repliesTo: [
          { id: "logic-names", note: "Argue against the School of Names that a white horse is a horse, and that one side of a dispute must win." },
        ],
      },
      {
        id: "logic-aristotle",
        title: "Organon: Prior Analytics, On Interpretation, Sophistical Refutations",
        author: "Aristotle",
        year: "c. 350 BC",
        era: "logic-ancient",
        tradition: "greek",
        tagline: "The first formal logic: arguments valid by their form alone.",
        summary:
          "In the Prior Analytics Aristotle shows that some arguments are valid whatever their terms mean: if every A is B and every B is C, every A is C. He uses letters as variables, lists the valid moods of three figures and reduces the rest to the first. On Interpretation sets out the opposition of 'every', 'no', 'some' and 'not every' (later drawn as the square of opposition) and the sea-battle problem of future contingents, and the Sophistical Refutations catalogues fallacies. In 1787 Kant could still say that logic had not advanced a step since.",
        repliesTo: [
          { id: "logic-eleatics", note: "Turns the Eleatics' dialectic into explicit rules; the Sophistical Refutations sorts the tricks of eristic debate." },
        ],
      },
      {
        id: "logic-euclid",
        title: "Elements",
        author: "Euclid",
        year: "c. 300 BC",
        era: "logic-ancient",
        tradition: "foundations",
        tagline: "The axiomatic method: a few definitions and postulates, and everything else proved.",
        summary:
          "Euclid set out Greek geometry as a chain of theorems deduced from definitions, five postulates and common notions. For two thousand years it was the model of rigorous reasoning; Spinoza wrote his Ethics 'in geometrical order'. The fifth (parallel) postulate resisted proof from the others, and non-Euclidean geometry in the 1820s showed it to be independent. Hilbert rebuilt the axioms with modern rigor in 1899.",
        repliesTo: [
          { id: "logic-aristotle", note: "Fits the ideal of demonstrative science in Aristotle's Posterior Analytics: first principles, then proofs." },
        ],
      },
      {
        id: "logic-megarians",
        title: "The Master Argument and the Conditional",
        author: "Diodorus Cronus & Philo the Dialectician",
        year: "c. 300 BC",
        era: "logic-ancient",
        tradition: "propositional",
        tagline: "When is 'if p then q' true? Philo gave the answer modern logic adopted.",
        summary:
          "The Megarian dialecticians argued about conditionals. Philo held that 'if p then q' is false only when p is true and q false: the material conditional of modern truth tables. Diodorus required that it never could be so. His Master Argument used premises about the past and possibility to conclude that only what is or will be true is possible, a challenge to an open future that logicians still try to reconstruct.",
        repliesTo: [
          { id: "logic-aristotle", note: "The Master Argument takes up Aristotle's sea-battle problem and denies that the future is open." },
        ],
      },
      {
        id: "logic-stoics",
        title: "Stoic Logic: the Five Indemonstrables",
        author: "Chrysippus of Soli",
        year: "c. 250 BC",
        era: "logic-ancient",
        tradition: "propositional",
        tagline: "A logic of whole propositions: if p then q; p; therefore q.",
        summary:
          "Aristotle's logic relates terms; the Stoics' relates propositions joined by 'if', 'and' and 'or'. Chrysippus, said to have written over 300 books on logic, reduced valid arguments to five indemonstrable forms (modus ponens, modus tollens and three for conjunction and disjunction) and rules for chaining them, and studied the Liar paradox. Most of this was lost; in the 1930s Łukasiewicz recognized it as an ancestor of the propositional calculus.",
        repliesTo: [
          { id: "logic-megarians", note: "Builds on Megarian dialectic; Chrysippus rejects Diodorus's definition of the possible." },
          { id: "logic-aristotle", note: "Replaces a logic of terms with a logic of propositions." },
        ],
      },

      // ── Commentators and the Indian Schools ──
      {
        id: "logic-nyaya",
        title: "Nyāya Sūtra",
        author: "Akṣapāda Gautama (attributed)",
        year: "c. 2nd c. AD (compiled)",
        era: "logic-late-antique",
        tradition: "indian",
        tagline: "The five-membered argument, and a manual for honest debate.",
        summary:
          "The founding text of the Nyāya ('rule, method') school lists four means of knowledge (perception, inference, comparison, testimony) and the five-membered argument: the hill has fire; because it has smoke; as in a kitchen; so with the hill; therefore the hill has fire. It classifies fallacious reasons and kinds of debate, from honest inquiry to mere wrangling. Vātsyāyana's commentary (c. 450) answered the Buddhist attacks on its theory of knowledge.",
        repliesTo: [],
        repliesToExternal: ["Ānvīkṣikī, the 'science of inquiry' praised in the Arthaśāstra"],
      },
      {
        id: "logic-nagarjuna",
        title: "Mūlamadhyamakakārikā (Fundamental Verses on the Middle Way)",
        author: "Nāgārjuna",
        year: "c. 150 – 250 AD",
        era: "logic-late-antique",
        tradition: "indian",
        tagline: "The tetralemma: it is, it is not, both, neither, and he rejects all four.",
        summary:
          "Indian debate recognized four positions on any question (the catuṣkoṭi). Nāgārjuna, founder of Madhyamaka Buddhism, applies it to causation, motion and the self and rejects every corner, arguing that all things are empty of intrinsic nature. Whether he breaks the law of non-contradiction is still disputed; twentieth-century logicians read the tetralemma through many-valued and paraconsistent logics.",
        repliesTo: [
          { id: "logic-nyaya", note: "His Vaidalyaprakaraṇa ('Grinding to Powder') attacks the sixteen Nyāya categories one by one." },
        ],
      },
      {
        id: "logic-jain",
        title: "Anekāntavāda and Syādvāda: the Sevenfold Predication",
        author: "Jain logicians (Kundakunda, Samantabhadra, Siddhasena)",
        year: "c. 2nd – 6th c. AD",
        era: "logic-late-antique",
        tradition: "indian",
        tagline: "Every claim holds only from some standpoint: 'in some respect, it is'.",
        summary:
          "Jain philosophers held that reality is many-sided (anekānta), so a statement is true only from a standpoint (naya). The 'doctrine of maybe' (syādvāda) qualifies each claim with syāt, 'in some respect', and combines 'is', 'is not' and 'is inexpressible' into seven predications. Modern logicians have compared it to many-valued and paraconsistent systems.",
        repliesTo: [
          { id: "logic-nyaya", note: "Answers the Nyāya and Buddhist demand that a claim be simply true or false." },
          { id: "logic-nagarjuna", note: "Where Nāgārjuna rejects all four corners, the Jains accept each one from its own standpoint." },
        ],
      },
      {
        id: "logic-porphyry",
        title: "Isagoge (Introduction)",
        author: "Porphyry of Tyre",
        year: "c. 270 AD",
        era: "logic-late-antique",
        tradition: "greek",
        tagline: "Genus, species, difference, property, accident, and the question of universals.",
        summary:
          "Porphyry's short introduction to Aristotle's Categories sets out the five predicables. In passing he declined to say whether genera and species exist in reality or only in thought, and that remark, translated by Boethius, began the medieval problem of universals. The 'Tree of Porphyry', dividing substance down to the individual, became the standard diagram of classification.",
        repliesTo: [
          { id: "logic-aristotle", note: "An introduction to the Categories, the first book of the Organon." },
        ],
      },
      {
        id: "logic-boethius",
        title: "Translations, Commentaries and On Hypothetical Syllogisms",
        author: "Boethius",
        year: "c. 510 – 523",
        era: "logic-late-antique",
        tradition: "greek",
        tagline: "Nearly all the logic the Latin West had for six hundred years.",
        summary:
          "Boethius set out to translate all of Plato and Aristotle into Latin and managed most of the Organon, with commentaries on Porphyry and Aristotle and his own treatises on categorical and hypothetical syllogisms and on topics. Until the 12th century this 'old logic' (logica vetus) was almost all the logic Western Europe had.",
        repliesTo: [
          { id: "logic-porphyry", note: "Translates the Isagoge and writes two commentaries on it, passing on the question of universals." },
          { id: "logic-aristotle", note: "Translates the Categories, On Interpretation and the Prior Analytics." },
          { id: "logic-stoics", note: "His treatise on hypothetical syllogisms passes on part of the Stoic logic of 'if' and 'or'." },
        ],
      },
      {
        id: "logic-dignaga",
        title: "Pramāṇasamuccaya (Compendium of Valid Cognition)",
        author: "Dignāga",
        year: "c. 480 – 540",
        era: "logic-late-antique",
        tradition: "indian",
        tagline: "A reason proves only if it has three marks; the 'wheel of reasons' sorts good from bad.",
        summary:
          "Dignāga reformed Buddhist epistemology: only perception and inference are means of knowledge. A valid reason must be present in the subject, present in similar cases and absent from dissimilar ones (trairūpya), and his wheel of reasons (hetucakra) sorts the nine possible combinations into valid, contradictory and inconclusive. He cut the Nyāya argument from five members to three.",
        repliesTo: [
          { id: "logic-nyaya", note: "Reduces the five-membered argument to three and attacks Nyāya realism." },
          { id: "logic-nagarjuna", note: "Works in the Buddhist line but builds a positive theory of knowledge where Nāgārjuna dismantled one." },
        ],
      },
      {
        id: "logic-dharmakirti",
        title: "Pramāṇavārttika (Commentary on Valid Cognition)",
        author: "Dharmakīrti",
        year: "c. 600 – 660",
        era: "logic-late-antique",
        universalEra: "early-medieval",
        tradition: "indian",
        tagline: "A reason works only through a real tie: same nature, or cause and effect.",
        summary:
          "Dharmakīrti grounds Dignāga's three marks in metaphysics: a reason establishes its conclusion only when tied to it by identity of nature (this is an oak, so a tree) or by causation (there is smoke, so fire), with a third kind of inference from non-perception. His works became the basis of logic and monastic debate in Tibet, where debating his texts is still part of training.",
        repliesTo: [
          { id: "logic-dignaga", note: "A commentary that turns Dignāga's three marks into a theory of necessary connection." },
        ],
      },

      // ── Arabic, Scholastic and Navya-Nyāya ──
      {
        id: "logic-farabi",
        title: "Commentaries on Aristotle's Organon",
        author: "al-Fārābī",
        year: "c. 900 – 950",
        era: "logic-medieval",
        universalEra: "medieval",
        tradition: "greek",
        tagline: "Logic is to thought what grammar is to language, but it holds for all nations.",
        summary: "Al-Fārābī explained the whole Organon in Arabic, including the Posterior Analytics that late antique schools had passed over. He defended logic against grammarians who said that Greek logic was only Greek grammar.",
        repliesTo: [
          {
            id: "logic-aristotle",
            note: "Comments on the Organon book by book and puts demonstration, not the syllogism alone, at its centre.",
            cross: true
          },
          {
            id: "logic-porphyry",
            note: "Follows the Alexandrian course of study that begins with Porphyry's Isagoge.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The Baghdad Aristotelian school of Abū Bishr Mattā"
        ]
      },
      {
        id: "logic-avicenna",
        title: "The Logic of The Healing and Pointers and Reminders",
        author: "Avicenna (Ibn Sīnā)",
        year: "c. 1020 – 1037",
        era: "logic-medieval",
        tradition: "greek",
        tagline: "A temporal-modal syllogistic that replaced Aristotle in the Arabic schools.",
        summary:
          "Building on al-Fārābī's commentaries, Avicenna reworked syllogistic around temporal and modal readings ('every A is B as long as it exists', 'as long as it is A') and treated hypothetical syllogisms systematically. From the 12th century Arabic logicians commented on Avicenna rather than Aristotle, and his logic stayed in the madrasa curriculum into modern times.",
        repliesTo: [
          {
            id: "logic-farabi",
            note: "Avicenna wrote in a tradition al-Fārābī had established, and departed from him freely."
          },
          { id: "logic-aristotle", note: "Comments on Aristotle's syllogistic, then departs from it." },
        ],
        repliesToExternal: ["al-Fārābī's commentaries on the Organon (10th c.)"],
      },
      {
        id: "logic-abelard",
        title: "Dialectica",
        author: "Peter Abelard",
        year: "c. 1120",
        era: "logic-medieval",
        tradition: "greek",
        tagline: "What a sentence says can be true or false; universals are meaningful words.",
        summary:
          "Working from Boethius's 'old logic', Abelard developed a logic of propositions centered on the dictum, what a sentence says, and a theory of entailment (consequentia) that demanded a necessary connection between antecedent and consequent. His view that universals are significant words (sermones), not things, shaped the nominalist side of the universals debate.",
        repliesTo: [
          { id: "logic-boethius", note: "Works almost entirely from Boethius's translations and treatises." },
          { id: "logic-porphyry", note: "Answers the question Porphyry left open: universals are words with meaning, not things." },
        ],
      },
      {
        id: "logic-terminists",
        title: "Summulae Logicales: Supposition Theory",
        author: "William of Sherwood & Peter of Spain",
        year: "c. 1230 – 1250",
        era: "logic-medieval",
        tradition: "greek",
        tagline: "What a term stands for in a sentence; and the mnemonic 'Barbara, Celarent'.",
        summary:
          "Once the whole Organon was available in Latin again, the 'terminist' logicians of Paris and Oxford built a theory of the properties of terms, above all supposition: what a term stands for in a given sentence. Peter of Spain's Tractatus became the most used logic textbook of the Middle Ages, and the mnemonic names Barbara, Celarent, Darii and Ferio for the valid syllogisms appear in Sherwood's introduction.",
        repliesTo: [
          { id: "logic-abelard", note: "Develops the semantics of terms begun in twelfth-century schools like Abelard's." },
          { id: "logic-aristotle", note: "Written once the 'new logic' (the Analytics and Sophistical Refutations) was back in Latin." },
        ],
      },
      {
        id: "logic-llull",
        title: "Ars Generalis Ultima (The Ultimate General Art)",
        author: "Ramon Llull",
        year: "c. 1274 – 1308",
        era: "logic-medieval",
        tradition: "computation",
        tagline: "Rotating wheels of concepts meant to generate every truth.",
        summary:
          "Llull designed combinatorial wheels whose rotating rings paired divine attributes and other basic concepts, so every combination could be read off and examined; he hoped these mechanical arguments would convince Muslims and Jews of Christian doctrine. The Art was often ridiculed, but Leibniz took from it the idea of an alphabet of thought whose combinations could be calculated, and historians of computing count it among the ancestors of mechanical reasoning.",
        repliesTo: [],
        repliesToExternal: ["Arabic learning and disputation with Muslim scholars (Llull wrote first in Arabic)"],
      },
      {
        id: "logic-ockham",
        title: "Summa Logicae",
        author: "William of Ockham",
        year: "c. 1323",
        era: "logic-medieval",
        tradition: "greek",
        tagline: "Only individual things exist; terms, spoken or mental, stand for them.",
        summary:
          "Ockham rebuilt terminist logic on nominalist lines: there are no universal things, only individuals and the general signs (spoken, written and mental) that stand for them. The Summa covers terms, propositions and arguments, including a developed theory of consequences, and applies his 'razor' (do not multiply entities without necessity) throughout.",
        repliesTo: [
          { id: "logic-terminists", note: "Takes over supposition theory and makes it nominalist." },
          { id: "logic-abelard", note: "Continues Abelard's view that universals belong to language and thought." },
        ],
      },
      {
        id: "logic-gangesa",
        title: "Tattvacintāmaṇi (The Jewel of Reflection on the Truth)",
        author: "Gaṅgeśa Upādhyāya",
        year: "c. 1325",
        era: "logic-medieval",
        tradition: "indian",
        tagline: "New Nyāya: an exact technical language for inference.",
        summary:
          "Gaṅgeśa founded Navya-Nyāya ('New Nyāya') in Mithila. His analysis of pervasion (vyāpti), the relation that licenses an inference, used a vocabulary of relations, limitors and absences so exact that it became the working language of later Indian scholarship in law, grammar and poetics as well as philosophy. Twentieth-century scholars such as Daniel Ingalls and B. K. Matilal compared it with modern logic.",
        repliesTo: [
          { id: "logic-nyaya", note: "Rebuilds the old Nyāya theory of inference with a new technical language." },
          { id: "logic-dharmakirti", note: "The Buddhist logicians' attacks sharpened Nyāya's account of pervasion." },
        ],
      },

      // ── Method, Combination and Critique ──
      {
        id: "logic-bacon",
        title: "Novum Organum",
        author: "Francis Bacon",
        year: "1620",
        era: "logic-early-modern",
        tradition: "method",
        tagline: "A new organon: induction by tables of instances, against the syllogism.",
        summary:
          "Bacon's title answers Aristotle's Organon. The syllogism, he argued, only rearranges what we already believe; knowledge of nature needs induction that builds tables of presence, absence and degree and eliminates false explanations. He also listed the 'idols' that distort reasoning. The book set the agenda for the inductive logic of Herschel, Whewell and Mill.",
        repliesTo: [
          { id: "logic-aristotle", note: "Offers a 'new instrument' to replace the Organon's syllogism." },
        ],
      },
      {
        id: "logic-port-royal",
        title: "Logic, or the Art of Thinking (the Port-Royal Logic)",
        author: "Antoine Arnauld & Pierre Nicole",
        year: "1662",
        era: "logic-early-modern",
        tradition: "greek",
        tagline: "Logic as the art of judging well; a term's comprehension and its extension.",
        summary:
          "Written at the Jansenist abbey of Port-Royal, this was the most influential logic textbook of early modern Europe. It recast traditional logic in a Cartesian spirit, as an art of thinking clearly rather than a set of formal rules, and distinguished a term's comprehension (the attributes it includes) from its extension (the things it applies to), the origin of 'intension' and 'extension'.",
        repliesTo: [
          { id: "logic-terminists", note: "Keeps the syllogism but discards the scholastic apparatus of supposition." },
        ],
      },
      {
        id: "logic-leibniz",
        title: "Characteristica Universalis and the Calculus Ratiocinator",
        author: "Gottfried Wilhelm Leibniz",
        year: "1666 – 1690",
        era: "logic-early-modern",
        tradition: "computation",
        tagline: "'Let us calculate!': turn disputes into computations in a universal language.",
        summary:
          "In his Dissertation on the Art of Combinations (1666) Leibniz took up Llull's idea and later sketched a universal characteristic: a symbol for every simple concept and a calculus for combining them, so that a dispute could be settled by sitting down and saying 'Calculemus'. Papers of the 1680s contain an algebra of concepts that anticipates Boole. Most of this was printed only around 1900, when Couturat and Russell rediscovered it.",
        repliesTo: [
          { id: "logic-llull", note: "The Art of Combinations starts from Llull's combinatorial wheels." },
          { id: "logic-aristotle", note: "Tries to show syllogistic validity by calculation, with numbers standing for concepts." },
        ],
      },
      {
        id: "logic-kant",
        title: "Critique of Pure Reason (Preface to the Second Edition) and the Jäsche Logic",
        author: "Immanuel Kant",
        year: "1787 / 1800",
        era: "logic-early-modern",
        universalEra: "revolution-idealism",
        tradition: "greek",
        tagline: "Logic has not taken a step forward since Aristotle and seems to be complete.",
        summary:
          "In the 1787 preface Kant remarked that logic had not needed to take a step back since Aristotle, nor been able to take one forward, and so appeared finished. He separated this 'general logic', the bare form of thought, from his own 'transcendental logic' of the categories, and held that arithmetic rests on intuition, not logic. The nineteenth century's algebra and foundations of logic overturned both claims.",
        repliesTo: [
          { id: "logic-aristotle", note: "Declares Aristotle's logic complete." },
          { id: "logic-leibniz", note: "Lectured for forty years in the logic of the Leibniz–Wolff school." },
        ],
      },

      // ── The Algebra of Logic ──
      {
        id: "logic-bolzano",
        title: "Theory of Science (Wissenschaftslehre)",
        author: "Bernard Bolzano",
        year: "1837",
        era: "logic-algebra",
        universalEra: "revolution-idealism",
        tradition: "foundations",
        tagline: "Propositions in themselves, and a definition of logical consequence a century early.",
        summary:
          "Bolzano took logic's objects to be propositions in themselves, independent of minds and language, and defined deducibility by variation: a conclusion follows from premises if every way of varying chosen ideas that makes the premises true also makes the conclusion true. Tarski's 1936 definition of logical consequence is close to it. He also gave early rigorous accounts of continuity and of infinite sets (Paradoxes of the Infinite, 1851).",
        repliesTo: [
          { id: "logic-kant", note: "Rejects Kant's grounding of logic in the mind and of mathematics in intuition." },
          { id: "logic-leibniz", note: "Revives Leibniz's ideal of an objective science of truths." },
        ],
      },
      {
        id: "logic-mill",
        title: "A System of Logic, Ratiocinative and Inductive",
        author: "John Stuart Mill",
        year: "1843",
        era: "logic-algebra",
        tradition: "method",
        tagline: "Inductive logic: the methods of agreement, difference, residues and concomitant variation.",
        summary:
          "Mill argued that all inference is ultimately from particulars to particulars and that the syllogism's major premise already contains its conclusion. His 'methods of experimental inquiry' became the standard account of causal reasoning in science and the social sciences, and the book was a best-selling textbook for half a century.",
        repliesTo: [
          { id: "logic-bacon", note: "Systematizes Bacon's tables of instances into his methods of inquiry." },
          { id: "logic-aristotle", note: "Argues that the syllogism begs the question." },
        ],
      },
      {
        id: "logic-de-morgan",
        title: "Formal Logic and the Logic of Relations",
        author: "Augustus De Morgan",
        year: "1847 / 1860",
        era: "logic-algebra",
        tradition: "propositional",
        tagline: "De Morgan's laws, and inferences the syllogism cannot handle.",
        summary:
          "De Morgan's Formal Logic appeared in 1847, after a bitter priority dispute with William Hamilton over 'quantifying the predicate'. He stated the laws named after him (not both A and B is the same as not-A or not-B) and later argued that syllogistic cannot handle relational inferences such as 'a horse is an animal, so the head of a horse is the head of an animal', opening the logic of relations that Peirce developed.",
        repliesTo: [
          { id: "logic-aristotle", note: "Shows inferences about relations that no syllogism can express." },
        ],
      },
      {
        id: "logic-boole",
        title: "The Mathematical Analysis of Logic and The Laws of Thought",
        author: "George Boole",
        year: "1847 / 1854",
        era: "logic-algebra",
        tradition: "propositional",
        tagline: "Logic as algebra: x × x = x, with 1 for 'everything' and 0 for 'nothing'.",
        summary:
          "Prompted by the quarrel between De Morgan and Hamilton, Boole treated classes and propositions as algebraic symbols obeying laws like those of ordinary algebra plus x² = x, so that valid reasoning became calculation. Jevons, Peirce and Schröder refined his system into what is now called Boolean algebra, and in 1937 Shannon showed that it describes switching circuits, making it the mathematics of digital computers.",
        repliesTo: [
          { id: "logic-de-morgan", note: "Written in response to the De Morgan–Hamilton controversy." },
          { id: "logic-leibniz", kind: "parallel", note: "Reaches the algebra of concepts Leibniz had sketched in papers Boole never saw." },
        ],
      },
      {
        id: "logic-jevons",
        title: "Pure Logic and the Logic Piano",
        author: "William Stanley Jevons",
        year: "1864 / 1869",
        era: "logic-algebra",
        tradition: "computation",
        tagline: "A machine that draws conclusions faster than a person can.",
        summary:
          "Jevons simplified Boole's algebra, making 'or' inclusive, and in 1869 built the 'logic piano', a keyboard machine that, given premises about up to four terms, mechanically eliminated inconsistent combinations and displayed what followed. Shown to the Royal Society in 1870, it was the first machine to solve logical problems faster than a human.",
        repliesTo: [
          { id: "logic-boole", note: "Simplifies Boole's algebra and mechanizes it." },
          { id: "logic-leibniz", note: "Builds the reasoning machine Leibniz imagined." },
        ],
      },
      {
        id: "logic-cantor",
        title: "Set Theory and the Diagonal Argument",
        author: "Georg Cantor",
        year: "1874 – 1897",
        era: "logic-algebra",
        tradition: "foundations",
        tagline: "Some infinities are bigger than others, and diagonalization proves it.",
        summary:
          "Cantor proved in 1874 that the real numbers cannot be listed like the whole numbers, and in 1891 gave the diagonal argument: from any list one can build an item not on it. He developed transfinite cardinals and ordinals and posed the continuum hypothesis. Diagonalization later drove Russell's paradox, Gödel's incompleteness theorems and Turing's proof of undecidability.",
        repliesTo: [
          { id: "logic-bolzano", note: "Praises Bolzano's Paradoxes of the Infinite as a forerunner." },
        ],
      },
      {
        id: "logic-frege",
        title: "Begriffsschrift and the Basic Laws of Arithmetic",
        author: "Gottlob Frege",
        year: "1879 / 1893",
        era: "logic-algebra",
        tradition: "foundations",
        tagline: "Quantifiers and variables: the first complete system of modern predicate logic.",
        summary:
          "Frege's 'concept-script' replaced subject and predicate with function and argument and introduced quantifiers binding variables, which let logic express nested generality ('every number has a greater number') that neither Aristotle nor Boole could. He then tried to derive arithmetic from logic alone. In 1902, as the second volume of the Basic Laws went to press, Russell wrote to him that its Basic Law V led to a contradiction.",
        repliesTo: [
          { id: "logic-boole", note: "Argues that Boole's algebra cannot express content, only abstract relations." },
          { id: "logic-kant", note: "Argues against Kant that arithmetic is analytic, derivable from logic." },
          { id: "logic-leibniz", note: "The preface presents the concept-script as a step toward Leibniz's universal characteristic." },
        ],
      },
      {
        id: "logic-venn",
        title: "Symbolic Logic and the Venn Diagram",
        author: "John Venn",
        year: "1880 / 1881",
        era: "logic-algebra",
        tradition: "propositional",
        tagline: "Overlapping circles show every combination of classes.",
        summary:
          "Venn's 1880 paper drew a region for every possible combination of the classes in a problem and shaded those the premises rule out, improving on Euler's circles, which could not show mere possibilities. His Symbolic Logic (1881) defended Boole's system. Venn diagrams became one of the most widely used images in mathematics and teaching.",
        repliesTo: [
          { id: "logic-boole", note: "Gives Boole's algebra of classes a diagram." },
        ],
        repliesToExternal: ["Leonhard Euler's circle diagrams (Letters to a German Princess, 1768)"],
      },
      {
        id: "logic-peirce",
        title: "On the Algebra of Logic and the Existential Graphs",
        author: "Charles Sanders Peirce",
        year: "1880 – 1896",
        era: "logic-algebra",
        tradition: "propositional",
        tagline: "Quantifiers, relations, truth tables and abduction, independently of Frege.",
        summary:
          "Peirce extended Boole and De Morgan into a logic of relations and, with his student O. H. Mitchell, introduced quantifiers (1883–85) independently of Frege; through Schröder's textbooks his notation, not Frege's, reached Peano and Russell. He showed that all connectives can be built from one, sketched truth tables (1893), noted in 1886 that logic could be done by electrical switches, and named abduction, inference to the best explanation, as a third kind of reasoning.",
        repliesTo: [
          { id: "logic-de-morgan", note: "Develops De Morgan's logic of relations." },
          { id: "logic-boole", note: "Extends Boole's algebra with quantifiers." },
        ],
      },
      {
        id: "logic-peano",
        title: "Axioms for Arithmetic",
        author: "Richard Dedekind & Giuseppe Peano",
        year: "1888 / 1889",
        era: "logic-algebra",
        tradition: "foundations",
        tagline: "Zero, successor and induction: arithmetic from a handful of axioms.",
        summary:
          "Dedekind's 'What Are Numbers and What Should They Be?' (1888) characterized the natural numbers by a successor function and mathematical induction. Peano's Arithmetices principia (1889) stated these as axioms in a new symbolic notation (∈ for membership, a reversed C for implication) that Russell adopted. The Peano axioms became the standard starting point for arithmetic and the target of Gödel's incompleteness theorem.",
        repliesTo: [
          { id: "logic-euclid", note: "Does for arithmetic what Euclid did for geometry." },
          { id: "logic-cantor", note: "Dedekind and Cantor developed set-theoretic ideas in close correspondence." },
        ],
      },

      // ── The Foundations Crisis ──
      {
        id: "logic-hilbert",
        title: "Foundations of Geometry and Hilbert's Program",
        author: "David Hilbert",
        year: "1899 – 1928",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "Axiomatize mathematics, then prove by finite means that the axioms are consistent.",
        summary:
          "Hilbert's Grundlagen der Geometrie (1899) gave Euclid complete modern axioms and studied their consistency and independence through models. His 1900 list of problems and his program of the 1920s aimed to formalize mathematics and prove it consistent by 'finitary' methods, and with Ackermann (1928) he posed the Entscheidungsproblem: is there a mechanical procedure that decides every statement of logic? Gödel and Turing showed the program could not be completed as planned.",
        repliesTo: [
          { id: "logic-euclid", note: "Rebuilds Euclid's geometry on complete axioms." },
          { id: "logic-frege", note: "His exchange with Frege (1899–1900) is about what axioms and definitions are." },
          { id: "logic-cantor", note: "'No one shall expel us from the paradise Cantor has created.'" },
        ],
      },
      {
        id: "logic-russell",
        title: "Russell's Paradox and Principia Mathematica",
        author: "Bertrand Russell & Alfred North Whitehead",
        year: "1902 / 1910 – 1913",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "The set of all sets that are not members of themselves, and three volumes to avoid it.",
        summary:
          "In June 1902 Russell wrote to Frege that the class of all classes not members of themselves both is and is not a member of itself, so Frege's system was inconsistent. His remedy, the theory of types, sorts objects into levels. With Whitehead he spent a decade deriving mathematics from logic in Principia Mathematica (1910–13), which proves 1 + 1 = 2 after several hundred pages and became the system that Gödel's 1931 paper analysed.",
        repliesTo: [
          { id: "logic-frege", note: "Finds the contradiction in Frege's Basic Law V and carries on his logicism." },
          { id: "logic-cantor", note: "The paradox came from applying Cantor's diagonal argument to the set of all sets." },
          { id: "logic-peano", note: "Adopts Peano's notation after meeting him in Paris in 1900." },
        ],
      },
      {
        id: "logic-zermelo",
        title: "Axiomatic Set Theory and the Axiom of Choice",
        author: "Ernst Zermelo",
        year: "1904 / 1908",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "Sets from axioms, not from any condition you like: the basis of ZFC.",
        summary:
          "To prove that every set can be well-ordered, Zermelo (1904) made the axiom of choice explicit, which set off a long controversy. In 1908 he gave axioms for set theory that block Russell's paradox by letting sets be carved only out of sets already given. With Fraenkel's and Skolem's additions (1922) this became ZFC, the system on which most mathematics is now formally based.",
        repliesTo: [
          { id: "logic-cantor", note: "Proves Cantor's well-ordering claim from the axiom of choice." },
          { id: "logic-russell", note: "Avoids the paradox with axioms instead of types." },
        ],
      },
      {
        id: "logic-brouwer",
        title: "Intuitionism: The Unreliability of the Logical Principles",
        author: "L. E. J. Brouwer",
        year: "1907 / 1908",
        era: "logic-foundations",
        tradition: "nonclassical",
        tagline: "To show something exists you must construct it; excluded middle fails for the infinite.",
        summary:
          "Brouwer held that mathematics is a mental construction, so a statement about an infinite domain is true only when proved and false only when refuted; 'p or not p' cannot simply be assumed. His intuitionism rejected parts of classical analysis and fed the 1920s 'foundations crisis' with Hilbert, who said that taking excluded middle from mathematicians was like forbidding a boxer the use of his fists. Heyting formalized intuitionistic logic in 1930, and it later became the logic of type theory and proof assistants.",
        repliesTo: [
          { id: "logic-cantor", note: "Rejects the completed infinite of Cantor's set theory." },
          { id: "logic-hilbert", note: "His 1907 dissertation already criticizes Hilbert's axiomatic approach; they fought through the 1920s." },
        ],
      },
      {
        id: "logic-ci-lewis",
        title: "Strict Implication and the Modal Systems S1–S5",
        author: "C. I. Lewis",
        year: "1918 / 1932",
        era: "logic-foundations",
        tradition: "nonclassical",
        tagline: "'If p then q' should mean that p cannot be true without q.",
        summary:
          "Lewis objected that Principia's material implication lets a false proposition imply anything. His strict implication (A Survey of Symbolic Logic, 1918) required that it be impossible for the antecedent to be true and the consequent false, and Symbolic Logic (1932, with Langford) set out the modal systems S1 to S5 that later logicians gave semantics to.",
        repliesTo: [
          { id: "logic-russell", note: "Attacks the 'paradoxes of material implication' in Principia." },
          { id: "logic-megarians", note: "Revives the Diodorean side of the ancient debate about conditionals." },
        ],
      },
      {
        id: "logic-lukasiewicz",
        title: "Three-Valued Logic and Polish Notation",
        author: "Jan Łukasiewicz",
        year: "1920 / 1924",
        era: "logic-foundations",
        tradition: "nonclassical",
        tagline: "A third truth value for the open future, and arithmetic without brackets.",
        summary:
          "To accommodate Aristotle's sea-battle, Łukasiewicz (1920) added a third value, 'possible', to true and false, starting many-valued logic; the Lwów–Warsaw school he led with Leśniewski and Tarski became the leading center of logic between the wars. His bracket-free prefix notation (1924) became 'Polish notation', whose reverse form later drove stack-based computers and calculators. He also rediscovered Stoic propositional logic.",
        repliesTo: [
          { id: "logic-aristotle", note: "His third value is designed for Aristotle's future sea-battle." },
          { id: "logic-stoics", note: "Shows the Stoics had a propositional calculus." },
        ],
      },
      {
        id: "logic-wittgenstein",
        title: "Tractatus Logico-Philosophicus",
        author: "Ludwig Wittgenstein",
        year: "1921",
        era: "logic-foundations",
        tradition: "propositional",
        tagline: "Logical truths are tautologies that say nothing; truth tables show it.",
        summary:
          "The Tractatus argued that every meaningful proposition is a truth-function of elementary propositions and that the propositions of logic are tautologies, true whatever the facts and so saying nothing about the world. Its truth-table method, published the same year by Emil Post with a proof that propositional logic is complete, became the standard test of propositional validity. The book shaped the Vienna Circle.",
        repliesTo: [
          { id: "logic-frege", note: "'The great works of Frege and the writings of my friend Mr Bertrand Russell'." },
          { id: "logic-russell", note: "Rejects the theory of types as unnecessary once the logic of symbols is understood." },
        ],
        repliesToExternal: ["Emil Post's completeness proof for propositional logic (1921)"],
      },
      {
        id: "logic-godel",
        title: "The Completeness and Incompleteness Theorems",
        author: "Kurt Gödel",
        year: "1930 / 1931",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "First-order logic is complete; arithmetic is not, and cannot prove its own consistency.",
        summary:
          "Gödel's dissertation (1929, published 1930) proved that first-order logic is complete: every valid formula is provable. In 1931 he showed that any consistent formal system strong enough for arithmetic, such as Principia or ZF, contains true statements it cannot prove, by coding a sentence that says of itself that it is unprovable, and that such a system cannot prove its own consistency. Hilbert's program could not be carried out as he had planned.",
        repliesTo: [
          { id: "logic-hilbert", note: "Answers Hilbert's questions of completeness and consistency." },
          { id: "logic-russell", note: "The paper is titled 'On formally undecidable propositions of Principia Mathematica and related systems'." },
          { id: "logic-cantor", note: "The self-referring sentence is built by a diagonal argument." },
          { id: "logic-peano", note: "Arithmetic in the sense of the Peano axioms is the theory that is incomplete." },
        ],
      },
      {
        id: "logic-tarski",
        title: "The Concept of Truth in Formalized Languages",
        author: "Alfred Tarski",
        year: "1933 / 1936",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "'Snow is white' is true if and only if snow is white.",
        summary:
          "Tarski gave a mathematical definition of truth for formal languages, built up from the satisfaction of formulas by objects, and showed that a sufficiently rich language cannot define its own truth predicate without the Liar paradox. His 1936 definition of logical consequence (a conclusion follows if every model of the premises is a model of it) founded model theory.",
        repliesTo: [
          { id: "logic-godel", note: "Truth cannot be defined within the language, as provability can: the semantic side of Gödel's result." },
          { id: "logic-lukasiewicz", note: "Trained in Łukasiewicz's Lwów–Warsaw school." },
          { id: "logic-bolzano", kind: "parallel", note: "His definition of consequence is close to Bolzano's, reached independently." },
        ],
      },
      {
        id: "logic-gentzen",
        title: "Natural Deduction and the Sequent Calculus",
        author: "Gerhard Gentzen",
        year: "1934 / 1936",
        era: "logic-foundations",
        tradition: "foundations",
        tagline: "Proofs as structured objects: introduction and elimination rules, and cut elimination.",
        summary:
          "Gentzen's 'Investigations into Logical Deduction' (1934–35) introduced natural deduction, which mirrors how mathematicians actually argue, and the sequent calculus, whose cut-elimination theorem shows every proof can be made direct. Stanisław Jaśkowski reached natural deduction independently. In 1936 Gentzen proved arithmetic consistent using induction up to the ordinal ε₀, a method beyond Hilbert's finitism. His systems underlie proof theory and proof assistants.",
        repliesTo: [
          { id: "logic-hilbert", note: "Pursues Hilbert's proof theory with new calculi." },
          { id: "logic-godel", note: "Gets around Gödel's second theorem by assuming transfinite induction." },
        ],
      },
      {
        id: "logic-church-turing",
        title: "Undecidability: the Lambda Calculus and Turing Machines",
        author: "Alonzo Church & Alan Turing",
        year: "1936",
        era: "logic-foundations",
        tradition: "computation",
        tagline: "No algorithm decides all of logic, and here is what an algorithm is.",
        summary:
          "Answering Hilbert's Entscheidungsproblem, Church (with his lambda calculus) and Turing (with imaginary machines reading a tape) showed in 1936 that no mechanical procedure can decide whether every statement of first-order logic is provable. Turing's paper also described a universal machine that can simulate any other, the theoretical model of the stored-program computer. The thesis that their equivalent definitions capture 'effectively computable' is called the Church–Turing thesis.",
        repliesTo: [
          { id: "logic-hilbert", note: "Answers the Entscheidungsproblem in the negative." },
          { id: "logic-godel", note: "Builds on Gödel's coding of formulas as numbers." },
          { id: "logic-cantor", note: "The halting argument is another diagonal argument." },
        ],
      },
      {
        id: "logic-shannon",
        title: "A Symbolic Analysis of Relay and Switching Circuits",
        author: "Claude Shannon",
        year: "1937 / 1938",
        era: "logic-foundations",
        tradition: "propositional",
        tagline: "Boolean algebra describes switching circuits: logic becomes hardware.",
        summary:
          "In his MIT master's thesis Shannon showed that circuits of relays and switches obey Boolean algebra: switches in series act as 'and', in parallel as 'or'. Circuit design became algebra, and algebra could be built as circuits, including circuits that add binary numbers. Often called the most important master's thesis of the century, it made logic gates the building blocks of digital computers.",
        repliesTo: [
          { id: "logic-boole", note: "Applies Boolean algebra to relays." },
          { id: "logic-peirce", note: "Peirce had suggested in 1886 that logic could be done with electrical switches." },
        ],
      },

      // ── Models, Modalities and Machines ──
      {
        id: "logic-quine",
        title: "The Critique of Quantified Modal Logic",
        author: "W. V. O. Quine",
        year: "1943 – 1953",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "Necessity belongs to sentences, not things; quantifying into modal contexts is confused.",
        summary:
          "Quine argued that 'necessarily' creates contexts where co-referring terms cannot be swapped: 9 is necessarily greater than 7, and 9 was then the number of planets, yet it is not necessary that the number of planets is greater than 7. Quantified modal logic therefore commits one to 'Aristotelian essentialism'. His challenge set the problem that Kripke's semantics answered; his Methods of Logic (1950) was a standard textbook.",
        repliesTo: [
          { id: "logic-ci-lewis", note: "Attacks the extension of Lewis's modal logic to quantifiers." },
          { id: "logic-russell", note: "Uses Russell's theory of descriptions in his argument." },
        ],
      },
      {
        id: "logic-prior-pnueli",
        title: "Tense Logic and Temporal Logic",
        author: "Arthur Prior & Amir Pnueli",
        year: "1957 / 1977",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "Logic with 'it will be' and 'it was', later used to verify programs.",
        summary:
          "Prior, partly to answer Diodorus's Master Argument, built tense logic with operators for 'it will be the case' and 'it has been the case' (Time and Modality, 1957). In 1977 the computer scientist Amir Pnueli proposed temporal logic for reasoning about programs that run indefinitely, such as operating systems; he received the Turing Award for it in 1996, and temporal logics became the specification language of model checking.",
        repliesTo: [
          { id: "logic-megarians", note: "Prior reconstructs the Master Argument in his tense logic." },
          { id: "logic-ci-lewis", note: "Models tense operators on Lewis's modal operators." },
        ],
      },
      {
        id: "logic-kripke",
        title: "Possible-Worlds Semantics for Modal Logic",
        author: "Saul Kripke",
        year: "1959 / 1963",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "Necessary means true in every accessible world.",
        summary:
          "Kripke, still a teenager when he began, gave modal logic a semantics: a model is a set of possible worlds with an accessibility relation, and 'necessarily p' is true at a world if p is true at every world accessible from it. Conditions on accessibility (reflexive, transitive, symmetric) yield Lewis's systems. Kanger, Hintikka and Montague had related ideas, but Kripke's version became standard and was extended to intuitionistic, epistemic and temporal logics.",
        repliesTo: [
          { id: "logic-ci-lewis", note: "Gives models for Lewis's systems S4 and S5." },
          { id: "logic-quine", note: "Answers Quine's objections to quantified modal logic." },
          { id: "logic-tarski", note: "Extends Tarski's model theory to modal languages." },
        ],
      },
      {
        id: "logic-cohen",
        title: "Forcing and the Independence of the Continuum Hypothesis",
        author: "Paul Cohen",
        year: "1963",
        era: "logic-postwar",
        tradition: "foundations",
        tagline: "Cantor's question cannot be settled by the usual axioms.",
        summary:
          "Gödel had shown in 1938, with his constructible universe, that the continuum hypothesis and the axiom of choice cannot be disproved in ZF. In 1963 Cohen invented forcing, a way of building new models of set theory, and showed they cannot be proved either. Hilbert's first problem had no answer within ZFC; forcing became the main tool of set theory, and Cohen won the Fields Medal in 1966.",
        repliesTo: [
          { id: "logic-zermelo", note: "Shows choice and the continuum hypothesis are independent of Zermelo–Fraenkel set theory." },
          { id: "logic-godel", note: "Completes the independence result Gödel began in 1938." },
          { id: "logic-cantor", note: "Settles the status of Cantor's continuum hypothesis." },
        ],
      },
      {
        id: "logic-zadeh",
        title: "Fuzzy Sets",
        author: "Lotfi A. Zadeh",
        year: "1965",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "Membership comes in degrees between 0 and 1.",
        summary:
          "Zadeh's paper let an element belong to a set to any degree between 0 and 1, giving a logic for vague predicates such as 'tall' or 'hot'. Long dismissed by many logicians, fuzzy control spread through Japanese engineering in the 1980s, from the Sendai subway (1987) to cameras and washing machines.",
        repliesTo: [
          { id: "logic-lukasiewicz", note: "Generalizes many-valued logic to a continuum of values." },
        ],
      },
      {
        id: "logic-robinson",
        title: "Resolution and Logic Programming",
        author: "J. Alan Robinson; Alain Colmerauer & Robert Kowalski",
        year: "1965 / 1972",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "One inference rule a computer can apply, and a programming language made of logic.",
        summary:
          "Robinson's resolution principle (1965) reduced proof search in first-order logic to a single rule plus unification, which made automated theorem proving practical. Colmerauer and Kowalski turned it into logic programming: Prolog (1972) runs a program by proving a query from logical clauses. Prolog was chosen for Japan's Fifth Generation Computer project (1982) and is still used in expert systems and language processing.",
        repliesTo: [
          { id: "logic-church-turing", note: "Searches for proofs mechanically, within the limits undecidability sets." },
          { id: "logic-leibniz", note: "A working calculus ratiocinator for first-order logic." },
        ],
        repliesToExternal: ["Jacques Herbrand's theorem (1930)"],
      },
      {
        id: "logic-curry-howard",
        title: "Proofs as Programs: the Curry–Howard Correspondence",
        author: "Haskell Curry & William Howard",
        year: "1934 / 1969",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "A proof that A implies B is a program that turns evidence for A into evidence for B.",
        summary:
          "Curry noticed in the 1930s that the types of combinators match the axioms of implicational logic. Howard's 1969 manuscript (published 1980) extended this to natural deduction and the typed lambda calculus: propositions correspond to types, proofs to programs, and simplifying a proof to running a program. The correspondence underlies typed functional programming and proof assistants such as Coq, Agda and Lean.",
        repliesTo: [
          { id: "logic-gentzen", note: "Natural deduction proofs correspond to lambda terms." },
          { id: "logic-church-turing", note: "Uses Church's typed lambda calculus." },
          { id: "logic-brouwer", note: "Gives the intuitionist reading of proofs as constructions a computational form." },
        ],
      },
      {
        id: "logic-cook",
        title: "SAT and NP-Completeness",
        author: "Stephen Cook & Leonid Levin",
        year: "1971 / 1973",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "Deciding whether a Boolean formula can be made true is the hardest problem in NP.",
        summary:
          "Cook (1971) and, independently, Levin in the Soviet Union (1973) showed that satisfiability for propositional logic (SAT) is NP-complete: an efficient algorithm for it would give efficient algorithms for every problem whose solutions can be checked quickly. Whether one exists, the P versus NP question, is one of the Clay Millennium Prize problems.",
        repliesTo: [
          { id: "logic-church-turing", note: "Moves from what can be computed at all to what can be computed efficiently." },
          { id: "logic-boole", note: "Asks how hard Boole's propositional calculus is to compute with." },
        ],
      },
      {
        id: "logic-martin-lof",
        title: "Intuitionistic Type Theory",
        author: "Per Martin-Löf",
        year: "1972 / 1984",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "A constructive foundation in which propositions are types.",
        summary:
          "Martin-Löf built a constructive type theory with dependent types, in which a type can depend on a value (lists of length n), so that any mathematical statement can be expressed as a type and proved by constructing a member of it. His theory, and the Calculus of Constructions of Coquand and Huet (1988), became the logical core of proof assistants such as Coq, Agda and Lean.",
        repliesTo: [
          { id: "logic-curry-howard", note: "Extends propositions-as-types to all of mathematics." },
          { id: "logic-brouwer", note: "A formal home for intuitionistic mathematics." },
          { id: "logic-russell", note: "A distant descendant of Russell's theory of types." },
        ],
      },
      {
        id: "logic-counterfactuals",
        title: "Counterfactuals",
        author: "Robert Stalnaker & David Lewis",
        year: "1968 / 1973",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "'If kangaroos had no tails, they would topple over' is true if so in the nearest such worlds.",
        summary:
          "Stalnaker (1968) and Lewis (Counterfactuals, 1973) analysed 'if it were that A, it would be that B' with a similarity ordering of possible worlds: the counterfactual is true if B holds in the worlds most like ours where A holds. Lewis used it to analyse causation (1973). Judea Pearl's structural models of causation later took up the same question by other means.",
        repliesTo: [
          { id: "logic-kripke", note: "Builds on possible-worlds semantics." },
          { id: "logic-ci-lewis", note: "Another answer to the problem of 'if' that material implication fails to capture." },
        ],
      },
      {
        id: "logic-appel-haken",
        title: "The Four Color Theorem by Computer",
        author: "Kenneth Appel & Wolfgang Haken",
        year: "1976",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "A theorem proved with over 1,000 hours of computer time that no one could check by hand.",
        summary:
          "Appel and Haken reduced the four color problem (posed in 1852) to 1,936 configurations and had a computer check them. Philosophers asked whether a proof no one can survey is a proof at all (Tymoczko, 1979). For most mathematicians the question was settled when Georges Gonthier checked the whole proof in the Coq proof assistant (2005).",
        repliesTo: [
          { id: "logic-church-turing", note: "Puts the computer inside a proof." },
        ],
        repliesToExternal: ["Alfred Kempe's flawed proof (1879) and Heinrich Heesch's discharging method"],
      },
      {
        id: "logic-priest",
        title: "The Logic of Paradox and Dialetheism",
        author: "Graham Priest",
        year: "1979 / 1987",
        era: "logic-postwar",
        tradition: "nonclassical",
        tagline: "Some contradictions are true, and logic need not explode.",
        summary:
          "In classical logic a contradiction implies everything. Paraconsistent logics, from Newton da Costa (1963) and the relevance logics of Anderson and Belnap, block that inference. Priest went further: his Logic of Paradox (1979) and In Contradiction (1987) defend dialetheism, the view that some contradictions, such as the Liar sentence, are true. With Jay Garfield he later read Nāgārjuna's tetralemma in these terms.",
        repliesTo: [
          { id: "logic-tarski", note: "Rejects Tarski's hierarchy of languages as the answer to the Liar." },
          { id: "logic-lukasiewicz", note: "Uses a three-valued semantics: true, false and both." },
          { id: "logic-nagarjuna", kind: "reception", note: "Later reads the catuṣkoṭi as a paraconsistent logic." },
        ],
      },
      {
        id: "logic-girard",
        title: "Linear Logic",
        author: "Jean-Yves Girard",
        year: "1987",
        era: "logic-postwar",
        tradition: "computation",
        tagline: "Premises as resources that get used up.",
        summary:
          "Girard's linear logic drops the rules that let a premise be used any number of times, so that 'A implies B' consumes A. It splits the usual connectives into two families and gives a logic of resources and interaction, used in type systems for programming languages, in concurrency and in quantum computation.",
        repliesTo: [
          { id: "logic-gentzen", note: "Comes from analysing the structural rules of the sequent calculus." },
          { id: "logic-curry-howard", note: "Its proofs are programs that use each input exactly once." },
        ],
      },

      // ── Machines That Check Proofs ──
      {
        id: "logic-model-checking",
        title: "Model Checking and SAT Solvers",
        author: "Edmund Clarke, E. Allen Emerson & Joseph Sifakis; the GRASP and Chaff teams",
        year: "1981 / 1996 – 2001",
        era: "logic-later",
        tradition: "computation",
        tagline: "Logic verifies chips and software by exhaustive search.",
        summary:
          "Model checking (Clarke and Emerson, and independently Queille and Sifakis, 1981) checks automatically whether a finite-state system satisfies a temporal-logic specification. After the Pentium division bug of 1994 cost Intel $475 million, chipmakers adopted formal verification. Conflict-driven clause-learning SAT solvers (GRASP 1996, Chaff 2001) handle instances with millions of variables in practice, despite NP-completeness. The founders of model checking shared the 2007 Turing Award.",
        repliesTo: [
          { id: "logic-prior-pnueli", note: "Specifications are written in Pnueli's temporal logic." },
          { id: "logic-cook", note: "Practical SAT solving makes the NP-complete problem routine for industrial instances." },
          { id: "logic-robinson", note: "Clause learning grows out of resolution." },
        ],
      },
      {
        id: "logic-formal-proofs",
        title: "Formal Proofs of the Four Color Theorem and the Kepler Conjecture",
        author: "Georges Gonthier; Thomas Hales and the Flyspeck project",
        year: "2005 / 2014",
        era: "logic-later",
        tradition: "computation",
        tagline: "Every step of a famous proof checked by machine.",
        summary:
          "Gonthier and Werner checked the entire four color proof in the Coq proof assistant (2005). Hales's 1998 proof of Kepler's conjecture on packing spheres relied so heavily on computers that referees said they were only '99% certain'; his Flyspeck project then verified it formally in HOL Light and Isabelle, finishing in 2014.",
        repliesTo: [
          { id: "logic-appel-haken", note: "Answers the doubts about Appel and Haken's proof by checking every step." },
          { id: "logic-martin-lof", note: "Coq's logic extends Martin-Löf-style type theory." },
        ],
      },
      {
        id: "logic-voevodsky",
        title: "Univalent Foundations and Homotopy Type Theory",
        author: "Vladimir Voevodsky",
        year: "2006 – 2013",
        era: "logic-later",
        tradition: "foundations",
        tagline: "Types as spaces and equality as paths: a foundation designed for computers.",
        summary:
          "After finding an error in one of his own published papers, the Fields medalist Voevodsky decided mathematics needed machine-checked proofs. He saw that Martin-Löf's identity types behave like paths in topological spaces and added the univalence axiom, which says equivalent structures are equal. A special year at the Institute for Advanced Study produced the collaborative book Homotopy Type Theory (2013).",
        repliesTo: [
          { id: "logic-martin-lof", note: "Reads Martin-Löf's identity types as homotopy theory." },
          { id: "logic-zermelo", note: "Offers an alternative to set-theoretic foundations." },
        ],
      },
      {
        id: "logic-lean",
        title: "Lean and Mathlib",
        author: "Leonardo de Moura and the mathlib community",
        year: "2013 / 2017 – present",
        era: "logic-later",
        tradition: "computation",
        tagline: "Research mathematics formalized at scale.",
        summary:
          "De Moura began the Lean theorem prover at Microsoft Research in 2013; its community library, mathlib, now holds well over a million lines of formalized mathematics. In the Liquid Tensor Experiment (2020–22) volunteers verified a central theorem of Peter Scholze's condensed mathematics at his request, and in 2023 Terence Tao led a project that formalized a new proof of his in weeks. Formalization moved from a niche into mainstream mathematics.",
        repliesTo: [
          { id: "logic-formal-proofs", note: "Takes formal verification from single famous theorems to whole fields." },
          { id: "logic-martin-lof", note: "Lean's logic is a dependent type theory in Martin-Löf's line." },
        ],
      },
      {
        id: "logic-alphaproof",
        title: "AlphaProof and AI Theorem Proving",
        author: "Google DeepMind",
        year: "2024",
        era: "logic-later",
        tradition: "computation",
        tagline: "A machine reaches Olympiad medal level with machine-checked proofs.",
        summary:
          "At the 2024 International Mathematical Olympiad, DeepMind's AlphaProof, a language model trained by reinforcement learning to write proofs in Lean, and AlphaGeometry 2 together solved four of the six problems, a silver-medal score, with every proof formally checked. In 2025 AI systems reached gold-medal level writing in ordinary language. Pairing statistical models with formal logic, which checks their output, became a main line of AI research.",
        repliesTo: [
          { id: "logic-lean", note: "Writes its proofs in Lean, which checks them." },
          { id: "logic-robinson", note: "Automated theorem proving, with learned search in place of hand-written rules." },
        ],
      },
    ],
  });
})();

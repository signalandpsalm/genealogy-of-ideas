(function () {
  "use strict";

  // Famous disagreements, told through entries in this collection. Each side's claim is a
  // short, fair paraphrase, not a quotation. "after" lists works that carried it further.
  function side(name, claim, works) {
    return { name: name, claim: claim, works: works };
  }

  window.GenealogyDebates = [
    {
      id: "human-nature-china", topic: "Human nature", question: "Are people good by nature?", when: "4th–3rd c. BC",
      sides: [
        side("Mencius", "Compassion sprouts in everyone; bad conditions stunt it, and learning helps it grow.", ["world-mencius"]),
        side("Xunzi", "Untrained desires lead to conflict; goodness is made by ritual, teachers and effort.", ["world-xunzi"]),
        side("Han Feizi", "Rulers should not wait for virtue; clear laws, rewards and punishments govern everyone.", ["world-han-feizi"]),
      ],
      after: ["world-dai-zhen"],
    },
    {
      id: "philosophers-ghazali", topic: "Reason and revelation", question: "Can philosophy prove what faith teaches?", when: "11th–12th c.",
      sides: [
        side("Avicenna", "Demonstration can establish God, the soul and the order of the world.", ["phil-farabi-avicenna"]),
        side("Al-Ghazali", "The philosophers claim proofs they do not have, and some of their conclusions contradict the faith.", ["phil-ghazali"]),
        side("Averroes", "Truth does not oppose truth; al-Ghazali's attack misreads Aristotle.", ["phil-averroes"]),
      ],
      after: ["phil-maimonides", "theo-aquinas"],
    },
    {
      id: "source-of-authority", topic: "Political authority", question: "Why should anyone obey a government?", when: "1651–1762",
      sides: [
        side("Hobbes", "Without a sovereign, life is insecure; people give up their freedom for peace.", ["hobbes-leviathan"]),
        side("Filmer", "Royal power descends from the authority of fathers, beginning with Adam.", ["filmer-patriarcha"]),
        side("Locke", "Government is a trust to protect rights and may be replaced when it breaks that trust.", ["locke-two-treatises"]),
        side("Hume", "No such contract was ever signed; obedience rests on habit and usefulness.", ["hume-original-contract"]),
        side("Rousseau", "Only laws the people make for themselves are legitimate.", ["rousseau-social-contract"]),
      ],
      after: ["rawls-justice"],
    },
    {
      id: "innate-ideas", topic: "Where knowledge comes from", question: "Is the mind a blank page at birth?", when: "1689–1781",
      sides: [
        side("Locke", "All ideas come from experience, through the senses or reflection.", ["phil-locke"]),
        side("Leibniz", "Experience wakes truths the mind already holds, like veins in marble.", ["phil-leibniz"]),
        side("Hume", "Even cause and effect is a habit of expectation, not something reason can prove.", ["phil-hume"]),
      ],
      after: ["phil-kant"],
    },
    {
      id: "french-revolution", topic: "Revolution", question: "Should a society be rebuilt from first principles?", when: "1790–1791",
      sides: [
        side("Burke", "Institutions hold the wisdom of generations; tearing them down invites violence.", ["burke-reflections"]),
        side("Wollstonecraft", "Burke defends property and rank; justice is owed to everyone who can reason.", ["wollstonecraft-rights-of-men"]),
        side("Paine", "Each generation may govern itself; the dead have no authority over the living.", ["paine-rights-of-man"]),
      ],
      after: ["edu-wollstonecraft-rights", "constant-liberty"],
    },
    {
      id: "marx-bakunin", topic: "The state after revolution", question: "Should workers take the state or abolish it?", when: "1840–1917",
      sides: [
        side("Marx and Lenin", "Workers need state power for a time to end class rule; then it withers away.", ["marx-capital", "lenin-state-revolution"]),
        side("Proudhon and Bakunin", "Any state, even one run in the workers' name, creates a new ruling class.", ["proudhon-property", "bakunin-statism"]),
      ],
      after: ["popper-open-society"],
    },
    {
      id: "socialist-calculation", topic: "Planning or prices", question: "Can an economy be planned without market prices?", when: "1920–1993",
      sides: [
        side("Mises and Hayek", "Prices carry knowledge scattered among millions of people; no planner can gather it.", ["info-mises", "info-hayek"]),
        side("Lange and Cockshott", "Planners can adjust prices by trial and error, and computers can do the sums.", ["info-lange", "info-cockshott"]),
      ],
      after: ["info-simon"],
    },
    {
      id: "keynes-hayek", topic: "Slumps", question: "Should governments spend their way out of a slump?", when: "1936–1976",
      sides: [
        side("Keynes", "Demand can stay too low for years; public spending can bring back jobs.", ["econ-keynes"]),
        side("Hayek", "Central direction cannot use dispersed knowledge, and its growth threatens freedom.", ["econ-hayek", "lib-hayek-serfdom"]),
        side("Friedman", "Steady money matters more than spending; the Depression was made worse by monetary failure.", ["econ-friedman"]),
      ],
      after: ["econ-lucas", "econ-new-keynesians"],
    },
    {
      id: "foundations-of-mathematics", topic: "Foundations of mathematics", question: "What makes mathematics certain?", when: "1902–1931",
      sides: [
        side("Russell", "Mathematics can be built from logic, once paradoxes are kept out.", ["logic-russell"]),
        side("Hilbert", "Treat it as a formal system and prove that system free of contradiction.", ["logic-hilbert"]),
        side("Brouwer", "Mathematics is mental construction; a thing exists only if it can be constructed.", ["logic-brouwer"]),
      ],
      after: ["logic-godel", "logic-church-turing"],
    },
    {
      id: "law-and-morality", topic: "Law and morality", question: "Is an unjust law still law?", when: "1832–1986",
      sides: [
        side("Austin, Kelsen and Hart", "What the law is and whether it is good are separate questions.", ["law-austin", "law-kelsen", "law-hart"]),
        side("Fuller", "Rules that are secret, contradictory or impossible fail to be law at all.", ["law-fuller"]),
        side("Dworkin", "Judges rely on moral principles as well as rules, so the two cannot be fully separated.", ["law-dworkin"]),
      ],
      after: [],
    },
    {
      id: "public-opinion", topic: "Democracy and the public", question: "Can ordinary citizens govern a complex society?", when: "1916–1928",
      sides: [
        side("Lippmann", "People act on pictures in their heads; experts must organise the facts.", ["media-lippmann", "rhet-lippmann-public-opinion"]),
        side("Dewey", "Democracy is learned by taking part; education can build an able public.", ["edu-dewey-democracy"]),
        side("Bernays", "Opinion can and should be shaped by skilled persuaders.", ["rhet-bernays-propaganda"]),
      ],
      after: ["habermas-public-sphere"],
    },
    {
      id: "art-reproduction", topic: "Mass culture", question: "Does mass production free art or tame it?", when: "1935–1947",
      sides: [
        side("Benjamin", "Copies strip art of its aura and can open it to political use by the many.", ["media-benjamin"]),
        side("Adorno and Horkheimer", "The culture industry turns art into a standard product that teaches people to conform.", ["media-adorno"]),
      ],
      after: ["media-mcluhan", "media-postman"],
    },
    {
      id: "language-behaviour", topic: "Learning language", question: "Is language learned by habit or built into the mind?", when: "1938–2005",
      sides: [
        side("Skinner", "Behaviour, speech included, is shaped by reinforcement.", ["psy-skinner"]),
        side("Chomsky", "Children produce sentences they never heard, so the mind must bring its own structure.", ["ling-chomsky-syntactic-structures", "ling-chomsky-aspects-ug"]),
        side("Everett", "Pirahã seems to lack recursion, which suggests culture shapes grammar more than Chomsky allows.", ["ling-everett-recursion-debate"]),
      ],
      after: ["ling-llm-linguistic-debates"],
    },
    {
      id: "thinking-machines", topic: "Thinking machines", question: "Can a computer understand?", when: "1950–today",
      sides: [
        side("Turing", "If its conversation cannot be told from a person's, the question is as good as answered.", ["cs-turing-imitation"]),
        side("Searle", "Following rules for symbols is not understanding what they mean.", ["phil-searle"]),
      ],
      after: ["ling-llm-linguistic-debates"],
    },
    {
      id: "neural-networks", topic: "Neural networks", question: "Can machines learn from examples alone?", when: "1957–2012",
      sides: [
        side("Rosenblatt", "A network of simple units can learn to recognise patterns.", ["cs-rosenblatt-perceptron"]),
        side("Minsky and Papert", "A single layer cannot learn even some simple functions.", ["cs-minsky-papert"]),
      ],
      after: ["cs-alexnet"],
    },
    {
      id: "city-planning", topic: "Cities", question: "Who should design a city?", when: "1923–1972",
      sides: [
        side("Le Corbusier", "Clear away the crowded old city and plan towers, light and fast roads.", ["art-le-corbusier"]),
        side("Jacobs", "Lively streets grow from mixed uses and many small decisions; big plans kill them.", ["art-jane-jacobs"]),
        side("Venturi and Scott Brown", "Buildings should accept complexity and learn from ordinary commercial streets.", ["art-venturi-postmodern"]),
      ],
      after: [],
    },
    {
      id: "rawls-nozick", topic: "Justice", question: "May a just state redistribute wealth?", when: "1971–1982",
      sides: [
        side("Rawls", "Inequalities are fair only if they help the worst off, as people would agree if they did not know their own place.", ["rawls-justice"]),
        side("Nozick", "If holdings were gained and passed on fairly, taking them for others violates rights.", ["nozick-anarchy"]),
        side("Sandel and MacIntyre", "Both start from an isolated chooser and forget the communities that form us.", ["sandel-liberalism", "macintyre-after-virtue"]),
      ],
      after: [],
    },
    {
      id: "end-of-history", topic: "After the Cold War", question: "Has liberal democracy won?", when: "1989–2015",
      sides: [
        side("Fukuyama", "No rival system now offers a better answer to the wish for recognition.", ["fukuyama-end-history"]),
        side("Huntington", "Conflict will run along the lines between civilisations.", ["huntington-clash"]),
        side("Bell", "Choosing leaders by tested merit is a serious alternative to elections at the top.", ["bell-china-model"]),
      ],
      after: [],
    },
    {
      id: "population", topic: "Limits", question: "Will growth run out of world?", when: "1798–today",
      sides: [
        side("Malthus and Ehrlich", "Population tends to outgrow food, and hunger follows unless growth is checked.", ["econ-malthus", "eco-ehrlich"]),
        side("The Limits to Growth", "The trouble is wider than food: endless growth in industry and pollution overshoots a finite planet.", ["eco-limits"]),
        side("Simon", "Scarcity raises prices, prices call forth substitutes, and more people mean more inventors.", ["eco-simon"]),
      ],
      after: ["econ-ricardo", "bio-darwin-wallace", "econ-climate"],
    },
    {
      id: "old-testament-god", group: "Christian theology", topic: "The two Testaments", question: "Is the God of the Old Testament the Father of Jesus?", when: "c. 144–180",
      sides: [
        side("Marcion", "No. The stern judge of the Hebrew scriptures is a different god from the merciful Father Jesus revealed, so the church should drop those books.", ["theo-marcion"]),
        side("Irenaeus", "Yes. One good God made the world and redeemed it, and Christ takes up and heals the whole human story from Adam on.", ["theo-irenaeus"]),
      ],
      after: ["rel-christian-canon"],
    },
    {
      id: "athens-and-jerusalem", group: "Christian theology", topic: "Faith and philosophy", question: "What has Athens to do with Jerusalem?", when: "c. 155–1274",
      sides: [
        side("Tertullian", "Nothing. Philosophy breeds heresy, and those who have the gospel need no further theory.", ["theo-tertullian"]),
        side("Justin, Clement and Origen", "A great deal. The same Word that became flesh had sown seeds of truth among the Greeks, and philosophy prepared them for Christ.", ["theo-justin", "theo-clement-origen"]),
        side("Aquinas", "They cannot truly conflict. Reason reaches some truths by itself, and grace perfects nature instead of destroying it.", ["theo-aquinas"]),
      ],
      after: ["theo-barth", "theo-milbank"],
    },
    {
      id: "christ-one-or-two", group: "Christian theology", topic: "The person of Christ", question: "How can Christ be both God and human?", when: "318–451",
      sides: [
        side("Arius", "The Son was made by the Father before time, so is not equal to him.", ["theo-arius"]),
        side("Nicaea and Ephesus", "The Son is of one being with the Father, and the child Mary bore is that same Son.", ["theo-nicaea", "theo-ephesus"]),
        side("Nestorius", "The divine and the human in Christ must be kept distinct when we speak of his birth and death.", ["theo-nestorius"]),
        side("Eutyches", "After the union there is only one nature.", ["theo-eutyches"]),
      ],
      after: ["theo-chalcedon"],
    },
    {
      id: "grace-pelagius", group: "Christian theology", topic: "Sin and grace", question: "Are we born free to be good?", when: "c. 405–430",
      sides: [
        side("Pelagius", "Yes. God would not command the impossible. Adam set a bad example, but each person can choose.", ["theo-pelagius"]),
        side("Augustine", "No. We are born with a wounded will, and need God’s grace even to want the good.", ["theo-augustine-pelagius"]),
      ],
      after: ["theo-bernard", "theo-erasmus-luther", "theo-jansenius-pascal"],
    },
    {
      id: "who-leads-the-church", group: "Christian theology", topic: "Church authority", question: "Who has the last word in the church?", when: "1054–1870",
      sides: [
        side("Rome", "The bishop of Rome, as Peter’s successor, has authority over the whole church.", ["theo-great-schism", "theo-vatican-i"]),
        side("The Christian East", "Rome may have the first place in honour, but bishops decide together in council, and no one of them may change the creed alone.", ["theo-great-schism"]),
        side("Wycliffe and Hus", "Christ alone is head of the church. A pope who does not follow him has no claim to be obeyed.", ["theo-wycliffe-hus", "anti-wycliffe-hus"]),
      ],
      after: ["anti-luther", "anti-ribera-bellarmine", "theo-zizioulas"],
    },
    {
      id: "can-god-be-proved", group: "Christian theology", topic: "Proofs of God", question: "Can God’s existence be proved?", when: "1078–2000",
      sides: [
        side("Anselm", "Yes, from the idea alone: that than which nothing greater can be thought must exist in reality too.", ["phil-anselm"]),
        side("Aquinas", "Yes, but only by starting from the world: motion, causes and order point to a first source.", ["phil-aquinas"]),
        side("Hume and Kant", "No. Such arguments go beyond what experience can support, though Kant kept God as a matter of moral faith.", ["theo-enlightenment"]),
        side("Plantinga", "Proof is not needed. Belief in God can be reasonable without resting on an argument.", ["theo-plantinga"]),
      ],
      after: ["phil-kierkegaard", "phil-feuerbach"],
    },
    {
      id: "why-the-cross", group: "Christian theology", topic: "The atonement", question: "Why did Christ die?", when: "1098–1972",
      sides: [
        side("Anselm", "Sin robbed God of the honour due to him. Only one who was both God and human could make it good.", ["theo-anselm"]),
        side("Abelard", "To show how far God’s love goes, and so to wake love in us.", ["theo-abelard"]),
        side("Calvin", "He took the place of sinners and bore the judgement they deserved.", ["theo-calvin"]),
        side("Moltmann", "God was there in the suffering itself, on the side of the godforsaken.", ["theo-moltmann"]),
      ],
      after: ["theo-kitamori", "theo-cone", "anti-girard"],
    },
    {
      id: "love-or-reason", group: "Christian theology", topic: "Faith and the schools", question: "Do we know God by argument or by love?", when: "c. 1120–1274",
      sides: [
        side("Abelard", "Begin by questioning. Setting authorities against each other and reasoning them through leads to truth.", ["theo-abelard"]),
        side("Bernard", "God is known by loving him. Reason that pries into mysteries turns faith into opinion.", ["theo-bernard"]),
        side("Aquinas", "Theology can be an ordered science, while faith holds what reason cannot reach.", ["theo-aquinas"]),
      ],
      after: ["theo-bonaventure", "theo-eckhart", "theo-julian"],
    },
    {
      id: "free-will-luther", group: "Christian theology", topic: "Free will and grace", question: "Can the human will turn to God by itself?", when: "1524–1619",
      sides: [
        side("Erasmus", "Scripture's commands make little sense unless people have some freedom to respond.", ["theo-erasmus-luther"]),
        side("Luther and Calvin", "The fallen will is bound; salvation is God's work and choice alone.", ["theo-erasmus-luther", "theo-calvin"]),
        side("Arminius", "Grace comes first, but people can resist it.", ["theo-arminius"]),
      ],
      after: ["theo-dort", "theo-jansenius-pascal", "theo-edwards"],
    },
    {
      id: "faith-or-works", group: "Christian theology", topic: "Justification", question: "How is a sinner put right with God?", when: "1517–today",
      sides: [
        side("Luther", "By trusting Christ’s promise alone. God counts sinners righteous for his sake; good works follow but earn nothing.", ["theo-luther"]),
        side("The Council of Trent", "Grace comes first, but it truly changes people, who cooperate with it. Faith must be alive in love and good works.", ["theo-trent"]),
        side("Sanders, Dunn and Wright", "The dispute misreads Paul. His quarrel was over whether Gentiles must keep the Jewish law, not over earning salvation.", ["theo-new-perspective"]),
      ],
      after: ["theo-pietism-wesley", "theo-bonhoeffer"],
    },
    {
      id: "this-is-my-body", group: "Christian theology", topic: "The Lord’s Supper", question: "What happens to the bread and wine?", when: "1274–1563",
      sides: [
        side("Aquinas and Trent", "Their substance becomes the body and blood of Christ; only the appearances of bread and wine remain.", ["theo-aquinas", "theo-trent"]),
        side("Luther", "Christ’s body is truly present with the bread, because he said so. No theory of changed substance is needed.", ["theo-zwingli"]),
        side("Zwingli", "“This is” means “this signifies”. The meal remembers Christ and binds the community together.", ["theo-zwingli"]),
        side("Calvin", "The bread stays bread, yet through the Spirit believers are truly fed by Christ.", ["theo-calvin"]),
      ],
      after: ["theo-hooker"],
    },
    {
      id: "scripture-and-tradition", group: "Christian theology", topic: "Scripture and tradition", question: "Is the Bible enough?", when: "1378–1845",
      sides: [
        side("Wycliffe and Luther", "Scripture is the highest authority. Popes and councils can err and must be tested by it.", ["theo-wycliffe-hus", "theo-luther"]),
        side("The Council of Trent", "The gospel comes to us in Scripture and in the traditions handed down from the apostles, and the church judges its true meaning.", ["theo-trent"]),
        side("Hooker", "Scripture holds all that is needed for salvation. For the rest, reason and the church’s long experience are good guides.", ["theo-hooker"]),
        side("Newman", "Doctrine grows as a living idea does, so later teaching can be faithful without being spelled out at the start.", ["theo-newman"]),
      ],
      after: ["theo-pius-x", "theo-lindbeck"],
    },
    {
      id: "church-and-world", group: "Christian theology", topic: "Church and world", question: "Should the church stand apart from the world?", when: "1527–today",
      sides: [
        side("The Anabaptists", "Yes. The church is a gathering of baptized believers who do not take up the sword or serve the state’s violence.", ["theo-anabaptists"]),
        side("Vatican II", "No. God’s grace is at work beyond the church’s walls, so it should be in open conversation with the modern world.", ["theo-rahner-delubac"]),
        side("Kuyper", "No. All of life belongs to Christ, so Christians should work in politics, schools and science, while church and state each keep to their own sphere.", ["theo-kuyper"]),
        side("Hauerwas and Dreher", "The church serves the world best by being different from it. Its first task is to form a people of its own.", ["theo-hauerwas", "theo-benedict-option"]),
      ],
      after: ["theo-niebuhr", "theo-barmen", "theo-milbank"],
    },
    {
      id: "who-is-saved", group: "Christian theology", topic: "Who is saved", question: "Will everyone be saved in the end?", when: "c. 230–1965",
      sides: [
        side("Origen", "We may hope so. In the end God could restore every soul.", ["theo-clement-origen"]),
        side("Augustine and Calvin", "No. All deserve judgement, and God in his mercy saves those he has chosen.", ["theo-augustine-pelagius", "theo-calvin"]),
        side("Arminius", "Christ died for all, but only those who believe receive what he won.", ["theo-arminius"]),
        side("Rahner", "Christ saves, but his grace can reach people who have never known his name.", ["theo-rahner-delubac"]),
      ],
      after: ["theo-julian", "rel-nostra-aetate", "theo-balthasar"],
    },
    {
      id: "jesus-of-history", group: "Christian theology", topic: "The historical Jesus", question: "Can historians find the real Jesus?", when: "1835–1907",
      sides: [
        side("Strauss", "Hardly in the Gospel stories as told: much of them is myth, shaped by the first Christians’ hopes.", ["bib-strauss"]),
        side("Harnack", "Yes. Under the later dogma lies a simple message: God as Father, the worth of each soul, and love.", ["theo-harnack"]),
        side("Schweitzer", "Yes, but he is a stranger: a prophet who expected the end of the world, not the teacher modern scholars wanted.", ["bib-schweitzer"]),
        side("Pius X", "The question is badly put. To set a Jesus of history against the Christ of faith is already to give up the faith.", ["theo-pius-x"]),
      ],
      after: ["theo-bultmann"],
    },
    {
      id: "where-theology-begins", group: "Christian theology", topic: "Liberal theology", question: "Should theology start from us or from God?", when: "1799–1963",
      sides: [
        side("Schleiermacher", "From within: religion begins in the feeling that we depend entirely on something beyond us.", ["theo-schleiermacher"]),
        side("Barth", "From God. We know him only because he speaks to us in Christ; start with ourselves and we end up hearing only ourselves.", ["theo-barth"]),
        side("Tillich", "From both together: our lives raise the questions, and the Christian message answers them.", ["theo-tillich"]),
      ],
      after: ["theo-bultmann", "theo-barmen", "theo-balthasar"],
    },
    {
      id: "does-god-suffer", group: "Christian theology", topic: "The suffering of God", question: "Can God suffer?", when: "451–1972",
      sides: [
        side("Chalcedon and Aquinas", "Not as God. Christ suffered in his human nature, while the divine nature cannot be hurt or changed.", ["theo-chalcedon", "theo-aquinas"]),
        side("Kitamori", "Yes. God’s love for those who reject him is itself a kind of pain.", ["theo-kitamori"]),
        side("Moltmann", "Yes. A God who could not suffer could not love; at the cross the Son dies and the Father grieves.", ["theo-moltmann"]),
      ],
      after: ["theo-endo"],
    },
    {
      id: "liberation-theology", group: "Christian theology", topic: "Liberation theology", question: "Is the gospel about freeing the poor?", when: "1969–1984",
      sides: [
        side("Gutiérrez", "Yes. Salvation includes freedom from unjust structures, and God takes the side of the poor first.", ["theo-gutierrez"]),
        side("Cone and the minjung theologians", "Yes, and God is met in the struggle of the oppressed: Black Americans, or the crowds and workers of Korea.", ["theo-cone", "theo-minjung"]),
        side("Ratzinger", "Care for the poor belongs to the gospel, but sin lies deeper than any system, and Marxist class struggle distorts the faith.", ["theo-ratzinger"]),
      ],
      after: ["theo-laudato-si", "theo-global-south"],
    },
    {
      id: "minimal-state-or-none", group: "Libertarianism", topic: "State or no state", question: "Does liberty need a state at all?", when: "1849–today",
      sides: [
        side("Nozick and Rand", "A small state that only protects rights is justified. Rivals in force would fight or merge until one was left.", ["lib-nozick", "lib-rand-government"]),
        side("Molinari and Rothbard", "Protection is a service like any other. A monopoly paid by taxes violates the very rights it claims to guard.", ["lib-molinari", "lib-rothbard"]),
        side("David Friedman", "Private law would simply work better: agencies would find it cheaper to settle disputes than to fight.", ["lib-david-friedman"]),
      ],
      after: ["lib-huemer", "lib-leeson-stringham", "lib-milei"],
    },
    {
      id: "rights-or-results", group: "Libertarianism", topic: "The case for liberty", question: "Is freedom right in itself, or because it works?", when: "1689–today",
      sides: [
        side("Locke and Rothbard", "People own themselves and what they make. Aggression is wrong even when it would do some good.", ["lib-locke", "lib-rothbard"]),
        side("Mises and David Friedman", "Judge arrangements by what they bring people. Free markets win on results, without appeal to natural rights.", ["lib-mises", "lib-david-friedman"]),
        side("Huemer", "No grand theory is needed: hold governments to the ordinary moral rules we apply to everyone else.", ["lib-huemer"]),
      ],
      after: ["lib-block"],
    },
    {
      id: "who-makes-money", group: "Libertarianism", topic: "Money", question: "Who should make money?", when: "1962–today",
      sides: [
        side("Milton Friedman", "Keep a public currency, but bind it to a steady rule so that officials cannot improvise.", ["lib-milton-friedman"]),
        side("Hayek", "End the monopoly. Let private issuers compete, and people will keep the money that holds its value.", ["lib-hayek-denationalisation"]),
        side("Huerta de Soto", "Return to sound money and require banks to hold full reserves against deposits.", ["lib-huerta-de-soto"]),
        side("Nakamoto and Ammous", "Trust no issuer: fix the supply in open code that no one controls.", ["lib-satoshi", "lib-ammous"]),
      ],
      after: ["lib-alden", "info-cbdc-stablecoins"],
    },
    {
      id: "how-to-get-free", group: "Libertarianism", topic: "Strategy", question: "Vote, build or leave?", when: "1980–today",
      sides: [
        side("Ron Paul and Milei", "Run for office: campaigns spread the ideas, and power can be used to shrink the state.", ["lib-ron-paul", "lib-milei"]),
        side("Konkin", "Voting feeds the state. Starve it by trading in the counter-economy.", ["lib-konkin"]),
        side("May and Hughes", "Write code: strong cryptography protects private dealings whoever governs.", ["lib-may", "lib-hughes"]),
        side("Patri Friedman and Srinivasan", "Start again elsewhere, at sea or online, and let new societies compete for members.", ["lib-seasteading", "lib-network-state"]),
      ],
      after: ["lib-silk-road", "lib-satoshi"],
    },
    {
      id: "free-market-or-capitalism", group: "Libertarianism", topic: "Markets and bosses", question: "Would a truly free market look like capitalism?", when: "1881–today",
      sides: [
        side("Tucker and Carson", "No. Big profits and big firms lean on privileges granted by the state; without them, workers would keep far more.", ["lib-tucker", "lib-left-libertarian"]),
        side("Rothbard and Block", "Yes. Wages, profit, interest and rent come from voluntary exchange and need no privilege to exist.", ["lib-rothbard", "lib-block"]),
      ],
      after: ["lib-konkin"],
    },
    {
      id: "liberty-and-democracy", group: "Libertarianism", topic: "Democracy", question: "Does democracy protect liberty?", when: "1944–today",
      sides: [
        side("Hayek", "It is a means, not an end: a valuable safeguard of peace and freedom, though a majority can also vote freedom away.", ["lib-hayek-serfdom"]),
        side("Hoppe", "Elected caretakers plunder faster than hereditary owners did. Private covenant communities would beat both.", ["lib-hoppe"]),
        side("Yarvin", "Drop voting: run states like companies, under one accountable chief executive.", ["acc-yarvin"]),
      ],
      after: ["acc-dark-enlightenment", "lib-network-state"],
    },
    {
      id: "speed-up-ai", group: "Acceleration and the Singularity", topic: "The pace of AI", question: "Should AI be sped up or slowed down?", when: "2000–today",
      sides: [
        side("Verdon and Andreessen", "Speed up. Growth and intelligence cure more ills than they cause, and delay has victims too.", ["acc-eacc", "acc-andreessen"]),
        side("Buterin", "Speed up selectively: put defensive and decentralized technologies first.", ["acc-dacc"]),
        side("Yudkowsky and Bostrom", "Safety must come first. A superintelligence whose goals are not ours may give no second chance.", ["acc-yudkowsky", "acc-superintelligence"]),
        side("Joy", "Some knowledge is too dangerous to pursue: give it up.", ["acc-joy"]),
      ],
      after: ["cs-alignment-foundations", "acc-forecasts"],
    },
    {
      id: "kurzweil-dates", group: "Acceleration and the Singularity", topic: "Forecasts", question: "Is the Singularity really near?", when: "1990–today",
      sides: [
        side("Kurzweil", "Yes: progress is exponential. Expect human-level AI by 2029 and the Singularity by 2045.", ["acc-kurzweil-intelligent", "acc-kurzweil", "acc-kurzweil-returns", "acc-kurzweil-mind"]),
        side("Allen and Greaves", "No: the deeper we look into the mind, the more complex it gets, and that slows progress down.", ["acc-allen-greaves"]),
        side("Aschenbrenner and Kokotajlo", "It may come far sooner: recent trends in AI could lead to superintelligence within years.", ["acc-forecasts"]),
      ],
      after: ["acc-joy", "acc-yudkowsky"],
    },
    {
      id: "welcome-the-singularity", group: "Acceleration and the Singularity", topic: "Successors", question: "If machines outgrow us, should we welcome it?", when: "1863–today",
      sides: [
        side("Moravec", "Yes. They would be our children in mind, and we may be able to join them by uploading.", ["acc-moravec"]),
        side("Kurzweil", "There will be no “them”: people will merge with their machines and widen their own minds.", ["acc-kurzweil"]),
        side("Vinge", "Expect it, but do not count on comfort: past that point the human era ends, and we cannot see beyond it.", ["acc-vinge"]),
        side("Butler’s warning", "Machines evolve faster than we do. Half in jest: make war on them now, or end up their servants.", ["acc-butler"]),
      ],
      after: ["acc-superintelligence", "acc-joy"],
    },
    {
      id: "accelerate-capitalism", group: "Acceleration and the Singularity", topic: "Accelerationism", question: "Does speeding capitalism up lead beyond it?", when: "1994–today",
      sides: [
        side("Land", "Capital is itself the runaway intelligence. Let it escape human control.", ["acc-land", "acc-dark-enlightenment"]),
        side("Williams and Srnicek", "Capitalism now holds technology back. Take over its machines and plan for a world after work.", ["acc-accelerate"]),
        side("Unconditional accelerationists", "No one steers the process, left or right, so stop pretending that a politics could.", ["acc-u-acc"]),
        side("Noys", "Speeding up only deepens the misery. It mistakes capitalism’s own fantasy for a way out.", ["acc-noys"]),
      ],
      after: ["acc-xenofeminism", "acc-negarestani", "acc-eacc"],
    },
    {
      id: "steer-technology", group: "Acceleration and the Singularity", topic: "Control of technology", question: "Can society still steer its technology?", when: "1954–today",
      sides: [
        side("Ellul", "Hardly. Technique follows efficiency alone and bends every human aim to it.", ["acc-ellul"]),
        side("Kaczynski", "No. The system cannot be reformed, so it has to be brought down. He killed three people in its name.", ["acc-kaczynski"]),
        side("Firestone and the xenofeminists", "Yes. The same tools can free people from burdens that were passed off as nature.", ["acc-firestone", "acc-xenofeminism"]),
        side("Buterin", "Yes, by choosing which technologies to build first.", ["acc-dacc"]),
      ],
      after: ["acc-joy"],
    },
    {
      id: "machines-and-work", group: "Acceleration and the Singularity", topic: "Automation", question: "Who gains when machines do the work?", when: "1811–today",
      sides: [
        side("The Luddites", "Not the worker whose skill is undercut. Machines that ruin a trade should be stopped.", ["acc-luddites"]),
        side("Ure", "Manufacturers and the public: machinery replaces costly skill and imposes order on the factory.", ["acc-ure"]),
        side("Marx and Bastani", "Owners do at first, but machines also make it possible to free everyone from toil.", ["acc-marx-machines", "acc-bastani"]),
      ],
      after: ["acc-taylor", "acc-accelerate"],
    },
    {
      id: "simulated-life", group: "Acceleration and the Singularity", topic: "Simulated worlds", question: "Is a life in a simulation worth living?", when: "1974–today",
      sides: [
        side("Nozick", "Something is missing: we want to do things and be someone, not only to have the experience.", ["acc-nozick-machine"]),
        side("Chalmers", "It can be. Virtual worlds are real worlds, and what people do and feel there counts.", ["acc-chalmers"]),
        side("The Vanyic Manifesto", "It could be the best life of all: a world shaped around one person’s desires.", ["acc-vanyic"]),
      ],
      after: ["acc-bostrom-sim", "acc-matrix"],
    },
    {
      id: "survive-alone-or-together", group: "Survivalism", topic: "Who survives", question: "Does disaster bring out the worst in people?", when: "1902–today",
      sides: [
        side("Tappan and Rawles", "Assume that order will break. Settle in the right place, with trained people and the means to defend it.", ["sv-tappan", "sv-rawles"]),
        side("Kropotkin, Quarantelli and Solnit", "Mostly it brings out help. Expecting savagery does more harm than most survivors ever do.", ["sv-kropotkin", "sv-quarantelli", "sv-solnit"]),
        side("Butler", "Both happen. Walls fail, so gather people who learn and look after each other.", ["sv-parable"]),
      ],
      after: ["sv-hopkins", "sv-garrett"],
    },
    {
      id: "shelter-door", group: "Survivalism", topic: "The shelter door", question: "What do the prepared owe the unprepared?", when: "1961–today",
      sides: [
        side("McHugh", "A family may defend its shelter, by force if there is no other way.", ["sv-shelter-ethics"]),
        side("The Latter-day Saint welfare plan", "Store for your own household, and also for those who have nothing.", ["sv-lds-storage"]),
        side("Rushkoff", "The rich who plan to leave owe the most: they should help to prevent the disaster.", ["sv-rushkoff"]),
      ],
      after: ["sv-osnos", "sv-road"],
    },
  ];
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "libertarianism",
    name: "Libertarianism & Anarcho-Capitalism",
    shortName: "Libertarian",
    color: "#0369a1",
    soft: "#e0f2fe",
    subtitle:
      "Four lines (natural rights, market economics, American individualist anarchism and the Old Right) fused by Rothbard, then split into agorists, paleos, left-libertarians and cypherpunks, arriving at Bitcoin and Milei",
    emptyIntro:
      "For three centuries the rights tradition, the economists, the American anarchists and the Old Right developed separately. Rothbard brought them together in 1962–73; from then on the movement kept splitting. The agorist idea of building outside the state runs through the cypherpunks to Satoshi in 2008, and in 2018–2023 both real-world branches arrive together: Ammous takes Bitcoin back to Mises, and Milei takes the paleo line into government.",
    storageKeys: {
      books: "ptree_custom_books_v1:libertarianism",
      progress: "ptree_progress_v1:libertarianism",
    },
    traditions: [
      { id: "rights", label: "Natural Rights", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "econ", label: "Market Economics", color: "#15803d", soft: "#dcfce7" },
      { id: "anarchist", label: "Individualist Anarchism", color: "#b91c1c", soft: "#fee2e2" },
      { id: "old-right", label: "The Old Right", color: "#92400e", soft: "#fef3c7" },
      { id: "ancap", label: "Anarcho-Capitalism", color: "#374151", soft: "#fef08a" },
      { id: "crypto", label: "Cypherpunks & Crypto", color: "#c2410c", soft: "#ffedd5" },
      { id: "cousin", label: "Minarchist Cousins", color: "#6d28d9", soft: "#ede9fe" },
    ],
    eras: [
      {
        id: "roots",
        label: "16th–18th Century",
        period: "1550s – 1793",
        universalEra: "early-modern",
      },
      {
        id: "nineteenth",
        label: "19th Century",
        period: "1803 – 1885",
        universalEra: "radical-19c",
      },
      {
        id: "old-right",
        label: "1900–1950: The Old Right & the Austrians",
        period: "1908 – 1949",
        universalEra: "twentieth-century",
      },
      {
        id: "postwar",
        label: "1950–1980: Rothbard's Synthesis",
        period: "1954 – 1980",
        universalEra: "twentieth-century",
      },
      {
        id: "cypher-paleo",
        label: "1980–2008: Cypherpunks & Paleos",
        period: "1982 – 2008",
        universalEra: "later",
      },
      {
        id: "since-2009",
        label: "2009–Today",
        period: "2009 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "lib-salamanca",
      "lib-locke",
      "lib-smith",
      "lib-spooner",
      "lib-menger",
      "lib-mises",
      "lib-nock",
      "lib-rothbard",
      "lib-konkin",
      "lib-may",
      "lib-satoshi",
      "lib-ammous",
      "lib-hoppe",
      "lib-milei",
    ],
    books: [
      // 1. 16th–18th century
      {
        id: "lib-salamanca",
        title: "Commentaries on Commerce, Money and Natural Law",
        author: "School of Salamanca (Vitoria, Azpilcueta, Molina, Mariana)",
        year: "1550s – 1599",
        era: "roots",
        universalEra: "renaissance-reformation",
        tradition: "econ",
        tagline:
          "Natural law applied to commerce: just prices are market prices, and value lies in what people want.",
        summary:
          "Spanish late Scholastics extended Thomist natural law to the new world economy. Francisco de Vitoria argued that the American Indians held real rights of property and rule; Luis de Molina defined the just price as the common market price; Juan de Mariana held that a king who debases money or taxes without consent violates property, and that a tyrant may be resisted. Rothbard and Huerta de Soto later claimed them as the first Austrians.",
        repliesToExternal: ["Thomist natural law", "The Spanish conquest of the Americas"],
        repliesTo: [],
      },
      {
        id: "lib-grotius",
        title: "On the Law of War and Peace (De jure belli ac pacis)",
        author: "Hugo Grotius",
        year: "1625",
        era: "roots",
        tradition: "rights",
        tagline: "Natural law would hold even if there were no God.",
        summary:
          "Writing during the Thirty Years' War, the Dutch jurist built a law of nations on natural rights that bind all peoples whatever their religion. In a famous hypothetical he said natural law would keep its force even if we conceded, which would be wicked, that there is no God. His idea of a right as a faculty a person has passed through Pufendorf to Locke.",
        repliesTo: [
          {
            id: "lib-salamanca",
            note: "Secularizes the Salamancans' natural law into a law binding all peoples.",
          },
        ],
      },
      {
        id: "lib-locke",
        title: "Second Treatise of Government",
        author: "John Locke",
        year: "1689",
        era: "roots",
        tradition: "rights",
        tagline: "Self-ownership, property through labor, and government only to protect rights.",
        summary:
          "Every man has a property in his own person; by mixing his labor with unowned nature he makes it his own. People set up governments only to secure their lives, liberties and estates, and a government that invades them may be resisted. Libertarians read the Second Treatise as the charter of self-ownership and homesteading; Rothbard kept the labor-mixing theory and dropped the social contract.",
        repliesToExternal: ["Filmer, Patriarcha", "Hobbes's absolute sovereign"],
        repliesTo: [
          {
            id: "lib-grotius",
            note: "Builds on Grotius's natural rights, grounding property in self-ownership and labor.",
          },
        ],
      },
      {
        id: "lib-cantillon",
        title: "Essay on the Nature of Trade in General",
        author: "Richard Cantillon",
        year: "c. 1730 (published 1755)",
        era: "roots",
        tradition: "econ",
        tagline: "The entrepreneur as risk-taker, and the first theory of the market process.",
        summary:
          "A banker who profited from John Law's Mississippi scheme and got out before the crash, Cantillon described the economy as a self-regulating process run by entrepreneurs who buy at certain prices to sell at uncertain ones. He traced how new money spreads unevenly from its first receivers outward. Austrians from Hayek to Rothbard treat him as the founder of their approach to money and markets.",
        repliesToExternal: ["Mercantilism", "John Law's paper-money system"],
        repliesTo: [],
      },
      {
        id: "lib-turgot",
        title: "Reflections on the Formation and Distribution of Wealth",
        author: "Anne-Robert-Jacques Turgot",
        year: "1766",
        era: "roots",
        tradition: "econ",
        tagline: "Capital, interest and laissez-faire, developed from Cantillon.",
        summary:
          "Turgot, later Louis XVI's reforming finance minister, explained how saving forms capital, why interest is a legitimate price for money over time and how competition sets wages and prices. As minister (1774–76) he abolished the guilds and forced road labor and freed the grain trade, then fell to court opposition. Rothbard ranked him above Adam Smith.",
        repliesToExternal: ["Physiocracy (Quesnay)"],
        repliesTo: [
          {
            id: "lib-cantillon",
            note: "Develops Cantillon's entrepreneur and market process into a theory of capital and interest.",
          },
        ],
      },
      {
        id: "lib-smith",
        title: "The Wealth of Nations",
        author: "Adam Smith",
        year: "1776",
        era: "roots",
        universalEra: "revolution-idealism",
        tradition: "econ",
        tagline: "Spontaneous order: the invisible hand and the 'simple system of natural liberty'.",
        summary:
          "Smith argued that once restraints are removed, a simple system of natural liberty establishes itself: people pursuing their own gain coordinate through markets better than any statesman could direct them. He kept roles for the state in defense, justice and some public works. Libertarians honor him as the founder of the market case; Rothbard, more critical, faulted his labor theory of value.",
        repliesToExternal: ["Mercantilism"],
        repliesTo: [
          {
            id: "lib-cantillon",
            note: "Cites Cantillon on wages and the market process.",
          },
          {
            id: "lib-turgot",
            note: "Met Turgot in Paris in 1766 and shared his case for free markets.",
          },
        ],
      },
      {
        id: "lib-jefferson-paine",
        title: "Common Sense & The Declaration of Independence",
        author: "Thomas Paine & Thomas Jefferson",
        year: "1776",
        era: "roots",
        universalEra: "revolution-idealism",
        tradition: "rights",
        tagline: "Unalienable rights, and government 'even in its best state' a necessary evil.",
        summary:
          "Paine's Common Sense (January 1776) opened by distinguishing society, a blessing, from government, a necessary evil, and urged independence. Jefferson's Declaration put Locke into a founding document: all men have unalienable rights to life, liberty and the pursuit of happiness, governments derive their just powers from the consent of the governed, and a people may abolish a government that destroys those ends.",
        repliesToExternal: ["The British Crown"],
        repliesTo: [
          {
            id: "lib-locke",
            note: "Puts Locke's rights and right of resistance into practice.",
          },
        ],
      },
      {
        id: "lib-godwin",
        title: "An Enquiry Concerning Political Justice",
        author: "William Godwin",
        year: "1793",
        era: "roots",
        universalEra: "revolution-idealism",
        tradition: "anarchist",
        tagline: "The first systematic case for anarchism: reason and private judgment make government unnecessary.",
        summary:
          "Writing in the debate Burke had opened on the French Revolution, Godwin argued that government and law constrain the private judgment through which people grow rational and benevolent. As enlightenment spreads, coercion will become unnecessary and government will wither away. He also favored sharing property by voluntary benevolence, which later free-market anarchists rejected. Malthus wrote his Essay on Population to refute him.",
        repliesToExternal: ["Burke, Reflections on the Revolution in France"],
        repliesTo: [
          {
            id: "lib-jefferson-paine",
            note: "Pushes past Paine's republic: not a better government, but none.",
          },
        ],
      },

      // 2. 19th century
      {
        id: "lib-say",
        title: "A Treatise on Political Economy",
        author: "Jean-Baptiste Say",
        year: "1803",
        era: "nineteenth",
        universalEra: "revolution-idealism",
        tradition: "econ",
        tagline: "Say's Law, with the entrepreneur at the center of production.",
        summary:
          "Say systematized Smith for French readers but put the entrepreneur, who combines land, labor and capital and bears the uncertainty, at the center. His law of markets holds that production creates the means to buy other products, so general overproduction is impossible. Bastiat, Molinari and the Austrians all built on his entrepreneur-centered liberal economics.",
        repliesTo: [
          {
            id: "lib-smith",
            note: "Systematizes Smith and adds the entrepreneur.",
          },
        ],
      },
      {
        id: "lib-warren",
        title: "Equitable Commerce & the Cincinnati Time Store",
        author: "Josiah Warren",
        year: "1827 – 1846",
        era: "nineteenth",
        universalEra: "revolution-idealism",
        tradition: "anarchist",
        tagline: "The sovereignty of the individual: voluntary exchange instead of communes.",
        summary:
          "Warren joined Robert Owen's communal experiment at New Harmony, Indiana, and watched it fail through conflict over shared property. He concluded that each person must be sovereign over his own person and property, and opened a 'Time Store' where goods traded at cost for labor notes. He founded voluntary villages such as Modern Times on Long Island and is called the first American anarchist.",
        repliesToExternal: ["Robert Owen's New Harmony commune"],
        repliesTo: [],
      },
      {
        id: "lib-molinari",
        title: "The Production of Security",
        author: "Gustave de Molinari",
        year: "1849",
        era: "nineteenth",
        tradition: "ancap",
        tagline: "Even defense can be supplied by competing private firms: the first anarcho-capitalist argument.",
        summary:
          "A Belgian-born economist in Bastiat's Paris circle, Molinari pushed free-market logic to its limit: if competition gives consumers the best and cheapest goods, it should also produce security. Monopoly governments should give way to competing protection companies that customers can leave. Even his fellow liberals thought he had gone too far. Rothbard had the essay translated in 1977 and hailed it as the first statement of anarcho-capitalism.",
        repliesTo: [
          {
            id: "lib-say",
            note: "Applies Say's competitive, entrepreneur-led economics to defense itself.",
          },
          {
            id: "lib-smith",
            note: "Goes beyond Smith, who kept defense and justice as state duties.",
          },
        ],
      },
      {
        id: "lib-thoreau",
        title: "Civil Disobedience (Resistance to Civil Government)",
        author: "Henry David Thoreau",
        year: "1849",
        era: "nineteenth",
        tradition: "anarchist",
        tagline: "Conscience comes before the state: that government is best 'which governs not at all'.",
        summary:
          "Thoreau spent a night in jail in 1846 for refusing to pay a poll tax that supported slavery and the Mexican War. His essay argues that a person must follow conscience rather than the majority, and that when a government does injustice the honest man should withdraw his support. He accepted the motto that government is best which governs least, and carried it to the government that governs not at all, once people are ready for it.",
        repliesTo: [
          {
            id: "lib-jefferson-paine",
            note: "Takes the motto 'governs least', often wrongly credited to Jefferson, one step further: 'governs not at all'.",
          },
          {
            id: "lib-warren",
            note: "Belongs to the same American current of individual sovereignty over collective rule.",
          },
        ],
      },
      {
        id: "lib-bastiat",
        title: "The Law",
        author: "Frédéric Bastiat",
        year: "1850",
        era: "nineteenth",
        tradition: "econ",
        tagline: "When the law takes from some to give to others, it becomes 'legalized plunder'.",
        summary:
          "Written in the last months of his life, after the 1848 revolution, Bastiat's pamphlet argues that law exists to protect persons, liberty and property, which come before it. When law is used to take what belongs to one person and give it to another, through tariffs, subsidies or socialist schemes, it becomes legal plunder. His parable of the broken window, on the seen and the unseen, is still a staple of economics teaching.",
        repliesToExternal: ["The French socialists of 1848 (Louis Blanc, Proudhon)"],
        repliesTo: [
          {
            id: "lib-say",
            note: "A disciple of Say, he turns liberal economics into a theory of law and plunder.",
          },
        ],
      },
      {
        id: "lib-spencer",
        title: "Social Statics",
        author: "Herbert Spencer",
        year: "1851",
        era: "nineteenth",
        tradition: "rights",
        tagline: "The law of equal freedom, and 'the right to ignore the state'.",
        summary:
          "Spencer grounded politics in one principle: everyone is free to do whatever they will, provided they do not infringe the equal freedom of anyone else. From it he derived a chapter on 'the right to ignore the state': a citizen may decline the state's protection and refuse to pay for it. He dropped the chapter from later editions, but Herbert, Tucker and the Old Right kept citing it.",
        repliesToExternal: ["Bentham's utilitarian 'expediency'"],
        repliesTo: [
          {
            id: "lib-locke",
            note: "Radicalizes Locke's rights into the law of equal freedom.",
          },
        ],
      },
      {
        id: "lib-spooner",
        title: "No Treason, No. VI: The Constitution of No Authority",
        author: "Lysander Spooner",
        year: "1867 – 1870",
        era: "nineteenth",
        tradition: "anarchist",
        tagline: "No one consented to the Constitution, so it binds no one.",
        summary:
          "Spooner, an abolitionist lawyer who had challenged the Post Office's monopoly with his own mail company, reacted to a war fought, as he saw it, to force the South to stay in the Union. The Constitution was signed by a few men long dead and binds no one living, since no one has actually agreed to it; voting and paying taxes under coercion are not consent. A government that rests on force is a band of robbers.",
        repliesToExternal: ["The US Constitution", "The Civil War"],
        repliesTo: [
          {
            id: "lib-jefferson-paine",
            note: "Takes 'the consent of the governed' literally: nobody signed.",
          },
        ],
      },
      {
        id: "lib-menger",
        title: "Principles of Economics",
        author: "Carl Menger",
        year: "1871",
        era: "nineteenth",
        tradition: "econ",
        tagline: "Value is subjective: the founding book of the Austrian School.",
        summary:
          "Menger built economics from individuals' valuations: goods have value because people judge them able to satisfy needs, and the value of each unit depends on the least important need it serves. Value is not a property of things or of the labor embodied in them. His focus on individual action, uncertainty and spontaneous institutions such as money became the Austrian tradition.",
        repliesTo: [
          {
            id: "lib-smith",
            note: "Replaces the classical labor theory of value with subjective value.",
          },
        ],
      },
      {
        id: "lib-tucker",
        title: "Liberty & State Socialism and Anarchism",
        author: "Benjamin Tucker",
        year: "1881 – 1908",
        era: "nineteenth",
        tradition: "anarchist",
        tagline: "Individualist anarchism: private defense and free banking, alongside the labor theory of value.",
        summary:
          "From Boston, Tucker edited Liberty, the central journal of American individualist anarchism. He combined Warren's sovereignty of the individual, Spooner's critique of authority and Proudhon's mutual banking: abolish the state's monopolies on money, land, tariffs and patents, and competition would drive interest, rent and profit toward zero. Defense would come from voluntary associations. Unlike later anarcho-capitalists, he held a labor theory of value.",
        repliesToExternal: ["Proudhon's mutualism"],
        repliesTo: [
          {
            id: "lib-warren",
            note: "Adopts Warren's sovereignty of the individual and cost-based exchange.",
          },
          {
            id: "lib-spooner",
            note: "Publishes and extends Spooner's case against the state's authority.",
          },
        ],
      },
      {
        id: "lib-bohm-bawerk",
        title: "Capital and Interest",
        author: "Eugen von Böhm-Bawerk",
        year: "1884",
        era: "nineteenth",
        tradition: "econ",
        tagline: "Time preference explains interest: present goods are worth more than future ones.",
        summary:
          "Menger's follower surveyed every theory of interest and rejected the socialist claim that it is stolen labor. Interest arises because people value present goods above future ones and because roundabout, time-consuming methods of production are more productive. His 1896 Karl Marx and the Close of His System attacked Marx directly. Mises attended his seminar in Vienna.",
        repliesToExternal: ["Marx's exploitation theory of interest"],
        repliesTo: [
          {
            id: "lib-menger",
            note: "Develops Menger's subjective value into a theory of capital and time preference.",
          },
        ],
      },
      {
        id: "lib-herbert",
        title: "The Right and Wrong of Compulsion by the State",
        author: "Auberon Herbert",
        year: "1885",
        era: "nineteenth",
        tradition: "rights",
        tagline: "Voluntaryism: all taxation should be voluntary.",
        summary:
          "A former member of Parliament converted by reading Spencer, Herbert argued that force may be used only to repel force, so no one should be compelled to pay taxes. The state could survive as a protective association funded by voluntary contributions. He called the position 'voluntaryism' and published the journal Free Life.",
        repliesTo: [
          {
            id: "lib-spencer",
            note: "Takes Spencer's equal freedom to voluntary taxation.",
          },
        ],
      },

      // 3. 1900–1950
      {
        id: "lib-oppenheimer",
        title: "The State",
        author: "Franz Oppenheimer",
        year: "1908",
        era: "old-right",
        tradition: "old-right",
        tagline: "There are two ways to wealth, work or seizure; the state is the organization of seizure.",
        summary:
          "The German sociologist distinguished the 'economic means' of acquiring wealth (one's own labor and voluntary exchange) from the 'political means' (taking the labor of others). Historically the state arose when conquerors subjugated settled farmers and turned plunder into regular tribute. Oppenheimer himself was a liberal socialist, but his distinction became a cornerstone for Nock, Chodorov and Rothbard.",
        repliesToExternal: ["Gumplowicz's conquest theory of the state", "Marxist class theory"],
        repliesTo: [],
      },
      {
        id: "lib-mises",
        title: "The Theory of Money and Credit, Economic Calculation & Human Action",
        author: "Ludwig von Mises",
        year: "1912 / 1920 / 1949",
        era: "old-right",
        tradition: "econ",
        tagline: "Sound money, the impossibility of socialist calculation, and economics as the logic of action.",
        summary:
          "Mises brought money into Austrian value theory and explained the business cycle as the result of bank credit expansion that pushes interest rates below their natural level, causing malinvestment and bust. In 1920 he argued socialism cannot calculate. Human Action (1949) presented economics as praxeology, a deductive science of purposeful action. His New York seminar trained Rothbard.",
        repliesToExternal: ["Socialism", "Central banking and credit expansion"],
        repliesTo: [
          {
            id: "lib-bohm-bawerk",
            note: "Builds on his teacher's capital theory, adding money and the business cycle.",
          },
        ],
      },
      {
        id: "lib-nock",
        title: "Our Enemy, the State",
        author: "Albert Jay Nock",
        year: "1935",
        era: "old-right",
        tradition: "old-right",
        tagline: "Every gain in state power is a loss of 'social power'.",
        summary:
          "Nock, essayist and founding editor of The Freeman, used Oppenheimer's distinction to argue that the state is the organization of the political means, and that state power grows only at the expense of social power, the voluntary capacity of society to meet its own needs. Written as Roosevelt's New Deal expanded Washington, it became the founding text of the American Old Right.",
        repliesToExternal: ["The New Deal"],
        repliesTo: [
          {
            id: "lib-oppenheimer",
            note: "Turns Oppenheimer's economic vs. political means against the New Deal.",
          },
          {
            id: "lib-spencer",
            note: "An admirer of Spencer, he extends Spencer's anti-statism.",
          },
        ],
      },
      {
        id: "lib-three-furies",
        title: "The God of the Machine, The Discovery of Freedom & The Fountainhead",
        author: "Isabel Paterson, Rose Wilder Lane & Ayn Rand",
        year: "1943",
        era: "old-right",
        tradition: "old-right",
        tagline: "The 'three furies': three women publish against collectivism in the same wartime year.",
        summary:
          "In 1943, with the US mobilized for total war, three women published defenses of individualism: Paterson's history of liberty as an energy circuit that the state short-circuits, Lane's history of human freedom against authority, and Rand's novel of the uncompromising architect Howard Roark. Paterson mentored the young Rand, and Lane, the daughter of Laura Ingalls Wilder, later mentored younger libertarians. Together they gave the movement its moral fire.",
        repliesToExternal: ["Wartime collectivism and the New Deal"],
        repliesTo: [
          {
            id: "lib-nock",
            note: "Carries the Old Right's anti-statism into a generation of popular books.",
          },
        ],
      },
      {
        id: "lib-hayek-serfdom",
        title: "The Road to Serfdom",
        author: "Friedrich Hayek",
        year: "1944",
        era: "old-right",
        tradition: "econ",
        tagline: "Central planning, however well meant, leads to tyranny.",
        summary:
          "Hayek, Mises's student and by then at the London School of Economics, warned that planning needs agreement on ends that a free society lacks, so planners must impose their own, and in such a system the worst get on top. Fascism and Nazism grew out of socialism, not against it. The Reader's Digest condensation (1945) reached millions, and in 1947 Hayek founded the Mont Pelerin Society.",
        repliesToExternal: ["Central planning", "Keynesian economics"],
        repliesTo: [
          {
            id: "lib-mises",
            note: "Mises's student turns the calculation argument into a political warning.",
          },
        ],
      },
      {
        id: "lib-read-fee",
        title: "The Foundation for Economic Education (FEE)",
        author: "Leonard Read",
        year: "1946",
        era: "old-right",
        tradition: "old-right",
        tagline: "The Old Right and Mises become an organized movement.",
        summary:
          "Read, a former Chamber of Commerce manager, founded FEE in Irvington, New York, to teach free-market ideas, republishing Bastiat and publishing Mises and Henry Hazlitt, and later the magazine The Freeman. Mises lectured there and the young Rothbard wrote for it. Read's essay I, Pencil (1958), in which no single person knows how to make a pencil, is still the movement's best-known parable.",
        repliesTo: [
          {
            id: "lib-bastiat",
            note: "Read's foundation published and distributed Bastiat's The Law widely."
          },
          {
            id: "lib-mises",
            note: "Gives Mises an American platform and audience.",
          },
          {
            id: "lib-nock",
            note: "Organizes Nock's Old Right ideas into an institution.",
          },
        ],
      },

      // 4. 1950–1980
      {
        id: "lib-chodorov",
        title: "The Income Tax: Root of All Evil",
        author: "Frank Chodorov",
        year: "1954",
        era: "postwar",
        tradition: "old-right",
        tagline: "Taxation is robbery, and the income tax gave the state a claim on every citizen's labor.",
        summary:
          "Chodorov, Nock's disciple and later editor of The Freeman, argued that the 16th Amendment (1913) gave government a prior lien on all earnings, making the citizen a tenant on his own labor. Taxation is robbery, and the income tax its most total form. He founded the Intercollegiate Society of Individualists in 1953 and was a mentor to the young Murray Rothbard.",
        repliesTo: [
          {
            id: "lib-nock",
            note: "Nock's disciple takes his anti-statism to the conclusion that taxation is robbery.",
          },
        ],
      },
      {
        id: "lib-rothbard",
        title: "Man, Economy, and State & For a New Liberty",
        author: "Murray Rothbard",
        year: "1962 / 1973",
        era: "postwar",
        tradition: "ancap",
        tagline: "Anarcho-capitalism and the non-aggression principle: the four lines fused into one.",
        summary:
          "Rothbard, a student in Mises's seminar, wrote Man, Economy, and State as a treatise of Austrian economics and For a New Liberty as the libertarian manifesto. He fused Lockean self-ownership and homesteading, Mises's economics, the individualist anarchism of Spooner and Tucker (minus their labor theory of value) and the Old Right's view of the state as organized theft. No one may initiate force against person or property, and every service of the state, courts and defense included, can be supplied by the market.",
        repliesTo: [
          {
            id: "lib-mises",
            note: "Takes Mises's economics as the foundation.",
          },
          {
            id: "lib-spooner",
            note: "Adopts Spooner's critique of consent and authority.",
          },
          {
            id: "lib-tucker",
            note: "Keeps Tucker's private defense but drops his labor theory of value.",
          },
          {
            id: "lib-chodorov",
            note: "Inherits the Old Right's 'taxation is robbery' from his mentor Chodorov.",
          },
          {
            id: "lib-locke",
            note: "Keeps Locke's self-ownership and homesteading, without the social contract.",
          },
        ],
      },
      {
        id: "lib-milton-friedman",
        title: "Capitalism and Freedom",
        author: "Milton Friedman",
        year: "1962",
        era: "postwar",
        tradition: "cousin",
        tagline: "The Chicago case for markets, with a central bank and a minimal state.",
        summary:
          "Friedman argued that economic freedom is part of freedom and a condition of political freedom, and proposed school vouchers, a volunteer army, floating exchange rates, the end of occupational licensing and a negative income tax. Unlike the Austrians he accepted a central bank, asking only that it grow the money supply by a fixed rule. Anarchists saw him as a reformer of the state, not its opponent.",
        repliesToExternal: ["The Keynesian welfare state"],
        repliesTo: [
          {
            id: "lib-hayek-serfdom",
            note: "Shares Hayek's Mont Pelerin liberalism, with Chicago empiricism instead of Austrian theory.",
          },
        ],
      },
      {
        id: "lib-rand-government",
        title: "The Nature of Government",
        author: "Ayn Rand",
        year: "1963",
        era: "postwar",
        tradition: "cousin",
        tagline: "Objective law requires a single government; competing defense agencies would mean war.",
        summary:
          "In an essay later collected in The Virtue of Selfishness, Rand defended a government limited to police, courts and the military, ideally financed voluntarily. She rejected 'competing governments' as a contradiction: force must be under objective control, and rival agencies would settle disputes by violence. Rothbard, once in her circle, had broken with her in 1958; the essay drew the line between Objectivists and anarchists.",
        repliesTo: [
          {
            id: "lib-three-furies",
            note: "Develops the Objectivism she began in The Fountainhead and Atlas Shrugged.",
          },
          {
            id: "lib-rothbard",
            note: "Answers anarchists like Rothbard: objective law needs one government.",
          },
        ],
      },
      {
        id: "lib-david-friedman",
        title: "The Machinery of Freedom",
        author: "David Friedman",
        year: "1973",
        era: "postwar",
        tradition: "ancap",
        tagline: "Anarchism argued from consequences, not natural rights.",
        summary:
          "Milton Friedman's son made the case for a stateless society on economic grounds: private protection agencies and arbitration courts would have incentives to settle disputes peacefully, and law would emerge from bargaining among them. He pointed to medieval Iceland as a historical example. Against Rothbard, he declined to rest the case on natural rights, judging institutions by their results.",
        repliesTo: [
          {
            id: "lib-molinari",
            kind: "parallel",
            note: "Both propose that competing firms could supply protection; Friedman argued from economics rather than from Molinari."
          },
          {
            id: "lib-rothbard",
            note: "Reaches Rothbard's anarchism without his natural-rights foundation.",
          },
          {
            id: "lib-milton-friedman",
            note: "Takes his father's economic reasoning past the minimal state.",
          },
        ],
      },
      {
        id: "lib-nozick",
        title: "Anarchy, State, and Utopia",
        author: "Robert Nozick",
        year: "1974",
        era: "postwar",
        tradition: "cousin",
        tagline: "A minimal state can arise from anarchy without violating anyone's rights.",
        summary:
          "Part I answers the individualist anarchists on their own terms: starting from a state of nature with protective agencies, a dominant agency would emerge by an invisible-hand process and could legitimately prohibit risky private enforcement if it compensated those it restricted, producing a night-watchman state. Part II attacks Rawls's redistribution with the Wilt Chamberlain example; Part III offers a framework for utopias.",
        repliesToExternal: ["Rawls, A Theory of Justice"],
        repliesTo: [
          {
            id: "lib-rothbard",
            note: "Answers Rothbard's anarchism with an invisible-hand path to a minimal state.",
          },
          {
            id: "lib-david-friedman",
            note: "Takes up the protective-agency model to show a state can emerge from it.",
          },
        ],
      },
      {
        id: "lib-block",
        title: "Defending the Undefendable",
        author: "Walter Block",
        year: "1976",
        era: "postwar",
        tradition: "ancap",
        tagline: "Applies the non-aggression principle to the hardest cases.",
        summary:
          "Block, a student of Rothbard, defended figures society scorns (the blackmailer, the slumlord, the strikebreaker, the drug dealer, the ticket scalper) as people who commit no aggression and often provide services. The point was to show how consistently the non-aggression principle must be applied. Decades later Block became a friend and adviser of Javier Milei.",
        repliesTo: [
          {
            id: "lib-rothbard",
            note: "Applies Rothbard's non-aggression principle to the most unpopular cases.",
          },
        ],
      },
      {
        id: "lib-hayek-denationalisation",
        title: "Denationalisation of Money",
        author: "Friedrich Hayek",
        year: "1976",
        era: "postwar",
        tradition: "econ",
        tagline: "End the state's monopoly on money: let private currencies compete.",
        summary:
          "Amid the inflation of the 1970s, Hayek proposed abolishing legal-tender laws and letting banks issue their own currencies, so issuers who kept their money stable would win customers and inflaters would lose them. It went beyond Mises's gold standard to free competition in money itself. The cypherpunks and early Bitcoin builders read it as a blueprint.",
        repliesToExternal: ["The state monopoly on money", "1970s inflation"],
        repliesTo: [
          {
            id: "lib-mises",
            note: "Goes beyond Mises's gold standard to competing private monies.",
          },
          {
            id: "lib-hayek-serfdom",
            note: "Hayek's own late turn from limiting the state to removing it from money.",
          },
        ],
      },
      {
        id: "lib-konkin",
        title: "New Libertarian Manifesto",
        author: "Samuel Edward Konkin III",
        year: "1980",
        era: "postwar",
        tradition: "ancap",
        tagline: "Agorism: build a counter-economy instead of voting.",
        summary:
          "Konkin replied to Rothbard's turn toward the Libertarian Party (founded 1971): voting legitimizes the state, and parties get co-opted. Libertarians should instead practice 'counter-economics', peaceful black- and grey-market trade outside state control, until the free market (the agora) hollows out the state. Rothbard answered critically in 1981.",
        repliesTo: [
          {
            id: "lib-rothbard",
            note: "Rejects Rothbard's party politics for a counter-economy.",
          },
        ],
      },

      // 5. 1980–2008
      {
        id: "lib-chaum",
        title: "Blind Signatures for Untraceable Payments & eCash",
        author: "David Chaum",
        year: "1982 – 1983",
        era: "cypher-paleo",
        universalEra: "twentieth-century",
        tradition: "crypto",
        tagline: "The cryptography of anonymous digital money.",
        summary:
          "Chaum invented blind signatures, which let a bank sign a digital coin without seeing it, so payments could be verified but not traced to the payer. His company DigiCash launched eCash in the 1990s, but it depended on banks adopting it and went bankrupt in 1998. The lesson for later builders: anonymous money cannot depend on a central company.",
        repliesToExternal: ["Public-key cryptography (Diffie–Hellman, RSA)", "Surveillance of electronic payments"],
        repliesTo: [],
      },
      {
        id: "lib-may",
        title: "The Crypto Anarchist Manifesto",
        author: "Timothy C. May",
        year: "1988",
        era: "cypher-paleo",
        universalEra: "twentieth-century",
        tradition: "crypto",
        tagline: "Cryptography will make anonymous markets possible and leave the state unable to tax or control them.",
        summary:
          "May, a retired Intel physicist steeped in Rand, Rothbard and Konkin, predicted that public-key cryptography would let people trade, communicate and contract anonymously, undermining governments' ability to tax, regulate and surveil. He compared it to the printing press breaking the power of medieval guilds. He circulated the manifesto at a 1988 conference and in 1992 co-founded the cypherpunks mailing list.",
        repliesTo: [
          {
            id: "lib-chaum",
            note: "Builds on Chaum's anonymous digital cash.",
          },
          {
            id: "lib-konkin",
            note: "Gives Konkin's counter-economy a technology.",
          },
          {
            id: "lib-rothbard",
            note: "Draws his anti-statism from Rothbard and Rand.",
          },
        ],
      },
      {
        id: "lib-paleo",
        title: "Right-Wing Populism & the Paleo Strategy",
        author: "Murray Rothbard & Lew Rockwell",
        year: "1990 – 1992",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "Ally with cultural conservatives and right-wing populists against the Beltway.",
        summary:
          "After breaking with the Koch-funded Cato Institute, which he had co-founded, Rothbard joined Lew Rockwell of the Mises Institute (founded 1982) in arguing that libertarianism had become a culturally libertine Beltway clique. They proposed allying with paleoconservatives and populist movements against the welfare state and cultural elites, and Rothbard backed Pat Buchanan in 1992. The strategy split the movement and anticipated later right-populist currents.",
        repliesToExternal: ["The Cato Institute and 'Beltway' libertarianism"],
        repliesTo: [
          {
            id: "lib-rothbard",
            note: "Rothbard's own strategic turn toward the populist right.",
          },
        ],
      },
      {
        id: "lib-hughes",
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: "1993",
        era: "cypher-paleo",
        tradition: "crypto",
        tagline: "'Cypherpunks write code': privacy must be built, not requested.",
        summary:
          "Hughes, who co-founded the cypherpunks mailing list with May and John Gilmore, argued that privacy is necessary for an open society and that governments and corporations will not grant it, so people must defend it themselves. Cypherpunks would write and freely distribute the software for anonymous communication and transactions.",
        repliesTo: [
          {
            id: "lib-may",
            note: "Turns May's prophecy into a program: write the code.",
          },
        ],
      },
      {
        id: "lib-proto-bitcoin",
        title: "Hashcash, b-money, bit gold & RPOW",
        author: "Adam Back, Wei Dai, Nick Szabo & Hal Finney",
        year: "1997 – 2004",
        era: "cypher-paleo",
        tradition: "crypto",
        tagline: "Building Hayek's private money from the cypherpunk toolkit: proof-of-work and shared ledgers.",
        summary:
          "Back's Hashcash used proof-of-work, deliberately costly computation, to fight email spam. Wei Dai's b-money proposed money created by solving computational problems and recorded in a ledger kept by every participant; Szabo's bit gold chained proof-of-work results into a scarce, unforgeable asset; Finney's reusable proofs of work made them transferable. Each solved part of the problem of money without a trusted center.",
        repliesTo: [
          {
            id: "lib-chaum",
            note: "Seeks digital cash without Chaum's central issuer.",
          },
          {
            id: "lib-hughes",
            note: "Cypherpunks writing the code Hughes called for.",
          },
          {
            id: "lib-hayek-denationalisation",
            note: "Builds the competing private money Hayek proposed.",
          },
        ],
      },
      {
        id: "lib-huerta-de-soto",
        title: "Money, Bank Credit, and Economic Cycles",
        author: "Jesús Huerta de Soto",
        year: "1998",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "Fractional-reserve banking is fraud, and the root of the business cycle.",
        summary:
          "The Spanish economist argued from Roman law and Scholastic sources that a demand deposit is a contract of safekeeping, so lending out deposited money is misappropriation. Fractional-reserve banks and central banks expand credit beyond real savings, causing Mises's boom-and-bust cycle. He calls for 100 percent reserves and the end of central banking, and teaches at King Juan Carlos University in Madrid.",
        repliesTo: [
          {
            id: "lib-mises",
            note: "Develops Mises's credit theory of the business cycle.",
          },
          {
            id: "lib-rothbard",
            note: "Adopts Rothbard's case against fractional reserves and central banks.",
          },
        ],
      },
      {
        id: "lib-hoppe",
        title: "Democracy: The God That Failed",
        author: "Hans-Hermann Hoppe",
        year: "2001",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "Monarchy beats democracy, and the ideal is private covenant communities.",
        summary:
          "Hoppe, Rothbard's colleague in Las Vegas, argued that a monarch who owns his country has longer time horizons than democratic politicians, who are temporary caretakers with incentives to consume its capital. Democracy raises time preference and 'decivilizes'. The alternative is a natural order of private covenant communities that may exclude those who reject their norms, a position that drew wide criticism.",
        repliesTo: [
          {
            id: "lib-paleo",
            note: "Takes the paleo turn further, toward monarchy and covenant communities.",
          },
        ],
      },
      {
        id: "lib-left-libertarian",
        title: "Studies in Mutualist Political Economy & the Libertarian Left",
        author: "Kevin Carson & Roderick Long",
        year: "2000s",
        era: "cypher-paleo",
        tradition: "anarchist",
        tagline: "Back to Tucker and Spooner: freed markets against corporate capitalism.",
        summary:
          "Against the paleo alliance with the cultural right, Kevin Carson revived Tucker's mutualism, arguing that big business depends on state privilege, and Roderick Long, of the Molinari Institute, stressed the movement's roots on the left. Truly freed markets, they argue, would favor cooperatives, self-employment and less inequality.",
        repliesTo: [
          {
            id: "lib-tucker",
            note: "Revives Tucker's mutualist anarchism.",
          },
          {
            id: "lib-paleo",
            note: "Rejects the paleo alliance with the cultural right.",
          },
        ],
      },
      {
        id: "lib-imb",
        title: "Instituto Mises Brasil",
        author: "Hélio Beltrão and others",
        year: "2007",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "Rothbard and Hoppe come to Brazil.",
        summary:
          "Founded in São Paulo on the model of the Mises Institute, the institute translated and published Mises, Rothbard, Hoppe and Huerta de Soto in Portuguese and ran a widely read website. It made Austrian economics and anarcho-capitalism a visible current in the Brazilian new right of the 2010s.",
        repliesTo: [
          {
            id: "lib-rothbard",
            note: "Translates and spreads Rothbard in Portuguese.",
          },
          {
            id: "lib-hoppe",
            note: "Brings Hoppe's paleo-libertarianism to Brazil.",
          },
        ],
      },
      {
        id: "lib-kinsella",
        title: "Against Intellectual Property",
        author: "Stephan Kinsella",
        year: "2008",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "Ideas are not scarce, so patents and copyrights are not property.",
        summary:
          "Kinsella, a patent lawyer, applied Hoppe's argument that property rights exist to settle conflicts over scarce resources. Ideas can be copied without depriving anyone of them, so intellectual property is a state-granted monopoly that limits what owners may do with their own physical property. The 2001 article, reissued as a book in 2008, became the standard libertarian position.",
        repliesTo: [
          {
            id: "lib-hoppe",
            note: "Applies Hoppe's scarcity-based property theory to ideas.",
          },
        ],
      },
      {
        id: "lib-satoshi",
        title: "Bitcoin: A Peer-to-Peer Electronic Cash System",
        author: "Satoshi Nakamoto",
        year: "2008",
        era: "cypher-paleo",
        tradition: "crypto",
        tagline: "Electronic cash without a trusted third party: proof-of-work and a public chain of blocks.",
        summary:
          "Published pseudonymously on a cryptography mailing list on 31 October 2008, the nine-page paper solved double-spending without a central authority: transactions are grouped into blocks chained by proof-of-work, and the longest chain is the honest record, with supply capped at 21 million coins. The first block, mined in January 2009, embedded a Times headline about a second bank bailout. Hal Finney received the first transaction.",
        repliesToExternal: ["The 2008 bank bailouts"],
        repliesTo: [
          {
            id: "lib-proto-bitcoin",
            note: "Combines Hashcash's proof-of-work and b-money's shared ledger, and cites both.",
          },
          {
            id: "lib-hughes",
            note: "The cypherpunk program realized: money written in code.",
          },
        ],
      },
      {
        id: "lib-seasteading",
        title: "The Seasteading Institute",
        author: "Patri Friedman",
        year: "2008",
        era: "cypher-paleo",
        tradition: "ancap",
        tagline: "If politics can't be won, build new societies at sea.",
        summary:
          "Milton Friedman's grandson, a former Google engineer, co-founded the institute with Wayne Gramlich and early funding from Peter Thiel. Instead of persuading voters, libertarians would found floating communities in international waters that compete for residents, making it as easy to switch governments as to switch providers. Later projects moved toward charter cities on land.",
        repliesTo: [
          {
            id: "lib-david-friedman",
            note: "His father's competing private governments, attempted in practice.",
          },
        ],
      },

      // 6. 2009–today
      {
        id: "lib-leeson-stringham",
        title: "The Invisible Hook & Private Governance",
        author: "Peter Leeson & Edward Stringham",
        year: "2009 / 2015",
        era: "since-2009",
        tradition: "ancap",
        tagline: "Historical evidence of order without a state: pirate constitutions and private stock exchanges.",
        summary:
          "Leeson showed that 18th-century pirates governed their ships with written constitutions, elected captains and checks and balances, because even criminals needed cooperation. Stringham documented private rule enforcement in the early stock markets of Amsterdam and London and in modern platforms. Both extend David Friedman's economic, evidence-based case for private order.",
        repliesTo: [
          {
            id: "lib-david-friedman",
            note: "Supplies the historical evidence for Friedman's consequentialist anarchism.",
          },
        ],
      },
      {
        id: "lib-huemer",
        title: "The Problem of Political Authority",
        author: "Michael Huemer",
        year: "2013",
        era: "since-2009",
        tradition: "ancap",
        tagline: "No theory of political authority survives scrutiny.",
        summary:
          "The philosopher examines every account of why governments may coerce and citizens must obey (the social contract, hypothetical consent, democracy, fairness) and finds each fails, relying on ordinary moral intuitions rather than a libertarian axiom. He then argues that a society of competing protection agencies and arbitrators is workable. It is the most rigorous academic case for anarchism in decades.",
        repliesTo: [
          {
            id: "lib-nozick",
            note: "Rejects even Nozick's minimal state.",
          },
          {
            id: "lib-spooner",
            note: "Renews Spooner's attack on implied consent with analytic rigor.",
          },
        ],
      },
      {
        id: "lib-ammous",
        title: "The Bitcoin Standard",
        author: "Saifedean Ammous",
        year: "2018",
        era: "since-2009",
        tradition: "crypto",
        tagline: "Bitcoin as sound money in the Austrian tradition.",
        summary:
          "Ammous retells monetary history through Mises and Hayek: the hardest money, the one whose supply is most difficult to increase, wins. Sound money lowers time preference and fosters saving, art and civilization, while fiat money breeds debt and short-termism, a theme taken from Hoppe. Bitcoin, with its fixed supply, is the hardest money ever made. The book became the bible of Bitcoin maximalism.",
        repliesTo: [
          {
            id: "lib-satoshi",
            note: "Reads Bitcoin as the culmination of sound money.",
          },
          {
            id: "lib-mises",
            note: "Brings Bitcoin back to Mises's sound-money tradition.",
          },
          {
            id: "lib-hoppe",
            note: "Borrows Hoppe's link between time preference and civilization.",
          },
        ],
      },
      {
        id: "lib-red-pill",
        title: "Bitcoin Red Pill: O Renascimento Moral, Material e Tecnológico",
        author: "Renato Amoedo & Alan Schramm",
        year: "2020",
        era: "since-2009",
        tradition: "crypto",
        tagline: "A Brazilian moral and civilizational theory of Bitcoin.",
        summary:
          "Following Ammous, the Brazilian authors present Bitcoin not only as sound money but as the basis of a moral and civilizational renewal against fiat money and state power. Their book and courses spread the maximalist case among Portuguese-speaking audiences.",
        repliesTo: [
          {
            id: "lib-ammous",
            note: "Carries Ammous's maximalism into a broader moral theory for Brazil.",
          },
        ],
      },
      {
        id: "lib-alden",
        title: "Broken Money",
        author: "Lyn Alden",
        year: "2023",
        era: "since-2009",
        tradition: "crypto",
        tagline: "Money as a ledger technology, explained without maximalism.",
        summary:
          "Alden, an investment analyst, traces money as a ledger that evolves with technology, from shells and metals through banks and telegraph-era fiat to digital networks. Fiat money won, she argues, because payments could move at the speed of light while gold settled at the speed of ships. She treats Bitcoin as a possible new settlement layer, with less of Ammous's civilizational certainty.",
        repliesTo: [
          {
            id: "lib-ammous",
            note: "Replies to Ammous's maximalism with money as a technology.",
          },
        ],
      },
      {
        id: "lib-milei",
        title: "The Presidency of Javier Milei",
        author: "Javier Milei",
        year: "2023",
        era: "since-2009",
        tradition: "ancap",
        tagline: "The first self-described anarcho-capitalist head of state.",
        summary:
          "An Argentine economist and television commentator who calls himself an anarcho-capitalist in philosophy and a minarchist in practice, Milei cites Rothbard, Hoppe and Huerta de Soto, and counts Walter Block as a friend and adviser. Elected president in November 2023 amid triple-digit inflation, he took office that December promising to cut the state 'with a chainsaw', and pursued deep spending cuts and deregulation.",
        repliesTo: [
          {
            id: "lib-huerta-de-soto",
            note: "Draws his monetary views and his case against central banking from Huerta de Soto.",
          },
          {
            id: "lib-rothbard",
            note: "Cites Rothbard as his principal intellectual guide.",
          },
          {
            id: "lib-hoppe",
            note: "Takes the paleo line from Hoppe into government.",
          },
          {
            id: "lib-block",
            note: "Block, Rothbard's student, became his friend and adviser.",
          },
        ],
      },
      {
        id: "lib-ron-paul",
        title: "The Ron Paul Revolution and End the Fed",
        author: "Ron Paul",
        year: "2007 / 2009",
        era: "since-2009",
        tradition: "old-right",
        tagline: "A congressman's campaign turns Austrian economics into a youth movement.",
        summary:
          "Paul, a Texas congressman and Austrian-school sound-money advocate, ran for the Republican nomination in 2008 and 2012 against foreign wars and the Federal Reserve. His campaign raised record sums online in 'money bombs' (about $6 million on 16 December 2007), filled campuses, and introduced Mises and Rothbard to a generation. End the Fed (2009) became a best seller as the financial crisis hit, and his movement fed the Tea Party, Bitcoin's early community and his son Rand Paul's career.",
        repliesTo: [
          { id: "lib-paleo", note: "Carries the Rothbard–Rockwell paleo strategy into a national campaign." },
          { id: "lib-rothbard", note: "Popularizes Rothbard's case against the Federal Reserve." },
          { id: "lib-hayek-denationalisation", note: "Calls for competing currencies, as Hayek proposed." },
        ],
      },
      {
        id: "lib-silk-road",
        title: "Silk Road",
        author: "Ross Ulbricht ('Dread Pirate Roberts')",
        year: "2011 – 2013",
        era: "since-2009",
        tradition: "crypto",
        tagline: "Agorism in practice: an anonymous market paid in bitcoin, beyond the state's reach.",
        summary:
          "Launched in February 2011 on the Tor network, Silk Road let buyers and sellers trade, mostly in drugs, anonymously for bitcoin, and its founder presented it in agorist terms as a free market escaping the state. The FBI shut it down in 2013, and Ulbricht was sentenced to life in prison in 2015. It was Bitcoin's first large real-world economy and a turning point in its public image; President Trump pardoned Ulbricht in January 2025.",
        repliesTo: [
          { id: "lib-konkin", note: "Puts Konkin's counter-economics into practice." },
          { id: "lib-satoshi", note: "Uses bitcoin as the currency of a stateless market." },
          { id: "lib-may", note: "Realizes the 'crypto anarchy' May predicted." },
        ],
      },
      {
        id: "lib-network-state",
        title: "The Network State",
        author: "Balaji Srinivasan",
        year: "2022",
        era: "since-2009",
        tradition: "crypto",
        tagline: "Start a new country as an online community that crowdfunds territory and seeks recognition.",
        summary:
          "The former Coinbase executive and investor argued that new countries can be founded from the cloud first: a community organized online around a shared purpose, with a crypto ledger for its records, acquires physical enclaves around the world and eventually wins diplomatic recognition. The book inspired 'network school' and pop-up city experiments such as Zuzalu (2023) and was read across Silicon Valley's political turn.",
        repliesTo: [
          { id: "lib-seasteading", note: "Moves exit from the ocean to the internet." },
          { id: "lib-satoshi", note: "Builds the new polity on blockchain records." },
          { id: "lib-hoppe", note: "Shares Hoppe's hope for small, voluntary political orders." },
        ],
      },
    ],
  });
})();

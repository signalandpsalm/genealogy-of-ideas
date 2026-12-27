(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "economics",
    name: "Economics",
    shortName: "Economics",
    color: "#15803d",
    soft: "#dcfce7",
    subtitle:
      "Where value comes from, whether markets fix themselves, and what the state should do — from Hesiod and Aristotle through Smith, Marx, Keynes, Hayek and Friedman to Piketty, MMT and Japan's developmental line",
    emptyIntro:
      "Most new schools of economics began as an attack on an earlier one. Aristotle asks whether money-making is natural; Smith answers that self-interest can serve the common good; Marx argues the same logic leads to exploitation; the marginalists move value from labor to utility; Keynes argues markets don't fix themselves; Friedman and Lucas argue intervention fails; behavioral economists argue nobody is as rational as both sides assumed. List, Japan and East Asia form a separate developmental line.",
    storageKeys: {
      books: "ptree_custom_books_v1:economics",
      progress: "ptree_progress_v1:economics",
    },
    traditions: [
      { id: "ancient-scholastic", label: "Ancient & Scholastic", color: "#b45309", soft: "#fef3c7" },
      { id: "classical", label: "Mercantilist & Classical", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "socialist-heterodox", label: "Marxian, Socialist & Heterodox", color: "#b91c1c", soft: "#fee2e2" },
      { id: "neoclassical", label: "Marginalist, Neoclassical & Chicago", color: "#0f766e", soft: "#ccfbf1" },
      { id: "austrian", label: "Austrian School", color: "#a16207", soft: "#fef9c3" },
      { id: "keynesian", label: "Keynesian & Post-Keynesian", color: "#7e22ce", soft: "#f3e8ff" },
      { id: "institutional", label: "Institutional, Behavioral & Development", color: "#334155", soft: "#e2e8f0" },
      { id: "developmental", label: "Developmental State & Japan", color: "#be123c", soft: "#ffe4e6" },
    ],
    eras: [
      {
        id: "ancient",
        label: "Ancient First Principles",
        period: "c. 700 – 81 BC",
        universalEra: "antiquity-roots",
      },
      {
        id: "medieval",
        label: "Medieval & Scholastic",
        period: "1270s – 1590s",
        universalEra: "medieval",
      },
      {
        id: "mercantilism",
        label: "Mercantilism & Its Critics",
        period: "1620s – 1758",
        universalEra: "early-modern",
      },
      {
        id: "classical",
        label: "Classical Economics",
        period: "1776 – 1867",
        universalEra: "revolution-idealism",
      },
      {
        id: "marginal",
        label: "The Marginal Revolution",
        period: "1871 – 1899",
        universalEra: "radical-19c",
      },
      {
        id: "great-debates",
        label: "The 20th Century: The Great Debates",
        period: "1911 – 2012",
        universalEra: "twentieth-century",
      },
      {
        id: "japan",
        label: "Japan & the Developmental Line",
        period: "1739 – 2008",
        universalEra: "twentieth-century",
      },
      {
        id: "after-2008",
        label: "After 2008: Crisis, Behaviour, Development and Trade",
        period: "2008 – Present",
        universalEra: "later",
      },
    ],
    corePath: [
      "econ-aristotle",
      "econ-aquinas",
      "econ-salamanca",
      "econ-mercantilism",
      "econ-smith",
      "econ-ricardo",
      "econ-marx",
      "econ-marginalists",
      "econ-marshall",
      "econ-keynes",
      "econ-hayek",
      "econ-friedman",
      "econ-lucas",
      "econ-kahneman",
      "econ-piketty",
    ],
    books: [
      // 1. Ancient first principles
      {
        id: "econ-hesiod",
        title: "Works and Days",
        author: "Hesiod",
        year: "c. 700 BC",
        era: "ancient",
        tradition: "ancient-scholastic",
        tagline:
          "The first economic problem is scarcity: the gods hid humanity's livelihood, so people must work.",
        summary:
          "Hesiod's farming poem is addressed to his brother Perses, who had squandered his share of their inheritance. Zeus hid the means of life to punish Prometheus's deceit, so work is the only honest road to plenty, and a 'good strife', competition with one's neighbor, drives effort. It is the first Western reflection on scarcity, labor and fair dealing.",
        repliesToExternal: ["Homeric aristocratic ethos of plunder and gift"],
        repliesTo: [],
      },
      {
        id: "econ-plato",
        title: "Republic, Book II: The City of Needs",
        author: "Plato",
        year: "c. 375 BC",
        era: "ancient",
        tradition: "ancient-scholastic",
        tagline: "A city arises from the division of labor, because no one is self-sufficient.",
        summary:
          "To find justice, Socrates builds a city from scratch. It begins because no one is self-sufficient: people have different aptitudes, so each should do one job (farmer, builder, weaver, shoemaker) and exchange the rest, which brings markets, money and merchants. The guardians who rule then hold no private property at all, an early argument that wealth corrupts rulers.",
        repliesToExternal: ["Athenian commercial society"],
        repliesTo: [],
      },
      {
        id: "econ-xenophon",
        title: "Oeconomicus",
        author: "Xenophon",
        year: "c. 360s BC",
        era: "ancient",
        tradition: "ancient-scholastic",
        tagline:
          "Oikonomia means household management: the word 'economics' comes from this dialogue.",
        summary:
          "In a Socratic dialogue, the gentleman farmer Ischomachus explains how to run an estate: ordering storerooms, training his wife and slaves as managers, and improving land to raise its value. Wealth is whatever is useful to its owner. The book gave the West the word oikonomia and the idea of economics as the rational management of resources.",
        repliesTo: [
          {
            id: "econ-hesiod",
            note: "Turns Hesiod's farming wisdom into a systematic art of estate management.",
          },
        ],
      },
      {
        id: "econ-aristotle",
        title: "Politics, Book I & Nicomachean Ethics, Book V",
        author: "Aristotle",
        year: "c. 350 BC",
        era: "ancient",
        tradition: "ancient-scholastic",
        tagline:
          "Household management has natural limits; money-making for its own sake (chrematistics) has none.",
        summary:
          "Aristotle separates the natural art of acquiring what a household needs from chrematistics, the pursuit of money without limit. Money was invented to make exchange easier, so making money breed money through interest is the most unnatural kind of gain: money is 'barren'. Ethics Book V asks what makes an exchange just. Every later economic moralist, from Aquinas to Marx, starts from here.",
        repliesTo: [
          {
            id: "econ-plato",
            note: "Rejects the guardians' common property: keep property private and its use generous.",
          },
          {
            id: "econ-xenophon",
            note: "Takes up oikonomia but separates it sharply from money-making.",
          },
        ],
      },
      {
        id: "econ-kautilya",
        title: "Arthashastra",
        author: "Kautilya (Chanakya)",
        year: "c. 300 BC – 200 AD",
        era: "ancient",
        tradition: "ancient-scholastic",
        tagline: "State economics: taxation, monopolies and trade as instruments of royal power.",
        summary:
          "The Arthashastra, the 'science of wealth', treats the economy as the foundation of the state: material prosperity comes first because the army, justice and religion all depend on a full treasury. It sets out land revenue, customs duties, state mines and workshops, price controls on merchants and penalties for fraud.",
        repliesToExternal: ["Idealized Brahmanical kingship"],
        repliesTo: [],
      },
      {
        id: "econ-salt-iron",
        title: "Discourses on Salt and Iron (Yantie lun)",
        author: "Huan Kuan (recorder)",
        year: "81 BC",
        era: "ancient",
        universalEra: "classical-late",
        tradition: "ancient-scholastic",
        tagline: "The first recorded debate on state versus market.",
        summary:
          "In 81 BC the Han court summoned Confucian scholars to debate the officials who ran the state monopolies on salt, iron and liquor created under Emperor Wu. The officials, Legalist in outlook, defended the monopolies as revenue for frontier defense and a check on profiteering merchants. The scholars replied that the state should not compete with the people for profit, and that frugality and virtue make a country rich. Huan Kuan wrote up the debate a generation later.",
        repliesToExternal: ["Emperor Wu's state monopolies (119 BC)"],
        repliesTo: [],
      },

      // 2. Medieval & Scholastic
      {
        id: "econ-aquinas",
        title: "Summa Theologiae II-II, qq. 77–78: Fraud and Usury",
        author: "Thomas Aquinas",
        year: "1270s",
        era: "medieval",
        tradition: "ancient-scholastic",
        tagline: "A just price for every sale, and a ban on usury, built on Aristotle.",
        summary:
          "Aquinas asks whether one may sell a thing for more than it is worth (no: there is a just price, though it varies with common estimation and circumstance) and whether taking interest on a loan is a sin (yes: it charges separately for the use of money, which is consumed in use, so it sells what does not exist). He grounds both answers in Aristotle's account of exchange and barren money.",
        repliesTo: [
          {
            id: "econ-aristotle",
            note: "Builds the just price and the usury ban on Aristotle's just exchange and barren money.",
          },
        ],
      },
      {
        id: "econ-oresme",
        title: "De moneta (Treatise on Money)",
        author: "Nicole Oresme",
        year: "c. 1360",
        era: "medieval",
        tradition: "ancient-scholastic",
        tagline: "Money belongs to the community, not to the king: debasing the coinage is theft.",
        summary:
          "Writing while French kings repeatedly debased the currency to pay for the Hundred Years' War, Oresme argued that money is an instrument of the community's exchange, so the prince has no right to profit by changing its weight or metal. Debasement is worse than usury, a hidden tax that drives good coin out of circulation, an effect later called Gresham's law.",
        repliesToExternal: ["Royal debasement of the French coinage"],
        repliesTo: [
          {
            id: "econ-aristotle",
            note: "Uses Aristotle's account of money as invented for the community's exchange.",
          },
        ],
      },
      {
        id: "econ-ibn-khaldun",
        title: "Muqaddimah",
        author: "Ibn Khaldun",
        year: "1377",
        era: "medieval",
        tradition: "ancient-scholastic",
        tagline: "Labor is the source of value, and high taxes kill the economy that pays them.",
        summary:
          "In the introduction to his universal history, Ibn Khaldun explains wealth as the product of human labor and cooperation, multiplied by the division of labor in cities. Early in a dynasty taxes are low and the yield is high; later, rising luxury leads rulers to raise rates and seize property, which crushes enterprise and lowers revenue. Arthur Laffer later credited him with the idea behind the Laffer curve.",
        repliesToExternal: ["Fiscal predation of North African dynasties"],
        repliesTo: [],
      },
      {
        id: "econ-salamanca",
        title: "The School of Salamanca: Money, Prices and the Just Price",
        author: "Martín de Azpilcueta, Luis de Molina & Juan de Mariana",
        year: "1556 – 1599",
        era: "medieval",
        universalEra: "renaissance-reformation",
        tradition: "ancient-scholastic",
        tagline:
          "More money means higher prices, and value depends on what people want: early quantity and subjective value theory.",
        summary:
          "Spanish Dominican and Jesuit theologians, commenting on Aquinas, faced the flood of American silver into Seville. Azpilcueta (1556) noticed that prices were higher where money was plentiful, an early quantity theory of money; Molina held that the just price is the common market price, set by estimation and need rather than labor or cost. Mariana called debasement a tax without consent. Austrian economists later claimed them as forerunners.",
        repliesToExternal: ["The influx of American silver into Spain"],
        repliesTo: [
          {
            id: "econ-oresme",
            note: "Later scholastics continued the argument that debasing the coinage robs the community."
          },
          {
            id: "econ-aquinas",
            note: "Comments on Aquinas, but moves the just price to the common market price.",
          },
        ],
      },

      // 3. Mercantilism & its critics
      {
        id: "econ-mercantilism",
        title: "England's Treasure by Forraign Trade & Colbertism",
        author: "Thomas Mun & Jean-Baptiste Colbert",
        year: "c. 1630 – 1683",
        era: "mercantilism",
        tradition: "classical",
        tagline: "National wealth is gold: export more than you import and protect home industry.",
        summary:
          "Thomas Mun, a director of the East India Company, argued (written c. 1630, published 1664) that a nation grows rich by keeping a favorable balance of trade, so that more treasure flows in than out. In France, Louis XIV's minister Colbert turned the idea into policy: tariffs, royal manufactures, chartered companies and a navy. Mercantilism treated trade as a zero-sum contest between states.",
        repliesToExternal: ["Bullionist bans on exporting coin (Gerard Malynes)"],
        repliesTo: [],
      },
      {
        id: "econ-petty",
        title: "Political Arithmetick",
        author: "William Petty",
        year: "1676 (pub. 1690)",
        era: "mercantilism",
        tradition: "classical",
        tagline: "Political arithmetic: the first attempt to measure an economy with numbers.",
        summary:
          "Petty, a physician who surveyed Ireland for Cromwell, set out to express public questions in terms of number, weight and measure. He estimated England's national income, population and the value of its people and land, and suggested that labor is the father and land the mother of wealth. It is the beginning of national accounts and economic statistics.",
        repliesTo: [
          {
            id: "econ-mercantilism",
            note: "Measures national wealth as income and labor rather than treasure.",
          },
        ],
      },
      {
        id: "econ-cantillon",
        title: "Essai sur la nature du commerce en général",
        author: "Richard Cantillon",
        year: "c. 1730 (pub. 1755)",
        era: "mercantilism",
        tradition: "classical",
        tagline:
          "The first systematic economic theory: the entrepreneur bears risk, and new money helps those who get it first.",
        summary:
          "Cantillon, an Irish-French banker who made a fortune from John Law's Mississippi bubble, wrote the first treatise to analyze the economy as a whole. The entrepreneur buys at a known price to sell at an uncertain one, bearing risk. New money does not raise all prices evenly: it benefits whoever receives it first and spreads outward, the 'Cantillon effect'. Published only in 1755, it was rediscovered by Jevons.",
        repliesTo: [
          {
            id: "econ-petty",
            note: "Refines Petty's search for a par between land and labor.",
          },
          {
            id: "econ-mercantilism",
            note: "Shows how inflows of money redistribute wealth rather than simply enrich a nation.",
          },
        ],
      },
      {
        id: "econ-hume",
        title: "Of Money & Of the Balance of Trade (Political Discourses)",
        author: "David Hume",
        year: "1752",
        era: "mercantilism",
        tradition: "classical",
        tagline: "Piling up gold only raises prices: a trade surplus corrects itself.",
        summary:
          "Hume's price–specie-flow mechanism: if a country gains gold through a trade surplus, its prices rise, its exports get dearer and its imports cheaper, and the gold flows out again. Hoarding treasure is self-defeating, and a nation's real wealth is its people and industry. He added that a country gains from rich neighbors rather than losing to them.",
        repliesTo: [
          {
            id: "econ-mercantilism",
            note: "Shows that a trade surplus corrects itself through prices.",
          },
        ],
      },
      {
        id: "econ-physiocrats",
        title: "Tableau économique",
        author: "François Quesnay & the Physiocrats",
        year: "1758",
        era: "mercantilism",
        tradition: "classical",
        tagline: "Wealth comes from land, not gold: the first model of money circulating through an economy.",
        summary:
          "Louis XV's physician drew a zigzag table showing how the net product of agriculture circulates among farmers, landlords and the 'sterile' class of artisans and merchants. Only land yields a surplus, so taxes should fall on land rent and trade should be free. The Physiocrats' slogan, laissez-faire, laissez-passer, was aimed at Colbert's regulations.",
        repliesTo: [
          {
            id: "econ-mercantilism",
            note: "Locates wealth in agriculture's surplus, not in gold, and attacks Colbert's controls.",
          },
          {
            id: "econ-cantillon",
            note: "Builds the circular flow Cantillon had sketched into a formal table.",
          },
        ],
      },

      // 4. Classical economics
      {
        id: "econ-smith",
        title: "The Wealth of Nations",
        author: "Adam Smith",
        year: "1776",
        era: "classical",
        tradition: "classical",
        tagline:
          "Wealth is the productive power of labor, multiplied by the division of labor and guided as if by an invisible hand.",
        summary:
          "Smith opens with a pin factory where ten workers dividing the tasks make 48,000 pins a day, against fewer than twenty each, perhaps not one, if each worked alone. The extent of the market limits the division of labor, so freer trade raises productivity. Book IV attacks the 'mercantile system' as a scheme of merchants and judges the Physiocrats nearer the truth but wrong to call manufacturing sterile. People seeking their own gain are led as if by an invisible hand to serve the public good.",
        repliesTo: [
          {
            id: "econ-mercantilism",
            note: "Attacks the 'mercantile system' at length in Book IV.",
          },
          {
            id: "econ-physiocrats",
            note: "Accepts their free trade but rejects calling manufacturing sterile.",
          },
          {
            id: "econ-hume",
            note: "Builds on his friend Hume's critique of hoarding gold.",
          },
        ],
      },
      {
        id: "econ-malthus",
        title: "An Essay on the Principle of Population",
        author: "Thomas Robert Malthus",
        year: "1798",
        era: "classical",
        tradition: "classical",
        tagline: "Population grows geometrically, food only arithmetically, so poverty is permanent.",
        summary:
          "The young clergyman replied to Godwin and Condorcet, who expected reason and reform to end want. Unchecked, population doubles every twenty-five years while food grows only by equal steps, so misery and vice keep numbers in line; later editions added 'moral restraint'. Economics is often said to have earned the name 'dismal science' from this, though Carlyle actually coined it in 1849 in an attack on economists who opposed slavery.",
        repliesToExternal: ["Godwin's Political Justice", "Condorcet's faith in progress"],
        repliesTo: [
          {
            id: "econ-smith",
            note: "Chapters 16–17 question whether Smith's growing wealth raises the lot of the poor.",
          },
        ],
      },
      {
        id: "econ-say",
        title: "A Treatise on Political Economy (Say's Law)",
        author: "Jean-Baptiste Say",
        year: "1803",
        era: "classical",
        tradition: "classical",
        tagline: "Supply creates its own demand, so there can be no general glut.",
        summary:
          "Say, who popularized Smith in France, argued that products are paid for with products: producing gives people the means to buy, so a general overproduction is impossible, only temporary gluts of particular goods. He also gave the entrepreneur, who combines land, labor and capital, a central role. 'Supply creates its own demand' is Keynes's later paraphrase of the law he would attack.",
        repliesTo: [
          {
            id: "econ-smith",
            note: "Systematizes Smith and adds the entrepreneur and the law of markets.",
          },
        ],
      },
      {
        id: "econ-ricardo",
        title: "On the Principles of Political Economy and Taxation",
        author: "David Ricardo",
        year: "1817",
        era: "classical",
        tradition: "classical",
        tagline: "Comparative advantage: trade helps both countries even if one is better at everything.",
        summary:
          "Ricardo's example of English cloth and Portuguese wine shows that each country gains by specializing where its relative cost is lowest, even if Portugal is more efficient at both. He refined the labor theory of value, built a theory of rent on Malthus's diminishing returns and fought the Corn Laws. In letters with his friend Malthus he denied that a general glut could happen; Malthus lost that debate until Keynes revived him.",
        repliesTo: [
          {
            id: "econ-smith",
            note: "Refines Smith's value theory and free trade into comparative advantage.",
          },
          {
            id: "econ-malthus",
            note: "Uses Malthus's diminishing returns for rent but rejects his general glut.",
          },
        ],
      },
      {
        id: "econ-hamilton-list",
        title: "Report on Manufactures & The National System of Political Economy",
        author: "Alexander Hamilton & Friedrich List",
        year: "1791 / 1841",
        era: "classical",
        tradition: "developmental",
        tagline:
          "Infant industries need protection until they can compete: the playbook of every late industrializer.",
        summary:
          "Hamilton, the first US Treasury Secretary, urged tariffs and bounties to build American manufacturing against British competition. List, who had lived in America, made it a theory: free trade suits the leading industrial nation, which 'kicks away the ladder' it climbed; others need education, railways and protection until their industries mature. Germany, the US, Japan and Korea all followed versions of it.",
        repliesTo: [
          {
            id: "econ-smith",
            note: "Argues Smith's free trade serves the country already ahead.",
          },
          {
            id: "econ-ricardo",
            note: "Replaces static comparative advantage with productive powers built over time.",
          },
        ],
      },
      {
        id: "econ-mill",
        title: "Principles of Political Economy",
        author: "John Stuart Mill",
        year: "1848",
        era: "classical",
        universalEra: "radical-19c",
        tradition: "classical",
        tagline: "The laws of production are fixed, but how wealth is distributed is a political choice.",
        summary:
          "Mill's textbook gathered Smith, Ricardo and Malthus into the standard statement of classical economics for half a century. Its key distinction: production follows quasi-physical laws, but distribution is a matter of human institutions and open to reform. He favored cooperatives, defended a 'stationary state' and supported taxing inheritances.",
        repliesTo: [
          {
            id: "econ-ricardo",
            note: "Restates Ricardian economics as the classical synthesis.",
          },
          {
            id: "econ-say",
            note: "Defends Say's law of markets against general-glut theories.",
          },
        ],
      },
      {
        id: "econ-marx",
        title: "Capital, Volume I",
        author: "Karl Marx",
        year: "1867",
        era: "classical",
        universalEra: "radical-19c",
        tradition: "socialist-heterodox",
        tagline:
          "If labor creates value, profit is surplus value taken from workers, and capitalism undermines itself through crises.",
        summary:
          "Marx takes Smith and Ricardo's labor theory of value to its end: workers sell their labor power for a wage worth less than the value they create, and capitalists keep the difference as surplus value. Competition forces accumulation and mechanization, concentrating capital, swelling a 'reserve army' of the unemployed and producing recurring crises. He subtitled it 'A Critique of Political Economy'.",
        repliesTo: [
          {
            id: "econ-ricardo",
            note: "Takes Ricardo's labor theory of value to the conclusion that profit is unpaid labor.",
          },
          {
            id: "econ-smith",
            note: "Turns Smith's division of labor into a story of alienation and exploitation.",
          },
        ],
      },

      // 5. The marginal revolution
      {
        id: "econ-marginalists",
        title: "Theory of Political Economy, Principles of Economics & Elements of Pure Economics",
        author: "William Stanley Jevons, Carl Menger & Léon Walras",
        year: "1871 – 1874",
        era: "marginal",
        tradition: "neoclassical",
        tagline: "Value comes from marginal utility, what the next unit is worth to you, not from labor.",
        summary:
          "Three economists in England, Austria and Switzerland reached the same idea independently: a good's value depends on the satisfaction from one more unit, which falls the more you have. Water is cheap and diamonds dear because water is abundant at the margin. Jevons and Walras wrote it in mathematics, Walras building a system of general equilibrium; Menger stressed subjective valuation and founded the Austrian School.",
        repliesTo: [
          {
            id: "econ-ricardo",
            note: "Replaces the classical labor theory of value with marginal utility.",
          },
          {
            id: "econ-mill",
            note: "Jevons attacked Mill's authority as the textbook of the old economics.",
          },
        ],
      },
      {
        id: "econ-methodenstreit",
        title: "Investigations into the Method of the Social Sciences (the Methodenstreit)",
        author: "Carl Menger vs. Gustav von Schmoller",
        year: "1883",
        era: "marginal",
        tradition: "austrian",
        tagline: "Abstract theory or history first? The quarrel that named the Austrian School.",
        summary:
          "Menger defended exact theory deduced from simple principles of human action; Schmoller, leader of the German Historical School, answered that economics must be built up from historical and statistical research and serve national policy. The bitter exchange gave Menger's followers the label 'Austrian School', first meant as an insult.",
        repliesToExternal: ["The German Historical School (Schmoller)"],
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Menger defends the abstract method of his marginal-utility theory.",
          },
        ],
      },
      {
        id: "econ-marshall",
        title: "Principles of Economics",
        author: "Alfred Marshall",
        year: "1890",
        era: "marginal",
        tradition: "neoclassical",
        tagline: "Supply and demand are the two blades of a scissors: the start of neoclassical economics.",
        summary:
          "Marshall reconciled the classical cost-of-production view with marginal utility: in the short run demand rules, in the long run costs do, and asking which one sets the price is like asking which blade of a scissors cuts. He introduced price elasticity, consumer surplus and the supply-and-demand diagrams still in every textbook, and made economics its own degree at Cambridge.",
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Brings marginal utility into a supply-and-demand framework.",
          },
          {
            id: "econ-mill",
            note: "Keeps the classical cost side alongside the new demand side.",
          },
        ],
      },
      {
        id: "econ-bohm-bawerk",
        title: "Karl Marx and the Close of His System",
        author: "Eugen von Böhm-Bawerk",
        year: "1896",
        era: "marginal",
        tradition: "austrian",
        tagline: "A marginalist dismantles Marx: the labor theory cannot explain actual prices.",
        summary:
          "After Engels published Capital's third volume (1894), Böhm-Bawerk argued it contradicted the first: Marx had admitted that goods sell at 'prices of production' that diverge from labor values, so the labor theory explains nothing about real prices. Interest, he held, comes from time preference, people valuing present goods above future ones, not from exploitation. It was the most influential economic critique of Marx.",
        repliesTo: [
          {
            id: "econ-marx",
            note: "Argues Capital's third volume contradicts the labor theory of the first.",
          },
          {
            id: "econ-marginalists",
            note: "Applies Menger's subjective value to capital and interest.",
          },
        ],
      },
      {
        id: "econ-veblen",
        title: "The Theory of the Leisure Class",
        author: "Thorstein Veblen",
        year: "1899",
        era: "marginal",
        tradition: "institutional",
        tagline: "People buy to display status: conspicuous consumption and the birth of institutional economics.",
        summary:
          "Veblen mocked the marginalists' picture of man as a lightning calculator of pleasures and pains. Habits and institutions shape what people want, and the rich spend not for use but to display rank, through conspicuous consumption and conspicuous leisure; goods whose demand rises with their price are now called Veblen goods. He founded American institutional economics.",
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Rejects the rational 'economic man' behind marginal utility.",
          },
        ],
      },

      // 6. The 20th century: the great debates
      {
        id: "econ-schumpeter",
        title: "The Theory of Economic Development & Capitalism, Socialism and Democracy",
        author: "Joseph Schumpeter",
        year: "1911 / 1942",
        era: "great-debates",
        tradition: "institutional",
        tagline: "Capitalism is driven by entrepreneurs and 'creative destruction', not by equilibrium.",
        summary:
          "A student of Böhm-Bawerk, Schumpeter admired Walras's general equilibrium but said it described a stationary economy. Development comes from entrepreneurs who carry out new combinations (products, methods, markets), financed by bank credit, whose innovations destroy old firms. In 1942 he predicted, like Marx but for different reasons, that capitalism's very success would undermine it.",
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Says Walras's equilibrium describes a static economy that never develops.",
          },
          {
            id: "econ-marx",
            note: "Shares Marx's dynamic view of capitalism but puts the entrepreneur at its center.",
          },
        ],
      },
      {
        id: "econ-mises",
        title: "Economic Calculation in the Socialist Commonwealth",
        author: "Ludwig von Mises",
        year: "1920",
        era: "great-debates",
        tradition: "austrian",
        tagline: "Without market prices for capital goods, socialist planners cannot calculate what to produce.",
        summary:
          "Writing as socialist parties took power across Central Europe, Mises argued that rational economic calculation needs money prices for the means of production, which arise only from private ownership and exchange. A planner who owns all capital has no prices to weigh a railway against a factory, so socialism is not merely inefficient but impossible as a rational order. This opened the socialist calculation debate.",
        repliesTo: [
          {
            id: "econ-marx",
            note: "Argues that abolishing private capital abolishes the prices needed to calculate.",
          },
          {
            id: "econ-bohm-bawerk",
            note: "Extends his teacher Böhm-Bawerk's capital theory against socialism.",
          },
        ],
      },
      {
        id: "econ-keynes",
        title: "The General Theory of Employment, Interest and Money",
        author: "John Maynard Keynes",
        year: "1936",
        era: "great-debates",
        tradition: "keynesian",
        tagline: "Economies can stay stuck in mass unemployment because demand is too low: the state should spend.",
        summary:
          "In the Great Depression Keynes attacked the 'classical' belief, from Say to his teacher Marshall, that markets return to full employment. Saving and investment are made by different people for different reasons; when uncertain investors hold back, demand and output fall and stay low, and wage cuts make it worse. Low interest rates and public spending can restore demand. He had already clashed with Hayek over the slump in 1931–32, and won that round.",
        repliesTo: [
          {
            id: "econ-say",
            note: "Rejects Say's law: demand can fall short of supply for years.",
          },
          {
            id: "econ-marshall",
            note: "Breaks with his teacher's 'classical' faith in self-correcting markets.",
          },
        ],
      },
      {
        id: "econ-lange",
        title: "On the Economic Theory of Socialism",
        author: "Oskar Lange",
        year: "1936 – 1937",
        era: "great-debates",
        tradition: "socialist-heterodox",
        tagline: "Planners could simulate a market by trial and error with accounting prices.",
        summary:
          "The Polish economist replied that a central planning board could set prices, watch for shortages and surpluses and adjust them, just as Walras's auctioneer finds equilibrium, while managers follow marginal-cost rules. He joked that socialists should put up a statue to Mises for posing the problem. Market socialism became the standard reply for a generation.",
        repliesTo: [
          {
            id: "econ-mises",
            note: "Answers Mises: a planning board can find prices by trial and error.",
          },
          {
            id: "econ-marginalists",
            note: "Uses Walras's general equilibrium as the model for planning.",
          },
        ],
      },
      {
        id: "econ-neoclassical-synthesis",
        title: "Mr. Keynes and the 'Classics' (IS–LM) & Foundations of Economic Analysis",
        author: "John Hicks & Paul Samuelson",
        year: "1937 / 1947",
        era: "great-debates",
        tradition: "keynesian",
        tagline: "Keynes in equations, merged with neoclassical microeconomics: the postwar consensus.",
        summary:
          "Hicks condensed the General Theory into two curves, investment–saving and liquidity–money, which made Keynesian unemployment a case within a general model. Samuelson's Foundations and his best-selling textbook combined Keynesian macroeconomics with neoclassical microeconomics, the 'neoclassical synthesis'. It guided Western economic policy until the 1970s.",
        repliesTo: [
          {
            id: "econ-keynes",
            note: "Formalizes the General Theory as IS–LM.",
          },
          {
            id: "econ-marshall",
            note: "Keeps Marshallian microeconomics underneath Keynesian macroeconomics.",
          },
        ],
      },
      {
        id: "econ-coase",
        title: "The Nature of the Firm & The Problem of Social Cost",
        author: "Ronald Coase",
        year: "1937 / 1960",
        era: "great-debates",
        tradition: "institutional",
        tagline:
          "With clear property rights and cheap bargaining, parties can solve externalities; transaction costs explain why firms exist.",
        summary:
          "If markets coordinate so well, why do firms exist? Because using the price mechanism has costs (searching, negotiating, enforcing), so some transactions are cheaper inside an organization. In 1960 Coase showed that with clear property rights and cheap bargaining, a polluter and a neighbor reach the efficient result whoever is liable, against Pigou's call for taxes. Since bargaining is rarely cheap, the deeper lesson was that institutions and transaction costs matter.",
        repliesToExternal: ["Pigou's taxes on externalities (The Economics of Welfare, 1920)"],
        repliesTo: [
          {
            id: "econ-marshall",
            note: "Challenges the Marshall–Pigou tradition of correcting externalities by tax.",
          },
        ],
      },
      {
        id: "econ-game-theory",
        title: "Theory of Games and Economic Behavior & Nash Equilibrium",
        author: "John von Neumann, Oskar Morgenstern & John Nash",
        year: "1944 / 1950",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "The mathematics of strategic interaction, where each choice depends on what others choose.",
        summary:
          "Von Neumann and Morgenstern modeled economic agents as players whose best move depends on others' moves, and gave an axiomatic theory of expected utility for choices under risk. John Nash, a Princeton graduate student, proved that every finite game has an equilibrium in which no player gains by changing strategy alone. Game theory became the language of industrial organization, auctions, bargaining and Cold War strategy.",
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Replaces the lone maximizer facing given prices with players who anticipate each other.",
          },
        ],
      },
      {
        id: "econ-hayek",
        title: "The Use of Knowledge in Society",
        author: "Friedrich Hayek",
        year: "1945",
        era: "great-debates",
        tradition: "austrian",
        tagline: "Knowledge is dispersed among millions of people; prices are the system that communicates it.",
        summary:
          "Hayek reframed the calculation debate: the problem is not computing but knowing. The knowledge of particular circumstances of time and place is scattered among millions and never given to one mind. Prices work as a telecommunications system: when tin becomes scarce, users economize without needing to know why. No planning board can gather what the market coordinates.",
        repliesTo: [
          {
            id: "econ-lange",
            note: "Answers Lange: the data a planning board would need are never given to anyone.",
          },
          {
            id: "econ-mises",
            note: "Recasts his teacher's calculation argument as a problem of dispersed knowledge.",
          },
        ],
      },
      {
        id: "econ-arrow-debreu",
        title: "Existence of an Equilibrium for a Competitive Economy",
        author: "Kenneth Arrow & Gérard Debreu",
        year: "1954",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "A mathematical proof that an equilibrium of all markets exists, under ideal conditions.",
        summary:
          "Walras had counted equations and unknowns but never proved his system had a solution. Arrow and Debreu, using fixed-point theorems like those in game theory, proved that a competitive equilibrium exists given complete markets for every good in every future contingency, convex preferences and no increasing returns. It is the formal core of 'invisible hand' theorems, and also a precise list of conditions real economies never meet.",
        repliesTo: [
          {
            id: "econ-marginalists",
            note: "Proves the existence of Walras's general equilibrium.",
          },
          {
            id: "econ-game-theory",
            note: "Uses the fixed-point methods of game theory.",
          },
        ],
      },
      {
        id: "econ-cambridge-capital",
        title: "The Cambridge Capital Controversy",
        author: "Joan Robinson & Piero Sraffa vs. Paul Samuelson & Robert Solow",
        year: "1953 – 1966",
        era: "great-debates",
        tradition: "socialist-heterodox",
        tagline: "Cambridge, England argues that neoclassical capital theory is logically incoherent.",
        summary:
          "Joan Robinson asked in 1953 what unit 'capital' is measured in: machines can't be added up without prices, and prices depend on the profit rate that capital is supposed to explain. Sraffa's Production of Commodities by Means of Commodities (1960), a revival of Ricardo, showed 'reswitching' of techniques. In 1966 Samuelson conceded the logical point, but the mainstream carried on with aggregate production functions.",
        repliesTo: [
          {
            id: "econ-neoclassical-synthesis",
            note: "Attacks the aggregate capital in Samuelson and Solow's models.",
          },
          {
            id: "econ-ricardo",
            note: "Sraffa revives Ricardo's surplus approach against marginal productivity.",
          },
        ],
      },
      {
        id: "econ-public-choice",
        title: "The Calculus of Consent",
        author: "James Buchanan & Gordon Tullock",
        year: "1962",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "Politicians and bureaucrats are self-interested too, so government failure is as real as market failure.",
        summary:
          "Buchanan and Tullock applied economic reasoning to politics: voters, politicians and officials pursue their own interests like everyone else. Majority rule lets coalitions push costs onto minorities, interest groups seek favors (rent-seeking, first described by Tullock in 1967) and bureaucracies grow. The question is not whether markets are imperfect but whether government would do better. Buchanan won the 1986 Nobel prize.",
        repliesTo: [
          {
            id: "econ-neoclassical-synthesis",
            note: "Answers the postwar case for correcting market failure: governments fail too.",
          },
        ],
      },
      {
        id: "econ-friedman",
        title: "A Monetary History of the United States & The Role of Monetary Policy",
        author: "Milton Friedman (with Anna Schwartz)",
        year: "1963 / 1968",
        era: "great-debates",
        tradition: "neoclassical",
        tagline:
          "The Depression was a failure of monetary policy, and inflation cannot permanently buy lower unemployment.",
        summary:
          "Friedman and Schwartz showed that the Federal Reserve let the money supply fall by a third in 1929–33, turning a recession into the Great Depression. In his 1968 presidential address Friedman argued there is a 'natural rate' of unemployment: trading higher inflation for lower unemployment along the Phillips curve works only until people come to expect the inflation. The stagflation of the 1970s seemed to prove him right. This is monetarism.",
        repliesTo: [
          {
            id: "econ-keynes",
            note: "Blames the Depression on monetary policy, not a failure of private demand.",
          },
          {
            id: "econ-neoclassical-synthesis",
            note: "Attacks the synthesis's stable Phillips-curve trade-off.",
          },
        ],
      },
      {
        id: "econ-lucas",
        title: "Econometric Policy Evaluation: A Critique (Rational Expectations)",
        author: "Robert Lucas; Finn Kydland & Edward Prescott",
        year: "1976 / 1982",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "People anticipate policy, so models fitted to past behavior fail: New Classical economics.",
        summary:
          "Lucas argued that the large Keynesian models used by governments assumed people would keep behaving as in the past even when policy changed; with rational expectations they adjust, and the estimated relationships shift. Macroeconomics needed microfoundations of optimizing agents. Kydland and Prescott's real business cycle theory (1982) went further, modeling recessions as efficient responses to technology shocks.",
        repliesTo: [
          {
            id: "econ-friedman",
            note: "Takes Friedman's expectations argument further: anticipated policy has no real effect.",
          },
          {
            id: "econ-neoclassical-synthesis",
            note: "Argues the synthesis's large models break down when policy changes.",
          },
        ],
      },
      {
        id: "econ-new-keynesians",
        title: "The Market for 'Lemons' & New Keynesian Economics",
        author: "George Akerlof, Joseph Stiglitz & N. Gregory Mankiw",
        year: "1970 – 1990s",
        era: "great-debates",
        tradition: "keynesian",
        tagline: "Prices and wages really are sticky, and information is asymmetric: markets can fail.",
        summary:
          "Accepting rational expectations and microfoundations, New Keynesians showed why markets still fail. Akerlof's used-car market collapses when sellers know more than buyers; Stiglitz showed credit and labor markets ration under imperfect information; menu costs and staggered contracts (Mankiw, Taylor) make prices sticky, so money and demand matter. Combined with real-business-cycle methods, this became the DSGE models central banks use.",
        repliesTo: [
          {
            id: "econ-lucas",
            note: "Accepts rational expectations but shows sticky prices let policy matter.",
          },
          {
            id: "econ-keynes",
            note: "Rebuilds Keynes's case on microfoundations.",
          },
        ],
      },
      {
        id: "econ-minsky",
        title: "The Financial Instability Hypothesis & Stabilizing an Unstable Economy",
        author: "Hyman Minsky",
        year: "1977 / 1986",
        era: "great-debates",
        tradition: "keynesian",
        tagline: "Stability breeds instability: calm years encourage riskier debt until the crash.",
        summary:
          "Minsky read Keynes as a theorist of finance under uncertainty, a reading the synthesis had dropped. In good times borrowers move from 'hedge' finance (income covers debt) to 'speculative' (rolling over principal) to 'Ponzi' finance (borrowing to pay interest), until a shock forces fire sales and a crash, later nicknamed a 'Minsky moment'. Largely ignored by the mainstream, he became famous after 2008.",
        repliesTo: [
          {
            id: "econ-keynes",
            note: "Reads Keynes as a theorist of finance and uncertainty.",
          },
          {
            id: "econ-neoclassical-synthesis",
            note: "Faults the synthesis for leaving banks and debt out of macroeconomics.",
          },
        ],
      },
      {
        id: "econ-kahneman",
        title: "Bounded Rationality & Prospect Theory",
        author: "Herbert Simon; Daniel Kahneman & Amos Tversky",
        year: "1955 / 1979",
        era: "great-debates",
        tradition: "institutional",
        tagline: "People are boundedly rational and systematically biased: losses loom larger than gains.",
        summary:
          "Herbert Simon argued that people 'satisfice' within limited information and computing power. Kahneman and Tversky's experiments showed choices that violate expected utility in predictable ways: people judge outcomes against a reference point, weigh losses about twice as heavily as gains and are swayed by framing. Richard Thaler built behavioral economics on this; Kahneman won the 2002 Nobel prize.",
        repliesTo: [
          {
            id: "econ-game-theory",
            note: "Shows real choices violate von Neumann–Morgenstern expected utility.",
          },
        ],
      },
      {
        id: "econ-sen",
        title: "Equality of What? & Development as Freedom",
        author: "Amartya Sen",
        year: "1979 / 1999",
        era: "great-debates",
        tradition: "institutional",
        tagline: "Development means expanding what people are able to do and be, not just income or utility.",
        summary:
          "Sen argued that neither utility, which adapts to deprivation, nor Rawls's primary goods, which ignore how differently people turn resources into lives, measures well-being. What matters are capabilities: real freedoms to be nourished, healthy and educated and to take part in public life. His study of famines showed they come from collapses in entitlements, not simply food shortages. It shaped the UN's Human Development Index; he won the 1998 Nobel prize.",
        repliesToExternal: ["Utilitarian welfare economics", "GDP as the measure of progress"],
        repliesTo: [],
      },
      {
        id: "econ-institutions",
        title: "Institutions, Institutional Change and Economic Performance & Why Nations Fail",
        author: "Douglass North; Daron Acemoglu & James Robinson",
        year: "1990 / 2012",
        era: "great-debates",
        universalEra: "later",
        tradition: "institutional",
        tagline: "Institutions, the rules of the game, decide which nations get rich.",
        summary:
          "Growth models explained income by capital, labor and technology, but not why some societies accumulate and innovate. North defined institutions as the humanly devised rules of the game and showed how secure property and limits on rulers lowered transaction costs in early modern England. Acemoglu and Robinson contrasted 'inclusive' institutions that spread power and opportunity with 'extractive' ones serving a narrow elite, starting from the two Nogales on either side of the US–Mexico border.",
        repliesToExternal: ["The Solow growth model"],
        repliesTo: [
          {
            id: "econ-coase",
            note: "Builds on Coase's transaction costs to explain economic history.",
          },
        ],
      },

      // 7. After 2008
      {
        id: "econ-amsden",
        title: "Asia's Next Giant: South Korea and Late Industrialization",
        author: "Alice H. Amsden",
        year: "1989",
        era: "japan",
        universalEra: "twentieth-century",
        tradition: "developmental",
        tagline: "Korea grew by getting prices 'wrong' on purpose and making firms earn their subsidies.",
        summary: "Amsden argues that late industrial countries learn by borrowing technology, and that the Korean state disciplined big business with export targets. Supporters of the free market disputed how much the state deserved the credit.",
        repliesTo: [
          {
            id: "econ-johnson",
            note: "Extends to Korea the study of the developmental state that Johnson had begun with Japan.",
            cross: false
          },
          {
            id: "econ-hamilton-list",
            kind: "inheritance",
            note: "Revives the case for protected learning industries associated with Hamilton and List.",
            cross: true
          }
        ],
        repliesToExternal: [
          "The World Bank's market-based explanation of East Asian growth"
        ]
      },
      {
        id: "econ-piketty",
        title: "Capital in the Twenty-First Century",
        author: "Thomas Piketty",
        year: "2013",
        era: "after-2008",
        tradition: "socialist-heterodox",
        tagline: "When the return on capital outpaces growth (r > g), inherited wealth and inequality rise.",
        summary:
          "Using two centuries of tax records, Piketty challenged Simon Kuznets's view that inequality falls as economies mature. The mid-20th-century compression was an exception caused by wars, depression and progressive taxes; when the return on capital exceeds the growth rate, wealth concentrates and 'patrimonial capitalism' returns. He proposed a global progressive tax on capital.",
        repliesToExternal: ["The Kuznets curve (1955)"],
        repliesTo: [
          {
            id: "econ-cambridge-capital",
            note: "Piketty discusses the controversy when setting out his own use of capital."
          },
          {
            id: "econ-marx",
            note: "Returns, with data instead of the labor theory, to Marx's question of capital's share.",
          },
        ],
      },
      {
        id: "econ-mmt",
        title: "Modern Monetary Theory (The Deficit Myth)",
        author: "Stephanie Kelton, Warren Mosler & L. Randall Wray",
        year: "1990s – 2020",
        era: "after-2008",
        tradition: "keynesian",
        tagline: "A country that issues its own currency is limited by inflation, not by running out of money.",
        summary:
          "Building on Keynes, on Minsky (Wray's teacher) and on older chartalist ideas of money as a creature of the state, MMT argues that a currency-issuing government spends first and taxes later, so it cannot go bankrupt in its own currency. The real limit is inflation, which taxes, not deficit targets, should manage; a job guarantee would anchor full employment. Mainstream critics reply that it understates inflation risk and the role of central banks.",
        repliesToExternal: ["Mainstream fears about deficits and public debt"],
        repliesTo: [
          {
            id: "econ-minsky",
            note: "Wray, Minsky's student, carries his Keynesian view of money and finance forward.",
          },
          {
            id: "econ-keynes",
            note: "Pushes Keynes's case for deficit spending to a theory of sovereign money.",
          },
        ],
      },

      // 8. Japan & the developmental line
      {
        id: "econ-ishida",
        title: "Tohi mondō & Sekimon Shingaku (石門心学)",
        author: "Ishida Baigan",
        year: "1739",
        era: "japan",
        universalEra: "early-modern",
        tradition: "developmental",
        tagline: "Honest profit is a merchant's way of serving Heaven.",
        summary:
          "Tokugawa Neo-Confucianism ranked merchants last, below samurai, farmers and artisans, as people who produce nothing. Ishida Baigan, a former merchant's clerk in Kyoto, answered that a merchant's fair profit is like a samurai's stipend, his service to society, and that frugality, honesty and diligence let anyone realize the moral nature of the heart. His Sekimon Shingaku school spread this ethic among townspeople.",
        repliesToExternal: ["The Neo-Confucian four-class order"],
        repliesTo: [],
      },
      {
        id: "econ-shibusawa",
        title: "The Analects and the Abacus (『論語と算盤』)",
        author: "Shibusawa Eiichi",
        year: "1916",
        era: "japan",
        tradition: "developmental",
        tagline: "Unite the Analects and the abacus, ethics and profit.",
        summary:
          "Shibusawa, a former Tokugawa retainer who studied French finance in 1867, founded Japan's first modern bank and helped establish some 500 companies. Against both Confucian contempt for profit and Western capitalism without morals, he argued that wealth gained by righteous means serves the nation. He is called the father of Japanese capitalism and has appeared on the 10,000-yen note since 2024.",
        repliesToExternal: ["Western profit-first capitalism"],
        repliesTo: [
          {
            id: "econ-ishida",
            note: "Carries the Tokugawa merchant ethic of honest profit into modern business.",
          },
        ],
      },
      {
        id: "econ-akamatsu",
        title: "The Flying-Geese Model (雁行形態論)",
        author: "Akamatsu Kaname",
        year: "1935 / 1962",
        era: "japan",
        tradition: "developmental",
        tagline: "Countries climb the industrial ladder in formation, following a leader.",
        summary:
          "Studying Japan's wool and cotton industries, Akamatsu saw a sequence: a country first imports a product, then makes it at home, then exports it, then moves on to higher-value goods while handing the old ones to followers. Across countries this forms a V of flying geese, with Japan leading and other East Asian economies following. It turned comparative advantage into a dynamic, policy-guided ladder.",
        repliesTo: [
          {
            id: "econ-ricardo",
            note: "Makes Ricardo's static comparative advantage dynamic.",
          },
          {
            id: "econ-hamilton-list",
            note: "Describes List's catch-up industrialization as a regional pattern.",
          },
        ],
      },
      {
        id: "econ-johnson",
        title: "MITI and the Japanese Miracle",
        author: "Chalmers Johnson",
        year: "1982",
        era: "japan",
        tradition: "developmental",
        tagline: "Japan grew through a developmental state: List in practice.",
        summary:
          "Johnson traced Japan's postwar growth to the Ministry of International Trade and Industry, an elite bureaucracy that picked strategic industries and steered them with credit, licenses and 'administrative guidance'. He called this a capitalist developmental state, distinct from both American regulation and Soviet planning. The idea shaped later accounts of Korea, Taiwan and China.",
        repliesToExternal: ["Free-market explanations of Japan's growth"],
        repliesTo: [
          {
            id: "econ-hamilton-list",
            note: "Finds List's national system at work in MITI's industrial policy.",
          },
          {
            id: "econ-akamatsu",
            note: "Explains how the lead goose was steered by the state.",
          },
        ],
      },
      {
        id: "econ-koo",
        title: "Balance-Sheet Recession (The Holy Grail of Macroeconomics)",
        author: "Richard Koo",
        year: "2003 / 2008",
        era: "japan",
        universalEra: "later",
        tradition: "developmental",
        tagline:
          "After a bubble firms pay down debt instead of borrowing, so monetary policy stops working and government must spend.",
        summary:
          "When Japan's asset bubble burst in 1990, companies were left with debts far larger than their shrunken assets. Koo, an economist at Nomura, argued they switched from maximizing profit to minimizing debt, repaying loans even at zero interest rates. With the private sector saving, monetary easing pushes on a string, and only government borrowing and spending keep demand from collapsing. After 2008 the idea was applied to the US and Europe.",
        repliesTo: [
          {
            id: "econ-friedman",
            note: "Rejects monetarist explanations of Japan's lost decades.",
          },
          {
            id: "econ-keynes",
            note: "Revives Keynesian fiscal policy for a private sector that won't borrow.",
          },
        ],
      },
      {
        id: "econ-krugman",
        title: "New Trade Theory and New Economic Geography",
        author: "Paul Krugman",
        year: "1979 / 1991",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "Countries trade similar goods because of increasing returns, and industry clusters for the same reason.",
        summary:
          "Comparative advantage could not explain why rich countries mostly trade similar goods with each other. Krugman modelled trade with economies of scale and consumers' love of variety, so that even identical countries gain from specializing in different brands and products. In 1991 he applied the same tools to geography, explaining how industries concentrate in cores while peripheries lag. He received the Nobel Prize in 2008.",
        repliesTo: [
          { id: "econ-ricardo", note: "Adds increasing returns to Ricardo's comparative advantage." },
          { id: "econ-hamilton-list", note: "Gives a formal basis to the infant-industry and agglomeration arguments of List's tradition." },
        ],
      },
      {
        id: "econ-washington-consensus",
        title: "The Washington Consensus",
        author: "John Williamson; the IMF, World Bank and US Treasury",
        year: "1989",
        era: "great-debates",
        tradition: "neoclassical",
        tagline: "Stabilize, privatize, liberalize: ten reforms for developing and transition economies.",
        summary:
          "Williamson coined the phrase for ten policies that Washington institutions agreed Latin American countries needed after the debt crisis: fiscal discipline, tax reform, market interest and exchange rates, trade and investment liberalization, privatization, deregulation and secure property rights. Applied with 'shock therapy' in post-communist Russia and Eastern Europe, it became the emblem of 1990s neoliberal globalization, and the target of critics such as Stiglitz after the Asian and Russian crises of 1997–98.",
        repliesTo: [
          { id: "econ-friedman", note: "Puts the monetarist and free-market revival into development policy." },
          { id: "econ-hayek", note: "Rests on the case for markets and price signals against planning." },
        ],
      },
      {
        id: "econ-climate",
        title: "The Economics of Climate Change: Nordhaus's DICE Model and the Stern Review",
        author: "William Nordhaus; Nicholas Stern",
        year: "1992 / 2006",
        era: "great-debates",
        universalEra: "later",
        tradition: "neoclassical",
        tagline: "Climate change is the greatest market failure the world has seen; price carbon.",
        summary:
          "Nordhaus's DICE model (1992) joined climate science to an economic growth model to weigh the costs of cutting emissions against the damage of warming, recommending a gradually rising carbon tax; he won the Nobel Prize in 2018. The Stern Review for the British government (2006) used a low discount rate on future welfare and called for much faster action. Their debate over discounting the future set the terms of climate policy and carbon pricing.",
        repliesTo: [
          { id: "econ-marshall", note: "Treats emissions as an externality, in the line of Marshall and Pigou." },
          { id: "econ-coase", note: "Coase's bargaining fails when billions of people and future generations are affected." },
          { id: "econ-malthus", note: "Takes up the old question of limits to growth with a growth model." },
        ],
      },
      {
        id: "econ-thaler-nudge",
        title: "Nudge",
        author: "Richard Thaler & Cass Sunstein",
        year: "2008",
        era: "after-2008",
        tradition: "institutional",
        tagline: "Design choices so that people's predictable errors work for them: libertarian paternalism.",
        summary:
          "Building on Thaler's work on mental accounting and self-control, the book argued that since choices are always framed somehow, governments and firms should set defaults that help people, such as automatic enrolment in pension plans, while leaving them free to opt out. Britain set up a 'Nudge Unit' in 2010 and many governments followed. Thaler received the Nobel Prize in 2017; critics questioned both the effect sizes and the paternalism.",
        repliesTo: [
          { id: "econ-kahneman", note: "Turns Kahneman and Tversky's heuristics and biases into policy." },
          { id: "econ-public-choice", note: "Answers worries about state power by preserving freedom of choice." },
        ],
      },
      {
        id: "econ-bernanke",
        title: "Banking Crises and the Response to 2008",
        author: "Ben Bernanke; Douglas Diamond & Philip Dybvig",
        year: "1983 / 2008",
        era: "after-2008",
        tradition: "keynesian",
        tagline: "Bank failures deepen depressions, so central banks must stop the panic.",
        summary:
          "In 1983 Diamond and Dybvig modelled why banks are vulnerable to self-fulfilling runs, and Bernanke showed that bank failures, by destroying credit relationships, turned the 1930s downturn into the Great Depression. As Federal Reserve chairman in 2008 Bernanke acted on his research: emergency lending, bailouts and 'quantitative easing', buying long-term bonds on a vast scale. The three received the 2022 Nobel Prize; the crisis response remains debated.",
        repliesTo: [
          { id: "econ-friedman", note: "Extends Friedman and Schwartz's monetary history of the Depression to bank credit." },
          { id: "econ-minsky", note: "The 2008 crash was widely called a 'Minsky moment'." },
          { id: "econ-keynes", note: "Revives active stabilization policy in the crisis." },
        ],
      },
      {
        id: "econ-banerjee-duflo",
        title: "Poor Economics and Randomized Trials in Development",
        author: "Abhijit Banerjee, Esther Duflo & Michael Kremer",
        year: "2011",
        era: "after-2008",
        tradition: "developmental",
        tagline: "Fight poverty one tested intervention at a time.",
        summary:
          "Through the Abdul Latif Jameel Poverty Action Lab at MIT (2003), Banerjee and Duflo spread randomized controlled trials to test what works against poverty: deworming, bed nets, microcredit, school incentives. Poor Economics argued for careful attention to how poor people actually decide, against both grand aid optimism and aid pessimism. The three received the 2019 Nobel Prize; critics such as Angus Deaton questioned how far trial results generalize.",
        repliesTo: [
          { id: "econ-sen", note: "Develops Sen's attention to the capabilities and lives of the poor." },
          { id: "econ-washington-consensus", note: "Replaces big theories of development with tested small interventions." },
        ],
      },
      {
        id: "econ-mazzucato",
        title: "The Entrepreneurial State",
        author: "Mariana Mazzucato",
        year: "2013",
        era: "after-2008",
        tradition: "developmental",
        tagline: "Behind the iPhone stands the state: public investment takes the boldest risks.",
        summary:
          "Mazzucato argued that the technologies behind the iPhone (the internet, GPS, touchscreens, voice recognition) and much of biotech and clean energy came from state-funded research, so the state is not just a fixer of market failures but a risk-taking investor that should share in the rewards. Mission Economy (2021) called for mission-oriented industrial policy, ideas reflected in the US CHIPS and Inflation Reduction Acts of 2022.",
        repliesTo: [
          { id: "econ-schumpeter", note: "Puts the state into Schumpeter's account of innovation." },
          { id: "econ-hamilton-list", note: "Revives the case for industrial policy." },
          { id: "econ-johnson", note: "Generalizes the developmental-state lesson to rich economies." },
        ],
      },
      {
        id: "econ-china-shock",
        title: "The China Syndrome",
        author: "David Autor, David Dorn & Gordon Hanson",
        year: "2013 / 2016",
        era: "after-2008",
        tradition: "neoclassical",
        tagline: "Trade with China cost whole American towns their jobs, and they did not recover.",
        summary:
          "Studying US local labour markets after China joined the World Trade Organization in 2001, the authors found that import competition destroyed manufacturing jobs in concentrated places, and that displaced workers did not move or find comparable work, contrary to the standard assumption that the gains from trade would be widely shared. The 'China shock' research changed economists' view of globalization's costs and was cited in the turn to tariffs after 2016.",
        repliesTo: [
          { id: "econ-ricardo", note: "Shows the adjustment costs that comparative-advantage models assumed away." },
          { id: "econ-krugman", note: "Krugman himself acknowledged the profession had underestimated trade's local costs." },
        ],
      },
    ],
  });
})();

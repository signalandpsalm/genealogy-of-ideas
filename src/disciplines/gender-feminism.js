(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];
  window.GenealogyDisciplines.push({
    "id": "gender-feminism",
    "name": "Gender & Feminism",
    "shortName": "Gender & Feminism",
    "badge": "Woke",
    "color": "#92386b",
    "soft": "#fce7f3",
    "subtitle": "Who defines women’s rights, whose work counts and how ideas about bodies and power shape everyday life.",
    "emptyIntro": "Select a work to explore the arguments it answers and the debates that followed.",
    "storageKeys": {
      "books": "ptree_custom_books_v1:gender-feminism",
      "progress": "ptree_progress_v1:gender-feminism"
    },
    "traditions": [
      {
        "id": "rights",
        "label": "Citizenship & Rights",
        "color": "#0f766e",
        "soft": "#ccfbf1"
      },
      {
        "id": "labor",
        "label": "Labor, Race & Solidarity",
        "color": "#1d4ed8",
        "soft": "#dbeafe"
      },
      {
        "id": "empire",
        "label": "Empire & Social Reform",
        "color": "#b91c1c",
        "soft": "#fee2e2"
      },
      {
        "id": "sexuality",
        "label": "Sexuality & Gender",
        "color": "#7e22ce",
        "soft": "#f3e8ff"
      },
      {
        "id": "knowledge",
        "label": "Science & Knowledge",
        "color": "#a16207",
        "soft": "#fef3c7"
      }
    ],
    "eras": [
      {
        "id": "gen-renaissance-reformation",
        "label": "Renaissance & Reformation",
        "period": "1400 – 1599",
        "universalEra": "renaissance-reformation"
      },
      {
        "id": "gen-early-modern",
        "label": "Early Modern",
        "period": "1600 – 1769",
        "universalEra": "early-modern"
      },
      {
        "id": "gen-revolution-idealism",
        "label": "Revolution & Reform",
        "period": "1770 – 1839",
        "universalEra": "revolution-idealism"
      },
      {
        "id": "gen-radical-19c",
        "label": "The Long 19th Century",
        "period": "1840 – 1899",
        "universalEra": "radical-19c"
      },
      {
        "id": "gen-twentieth-century",
        "label": "The 20th Century",
        "period": "1900 – 1969",
        "universalEra": "twentieth-century"
      },
      {
        "id": "gen-later",
        "label": "Contemporary Debates",
        "period": "1970 onward",
        "universalEra": "later"
      }
    ],
    "corePath": [
      "gen-pizan",
      "gen-astell",
      "gen-gouges",
      "gen-truth",
      "gen-he",
      "gen-friedan",
      "gen-rubin",
      "gen-combahee",
      "gen-mohanty",
      "gen-crenshaw",
      "gen-stryker",
      "gen-lugones"
    ],
    "books": [
      {
        "id": "gen-pizan",
        "title": "The Book of the City of Ladies",
        "author": "Christine de Pizan",
        "year": "1405",
        "era": "gen-renaissance-reformation",
        "universalEra": "renaissance-reformation",
        "tradition": "rights",
        "tagline": "Who gets to write the history of women?",
        "summary": "Reason, Rectitude and Justice help Christine build an allegorical city. Each story of a capable woman supplies another stone in her answer to misogynist books.",
        "repliesTo": []
      },
      {
        "id": "gen-barre",
        "title": "On the Equality of the Two Sexes",
        "author": "François Poullain de la Barre",
        "year": "1673",
        "era": "gen-early-modern",
        "universalEra": "early-modern",
        "tradition": "rights",
        "tagline": "Habit can make a prejudice look like a fact of nature.",
        "summary": "Applying Cartesian doubt to claims of male superiority, Poullain asks how anyone can judge ability when access to study is unequal.",
        "repliesTo": [
          {
            "id": "gen-pizan",
            "kind": "parallel",
            "note": "Where Christine gathers counterexamples, Poullain questions the test itself.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-astell",
        "title": "Some Reflections upon Marriage",
        "author": "Mary Astell",
        "year": "1700",
        "era": "gen-early-modern",
        "universalEra": "early-modern",
        "tradition": "rights",
        "tagline": "What becomes of liberty when a wife must obey an arbitrary ruler?",
        "summary": "Astell advises women to weigh the risks before marrying. Her criticism of husbands’ power coexists with a religious commitment to hierarchy.",
        "repliesTo": [
          {
            "id": "gen-barre",
            "kind": "parallel",
            "note": "Moves the question of equal reason into a household governed by one spouse.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-gouges",
        "title": "Declaration of the Rights of Woman and of the Female Citizen",
        "author": "Olympe de Gouges",
        "year": "1791",
        "era": "gen-revolution-idealism",
        "universalEra": "revolution-idealism",
        "tradition": "rights",
        "tagline": "A woman who can mount the scaffold should also be able to mount the rostrum.",
        "summary": "Rewriting the French declaration article by article, de Gouges demands a voice in lawmaking and a share in public office. She appends a proposed contract between partners.",
        "repliesTo": [
          {
            "id": "gen-astell",
            "kind": "parallel",
            "note": "The proposed contract gives both partners a say over property and children.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-stanton",
        "title": "Declaration of Sentiments",
        "author": "Elizabeth Cady Stanton",
        "year": "1848",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "rights",
        "tagline": "The Seneca Falls convention counts disenfranchisement among the injuries women suffer.",
        "summary": "The declaration adapts the language of American independence to enumerate grievances over wages, custody, education and the vote.",
        "repliesTo": [
          {
            "id": "gen-gouges",
            "kind": "parallel",
            "note": "Both rewrite a founding declaration to identify people excluded from its promises.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-truth",
        "title": "Address to the Women’s Rights Convention in Akron",
        "author": "Sojourner Truth",
        "year": "1851",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "rights",
        "tagline": "Truth invokes her own strength and labor to dispute the case for female dependence.",
        "summary": "Marius Robinson’s contemporary report records arguments about intellect and the Bible. The familiar repeated question comes from Frances Gage’s much later version.",
        "repliesTo": [
          {
            "id": "gen-stanton",
            "note": "The convention demand for rights meets testimony from a woman formerly enslaved.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-taylor",
        "title": "The Enfranchisement of Women",
        "author": "Harriet Taylor Mill",
        "year": "1851",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "rights",
        "tagline": "Political rights and access to paid occupations belong together.",
        "summary": "Reporting on the Worcester convention for British readers, Taylor argues that custom cannot settle which work women can do. Competition would let individuals decide.",
        "repliesTo": [
          {
            "id": "gen-stanton",
            "note": "Takes up the franchise demand advanced at Seneca Falls through the subsequent Worcester meeting.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-ward",
        "title": "An Appeal Against Female Suffrage",
        "author": "Mary Augusta Ward",
        "year": "1889",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "rights",
        "tagline": "Anti-suffragists defend public service for women while opposing a parliamentary vote.",
        "summary": "The appeal distinguishes local and charitable work from national decisions backed by military force. Its signatories fear the vote would weaken a distinct civic role.",
        "repliesTo": [
          {
            "id": "gen-taylor",
            "note": "Defends the division of political duties that Taylor wants opened to individual choice.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-cooper",
        "title": "A Voice from the South",
        "author": "Anna Julia Cooper",
        "year": "1892",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "labor",
        "tagline": "Cooper asks who speaks for Black women in debates about racial progress.",
        "summary": "The essays make higher education for Black women a public question. Cooper challenges leaders who speak of the whole race while hearing only men.",
        "repliesTo": [
          {
            "id": "gen-truth",
            "note": "Extends the question of whose experience counts to educational leadership.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-amin",
        "title": "The Liberation of Women",
        "author": "Qasim Amin",
        "year": "1899",
        "era": "gen-radical-19c",
        "universalEra": "radical-19c",
        "tradition": "empire",
        "tagline": "Amin ties education and marriage reform to Egypt’s political future.",
        "summary": "He challenges seclusion and unilateral divorce but often justifies education through the benefits to husbands and children.",
        "repliesTo": [
          {
            "id": "gen-taylor",
            "kind": "parallel",
            "note": "Grounds reform in family welfare where Taylor emphasizes individual choice.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-rokeya",
        "title": "Sultana’s Dream",
        "author": "Begum Rokeya",
        "year": "1905",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "empire",
        "tagline": "In Ladyland the men live in seclusion and women run the laboratories.",
        "summary": "Rokeya’s narrator encounters solar kitchens and scientists who repel an invasion. Reversing purdah makes the usual distribution of safety and freedom look strange.",
        "repliesTo": [
          {
            "id": "gen-amin",
            "kind": "parallel",
            "note": "Turns the debate about seclusion into a thought experiment about who poses a danger.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-he",
        "title": "On the Question of Women’s Liberation",
        "author": "He-Yin Zhen",
        "year": "1907",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "labor",
        "tagline": "What good is a seat in parliament to a woman who cannot afford food?",
        "summary": "Writing in an anarchist journal in Tokyo, He-Yin argues that a few elite women can gain office while most remain dependent on employers and families.",
        "repliesTo": [
          {
            "id": "gen-taylor",
            "kind": "parallel",
            "note": "Questions whether entry into professions can free the women who serve professional households.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-goldman",
        "title": "The Tragedy of Woman’s Emancipation",
        "author": "Emma Goldman",
        "year": "1910",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "labor",
        "tagline": "A paycheck alone cannot undo the habits of obedience.",
        "summary": "Goldman asks why professional independence so often means exhaustion and loneliness. She wants women to be able to choose intimacy without surrendering autonomy.",
        "repliesTo": [
          {
            "id": "gen-he",
            "kind": "parallel",
            "note": "Adds the emotional costs of independence to the critique of wage work.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-raicho",
        "title": "In the Beginning, Woman Was the Sun",
        "author": "Hiratsuka Raichō",
        "year": "1911",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "empire",
        "tagline": "Raichō opens Seitō with an image of women shining by their own light.",
        "summary": "The manifesto contrasts the sun with a moon that reflects another body’s light. The new magazine offered women a place to publish in their own voices.",
        "repliesTo": [
          {
            "id": "gen-rokeya",
            "kind": "parallel",
            "note": "Both use an imagined reversal to picture women directing intellectual life.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-mead",
        "title": "Sex and Temperament in Three Primitive Societies",
        "author": "Margaret Mead",
        "year": "1935",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "sexuality",
        "tagline": "Mead compares the temperaments different societies expect of men and women.",
        "summary": "Her accounts of three communities in New Guinea challenge assumptions about aggression and care. Later anthropologists disputed the uniformity of her portraits.",
        "repliesTo": [
          {
            "id": "gen-barre",
            "kind": "parallel",
            "note": "Uses field comparisons to test claims that custom passes off as nature.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-woolf",
        "title": "Three Guineas",
        "author": "Virginia Woolf",
        "year": "1938",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "rights",
        "tagline": "Can women prevent war by joining the professions that help organize it?",
        "summary": "Woolf divides three donations among education, employment and peace. Her outsider questions the prestige of uniforms, titles and patriotic loyalties.",
        "repliesTo": [
          {
            "id": "gen-ward",
            "note": "Turns exclusion from military authority into a vantage point for criticizing it.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-friedan",
        "title": "The Feminine Mystique",
        "author": "Betty Friedan",
        "year": "1963",
        "era": "gen-twentieth-century",
        "universalEra": "twentieth-century",
        "tradition": "labor",
        "tagline": "Why do some suburban housewives feel trapped in homes they were taught to want?",
        "summary": "Friedan reads magazines alongside interviews to trace how domestic fulfillment became a prescription. Her sample gives little space to women already obliged to earn a wage.",
        "repliesTo": [
          {
            "id": "gen-woolf",
            "note": "Examines the cost of closing professional doors that Woolf saw beginning to open.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-millett",
        "title": "Sexual Politics",
        "author": "Kate Millett",
        "year": "1970",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Millett reads intimate relations as exercises of political power.",
        "summary": "Close readings of Lawrence, Miller and Mailer ask how a narrator can make domination appear erotic or inevitable.",
        "repliesTo": [
          {
            "id": "gen-friedan",
            "note": "Shifts the analysis of cultural instruction from magazines to literary fiction.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-schlafly",
        "title": "What’s Wrong with Equal Rights for Women?",
        "author": "Phyllis Schlafly",
        "year": "1972",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "rights",
        "tagline": "Schlafly argues that equal legal duties could cost homemakers protections they value.",
        "summary": "Her campaign against the Equal Rights Amendment stressed spousal support and possible conscription. Supporters disputed her predictions and sought equal protection against discrimination.",
        "repliesTo": [
          {
            "id": "gen-friedan",
            "note": "Treats economic support within marriage as a benefit worth defending.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-rubin",
        "title": "The Traffic in Women",
        "author": "Gayle Rubin",
        "year": "1975",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "How does a society turn bodily differences into compulsory social roles?",
        "summary": "Rubin brings anthropology and psychoanalysis together in her account of the sex/gender system. She asks what exchanging women between kin groups means for women’s own choices.",
        "repliesTo": [
          {
            "id": "gen-mead",
            "note": "Looks for mechanisms behind the variation in roles described by Mead.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-federici",
        "title": "Wages Against Housework",
        "author": "Silvia Federici",
        "year": "1975",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "Calling housework love makes its economic value hard to see.",
        "summary": "Federici presents the wage demand as a way to make cooking, cleaning and care visible as labor and to gain the power to refuse it.",
        "repliesTo": [
          {
            "id": "gen-friedan",
            "note": "Asks who will do the housework when a homemaker takes a second job.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-mernissi",
        "title": "Beyond the Veil",
        "author": "Fatema Mernissi",
        "year": "1975",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "empire",
        "tagline": "Mernissi asks what fears about sexuality sustain segregation.",
        "summary": "Drawing on Moroccan interviews and religious texts, she examines how assumptions about active female desire shape boundaries between public and domestic life.",
        "repliesTo": [
          {
            "id": "gen-amin",
            "note": "Reframes seclusion as a way of organizing sexual power.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-combahee",
        "title": "A Black Feminist Statement",
        "author": "Combahee River Collective",
        "year": "1977",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "The collective describes racial, sexual, heterosexual and class oppression as interlocking.",
        "summary": "The Boston group explains why members organized autonomously while working in coalitions. Identity politics meant beginning with their own conditions of life.",
        "repliesTo": [
          {
            "id": "gen-cooper",
            "note": "Develops the demand for Black women to speak for themselves into a strategy for organizing.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-raymond",
        "title": "The Transsexual Empire",
        "author": "Janice Raymond",
        "year": "1979",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Raymond argues that medical transition reinforces restrictive sex roles.",
        "summary": "She treats medical institutions as agents of patriarchy and argues for excluding trans women from women’s spaces. Trans writers challenged her denial of their agency.",
        "repliesTo": [
          {
            "id": "gen-millett",
            "note": "Extends the critique of patriarchal institutions to gender clinics.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-rich",
        "title": "Compulsory Heterosexuality and Lesbian Existence",
        "author": "Adrienne Rich",
        "year": "1980",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Rich asks how institutions make heterosexuality appear inevitable.",
        "summary": "She examines economic pressure, violence and the erasure of lesbian lives from scholarship. Her lesbian continuum also encompasses bonds outside sexual partnerships.",
        "repliesTo": [
          {
            "id": "gen-rubin",
            "note": "Expands the analysis of compulsory pairing to workplaces and historical memory.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-davis",
        "title": "Women, Race & Class",
        "author": "Angela Davis",
        "year": "1981",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "Davis traces the alliances and fractures between abolition and women’s rights.",
        "summary": "She follows enslaved workers, suffragists and domestic laborers through struggles over labor and the vote. She examines racist arguments some suffrage leaders used after emancipation.",
        "repliesTo": [
          {
            "id": "gen-stanton",
            "note": "Revisits Seneca Falls through the experiences of workers its declaration barely represented.",
            "kind": "reception",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-hooks",
        "title": "Ain’t I a Woman: Black Women and Feminism",
        "author": "bell hooks",
        "year": "1981",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "hooks asks why accounts of racism and sexism both marginalize Black women.",
        "summary": "She traces stereotypes from slavery into modern politics and critiques racism within women’s movements alongside sexism in Black liberation movements.",
        "repliesTo": [
          {
            "id": "gen-truth",
            "note": "The title invokes the later rendering of Truth’s Akron speech to challenge exclusions in feminism.",
            "kind": "reception",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-lorde",
        "title": "Sister Outsider",
        "author": "Audre Lorde",
        "year": "1984",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "Lorde asks what coalitions lose when they suppress differences among women.",
        "summary": "Essays and speeches examine anger, poetry and silence as political resources. An account of an academic conference shows how token invitations can leave authority untouched.",
        "repliesTo": [
          {
            "id": "gen-combahee",
            "note": "Explores the everyday work of building the coalitions the collective advocates.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-mohanty",
        "title": "Under Western Eyes",
        "author": "Chandra Talpade Mohanty",
        "year": "1984",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "empire",
        "tagline": "Who gets flattened into the figure of the Third World woman?",
        "summary": "Mohanty examines how Western scholarship groups women as victims before investigating their circumstances. She contrasts the different political meanings a veil can carry.",
        "repliesTo": [
          {
            "id": "gen-lorde",
            "note": "Brings the problem of erased differences to international research.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-haraway",
        "title": "A Manifesto for Cyborgs",
        "author": "Donna Haraway",
        "year": "1985",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "knowledge",
        "tagline": "Haraway imagines coalitions built through affinity across unstable boundaries.",
        "summary": "The cyborg crosses lines between organism and machine. Haraway links the figure to electronics production, military research and the labor of women in global supply chains.",
        "repliesTo": [
          {
            "id": "gen-combahee",
            "note": "Asks how people divided by different forms of work might organize together.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-harding",
        "title": "The Science Question in Feminism",
        "author": "Sandra Harding",
        "year": "1986",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "knowledge",
        "tagline": "What changes when feminists question the standards of science itself?",
        "summary": "Harding distinguishes projects that correct bias within existing methods from standpoint approaches and critiques of universal knowledge. She weighs tensions among all three.",
        "repliesTo": [
          {
            "id": "gen-haraway",
            "note": "Maps competing answers to the problem of who can speak for science.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-situated",
        "title": "Situated Knowledges",
        "author": "Donna Haraway",
        "year": "1988",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "knowledge",
        "tagline": "An observer should account for where and how she sees.",
        "summary": "Haraway uses cameras and other instruments to show how vision depends on material arrangements. Partial perspectives can be checked against one another.",
        "repliesTo": [
          {
            "id": "gen-harding",
            "note": "Responds to Harding’s account of the tension between situated inquiry and reliable knowledge.",
            "kind": "development",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-okin",
        "title": "Justice, Gender, and the Family",
        "author": "Susan Moller Okin",
        "year": "1989",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "rights",
        "tagline": "A theory of justice must explain who does the caring at home.",
        "summary": "Okin traces a cycle in which unequal pay encourages specialization at home and time away from work lowers future earnings. She argues for shared parenting.",
        "repliesTo": [
          {
            "id": "gen-federici",
            "note": "Analyzes how unpaid work weakens bargaining power over a lifetime.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-sedgwick",
        "title": "Epistemology of the Closet",
        "author": "Eve Kosofsky Sedgwick",
        "year": "1990",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Who must disclose a sexuality and who can take silence for granted?",
        "summary": "Reading literary and legal texts, Sedgwick shows how knowledge and deliberate ignorance sustain the distinction between homosexual and heterosexual. Disclosure must be negotiated with each new audience.",
        "repliesTo": [
          {
            "id": "gen-rich",
            "note": "Examines the unequal burden of disclosure created by presumed heterosexuality.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-crenshaw",
        "title": "Mapping the Margins",
        "author": "Kimberlé Crenshaw",
        "year": "1991",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "A shelter’s language policy can determine who escapes violence.",
        "summary": "Crenshaw examines how immigration rules, funding and political priorities shape access to help for women of color. She distinguishes structural, political and representational intersectionality.",
        "repliesTo": [
          {
            "id": "gen-combahee",
            "note": "Shows how interlocking disadvantages operate inside particular services.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-stone",
        "title": "The Empire Strikes Back: A Posttranssexual Manifesto",
        "author": "Sandy Stone",
        "year": "1991",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Stone calls for trans people to tell histories that clinics encouraged them to hide.",
        "summary": "She describes how patients learned the stories gatekeepers expected to hear. Publishing more varied accounts could change who holds authority over transition.",
        "repliesTo": [
          {
            "id": "gen-raymond",
            "note": "Answers Raymond’s portrayal of trans women as instruments of medical power.",
            "kind": "reception",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-butler",
        "title": "Bodies That Matter",
        "author": "Judith Butler",
        "year": "1993",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "How does repetition make a norm seem like a bodily fact?",
        "summary": "Butler examines the rules that make some bodies recognizable and leave others outside accepted categories. Performativity depends on inherited conventions that constrain an individual’s choices.",
        "repliesTo": [
          {
            "id": "gen-rubin",
            "note": "Questions whether sex can serve as a stable starting point for a theory of gender.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-stryker",
        "title": "My Words to Victor Frankenstein Above the Village of Chamounix",
        "author": "Susan Stryker",
        "year": "1994",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "Stryker gives the supposed monster a speaking voice.",
        "summary": "Combining performance, autobiography and theory, Stryker reclaims the comparison between a surgically altered body and Frankenstein’s creature. Rage becomes a response to exclusion.",
        "repliesTo": [
          {
            "id": "gen-stone",
            "note": "Enacts Stone’s call for trans authors to speak about embodied experience.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-fraser",
        "title": "After the Family Wage",
        "author": "Nancy Fraser",
        "year": "1994",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "What would welfare policy look like if everyone were expected to give care?",
        "summary": "Fraser compares helping everyone become breadwinners with supporting caregivers separately. Her alternative reorganizes employment around workers who also care for others.",
        "repliesTo": [
          {
            "id": "gen-okin",
            "note": "Translates shared parenting into a test for welfare institutions.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-connell",
        "title": "Masculinities",
        "author": "Raewyn Connell",
        "year": "1995",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "How do hierarchies among men help sustain men’s power over women?",
        "summary": "Life histories distinguish dominant, complicit, subordinated and marginalized positions. A culturally honored masculinity need not describe how most men live.",
        "repliesTo": [
          {
            "id": "gen-rubin",
            "note": "Examines divisions within one side of the gender relations Rubin describes.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-kimmel",
        "title": "Manhood in America",
        "author": "Michael Kimmel",
        "year": "1996",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "sexuality",
        "tagline": "American ideals of manhood have changed with work and competition among men.",
        "summary": "Kimmel follows the rise of the self-made man and the recurring fear of failing to measure up. He examines who was excluded from this ideal.",
        "repliesTo": [
          {
            "id": "gen-connell",
            "note": "Gives a national history of competition over the dominant masculine ideal.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-oyewumi",
        "title": "The Invention of Women",
        "author": "Oyèrónkẹ́ Oyěwùmí",
        "year": "1997",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "empire",
        "tagline": "Can translating a Yorùbá title as female impose a hierarchy on the past?",
        "summary": "Oyěwùmí argues that relative seniority organized much of precolonial Ọ̀yọ́ social life. Her claim about the limited role of bodily sex has prompted debate among African scholars.",
        "repliesTo": [
          {
            "id": "gen-mohanty",
            "note": "Tests the portability of the category woman against language and lineage.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-fausto",
        "title": "Sexing the Body",
        "author": "Anne Fausto-Sterling",
        "year": "2000",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "knowledge",
        "tagline": "Clinical decisions help determine which bodily differences count as sex differences.",
        "summary": "Fausto-Sterling follows debates over chromosomes, hormones and genital surgery. She argues that development reflects ongoing interactions between bodies and environments.",
        "repliesTo": [
          {
            "id": "gen-butler",
            "note": "Offers a clinical comparison for the question of how norms acquire material consequences.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-abu",
        "title": "Do Muslim Women Really Need Saving?",
        "author": "Lila Abu-Lughod",
        "year": "2002",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "empire",
        "tagline": "What does the language of rescue conceal about war in Afghanistan?",
        "summary": "Abu-Lughod distinguishes the burqa’s local meanings from its use as a symbol in arguments for intervention. She asks readers to consider obligations arising from international politics.",
        "repliesTo": [
          {
            "id": "gen-mohanty",
            "note": "Shows how a single image of an oppressed woman can support a foreign policy.",
            "kind": "parallel",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-lugones",
        "title": "Heterosexualism and the Colonial / Modern Gender System",
        "author": "María Lugones",
        "year": "2007",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "empire",
        "tagline": "Lugones asks how colonial rule remade gender categories along racial lines.",
        "summary": "She argues that colonial authorities assigned different meanings to femininity and humanity for colonizers and colonized people. This extends debates over the coloniality of power.",
        "repliesTo": [
          {
            "id": "gen-oyewumi",
            "note": "Draws on Oyěwùmí’s account of colonial classification to question a universal gender binary.",
            "kind": "borrowing",
            "cross": false
          }
        ]
      },
      {
        "id": "gen-ahmed",
        "title": "Living a Feminist Life",
        "author": "Sara Ahmed",
        "year": "2017",
        "era": "gen-later",
        "universalEra": "later",
        "tradition": "labor",
        "tagline": "Why does pointing out a problem so often make the speaker the problem?",
        "summary": "Ahmed follows complaints through universities and family gatherings. The figure of the feminist killjoy shows what maintaining a pleasant atmosphere can demand of people facing discrimination.",
        "repliesTo": [
          {
            "id": "gen-lorde",
            "note": "Draws on Lorde’s writing about survival to assemble practical resources for dissent.",
            "kind": "reception",
            "cross": false
          }
        ]
      }
    ]
  });
})();

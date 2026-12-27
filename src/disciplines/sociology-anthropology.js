(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "sociology-anthropology",
    name: "Sociology & Anthropology",
    shortName: "Sociology & Anthro",
    color: "#c2410c",
    soft: "#ffedd5",
    subtitle:
      "How thinkers moved from ancient ethnography and comparative history to classical social theory, fieldwork anthropology, structuralism, practice theory, and STS.",
    emptyIntro:
      "Pick any ethnography, sociological treatise, or theoretical work to trace how scholars explained culture, solidarity, power, and social change.",
    storageKeys: {
      books: "ptree_custom_books_v1:sociology-anthropology",
      progress: "ptree_progress_v1:sociology-anthropology",
    },
    traditions: [
      { id: "proto-social", label: "Proto-Sociology & Ethnography", color: "#b45309", soft: "#fef3c7" },
      { id: "classical-sociology", label: "Classical Sociology", color: "#c2410c", soft: "#ffedd5" },
      { id: "cultural-anthro", label: "Cultural & Social Anthropology", color: "#0f766e", soft: "#ccfbf1" },
      { id: "structural-interpretive", label: "Structuralism & Interactionism", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "critical-practice", label: "Critical Theory & Practice", color: "#7c3aed", soft: "#ede9fe" },
      { id: "global-contemporary", label: "Non-Western, STS & Global", color: "#be185d", soft: "#fce7f3" },
    ],
    eras: [
      { id: "soc-proto", label: "Proto-Sociology & Ethnography", period: "5th c. BC – 1790", universalEra: "antiquity-roots" },
      { id: "soc-founding", label: "Positivism, Evolution & Class", period: "1830 – 1899", universalEra: "radical-19c" },
      { id: "soc-classical", label: "Classical Sociology & Fieldwork", period: "1893 – 1935", universalEra: "twentieth-century" },
      { id: "soc-functional-structural", label: "Functionalism, Structuralism & Interaction", period: "1937 – 1967", universalEra: "twentieth-century" },
      { id: "soc-critical-practice", label: "Interpretive, Practice & Systems", period: "1968 – 1986", universalEra: "twentieth-century" },
      { id: "soc-global-sts", label: "Reflexive Ethnography, STS & Networks", period: "1987 – 2005", universalEra: "later" },
      { id: "soc-contemporary", label: "Debt, Multispecies & Cultural Evolution", period: "2010 – Present", universalEra: "later" },
    ],
    corePath: [
      "soc-herodotus",
      "soc-ibn-khaldun",
      "soc-comte",
      "soc-marx-engels",
      "soc-durkheim",
      "soc-weber",
      "soc-boas",
      "soc-malinowski",
      "soc-mauss",
      "soc-parsons",
      "soc-levi-strauss",
      "soc-goffman",
      "soc-geertz",
      "soc-bourdieu",
      "soc-latour",
      "soc-graeber",
    ],
    books: [
      // === ERA 1: PROTO-SOCIOLOGY & ETHNOGRAPHY (5) ===
      {
        id: "soc-herodotus",
        title: "Histories",
        author: "Herodotus of Halicarnassus",
        year: "c. 430 BC",
        era: "soc-proto",
        universalEra: "antiquity-roots",
        tradition: "proto-social",
        tagline: "Custom (nomos) is king of all: comparative ethnography of Greek, Persian, Egyptian, and Scythian worlds.",
        summary:
          "Recording the customs, kinship, funerary rites, and diets of Mediterranean and Eurasian peoples, Herodotus modeled cultural relativism and comparative ethnographic inquiry.",
        repliesTo: [],
      },
      {
        id: "soc-ibn-khaldun",
        title: "Muqaddimah (Ilm al-Umran)",
        author: "Ibn Khaldūn",
        year: "1377",
        era: "soc-proto",
        universalEra: "medieval",
        tradition: "proto-social",
        tagline: "Founds the 'science of human association' around group solidarity (asabiyya) and urban-nomadic cycles.",
        summary:
          "Ibn Khaldūn treated social cohesion, division of labor, and dynastic rise-and-fall as law-governed social phenomena rather than mere moral anecdotes.",
        repliesTo: [],
      },
      {
        id: "soc-vico-montesquieu",
        title: "The New Science & The Spirit of the Laws",
        author: "Giambattista Vico & Montesquieu",
        year: "1725 / 1748",
        era: "soc-proto",
        universalEra: "early-modern",
        tradition: "proto-social",
        tagline: "Humanity makes its own history; laws and institutions covary with climate, commerce, and mores.",
        summary:
          "Vico argued we can understand social institutions because humans made them, while Montesquieu pioneered comparative social typology across republics, monarchies, and despotisms.",
        repliesTo: [],
      },
      {
        id: "soc-rousseau-ferguson",
        title: "Discourse on Inequality & Essay on the History of Civil Society",
        author: "Jean-Jacques Rousseau & Adam Ferguson",
        year: "1755 / 1767",
        era: "soc-proto",
        universalEra: "early-modern",
        tradition: "proto-social",
        tagline: "Traces property, division of labor, and unintended social order across stages of society.",
        summary:
          "Rousseau diagnosed inequality as an artifact of social comparison and property, while Ferguson showed civil society arises from human action, not human design.",
        repliesTo: [
          {
            id: "soc-vico-montesquieu",
            note: "Develops Montesquieu's comparative social types into historical stage theories of civil society.",
          },
        ],
      },
      {
        id: "soc-tocqueville",
        title: "Democracy in America",
        author: "Alexis de Tocqueville",
        year: "1835 / 1840",
        era: "soc-proto",
        universalEra: "radical-19c",
        tradition: "proto-social",
        tagline: "Voluntary associations and egalitarian mores mediate between atomized individuals and the state.",
        summary:
          "Through comparative fieldwork in the United States, Tocqueville analyzed how equality of conditions reshapes religion, family, civil associations, and conformity.",
        repliesTo: [
          {
            id: "soc-vico-montesquieu",
            note: "Applies Montesquieu's comparative institutional sociology to modern democratic society.",
          },
          {
            id: "soc-rousseau-ferguson",
            note: "Tests Rousseau's and Ferguson's fears about atomization and commercial civil society in practice.",
          },
        ],
      },

      // === ERA 2: POSITIVISM, EVOLUTION & CLASS (8) ===
      {
        id: "soc-comte",
        title: "Course in Positive Philosophy",
        author: "Auguste Comte",
        year: "1830–1842",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Coins 'sociology' as the culminating positive science of social statics and dynamics.",
        summary:
          "Comte proposed that human thought passes through theological, metaphysical, and positive stages, calling for empirical study of social order and progress.",
        repliesTo: [
          {
            id: "soc-vico-montesquieu",
            note: "Turns Enlightenment historical stages into an explicit scientific discipline named sociology.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-martineau",
        title: "Society in America & How to Observe Morals and Manners",
        author: "Harriet Martineau",
        year: "1837 / 1838",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Writes the first systematic treatise on sociological fieldwork, measuring societies by their treatment of women and enslaved people.",
        summary:
          "Translating Comte into English and conducting empirical interviews across America, Martineau pioneered feminist sociological methodology and institutional critique.",
        repliesTo: [
          {
            id: "soc-comte",
            note: "Operationalizes Comtean positivism into concrete rules for observational fieldwork.",
          },
          {
            id: "soc-tocqueville",
            note: "Counters Tocqueville's omissions by centering gender, slavery, and domestic life in American democracy.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-marx-engels",
        title: "The German Ideology & Origin of the Family, Private Property and the State",
        author: "Karl Marx & Friedrich Engels",
        year: "1845 / 1884",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Material production and class struggle—not ideas—drive historical modes of society and kinship.",
        summary:
          "Grounds social analysis in historical materialism, linking class structure, ideology, and—in Engels's 1884 synthesis of Morgan—the transformation of family and state.",
        repliesTo: [
          {
            id: "soc-rousseau-ferguson",
            note: "Reframes Rousseau's critique of private property and Ferguson's stages around class conflict.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-spencer",
        title: "The Study of Sociology & Principles of Sociology",
        author: "Herbert Spencer",
        year: "1873 / 1876",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Models society as an evolving organism differentiating from militant to industrial structure.",
        summary:
          "Spencer popularized organic functionalism and evolutionary sociology, arguing social institutions specialize as societies grow in scale and complexity.",
        repliesTo: [
          {
            id: "soc-comte",
            note: "Replaces Comte's state-directed positivism with evolutionary structural-functional differentiation.",
          },
        ],
      },
      {
        id: "soc-tylor-morgan",
        title: "Primitive Culture & Ancient Society",
        author: "Edward Burnett Tylor & Lewis Henry Morgan",
        year: "1871 / 1877",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "cultural-anthro",
        tagline: "Defines 'culture' anthropologically and maps unilineal evolution across kinship and technology.",
        summary:
          "Tylor gave anthropology its classic holistic definition of culture, while Morgan pioneered comparative kinship studies across savagery, barbarism, and civilization.",
        repliesTo: [
          {
            id: "soc-spencer",
            note: "Applies Victorian evolutionary schemes directly to comparative ethnography and kinship.",
          },
          {
            id: "soc-herodotus",
            note: "Systematizes ancient travelers' reports into comparative evolutionary anthropology.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-tonnies",
        title: "Gemeinschaft und Gesellschaft (Community and Society)",
        author: "Ferdinand Tönnies",
        year: "1887",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Contrasts organic, face-to-face community with contractual, calculating modern society.",
        summary:
          "Tönnies introduced the foundational polarity between traditional kinship/neighborhood bonds (Gemeinschaft) and impersonal market/state associations (Gesellschaft).",
        repliesTo: [
          {
            id: "soc-marx-engels",
            note: "Translates capitalist alienation into a structural typology of social bonds.",
          },
          {
            id: "soc-spencer",
            note: "Reinterprets Spencer's militant-to-industrial shift as a loss of organic communal solidarity.",
          },
        ],
      },
      {
        id: "soc-frazer",
        title: "The Golden Bough",
        author: "James George Frazer",
        year: "1890",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "cultural-anthro",
        tagline: "Traces global myth and ritual from magic through religion to science.",
        summary:
          "Frazer's vast comparative compendium of sacred kingship, taboo, and sympathetic magic inspired early twentieth-century fieldworkers and literary modernists alike.",
        repliesTo: [
          {
            id: "soc-tylor-morgan",
            note: "Expands Tylor's evolutionary intellectualism into an encyclopedic comparison of magic and myth.",
          },
        ],
      },
      {
        id: "soc-veblen",
        title: "The Theory of the Leisure Class",
        author: "Thorstein Veblen",
        year: "1899",
        era: "soc-founding",
        universalEra: "radical-19c",
        tradition: "classical-sociology",
        tagline: "Exposes 'conspicuous consumption' as archaic status display inside modern capitalism.",
        summary:
          "Blending institutionalism and ethnography, Veblen showed how elites signal rank through wasteful leisure and pecuniary emulation.",
        repliesTo: [
          {
            id: "soc-marx-engels",
            note: "Shifts class analysis from ownership of production to status signaling and cultural emulation.",
          },
          {
            id: "soc-spencer",
            note: "Subverts Spencer's industrial progressivism by showing predatory status instincts persist.",
          },
        ],
      },

      // === ERA 3: CLASSICAL SOCIOLOGY & FIELDWORK (11) ===
      {
        id: "soc-durkheim",
        title: "Division of Labor, Suicide & Elementary Forms of Religious Life",
        author: "Émile Durkheim",
        year: "1893 / 1897 / 1912",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "Social facts are sui generis; collective conscience and ritual solidarity bind modern societies.",
        summary:
          "Establishing sociology's academic autonomy, Durkheim explained suicide rates via integration/regulation and traced sacred categories to collective effervescence.",
        repliesTo: [
          {
            id: "soc-comte",
            note: "Turns Comtean positivism into rigorous empirical methodology around social facts.",
            cross: false,
          },
          {
            id: "soc-spencer",
            note: "Rejects Spencer's utilitarian individualism: contracts presuppose non-contractual moral solidarity.",
            cross: false,
          },
          {
            id: "soc-tonnies",
            note: "Inverts Tönnies: modern organic solidarity is more interdependent, not merely mechanical.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-dubois",
        title: "The Philadelphia Negro & The Souls of Black Folk",
        author: "W. E. B. Du Bois",
        year: "1899 / 1903",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "critical-practice",
        tagline: "Pioneers urban empirical sociology and theorizes race, class, and 'double consciousness.'",
        summary:
          "Conducting house-by-house statistical fieldwork in Philadelphia, Du Bois proved racial inequality is structurally produced while articulating the phenomenology of the color line.",
        repliesTo: [
          {
            id: "soc-martineau",
            note: "Advances empirical urban survey sociology centered on racialized inequality.",
            cross: false,
          },
          {
            id: "soc-marx-engels",
            note: "Shows how the global color line intersects with class exploitation.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-simmel",
        title: "The Philosophy of Money & The Metropolis and Mental Life",
        author: "Georg Simmel",
        year: "1900 / 1903",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Analyzes micro-forms of interaction—dyads, triads, the stranger—and urban sensory overload.",
        summary:
          "Simmel founded formal and urban sociology by examining how money, fashion, secrecy, and metropolitan life reshape individuality and social distance.",
        repliesTo: [
          {
            id: "soc-tonnies",
            note: "Replaces nostalgia for community with micro-sociological analysis of urban freedom and alienation.",
            cross: false,
          },
          {
            id: "soc-marx-engels",
            note: "Extends commodity analysis to the psychological and relational forms of monetary exchange.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-weber",
        title: "The Protestant Ethic & Economy and Society",
        author: "Max Weber",
        year: "1905 / 1922",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "Interpretive sociology (Verstehen) of rationalization, bureaucracy, status, and charisma.",
        summary:
          "Weber argued that sociology must interpret subjective meaning alongside structural causes, showing how religious ethics, legal-rational bureaucracy, and class/status/party interact.",
        repliesTo: [
          {
            id: "soc-marx-engels",
            note: "Refuses monocausal materialism: ideas, status honor, and bureaucracy exert independent causal force.",
            cross: false,
          },
          {
            id: "soc-simmel",
            note: "Shares Simmel's attention to modernity's rationalization and subjective cultural meaning.",
          },
        ],
      },
      {
        id: "soc-boas",
        title: "The Mind of Primitive Man & Race, Language, and Culture",
        author: "Franz Boas",
        year: "1911 / 1940",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Dismantles scientific racism and unilineal evolution with historical particularism and cultural relativism.",
        summary:
          "Founding American four-field anthropology, Boas insisted each culture must be studied in its own linguistic and historical context rather than ranked on an evolutionary ladder.",
        repliesTo: [
          {
            id: "soc-tylor-morgan",
            note: "Refutes Tylor and Morgan's unilineal evolutionary stages in favor of historical particularism.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-malinowski",
        title: "Argonauts of the Western Pacific",
        author: "Bronisław Malinowski",
        year: "1922",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Invents immersive participant observation by decoding the Trobriand Kula exchange ring.",
        summary:
          "Living in Trobriand villages and learning the local language, Malinowski replaced armchair compilation with ethnographic fieldwork and functionalist analysis.",
        repliesTo: [
          {
            id: "soc-frazer",
            note: "Abandons Frazer's armchair synthesis for long-term participant observation in the field.",
            cross: false,
          },
          {
            id: "soc-durkheim",
            note: "Tests Durkheimian collective ritual and reciprocity through direct Trobriand fieldwork.",
          },
        ],
      },
      {
        id: "soc-mauss",
        title: "The Gift (Essai sur le don)",
        author: "Marcel Mauss",
        year: "1925",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Gifts are 'total social facts' binding giver and receiver in obligations to give, receive, and reciprocate.",
        summary:
          "Synthesizing potlatch and Kula ethnographies, Mauss revealed that pre-market exchange is neither barter nor pure altruism, but a moral economy of alliance and honor.",
        repliesTo: [
          {
            id: "soc-durkheim",
            note: "Extends uncle Durkheim's collective solidarity into the moral architecture of exchange.",
          },
          {
            id: "soc-malinowski",
            note: "Reinterprets Malinowski's Kula ring as a universal logic of reciprocal obligation.",
          },
        ],
      },
      {
        id: "soc-chicago-school",
        title: "The City & Urban Ecology",
        author: "Robert E. Park, Ernest Burgess & Louis Wirth",
        year: "1925 / 1938",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Turns the modern metropolis into an ethnographic laboratory of zones, subcultures, and urbanism.",
        summary:
          "The Chicago School combined quantitative mapping with street-level ethnography to study immigration, delinquency, concentric urban zones, and urbanism as a way of life.",
        repliesTo: [
          {
            id: "soc-simmel",
            note: "Translates Simmel's metropolitan essays into empirical American urban ethnography.",
          },
          {
            id: "soc-dubois",
            note: "Follows Du Bois's empirical urban-neighborhood survey model in Chicago.",
          },
        ],
      },
      {
        id: "soc-mead-anthro",
        title: "Coming of Age in Samoa",
        author: "Margaret Mead",
        year: "1928",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Demonstrates that adolescence, gender, and temperament are shaped by culture, not biology alone.",
        summary:
          "Studying Samoan youth and later New Guinea societies, Mead brought Boasian cultural relativism to Western debates over nature versus nurture and gender roles.",
        repliesTo: [
          {
            id: "soc-boas",
            note: "Tests Boas's cultural determinism hypothesis through cross-cultural fieldwork on adolescence.",
          },
        ],
      },
      {
        id: "soc-gh-mead",
        title: "Mind, Self, and Society",
        author: "George Herbert Mead",
        year: "1934",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "The self emerges through symbolic interaction and taking the role of the 'generalized other.'",
        summary:
          "Synthesizing pragmatism and social psychology, Mead founded symbolic interactionism by showing mind and selfhood arise out of shared linguistic gestures.",
        repliesTo: [
          {
            id: "soc-chicago-school",
            note: "Provides the philosophical and micro-interactional foundation for Chicago School sociology.",
          },
        ],
      },
      {
        id: "soc-yanagita",
        title: "The Legends of Tōno (Tōno Monogatari)",
        author: "Yanagita Kunio (柳田國男)",
        year: "1910 / 1935",
        era: "soc-classical",
        universalEra: "twentieth-century",
        tradition: "global-contemporary",
        tagline: "Founds Japanese folklore studies (minzokugaku) to recover vernacular rural memory.",
        summary:
          "Collecting oral traditions from Tōno and rural Japan, Yanagita built an indigenous anthropology of everyday beliefs (jōmin) outside state-centered history.",
        repliesTo: [
          {
            id: "soc-frazer",
            note: "Adapts comparative folklore methods while rejecting universal evolutionary speculation.",
            cross: false,
          },
          {
            id: "soc-boas",
            note: "Shares Boas's urgency to document vanishing local oral traditions in situ.",
          },
        ],
      },

      // === ERA 4: FUNCTIONALISM, STRUCTURALISM & INTERACTION (10) ===
      {
        id: "soc-parsons",
        title: "The Structure of Social Action & The Social System",
        author: "Talcott Parsons",
        year: "1937 / 1951",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "Synthesizes Weber and Durkheim into structural functionalism and the AGIL system model.",
        summary:
          "Parsons canonized European classical theory in American sociology, arguing social order persists through shared norms, socialization, and functional subsystems.",
        repliesTo: [
          {
            id: "soc-durkheim",
            note: "Integrates Durkheim's normative integration into a general theory of social action.",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Merges Weberian meaningful action with systemic functional equilibrium.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-evans-pritchard",
        title: "Witchcraft, Oracles and Magic Among the Azande",
        author: "E. E. Evans-Pritchard",
        year: "1937",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Shows Azande witchcraft beliefs form an internally coherent, rational system for explaining misfortune.",
        summary:
          "Moving British social anthropology beyond simple utility, Evans-Pritchard demonstrated how Azande witchcraft explains *why* a misfortune struck a specific person, complementing empirical causation.",
        repliesTo: [
          {
            id: "soc-malinowski",
            note: "Deepens fieldwork beyond biological functionalism into comparative systems of thought.",
            cross: false,
          },
          {
            id: "soc-durkheim",
            note: "Grounds Durkheimian collective representations in rigorous African ethnography.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-elias",
        title: "The Civilizing Process",
        author: "Norbert Elias",
        year: "1939",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "State monopoly on violence and courtly manners intertwine to internalize self-restraint.",
        summary:
          "Tracing European etiquette manuals alongside state formation, Elias showed how long-term figurational shifts transform external coercion into psychological thresholds of shame.",
        repliesTo: [
          {
            id: "soc-weber",
            note: "Links Weber's state monopoly on violence to micro-historical changes in habitus and manners.",
            cross: false,
          },
          {
            id: "soc-simmel",
            note: "Historicizes Simmel's relational forms across centuries of European state formation.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-polanyi",
        title: "The Great Transformation",
        author: "Karl Polanyi",
        year: "1944",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "global-contemporary",
        tagline: "The 'self-regulating market' disembedded the economy from society, provoking a protective double movement.",
        summary:
          "Using economic anthropology, Polanyi showed that historically markets were embedded in reciprocity and redistribution, and treating land, labor, and money as commodities triggers social backlash.",
        repliesTo: [
          {
            id: "soc-mauss",
            note: "Uses Maussian reciprocity and redistribution to prove market society is historically anomalous.",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Connects Weber's institutional history of capitalism to social counter-movements.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-fei-xiaotong",
        title: "From the Soil (Xiangtu Zhongguo)",
        author: "Fei Xiaotong (費孝通)",
        year: "1947",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "global-contemporary",
        tagline: "Contrasts Western 'organizational' ties with China's 'differential mode of association' (chaxugeju).",
        summary:
          "Trained under Malinowski and Park, Fei modeled rural Chinese social structure as concentric ripples radiating from each ego rather than bounded Western voluntary groups.",
        repliesTo: [
          {
            id: "soc-tonnies",
            note: "Fei's contrast of rural and modern society uses Tönnies's community and society."
          },
          {
            id: "soc-malinowski",
            note: "Applies Malinowskian fieldwork to indigenous Chinese village ethnography.",
            cross: false,
          },
          {
            id: "soc-chicago-school",
            note: "Adapts Chicago urban/rural sociology to theorize China's distinct relational network structure.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-merton",
        title: "Social Theory and Social Structure",
        author: "Robert K. Merton",
        year: "1949",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "Champions middle-range theory, manifest/latent functions, strain theory, and self-fulfilling prophecies.",
        summary:
          "Rejecting Parsons's grand abstractions, Merton showed how structural strain produces deviance and how sociological concepts like unintended consequences bridge theory and data.",
        repliesTo: [
          {
            id: "soc-parsons",
            note: "Reforms Parsonian grand functionalism with testable middle-range theories and dysfunctions.",
          },
          {
            id: "soc-durkheim",
            note: "Reworks Durkheim's anomie into structural strain between cultural goals and institutional means.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-levi-strauss",
        title: "Elementary Structures of Kinship & Structural Anthropology",
        author: "Claude Lévi-Strauss",
        year: "1949 / 1958",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Kinship, myth, and totemism express unconscious binary structures of the human mind.",
        summary:
          "Importing Saussurean linguistics into anthropology, Lévi-Strauss decoded marriage exchange and Amerindian myths as grammatical transformations across universal oppositions.",
        repliesTo: [
          {
            id: "soc-mauss",
            note: "Formalizes Mauss's gift reciprocity into universal exchange structures of kinship.",
            cross: false,
          },
          {
            id: "soc-boas",
            note: "Pushes Boas's linguistic analogy toward universal unconscious mental grammars.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-mills",
        title: "The Power Elite & The Sociological Imagination",
        author: "C. Wright Mills",
        year: "1956 / 1959",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "critical-practice",
        tagline: "Sociology connects personal troubles to public issues—and exposes the corporate-military-political elite.",
        summary:
          "Attacking both 'grand theory' and 'abstracted empiricism,' Mills demanded a politically engaged sociology linking biography, history, and power.",
        repliesTo: [
          {
            id: "soc-parsons",
            note: "Savages Parsonian grand theory for obscuring conflict, power elites, and historical struggle.",
          },
          {
            id: "soc-weber",
            note: "Revives Weber's analysis of bureaucracy and power stratification for postwar America.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-goffman",
        title: "The Presentation of Self in Everyday Life & Stigma",
        author: "Erving Goffman",
        year: "1956 / 1963",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Social life is a dramaturgical stage of frontstage performances, backstage prep, and stigma management.",
        summary:
          "Examining face-to-face interaction orders and total institutions, Goffman revealed the fragile ritual rules through which people sustain social selves.",
        repliesTo: [
          {
            id: "soc-gh-mead",
            note: "Turns Mead's symbolic interaction into a dramaturgical anatomy of everyday encounters.",
            cross: false,
          },
          {
            id: "soc-simmel",
            note: "Extends Simmel's micro-sociology of masks, tact, and social distance.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-berger-luckmann",
        title: "The Social Construction of Reality",
        author: "Peter L. Berger & Thomas Luckmann",
        year: "1966",
        era: "soc-functional-structural",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Society is a human product, an objective reality, and humanity is a social product.",
        summary:
          "Synthesizing phenomenology with classical sociology, Berger and Luckmann traced how habitualized actions become institutionalized and internalized as taken-for-granted reality.",
        repliesTo: [
          {
            id: "soc-durkheim",
            note: "Explains how subjective interactions harden into Durkheim's objective social facts.",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Bridges Weber's subjective meaning with institutional objectivity via Schützian phenomenology.",
            cross: false,
          },
          {
            id: "soc-gh-mead",
            note: "Grounds primary and secondary socialization in Mead's internalizing of the generalized other.",
            cross: false,
          },
        ],
      },

      // === ERA 5: INTERPRETIVE, PRACTICE & SYSTEMS (8) ===
      {
        id: "soc-douglas",
        title: "Purity and Danger",
        author: "Mary Douglas",
        year: "1966",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Dirt is 'matter out of place': pollution taboos guard symbolic boundaries of social order.",
        summary:
          "Analyzing Leviticus dietary laws alongside African rituals, Douglas showed classification anomalies provoke ritual purity rules that mirror group boundaries.",
        repliesTo: [
          {
            id: "soc-evans-pritchard",
            note: "Extends Evans-Pritchard's study of coherent belief systems into symbolic classification and taboo.",
            cross: false,
          },
          {
            id: "soc-durkheim",
            note: "Applies Durkheim's sacred/profane dichotomy to everyday classifications of dirt and anomaly.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-nakane",
        title: "Japanese Society (Tateshakai no Ningen Kankei)",
        author: "Nakane Chie (中根千枝)",
        year: "1967 / 1970",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "global-contemporary",
        tagline: "Analyzes Japanese institutions as 'vertical society' (tateshakai) organized by frame (ba) over attribute.",
        summary:
          "Comparing India, China, and Japan, Nakane argued that Japanese social solidarity privileges situational institutional membership and vertical rank over horizontal class or profession.",
        repliesTo: [
          {
            id: "soc-levi-strauss",
            note: "Applies structural social-anthropological modeling to East Asian comparative kinship and rank.",
            cross: false,
          },
          {
            id: "soc-yanagita",
            note: "Moves Japanese anthropology from rural folklore to structural comparison of modern institutions.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-geertz",
        title: "The Interpretation of Cultures",
        author: "Clifford Geertz",
        year: "1973",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "structural-interpretive",
        tagline: "Culture is 'webs of significance' read through thick description, not an experimental science of laws.",
        summary:
          "From Balinese cockfights to Javanese rituals, Geertz shifted anthropology from positivist explanation and structuralist codes to hermeneutic reading of public symbols.",
        repliesTo: [
          {
            id: "soc-parsons",
            note: "Splits cultural symbols off from Parsonian systems theory into interpretive anthropology.",
            cross: false,
          },
          {
            id: "soc-levi-strauss",
            note: "Rejects Lévi-Strauss's universal mental structures in favor of local 'thick description.'",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Explicitly grounds interpretive anthropology in Weber's 'webs of significance.'",
            cross: true,
          },
        ],
      },
      {
        id: "soc-wallerstein",
        title: "The Modern World-System",
        author: "Immanuel Wallerstein",
        year: "1974",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "critical-practice",
        tagline: "The unit of social analysis is not the nation-state, but a capitalist world-economy of core, semi-periphery, and periphery.",
        summary:
          "Integrating Braudel and dependency theory, Wallerstein traced how a global division of labor since the 16th century systematically concentrates capital in core states.",
        repliesTo: [
          {
            id: "soc-polanyi",
            note: "Scales Polanyi's market-society analysis up to the capitalist world-system as a whole.",
            cross: false,
          },
          {
            id: "soc-marx-engels",
            note: "Extends Marxist accumulation and class analysis across core-periphery international hierarchies.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-bourdieu",
        title: "Outline of a Theory of Practice & Distinction",
        author: "Pierre Bourdieu",
        year: "1972 / 1979",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "critical-practice",
        tagline: "Habitus, field, and cultural/social capital reproduce class hierarchy through seemingly natural taste.",
        summary:
          "Bridging Kabyle ethnography and French class surveys, Bourdieu overcame objectivism versus subjectivism by showing embodied dispositions (habitus) navigate competitive fields.",
        repliesTo: [
          {
            id: "soc-elias",
            note: "Bourdieu admired Elias and shares his use of habitus and field-like figurations."
          },
          {
            id: "soc-veblen",
            kind: "parallel",
            note: "Bourdieu's study of taste as a mark of class is often read beside Veblen, though he disputed the likeness."
          },
          {
            id: "soc-levi-strauss",
            note: "Replaces Lévi-Strauss's static rule-following with strategic, embodied improvisation (habitus).",
            cross: false,
          },
          {
            id: "soc-marx-engels",
            note: "Expands economic capital into cultural, social, and symbolic capital.",
            cross: true,
          },
          {
            id: "soc-weber",
            note: "Synthesizes Weberian status-group lifestyle distinctions with class reproduction.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-habermas-soc",
        title: "The Theory of Communicative Action",
        author: "Jürgen Habermas",
        year: "1981",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "critical-practice",
        tagline: "Distinguishes communicative rationality in the lifeworld from instrumental systems that colonize it.",
        summary:
          "Reconstructing classical sociology, Habermas argued that modern pathology stems not from rationalization itself, but from money and administrative power colonizing everyday lifeworlds.",
        repliesTo: [
          {
            id: "soc-parsons",
            note: "Reworks Parsonian system theory alongside lifeworld phenomenology into a two-level social theory.",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Rescues Weber's rationalization thesis from fatalism via communicative reason.",
            cross: true,
          },
          {
            id: "soc-gh-mead",
            note: "Uses Mead's linguistic intersubjectivity to ground communicative action.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-anderson",
        title: "Imagined Communities",
        author: "Benedict Anderson",
        year: "1983",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "cultural-anthro",
        tagline: "Nations are modern imagined political communities forged by 'print-capitalism' and vernaculars.",
        summary:
          "Drawing on Southeast Asian history, Anderson explained how newspapers, novels, and censuses enabled millions of strangers to imagine themselves sharing simultaneous national time.",
        repliesTo: [
          {
            id: "soc-geertz",
            note: "Applies cultural-symbolic analysis to explain how nationalism commands deep emotional attachment.",
          },
          {
            id: "soc-wallerstein",
            note: "Complements world-systems capitalism with the cultural-media emergence of nation-states.",
          },
        ],
      },
      {
        id: "soc-luhmann",
        title: "Social Systems",
        author: "Niklas Luhmann",
        year: "1984",
        era: "soc-critical-practice",
        universalEra: "twentieth-century",
        tradition: "classical-sociology",
        tagline: "Society consists not of human beings, but of autopoietic communications across differentiated subsystems.",
        summary:
          "Debating Habermas, Luhmann radicalized systems theory by modeling law, economy, science, and politics as self-referential communication networks without a central steering subject.",
        repliesTo: [
          {
            id: "soc-parsons",
            note: "Replaces Parsons's norm-based action systems with autopoietic, self-reproducing communication.",
            cross: false,
          },
          {
            id: "soc-habermas-soc",
            note: "Rejects Habermas's lifeworld humanism in favor of functional subsystem differentiation.",
          },
        ],
      },

      // === ERA 6: REFLEXIVE ETHNOGRAPHY, STS & NETWORKS (5) ===
      {
        id: "soc-clifford-marcus",
        title: "Writing Culture: The Poetics and Politics of Ethnography",
        author: "James Clifford & George E. Marcus (eds.)",
        year: "1986",
        era: "soc-global-sts",
        universalEra: "later",
        tradition: "cultural-anthro",
        tagline: "Triggers the 'reflexive turn': ethnographies are literary, partial truths shaped by colonial power.",
        summary:
          "Interrogating ethnographic authority, Writing Culture challenged anthropologists to examine how fieldwork texts construct 'the Other' and suppress dialogic voices.",
        repliesTo: [
          {
            id: "soc-geertz",
            note: "Turns Geertz's textual metaphor back onto ethnographic writing itself.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-beck-giddens",
        title: "Risk Society & The Constitution of Society",
        author: "Ulrich Beck & Anthony Giddens",
        year: "1986 / 1984",
        era: "soc-global-sts",
        universalEra: "later",
        tradition: "classical-sociology",
        tagline: "Structuration and reflexive modernization: late modernity confronts self-manufactured global risks.",
        summary:
          "Giddens bridged agency and structure via structuration, while Beck diagnosed a shift from wealth distribution to managing ecological, nuclear, and technological hazards.",
        repliesTo: [
          {
            id: "soc-bourdieu",
            note: "Parallels Bourdieu's effort to transcend structure-versus-agency dualisms in late modernity.",
            cross: false,
          },
          {
            id: "soc-weber",
            note: "Updates Weber's rationalization critique for reflexive, risk-haunted high modernity.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-latour",
        title: "Science in Action & We Have Never Been Modern",
        author: "Bruno Latour",
        year: "1987 / 1991",
        era: "soc-global-sts",
        universalEra: "later",
        tradition: "global-contemporary",
        tagline: "Actor-Network Theory (ANT) traces how humans and non-human artifacts co-assemble 'the social.'",
        summary:
          "Studying laboratories ethnographically, Latour rejected a pre-existing 'society' or pure 'nature,' showing facts and social order stabilize through heterogeneous networks of actants.",
        repliesTo: [
          {
            id: "soc-douglas",
            note: "Turns anthropological symmetry toward modern scientific laboratories and nature-culture hybrids.",
            cross: false,
          },
          {
            id: "soc-bourdieu",
            note: "Attacks Bourdieu's 'critical sociology' for invoking hidden social forces rather than tracing networks.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-castells",
        title: "The Rise of the Network Society",
        author: "Manuel Castells",
        year: "1996",
        era: "soc-global-sts",
        universalEra: "later",
        tradition: "global-contemporary",
        tagline: "Informational capitalism reorganizes power around a global 'space of flows' and digital networks.",
        summary:
          "Synthesizing empirical data across Silicon Valley, East Asia, and global finance, Castells mapped how networked information technologies transform labor, cities, and identity.",
        repliesTo: [
          {
            id: "soc-wallerstein",
            note: "Updates Wallerstein's world-system around real-time informational networks and global cities.",
            cross: false,
          },
          {
            id: "soc-beck-giddens",
            note: "Grounds late-modern globalization theory in telecommunications and informational production.",
          },
        ],
      },
      {
        id: "soc-scott",
        title: "Seeing Like a State",
        author: "James C. Scott",
        year: "1998",
        era: "soc-global-sts",
        universalEra: "later",
        tradition: "cultural-anthro",
        tagline: "High-modernist states impose 'legibility' from above, crushing local practical knowledge (metis).",
        summary:
          "Examining scientific forestry, Brasilia, and collectivization, Scott showed how state simplification fails whenever it ignores informal, adaptive vernacular practice.",
        repliesTo: [
          {
            id: "soc-geertz",
            note: "Defends local interpretive knowledge (metis) against abstract bureaucratic standardization.",
            cross: false,
          },
          {
            id: "soc-polanyi",
            note: "Extends Polanyi's critique of utopian social engineering from markets to high-modernist states.",
            cross: true,
          },
        ],
      },

      // === ERA 7: DEBT, MULTISPECIES & CULTURAL EVOLUTION (3) ===
      {
        id: "soc-graeber",
        title: "Debt: The First 5,000 Years",
        author: "David Graeber",
        year: "2011",
        era: "soc-contemporary",
        universalEra: "later",
        tradition: "cultural-anthro",
        tagline: "Credit and moral obligation—not barter—came first; money and states co-evolved through debt.",
        summary:
          "Surveying five millennia of ethnography and economic history, Graeber argued human economies alternate between virtual credit eras and bullion-warfare cycles.",
        repliesTo: [
          {
            id: "soc-scott",
            note: "Pairs Scott's state-skeptical ethnography with a sweeping historical anthropology of credit.",
            cross: false,
          },
          {
            id: "soc-mauss",
            note: "Revives Maussian moral economy to challenge Adam Smith's myth of primitive barter.",
            cross: true,
          },
          {
            id: "soc-polanyi",
            note: "Extends Polanyi's embeddedness thesis across 5,000 years of debt and jubilees.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-tsing",
        title: "The Mushroom at the End of the World",
        author: "Anna Lowenhaupt Tsing",
        year: "2015",
        era: "soc-contemporary",
        universalEra: "later",
        tradition: "global-contemporary",
        tagline: "Multispecies ethnography follows matsutake mushrooms through capitalist ruins and salvage accumulation.",
        summary:
          "Tracing matsutake pickers from Oregon forests to Japanese auctions, Tsing shows how global supply chains extract value from disturbed landscapes outside standard factory discipline.",
        repliesTo: [
          {
            id: "soc-latour",
            note: "Expands Latourian non-human agency into multispecies ecological and supply-chain ethnography.",
            cross: false,
          },
          {
            id: "soc-clifford-marcus",
            note: "Exemplifies post-Writing-Culture polyphonic, multi-sited ethnographic storytelling.",
            cross: false,
          },
        ],
      },
      {
        id: "soc-henrich",
        title: "The Secret of Our Success & The WEIRDest People in the World",
        author: "Joseph Henrich",
        year: "2015 / 2020",
        era: "soc-contemporary",
        universalEra: "later",
        tradition: "global-contemporary",
        tagline: "Cumulative cultural evolution shaped human biology, and medieval Church kinship taboos forged WEIRD psychology.",
        summary:
          "Combining evolutionary anthropology and historical data, Henrich argues Western individualism and impersonal trust emerged when the medieval Church dismantled clan kinship.",
        repliesTo: [
          {
            id: "soc-scott",
            note: "Debates how institutional norms and informal kinship structures co-evolve across history.",
            cross: false,
          },
          {
            id: "soc-boas",
            note: "Revisits Boas's culture-versus-biology question with quantitative gene-culture coevolution.",
            cross: true,
          },
          {
            id: "soc-weber",
            note: "Pushes Weber's Western-modernity thesis back from the Reformation to medieval Church marriage bans.",
            cross: true,
          },
        ],
      },
      {
        id: "soc-collins",
        title: "Black Feminist Thought",
        author: "Patricia Hill Collins",
        year: "1990",
        era: "soc-global-sts",
        tradition: "critical-practice",
        tagline: "Race, class and gender form one 'matrix of domination', seen best from the margins.",
        summary:
          "Collins argued that Black women's experience, as domestic workers, intellectuals and activists, gives them an 'outsider within' standpoint from which the interlocking systems of race, class, gender and sexuality are visible. She called these a 'matrix of domination' and treated everyday knowledge, music and literature as sources of theory. With Crenshaw's intersectionality, the book reshaped sociology's study of inequality.",
        repliesTo: [
          { id: "soc-dubois", note: "Builds on Du Bois's double consciousness and the sociology of the color line." },
          { id: "soc-berger-luckmann", note: "Treats knowledge as socially situated, from a standpoint of the oppressed." },
        ],
      },
      {
        id: "soc-ontological-turn",
        title: "Cosmological Perspectivism and Beyond Nature and Culture",
        author: "Eduardo Viveiros de Castro; Philippe Descola",
        year: "1998 / 2005",
        era: "soc-global-sts",
        tradition: "cultural-anthro",
        tagline: "Amazonian peoples share one culture with animals and see different natures: the ontological turn.",
        summary:
          "Viveiros de Castro argued that Amazonian thought inverts Western 'multiculturalism': all beings, jaguars and peccaries included, see themselves as persons with the same culture, but inhabit different bodies and so different worlds ('multinaturalism'). Descola, Lévi-Strauss's successor at the Collège de France, classified four ontologies (animism, totemism, analogism, naturalism) and showed the modern split of nature and culture to be one among them. Their 'ontological turn' reoriented anthropology and environmental thought.",
        repliesTo: [
          { id: "soc-levi-strauss", note: "Both are heirs of Lévi-Strauss's structural study of Amerindian thought." },
          { id: "soc-latour", note: "Shares Latour's claim that 'we have never been modern'." },
          { id: "soc-tylor-morgan", note: "Rehabilitates animism, which Tylor had treated as primitive error." },
        ],
      },
      {
        id: "soc-putnam",
        title: "Bowling Alone",
        author: "Robert D. Putnam",
        year: "1995 / 2000",
        era: "soc-global-sts",
        tradition: "classical-sociology",
        tagline: "Americans stopped joining, and social capital declined.",
        summary:
          "Putnam documented the decline since the 1960s of American participation in clubs, churches, unions, civic associations and even bowling leagues, and argued that this loss of 'social capital', the networks and trust that make cooperation possible, weakened democracy, health and safety. He blamed generational change and television above all. The book made 'social capital' a household term and set off debates about civil society and loneliness.",
        repliesTo: [
          { id: "soc-tocqueville", note: "Measures the decline of the associations Tocqueville saw as democracy's school." },
          { id: "soc-bourdieu", note: "Uses 'social capital' in a civic sense, unlike Bourdieu's theory of class." },
          { id: "soc-durkheim", note: "Echoes Durkheim's concern with social integration." },
        ],
      },
      {
        id: "soc-bauman",
        title: "Liquid Modernity",
        author: "Zygmunt Bauman",
        year: "2000",
        era: "soc-global-sts",
        tradition: "critical-practice",
        tagline: "Solid modernity's structures melt; everything becomes flexible, temporary and individual.",
        summary:
          "Bauman, a Polish sociologist expelled in 1968 who taught in Leeds, argued that modernity had passed from a 'solid' phase of fixed institutions, long careers and planned societies to a 'liquid' one in which work, relationships, identities and communities are flexible and short-lived, and individuals bear the risks alone. The idea, developed in a long series of books, made him one of the most read sociologists in the world.",
        repliesTo: [
          { id: "soc-marx-engels", note: "Takes the image 'all that is solid melts into air' from the Communist Manifesto." },
          { id: "soc-beck-giddens", note: "Develops Beck's risk society and individualization." },
        ],
      },
      {
        id: "soc-rosa",
        title: "Social Acceleration and Resonance",
        author: "Hartmut Rosa",
        year: "2005 / 2016",
        era: "soc-global-sts",
        tradition: "critical-practice",
        tagline: "Modern life speeds up without limit; the good life needs resonance, not more speed.",
        summary:
          "Rosa, a successor of the Frankfurt School, argued that modern society stabilizes itself only through constant growth and acceleration of technology, social change and the pace of life, producing alienation, a loss of meaningful relation to the world. In Resonance (2016) he proposed responsive relationships with people, nature, work and art as the measure of a good life. His work became central to the critique of acceleration and burnout.",
        repliesTo: [
          { id: "soc-habermas-soc", note: "Continues Frankfurt School critical theory after Habermas." },
          { id: "soc-simmel", note: "Develops Simmel's analysis of the tempo of metropolitan life." },
        ],
      },
      {
        id: "soc-hochschild",
        title: "Strangers in Their Own Land",
        author: "Arlie Russell Hochschild",
        year: "2016",
        era: "soc-contemporary",
        tradition: "classical-sociology",
        tagline: "The 'deep story' of the American right: others cutting in line.",
        summary:
          "The Berkeley sociologist, known for The Managed Heart (1983) on emotional labour, spent five years in Louisiana's Tea Party country, where residents supported the industries and politicians that polluted their land. She found a shared 'deep story' of people waiting patiently in line for the American Dream while others, helped by the government, cut ahead. Published just before Trump's election, it became the most read sociological account of the populist right.",
        repliesTo: [
          { id: "soc-goffman", note: "Builds on Goffman's study of how feelings are managed in social life." },
          { id: "soc-putnam", note: "Studies the communities whose civic and economic fabric had frayed." },
          { id: "soc-mills", note: "Connects private troubles to public issues, as Mills urged." },
        ],
      },
    ],
  });
})();

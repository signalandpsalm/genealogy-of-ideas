(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "food-agriculture",
    name: "Food, Agriculture & Gastronomy",
    shortName: "Food & Ag",
    color: "#65a30d",
    soft: "#ecfccb",
    subtitle:
      "How human sustenance evolved from Neolithic grain domestication, ancient irrigation, and fermentation through classical agronomy, the Columbian Exchange, industrial chemistry, haute cuisine, and modern food politics.",
    emptyIntro:
      "Pick any crop system, culinary treatise, preservation breakthrough, or food critic to trace how agriculture and gastronomy reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:food-agriculture",
      progress: "ptree_progress_v1:food-agriculture",
    },
    traditions: [
      { id: "agronomy-ecology", label: "Agronomy, Soil & Agroecology", color: "#65a30d", soft: "#ecfccb" },
      { id: "fermentation-preservation", label: "Fermentation, Preservation & Food Science", color: "#0284c7", soft: "#e0f2fe" },
      { id: "gastronomy-cookery", label: "Gastronomy, Cookbooks & Culinary Craft", color: "#d97706", soft: "#fef3c7" },
      { id: "political-economy", label: "Trade, Empire & Food Politics", color: "#dc2626", soft: "#fee2e2" },
      { id: "industrial-agribusiness", label: "Mechanization, Chemistry & Industrial Food", color: "#475569", soft: "#f1f5f9" },
      { id: "nutrition-culture", label: "Diet, Taste & Food Movements", color: "#7c3aed", soft: "#ede9fe" },
    ],
    eras: [
      { id: "food-ancient-domestication", label: "Domestication, Fermentation & Ancient Irrigation", period: "c. 10,000 – 200 BC", universalEra: "antiquity-roots" },
      { id: "food-classical-agronomy", label: "Classical Agronomy, Apicius & Qimin Yaoshu", period: "160 BC – 600 AD", universalEra: "classical-late" },
      { id: "food-medieval-trade", label: "Islamic Agronomy, Song-Yuan Kitchens & Spice Trade", period: "700 – 1490", universalEra: "early-medieval" },
      { id: "food-columbian-early-modern", label: "Columbian Exchange, Plantations & Early Modern Cookery", period: "1492 – 1700", universalEra: "renaissance-reformation" },
      { id: "food-enlightenment-industrial", label: "Agricultural Revolution, Gastronomy, Canning & Chemistry", period: "1701 – 1870", universalEra: "revolution-idealism" },
      { id: "food-synthetic-mass", label: "Industrial Meatpacking, Haber-Bosch, Fast Food & Green Revolution", period: "1875 – 1980", universalEra: "twentieth-century" },
      { id: "food-slow-modernist-future", label: "Slow Food, Modernist Cuisine, Ultra-Processed Diet & Future Food", period: "1986 – Present", universalEra: "later" },
    ],
    corePath: [
      "food-neolithic-domestication",
      "food-fermentation-ancient",
      "food-mesopotamia-irrigation",
      "food-cato-columella",
      "food-apicius",
      "food-jia-sixie",
      "food-islamic-ag-revolution",
      "food-kitab-al-tabikh",
      "food-spice-trade",
      "food-columbian-exchange",
      "food-sugar-plantations",
      "food-jethro-tull",
      "food-appert-canning",
      "food-brillat-savarin",
      "food-liebig",
      "food-escoffier",
      "food-haber-bosch",
      "food-mcdonalds-fast-food",
      "food-borlaug-green-rev",
      "food-carson-organic",
      "food-slow-food",
      "food-ferran-adria",
      "food-michael-pollan",
      "food-alt-proteins",
    ],
    books: [
      // === ERA 1: DOMESTICATION, FERMENTATION & ANCIENT IRRIGATION (8) ===
      {
        id: "food-neolithic-domestication",
        title: "Neolithic Grain & Animal Domestication",
        author: "Fertile Crescent, Yangtze & Early Agricultural Communities",
        year: "c. 10,000–7000 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "agronomy-ecology",
        tagline: "Selects non-shattering wheat, barley, sheep, and goats—anchoring human societies in sedentary surplus and storage.",
        summary:
          "Across the Levant, Anatolia, and northern China, foragers gradually reshaped wild grasses and herd animals into dependable staples, creating granaries, ceramic vessels, and demographic expansion.",
        repliesTo: [],
      },
      {
        id: "food-mesopotamia-irrigation",
        title: "Ancient Basin & Canal Irrigation",
        author: "Sumerian & Egyptian Hydraulic Planners",
        year: "c. 5000–2000 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "agronomy-ecology",
        tagline: "Diverts Tigris, Euphrates, and Nile floods into field networks—turning arid floodplains into taxed imperial breadbaskets.",
        summary:
          "Coordinated canals, dikes, and shaduf lifts multiplied grain yields while exposing Mesopotamian soils to long-term salinization that forced shifts from wheat to salt-tolerant barley.",
        repliesTo: [
          {
            id: "food-neolithic-domestication",
            note: "Scales rain-fed Neolithic plots into centralized river-valley agriculture and state granaries.",
          },
        ],
      },
      {
        id: "food-wet-rice-terracing",
        title: "Wet-Rice Paddy Cultivation & Aquaculture",
        author: "Lower Yangtze & Pearl River Cultivators",
        year: "c. 6000–2000 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "agronomy-ecology",
        tagline: "Floods leveled paddies to suppress weeds, fix nitrogen via azolla and algae, and sustain dense polycultures with carp and ducks.",
        summary:
          "Unlike dryland plow farming that exhausts topsoil, East Asian flooded rice paddies recycled nutrients continuously and supported some of the highest caloric densities in human history.",
        repliesTo: [
          {
            id: "food-neolithic-domestication",
            note: "Develops aquatic paddy ecology as an alternative path to dryland Eurasian cereal farming.",
          },
        ],
      },
      {
        id: "food-fermentation-ancient",
        title: "Early Bread, Beer & Wine Fermentation",
        author: "Georgian, Mesopotamian & Egyptian Brewers",
        year: "c. 6000–3000 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "fermentation-preservation",
        tagline: "Harnesses wild yeasts and lactic bacteria to transform raw grain and grapes into leavened loaves, safe hydration, and sacred intoxicants.",
        summary:
          "From clay wine amphorae in the Caucasus to Sumerian bappir barley cakes and Egyptian emmer bakeries, microbial fermentation unlocked B vitamins, preserved harvests, and paid temple rations.",
        repliesTo: [
          {
            id: "food-neolithic-domestication",
            note: "Turns harvested starches and fruit sugars into shelf-stable, digestible, and culturally central fermented foods.",
          },
        ],
      },
      {
        id: "food-milpa-nixtamal",
        title: "Maize, Milpa Polyculture & Nixtamalization",
        author: "Mesoamerican Cultivators & Cooks",
        year: "c. 4000–1200 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "agronomy-ecology",
        tagline: "Pairs maize, climbing beans, and squash in living polyculture while cooking dried kernels in wood-ash alkali to unlock niacin.",
        summary:
          "Teosinte domestication paired with Three Sisters intercropping balanced soil nitrogen and amino acids, while lime-steeping (nixtamalization) prevented pellagra and yielded pliable masa.",
        repliesTo: [
          {
            id: "food-neolithic-domestication",
            note: "Demonstrates an independent American domestication complex built on polyculture and alkaline processing.",
          },
        ],
      },
      {
        id: "food-andean-terrace-chuno",
        title: "Andean Terraces, Potatoes & Freeze-Dried Chuño",
        author: "Lake Titicaca & Altiplano Communities",
        year: "c. 3000–500 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "fermentation-preservation",
        tagline: "Tames frost-prone mountain slopes with stone terraces and freezes bitter tubers overnight to press out moisture into decade-stable chuño.",
        summary:
          "High-altitude Andean farmers bred thousands of potato varieties adapted to microclimates and invented natural freeze-drying to hedge against El Niño crop failures.",
        repliesTo: [
          {
            id: "food-neolithic-domestication",
            note: "Extends domestication to high-altitude tubers and long-term freeze-dehydration storage.",
          },
        ],
      },
      {
        id: "food-yale-culinary-tablets",
        title: "The Yale Babylonian Culinary Tablets",
        author: "Mesopotamian Palace & Temple Scribes",
        year: "c. 1750 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "gastronomy-cookery",
        tagline: "Inscribes the world's oldest surviving recipes—thirty-five cuneiform stews layered with leeks, garlic, blood, and beer.",
        summary:
          "Pressed into clay in Old Babylonian southern Iraq, these tablets reveal sophisticated broth reductions, spice layering, and ceremonial pies long before Greco-Roman food writing.",
        repliesTo: [
          {
            id: "food-mesopotamia-irrigation",
            note: "Reflects the urban court kitchens funded by irrigated Mesopotamian cereal and livestock surpluses.",
          },
          {
            id: "food-fermentation-ancient",
            note: "Incorporates fermented beer, vinegar, and sour milk into structured culinary preparations.",
          },
        ],
      },
      {
        id: "food-archestratus-theophrastus",
        title: "Hedypatheia & Enquiry into Plants",
        author: "Archestratus of Gela & Theophrastus",
        year: "c. 350–300 BC",
        era: "food-ancient-domestication",
        universalEra: "antiquity-roots",
        tradition: "gastronomy-cookery",
        tagline: "Pairs the Mediterranean's first gastronomic travelogue of seasonal fish with systematic Greek botanical taxonomy.",
        summary:
          "Archestratus championed minimalist ingredient provenance across Greek coastal markets, while Aristotle's successor Theophrastus classified cultivated crops, grafting, and soil preferences.",
        repliesTo: [
          {
            id: "food-yale-culinary-tablets",
            note: "Moves from anonymous temple recipe lists to named authorship, regional terroir, and culinary criticism.",
          },
          {
            id: "food-fermentation-ancient",
            note: "Codifies wine vintages, olive oil pressing, and grain varietals across the Greek polis.",
          },
        ],
      },

      // === ERA 2: CLASSICAL AGRONOMY, APICIUS & QIMIN YAOSHU (7) ===
      {
        id: "food-cato-columella",
        title: "De Agri Cultura & De Re Rustica",
        author: "Cato the Elder, Varro & Columella",
        year: "160 BC–65 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "agronomy-ecology",
        tagline: "Systematizes Roman estate management—green manuring, crop rotation, olive presses, and slave-worked latifundia economics.",
        summary:
          "Across two centuries of Latin agricultural prose, Roman writers turned Mediterranean farming into an explicit business treatise balancing soil fertility, vineyard capital, and labor discipline.",
        repliesTo: [
          {
            id: "food-archestratus-theophrastus",
            note: "Applies Greek botanical observation to large-scale Roman commercial estates.",
          },
          {
            id: "food-mesopotamia-irrigation",
            note: "Adapts drainage, water management, and soil restoration to Mediterranean slopes.",
          },
        ],
      },
      {
        id: "food-cura-annonae",
        title: "The Roman Grain Dole (Cura Annonae)",
        author: "Gaius Gracchus & Roman Imperial Administration",
        year: "123 BC–330 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "political-economy",
        tagline: "Builds a state-subsidized maritime supply chain shipping Egyptian and North African wheat to feed Rome's urban plebs.",
        summary:
          "By guaranteeing monthly grain and later baked bread rations, Rome turned Mediterranean agriculture into an imperial logistics network where Nile harvests governed urban political stability.",
        repliesTo: [
          {
            id: "food-cato-columella",
            note: "Demonstrates how provincial grain imports displaced Italian wheat toward elite wine and olive estates.",
          },
          {
            id: "food-mesopotamia-irrigation",
            note: "Co-opts Egypt's Nile basin irrigation to feed an imperial capital across the sea.",
          },
        ],
      },
      {
        id: "food-soy-miso-koji",
        title: "Koji Mold, Soy Sauce & Fermented Bean Pastes",
        author: "Han & Six Dynasties East Asian Brewers",
        year: "c. 200 BC–500 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "fermentation-preservation",
        tagline: "Cultivates Aspergillus oryzae on steamed grains and soybeans to break down proteins into umami-rich jiang, miso, and shoyu.",
        summary:
          "Unlike European yeast-and-bacteria ferments, East Asian starter cultures (qu / koji) deployed filamentous fungi as enzymatic factories, creating savory sauces and rice wines.",
        repliesTo: [
          {
            id: "food-fermentation-ancient",
            note: "Extends microbial mastery from alcohol and sour doughs to enzyme-driven protein and starch breakdown.",
          },
          {
            id: "food-wet-rice-terracing",
            note: "Uses steamed rice and legume rotations from paddy agriculture as substrates for fungal fermentation.",
          },
        ],
      },
      {
        id: "food-ayurvedic-dietetics",
        title: "Charaka Samhita & Humoral Dietetics",
        author: "Charaka, Galen & Classical Medical Compilers",
        year: "c. 100–200 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "nutrition-culture",
        tagline: "Treats cooking as applied medicine—balancing six tastes, digestive fire, and hot-cold humors to regulate body and mind.",
        summary:
          "Both South Asian Ayurvedic texts and Greco-Roman Galenic physiology erased the boundary between kitchen and pharmacy, prescribing spices, broths, and seasonal diets by constitution.",
        repliesTo: [
          {
            id: "food-archestratus-theophrastus",
            note: "Shifts focus from gourmet pleasure alone to the physiological digestion and medicinal action of foods.",
          },
          {
            id: "food-wet-rice-terracing",
            note: "Integrates Asian rice, ghee, ginger, and spice traditions into formal dietary theory.",
          },
        ],
      },
      {
        id: "food-apicius",
        title: "De Re Coquinaria (The Art of Cooking)",
        author: "Marcus Gavius Apicius & Late Roman Compilers",
        year: "c. 1st–4th c. AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "gastronomy-cookery",
        tagline: "Compiles nearly five hundred Roman elite recipes built on sweet-sour-savory contrasts of garum, honey, vinegar, lovage, and pepper.",
        summary:
          "Circulated under the name of Tiberius-era gourmet Apicius, Europe's oldest surviving complete cookbook codifies sauce thickening, spiced wines, stuffed meats, and banquet theater.",
        repliesTo: [
          {
            id: "food-archestratus-theophrastus",
            note: "Replaces Greek simplicity with complex multi-spice sauces and imperial luxury imports.",
          },
          {
            id: "food-cato-columella",
            note: "Moves from Cato's rustic estate porridge and cabbage remedies to urban aristocratic cuisine.",
          },
        ],
      },
      {
        id: "food-garum-fish-sauce",
        title: "Garum, Salting & Mediterranean Amphora Factories",
        author: "Baetica & North African Salting Guilds",
        year: "c. 100 BC–400 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "fermentation-preservation",
        tagline: "Industrializes autolytic fish fermentation in coastal masonry vats—bottling liquid umami across every corner of the Roman world.",
        summary:
          "Archaeological salteries from Spain to Pompeii reveal standardized grades of garum and liquamen shipped in stamped amphorae, turning perishable mackerel catches into ubiquitous seasoning.",
        repliesTo: [
          {
            id: "food-apicius",
            note: "Supplies the essential fermented umami base required in nearly every Apician sauce.",
          },
          {
            id: "food-cura-annonae",
            note: "Rides the same imperial maritime amphora logistics that carried grain, oil, and wine.",
          },
        ],
      },
      {
        id: "food-jia-sixie",
        title: "Qimin Yaoshu (Essential Techniques for the Welfare of the People)",
        author: "Jia Sixie",
        year: "c. 533–544 AD",
        era: "food-classical-agronomy",
        universalEra: "classical-late",
        tradition: "agronomy-ecology",
        tagline: "Synthesizes dryland soil moisture retention, green-manure rotation, grafting, and thirty chapters on fermenting vinegars, sauces, and wines.",
        summary:
          "Written in Northern Wei Shandong, Jia Sixie's ten-volume encyclopedia preserves centuries of Chinese agronomy and food processing, bridging field ecology directly to household fermentation.",
        repliesTo: [
          {
            id: "food-cato-columella",
            note: "Parallels Latin estate manuals while offering far deeper empirical detail on moisture conservation and seed selection.",
          },
          {
            id: "food-soy-miso-koji",
            note: "Provides the earliest detailed technical instructions for making grain starters (qu), soy pastes, and fermented pickles.",
          },
        ],
      },

      // === ERA 3: ISLAMIC AGRONOMY, SONG-YUAN KITCHENS & SPICE TRADE (8) ===
      {
        id: "food-islamic-ag-revolution",
        title: "The Islamic Agricultural Revolution & Kitab al-Filaha",
        author: "Ibn Wahshiyya, Ibn Bassal & Ibn al-Awwam",
        year: "c. 750–1200",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "agronomy-ecology",
        tagline: "Diffuses sugarcane, citrus, rice, eggplant, spinach, and qanat-waterwheel irrigation across the Islamic world into Andalusia.",
        summary:
          "Abbasid and Andalusi agronomists turned dry seasons into productive summer harvests, authoring botanical treatises that cataloged hundreds of soil types, grafts, and water-lifting gears.",
        repliesTo: [
          {
            id: "food-cato-columella",
            note: "Transcends biennial Mediterranean fallow with intensive year-round multi-cropping and exotic Asian cultivars.",
          },
          {
            id: "food-mesopotamia-irrigation",
            note: "Combines Persian qanats and noria waterwheels into a transcontinental hydraulic network.",
          },
        ],
      },
      {
        id: "food-kitab-al-tabikh",
        title: "Kitab al-Tabikh (The Annals of the Caliphs' Kitchens)",
        author: "Ibn Sayyar al-Warraq & Muhammad ibn Hasan al-Baghdadi",
        year: "940–1226",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "gastronomy-cookery",
        tagline: "Records Baghdad's courtly culinary synthesis—combining Persian sweet-and-sour fruit stews, rosewater, saffron, almonds, and humoral hygiene.",
        summary:
          "Al-Warraq's tenth-century manual and al-Baghdadi's thirteenth-century classic elevated medieval Arabic gastronomy into a literary art, introducing techniques like caramelization and puff pastry that reached Europe via Sicily and Spain.",
        repliesTo: [
          {
            id: "food-apicius",
            note: "Replaces Roman garum-heavy cookery with refined sugar, citrus, dried fruits, and Persian-Arab aromatics.",
          },
          {
            id: "food-islamic-ag-revolution",
            note: "Cooks with newly acclimatized cane sugar, lemons, eggplants, rice, and spinach.",
          },
        ],
      },
      {
        id: "food-three-field-rotation",
        title: "The Heavy Plow, Horse Collar & Three-Field Rotation",
        author: "Medieval Northern European Peasantry",
        year: "c. 800–1200",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "agronomy-ecology",
        tagline: "Turns heavy clay soils with wheeled moldboard plows and cycles winter wheat, spring oats or legumes, and fallow to boost European calories.",
        summary:
          "By planting nitrogen-fixing peas and beans in spring fields and harnessing horses with padded collars, northern Europe expanded arable land, protein supply, and medieval urban growth.",
        repliesTo: [
          {
            id: "food-cato-columella",
            note: "Overcomes the Mediterranean scratch plow's limits in wet northern European clay.",
          },
          {
            id: "food-jia-sixie",
            note: "Independently echoes East Asian iron moldboard plows and legume-cereal soil restoration.",
          },
        ],
      },
      {
        id: "food-tea-champa-rice",
        title: "Champa Rice, Tea Culture & Song Urban Restaurants",
        author: "Lu Yu, Song Farmers & Kaifeng-Hangzhou Cooks",
        year: "760–1279",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "nutrition-culture",
        tagline: "Pairs drought-tolerant double-cropping rice and Lu Yu's Classic of Tea with the world's first commercial restaurant districts.",
        summary:
          "Under the Tang and Song dynasties, fast-ripening Champa rice doubled southern harvests, fueling booming cities where specialized taverns served regional cuisines by printed menu.",
        repliesTo: [
          {
            id: "food-wet-rice-terracing",
            note: "Multiplies paddy productivity through early-maturing Vietnamese rice varietals and terraced hillsides.",
          },
          {
            id: "food-jia-sixie",
            note: "Extends northern agronomy into southern double-cropping and commercial culinary specialization.",
          },
        ],
      },
      {
        id: "food-spice-trade",
        title: "The Indian Ocean & Levantine Spice Trade",
        author: "Malabar, Moluccan, Arab & Venetian Merchants",
        year: "c. 900–1490",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "political-economy",
        tagline: "Links Maluku clove and nutmeg islands and Malabar pepper coasts to European courts—making rare aromatics a geopolitical prize.",
        summary:
          "Monsoon dhows, Red Sea caravans, and Venetian galleys turned lightweight spices into the highest-margin commodities of medieval Eurasia, igniting Europe's oceanic quest to bypass Levantine middlemen.",
        repliesTo: [
          {
            id: "food-kitab-al-tabikh",
            note: "Turns Islamic court spice blends into coveted status symbols across medieval European dining.",
          },
          {
            id: "food-cura-annonae",
            note: "Shifts long-distance maritime food commerce from bulk state grain to high-value luxury aromatics.",
          },
        ],
      },
      {
        id: "food-yinshan-zhengyao",
        title: "Yinshan Zhengyao (Proper and Essential Things for the Emperor's Food)",
        author: "Hu Sihui",
        year: "1330",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "nutrition-culture",
        tagline: "Fuses Mongol steppe mutton broths, Islamic chickpeas and distillates, and Chinese medicinal food therapy at the Yuan imperial court.",
        summary:
          "Imperial dietary physician Hu Sihui authored an illustrated court manual that recognized deficiency diseases alongside Eurasian fusion recipes linking China, Central Asia, and Persia.",
        repliesTo: [
          {
            id: "food-kitab-al-tabikh",
            note: "Absorbs West Asian sherbets, saffron, mastic, and roasted meats into Mongol-Chinese court dietetics.",
          },
          {
            id: "food-ayurvedic-dietetics",
            note: "Synthesizes classical Chinese food-as-medicine with Eurasian humoral therapeutics.",
          },
          {
            id: "food-tea-champa-rice",
            note: "Brings Song urban culinary sophistication into a multiethnic imperial dietetic handbook.",
          },
        ],
      },
      {
        id: "food-ni-zan",
        title: "Yunlin Tang Yinshi Zhidu (Cloud Forest Hall Culinary System)",
        author: "Ni Zan",
        year: "c. 1360",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "gastronomy-cookery",
        tagline: "Elevates Jiangnan literati restraint—celebrating delicate crab, bamboo shoots, pure water, and austere seasonal balance over court excess.",
        summary:
          "The great Yuan-Ming painter Ni Zan wrote a concise culinary monograph that defined scholar-gourmet aesthetics, insisting on cleanliness, subtle seasoning, and regional Jiangnan ingredients.",
        repliesTo: [
          {
            id: "food-tea-champa-rice",
            note: "Refines Song-era tea connoisseurship and Jiangnan market abundance into minimalist literati taste.",
          },
          {
            id: "food-yinshan-zhengyao",
            note: "Contrasts delicate southern Chinese aesthetics with hearty Yuan imperial court banquets.",
          },
        ],
      },
      {
        id: "food-taillevent-chiquart-martino",
        title: "Le Viandier, Du Fait de Cuisine & Libro de Arte Coquinaria",
        author: "Taillevent, Master Chiquart & Maestro Martino",
        year: "1380–1465",
        era: "food-medieval-trade",
        universalEra: "early-medieval",
        tradition: "gastronomy-cookery",
        tagline: "Codifies late-medieval European banquet kitchens—turning heavy spice-and-vinegar sauces toward Renaissance Italian lightness and print cookbooks.",
        summary:
          "From French royal feasts to Maestro Martino's Roman kitchen—which Platina published in 1474 as the first printed cookbook—professional chefs documented kitchen organization and sauce craft.",
        repliesTo: [
          {
            id: "food-kitab-al-tabikh",
            note: "Adapts Arab almond milk, verjuice, sugar, and spice-thickened sauces into European court cuisine.",
          },
          {
            id: "food-spice-trade",
            note: "Uses lavish pepper, cinnamon, ginger, and saffron displays as edible emblems of aristocratic rank.",
          },
        ],
      },

      // === ERA 4: COLUMBIAN EXCHANGE, PLANTATIONS & EARLY MODERN COOKERY (8) ===
      {
        id: "food-columbian-exchange",
        title: "The Columbian Exchange",
        author: "Transatlantic Mariners, Indigenous Farmers & Global Cultivators",
        year: "1492–1650",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "political-economy",
        tagline: "Rewires every cuisine on Earth—sending maize, potatoes, tomatoes, chilies, peanuts, and cacao east while bringing wheat, cattle, rice, and coffee west.",
        summary:
          "Within a century of 1492, Andean potatoes reshaped northern Europe, Mesoamerican chilies transformed Sichuan, Indian, and Thai food, and Old World livestock remade American grasslands.",
        repliesTo: [
          {
            id: "food-milpa-nixtamal",
            note: "Exports Mesoamerican maize, squash, beans, tomatoes, and chilies across Africa, Europe, and Asia.",
          },
          {
            id: "food-andean-terrace-chuno",
            note: "Turns the Andean potato into a calorie engine for Europe and China.",
          },
          {
            id: "food-spice-trade",
            note: "Fulfills Europe's oceanic hunt for spices while unintentionally unleashing a far deeper botanical revolution.",
          },
        ],
      },
      {
        id: "food-sugar-plantations",
        title: "Sugar Plantations & the Atlantic Triangle",
        author: "Brazilian, Caribbean & West African Plantation Complex",
        year: "1500–1780",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "political-economy",
        tagline: "Fuses enslaved African labor, colonial monoculture, and industrial cane mills to turn an elite spice into cheap calories for European workers.",
        summary:
          "From Madeira and Brazil to Barbados and Saint-Domingue, sugar plantations pioneered factory-like time discipline in agriculture while financing Atlantic slavery and reshaping working-class diets.",
        repliesTo: [
          {
            id: "food-columbian-exchange",
            note: "Pairs Old World sugarcane with New World land expropriation and transatlantic slave trade networks.",
          },
          {
            id: "food-islamic-ag-revolution",
            note: "Scales Mediterranean and Islamic cane cultivation into brutal oceanic monoculture.",
          },
        ],
      },
      {
        id: "food-scappi-opera",
        title: "Opera dell'Arte del Cucinare",
        author: "Bartolomeo Scappi",
        year: "1570",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "gastronomy-cookery",
        tagline: "Illustrates the Renaissance papal kitchen in meticulous copperplates—including early recipes for turkey, maize, and refined puff pastry.",
        summary:
          "Vatican chef Scappi published over a thousand recipes alongside architectural engravings of stoves, spits, and pasta rollers, bridging medieval guild craft and modern culinary manuals.",
        repliesTo: [
          {
            id: "food-taillevent-chiquart-martino",
            note: "Expands Maestro Martino's Italian Renaissance manual into an illustrated architectural encyclopedia of cooking.",
          },
          {
            id: "food-columbian-exchange",
            note: "Begins integrating American turkey and maize into elite European court cookery.",
          },
        ],
      },
      {
        id: "food-song-yingxing",
        title: "Tiangong Kaiwu (Exploitation of the Works of Nature)",
        author: "Song Yingxing",
        year: "1637",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "agronomy-ecology",
        tagline: "Documents late-Ming rice breeding, water-powered hullers, sugar refining, sea-salt boiling, and oil pressing in crisp technical woodcuts.",
        summary:
          "Ignoring literati disdain for manual trades, Song Yingxing surveyed China's agro-industrial technologies from irrigation pumps to white cane sugar purification.",
        repliesTo: [
          {
            id: "food-jia-sixie",
            note: "Updates classical Chinese agronomy with late-Ming mechanical mills, metallurgy, and sugar processing.",
          },
          {
            id: "food-columbian-exchange",
            note: "Captures Chinese agriculture on the cusp of sweet potato, peanut, and maize adoption.",
          },
        ],
      },
      {
        id: "food-coffeehouses-chocolate",
        title: "Coffeehouses, Tea & Stimulant Capitalism",
        author: "Ottoman, London & Colonial Café Networks",
        year: "1550–1720",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "nutrition-culture",
        tagline: "Replaces morning beer soup with caffeinated coffee, sweetened tea, and hot chocolate—fueling sober urban commerce and Enlightenment debate.",
        summary:
          "Spreading from Yemen and Istanbul to London and Paris, coffeehouses paired Arabian beans, Chinese tea, and Mesoamerican cacao with Caribbean sugar to transform daily work rhythms.",
        repliesTo: [
          {
            id: "food-sugar-plantations",
            note: "Depends on cheap colonial plantation sugar to make bitter tropical stimulants palatable to mass markets.",
          },
          {
            id: "food-tea-champa-rice",
            note: "Globalizes Chinese tea rituals into European and Atlantic bourgeois sociability.",
          },
        ],
      },
      {
        id: "food-la-varenne",
        title: "Le Cuisinier François",
        author: "François Pierre La Varenne",
        year: "1651",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "gastronomy-cookery",
        tagline: "Dethrones medieval cinnamon-and-vinegar heaviness in favor of butter-and-flour roux, meat reductions, bouquet garni, and natural ingredient flavor.",
        summary:
          "La Varenne launched classical French cuisine by separating sweet desserts from savory courses and building sauces around stock and fat emulsions rather than bread-thickened spice.",
        repliesTo: [
          {
            id: "food-scappi-opera",
            note: "Adapts Italian Renaissance culinary technique into a distinctly French butter-and-stock grammar.",
          },
          {
            id: "food-taillevent-chiquart-martino",
            note: "Explicitly breaks with Taillevent's heavily spiced, sweet-sour medieval sauces.",
          },
        ],
      },
      {
        id: "food-enclosure-norfolk",
        title: "Enclosure Acts & the Norfolk Four-Course System",
        author: "English Landlords & Charles 'Turnip' Townshend",
        year: "1600–1730",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "agronomy-ecology",
        tagline: "Eliminates bare fallow by rotating wheat, turnips, barley, and nitrogen-fixing clover—feeding larger winter herds and richer manured soils.",
        summary:
          "Consolidating medieval open strips into private enclosed farms dispossessed commoners while allowing capital-intensive fodder rotations that broke Europe's winter slaughter cycle.",
        repliesTo: [
          {
            id: "food-three-field-rotation",
            note: "Replaces the idle third-year fallow with root crops and clover leys that feed livestock and replenish nitrogen.",
          },
          {
            id: "food-columbian-exchange",
            note: "Operates alongside newly introduced potatoes and maize as Europe exits recurrent Malthusian famines.",
          },
        ],
      },
      {
        id: "food-washoku-edo",
        title: "Ryori Monogatari & Edo Washoku Guilds",
        author: "Japanese Edo Culinary Authors & Brewers",
        year: "1643–1700",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "gastronomy-cookery",
        tagline: "Codifies dashi umami, soy-mirin seasoning, seasonal sashimi, and commercial publishing for urban commoners in peaceful Edo Japan.",
        summary:
          "Starting with Ryori Monogatari (1643), Japan's booming print culture democratized elite kaiseki and tea-ceremony aesthetics into regional soy-sauce, soba, tempura, and sushi traditions.",
        repliesTo: [
          {
            id: "food-soy-miso-koji",
            note: "Turns fermented soy sauce, miso, mirin, and sake into the everyday seasoning triad of washoku.",
          },
          {
            id: "food-ni-zan",
            note: "Shares a heightened East Asian aesthetic of seasonal clarity and unadorned natural flavor.",
          },
        ],
      },

      // === ERA 5: AGRICULTURAL REVOLUTION, GASTRONOMY, CANNING & CHEMISTRY (9) ===
      {
        id: "food-eumsik-dimibang",
        title: "Eumsik dimibang (Understanding the Taste of Food)",
        author: "Jang Gye-hyang",
        year: "c. 1670",
        era: "food-columbian-early-modern",
        universalEra: "renaissance-reformation",
        tradition: "gastronomy-cookery",
        tagline: "A grandmother writes down 146 recipes in Korean script and tells her daughters to copy the book, not take it away.",
        summary: "It is the oldest known cookbook in Hangul written by a woman in East Asia. Noodles, dumplings, fish and fifty-one kinds of alcohol appear, but no chilli, which had not yet become usual in Korean food.",
        repliesTo: [
          {
            id: "food-soy-miso-koji",
            kind: "inheritance",
            note: "Records household brewing and sauces that belong to the East Asian tradition of grain ferments.",
            cross: true
          }
        ],
        repliesToExternal: [
          "Older recipe books in Chinese such as Sanga yorok and Suun japbang"
        ]
      },
      {
        id: "food-jethro-tull",
        title: "Horse-Hoeing Husbandry & Selective Breeding",
        author: "Jethro Tull & Robert Bakewell",
        year: "1731–1790",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "industrial-agribusiness",
        tagline: "Replaces broadcast hand-sowing with mechanical seed drills and systematically breeds high-yield cattle and sheep for urban meat markets.",
        summary:
          "Tull's mechanical seed drill planted uniform rows for horse-drawn weeding, while Bakewell's Dishley Society turned livestock into engineered meat-and-wool machines during the British Agricultural Revolution.",
        repliesTo: [
          {
            id: "food-enclosure-norfolk",
            note: "Mechanizes planting and intensifies livestock breeding on newly enclosed commercial estates.",
          },
        ],
      },
      {
        id: "food-yuan-mei",
        title: "Suiyuan Shidan (Recipes from the Garden of Contentment)",
        author: "Yuan Mei",
        year: "1792",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "gastronomy-cookery",
        tagline: "Articulates Qing gastronomic philosophy—attacking ostentatious shark-fin banquets while detailing fire control, ingredient pairing, and chef training.",
        summary:
          "Retired scholar-poet Yuan Mei spent decades interviewing chefs across Jiangnan to produce China's most celebrated culinary treatise, championing precision over extravagance.",
        repliesTo: [
          {
            id: "food-eumsik-dimibang",
            kind: "parallel",
            note: "Two household and gentry records of cooking kept in classical East Asian prose; no contact is documented."
          },
          {
            id: "food-ni-zan",
            note: "Deepens Jiangnan literati taste into an explicit philosophy of culinary craft, timing, and restraint.",
          },
          {
            id: "food-song-yingxing",
            note: "Turns Qing empirical observation from agricultural mechanics toward the physics of kitchen heat and seasoning.",
          },
        ],
      },
      {
        id: "food-malthus",
        title: "An Essay on the Principle of Population",
        author: "Thomas Robert Malthus",
        year: "1798",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "political-economy",
        tagline: "Warns that geometric human population growth must perpetually collide with arithmetic food supply, making famine a natural check.",
        summary:
          "Writing amid wartime grain prices, Malthus framed food scarcity as biological destiny—provoking generations of agronomists, chemists, and economists to prove him wrong.",
        repliesTo: [
          {
            id: "food-jethro-tull",
            note: "Doubts that British enclosure and mechanical tillage alone can outpace accelerating demographic growth.",
          },
          {
            id: "food-sugar-plantations",
            note: "Reflects anxieties of an empire increasingly reliant on overseas colonial calories.",
          },
        ],
      },
      {
        id: "food-appert-canning",
        title: "L'Art de Conserver (Thermal Canning)",
        author: "Nicolas Appert",
        year: "1810",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "fermentation-preservation",
        tagline: "Seals cooked meats, vegetables, and milk in corked glass bottles boiled in water baths—winning Napoleon's prize for year-round ration preservation.",
        summary:
          "Before anyone knew bacteria existed, Parisian confectioner Nicolas Appert invented commercial thermal sterilization, severing food shelf-life from seasons and salt.",
        repliesTo: [
          {
            id: "food-garum-fish-sauce",
            note: "Replaces salt-curing and fermentation with hermetic heat sterilization to preserve food in its fresh state.",
          },
          {
            id: "food-malthus",
            note: "Offers technological preservation as an answer to seasonal scarcity and military provisioning.",
          },
        ],
      },
      {
        id: "food-brillat-savarin",
        title: "The Physiology of Taste (Physiologie du Goût)",
        author: "Jean Anthelme Brillat-Savarin",
        year: "1825",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "nutrition-culture",
        tagline: "Coins modern gastronomy as a philosophical science—declaring 'Tell me what you eat, and I shall tell you what you are.'",
        summary:
          "Written by a French jurist and exile, these witty meditations analyze olfaction, appetite, obesity, dining conversation, and the birth of the public Parisian restaurant.",
        repliesTo: [
          {
            id: "food-la-varenne",
            note: "Reflects on two centuries of post-La Varenne French culinary mastery from the diner's sensory perspective.",
          },
          {
            id: "food-coffeehouses-chocolate",
            note: "Extends Enlightenment café sociability into an intellectual philosophy of the dining table.",
          },
        ],
      },
      {
        id: "food-careme",
        title: "L'Art de la Cuisine Française & Grande Cuisine",
        author: "Marie-Antoine Carême",
        year: "1833",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "gastronomy-cookery",
        tagline: "Codifies the four French mother sauces—béchamel, velouté, espagnole, allemande—and elevates pastry and diplomacy into architectural spectacle.",
        summary:
          "Chef to Talleyrand, George IV, and Tsar Alexander I, Carême brought Enlightenment taxonomy to aristocratic kitchens, establishing foundational stocks and sauces still taught today.",
        repliesTo: [
          {
            id: "food-la-varenne",
            note: "Systematizes La Varenne's butter-and-stock craft into a rigorous hierarchy of mother sauces.",
          },
          {
            id: "food-brillat-savarin",
            note: "Supplies the monumental kitchen architecture corresponding to Brillat-Savarin's gastronomic theory.",
          },
        ],
      },
      {
        id: "food-liebig",
        title: "Organic Chemistry in its Applications to Agriculture",
        author: "Justus von Liebig",
        year: "1840",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "industrial-agribusiness",
        tagline: "Proves plants feed on mineral nitrogen, phosphorus, and potassium (NPK)—launching chemical soil science and the Law of the Minimum.",
        summary:
          "Replacing centuries of 'humus theory,' Liebig showed that returning extracted minerals via guano, bone superphosphate, or salts governs crop growth—while warning that urban sewage broke the soil nutrient cycle.",
        repliesTo: [
          {
            id: "food-jethro-tull",
            note: "Shifts agricultural improvement from mechanical tillage and breeding to molecular soil chemistry.",
          },
          {
            id: "food-malthus",
            note: "Provides a chemical roadmap to break natural soil limits on food production.",
          },
        ],
      },
      {
        id: "food-irish-famine",
        title: "The Irish Potato Famine & Repeal of the Corn Laws",
        author: "Phytophthora Infestans & British Free-Trade Policy",
        year: "1845–1852",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "political-economy",
        tagline: "Exposes the catastrophic fragility of genetic monoculture when blight ruins Ireland's Lumper potato while grain exports continue under laissez-faire dogma.",
        summary:
          "One million people starved and another million emigrated as colonial land tenure forced reliance on a single Andean tuber clone, prompting Britain to repeal agricultural tariffs in favor of global grain imports.",
        repliesTo: [
          {
            id: "food-columbian-exchange",
            note: "Reveals the deadly vulnerability of adopting a New World crop without genetic diversity.",
          },
          {
            id: "food-malthus",
            note: "Tests Malthusian doctrine tragically in policy debates that blamed Irish poverty on overpopulation rather than distribution.",
          },
        ],
      },
      {
        id: "food-pasteurization-beeton",
        title: "Pasteurization & Mrs Beeton's Book of Household Management",
        author: "Louis Pasteur & Isabella Beeton",
        year: "1861–1864",
        era: "food-enlightenment-industrial",
        universalEra: "revolution-idealism",
        tradition: "fermentation-preservation",
        tagline: "Explains fermentation and spoilage as living microbes controllable by mild heat while standardizing exact weights, times, and hygiene in domestic cookbooks.",
        summary:
          "Pasteur's germ theory finally explained why Appert's jars worked and wine soured, just as Beeton turned Victorian home cooking into an organized, measured, hygienic discipline.",
        repliesTo: [
          {
            id: "food-appert-canning",
            note: "Supplies the microbiological mechanism behind Appert's empirical thermal sealing.",
          },
          {
            id: "food-brillat-savarin",
            note: "Translates elite French gastronomic order into middle-class domestic science and measurable recipes.",
          },
        ],
      },

      // === ERA 6: INDUSTRIAL MEATPACKING, HABER-BOSCH, FAST FOOD & GREEN REVOLUTION (10) ===
      {
        id: "food-refrigeration-railways",
        title: "Refrigerated Railcars, Steamships & Dressed Beef",
        author: "Charles Tellier, Gustavus Swift & Transcontinental Freight",
        year: "1876–1900",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "industrial-agribusiness",
        tagline: "Builds a transoceanic and continental cold chain—shipping Argentine lamb, American beef, and California produce across seasons without rot.",
        summary:
          "Combining mechanical ammonia compressors with insulated ice-bunker railcars, Swift's Chicago disassembly lines centralized slaughter and detached fresh meat from local pastures.",
        repliesTo: [
          {
            id: "food-appert-canning",
            note: "Conquers seasonal spoilage with continuous cold rather than high-heat cooking in tins.",
          },
          {
            id: "food-jethro-tull",
            note: "Connects selectively bred prairie herds to distant urban tables via rail and steam.",
          },
        ],
      },
      {
        id: "food-escoffier",
        title: "Le Guide Culinaire & the Kitchen Brigade System",
        author: "Auguste Escoffier",
        year: "1903",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "gastronomy-cookery",
        tagline: "Streamlines Carême's ornate cuisine for luxury hotels and installs the military-style brigade de cuisine of specialized stations.",
        summary:
          "Working alongside hotelier César Ritz, Escoffier stripped away heavy baroque displays, standardized five thousand recipes, and divided kitchen labor into saucier, rôtisseur, and garde-manger for rapid service.",
        repliesTo: [
          {
            id: "food-careme",
            note: "Modernizes Carême's mother-sauce taxonomy with lighter reductions and efficient service.",
          },
          {
            id: "food-refrigeration-railways",
            note: "Applies industrial division of labor and modern supply chains to grand hotel gastronomy.",
          },
        ],
      },
      {
        id: "food-upton-sinclair",
        title: "The Jungle & the Pure Food and Drug Act",
        author: "Upton Sinclair & Harvey Washington Wiley",
        year: "1906",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "political-economy",
        tagline: "Exposes Chicago slaughterhouse filth and chemical adulteration—catalyzing federal meat inspection and the birth of the FDA.",
        summary:
          "Sinclair's muckraking novel aimed at workers' hearts and hit the public's stomach, joining chemist Wiley's 'Poison Squad' trials to force state regulation of industrial food safety and labeling.",
        repliesTo: [
          {
            id: "food-refrigeration-railways",
            note: "Indicts the human labor and sanitary abuses inside Swift and Armour's centralized packinghouses.",
          },
          {
            id: "food-pasteurization-beeton",
            note: "Turns microbiological food-safety concerns into enforceable federal law against adulteration.",
          },
        ],
      },
      {
        id: "food-haber-bosch",
        title: "The Haber–Bosch Process (Synthetic Nitrogen Fertilizer)",
        author: "Fritz Haber & Carl Bosch",
        year: "1909–1913",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "industrial-agribusiness",
        tagline: "Fixes atmospheric nitrogen with hydrogen under extreme heat and pressure—creating 'bread from air' that today sustains roughly half the human protein supply.",
        summary:
          "By tapping fossil energy to synthesize ammonia directly from the sky, Haber and Bosch broke the biological bottleneck of legume rotations and guano mines, transforming global agriculture and nitrogen runoff.",
        repliesTo: [
          {
            id: "food-liebig",
            note: "Solves the nitrogen shortage Liebig diagnosed by manufacturing synthetic mineral nitrogen at industrial scale.",
          },
          {
            id: "food-malthus",
            note: "Shatters Malthusian ceiling predictions by decoupling soil nitrogen from biological fixation.",
          },
        ],
      },
      {
        id: "food-howard-balfour-soil",
        title: "An Agricultural Testament & The Living Soil",
        author: "Albert Howard, Eve Balfour & Dust Bowl Conservationists",
        year: "1935–1943",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "agronomy-ecology",
        tagline: "Counters chemical NPK reductionism and Great Plains dust storms by treating soil as a living fungal-microbial ecosystem nourished by compost.",
        summary:
          "Drawing on Indian composting methods and alarmed by soil erosion, Howard and Balfour founded modern organic agriculture, arguing that mycorrhizal health determines crop and human vitality.",
        repliesTo: [
          {
            id: "food-liebig",
            note: "Challenges Liebig's purely mineral view of plant nutrition by restoring organic humus and soil biology.",
          },
          {
            id: "food-haber-bosch",
            note: "Warns that synthetic fertilizers mask declining soil structure and erode long-term fertility.",
          },
        ],
      },
      {
        id: "food-mcdonalds-fast-food",
        title: "The Speedee Service System & Fast-Food Franchising",
        author: "Richard & Maurice McDonald and Ray Kroc",
        year: "1948–1955",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "industrial-agribusiness",
        tagline: "Applies Taylorist assembly lines, frozen fries, and uniform franchise specs to deliver identical burgers in seconds across suburban highways.",
        summary:
          "Stripping menus down to burgers, shakes, and fries, the McDonald brothers and Ray Kroc turned restaurant cooking into deskilled factory choreography—remaking global cattle, potato, and labor markets.",
        repliesTo: [
          {
            id: "food-refrigeration-railways",
            note: "Relies on centralized frozen meat patties, cold chains, and standardized agribusiness suppliers.",
          },
          {
            id: "food-escoffier",
            note: "Inverts Escoffier's artisan kitchen brigade into an automated, deskilled fast-food assembly line.",
          },
        ],
      },
      {
        id: "food-carson-organic",
        title: "Silent Spring & the Modern Organic Movement",
        author: "Rachel Carson & J.I. Rodale",
        year: "1962",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "agronomy-ecology",
        tagline: "Documents how persistent synthetic pesticides like DDT bioaccumulate across food webs—sparking environmental law and certified organic farming.",
        summary:
          "Carson's lyrical scientific indictment shattered postwar faith in chemical farming, mobilizing consumers and growers around Rodale's organic farming press toward ecological pest management.",
        repliesTo: [
          {
            id: "food-howard-balfour-soil",
            note: "Broadens Howard and Balfour's compost-centered soil ethic into an ecological critique of synthetic agrochemicals.",
          },
          {
            id: "food-haber-bosch",
            note: "Questions the postwar chemical-industrial agriculture built alongside synthetic ammonia plants.",
          },
        ],
      },
      {
        id: "food-julia-child",
        title: "Mastering the Art of French Cooking & The French Chef",
        author: "Julia Child, Simone Beck & Louisette Bertholle",
        year: "1961–1963",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "gastronomy-cookery",
        tagline: "Translates rigorous French culinary technique for supermarket kitchens and launches modern television cooking—empowering home cooks over canned convenience.",
        summary:
          "With tested American measurements and unscripted TV warmth, Julia Child demystified haute cuisine and made culinary craftsmanship a mass media cultural force.",
        repliesTo: [
          {
            id: "food-escoffier",
            note: "Adapts Escoffier's professional French technique for home kitchens without professional brigades.",
          },
          {
            id: "food-pasteurization-beeton",
            note: "Inherits Beeton's clear domestic instructional format while elevating flavor and technique over Victorian caution.",
          },
        ],
      },
      {
        id: "food-borlaug-green-rev",
        title: "Dwarf Wheat, IR8 Rice & the Green Revolution",
        author: "Norman Borlaug & M.S. Swaminathan",
        year: "1960–1970",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "industrial-agribusiness",
        tagline: "Breeds stiff-stalked high-yielding wheat and rice capable of absorbing heavy nitrogen and irrigation—averting predicted famines across Asia and Latin America.",
        summary:
          "Backed by Rockefeller and Ford foundations, Borlaug's Mexican dwarf wheat and IRRI's rice doubled staple harvests in India, Pakistan, and the Philippines while widening reliance on irrigation, monoculture, and petrochemicals.",
        repliesTo: [
          {
            id: "food-haber-bosch",
            note: "Engineered short-stemmed grains specifically to convert high doses of Haber–Bosch nitrogen into grain without lodging.",
          },
          {
            id: "food-malthus",
            note: "Directly refutes 1960s neo-Malthusian famine forecasts through plant genetics and synthetic inputs.",
          },
        ],
      },
      {
        id: "food-alice-waters",
        title: "Chez Panisse, Nouvelle Cuisine & Farm-to-Table",
        author: "Alice Waters, Paul Bocuse & Michel Guérard",
        year: "1971–1976",
        era: "food-synthetic-mass",
        universalEra: "twentieth-century",
        tradition: "nutrition-culture",
        tagline: "Rejects frozen industrial inputs and heavy flour sauces in favor of daily-changing menus sourced directly from local organic growers.",
        summary:
          "Simultaneously in 1970s France and Berkeley, chefs rebelled against Escoffier orthodoxy and agribusiness uniformity, founding seasonal farm-to-table gastronomy.",
        repliesTo: [
          {
            id: "food-yuan-mei",
            kind: "parallel",
            note: "Both put the quality of the ingredient before the skill of the cook; no contact is documented."
          },
          {
            id: "food-julia-child",
            note: "Builds on Child's reverence for French markets and fresh ingredients while abandoning fixed classic menus.",
          },
          {
            id: "food-carson-organic",
            note: "Turns Rachel Carson's ecological awakening into direct restaurant patronage for pesticide-free local farms.",
          },
        ],
      },

      // === ERA 7: SLOW FOOD, MODERNIST CUISINE, ULTRA-PROCESSED DIET & FUTURE FOOD (8) ===
      {
        id: "food-slow-food",
        title: "The Slow Food Manifesto & Ark of Taste",
        author: "Carlo Petrini",
        year: "1986–1989",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "nutrition-culture",
        tagline: "Protests McDonald's arrival at Rome's Spanish Steps by championing 'good, clean, and fair' regional biodiversity against global fast-food homogenization.",
        summary:
          "Founded by Carlo Petrini in Italy, Slow Food linked culinary pleasure to agrarian preservation—cataloging endangered heirloom cheeses, grains, and artisanal cures in the Ark of Taste.",
        repliesTo: [
          {
            id: "food-alice-waters",
            note: "Organizes Berkeley-style farm-to-table ideals into an international political and biodiversity network.",
          },
          {
            id: "food-mcdonalds-fast-food",
            note: "Explicitly defines itself against the speed, standardization, and placelessness of fast-food franchising.",
          },
        ],
      },
      {
        id: "food-via-campesina",
        title: "La Via Campesina & Food Sovereignty",
        author: "Global Peasant, Indigenous & Smallholder Coalition",
        year: "1993",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "political-economy",
        tagline: "Asserts peoples' democratic right to control seeds, land, and agroecological food systems rather than surrendering food to WTO free-trade rules.",
        summary:
          "Born in Mons across Latin American, Asian, African, and European farmer movements, La Via Campesina coined 'food sovereignty' to challenge patentable seeds and dumped agricultural surpluses.",
        repliesTo: [
          {
            id: "food-borlaug-green-rev",
            note: "Critiques Green Revolution input dependency, rural debt, and displacement of smallholder seed saving.",
          },
          {
            id: "food-irish-famine",
            note: "Resists modern free-trade regimes that echo nineteenth-century export-over-subsistence market dogmas.",
          },
          {
            id: "food-slow-food",
            note: "Broadens European consumer biodiversity activism into Global South agrarian land and seed justice.",
          },
        ],
      },
      {
        id: "food-ferran-adria",
        title: "El Bulli, Molecular Gastronomy & Modernist Cuisine",
        author: "Ferran Adrià, Hervé This & Nathan Myhrvold",
        year: "1994–2011",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "gastronomy-cookery",
        tagline: "Deconstructs classic dishes with hydrocolloids, foams, liquid nitrogen, centrifuges, and precision sous-vide—turning cooking into sensory physics.",
        summary:
          "At Catalonia's elBulli, Ferran Adrià treated texture and temperature as creative variables alongside scientist Hervé This and later Myhrvold's Modernist Cuisine encyclopedia.",
        repliesTo: [
          {
            id: "food-escoffier",
            note: "Replaces Escoffier's century-old sauce-and-brigade orthodoxy with R&D culinary laboratories.",
          },
          {
            id: "food-pasteurization-beeton",
            note: "Applies laboratory thermodynamics and food chemistry directly to avant-garde plating.",
          },
          {
            id: "food-alice-waters",
            note: "Contrasts farm-to-table rustic minimalism with high-technique deconstruction while still prizing peak ingredients.",
          },
        ],
      },
      {
        id: "food-michael-pollan",
        title: "The Omnivore's Dilemma & Industrial Food Critique",
        author: "Michael Pollan",
        year: "2006",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "nutrition-culture",
        tagline: "Traces American meals back to subsidized corn monocultures, CAFO feedlots, and Joel Salatin's rotational pastures—urging 'Eat food. Not too much. Mostly plants.'",
        summary:
          "Pollan turned agroecology and food-chain journalism into mainstream public debate, exposing how fossil-fueled corn and soy pervade supermarket shelves behind 'organic' and 'natural' labels.",
        repliesTo: [
          {
            id: "food-mcdonalds-fast-food",
            note: "Traces the fast-food value meal upstream to nitrogen-fed Iowa corn and confined cattle feedlots.",
          },
          {
            id: "food-carson-organic",
            note: "Evaluates how 'Big Organic' industrialized Carson's movement while spotlighting regenerative polyculture farms.",
          },
          {
            id: "food-slow-food",
            note: "Popularizes Slow Food ethics for North American supermarket shoppers and policy debates.",
          },
        ],
      },
      {
        id: "food-ultra-processed",
        title: "The NOVA Classification & Global Ultra-Processed Diet",
        author: "Carlos Monteiro & Public Health Nutritionists",
        year: "2009–Present",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "nutrition-culture",
        tagline: "Shows that industrial formulation—reconstituted starches, emulsifiers, flavorings, and hyper-palatable fats—drives global obesity and chronic disease beyond single nutrients.",
        summary:
          "Brazilian epidemiologist Carlos Monteiro's NOVA framework shifted nutrition science from counting isolated calories or fats to scrutinizing corporate food processing itself.",
        repliesTo: [
          {
            id: "food-mcdonalds-fast-food",
            note: "Tracks how fast-food standardization expanded globally into packaged ultra-processed supermarket aisles.",
          },
          {
            id: "food-upton-sinclair",
            note: "Asks regulatory food policy to confront chronic metabolic harm rather than acute microbial contamination alone.",
          },
          {
            id: "food-michael-pollan",
            note: "Formalizes Pollan's distinction between whole foods and 'edible foodlike substances' into clinical epidemiology.",
          },
        ],
      },
      {
        id: "food-noma-new-nordic",
        title: "New Nordic Cuisine & the Fermentation Revival",
        author: "René Redzepi, Claus Meyer & Sandor Katz",
        year: "2004–2018",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "fermentation-preservation",
        tagline: "Applies koji, lacto-fermentation, and foraging to local northern ingredients—reclaiming microbial preservation as both fine dining and DIY craft.",
        summary:
          "At Copenhagen's Noma and through Sandor Katz's fermentation manifestos, chefs and home brewers fused ancient Asian fungal starters with Nordic seaweeds, roots, and wild berries.",
        repliesTo: [
          {
            id: "food-washoku-edo",
            kind: "borrowing",
            note: "Noma's kitchen took up Japanese fermentation and dashi techniques."
          },
          {
            id: "food-alice-waters",
            note: "The Nordic manifesto shares the insistence on local, seasonal ingredients that Chez Panisse had made famous."
          },
          {
            id: "food-slow-food",
            note: "Takes Slow Food's hyper-local terroir ethos to sub-arctic foraging and seasonal preservation.",
          },
          {
            id: "food-ferran-adria",
            note: "Redirects Adrià's culinary R&D lab model from industrial hydrocolloids toward living microbial transformations.",
          },
          {
            id: "food-soy-miso-koji",
            note: "Adapts traditional East Asian koji enzymes to non-soy local grains, peas, and game.",
          },
        ],
      },
      {
        id: "food-precision-ag",
        title: "Precision Agriculture, Satellite Sensing & CRISPR Crops",
        author: "Agritech Engineers & Gene-Editing Agronomists",
        year: "2012–Present",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "industrial-agribusiness",
        tagline: "Deploys GPS-guided drones, soil sensors, AI irrigation, and targeted CRISPR gene editing to cut fertilizer waste and breed climate-resilient crops.",
        summary:
          "Seeking a 'second Green Revolution' with lower ecological footprints, precision ag applies real-time telemetry and genome editing to drought tolerance, blight resistance, and targeted spraying.",
        repliesTo: [
          {
            id: "food-borlaug-green-rev",
            note: "Replaces blanket chemical-and-hybrid packages with sub-meter sensing and targeted gene editing.",
          },
          {
            id: "food-carson-organic",
            note: "Aims to slash pesticide and nitrogen runoff through precision application while debating biotech safety.",
          },
        ],
      },
      {
        id: "food-alt-proteins",
        title: "Alternative Proteins, Cellular Agriculture & the Planetary Health Diet",
        author: "Food Biotechnologists & EAT–Lancet Commission",
        year: "2013–Present",
        era: "food-slow-modernist-future",
        universalEra: "later",
        tradition: "fermentation-preservation",
        tagline: "Explores precision fermentation, plant-based heme, cultivated animal cells, and dietary shifts to feed ten billion people within planetary boundaries.",
        summary:
          "Confronting livestock's massive land, methane, and water footprint, researchers pair microbial precision fermentation and cell bioreactors with global calls to rebalance plates toward legumes and whole grains.",
        repliesTo: [
          {
            id: "food-haber-bosch",
            note: "Attempts to bypass animal feed-conversion inefficiencies in the global synthetic-nitrogen food chain.",
          },
          {
            id: "food-ultra-processed",
            note: "Sparks sharp debate over whether plant-based analogs escape or deepen ultra-processed food formulation.",
          },
          {
            id: "food-precision-ag",
            note: "Extends bioengineering from open-field crops into stainless-steel bioreactors and protein design.",
          },
        ],
      },
    ],
  });
})();

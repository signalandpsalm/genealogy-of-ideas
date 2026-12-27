(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "horror-weird",
    name: "Horror, Gothic & The Weird",
    shortName: "Horror",
    color: "#581c87",
    soft: "#f3e8ff",
    subtitle:
      "How dread evolved from folkloric monsters and Gothic ruins through Poe, Victorian doubles, and H. P. Lovecraft's cosmic indifferentism to body horror, J-horror, New Weird, and analog dread.",
    emptyIntro:
      "Pick any novel, story, film, game, or theory of dread to trace how monsters, hauntings, and the Weird reply to one another—with Lovecraft at the cosmic crossroads.",
    storageKeys: {
      books: "ptree_custom_books_v1:horror-weird",
      progress: "ptree_progress_v1:horror-weird",
    },
    traditions: [
      { id: "gothic-romance", label: "Gothic, Romantic & Decadent Horror", color: "#581c87", soft: "#f3e8ff" },
      { id: "cosmic-weird", label: "Cosmic Horror & The Weird", color: "#0f766e", soft: "#ccfbf1" },
      { id: "psychological-uncanny", label: "Psychological, Uncanny & Domestic Terror", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "body-monster", label: "Body Horror, Monsters & Undead", color: "#991b1b", soft: "#fee2e2" },
      { id: "folk-occult", label: "Folklore, Folk Horror & Occult", color: "#b45309", soft: "#fef3c7" },
      { id: "screen-digital", label: "Cinema, Manga, Games & Digital Dread", color: "#334155", soft: "#e2e8f0" },
    ],
    eras: [
      { id: "hw-folk-first-gothic", label: "Folkloric Terrors, Macabre & First Gothics", period: "Antiquity – 1815", universalEra: "early-modern" },
      { id: "hw-romantic-victorian", label: "Romantic Nightmares, Poe & Victorian Gothic", period: "1816 – 1899", universalEra: "radical-19c" },
      { id: "hw-weird-lovecraft", label: "Decadence, Ghost Stories & The Lovecraftian Weird", period: "1890 – 1945", universalEra: "twentieth-century" },
      { id: "hw-postwar-modern-boom", label: "Suburban Dread, Psychological Horror & Paperback Boom", period: "1950 – 1985", universalEra: "twentieth-century" },
      { id: "hw-body-splatter-jhorror", label: "Body Horror, Splatterpunk & The J-Horror Wave", period: "1979 – 2004", universalEra: "later" },
      { id: "hw-new-weird-digital", label: "New Weird, Analog Dread & Post-Horror", period: "2000 – Present", universalEra: "later" },
    ],
    corePath: [
      "hw-folkloric-terrors",
      "hw-walpole-otranto",
      "hw-radcliffe-udolpho",
      "hw-lewis-monk",
      "hw-shelley-frankenstein",
      "hw-poe-usher-heart",
      "hw-stevenson-jekyll-hyde",
      "hw-stoker-dracula",
      "hw-machen-pan",
      "hw-chambers-king-yellow",
      "hw-lovecraft-cosmicism",
      "hw-german-universal-gothic",
      "hw-jackson-hill-house",
      "hw-romero-dead",
      "hw-king-shining-it",
      "hw-carpenter-thing",
      "hw-cronenberg-body",
      "hw-suzuki-ring",
      "hw-vandermeer-southern-reach",
      "hw-fisher-thacker",
    ],
    books: [
      // === ERA 1: FOLKLORIC TERRORS, MACABRE & FIRST GOTHICS (8) ===
      {
        id: "hw-folkloric-terrors",
        title: "Folklore of Revenants, Werewolves, Yokai & Fairies",
        author: "Oral Myth & Folk Tradition",
        year: "Antiquity–Medieval",
        era: "hw-folk-first-gothic",
        universalEra: "antiquity-roots",
        tradition: "folk-occult",
        tagline: "Encodes communal anxieties about death, wilderness, and taboo into revenants, shapeshifters, and night-hags.",
        summary:
          "Before literary horror existed, oral ballads, classical ghost tales, and rural superstitions gave form to restless corpses, woodland spirits, and bargains with the uncanny.",
        repliesTo: [],
      },
      {
        id: "hw-danse-macabre",
        title: "Danse Macabre, Ars Moriendi & Plague Iconography",
        author: "Late Medieval Woodcuts & Allegory",
        year: "c. 1350–1493",
        era: "hw-folk-first-gothic",
        universalEra: "medieval",
        tradition: "body-monster",
        tagline: "Turns rotting cadavers and dancing skeletons into an egalitarian spectacle of bodily decay.",
        summary:
          "Forged in the shadow of the Black Death, cemetery murals and woodcuts confronted viewers with transi tombs and skeletal processions dragging pope and peasant alike to the grave.",
        repliesTo: [
          {
            id: "hw-folkloric-terrors",
            note: "Channels older fears of the walking dead into Christian memento mori spectacle.",
          },
        ],
      },
      {
        id: "hw-malleus-witchcraft",
        title: "Malleus Maleficarum, Daemonologie & Witch-Trial Demonology",
        author: "Heinrich Kramer & King James VI",
        year: "1486–1597",
        era: "hw-folk-first-gothic",
        universalEra: "renaissance-reformation",
        tradition: "folk-occult",
        tagline: "Codifies diabolical pacts, sabbats, and bodily possession into an inquisitorial grammar of occult evil.",
        summary:
          "Early modern demonological manuals fused popular hex beliefs with scholastic theology, creating the template for witchcraft, satanic conspiracy, and demonic possession narratives.",
        repliesTo: [
          {
            id: "hw-folkloric-terrors",
            note: "Systematizes rural village folklore about curses and familiars as cosmic heresy.",
          },
          {
            id: "hw-danse-macabre",
            note: "Extends medieval preoccupation with mortality into terror of invisible spiritual corruption.",
          },
        ],
      },
      {
        id: "hw-jacobean-revenge",
        title: "Macbeth, The Duchess of Malfi & Jacobean Blood Tragedy",
        author: "William Shakespeare & John Webster",
        year: "1606–1614",
        era: "hw-folk-first-gothic",
        universalEra: "renaissance-reformation",
        tradition: "gothic-romance",
        tagline: "Stages haunted tyrannies, waxwork corpses, and poisoned courts that supply the Gothic's theatrical props.",
        summary:
          "English Renaissance tragedy populated decaying castles with ghosts, witches, madmen, and aristocratic cruelty—establishing the atmospheric repertoire later plundered by Gothic novelists.",
        repliesTo: [
          {
            id: "hw-danse-macabre",
            note: "Brings skull-meditations and visceral cadaver imagery onto the secular stage.",
          },
          {
            id: "hw-malleus-witchcraft",
            note: "Dramatizes prophecies, familiars, and demonic temptation as psychological rot.",
          },
        ],
      },
      {
        id: "hw-walpole-otranto",
        title: "The Castle of Otranto",
        author: "Horace Walpole",
        year: "1764",
        era: "hw-folk-first-gothic",
        universalEra: "early-modern",
        tradition: "gothic-romance",
        tagline: "Founds the Gothic novel—marrying medievalist castle ruins, ancestral curses, and giant spectral armor.",
        summary:
          "Posing as a translated medieval manuscript, Walpole's brisk melodrama invented the Gothic vocabulary of haunted architecture, usurped lineages, subterranean vaults, and fleeing heroines.",
        repliesTo: [
          {
            id: "hw-jacobean-revenge",
            note: "Adapts Shakespearean ghosts and tyrannical princes into prose romance.",
          },
          {
            id: "hw-folkloric-terrors",
            note: "Transplants supernatural omens into Enlightenment-era print fiction.",
          },
        ],
      },
      {
        id: "hw-beckford-vathek",
        title: "Vathek & The Philosophical Sublime",
        author: "William Beckford & Edmund Burke",
        year: "1757–1786",
        era: "hw-folk-first-gothic",
        universalEra: "revolution-idealism",
        tradition: "gothic-romance",
        tagline: "Fuses Burkean terror-as-sublime with decadent hubris descending into the subterranean Halls of Eblis.",
        summary:
          "Burke argued that obscurity and terror produce the deepest aesthetic awe; Beckford's Orientalist Gothic tale embodied that dark sublime in a doomed caliph's quest for forbidden knowledge.",
        repliesTo: [
          {
            id: "hw-walpole-otranto",
            note: "Expands Walpole's feudal claustrophobia toward vast, decadent abysses.",
          },
        ],
      },
      {
        id: "hw-radcliffe-udolpho",
        title: "The Mysteries of Udolpho",
        author: "Ann Radcliffe",
        year: "1794",
        era: "hw-folk-first-gothic",
        universalEra: "revolution-idealism",
        tradition: "gothic-romance",
        tagline: "Perfects the 'explained supernatural'—immersing readers in dread before restoring rational order.",
        summary:
          "Radcliffe turned Alpine castles and veiled secrets into sustained psychological suspense, distinguishing pure terror (which expands the soul) from graphic horror (which contracts it).",
        repliesTo: [
          {
            id: "hw-walpole-otranto",
            note: "Refines Walpole's raw machinery into slow-burn atmospheric suspense.",
          },
          {
            id: "hw-beckford-vathek",
            note: "Translates Burke's sublime landscapes into domestic female peril.",
          },
        ],
      },
      {
        id: "hw-lewis-monk",
        title: "The Monk",
        author: "Matthew Lewis",
        year: "1796",
        era: "hw-folk-first-gothic",
        universalEra: "revolution-idealism",
        tradition: "body-monster",
        tagline: "Shatters Radcliffean restraint with unvarnished demonology, incest, rotting corpses, and sadistic gore.",
        summary:
          "Written at nineteen, Lewis's scandalous novel embraced real devils and visceral shock, launching the transgressive 'male Gothic' counter-tradition of bodily excess.",
        repliesTo: [
          {
            id: "hw-radcliffe-udolpho",
            note: "Rebels against Radcliffe's rational explanations by making demons and horrors literal.",
          },
          {
            id: "hw-malleus-witchcraft",
            note: "Revives inquisitorial anxieties, succubi, and Faustian pacts in lurid prose.",
          },
        ],
      },

      // === ERA 2: ROMANTIC NIGHTMARES, POE & VICTORIAN GOTHIC (12) ===
      {
        id: "hw-hoffmann-sandman",
        title: "The Sandman (Der Sandmann)",
        author: "E. T. A. Hoffmann",
        year: "1816",
        era: "hw-romantic-victorian",
        universalEra: "revolution-idealism",
        tradition: "psychological-uncanny",
        tagline: "Blurs childhood trauma, eye-stealing folklore, and lifelike automata into modern psychological terror.",
        summary:
          "Hoffmann's German Romantic masterpiece leaves the reader unable to separate Nathanael's paranoid delusion from supernatural malice—later becoming Freud's prime text for the uncanny.",
        repliesTo: [
          {
            id: "hw-radcliffe-udolpho",
            note: "Internalizes Gothic mystery so the reader can no longer verify what is real.",
          },
          {
            id: "hw-folkloric-terrors",
            note: "Repurposes nursery bogeyman lore into adult alienation and madness.",
          },
        ],
      },
      {
        id: "hw-shelley-frankenstein",
        title: "Frankenstein; or, The Modern Prometheus",
        author: "Mary Shelley",
        year: "1818",
        era: "hw-romantic-victorian",
        universalEra: "revolution-idealism",
        tradition: "body-monster",
        tagline: "Replaces haunted castles with the laboratory—birthing scientific horror and the tragic artificial monster.",
        summary:
          "Written in the 1816 Villa Diodati contest, Shelley grounded horror in Galvanic anatomy and hubristic creation, turning the stitched-together Creature into an eloquent mirror of human cruelty.",
        repliesTo: [
          {
            id: "hw-lewis-monk",
            note: "Channels Gothic charnel-house transgression into modern scientific ambition.",
          },
          {
            id: "hw-beckford-vathek",
            note: "Updates the doomed overreacher from sorcerous caliph to Enlightenment anatomist.",
          },
        ],
      },
      {
        id: "hw-polidori-vampyre",
        title: "The Vampyre",
        author: "John Polidori",
        year: "1819",
        era: "hw-romantic-victorian",
        universalEra: "revolution-idealism",
        tradition: "body-monster",
        tagline: "Transforms the shambling folkloric revenant into Lord Ruthven—the seductive, predatory aristocrat.",
        summary:
          "Also born at Villa Diodati from Byron's fragment, Polidori's novella lifted the vampire out of peasant graves and placed it inside London drawing rooms, setting the template for Dracula.",
        repliesTo: [
          {
            id: "hw-folkloric-terrors",
            note: "Refashions Eastern European blood-drinking corpse lore into high-society predation.",
          },
          {
            id: "hw-lewis-monk",
            note: "Carries Gothic eroticized villainy into modern metropolitan manners.",
          },
        ],
      },
      {
        id: "hw-maturin-hogg",
        title: "Melmoth the Wanderer & Confessions of a Justified Sinner",
        author: "Charles Maturin & James Hogg",
        year: "1820–1824",
        era: "hw-romantic-victorian",
        universalEra: "revolution-idealism",
        tradition: "psychological-uncanny",
        tagline: "Fractures narration into unreliable manuscripts and doppelgängers haunted by Calvinist guilt.",
        summary:
          "Late Romantic masterpieces perfected nested framing and split-personality dread, leaving readers trapped inside the unreliable confessions of damned souls.",
        repliesTo: [
          {
            id: "hw-lewis-monk",
            note: "Deepens diabolical temptation into metaphysical despair and nested irony.",
          },
          {
            id: "hw-hoffmann-sandman",
            note: "Deploys the sinister double to destabilize moral and narrative certainty.",
          },
        ],
      },
      {
        id: "hw-poe-usher-heart",
        title: "The Fall of the House of Usher & The Tell-Tale Heart",
        author: "Edgar Allan Poe",
        year: "1839–1845",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "psychological-uncanny",
        tagline: "Demonstrates that 'terror is not of Germany, but of the soul'—forging the modern psychological horror tale.",
        summary:
          "Poe compressed Gothic sprawl into tight, unified prose poems of premature burial, decaying lineage, and unreliable first-person confessors—becoming Lovecraft's primary American ancestor.",
        repliesTo: [
          {
            id: "hw-hoffmann-sandman",
            note: "Distills Romantic uncanny madness into razor-sharp, unreliable first-person voices.",
          },
          {
            id: "hw-radcliffe-udolpho",
            note: "Inverts the Gothic castle into an externalization of a fracturing mind.",
          },
          {
            id: "hw-maturin-hogg",
            note: "Sharpens nested guilt and perverse impulse into compact short fiction.",
          },
        ],
      },
      {
        id: "hw-bronte-wuthering",
        title: "Wuthering Heights & Jane Eyre",
        author: "Emily Brontë & Charlotte Brontë",
        year: "1847",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "gothic-romance",
        tagline: "Naturalizes Gothic spectrality onto Yorkshire moors and locked Victorian attics.",
        summary:
          "The Brontës brought ghosts, Byronic cruelty, and imprisoned madness inside Victorian domestic architecture, reshaping female Gothic around class, passion, and confinement.",
        repliesTo: [
          {
            id: "hw-radcliffe-udolpho",
            note: "Moves Gothic peril from distant Catholic ruins to English estates and marriage.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Shares obsessive, claustrophobic intensity bound to a decaying ancestral house.",
          },
        ],
      },
      {
        id: "hw-le-fanu-carmilla",
        title: "Carmilla & In a Glass Darkly",
        author: "Sheridan Le Fanu",
        year: "1872",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "body-monster",
        tagline: "Pairs dreamy queer desire with predatory vampirism and pioneering occult-detective framing.",
        summary:
          "Le Fanu's novella gave vampire fiction its lush atmospheric dread, sapphic intimacy, and recurring supernatural tropes—directly inspiring Stoker's Dracula and M. R. James.",
        repliesTo: [
          {
            id: "hw-polidori-vampyre",
            note: "Shifts the aristocratic vampire from cold Byronic rake to hypnotic, intimate predator.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Adopts decadent seclusion and hallucinatory psychological unease.",
          },
        ],
      },
      {
        id: "hw-stevenson-jekyll-hyde",
        title: "Strange Case of Dr Jekyll and Mr Hyde",
        author: "Robert Louis Stevenson",
        year: "1886",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "psychological-uncanny",
        tagline: "Locates the monster inside bourgeois London—using chemical transformation to expose civilized repression.",
        summary:
          "Blending urban fog, degeneration theory, and epistolary detection, Stevenson turned the Gothic double into a visceral allegory of split identity.",
        repliesTo: [
          {
            id: "hw-shelley-frankenstein",
            note: "Replaces external laboratory creation with self-administered biochemical metamorphosis.",
          },
          {
            id: "hw-maturin-hogg",
            note: "Revisits the Scottish Calvinist double under modern evolutionary anxieties.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Builds urban mystery around suppressed perversity and dual consciousness.",
          },
        ],
      },
      {
        id: "hw-wilde-dorian-gray",
        title: "The Picture of Dorian Gray",
        author: "Oscar Wilde",
        year: "1890",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "gothic-romance",
        tagline: "Wedded fin-de-siècle Aestheticism to a Faustian portrait absorbing every moral and physical corruption.",
        summary:
          "Wilde turned the Gothic double into an art object—forcing his protagonist's eternal youth against a hidden, rotting canvas in London's decadent underworld.",
        repliesTo: [
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Externalizes the split between immaculate public persona and monstrous secret vice.",
          },
          {
            id: "hw-le-fanu-carmilla",
            note: "Infuses Victorian horror with lush Decadent sensuality and coded transgression.",
          },
        ],
      },
      {
        id: "hw-gilman-wallpaper",
        title: "The Yellow Wallpaper",
        author: "Charlotte Perkins Gilman",
        year: "1892",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "psychological-uncanny",
        tagline: "Turns the Victorian 'rest cure' nursery into a claustrophobic hallucination of patriarchal entrapment.",
        summary:
          "Gilman's unreliable diary-narrative transforms domestic wallpaper patterns into creeping imprisonment, uniting feminist critique with pure psychological horror.",
        repliesTo: [
          {
            id: "hw-bronte-wuthering",
            note: "Subverts the 'madwoman in the attic' by narrating directly from inside the locked room.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Uses obsessive sensory fixation and unreliable diary cadence to chart breakdown.",
          },
        ],
      },
      {
        id: "hw-stoker-dracula",
        title: "Dracula",
        author: "Bram Stoker",
        year: "1897",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "body-monster",
        tagline: "Pits ancient feudal bloodlust against phonographs, typewriters, blood transfusions, and imperial modernity.",
        summary:
          "Stoker's epistolary collage synthesized vampire folklore, Victorian invasion fear, and modern communication technologies—creating horror's most durable mythic antagonist.",
        repliesTo: [
          {
            id: "hw-le-fanu-carmilla",
            note: "Scales Le Fanu's intimate vampire haunting into a global contagion narrative.",
          },
          {
            id: "hw-polidori-vampyre",
            note: "Synthesizes the aristocratic predator with savage Eastern European folklore.",
          },
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Shares late-Victorian dread of atavistic regression beneath London's gaslight.",
          },
        ],
      },
      {
        id: "hw-james-turn-screw",
        title: "The Turn of the Screw",
        author: "Henry James",
        year: "1898",
        era: "hw-romantic-victorian",
        universalEra: "radical-19c",
        tradition: "psychological-uncanny",
        tagline: "Makes undecidability the horror itself—refusing to confirm whether the ghosts are real or projections.",
        summary:
          "James's Bly Manor novella perfected the ambiguous ghost story: every clue simultaneously supports literal spectral possession and the governess's repressed hysteria.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Refines unreliable first-person dread without overt melodrama.",
          },
          {
            id: "hw-gilman-wallpaper",
            note: "Explores isolated female perception under Victorian surveillance and repression.",
          },
          {
            id: "hw-le-fanu-carmilla",
            note: "Adopts subtle spectral corruption threatening innocent wards on an isolated estate.",
          },
        ],
      },

      // === ERA 3: DECADENCE, GHOST STORIES & THE LOVECRAFTIAN WEIRD (12) ===
      {
        id: "hw-machen-pan",
        title: "The Great God Pan & The White People",
        author: "Arthur Machen",
        year: "1894–1904",
        era: "hw-weird-lovecraft",
        universalEra: "radical-19c",
        tradition: "cosmic-weird",
        tagline: "Lifts the veil on a pagan, indifferent cosmos where ancient terror lurks behind ordinary Welsh hills and London streets.",
        summary:
          "Machen bridged Decadent horror and the modern Weird, portraying evil not as broken morality but as traumatic contact with primordial reality beyond human comprehension.",
        repliesTo: [
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Shifts urban fin-de-siècle horror from moral duality to archaic pagan intrusion.",
          },
          {
            id: "hw-wilde-dorian-gray",
            note: "Carries Decadent dread of unspeakable corruption into occult mysticism.",
          },
        ],
      },
      {
        id: "hw-chambers-king-yellow",
        title: "The King in Yellow",
        author: "Robert W. Chambers",
        year: "1895",
        era: "hw-weird-lovecraft",
        universalEra: "radical-19c",
        tradition: "cosmic-weird",
        tagline: "Invents the contagious forbidden text—a play whose second act drives every reader irrevocably mad.",
        summary:
          "Chambers's linked stories around Carcosa, Hastur, and the Yellow Sign created a shimmering, decadent mythology of reality-warping art that deeply shaped Lovecraft and Ligotti.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Updates Poe's fevered melancholy with decadent Paris bohemianism and alien astronomy.",
          },
          {
            id: "hw-wilde-dorian-gray",
            note: "Weaponizes the fatal aesthetic artwork into a contagious printed play.",
          },
        ],
      },
      {
        id: "hw-wells-moreau",
        title: "The Island of Doctor Moreau",
        author: "H. G. Wells",
        year: "1896",
        era: "hw-weird-lovecraft",
        universalEra: "radical-19c",
        tradition: "body-monster",
        tagline: "Turns Darwinian evolution and vivisection into surgical body horror on an isolated island.",
        summary:
          "Wells stripped Frankenstein of Romantic sympathy, showing a cold scientist carving beasts into suffering caricatures of humanity—prefiguring modern biopunk and body horror.",
        repliesTo: [
          {
            id: "hw-shelley-frankenstein",
            note: "Reimagines biological creation through post-Darwinian evolutionary terror.",
          },
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Literalizes the beast within through surgical mutilation rather than potion.",
          },
        ],
      },
      {
        id: "hw-mr-james-ghosts",
        title: "Ghost Stories of an Antiquary",
        author: "M. R. James",
        year: "1904",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "folk-occult",
        tagline: "Reinvented the English ghost story around scholarly curiosity, cursed artifacts, and tactile, malicious entities.",
        summary:
          "A Cambridge medievalist, James replaced sentimental Victorian specters with dryly realistic academics who dig up whistles, crowns, or manuscripts that summon relentless vengeance.",
        repliesTo: [
          {
            id: "hw-le-fanu-carmilla",
            note: "Acknowledged Le Fanu as master of understated, cumulative dread.",
          },
          {
            id: "hw-james-turn-screw",
            note: "Counters Jamesian ambiguity with physical, terrifyingly concrete apparitions.",
          },
        ],
      },
      {
        id: "hw-blackwood-willows",
        title: "The Willows & The Wendigo",
        author: "Algernon Blackwood",
        year: "1907–1910",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Finds cosmic awe and terror in vast wildernesses where ancient elemental forces treat humans as trespassers.",
        summary:
          "Lovecraft called 'The Willows' the finest weird tale ever written: two canoeists stranded on a Danube sandbar sense vast, geometric entities pressing in from another dimension.",
        repliesTo: [
          {
            id: "hw-machen-pan",
            note: "Moves cosmic awe out of decadent cities into untamed rivers and northern forests.",
          },
          {
            id: "hw-folkloric-terrors",
            note: "Reinterprets Indigenous and wilderness spirit lore as encounters with vast nature.",
          },
        ],
      },
      {
        id: "hw-hodgson-borderland",
        title: "The House on the Borderland & The Night Land",
        author: "William Hope Hodgson",
        year: "1908–1912",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Shatters human timescales—propelling a haunted Irish house across dead suns and cosmic abysses.",
        summary:
          "Hodgson fused haunted-house siege horror with deep-time astrophysics and dying-earth epic, expanding weird fiction's canvas to the heat death of the universe.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Ties an isolated, besieged house to cosmic collapse.",
          },
          {
            id: "hw-wells-moreau",
            note: "Extends evolutionary and astronomical deep-time dread into cosmic horror.",
          },
          {
            id: "hw-chambers-king-yellow",
            note: "Shares bleak visions of alien stars and humanity's cosmic insignificance.",
          },
        ],
      },
      {
        id: "hw-kafka-metamorphosis",
        title: "The Metamorphosis & In the Penal Colony",
        author: "Franz Kafka",
        year: "1915–1919",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "psychological-uncanny",
        tagline: "Presents monstrous transformation and bureaucratic torture with matter-of-fact, inescapable absurdity.",
        summary:
          "Kafka turned horror inside out by eliminating Gothic atmosphere: Gregor Samsa's waking as a vermin is treated as an awkward domestic and financial inconvenience.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Shares suffocating domestic entrapment without Romantic explanation.",
          },
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Replaces Victorian moral duality with alienated bodily transformation.",
          },
        ],
      },
      {
        id: "hw-freud-uncanny",
        title: "The Uncanny (Das Unheimliche)",
        author: "Sigmund Freud",
        year: "1919",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "psychological-uncanny",
        tagline: "Defines horror's core trigger as the return of the repressed—the familiar (heimlich) suddenly turned alien.",
        summary:
          "Reading Hoffmann's 'The Sandman,' Freud theorized doubles, involuntary repetition, and animated dolls as psychic shocks where buried anxieties breach conscious control.",
        repliesTo: [
          {
            id: "hw-hoffmann-sandman",
            note: "Analyzes Olympia and Coppelius as the canonical blueprint of uncanny dread.",
          },
          {
            id: "hw-james-turn-screw",
            note: "Echoes the turn-of-the-century shift from external ghosts to repressed interiority.",
          },
        ],
      },
      {
        id: "hw-lovecraft-cosmicism",
        title: "The Call of Cthulhu, At the Mountains of Madness & Supernatural Horror in Literature",
        author: "H. P. Lovecraft",
        year: "1926–1936",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Synthesizes the Weird into cosmic indifferentism—where humanity is a brief flicker before vast alien entities.",
        summary:
          "Standing at the center of modern horror, Lovecraft forged the Cthulhu Mythos and the genre's foundational manifesto, uniting antiquarian dread, pseudo-documentary framing, forbidden grimoires, and post-Einsteinian insignificance.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Inherits Poe's unified atmospheric dread and obsessive narrators.",
          },
          {
            id: "hw-machen-pan",
            note: "Adopts Machen's hidden primordial horrors lurking beneath modern geography.",
          },
          {
            id: "hw-chambers-king-yellow",
            note: "Adapts Chambers's forbidden-book motif into the Necronomicon.",
          },
          {
            id: "hw-blackwood-willows",
            note: "Embraces Blackwood's awe before vast, non-human dimensional forces.",
          },
          {
            id: "hw-hodgson-borderland",
            note: "Extends Hodgson's deep-time cosmic abysses into Antarctic and oceanic antiquity.",
          },
          {
            id: "hw-mr-james-ghosts",
            note: "Borrows James's antiquarian realism to ground alien cults in scholarly citations.",
          },
        ],
      },
      {
        id: "hw-weird-tales-circle",
        title: "Weird Tales, Hyperborea & Sword-and-Sorcery Horror",
        author: "Clark Ashton Smith & Robert E. Howard",
        year: "1923–1936",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Cross-pollinates Lovecraft's Mythos across pulp magazines—from Smith's decadent dying earths to Howard's fierce savagery.",
        summary:
          "Through the Lovecraft Circle in Weird Tales, Smith's baroque necromancy and Howard's Conan and Solomon Kane turned cosmic horror into a shared pulp universe.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Expands the Cthulhu Mythos with shared deities, grimoires, and dark fantasy.",
          },
          {
            id: "hw-chambers-king-yellow",
            note: "Revives decadent, jeweled prose for cosmic decay in Zothique and Hyperborea.",
          },
        ],
      },
      {
        id: "hw-german-universal-gothic",
        title: "The Cabinet of Dr. Caligari, Nosferatu & Universal Gothic",
        author: "Robert Wiene, F. W. Murnau & James Whale",
        year: "1920–1935",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "screen-digital",
        tagline: "Translates literary Gothic into chiaroscuro cinema—giving the world Count Orlok, Lugosi's Dracula, and Karloff's Creature.",
        summary:
          "German Expressionism's jagged shadows migrated to Hollywood's Universal lot, forging the visual iconography of horror cinema across Dracula, Frankenstein, and The Bride of Frankenstein.",
        repliesTo: [
          {
            id: "hw-shelley-frankenstein",
            note: "Defines Frankenstein's cinematic silhouette and tragic monster pathos for a century.",
          },
          {
            id: "hw-stoker-dracula",
            note: "Splits into Murnau's plague-rat Nosferatu and Browning/Lugosi's caped aristocrat.",
          },
          {
            id: "hw-hoffmann-sandman",
            note: "Brings German Romantic somnambulism and madness onto Expressionist screens.",
          },
        ],
      },
      {
        id: "hw-val-lewton-rko",
        title: "Cat People & I Walked with a Zombie (The Lewton Cycle)",
        author: "Val Lewton & Jacques Tourneur",
        year: "1942–1946",
        era: "hw-weird-lovecraft",
        universalEra: "twentieth-century",
        tradition: "screen-digital",
        tagline: "Replaces rubber-mask monsters with shadows, sound design, and the 'Lewton Bus'—making the unseen terrifying.",
        summary:
          "Working on micro-budgets at RKO during WWII, Lewton pioneered modern psychological cinema horror by letting ambiguity, shadow, and psychological repression do the haunting.",
        repliesTo: [
          {
            id: "hw-german-universal-gothic",
            note: "Rejects Universal's literal monster spectacle for suggestive, poetic shadow.",
          },
          {
            id: "hw-freud-uncanny",
            note: "Dramatizes sexual repression, trauma, and uncanny dread in modern New York.",
          },
          {
            id: "hw-james-turn-screw",
            note: "Preserves narrative ambiguity over whether monsters are supernatural or psychic.",
          },
        ],
      },

      // === ERA 4: SUBURBAN DREAD, PSYCHOLOGICAL HORROR & PAPERBACK BOOM (12) ===
      {
        id: "hw-matheson-legend",
        title: "I Am Legend",
        author: "Richard Matheson",
        year: "1954",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "body-monster",
        tagline: "Reimagines vampirism as a bacterial pandemic—and reveals the lone human survivor as the new society's monster.",
        summary:
          "Matheson dragged horror out of mist-shrouded Transylvania into postwar tract housing, marrying scientific plague logic with an unforgettable twist on monsterhood that birthed the zombie film.",
        repliesTo: [
          {
            id: "hw-stoker-dracula",
            note: "Rationalizes vampire lore into microbiology and suburban siege warfare.",
          },
          {
            id: "hw-wells-moreau",
            note: "Applies clinical biological realism to monster mythology.",
          },
        ],
      },
      {
        id: "hw-jackson-hill-house",
        title: "The Haunting of Hill House",
        author: "Shirley Jackson",
        year: "1959",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "psychological-uncanny",
        tagline: "Builds a 'not sane' house whose crooked angles seduce and swallow lonely Eleanor Vance.",
        summary:
          "Jackson elevated the haunted-house novel into modernist psychological art, fusing architectural wrongness with queer longing, isolation, and existential dread.",
        repliesTo: [
          {
            id: "hw-james-turn-screw",
            note: "Refines Jamesian ambiguity so the house and Eleanor's mind mirror each other.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Updates the sentient, diseased House of Usher for mid-century alienation.",
          },
          {
            id: "hw-gilman-wallpaper",
            note: "Extends domestic entrapment into an architecture that claims its victim's identity.",
          },
        ],
      },
      {
        id: "hw-bloch-hitchcock-psycho",
        title: "Psycho (Novel & Film)",
        author: "Robert Bloch & Alfred Hitchcock",
        year: "1959–1960",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "psychological-uncanny",
        tagline: "Kills its protagonist at the forty-minute mark—proving the monster lives next door in a roadside motel.",
        summary:
          "Inspired by Ed Gein and mentored early by Lovecraft, Bloch and Hitchcock relocated American horror from European castles to mundane highways, birth-mother psychosis, and slasher violence.",
        repliesTo: [
          {
            id: "hw-stevenson-jekyll-hyde",
            note: "Transfers the split personality from Victorian chemistry to dissociated modern trauma.",
          },
          {
            id: "hw-freud-uncanny",
            note: "Grounds Norman Bates's split psyche in Oedipal fixation and repression.",
          },
          {
            id: "hw-val-lewton-rko",
            note: "Builds Hitchcockian shock and shadow out of Lewton's psychological restraint.",
          },
        ],
      },
      {
        id: "hw-aickman-strange",
        title: "Dark Entries & Cold Hand in Mine (The Strange Story)",
        author: "Robert Aickman",
        year: "1964–1975",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Crafts 'strange stories' that obey dream logic and refuse every comforting explanation or moral.",
        summary:
          "Aickman pioneered quiet, unresolvable postwar weird fiction where ordinary seaside hotels, trains, and dinner parties quietly tilt into ontological dread.",
        repliesTo: [
          {
            id: "hw-mr-james-ghosts",
            note: "Strips away James's antiquarian rules and neat vengeance to leave pure enigma.",
          },
          {
            id: "hw-kafka-metamorphosis",
            note: "Pairs everyday English politeness with surreal, inescapable dream logic.",
          },
          {
            id: "hw-freud-uncanny",
            note: "Turns uncanny repetition and erotic unease into literary form.",
          },
        ],
      },
      {
        id: "hw-levin-rosemary",
        title: "Rosemary's Baby",
        author: "Ira Levin",
        year: "1967",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "folk-occult",
        tagline: "Places a satanic coven inside a chic Manhattan apartment building—weaponizing pregnancy and gaslighting.",
        summary:
          "Levin (and Roman Polanski's 1968 film) proved occult horror worked best in bright contemporary apartments, launching the 1970s demonic blockbuster cycle.",
        repliesTo: [
          {
            id: "hw-jackson-hill-house",
            note: "Moves female isolation and sinister architecture into urban domesticity.",
          },
          {
            id: "hw-malleus-witchcraft",
            note: "Transplants covens and diabolical pacts into modern Manhattan ambition.",
          },
        ],
      },
      {
        id: "hw-romero-dead",
        title: "Night of the Living Dead & Dawn of the Dead",
        author: "George A. Romero",
        year: "1968–1978",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "body-monster",
        tagline: "Invents the flesh-eating modern zombie—turning the apocalypse into razor-sharp critique of race and consumerism.",
        summary:
          "Romero's independent guerrilla films broke censorship taboos and redefined undead horror as relentless social satire, where human selfishness proves deadlier than the ghouls outside.",
        repliesTo: [
          {
            id: "hw-matheson-legend",
            note: "Explicitly adapts Matheson's besieged-house apocalypse into flesh-eating ghouls.",
          },
          {
            id: "hw-german-universal-gothic",
            note: "Shatters classic Hollywood studio monster decorum with raw, visceral gore.",
          },
        ],
      },
      {
        id: "hw-umezu-drift",
        title: "The Drifting Classroom & Japanese Horror Manga",
        author: "Kazuo Umezu",
        year: "1972–1974",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "screen-digital",
        tagline: "Hurls an entire elementary school into a desolate future wasteland—forging the visual language of Japanese horror manga.",
        summary:
          "Umezu pioneered bug-eyed panic, surreal mutation, and relentless childhood terror in manga, directly inspiring Junji Ito and modern Japanese horror.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Plunges ordinary schoolkids into vast, alien, indifferent temporal abysses.",
          },
          {
            id: "hw-kafka-metamorphosis",
            note: "Renders social breakdown and bodily horror in stark, pitiless absurdity.",
          },
        ],
      },
      {
        id: "hw-blatty-exorcist",
        title: "The Exorcist",
        author: "William Peter Blatty & William Friedkin",
        year: "1971–1973",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "folk-occult",
        tagline: "Confronts secular psychiatry and Catholic doubt with visceral demonic possession in a Georgetown bedroom.",
        summary:
          "Blending procedural realism, medical futility, and shocking profanity, The Exorcist turned religious horror into a cultural earthquake and paperback juggernaut.",
        repliesTo: [
          {
            id: "hw-malleus-witchcraft",
            note: "Restages early modern demonology and ritual exorcism inside 1970s secular medicine.",
          },
          {
            id: "hw-levin-rosemary",
            note: "Escalates Levin's contemporary urban devil into full-blown bodily possession.",
          },
        ],
      },
      {
        id: "hw-folk-horror-trinity",
        title: "Witchfinder General, Blood on Satan's Claw & The Wicker Man",
        author: "Michael Reeves, Piers Haggard & Robin Hardy",
        year: "1968–1973",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "folk-occult",
        tagline: "Finds terror in sunlit British fields—where pagan memory and rural isolation swallow modern rationalists.",
        summary:
          "The 'unholy trinity' of British folk horror turned picturesque countryside into hostile ritual ground, culminating in Sergeant Howie's sunlit sacrifice on Summerisle.",
        repliesTo: [
          {
            id: "hw-machen-pan",
            note: "Realizes Machen's dread of surviving pagan cults beneath modern British soil.",
          },
          {
            id: "hw-mr-james-ghosts",
            note: "Adapts the meddling outsider confronting ancient rural forces into cinema.",
          },
          {
            id: "hw-levin-rosemary",
            note: "Moves the organized modern cult from New York apartments to rural islands.",
          },
        ],
      },
      {
        id: "hw-argento-giallo",
        title: "Suspiria & Italian Giallo Horror",
        author: "Mario Bava & Dario Argento",
        year: "1963–1977",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "screen-digital",
        tagline: "Turns murder and witchcraft into operatic, Technicolor nightmares of black-gloved killers and fevered geometry.",
        summary:
          "Bava and Argento transformed mystery-thrillers and fairy-tale witchcraft into sensory assaults of primary-colored lighting, Goblin synth scores, and baroque choreography.",
        repliesTo: [
          {
            id: "hw-bloch-hitchcock-psycho",
            note: "Amplifies Psycho's set-piece stalker violence into stylized color and sound.",
          },
          {
            id: "hw-german-universal-gothic",
            note: "Reinvents Expressionist shadow through hyper-saturated Technicolor architecture.",
          },
        ],
      },
      {
        id: "hw-king-shining-it",
        title: "The Shining & It",
        author: "Stephen King",
        year: "1977–1986",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "psychological-uncanny",
        tagline: "Grounds cosmic evil and haunted hotels in blue-collar American vernacular, addiction, and childhood trauma.",
        summary:
          "King made horror America's dominant popular literature—channeling Jackson's Overlook-like isolation and Lovecraft's ancient cosmic spiders through empathetic small-town realism.",
        repliesTo: [
          {
            id: "hw-jackson-hill-house",
            note: "Explicitly builds the Overlook Hotel on Hill House's haunted architectural psyche.",
          },
          {
            id: "hw-lovecraft-cosmicism",
            note: "Translates Lovecraft's ancient outer gods into Pennywise and Derry's cycles.",
          },
          {
            id: "hw-matheson-legend",
            note: "Adopts Matheson's crisp, relatable American prose for everyday people under siege.",
          },
        ],
      },
      {
        id: "hw-rice-vampire",
        title: "Interview with the Vampire",
        author: "Anne Rice",
        year: "1976",
        era: "hw-postwar-modern-boom",
        universalEra: "twentieth-century",
        tradition: "gothic-romance",
        tagline: "Hands the microphone to the vampire himself—transforming undead hunters into tragic, queer, philosophical immortals.",
        summary:
          "Rice shifted Gothic horror's point of view from vampire slayers to Louis and Lestat, launching lush, melancholic paranormal romance and modern urban fantasy.",
        repliesTo: [
          {
            id: "hw-le-fanu-carmilla",
            note: "Revives Carmilla's sensuous, tragic queer intimacy from inside the vampire's perspective.",
          },
          {
            id: "hw-stoker-dracula",
            note: "Inverts Stoker's alien monster into a self-narrating, guilt-ridden subject.",
          },
        ],
      },

      // === ERA 5: BODY HORROR, SPLATTERPUNK & THE J-HORROR WAVE (10) ===
      {
        id: "hw-carpenter-thing",
        title: "Halloween, The Thing & In the Mouth of Madness",
        author: "John Carpenter",
        year: "1978–1994",
        era: "hw-body-splatter-jhorror",
        universalEra: "twentieth-century",
        tradition: "cosmic-weird",
        tagline: "Unites minimalist dread, shapeless Antarctic mimicry, and Lovecraftian apocalyptic metafiction.",
        summary:
          "Carpenter perfected both the modern slasher and cinematic cosmic horror: 'The Thing' turns paranoia and cellular assimilation into practical-effects perfection.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Adapts Antarctic cosmic paranoia and Lovecraft's contagious fiction directly to film.",
          },
          {
            id: "hw-bloch-hitchcock-psycho",
            note: "Extends Psycho's suburban stalker lineage in Halloween.",
          },
          {
            id: "hw-val-lewton-rko",
            note: "Uses wide-frame emptiness and dread of the off-screen in low-budget cinema.",
          },
        ],
      },
      {
        id: "hw-cronenberg-body",
        title: "Videodrome, The Fly & Body Horror",
        author: "David Cronenberg",
        year: "1983–1986",
        era: "hw-body-splatter-jhorror",
        universalEra: "twentieth-century",
        tradition: "body-monster",
        tagline: "Proclaims 'Long live the new flesh'—fusing media contagion, disease, and insect mutation into philosophical body horror.",
        summary:
          "Cronenberg made human biology itself the haunted house, charting how television signals, genetics, and technology rewrite flesh from within.",
        repliesTo: [
          {
            id: "hw-shelley-frankenstein",
            note: "Updates tragic scientific hubris into clinical, visceral cellular mutation.",
          },
          {
            id: "hw-wells-moreau",
            note: "Carries surgical and evolutionary transgression into electronic and genetic eras.",
          },
          {
            id: "hw-kafka-metamorphosis",
            note: "Reimagines Brundlefly as a clinical, tragic literalization of Gregor Samsa.",
          },
        ],
      },
      {
        id: "hw-barker-books-blood",
        title: "Books of Blood & The Hellbound Heart",
        author: "Clive Barker",
        year: "1984–1986",
        era: "hw-body-splatter-jhorror",
        universalEra: "twentieth-century",
        tradition: "body-monster",
        tagline: "Celebrates ecstatic flesh, queer transgression, and Cenobite puzzle-boxes—recharging British horror as 'dark fantastique.'",
        summary:
          "Barker shattered polite British ghost-story decorum with lyrical, explicit visions where pain, desire, and cosmic transformation collapse into one another.",
        repliesTo: [
          {
            id: "hw-lewis-monk",
            note: "Revives transgressive Gothic eroticism and bodily shock without moral apology.",
          },
          {
            id: "hw-lovecraft-cosmicism",
            note: "Replaces Lovecraft's asexual revulsion with ecstatic, sensory cosmic thresholds.",
          },
          {
            id: "hw-cronenberg-body",
            note: "Shares 1980s fascination with mutating flesh as metaphysical revelation.",
          },
        ],
      },
      {
        id: "hw-morrison-beloved",
        title: "Beloved",
        author: "Toni Morrison",
        year: "1987",
        era: "hw-body-splatter-jhorror",
        universalEra: "twentieth-century",
        tradition: "gothic-romance",
        tagline: "Makes the literal ghost of slavery haunt 124 Bluestone Road—transforming the haunted-house novel into historical reckoning.",
        summary:
          "Morrison's Pulitzer-winning novel proved the Gothic ghost is never merely private or escapist: Beloved embodies generational trauma that demands to be named and confronted.",
        repliesTo: [
          {
            id: "hw-jackson-hill-house",
            note: "Turns the living, spiteful haunted house into a vessel of collective historical memory.",
          },
          {
            id: "hw-poe-usher-heart",
            note: "Reclaims American Gothic's buried guilt around race, house, and lineage.",
          },
        ],
      },
      {
        id: "hw-ligotti-conspiracy",
        title: "Songs of a Dead Dreamer & The Conspiracy Against the Human Race",
        author: "Thomas Ligotti",
        year: "1985–2010",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "cosmic-weird",
        tagline: "Pushes cosmic horror into bleak philosophical antinatalism—viewing human consciousness itself as a puppet nightmare.",
        summary:
          "In stories of decaying company towns and mannequins, and in his non-fiction manifesto, Ligotti fused Lovecraftian cosmicism with Schopenhauerian pessimism.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Radicalizes Lovecraft's cosmic indifferentism into consciousness-as-horror.",
          },
          {
            id: "hw-kafka-metamorphosis",
            note: "Steeps bleak office and factory settings in inescapable corporate surrealism.",
          },
          {
            id: "hw-aickman-strange",
            note: "Adopts elliptical, dreamlike prose where plot dissolves into metaphysical dread.",
          },
        ],
      },
      {
        id: "hw-suzuki-ring",
        title: "Ring (Novel & Film)",
        author: "Koji Suzuki & Hideo Nakata",
        year: "1991–1998",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Turns VHS tapes and television screens into viral curse vectors—igniting the global J-Horror wave.",
        summary:
          "Merging traditional Japanese onryō vengeful-spirit folklore with modern telecommunications and scientific investigation, Sadako's crawl through the screen defined turn-of-the-millennium dread.",
        repliesTo: [
          {
            id: "hw-mr-james-ghosts",
            note: "Updates the cursed-object investigation into journalists decoding a haunted videotape.",
          },
          {
            id: "hw-cronenberg-body",
            note: "Echoes Videodrome's dread of television signals infecting reality.",
          },
          {
            id: "hw-umezu-drift",
            note: "Carries Japanese visual horror's stark dread into contemporary media.",
          },
        ],
      },
      {
        id: "hw-ito-uzumaki",
        title: "Uzumaki & Tomie",
        author: "Junji Ito",
        year: "1987–1999",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "cosmic-weird",
        tagline: "Infects an entire coastal town with the geometry of the spiral—marrying deadpan comedy with hyper-detailed Lovecraftian body horror.",
        summary:
          "Ito turned abstract shapes, holes in cliffs, and immortal doppelgängers into inescapable cosmic obsessions rendered in immaculate black-and-white linework.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Embodies cosmic horror through incomprehensible geometric forces consuming a town.",
          },
          {
            id: "hw-umezu-drift",
            note: "Directly inherits Umezu's horror-manga pacing, wide-eyed shock, and domestic collapse.",
          },
          {
            id: "hw-cronenberg-body",
            note: "Pushes anatomical twisting and biological mutation to surreal graphic extremes.",
          },
        ],
      },
      {
        id: "hw-silent-hill-2",
        title: "Silent Hill 2",
        author: "Team Silent (Masashi Tsuboyama & Akira Yamaoka)",
        year: "2001",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Turns fog-choked video-game space into an interactive purgatory sculpted by repressed guilt.",
        summary:
          "Rejecting campy action-horror, Silent Hill 2 transformed fixed cameras, industrial noise, and rusty Otherworld architecture into an intimate, devastating psychological labyrinth.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Grounds the town's ancient cultic geography in eldritch reality distortion.",
          },
          {
            id: "hw-jackson-hill-house",
            note: "Makes the foggy town and hotel an active mirror of James Sunderland's psyche.",
          },
          {
            id: "hw-freud-uncanny",
            note: "Externalizes repressed trauma and desire into uncanny, distorted monsters.",
          },
          {
            id: "hw-carpenter-thing",
            note: "Draws on American small-town isolation and industrial dread.",
          },
        ],
      },
      {
        id: "hw-danielewski-leaves",
        title: "House of Leaves",
        author: "Mark Z. Danielewski",
        year: "2000",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "psychological-uncanny",
        tagline: "Builds a labyrinth inside the book's own typography—an impossible house bigger on the inside than the outside.",
        summary:
          "Framed as layered academic footnotes on a nonexistent documentary, Danielewski's ergodic novel turns the physical page into a claustrophobic spatial nightmare.",
        repliesTo: [
          {
            id: "hw-poe-usher-heart",
            note: "Refracts the unstable House of Usher through postmodern footnotes and madness.",
          },
          {
            id: "hw-jackson-hill-house",
            note: "Literalizes Hill House's impossible, hostile interior angles.",
          },
          {
            id: "hw-lovecraft-cosmicism",
            note: "Adapts Lovecraft's pseudo-academic framing and non-Euclidean spatial dread.",
          },
        ],
      },
      {
        id: "hw-myrick-found-footage",
        title: "The Blair Witch Project & Found-Footage Horror",
        author: "Daniel Myrick & Eduardo Sánchez",
        year: "1999",
        era: "hw-body-splatter-jhorror",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Uses shaky camcorders and viral internet mythmaking to collapse the boundary between documentary and nightmare.",
        summary:
          "Showing nothing more terrifying than stick figures, screams in the dark, and a figure facing a basement wall, Blair Witch inaugurated the 21st-century found-footage boom.",
        repliesTo: [
          {
            id: "hw-folk-horror-trinity",
            note: "Transplants rural witch-cult dread into contemporary American woods.",
          },
          {
            id: "hw-romero-dead",
            note: "Embraces DIY independent production and documentary immediacy.",
          },
          {
            id: "hw-suzuki-ring",
            note: "Shares late-1990s fascination with cursed, indexical video recordings.",
          },
        ],
      },

      // === ERA 6: NEW WEIRD, ANALOG DREAD & POST-HORROR (8) ===
      {
        id: "hw-mieville-bas-lag",
        title: "Perdido Street Station & The New Weird",
        author: "China Miéville",
        year: "2000",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "cosmic-weird",
        tagline: "Fuses pulp weirdness, urban political radicalism, and grotesque surrealist monsters in sprawling New Crobuzon.",
        summary:
          "Miéville spearheaded the New Weird movement, reclaiming Lovecraft's awe at the monstrous 'tentacular' while dismantling his reactionary politics and nostalgic pastoralism.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Reclaims Lovecraftian cosmic strangeness and Slake-moths while rejecting his racial fears.",
          },
          {
            id: "hw-barker-books-blood",
            note: "Inherits Barker's tactile, exuberant urban grotesquerie.",
          },
          {
            id: "hw-weird-tales-circle",
            note: "Channels Weird Tales worldbuilding into politically charged urban fantasy-horror.",
          },
        ],
      },
      {
        id: "hw-korean-horror",
        title: "A Tale of Two Sisters & Train to Busan",
        author: "Kim Jee-woon & Yeon Sang-ho",
        year: "2003 / 2016",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "A folk tale of a wicked stepmother becomes a study of guilt, and a zombie outbreak becomes a test of who helps whom.",
        summary: "Kim's film reworks the Joseon ghost story of Rose and Lotus and was remade in Hollywood. Yeon's train film was the first big Korean zombie success and was seen as an answer to the failures of the state in the Sewol ferry disaster.",
        repliesTo: [
          {
            id: "hw-suzuki-ring",
            kind: "parallel",
            note: "Appeared in the wave of Asian ghost films opened by Ring and shares its long-haired female ghost.",
            cross: false
          },
          {
            id: "hw-romero-dead",
            note: "Train to Busan keeps Romero's use of zombies to show how the living treat each other.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The Korean folk tale Janghwa Hongryeon jeon"
        ]
      },
      {
        id: "hw-vandermeer-southern-reach",
        title: "Annihilation & The Southern Reach Trilogy",
        author: "Jeff VanderMeer",
        year: "2014",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "cosmic-weird",
        tagline: "Transforms Area X into an ecological Weird—an alien biosphere mutating human language, bodies, and ecosystems.",
        summary:
          "VanderMeer updated cosmic horror for the Anthropocene: rather than tentacled gods from space, Area X confronts scientists with radical, mesmerizing ecological unknowability.",
        repliesTo: [
          {
            id: "hw-blackwood-willows",
            note: "Modernizes Blackwood's sentient wilderness into ecological, evolutionary mutation.",
          },
          {
            id: "hw-lovecraft-cosmicism",
            note: "Recasts 'The Colour Out of Space' through climate anxiety and biological uncanny.",
          },
          {
            id: "hw-mieville-bas-lag",
            note: "Advances the New Weird away from Tolkienian fantasy toward ecological dread.",
          },
        ],
      },
      {
        id: "hw-bloodborne-cosmic",
        title: "Bloodborne",
        author: "Hidetaka Miyazaki & FromSoftware",
        year: "2015",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Lures players into a Victorian werewolf hunt—only to pull back the curtain on eldritch Great Ones and cosmic insight.",
        summary:
          "Bloodborne stages horror's entire historical arc in one game: players begin fighting Stoker-like beasts in gothic Yharnam before discovering Lovecraftian gods hiding in plain sight.",
        repliesTo: [
          {
            id: "hw-stoker-dracula",
            note: "Constructs its opening acts around Victorian Gothic, blood contagion, and beast hunts.",
          },
          {
            id: "hw-lovecraft-cosmicism",
            note: "Reveals Great Ones, dreamlands, and madness-inducing 'Insight' as its true core.",
          },
          {
            id: "hw-silent-hill-2",
            note: "Uses interactive environmental storytelling and sound to make dread playable.",
          },
        ],
      },
      {
        id: "hw-creepypasta-scp-backrooms",
        title: "Creepypasta, The SCP Foundation & The Backrooms",
        author: "Collaborative Internet Folklore",
        year: "2007–2019",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Turns wikis, imageboards, and liminal-space photos into crowd-sourced cosmic containment archives.",
        summary:
          "Digital-native horror replaced the lone author with communal mythmaking: the SCP Foundation's clinical redactions and the Backrooms' endless yellow office carpets weaponized bureaucratic banality.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Reinvents the shared Cthulhu Mythos as open-source wiki anomalies and containment logs.",
          },
          {
            id: "hw-danielewski-leaves",
            note: "Extends impossible architectural spaces and pseudo-documentary apparatus online.",
          },
          {
            id: "hw-myrick-found-footage",
            note: "Uses viral 'is this real?' internet framing to blur fiction and rumor.",
          },
        ],
      },
      {
        id: "hw-analog-horror",
        title: "Marble Hornets, Local 58 & The Mandela Catalogue (Analog Horror)",
        author: "Kris Straub, Alex Kister & Digital Creators",
        year: "2009–2023",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "screen-digital",
        tagline: "Hijacks VHS tracking noise, emergency broadcast chimes, and instructional tapes to stage uncanny digital invasions.",
        summary:
          "Growing out of Slender Man web series into YouTube micro-cinema, analog horror weaponizes nostalgic 1980s–90s public-access media against viewers.",
        repliesTo: [
          {
            id: "hw-suzuki-ring",
            note: "Inherits cursed-VHS dread and weaponized broadcast iconography.",
          },
          {
            id: "hw-creepypasta-scp-backrooms",
            note: "Translates collaborative internet creepypasta myths into fake archival video.",
          },
          {
            id: "hw-carpenter-thing",
            note: "Draws on doppelgänger paranoia, synth minimalism, and analog-era dread.",
          },
        ],
      },
      {
        id: "hw-fisher-thacker",
        title: "The Weird and the Eerie & In the Dust of This Planet",
        author: "Mark Fisher & Eugene Thacker",
        year: "2011–2016",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "cosmic-weird",
        tagline: "Theorizes horror as philosophy of the 'world-without-us'—distinguishing Freud's uncanny from the outside-facing Weird.",
        summary:
          "Fisher and Thacker placed Lovecraft, Ligotti, and occult horror at the center of 21st-century critical theory, arguing that the Weird confronts us with what exceeds human categories.",
        repliesTo: [
          {
            id: "hw-lovecraft-cosmicism",
            note: "Uses Lovecraft as the prime case study for an ontology of the outside.",
          },
          {
            id: "hw-freud-uncanny",
            note: "Contrasts Freud's inward-facing uncanny with the Weird's outward cosmic shock.",
          },
          {
            id: "hw-ligotti-conspiracy",
            note: "Engages Ligotti's philosophical pessimism as key to 'horror of philosophy.'",
          },
        ],
      },
      {
        id: "hw-peele-get-out",
        title: "Get Out, Us & Nope",
        author: "Jordan Peele",
        year: "2017–2022",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "psychological-uncanny",
        tagline: "Weaponizes liberal politeness, doubles, and spectacle to expose anti-Black violence as America's living nightmare.",
        summary:
          "Peele revitalized theatrical horror as razor-sharp social allegory—turning the 'Sunken Place,' subterranean tethered doppelgängers, and UFO spectacle into cultural touchstones.",
        repliesTo: [
          {
            id: "hw-levin-rosemary",
            note: "Explicitly adapts Rosemary's Baby's paranoid conspiracy structure to racial terror.",
          },
          {
            id: "hw-romero-dead",
            note: "Carries Romero's tradition of horror as sharp systemic race and class critique.",
          },
          {
            id: "hw-morrison-beloved",
            note: "Extends American Gothic's reckoning with historical racial violence into cinema.",
          },
        ],
      },
      {
        id: "hw-aster-eggers",
        title: "The Witch, Hereditary & Midsommar",
        author: "Robert Eggers & Ari Aster",
        year: "2015–2019",
        era: "hw-new-weird-digital",
        universalEra: "later",
        tradition: "folk-occult",
        tagline: "Fuses archival historical rigor, devastating family grief, and sunlit pagan cults into contemporary 'post-horror.'",
        summary:
          "Eggers and Aster brought prestige formalism back to occult and folk horror—turning Puritan wildernesses, inherited family curses, and bright Swedish communes into agonizing emotional trauma.",
        repliesTo: [
          {
            id: "hw-folk-horror-trinity",
            note: "Directly revives The Wicker Man's sunlit pagan traps and Witchfinder period dread.",
          },
          {
            id: "hw-jackson-hill-house",
            note: "Channels unbearable family grief and suffocating domestic doom.",
          },
          {
            id: "hw-malleus-witchcraft",
            note: "Grounds The Witch in authentic 17th-century demonological and trial texts.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "comics",
    name: "Comics & Sequential Art",
    shortName: "Comics",
    color: "#dc2626",
    soft: "#fee2e2",
    subtitle:
      "How sequential visual storytelling evolved from medieval tapestries, satirical prints, and Töpffer's picture stories into newspaper funnies, superhero mythologies, bande dessinée, manga, underground comix, literary memoir, and vertical-scroll webtoons.",
    emptyIntro:
      "Pick any comic strip, graphic novel, manga, or treatise to trace how cartoonists, genres, and formats reply to one another across the page and screen.",
    storageKeys: {
      books: "ptree_custom_books_v1:comics",
      progress: "ptree_progress_v1:comics",
    },
    traditions: [
      { id: "strip-newspaper", label: "Newspaper Strips & Humor", color: "#b45309", soft: "#fef3c7" },
      { id: "superhero-mainstream", label: "Superhero & Genre Mainstream", color: "#dc2626", soft: "#fee2e2" },
      { id: "franco-belgian", label: "Franco-Belgian Bande Dessinée", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "manga-webtoon", label: "Manga & Asian Sequential Art", color: "#be123c", soft: "#ffe4e6" },
      { id: "underground-alt", label: "Underground, Alternative & Memoir", color: "#6d28d9", soft: "#ede9fe" },
      { id: "theory-digital", label: "Comics Theory & Digital Formats", color: "#0f766e", soft: "#ccfbf1" },
    ],
    eras: [
      { id: "com-proto-strips", label: "Proto-Comics, Engravings & Picture Stories", period: "c. 1070 – 1894", universalEra: "medieval" },
      { id: "com-newspaper-adventure", label: "Newspaper Funnies, Adventure & Ligne Claire", period: "1895 – 1937", universalEra: "radical-19c" },
      { id: "com-golden-code", label: "Golden Age Heroes, EC Horror & Comics Code", period: "1938 – 1959", universalEra: "twentieth-century" },
      { id: "com-silver-underground", label: "Silver Age, Gekiga & Underground Comix", period: "1960 – 1979", universalEra: "twentieth-century" },
      { id: "com-graphic-deconstruction", label: "Graphic Novels, Deconstruction & Manga Boom", period: "1980 – 1998", universalEra: "twentieth-century" },
      { id: "com-memoir-digital", label: "Literary Memoir, Global Manga & Vertical Scroll", period: "1999 – Present", universalEra: "later" },
    ],
    corePath: [
      "com-bayeux",
      "com-hogarth",
      "com-topffer",
      "com-busch",
      "com-yellow-kid",
      "com-little-nemo",
      "com-krazy-kat",
      "com-tintin",
      "com-superman",
      "com-tezuka",
      "com-peanuts",
      "com-ec-mad",
      "com-marvel-silver",
      "com-zap-crumb",
      "com-metal-hurlant",
      "com-maus",
      "com-watchmen",
      "com-understanding-comics",
      "com-persepolis",
      "com-webtoon-korea",
    ],
    books: [
      // === ERA 1: PROTO-COMICS, ENGRAVINGS & PICTURE STORIES (7) ===
      {
        id: "com-bayeux",
        title: "The Bayeux Tapestry",
        author: "Anonymous Anglo-Norman Embroiderers",
        year: "c. 1070",
        era: "com-proto-strips",
        universalEra: "medieval",
        tradition: "franco-belgian",
        tagline: "Tells the Norman Conquest across 58 continuous embroidered scenes with Latin captions, sound cues, and visual borders.",
        summary:
          "Stitched across nearly 70 meters of linen, the Bayeux Tapestry separates moments in time using trees, buildings, and shifting borders, demonstrating sequential narrative grammar centuries before printing.",
        repliesTo: [],
      },
      {
        id: "com-choju-giga",
        title: "Chōjū-jinbutsu-giga (Animal-Person Caricatures)",
        author: "Toba Sōjō & Monastic Painters",
        year: "12th–13th c.",
        era: "com-proto-strips",
        universalEra: "medieval",
        tradition: "manga-webtoon",
        tagline: "Unrolls anthropomorphic rabbits, frogs, and monkeys in dynamic monochrome brush sequences without text.",
        summary:
          "Four celebrated emakimono picture scrolls at Kōzan-ji temple satirize courtly and clerical life through expressive ink motion lines and continuous right-to-left pacing.",
        repliesTo: [],
      },
      {
        id: "com-hogarth",
        title: "A Harlot's Progress & A Rake's Progress",
        author: "William Hogarth",
        year: "1731–1735",
        era: "com-proto-strips",
        universalEra: "early-modern",
        tradition: "strip-newspaper",
        tagline: "Turns sequential copperplate engravings into modern moral theatre, reading across rooms, props, and recurring characters.",
        summary:
          "Hogarth's 'modern moral subjects' sold serialized print narratives directly to a middle-class public, packing visual irony and cause-and-effect storytelling into linked tableaux.",
        repliesTo: [
          {
            id: "com-bayeux",
            note: "Adapts continuous captioned visual chronicle into serialized printed engravings for urban readers.",
          },
        ],
      },
      {
        id: "com-hokusai-manga",
        title: "Hokusai Manga & Edo Kibyōshi",
        author: "Katsushika Hokusai & Santō Kyōden",
        year: "1775–1814",
        era: "com-proto-strips",
        universalEra: "revolution-idealism",
        tradition: "manga-webtoon",
        tagline: "Popularizes the term 'manga' alongside woodblock picture-books that fuse dialogue, action, and caricature on one page.",
        summary:
          "Edo-period kibyōshi ('yellow-cover' illustrated novellas) and Hokusai's fifteen-volume sketchbooks established visual shorthand, gag sequences, and woodblock print circulation across Japan.",
        repliesTo: [
          {
            id: "com-choju-giga",
            note: "Translates classical brush caricature and sequential scroll pacing into mass-produced woodblock books.",
          },
        ],
      },
      {
        id: "com-topffer",
        title: "Histoire de M. Jabot & Les Amours de M. Vieux Bois",
        author: "Rodolphe Töpffer",
        year: "1833–1837",
        era: "com-proto-strips",
        universalEra: "revolution-idealism",
        tradition: "franco-belgian",
        tagline: "Invents the modern comic strip by framing panel-to-panel slapstick and interdependent captions in autographic albums.",
        summary:
          "Swiss schoolmaster Rodolphe Töpffer fused rapid pen caricature with strict panel borders and running beneath-panel text, creating the first true picture-story medium praised by Goethe.",
        repliesTo: [
          {
            id: "com-hogarth",
            note: "Compresses Hogarth's large single-plate tableaux into rapid multi-panel pages where word and image depend on each other.",
          },
        ],
      },
      {
        id: "com-busch",
        title: "Max and Moritz",
        author: "Wilhelm Busch",
        year: "1865",
        era: "com-proto-strips",
        universalEra: "radical-19c",
        tradition: "strip-newspaper",
        tagline: "Pairs anarchic two-boy pranks with rhythmic rhyming couplets and kinetic slapstick timing.",
        summary:
          "Busch's seven mischievous tricks—ending with the boys baked into bread and eaten by ducks—refined elastic body motion, visual exaggeration, and recurring comic-strip protagonists.",
        repliesTo: [
          {
            id: "com-topffer",
            note: "Sharpens Töpffer's panel storytelling with snappy verse, physical cruelty, and repeatable child protagonists.",
          },
        ],
      },
      {
        id: "com-ally-sloper",
        title: "Ally Sloper's Half Holiday",
        author: "Charles H. Ross & Marie Duval",
        year: "1867–1884",
        era: "com-proto-strips",
        universalEra: "radical-19c",
        tradition: "strip-newspaper",
        tagline: "Launches Britain's first recurring comic-strip antihero to headline his own weekly penny magazine and merchandising empire.",
        summary:
          "First appearing in Judy (1867) and drawn dynamically by Marie Duval, the scheming red-nosed Ally Sloper proved a recurring comic character could anchor a mass-market weekly paper.",
        repliesTo: [
          {
            id: "com-topffer",
            note: "Brings Töpffer-style sequential misadventure into cheap weekly British periodicals.",
          },
          {
            id: "com-busch",
            note: "Channels Busch's physical slapstick into a serialized working-class recurring antihero.",
          },
        ],
      },

      // === ERA 2: NEWSPAPER FUNNIES, ADVENTURE & LIGNE CLAIRE (9) ===
      {
        id: "com-yellow-kid",
        title: "Hogan's Alley (The Yellow Kid)",
        author: "Richard F. Outcault",
        year: "1895",
        era: "com-newspaper-adventure",
        universalEra: "radical-19c",
        tradition: "strip-newspaper",
        tagline: "Ignites the American newspaper comic boom with full-color Sunday pages, tenement slang, and integrated speech balloons.",
        summary:
          "Printed in Pulitzer's New York World and poached by Hearst's Journal, Outcault's bright-yellow nightshirt urchin turned Sunday supplements into circulation weapons.",
        repliesTo: [
          {
            id: "com-busch",
            note: "Transplants European sequential slapstick and street-urchin mischief into American Sunday color pages.",
          },
          {
            id: "com-ally-sloper",
            note: "Escalates recurring penny-paper caricature into mass-circulation newspaper syndication and licensing.",
          },
        ],
      },
      {
        id: "com-katzenjammer",
        title: "The Katzenjammer Kids",
        author: "Rudolph Dirks",
        year: "1897",
        era: "com-newspaper-adventure",
        universalEra: "radical-19c",
        tradition: "strip-newspaper",
        tagline: "Codifies multi-panel Sunday continuity, speech balloons, motion stars, and sawed-log snoring icons.",
        summary:
          "Commissioned by Hearst as a direct nod to Max and Moritz, Dirks standardized the panel grid and iconic visual symbols that defined the grammar of American newspaper strips.",
        repliesTo: [
          {
            id: "com-busch",
            note: "Directly adapts Max and Moritz's twin pranksters into an ongoing American Sunday feature.",
          },
          {
            id: "com-yellow-kid",
            note: "Replaces Outcault's single crowded tableau with sequential multi-panel dialogue and sound icons.",
          },
        ],
      },
      {
        id: "com-little-nemo",
        title: "Little Nemo in Slumberland",
        author: "Winsor McCay",
        year: "1905–1914",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Turns the full broadsheet Sunday page into an architectural dreamscape of shifting perspectives and surreal metamorphosis.",
        summary:
          "McCay used Art Nouveau linework and elastic panel heights—expanding columns as a bed grew legs or a palace tilted—proving the page itself is a rhythmic expressive canvas.",
        repliesTo: [
          {
            id: "com-yellow-kid",
            note: "Transforms the Sunday color supplement from slapstick gag sheet into lyrical fine-art page architecture.",
          },
        ],
      },
      {
        id: "com-krazy-kat",
        title: "Krazy Kat",
        author: "George Herriman",
        year: "1913–1944",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Subverts a simple slapstick triangle—brick, mouse, and cat—into modernist poetry across shifting Coconino County skies.",
        summary:
          "Backed by William Randolph Hearst despite modest popularity, Herriman blended Creole-inflected dialect, shapeshifting desert backdrops, and unrequited devotion into high avant-garde art.",
        repliesTo: [
          {
            id: "com-little-nemo",
            note: "Pushes McCay's experimental page layouts into self-reflexive modernist abstraction.",
          },
          {
            id: "com-katzenjammer",
            note: "Inverts slapstick brick-throwing violence into a lyrical meditation on love and language.",
          },
        ],
      },
      {
        id: "com-tintin",
        title: "The Adventures of Tintin & Ligne Claire",
        author: "Hergé (Georges Remi)",
        year: "1929–1976",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Establishes the 'clear line' aesthetic—crisp uniform outlines, flat color, and rigorously researched global adventure.",
        summary:
          "Starting in Le Petit Vingtième and evolving from colonial caricature to empathetic realism in The Blue Lotus, Hergé defined the European album format and readable visual clarity.",
        repliesTo: [
          {
            id: "com-topffer",
            note: "Continues Francophone album storytelling with cleaner graphic economy and seamless speech balloons.",
          },
          {
            id: "com-little-nemo",
            note: "Adapts American strip fluidity and crisp ink contours into cinematic long-form European serials.",
          },
        ],
      },
      {
        id: "com-popeye",
        title: "Thimble Theatre & Popeye",
        author: "E. C. Segar",
        year: "1929",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Bridges daily gag strips and serialized picaresque adventure through grotesque comedy, sea-lore, and spinach-fueled brawn.",
        summary:
          "Segar's sprawling Thimble Theatre cast—anchored by Popeye, Olive Oyl, and Wimpy—proved daily strips could sustain months-long adventure plots without sacrificing wild humor.",
        repliesTo: [
          {
            id: "com-krazy-kat",
            note: "Channels Herriman's eccentric vernacular humor into sprawling serialized newspaper continuity.",
          },
        ],
      },
      {
        id: "com-dick-tracy",
        title: "Dick Tracy",
        author: "Chester Gould",
        year: "1931",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Introduces stark noir chiaroscuro, police forensics, and grotesque villains to the daily adventure strip.",
        summary:
          "Created amid Prohibition gang warfare, Gould's square-jawed detective replaced gentle strip whimsy with harsh blacks, brutal gunplay, and unforgettable villain faces.",
        repliesTo: [
          {
            id: "com-yellow-kid",
            note: "Reimagines urban newspaper strips from tenement comedy into grim metropolitan crime drama.",
          },
          {
            id: "com-popeye",
            note: "Harnesses serialized daily continuity for hardboiled detective suspense instead of comedy.",
          },
        ],
      },
      {
        id: "com-flash-gordon",
        title: "Flash Gordon & Secret Agent X-9",
        author: "Alex Raymond",
        year: "1934",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Elevates adventure-strip draftsmanship with lush painterly brushwork, glamorous anatomy, and space-opera spectacle.",
        summary:
          "Commissioned to rival Buck Rogers, Raymond's dynamic figures and feathered ink shading became the visual template for American heroic illustration and early superhero artists.",
        repliesTo: [
          {
            id: "com-little-nemo",
            note: "Brings McCay's grand Sunday-page spectacle into naturalistic pulp science-fiction fantasy.",
          },
          {
            id: "com-dick-tracy",
            note: "Trades Gould's stark expressionist caricature for fluid academic anatomy and sweeping romance.",
          },
        ],
      },
      {
        id: "com-prince-valiant",
        title: "Prince Valiant",
        author: "Hal Foster",
        year: "1937",
        era: "com-newspaper-adventure",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Banishes speech balloons in favor of museum-grade Arthurian illustration paired with literary prose captions.",
        summary:
          "After pioneering Tarzan in strips, Hal Foster crafted an epic weekly chronicle of Camelot where characters age in real time beneath meticulous pen-and-ink historical research.",
        repliesTo: [
          {
            id: "com-bayeux",
            note: "Echoes medieval tapestry pageantry and caption-under-image chronicle across sweeping Arthurian tableaux.",
          },
          {
            id: "com-flash-gordon",
            note: "Matches Raymond's heroic naturalism while replacing dialogue balloons with illustrated prose chronicle.",
          },
        ],
      },

      // === ERA 3: GOLDEN AGE HEROES, EC HORROR & COMICS CODE (11) ===
      {
        id: "com-superman",
        title: "Action Comics #1: Superman",
        author: "Jerry Siegel & Joe Shuster",
        year: "1938",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Launches the American comic book and superhero genre with a caped Depression-era champion of the oppressed.",
        summary:
          "Two Cleveland teenagers combined pulp sci-fi, circus strongmen, and immigrant dual-identity myth into a ten-cent newsstand sensation that created an entire publishing industry.",
        repliesTo: [
          {
            id: "com-flash-gordon",
            note: "Adapts Raymond's heroic sci-fi adventure into costumed urban superheroics inside staple-bound pamphlets.",
          },
          {
            id: "com-popeye",
            note: "Channels Popeye's working-class super-strength into an alien-born social crusader.",
          },
        ],
      },
      {
        id: "com-batman",
        title: "Detective Comics #27: Batman",
        author: "Bob Kane & Bill Finger",
        year: "1939",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Answers Superman's bright optimism with a nocturnal, trauma-driven detective armed with gadgetry and Gothic shadows.",
        summary:
          "Shaped decisively by writer Bill Finger's noir sensibility, Batman fused pulp vigilantes like The Shadow with Dick Tracy's rogues' gallery and urban Gothic atmosphere.",
        repliesTo: [
          {
            id: "com-superman",
            note: "Creates the dark mortal foil to Superman's sunlit invulnerability.",
          },
          {
            id: "com-dick-tracy",
            note: "Imports Gould's grotesque villains and hardboiled crime-fighting into costumed superhero books.",
          },
        ],
      },
      {
        id: "com-spirit",
        title: "The Spirit",
        author: "Will Eisner",
        year: "1940–1952",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Pioneers cinematic noir lighting, expressive splash-page typography, and bittersweet urban short stories in Sunday inserts.",
        summary:
          "Working outside standard comic-book constraints in a sixteen-page newspaper supplement, Eisner treated sequential art as filmic storytelling—experimenting with rain, silhouettes, and pathos.",
        repliesTo: [
          {
            id: "com-batman",
            note: "Deconstructs the masked crime-fighter with self-aware humor, vulnerability, and gritty noir chiaroscuro.",
          },
          {
            id: "com-dick-tracy",
            note: "Elevates newspaper crime drama through expressionist camera angles and integrated title design.",
          },
        ],
      },
      {
        id: "com-wonder-woman",
        title: "Wonder Woman",
        author: "William Moulton Marston & H. G. Peter",
        year: "1941",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Envisions an Amazonian feminist icon whose Lasso of Truth seeks loving submission and peace rather than brute conquest.",
        summary:
          "Psychologist Marston and suffragist-era illustrator H. G. Peter challenged male-dominated superhero violence with bold Art Deco linework and utopian matriarchal mythology.",
        repliesTo: [
          {
            id: "com-superman",
            note: "Answers Superman's patriarchal power fantasy with a mythic female heroine rooted in classical Amazon legend.",
          },
        ],
      },
      {
        id: "com-tezuka",
        title: "New Treasure Island & Astro Boy (Tetsuwan Atom)",
        author: "Osamu Tezuka",
        year: "1947–1952",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Forges modern story manga by marrying cinematic camera cuts and Disney-like expressiveness with poignant postwar humanism.",
        summary:
          "Breaking away from static four-panel gags, Tezuka decomposed single actions across multiple dynamic frames, inventing modern manga's visual pacing, big-eyed empathy, and sprawling arcs.",
        repliesTo: [
          {
            id: "com-uncle-scrooge",
            kind: "parallel",
            note: "Tezuka admired Disney's drawing and adapted its rounded style."
          },
          {
            id: "com-hokusai-manga",
            note: "Reinvigorates Japanese graphic caricature with modern multi-page cinematic continuity.",
          },
          {
            id: "com-little-nemo",
            note: "Channels early Western comic fantasy and fluid linework into expansive postwar boys' adventure.",
          },
          {
            id: "com-superman",
            note: "Reimagines American atomic-age superheroes through the tragic, empathetic lens of a robot child.",
          },
        ],
      },
      {
        id: "com-uncle-scrooge",
        title: "Donald Duck & Uncle Scrooge",
        author: "Carl Barks",
        year: "1947–1967",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Turns licensed Disney funny-animal comics into satirical capitalism fables and meticulously plotted global treasure hunts.",
        summary:
          "Known anonymously for decades as 'The Good Duck Artist,' Barks invented Scrooge McDuck and Duckburg, shaping adventure storytelling for both George Lucas and European readers.",
        repliesTo: [
          {
            id: "com-popeye",
            note: "Carries forward manic slapstick comedy and globe-trotting treasure quests in monthly comic books.",
          },
          {
            id: "com-tintin",
            note: "Parallels Hergé's clean visual clarity and archaeological adventure while anchoring it in American farce.",
          },
        ],
      },
      {
        id: "com-peanuts",
        title: "Peanuts",
        author: "Charles M. Schulz",
        year: "1950–2000",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Distills the daily four-panel strip into minimalist existential philosophy about loneliness, anxiety, and unrequited longing.",
        summary:
          "Eliminating adults entirely, Schulz used trembling ink lines and quiet deadpan beats—Charlie Brown at the pitcher's mound, Snoopy atop his doghouse—to make failure universal.",
        repliesTo: [
          {
            id: "com-krazy-kat",
            note: "Strips away Herriman's ornate backgrounds while deepening Krazy Kat's bittersweet existential melancholy.",
          },
        ],
      },
      {
        id: "com-ec-mad",
        title: "EC Comics (Tales from the Crypt) & MAD",
        author: "William Gaines, Harvey Kurtzman & Wally Wood",
        year: "1950–1955",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "underground-alt",
        tagline: "Replaces tame superheroes with razor-sharp horror, anti-war realism, and subversive media parody that scarred American propriety.",
        summary:
          "EC's 'New Trend' titles combined lush brushwork, twist-ending morality tales, and Kurtzman's ferocious satire in MAD—inspiring generations of future underground and mainstream creators.",
        repliesTo: [
          {
            id: "com-spirit",
            note: "Builds on Eisner's cinematic irony and twist-ending short stories across horror, war, and sci-fi.",
          },
          {
            id: "com-krazy-kat",
            note: "Weaponizes comic-strip linguistic parody in MAD to dismantle postwar pop culture and advertising.",
          },
        ],
      },
      {
        id: "com-gobau",
        title: "Gobau Yeonggam (Old Man Gobau)",
        author: "Kim Seong-hwan",
        year: "1950 – 2000",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "A bald man with one hair, which stands up when he is angry, comments on fifty years of Korean politics.",
        summary: "The four-panel strip ran more than 14,000 times. In 1958 its author was arrested and fined for a joke about the power of the president's house.",
        repliesTo: [
          {
            id: "com-yellow-kid",
            kind: "inheritance",
            note: "Works in the daily newspaper strip that had come to Korea through Japan and the United States.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Korean newspaper cartoons under Japanese rule, such as Meongteonguri"
        ]
      },
      {
        id: "com-comics-code",
        title: "Seduction of the Innocent & The Comics Code Authority",
        author: "Fredric Wertham & Comics Magazine Association",
        year: "1954",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "theory-digital",
        tagline: "Triggers Senate moral panic and self-censorship that kills EC's horror line while forcing publishers into sanitized conformity.",
        summary:
          "Psychiatrist Fredric Wertham's anti-comic crusade and the industry's rigid Comics Code stamp decimated American genre diversity for decades, inadvertently clearing space for underground comix.",
        repliesTo: [
          {
            id: "com-ec-mad",
            note: "Directly targets EC's gruesome horror and crime comics as alleged drivers of juvenile delinquency.",
          },
          {
            id: "com-batman",
            note: "Scrutinizes Batman and Robin in Wertham's polemic, forcing 1950s superheroes into campy sci-fi.",
          },
        ],
      },
      {
        id: "com-smurfs-spirou",
        title: "Marcinelle School, Spirou & The Smurfs",
        author: "André Franquin, Jijé & Peyo",
        year: "1946–1958",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Answers Hergé's cool ligne claire with elastic, hyper-kinetic inkwork, gag energy, and fantastical ensemble worlds.",
        summary:
          "Led by Franquin on Spirou et Fantasio and Gaston Lagaffe alongside Peyo's Smurfs, the Marcinelle School became the exuberant twin pillar of Franco-Belgian bande dessinée.",
        repliesTo: [
          {
            id: "com-tintin",
            note: "Counters Hergé's restrained clarity with rubbery motion, expressive brushwork, and chaotic slapstick.",
          },
        ],
      },
      {
        id: "com-asterix",
        title: "Astérix & Pilote",
        author: "René Goscinny & Albert Uderzo",
        year: "1959",
        era: "com-golden-code",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Marries Uderzo's dynamic caricature with Goscinny's layered wordplay to turn French national myth into global comedy.",
        summary:
          "Launching in the magazine Pilote, Astérix bridged children's slapstick and adult historical satire, establishing the modern Franco-Belgian hardcover album juggernaut.",
        repliesTo: [
          {
            id: "com-tintin",
            note: "Shifts Franco-Belgian adventure from earnest globetrotting reportage to anarchic historical farce.",
          },
          {
            id: "com-smurfs-spirou",
            note: "Blends Marcinelle's kinetic elastic caricature with sharp literary puns for older teens and adults.",
          },
        ],
      },

      // === ERA 4: SILVER AGE, GEKIGA & UNDERGROUND COMIX (12) ===
      {
        id: "com-marvel-silver",
        title: "Fantastic Four & Silver Age Marvel",
        author: "Stan Lee, Jack Kirby & Steve Ditko",
        year: "1961–1963",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Reboots superheroes with flawed, bickering protagonists, cosmic Kirby dynamics, and Ditko's neurotic teenage Spider-Man.",
        summary:
          "Collaborating via the 'Marvel Method,' Lee, Kirby, and Ditko turned comic-book heroes into melodramatic soap-opera figures wrestling with rent, guilt, and radiation-age alienation.",
        repliesTo: [
          {
            id: "com-superman",
            note: "Replaces Superman's stoic perfection with squabbling families, monstrous outcasts, and reluctant teen heroes.",
          },
          {
            id: "com-ec-mad",
            note: "Imports EC's monster-comic irony and Stan Lee's winking editorial voice into superhero books.",
          },
        ],
      },
      {
        id: "com-gekiga",
        title: "Gekiga & Garo Magazine (Kamui-den)",
        author: "Yoshihiro Tatsumi & Sanpei Shirato",
        year: "1957–1964",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Coins 'gekiga' (dramatic pictures) to liberate Japanese comics from children's fare into gritty adult class and psychological drama.",
        summary:
          "Writing for rental-book libraries and the avant-garde monthly Garo, Tatsumi and Shirato forged stark, shadowed realism examining postwar poverty, class revolt, and existential dread.",
        repliesTo: [
          {
            id: "com-tezuka",
            note: "Rebels against Tezuka's rounded Disney-like cheerfulness in favor of harsh realism and adult tragedy.",
          },
        ],
      },
      {
        id: "com-barbarella",
        title: "Barbarella & Adult Franco-Belgian Sci-Fi",
        author: "Jean-Claude Forest",
        year: "1962",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Breaks European comics out of juvenile censorship with an unabashedly erotic, Pop-Art space odyssey for adults.",
        summary:
          "Serialized in V Magazine before surviving French censorship bans, Barbarella proved bande dessinée could address liberated adult readers with stylish retro-futurism.",
        repliesTo: [
          {
            id: "com-asterix",
            note: "Claims explicitly adult themes and eroticism beyond Pilote's all-ages magazine boundaries.",
          },
          {
            id: "com-flash-gordon",
            note: "Subverts 1930s space-opera heroism with playful sixties sexual politics and Pop-Art design.",
          },
        ],
      },
      {
        id: "com-corto-maltese",
        title: "Corto Maltese: Ballad of the Salt Sea",
        author: "Hugo Pratt",
        year: "1967",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Establishes the European literary graphic novel through terse ink washes, mythic wanderlust, and anti-heroic historical sweep.",
        summary:
          "Venetian master Hugo Pratt turned Pacific piracy and World War I upheaval into elliptical visual poetry, pioneering 'bande dessinée d'auteur' where mood outranks plot mechanics.",
        repliesTo: [
          {
            id: "com-spirit",
            note: "Synthesizes Eisner's stark black-and-white shadows and moody pacing with European maritime literature.",
          },
          {
            id: "com-tintin",
            note: "Trades Tintin's boyish moral certainty for a laconic, cynical adventurer drifting through history.",
          },
        ],
      },
      {
        id: "com-zap-crumb",
        title: "Zap Comix",
        author: "Robert Crumb, S. Clay Wilson & Gilbert Shelton",
        year: "1968",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "underground-alt",
        tagline: "Shatters the Comics Code from Haight-Ashbury street corners with self-published, uncensored taboo, psychedelia, and confession.",
        summary:
          "Sold out of baby strollers and head shops, Crumb's Zap Comix bypassed mainstream distributors completely, proving cartoonists could speak directly as autonomous artists.",
        repliesTo: [
          {
            id: "com-ec-mad",
            note: "Revives MAD's anti-establishment irreverence while stripping away every remaining taboo.",
          },
          {
            id: "com-comics-code",
            note: "Renders the Comics Code Authority irrelevant by founding an independent head-shop distribution network.",
          },
        ],
      },
      {
        id: "com-lone-wolf",
        title: "Lone Wolf and Cub (Kozure Ōkami)",
        author: "Kazuo Koike & Goseki Kojima",
        year: "1970",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Elevates samurai gekiga into a monumental 8,700-page cinematic epic of bushido, blood, and silent widescreen pacing.",
        summary:
          "Writer Koike and brushwork virtuoso Kojima used wordless double-page spreads, historical craft, and ruthless choreography that later transformed Frank Miller and Western comics.",
        repliesTo: [
          {
            id: "com-gekiga",
            note: "Scales gekiga's adult historical grit into a serialized commercial masterpiece of samurai tragedy.",
          },
          {
            id: "com-prince-valiant",
            note: "Matches Foster's meticulous historical pageantry while wielding kinetic samurai-cinema editing.",
          },
        ],
      },
      {
        id: "com-oneil-adams",
        title: "Green Lantern/Green Arrow & Bronze Age Realism",
        author: "Dennis O'Neil & Neal Adams",
        year: "1970–1971",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Drags DC's Silver Age cosmic heroes onto American highways to confront racism, slumlord greed, and drug addiction.",
        summary:
          "With Neal Adams's photorealistic anatomical dynamism and Dennis O'Neil's socially urgent scripts, superhero comics broke out of campy escapism into Bronze Age relevance.",
        repliesTo: [
          {
            id: "com-batman",
            note: "Strips 1950s camp off DC's icons (also restoring Batman as a dark nocturnal detective).",
          },
          {
            id: "com-marvel-silver",
            note: "Extends Marvel's real-world angst into explicit political and social commentary.",
          },
          {
            id: "com-comics-code",
            note: "Forces the 1971 Comics Code revision by tackling teen heroin addiction directly.",
          },
        ],
      },
      {
        id: "com-rose-versailles",
        title: "Year 24 Group & The Rose of Versailles",
        author: "Riyoko Ikeda & Moto Hagio",
        year: "1972",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Reinvents shōjo manga as emotionally shattering literary drama through layered montages, floral motifs, and gender fluidity.",
        summary:
          "Female mangaka born around Shōwa 24 shattered rigid panel grids to project interior longing—turning Oscar François de Jarjayes's French Revolution tragedy into a cultural phenomenon.",
        repliesTo: [
          {
            id: "com-tezuka",
            note: "Expands Tezuka's Princess Knight foundations into complex psychological interiority and fluid page layouts.",
          },
        ],
      },
      {
        id: "com-metal-hurlant",
        title: "Métal Hurlant & Arzach",
        author: "Moebius (Jean Giraud), Philippe Druillet & Alejandro Jodorowsky",
        year: "1975",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "franco-belgian",
        tagline: "Unleashes wordless psychedelic sci-fi, towering baroque spreads, and visionary world-building in Les Humanoïdes Associés.",
        summary:
          "Breaking from Belgian album gentility, Moebius's airy crosshatching and Druillet's cosmic architecture in Métal Hurlant (and Heavy Metal in English) reshaped global cinema and comics.",
        repliesTo: [
          {
            id: "com-barbarella",
            note: "Builds on Forest's adult sci-fi breakthrough with visionary surrealism and radical page design.",
          },
          {
            id: "com-zap-crumb",
            note: "Fuses American underground counterculture freedom with European master draftsmanship.",
          },
        ],
      },
      {
        id: "com-claremont-xmen",
        title: "Uncanny X-Men & Long-Form Soap Opera",
        author: "Chris Claremont, Dave Cockrum & John Byrne",
        year: "1975–1981",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Transforms superhero monthlies into multi-year ensemble melodramas of outsider identity, romance, and moral tragedy.",
        summary:
          "Over sixteen years on X-Men—culminating in 'The Dark Phoenix Saga'—Claremont wove years-long subplots, strong female leads, and global diversity into direct-market fandom.",
        repliesTo: [
          {
            id: "com-marvel-silver",
            note: "Turns Lee and Kirby's canceled 1960s mutant concept into Marvel's signature multi-year ensemble saga.",
          },
          {
            id: "com-oneil-adams",
            note: "Deepens Bronze Age social allegory through mutant persecution and irreversible tragic stakes.",
          },
        ],
      },
      {
        id: "com-2000ad",
        title: "2000 AD & Judge Dredd",
        author: "Pat Mills, John Wagner & Carlos Ezquerra",
        year: "1977",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Infuses British weekly boys' comics with punk anti-authoritarian satire, dystopian mega-cities, and razor-sharp violence.",
        summary:
          "Rejecting polite American superhero piety, 2000 AD forged a ruthless incubator of British writing and art talent—including Alan Moore, Grant Morrison, and Brian Bolland.",
        repliesTo: [
          {
            id: "com-ec-mad",
            note: "Channels EC's gallows humor and cynical twist endings into Thatcher-era sci-fi satire.",
          },
          {
            id: "com-metal-hurlant",
            note: "Adapts European dystopian sci-fi aesthetics into fast-paced black-and-white British newsprint anthologies.",
          },
        ],
      },
      {
        id: "com-contract-god",
        title: "A Contract with God",
        author: "Will Eisner",
        year: "1978",
        era: "com-silver-underground",
        universalEra: "twentieth-century",
        tradition: "underground-alt",
        tagline: "Popularizes the 'graphic novel' trade-paperback format with four bittersweet stories of Depression-era Bronx tenements.",
        summary:
          "Seeking bookstore legitimacy outside newsstands, Eisner published four intimate Jewish immigrant dramas in a standalone hardcover/trade volume that named a new publishing category.",
        repliesTo: [
          {
            id: "com-spirit",
            note: "Brings Eisner's noir urban atmosphere from masked detective serials to unvarnished literary realism.",
          },
          {
            id: "com-zap-crumb",
            note: "Follows underground comix's adult autobiographical candor into mainstream trade bookstores.",
          },
        ],
      },

      // === ERA 5: GRAPHIC NOVELS, DECONSTRUCTION & MANGA BOOM (11) ===
      {
        id: "com-maus",
        title: "Maus: A Survivor's Tale",
        author: "Art Spiegelman",
        year: "1980–1991",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "underground-alt",
        tagline: "Wins a Pulitzer Prize by depicting the Holocaust and intergenerational trauma through stark animal metaphors and raw memoir.",
        summary:
          "Serialized in Raw before conquering global literature, Maus intertwined Vladek Spiegelman's Auschwitz testimony with Art's guilty creative process, shattering prejudices against the medium.",
        repliesTo: [
          {
            id: "com-zap-crumb",
            note: "Emerges from the underground comix scene (and Funny Aminals) into rigorous historical documentary.",
          },
          {
            id: "com-contract-god",
            note: "Realizes Eisner's graphic-novel ambition at the highest level of literary memoir and historical witness.",
          },
          {
            id: "com-ec-mad",
            note: "Draws on EC's stark black-and-white horror intensity and Kurtzman's structural discipline.",
          },
        ],
      },
      {
        id: "com-love-rockets",
        title: "Love and Rockets",
        author: "Jaime & Gilbert Hernandez",
        year: "1981",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "underground-alt",
        tagline: "Marries Chicano punk subculture, Latin American magical realism, and crisp Dan DeCarlo ink into alternative comics' defining saga.",
        summary:
          "Across Hoppers 13 and Palomar, Los Bros Hernandez charted aging characters across decades—showing independent comics could sustain novelistic warmth, queer desire, and punk grit.",
        repliesTo: [
          {
            id: "com-zap-crumb",
            note: "Moves beyond 1960s shock satire into empathetic long-form character drama.",
          },
          {
            id: "com-contract-god",
            note: "Carries Eisner's neighborhood realism into multilingual Chicano and punk communities.",
          },
        ],
      },
      {
        id: "com-akira",
        title: "Akira",
        author: "Katsuhiro Otomo",
        year: "1982–1990",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Reconstructs manga linework with architectural precision, explosive kinetic destruction, and post-nuclear cyberpunk dread.",
        summary:
          "Otomo stripped away Tezuka-derived rounded exaggeration in favor of European-inflected realism, devastating Neo-Tokyo at massive scale and kickstarting the Western manga translation boom.",
        repliesTo: [
          {
            id: "com-tezuka",
            note: "Breaks decisively from Tezuka's theatrical facial caricature toward photorealistic urban catastrophe.",
          },
          {
            id: "com-metal-hurlant",
            note: "Absorbs Moebius's crisp architectural detail into relentless Japanese kinetic action.",
          },
        ],
      },
      {
        id: "com-dragon-ball",
        title: "Dragon Ball & Weekly Shōnen Jump Formula",
        author: "Akira Toriyama",
        year: "1984–1995",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "manga-webtoon",
        tagline: "Codifies modern shōnen battle choreography through weightless panel flow, escalating tournaments, and playful adventure.",
        summary:
          "Toriyama's crystal-clear spatial choreography and effortless comedic timing turned Weekly Shōnen Jump into a global juggernaut and laid the blueprint for modern action manga.",
        repliesTo: [
          {
            id: "com-tezuka",
            note: "Inherits Tezuka's dynamic paneling and playful spirit while streamlining weekly battle pacing.",
          },
          {
            id: "com-akira",
            note: "Matches Otomo's kinetic impact and vehicle detail with lighter, hyper-readable shōnen speed.",
          },
        ],
      },
      {
        id: "com-calvin-hobbes",
        title: "Calvin and Hobbes",
        author: "Bill Watterson",
        year: "1985–1995",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "strip-newspaper",
        tagline: "Defends the Sunday newspaper strip as untamed painterly art while fighting syndicates against rigid panels and licensing.",
        summary:
          "Through a six-year-old's imagination and a stuffed tiger, Watterson resurrected Winsor McCay's full-page wonder and Herriman's poetic whimsy before retiring at his creative peak.",
        repliesTo: [
          {
            id: "com-peanuts",
            note: "Extends Schulz's philosophical childhood world with wilder visual fantasy and environmental satire.",
          },
          {
            id: "com-krazy-kat",
            note: "Echoes Herriman's desert mesas, poetic absurdity, and fierce defense of artistic autonomy.",
          },
          {
            id: "com-little-nemo",
            note: "Reclaims McCay's free-form Sunday page layouts from cramped syndicate cookie-cutter grids.",
          },
        ],
      },
      {
        id: "com-dark-knight",
        title: "The Dark Knight Returns",
        author: "Frank Miller, Klaus Janson & Lynn Varley",
        year: "1986",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Tears open superhero mythology with an aging, obsessive Batman, television-grid panels, and Cold War media satire.",
        summary:
          "Fresh from Daredevil and Ronin—which imported Lone Wolf and Cub's samurai rhythms—Miller used claustrophobic 16-panel grids and brutal ink contrasts to adult-proof superhero comics.",
        repliesTo: [
          {
            id: "com-batman",
            note: "Ages Bill Finger's nocturnal vigilante into a bitter Cold War myth confronting Superman and state power.",
          },
          {
            id: "com-oneil-adams",
            note: "Radicalizes Bronze Age street-level Batman into cynical political and media satire.",
          },
          {
            id: "com-spirit",
            note: "Channels Eisner's bold shadows and urban grit alongside Lone Wolf and Cub's sparse cinematic timing.",
          },
        ],
      },
      {
        id: "com-watchmen",
        title: "Watchmen",
        author: "Alan Moore & Dave Gibbons",
        year: "1986–1987",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Dissects what costumed vigilantes would do to real history using rigid nine-panel symmetry, clockwork motifs, and backmatter.",
        summary:
          "Constructed like a Swiss watch around Dr. Manhattan's quantum time and a pirate-comic meta-narrative, Moore and Gibbons proved the superhero genre could bear modernist literary density.",
        repliesTo: [
          {
            id: "com-dark-knight",
            note: "Pairs with Miller's 1986 landmark to complete the psychological and political deconstruction of superheroes.",
          },
          {
            id: "com-marvel-silver",
            note: "Cross-examines Silver Age atomic-accident heroes under merciless geopolitical realism.",
          },
          {
            id: "com-2000ad",
            note: "Brings British 2000 AD cynicism, dense prose irony, and anti-heroic grit into American mainstream DC.",
          },
        ],
      },
      {
        id: "com-sandman",
        title: "The Sandman",
        author: "Neil Gaiman, Sam Kieth & Dave McKean",
        year: "1989–1996",
        era: "com-graphic-deconstruction",
        universalEra: "twentieth-century",
        tradition: "superhero-mainstream",
        tagline: "Weaves mythology, Shakespeare, horror, and queer gothic fantasy into a monthly Vertigo landmark aimed beyond superhero readers.",
        summary:
          "Following Morpheus, Lord of Dreams, Gaiman and a rotating roster of illustrators transformed DC's horror backlist into literary fantasy that drew vast new women and bookstore audiences.",
        repliesTo: [
          {
            id: "com-watchmen",
            note: "Builds on Moore's mature DC revolution (and Swamp Thing) while trading superhero critique for mythic storytelling.",
          },
          {
            id: "com-contract-god",
            note: "Fulfills the literary bookstore graphic-novel model inside serialized monthly comics collections.",
          },
        ],
      },
      {
        id: "com-understanding-comics",
        title: "Understanding Comics: The Invisible Art",
        author: "Scott McCloud",
        year: "1993",
        era: "com-graphic-deconstruction",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Uses a comic book itself to theorize closure in the gutter, iconic abstraction, and time-as-space across world traditions.",
        summary:
          "Expanding on Will Eisner's Comics and Sequential Art, McCloud gave creators, scholars, and web designers a shared vocabulary for how readers connect static panels into living motion.",
        repliesTo: [
          {
            id: "com-bayeux",
            note: "McCloud uses the tapestry as an early example of sequential art."
          },
          {
            id: "com-topffer",
            note: "McCloud presents Töpffer as the father of the modern comic."
          },
          {
            id: "com-contract-god",
            note: "Systematizes Eisner's craft insights into a formal theory of sequential art.",
          },
          {
            id: "com-watchmen",
            note: "Analyzes the panel-to-panel structural clockwork exemplified by 1980s formalist landmarks.",
          },
          {
            id: "com-tezuka",
            note: "Highlights Japanese manga's aspect-to-aspect transitions and masked-character empathy.",
          },
        ],
      },
      {
        id: "com-hellboy",
        title: "Hellboy: Seed of Destruction",
        author: "Mike Mignola",
        year: "1994",
        era: "com-graphic-deconstruction",
        universalEra: "later",
        tradition: "superhero-mainstream",
        tagline: "Fuses Jack Kirby's cosmic pulp grandeur with German Expressionist ink pools, folklore, and creator-owned Image independence.",
        summary:
          "Drawing a demonic paranormal investigator in stark geometric blacks and muted gothic hues, Mignola forged an unmistakable creator-owned universe outside Big Two corporate ownership.",
        repliesTo: [
          {
            id: "com-marvel-silver",
            note: "Channels Kirby's bold silhouettes and cosmic mythology into creator-owned pulp folklore.",
          },
          {
            id: "com-dark-knight",
            note: "Extends stark chiaroscuro minimalism into atmospheric horror and slow-burn silence.",
          },
        ],
      },
      {
        id: "com-webcomics-early",
        title: "Early Webcomics (Penny Arcade, PVP & xkcd)",
        author: "Scott Kurtz, Jerry Holkins, Mike Krahulik & Randall Munroe",
        year: "1995–2005",
        era: "com-graphic-deconstruction",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Bypasses newspaper syndicates and print shops to publish daily strips directly on the open web.",
        summary:
          "From early dial-up strips to gaming banter and stick-figure science humor, webcomics democratized comic publishing and forged direct creator-to-reader Patreon and merchandise economies.",
        repliesTo: [
          {
            id: "com-peanuts",
            note: "Adapts the concise four-panel daily gag rhythm to internet browsers and RSS feeds.",
          },
          {
            id: "com-calvin-hobbes",
            note: "Claims total creator independence from newspaper syndicates, fulfilling Watterson's autonomy ideal online.",
          },
        ],
      },

      // === ERA 6: LITERARY MEMOIR, GLOBAL MANGA & VERTICAL SCROLL (10) ===
      {
        id: "com-one-piece",
        title: "One Piece & Global Shōnen Empire",
        author: "Eiichiro Oda",
        year: "1997–Present",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "manga-webtoon",
        tagline: "Builds a sprawling 1,100-chapter oceanic epic of political freedom, absurd character silhouettes, and Guinness-record circulation.",
        summary:
          "Expanding Toriyama's kinetic energy into century-spanning geopolitical world-building, Oda turned manga into the dominant global print comics industry of the twenty-first century.",
        repliesTo: [
          {
            id: "com-dragon-ball",
            note: "Inherits Toriyama's clear shōnen adventure spirit while scaling up long-term political world-building.",
          },
        ],
      },
      {
        id: "com-jimmy-corrigan",
        title: "Jimmy Corrigan, the Smartest Kid on Earth",
        author: "Chris Ware",
        year: "2000",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "underground-alt",
        tagline: "Turns razor-crisp architectural diagrams and miniature panels into an agonizing multigenerational portrait of American loneliness.",
        summary:
          "Winning the Guardian First Book Award, Ware treated the printed codex—fold-out dust jackets, tiny diagrammatic timelines, deadpan colors—as a precision emotional instrument.",
        repliesTo: [
          {
            id: "com-peanuts",
            note: "Distills Schulz's deadpan sadness and emotional isolation into devastating architectural rigor.",
          },
          {
            id: "com-maus",
            note: "Pushes graphic-novel structural self-consciousness to obsessive diagrammatic intricacy.",
          },
          {
            id: "com-understanding-comics",
            note: "Applies McCloud's time-as-space and closure mechanics with modernist graphic-design discipline.",
          },
        ],
      },
      {
        id: "com-persepolis",
        title: "Persepolis",
        author: "Marjane Satrapi",
        year: "2000–2003",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "underground-alt",
        tagline: "Recounts growing up through the Iranian Revolution and European exile in bold, folkloric black-and-white woodcut simplicity.",
        summary:
          "Published by French independent collective L'Association, Satrapi's starkly expressive memoir broke Anglo-Franco borders and made graphic autobiography a staple of global classrooms.",
        repliesTo: [
          {
            id: "com-maus",
            note: "Adapts Spiegelman's intimate fusion of family witness and world-historical catastrophe to Iranian revolution.",
          },
          {
            id: "com-asterix",
            note: "Inherits and subverts Francophone album publishing through L'Association's independent black-and-white format.",
          },
          {
            id: "com-love-rockets",
            note: "Shares independent comics' commitment to bicultural identity and coming-of-age truth.",
          },
        ],
      },
      {
        id: "com-webtoon-korea",
        title: "Korean Webtoons & Digital Vertical Scroll",
        author: "Kang Full, SIU & Naver Webtoon",
        year: "2003–Present",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Abandons the printed page grid for an infinite smartphone vertical scroll sculpted by white space and thumb pacing.",
        summary:
          "Starting on Daum and Naver with Kang Full's Love Story (2003), South Korean webtoons reinvented sequential art natively for mobile screens—birthing global hits like Tower of God and Lore Olympus.",
        repliesTo: [
          {
            id: "com-gobau",
            kind: "parallel",
            note: "A long newspaper tradition of Korean satire precedes the web strip."
          },
          {
            id: "com-one-piece",
            note: "Adapts serialized weekly East Asian cliffhanger pacing to full-color digital studio pipelines.",
          },
          {
            id: "com-webcomics-early",
            note: "Evolves desktop webcomics beyond horizontal print-strip mimicry into mobile-native vertical scrolling.",
          },
          {
            id: "com-understanding-comics",
            note: "Realizes McCloud's 'infinite canvas' prophecy through vertical gutters measured in thumb-swipes.",
          },
        ],
      },
      {
        id: "com-walking-dead",
        title: "The Walking Dead & Creator-Owned Image Boom",
        author: "Robert Kirkman & Tony Moore / Charlie Adlard",
        year: "2003–2019",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "superhero-mainstream",
        tagline: "Proves non-superhero, creator-owned genre serials can dominate bookstore charts and fuel global television empires.",
        summary:
          "Treating zombie apocalypse as an open-ended human soap opera, Kirkman revitalized Image Comics as the premier launchpad for creator-owned genre IP.",
        repliesTo: [
          {
            id: "com-ec-mad",
            note: "Revives EC's bleak moral horror in serialized black-and-white without Comics Code restraint.",
          },
          {
            id: "com-hellboy",
            note: "Follows creator-owned horror-genre independence into massive trade-paperback and media scale.",
          },
        ],
      },
      {
        id: "com-all-star-superman",
        title: "All-Star Superman & Modernist Superhero Myth",
        author: "Grant Morrison & Frank Quitely",
        year: "2005–2008",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "superhero-mainstream",
        tagline: "Answers decades of grim deconstruction by reconstructing Silver Age wonder, solar optimism, and mythic twelve-labors elegance.",
        summary:
          "Tracing Superman's final year as a radiant myth of generosity, Morrison and Quitely proved superhero comics could embrace formal sophistication without cynicism.",
        repliesTo: [
          {
            id: "com-superman",
            note: "Returns to Siegel and Shuster's compassionate champion after decades of dark revisionism.",
          },
          {
            id: "com-watchmen",
            note: "Counters Watchmen's grim realism with formalist precision devoted to hopeful transcendence.",
          },
          {
            id: "com-sandman",
            note: "Matches Gaiman's mythic literary weight while restoring bright primary-colored superhero wonder.",
          },
        ],
      },
      {
        id: "com-fun-home",
        title: "Fun Home: A Family Tragicomic",
        author: "Alison Bechdel",
        year: "2006",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "underground-alt",
        tagline: "Interlocks queer coming-of-age memoir with Joyce, Proust, and archival family photographs in meticulous ink-wash panels.",
        summary:
          "Expanding beyond her long-running strip Dykes to Watch Out For, Bechdel turned her closeted father's hidden life and death into a landmark of American literary memoir.",
        repliesTo: [
          {
            id: "com-maus",
            note: "Applies Spiegelman's archival rigor and parent-child investigation to queer family history.",
          },
          {
            id: "com-persepolis",
            note: "Joins Satrapi in making graphic memoir a central vehicle for contemporary autobiographical literature.",
          },
          {
            id: "com-love-rockets",
            note: "Builds on independent comics' queer and feminist storytelling traditions.",
          },
        ],
      },
      {
        id: "com-asterios-polyp",
        title: "Asterios Polyp & Formalist Graphic Literature",
        author: "David Mazzucchelli",
        year: "2009",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "Assigns each character their own drawing style, color palette, and speech-balloon typography to dramatize dualism and love.",
        summary:
          "From his landmark Batman: Year One to this solo tour de force, Mazzucchelli demonstrated how line weight, ink texture, and lettering themselves carry philosophical argument.",
        repliesTo: [
          {
            id: "com-dark-knight",
            note: "Evolves beyond Mazzucchelli's own gritty noir Batman: Year One into pure formalist graphic fiction.",
          },
          {
            id: "com-jimmy-corrigan",
            note: "Shares Ware's devotion to bespoke book design while restoring warm color and character rhythm.",
          },
          {
            id: "com-understanding-comics",
            note: "Operationalizes McCloud's theory of iconic style and lettering as direct narrative meaning.",
          },
        ],
      },
      {
        id: "com-tower-of-god",
        title: "Tower of God",
        author: "SIU (Lee Jong-hui)",
        year: "2010 – present",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "manga-webtoon",
        tagline: "A boy climbs a tower, floor by floor and test by test, to find the only person he knows.",
        summary: "Running weekly on Naver, it was among the first webtoons with an official English edition (2014) and was made into an anime in 2020. Its levels and tests set a pattern for later action webtoons.",
        repliesTo: [
          {
            id: "com-webtoon-korea",
            note: "Uses the vertical scroll and weekly platform of the first Korean webtoons for a long fantasy adventure.",
            cross: false
          },
          {
            id: "com-dragon-ball",
            kind: "inheritance",
            note: "Belongs to the battle-and-tournament adventure that Dragon Ball made standard in Asian comics.",
            cross: false
          }
        ],
        repliesToExternal: [
          "Role-playing and online games with floors and classes"
        ]
      },
      {
        id: "com-saga",
        title: "Saga",
        author: "Brian K. Vaughan & Fiona Staples",
        year: "2012–Present",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "superhero-mainstream",
        tagline: "Fuses epic space-opera fantasy, intimate parenthood, and painterly digital art into the signature Image serial of the 2010s.",
        summary:
          "Told through the eyes of a mixed-species wartime baby, Vaughan and Staples blended mainstream serial page-turners with inclusive, anti-war, creator-owned visual invention.",
        repliesTo: [
          {
            id: "com-sandman",
            note: "Channels Gaiman's literary myth-mixing and inclusive cast into wild space-fantasy world-building.",
          },
          {
            id: "com-metal-hurlant",
            note: "Reimagines Moebius-style surreal alien worlds with digital watercolor warmth and domestic intimacy.",
          },
          {
            id: "com-walking-dead",
            note: "Cements Image's creator-owned serial model with vibrant color fantasy and relentless character stakes.",
          },
        ],
      },
      {
        id: "com-grass",
        title: "Grass (Pul)",
        author: "Keum Suk Gendry-Kim",
        year: "2017",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "theory-digital",
        tagline: "An old woman tells how she was sold as a child and forced into a Japanese military brothel.",
        summary: "The graphic novel is built from interviews with Lee Ok-sun and shows the artist's own difficulty in asking. Brush drawings of land and trees stand in for what is not shown.",
        repliesTo: [
          {
            id: "com-maus",
            note: "Uses the frame of interviews with a survivor and an artist who doubts, the form that Maus made well known.",
            cross: false
          },
          {
            id: "com-persepolis",
            kind: "parallel",
            note: "Tells national history through one girl's life in black-and-white drawing.",
            cross: false
          }
        ],
        repliesToExternal: [
          "The testimony of 'comfort women' survivors since 1991"
        ]
      },
      {
        id: "com-solo-leveling",
        title: "Solo Leveling & Global Vertical-Scroll Industry",
        author: "Chugong & Jang Sung-rak (DUBU)",
        year: "2018–2021",
        era: "com-memoir-digital",
        universalEra: "later",
        tradition: "manga-webtoon",
        tagline: "Turns RPG progression fantasy and studio-colored vertical scroll into a worldwide transmedia blockbuster eclipsing print barriers.",
        summary:
          "Adapting a web novel via REDICE Studio's glowing digital effects and explosive downward-panning spreads, Solo Leveling proved Korean manhwa webtoons could rival Japanese manga globally.",
        repliesTo: [
          {
            id: "com-webtoon-korea",
            note: "Perfects the studio-produced vertical-scroll action blockbuster for global smartphone platforms.",
          },
          {
            id: "com-dragon-ball",
            note: "Translates shōnen power-escalation arcs into video-game RPG interfaces and downward scroll timing.",
          },
        ],
      },
    ],
  });
})();

(function () {
  "use strict";

  window.GenealogyDisciplines = window.GenealogyDisciplines || [];

  window.GenealogyDisciplines.push({
    id: "anime",
    name: "Anime & Manga",
    shortName: "Anime",
    color: "#db2777",
    soft: "#fce7f3",
    subtitle:
      "How Japanese picture scrolls, Tezuka's cinematic manga, and limited TV animation evolved into super robots, real robots, cyberpunk OVAs, Studio Ghibli, post-Evangelion deconstruction, and global streaming.",
    emptyIntro:
      "Pick any manga, anime film, series, or critical essay to trace how creators, studios, and genres reply to one another.",
    storageKeys: {
      books: "ptree_custom_books_v1:anime",
      progress: "ptree_progress_v1:anime",
    },
    traditions: [
      { id: "roots-auteur", label: "Roots, Tezuka & Auteur Film", color: "#b45309", soft: "#fef3c7" },
      { id: "mecha-scifi", label: "Mecha, Cyberpunk & Post-Human", color: "#1d4ed8", soft: "#dbeafe" },
      { id: "shonen-action", label: "Shōnen, Battle & Mythic Adventure", color: "#dc2626", soft: "#fee2e2" },
      { id: "shojo-mahou", label: "Shōjo, Magical Girl & Deconstruction", color: "#db2777", soft: "#fce7f3" },
      { id: "seinen-dark", label: "Gekiga, Dark Fantasy & Seinen", color: "#475569", soft: "#e2e8f0" },
      { id: "otaku-modern", label: "Otaku Theory, Moe & Modern Craft", color: "#0f766e", soft: "#ccfbf1" },
    ],
    eras: [
      { id: "ani-roots", label: "Scrolls, Ukiyo-e & Tezuka's Foundations", period: "12th c. – 1972", universalEra: "medieval" },
      { id: "ani-mecha-boom", label: "Super Robots, Real Robots & Space Operas", period: "1972 – 1987", universalEra: "twentieth-century" },
      { id: "ani-bubble-golden", label: "Bubble-Era OVA, Cyberpunk & Studio Ghibli", period: "1988 – 1995", universalEra: "twentieth-century" },
      { id: "ani-post-eva", label: "Post-Evangelion Surrealism, Prestige & Global Boom", period: "1997 – 2006", universalEra: "later" },
      { id: "ani-kyoto-deconstruction", label: "Moe Craft, Meta-Deconstruction & Sakuga Auteurs", period: "2006 – 2016", universalEra: "later" },
      { id: "ani-global-streaming", label: "Global Streaming, Dark Shōnen & Post-Fantasy", period: "2016 – Present", universalEra: "later" },
    ],
    corePath: [
      "ani-choju-ukiyoe",
      "ani-tezuka-manga",
      "ani-tezuka-mushi",
      "ani-gekiga",
      "ani-nagai-devilman",
      "ani-gundam",
      "ani-miyazaki-lupin-nausicaa",
      "ani-dragon-ball",
      "ani-akira",
      "ani-berserk",
      "ani-sailor-moon",
      "ani-ghost-in-the-shell",
      "ani-evangelion",
      "ani-one-piece",
      "ani-cowboy-bebop",
      "ani-haruhi-kyoto",
      "ani-madoka",
      "ani-attack-on-titan",
      "ani-frieren",
    ],
    books: [
      // === ERA 1: SCROLLS, UKIYO-E & TEZUKA'S FOUNDATIONS (8) ===
      {
        id: "ani-choju-ukiyoe",
        title: "Chōjū-giga & Hokusai Manga",
        author: "Toba Sōjō & Katsushika Hokusai",
        year: "12th c. / 1814",
        era: "ani-roots",
        universalEra: "medieval",
        tradition: "roots-auteur",
        tagline: "Establishes sequential ink-brush storytelling, motion lines, and expressive caricature in Japanese visual art.",
        summary:
          "From Heian-era frolicking animal scrolls to Hokusai's woodblock sketchbooks (which popularized the word 'manga'), Japanese visual culture mastered dynamic line and sequential time long before celluloid.",
        repliesTo: [],
      },
      {
        id: "ani-early-shorts",
        title: "Early Cutout Shorts & Momotarō: Sacred Sailors",
        author: "Ōten Shimokawa, Jun'ichi Kōuchi & Mitsuyo Seo",
        year: "1917 / 1945",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Launches Japanese animation from chalkboard and paper cutouts to Japan's first feature-length anime.",
        summary:
          "Working independently of Disney's industrial cel pipeline, early Japanese animators pioneered economical cutout techniques and wartime feature-length ambition.",
        repliesTo: [
          {
            id: "ani-choju-ukiyoe",
            note: "Brings sequential ink caricature and folkloric visual humor into moving film.",
          },
        ],
      },
      {
        id: "ani-tezuka-manga",
        title: "New Treasure Island & Astro Boy (Tetsuwan Atom)",
        author: "Osamu Tezuka",
        year: "1947 / 1952",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Imports cinematic close-ups, pan-shots, and tragic empathy into manga—earning Tezuka the title 'God of Manga.'",
        summary:
          "Breaking out of four-panel gag strips, Tezuka used film-style pacing and soulful robots to build Japan's modern story-manga grammar.",
        repliesTo: [
          {
            id: "ani-choju-ukiyoe",
            note: "Modernizes Japanese sequential drawing with cinematic framing and multi-page pacing.",
          },
        ],
      },
      {
        id: "ani-toei-hakujaden",
        title: "The White Serpent & Horus, Prince of the Sun",
        author: "Toei Animation (Taiji Yabushita & Isao Takahata)",
        year: "1958 / 1968",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Builds Japan's full-animation theatrical studio—before Takahata and Miyazaki break Disney formulas with Horus.",
        summary:
          "Hakujaden launched Toei's color feature era, while Horus forged a collaborative, socially conscious auteur model that birthed Studio Ghibli's core team.",
        repliesTo: [
          {
            id: "ani-early-shorts",
            note: "Scales early Japanese animation into industrial full-color theatrical features.",
          },
        ],
      },
      {
        id: "ani-tezuka-mushi",
        title: "Astro Boy (TV Anime & Limited Animation)",
        author: "Osamu Tezuka & Mushi Production",
        year: "1963",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Invents weekly TV anime economics through limited animation, banked cels, and serialized manga adaptation.",
        summary:
          "By trading Disney-style 24-fps fluidity for expressive poses, camera pans, and tight weekly budgets, Mushi Pro created the commercial engine of the anime industry.",
        repliesTo: [
          {
            id: "ani-tezuka-manga",
            note: "Adapts Tezuka's flagship manga into weekly serialized television.",
          },
          {
            id: "ani-toei-hakujaden",
            note: "Answers Toei's expensive theatrical full animation with lean weekly limited animation.",
          },
        ],
      },
      {
        id: "ani-gekiga",
        title: "Gekiga, Kamui & GeGeGe no Kitarō",
        author: "Yoshihiro Tatsumi, Sanpei Shirato & Shigeru Mizuki",
        year: "1957–1968",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "seinen-dark",
        tagline: "Rebels against Tezuka's juvenile manga with 'dramatic pictures' (gekiga) of class struggle, crime, and yōkai folklore.",
        summary:
          "Aimed at older working-class readers, gekiga proved manga could carry gritty realism, historical tragedy, and folkloric eerie darkness.",
        repliesTo: [
          {
            id: "ani-tezuka-manga",
            note: "Reacts against Tezuka's round-eyed children's style with gritty adult realism.",
          },
        ],
      },
      {
        id: "ani-ashita-no-joe",
        title: "Ashita no Joe (Tomorrow's Joe)",
        author: "Ikki Kajiwara, Tetsuya Chiba & Osamu Dezaki",
        year: "1968 / 1970",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "shonen-action",
        tagline: "Turns boxing into existential shōnen tragedy while Dezaki pioneers 'postcard memories,' split-screens, and dramatic lighting.",
        summary:
          "Joe Yabuki became an anti-establishment icon for 1970s Japanese youth, while Osamu Dezaki's stark pastel freeze-frames transformed limited animation into high art.",
        repliesTo: [
          {
            id: "ani-gekiga",
            note: "Fuses gekiga's working-class grit with serialized shōnen sports drama.",
          },
          {
            id: "ani-tezuka-mushi",
            note: "Dezaki turns limited animation's budget constraints into iconic dramatic freeze-frames.",
          },
        ],
      },
      {
        id: "ani-lupin-shojo",
        title: "Lupin III & The Year 24 Group (The Rose of Versailles)",
        author: "Monkey Punch, Moto Hagio & Riyoko Ikeda",
        year: "1967–1972",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "shojo-mahou",
        tagline: "Breaks manga and anime wide open for adult caper style (Lupin) and psychological shōjo interiority (Year 24 Group).",
        summary:
          "Female mangaka like Moto Hagio and Riyoko Ikeda revolutionized page layouts with floating panels, internal monologue, and gender-bending historical tragedy.",
        repliesTo: [
          {
            id: "ani-tezuka-manga",
            note: "Expands Tezuka's Princess Knight into complex psychological shōjo and adult caper cinema.",
          },
          {
            id: "ani-toei-hakujaden",
            note: "Takahata and Miyazaki bring Toei's fluid craft to Lupin III's TV revolution.",
          },
        ],
      },

      {
        id: "ani-golgo-lone-wolf",
        title: "Lone Wolf and Cub & Golgo 13",
        author: "Kazuo Koike & Goseki Kojima; Takao Saito",
        year: "1968 / 1970",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "seinen-dark",
        tagline: "Raises adult gekiga into monumental samurai tragedy and global assassination noir.",
        summary:
          "Koike's cinematic pacing and Kojima's sumi-ink brushwork in Lone Wolf and Cub influenced generations of comic artists and film directors worldwide.",
        repliesTo: [
          {
            id: "ani-gekiga",
            note: "Brings gekiga's adult realism to masterwork historical swordplay and noir.",
          },
        ],
      },
      {
        id: "ani-doraemon-fujiko",
        title: "Doraemon",
        author: "Fujiko F. Fujio",
        year: "1969 / 1979",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Turns a lazy boy's 22nd-century robot cat and pocket gadgets into Japan's most beloved everyday-fantasy institution.",
        summary:
          "Fujiko F. Fujio perfected gentle 'SF' ('sukoshi fushigi'—a little mysterious) comedy that shaped every Japanese childhood.",
        repliesTo: [
          {
            id: "ani-tezuka-manga",
            note: "Carries Tezuka's humanist robot warmth into everyday suburban family comedy.",
          },
        ],
      },
      {
        id: "ani-barefoot-gen",
        title: "Barefoot Gen (Hadashi no Gen)",
        author: "Keiji Nakazawa",
        year: "1973 / 1983",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "seinen-dark",
        tagline: "Bears unflinching autobiographical witness to the Hiroshima atomic bombing in serialized shōnen manga and film.",
        summary:
          "Nakazawa used manga's raw immediacy to confront war trauma, nuclear devastation, and postwar resilience.",
        repliesTo: [
          {
            id: "ani-gekiga",
            note: "Channels gekiga's documentary urgency into autobiographical war testimony.",
          },
        ],
      },
      {
        id: "ani-heidi-wmt",
        title: "Heidi, Girl of the Alps & Anne of Green Gables",
        author: "Isao Takahata & Hayao Miyazaki (Nippon Animation)",
        year: "1974–1979",
        era: "ani-roots",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "World Masterpiece Theater proves weekly TV anime can sustain patient, naturalistic character acting and everyday domestic detail.",
        summary:
          "Before Studio Ghibli, Takahata and Miyazaki scouted European locations to animate bread, chores, and seasons with unprecedented realism.",
        repliesTo: [
          {
            id: "ani-toei-hakujaden",
            note: "Applies Toei-trained theatrical craft to weekly literary adaptations.",
          },
          {
            id: "ani-tezuka-mushi",
            note: "Reforms weekly TV animation's frantic shortcuts with careful layout and observation.",
          },
        ],
      },

      // === ERA 2: SUPER ROBOTS, REAL ROBOTS & SPACE OPERAS (12) ===
      {
        id: "ani-nagai-devilman",
        title: "Devilman & Mazinger Z",
        author: "Go Nagai",
        year: "1972",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Invents both the piloted giant robot (Mazinger Z) and apocalyptic demon-fusion horror (Devilman) in one year.",
        summary:
          "Nagai put a human pilot inside the mecha cockpit and unleashed visceral gore and moral nihilism in Devilman, laying twin cornerstones of modern anime.",
        repliesTo: [
          {
            id: "ani-tezuka-mushi",
            note: "Replaces Astro Boy's benevolent robot-child with piloted super robots and apocalyptic horror.",
          },
          {
            id: "ani-gekiga",
            note: "Brings gekiga's dark violence into mainstream weekly shōnen magazines.",
          },
        ],
      },
      {
        id: "ani-yamato",
        title: "Space Battleship Yamato",
        author: "Yoshinobu Nishizaki & Leiji Matsumoto",
        year: "1974",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Proves serialized space opera could attract teenagers and adults, igniting Japan's first organized anime fandom.",
        summary:
          "Turning a sunken WWII battleship into a desperate interstellar ark, Yamato showed TV anime could sustain season-long tragic stakes and theatrical revivals.",
        repliesTo: [
          {
            id: "ani-tezuka-mushi",
            note: "Demonstrates anime's core audience has grown beyond young children.",
          },
          {
            id: "ani-ashita-no-joe",
            note: "Carries serialized tragic melodrama into cosmic space opera.",
          },
        ],
      },
      {
        id: "ani-gundam",
        title: "Mobile Suit Gundam",
        author: "Yoshiyuki Tomino",
        year: "1979",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Replaces mythic 'super robots' with 'real robots'—mass-produced military hardware inside morally gray civil war.",
        summary:
          "Despite lukewarm initial ratings, Gundam's realistic logistics, teenage trauma, and Gunpla model-kit phenomenon permanently redefined mecha anime.",
        repliesTo: [
          {
            id: "ani-nagai-devilman",
            note: "Deconstructs Mazinger Z's invincible super robot into vulnerable military hardware.",
          },
          {
            id: "ani-yamato",
            note: "Deepens Yamato's war-memory space opera into anti-war political complexity.",
          },
        ],
      },
      {
        id: "ani-miyazaki-lupin-nausicaa",
        title: "The Castle of Cagliostro & Nausicaä of the Valley of the Wind",
        author: "Hayao Miyazaki",
        year: "1979 / 1984",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Fuses kinetic aerial wonder, ecological dread, and strong-willed heroines to launch Studio Ghibli.",
        summary:
          "Before founding Ghibli, Miyazaki perfected buoyant adventure in Cagliostro and serialized his sprawling ecological epic Nausicaä in Animage.",
        repliesTo: [
          {
            id: "ani-toei-hakujaden",
            note: "Carries Toei's theatrical animation craft into independent auteur cinema.",
          },
          {
            id: "ani-lupin-shojo",
            note: "Transforms Lupin III into romantic storybook adventure in Cagliostro.",
          },
        ],
      },
      {
        id: "ani-macross",
        title: "Super Dimension Fortress Macross",
        author: "Shōji Kawamori & Studio Nue",
        year: "1982",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Crosses transforming variable fighters ('Macross missile circus') with pop-idol culture and a love triangle.",
        summary:
          "Studio Nue and young Gainax-era animators fused intricate mechanical design with idol music as a literal peace weapon.",
        repliesTo: [
          {
            id: "ani-gundam",
            note: "Riffs on Gundam's real-robot warfare by adding transforming jets and pop culture.",
          },
        ],
      },
      {
        id: "ani-urusei-oshii",
        title: "Urusei Yatsura & Beautiful Dreamer",
        author: "Rumiko Takahashi & Mamoru Oshii",
        year: "1981 / 1984",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "otaku-modern",
        tagline: "Takahashi invents modern rom-com archetypes while Oshii turns a slapstick adaptation into a surrealist time-loop meditation.",
        summary:
          "Takahashi's Lum set the template for tsundere/sci-fi rom-com, while Oshii's Beautiful Dreamer proved directorial vision could subvert franchise comedy.",
        repliesTo: [
          {
            id: "ani-lupin-shojo",
            note: "Combines breezy ensemble comedy with subversive directorial style.",
          },
        ],
      },
      {
        id: "ani-dragon-ball",
        title: "Dragon Ball & Dragon Ball Z",
        author: "Akira Toriyama",
        year: "1984 / 1986",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "shonen-action",
        tagline: "Codifies the modern battle-shōnen template: training arcs, escalating power transformations, tournaments, and kinetic panel flow.",
        summary:
          "Starting as a playful Journey to the West martial-arts gag adventure, Toriyama's crisp, legible choreography became the blueprint for Weekly Shōnen Jump.",
        repliesTo: [
          {
            id: "ani-ashita-no-joe",
            note: "Replaces Ashita no Joe's grim boxing tragedy with joyful martial escalation and tournament arcs.",
          },
          {
            id: "ani-tezuka-manga",
            note: "Inherits Tezuka's rounded clarity while pioneering explosive kinetic action.",
          },
        ],
      },
      {
        id: "ani-hokuto-jojo",
        title: "Fist of the North Star & JoJo's Bizarre Adventure",
        author: "Buronson & Tetsuo Hara; Hirohiko Araki",
        year: "1983 / 1987",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "shonen-action",
        tagline: "Shifts shōnen combat from muscular Mad Max martial arts (Hokuto) to tactical Stand mindgames and high-fashion poses (JoJo).",
        summary:
          "Araki began in the hyper-muscular Hokuto mold before inventing Stands—turning battles into clever spatial and psychological puzzles.",
        repliesTo: [
          {
            id: "ani-gekiga",
            note: "Channels hyper-detailed gekiga anatomy into operatic shōnen violence.",
          },
          {
            id: "ani-dragon-ball",
            note: "JoJo pivots from raw ki power-scaling to tactical Stand ability matchups.",
          },
        ],
      },

      {
        id: "ani-daicon-gainax",
        title: "DAICON III & IV Opening Animations",
        author: "Hideaki Anno, Hiroyuki Yamaga & Daicon Film",
        year: "1981 / 1983",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "otaku-modern",
        tagline: "Amateur sci-fi convention shorts announce the arrival of the 'otaku' generation of animators—birthing Studio Gainax.",
        summary:
          "Young fans including Hideaki Anno crammed Gundam, Yamato, and Macross homages into blistering hand-drawn animation that stunned the industry.",
        repliesTo: [
          {
            id: "ani-yamato",
            note: "Channels Yamato-era fan passion into amateur-turned-pro animation.",
          },
          {
            id: "ani-gundam",
            note: "Celebrates and remixes Gundam's mecha boom.",
          },
          {
            id: "ani-macross",
            note: "Shares Macross's young studio-fan energy and explosive missile choreography.",
          },
        ],
      },
      {
        id: "ani-angel-egg-ova",
        title: "Dallos & Angel's Egg (Tenshi no Tamago)",
        author: "Mamoru Oshii & Yoshitaka Amano",
        year: "1983–1985",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Launches the direct-to-video OVA market (Dallos) and turns it into wordless gothic theological allegory (Angel's Egg).",
        summary:
          "Home video freed directors from TV broadcast sponsors, allowing Oshii and Amano to craft haunting, dialogue-free experimental cinema.",
        repliesTo: [
          {
            id: "ani-urusei-oshii",
            note: "Oshii pivots from broadcast comedy into stark, personal OVA filmmaking.",
          },
          {
            id: "ani-gundam",
            note: "Dallos extends Gundam-style sci-fi rebellion into direct-to-video OVAs.",
          },
        ],
      },
      {
        id: "ani-saint-seiya-captain",
        title: "Captain Tsubasa & Saint Seiya",
        author: "Yōichi Takahashi & Masami Kurumada",
        year: "1981 / 1986",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "shonen-action",
        tagline: "Globalizes Jump sports melodrama (Captain Tsubasa) and mythic armor-clad shōnen brotherhood (Saint Seiya).",
        summary:
          "Alongside Dragon Ball, Takahashi and Kurumada's operatic special moves captivated Latin America, Europe, and Asia.",
        repliesTo: [
          {
            id: "ani-ashita-no-joe",
            note: "Captain Tsubasa turns Ashita no Joe's sports grit into joyful global soccer myth.",
          },
          {
            id: "ani-dragon-ball",
            note: "Saint Seiya pairs Weekly Shōnen Jump escalation with mythic zodiac armor.",
          },
        ],
      },
      {
        id: "ani-junji-ito",
        title: "The Drifting Classroom, Tomie & Uzumaki",
        author: "Kazuo Umezu & Junji Ito",
        year: "1987 / 1998",
        era: "ani-mecha-boom",
        universalEra: "twentieth-century",
        tradition: "seinen-dark",
        tagline: "Turns obsessive ink-line crosshatching into uncanny Japanese body horror and cosmic geometry.",
        summary:
          "Building on Umezu's visceral terror, Junji Ito transformed everyday towns and spirals into unforgettable nightmares of absurd dread.",
        repliesTo: [
          {
            id: "ani-gekiga",
            note: "Pushes gekiga's eerie linework into full surrealist horror.",
          },
          {
            id: "ani-nagai-devilman",
            note: "Shares Devilman's bodily mutation and apocalyptic unease.",
          },
        ],
      },

      // === ERA 3: BUBBLE-ERA OVA, CYBERPUNK & STUDIO GHIBLI (12) ===
      {
        id: "ani-takahata-ghibli",
        title: "Grave of the Fireflies & My Neighbor Totoro",
        author: "Isao Takahata & Hayao Miyazaki",
        year: "1988",
        era: "ani-bubble-golden",
        universalEra: "twentieth-century",
        tradition: "roots-auteur",
        tagline: "Releases a double bill of devastating war realism and nostalgic pastoral magic, cementing Studio Ghibli's stature.",
        summary:
          "Takahata's unsentimental wartime tragedy and Miyazaki's quiet rural spirit world demonstrated animation's unmatched emotional range.",
        repliesTo: [
          {
            id: "ani-miyazaki-lupin-nausicaa",
            note: "Brings Ghibli's collaborative craft to a landmark 1988 theatrical double feature.",
          },
        ],
      },
      {
        id: "ani-akira",
        title: "Akira",
        author: "Katsuhiro Ōtomo",
        year: "1988",
        era: "ani-bubble-golden",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Unleashes Bubble-era budgets onto 24-fps hand-drawn cyberpunk destruction, reshaping global animation forever.",
        summary:
          "Pre-scored dialogue, 327 custom colors, and Neo-Tokyo's psychic body horror shattered Western stereotypes of cartoons and ignited the 1990s anime boom.",
        repliesTo: [
          {
            id: "ani-nagai-devilman",
            note: "Shares Devilman's apocalyptic bodily mutation and youth-gang dread.",
          },
          {
            id: "ani-gundam",
            note: "Carries mecha-era urban destruction into gritty biological cyberpunk.",
          },
        ],
      },
      {
        id: "ani-berserk",
        title: "Berserk",
        author: "Kentaro Miura",
        year: "1989",
        era: "ani-bubble-golden",
        universalEra: "twentieth-century",
        tradition: "seinen-dark",
        tagline: "Raises dark-fantasy manga linework and tragic fatalism to monumental gothic heights.",
        summary:
          "Through Guts, Griffith, and the Band of the Hawk, Miura fused medieval mercenary grit with Lovecraftian cosmic horror, influencing decades of dark fantasy.",
        repliesTo: [
          {
            id: "ani-nagai-devilman",
            note: "Directly inherits Devilman's demonic betrayal and doomed friendship.",
          },
          {
            id: "ani-hokuto-jojo",
            note: "Adapts towering muscular silhouettes into visceral dark-fantasy swordplay.",
          },
        ],
      },
      {
        id: "ani-sailor-moon",
        title: "Sailor Moon",
        author: "Naoko Takeuchi & Junichi Sato / Kunihiko Ikuhara",
        year: "1991 / 1992",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "shojo-mahou",
        tagline: "Merges magical-girl transformations with Super Sentai team combat, becoming a global shōjo phenomenon.",
        summary:
          "Takeuchi and Toei's directors fused fashion-conscious shōjo romance with monster-of-the-week team action, laying the foundation for modern magical-girl anime.",
        repliesTo: [
          {
            id: "ani-lupin-shojo",
            note: "Updates classic shōjo romance and visual flair for 1990s team action.",
          },
        ],
      },
      {
        id: "ani-yuyu-hxh",
        title: "Yu Yu Hakusho & Hunter × Hunter",
        author: "Yoshihiro Togashi",
        year: "1990 / 1998",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Codifies rule-bound combat systems (Nen) and subverts cheerful shōnen tropes with psychological darkness.",
        summary:
          "Togashi perfected Jump's tournament arc in Yu Yu Hakusho, then systematically dismantled it in Hunter × Hunter with Nen vows, asymmetrical fights, and Chimera Ant moral ambiguity.",
        repliesTo: [
          {
            id: "ani-dragon-ball",
            note: "Evolves Dragon Ball's tournament escalation into intricate Nen rule-systems.",
          },
          {
            id: "ani-hokuto-jojo",
            note: "Deepens JoJo's tactical ability fights with strict cost-and-condition mechanics.",
          },
        ],
      },
      {
        id: "ani-ghost-in-the-shell",
        title: "Ghost in the Shell",
        author: "Masamune Shirow & Mamoru Oshii",
        year: "1989 / 1995",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Turns Shirow's dense cyberpunk manga into Oshii's meditative, philosophical symphony on cyborg identity and the Net.",
        summary:
          "With Kenji Kawai's choral score and seamless early digital compositing, Oshii asked what remains of human 'ghost' when bodies and memories are wholly networked.",
        repliesTo: [
          {
            id: "ani-akira",
            note: "Answers Akira's kinetic urban fury with quiet, haunted cybernetic philosophy.",
          },
          {
            id: "ani-urusei-oshii",
            note: "Expands Oshii's dreamlike framing into flagship cyberpunk cinema.",
          },
        ],
      },
      {
        id: "ani-evangelion",
        title: "Neon Genesis Evangelion",
        author: "Hideaki Anno & Gainax",
        year: "1995",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Shatters the teenage mecha-pilot fantasy with clinical depression, Freudian dread, and raw experimental editing.",
        summary:
          "Evangelion forced the anime industry to look inward—turning giant-robot battles into a mirror of otaku isolation and Hedgehog's Dilemma intimacy.",
        repliesTo: [
          {
            id: "ani-nagai-devilman",
            note: "Channels Devilman's apocalyptic dread and psychic collapse.",
          },
          {
            id: "ani-gundam",
            note: "Pushes Gundam's reluctant teen pilot into full psychological breakdown.",
          },
          {
            id: "ani-macross",
            note: "Gainax veterans invert Macross's upbeat mecha fandom into existential crisis.",
          },
        ],
      },
      {
        id: "ani-monster-urasawa",
        title: "Monster",
        author: "Naoki Urasawa",
        year: "1994",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Proves manga can sustain a Hitchcockian Cold War moral thriller without fantasy powers or sci-fi spectacle.",
        summary:
          "Following a Japanese neurosurgeon across post-reunification Germany, Urasawa elevated grounded seinen suspense into prestige literary drama.",
        repliesTo: [
          {
            id: "ani-tezuka-manga",
            note: "Urasawa inherits Tezuka's humanist moral gravity (later adapting Astro Boy into Pluto).",
          },
          {
            id: "ani-gekiga",
            note: "Brings gekiga realism into contemporary European crime thriller form.",
          },
        ],
      },

      {
        id: "ani-logh",
        title: "Legend of the Galactic Heroes",
        author: "Yoshiki Tanaka & Noboru Ishiguro",
        year: "1988–1997",
        era: "ani-bubble-golden",
        universalEra: "twentieth-century",
        tradition: "mecha-scifi",
        tagline: "Turns a 110-episode OVA into a symphonic political debate between flawed democracy and enlightened autocracy.",
        summary:
          "Scored by Mahler and Bruckner, Tanaka's galactic epic pitted Reinhard von Lohengramm against Yang Wen-li in anime's grandest war-and-statecraft saga.",
        repliesTo: [
          {
            id: "ani-yamato",
            note: "Elevates 1970s space opera into adult political philosophy and fleet tactics.",
          },
          {
            id: "ani-gundam",
            note: "Deepens Gundam's war-torn political grayness across a 110-episode OVA.",
          },
          {
            id: "ani-angel-egg-ova",
            note: "Uses the direct-to-video OVA format for uncompromising adult scale.",
          },
        ],
      },
      {
        id: "ani-slam-dunk",
        title: "Slam Dunk",
        author: "Takehiko Inoue",
        year: "1990",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Replaces fantastical sports superpowers with grounded basketball mechanics, realistic anatomy, and delinquent heart.",
        summary:
          "Inoue's breathtaking court choreography and refusal of cheap tournament miracles redefined modern sports manga.",
        repliesTo: [
          {
            id: "ani-ashita-no-joe",
            note: "Inherits Ashita no Joe's working-class rebel spirit inside team sports.",
          },
          {
            id: "ani-saint-seiya-captain",
            note: "Answers fantastical 1980s sports moves with grounded realism and anatomy.",
          },
        ],
      },
      {
        id: "ani-patlabor2",
        title: "Patlabor 2: The Movie",
        author: "Headgear & Mamoru Oshii",
        year: "1993",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Uses real-robot police mechs to stage a chillingly realistic political thriller on Japan's postwar 'unjust peace.'",
        summary:
          "Nearly devoid of robot fights, Oshii's snowy Tokyo thriller treated mecha design as a lens on constitutional pacifism and media warfare.",
        repliesTo: [
          {
            id: "ani-gundam",
            note: "Pushes 'real robot' geopolitics into contemporary Japanese security realism.",
          },
          {
            id: "ani-angel-egg-ova",
            note: "Combines Oshii's meditative pacing with grounded military-political intrigue.",
          },
        ],
      },
      {
        id: "ani-clamp-sakura",
        title: "Cardcaptor Sakura",
        author: "CLAMP & Morio Asaka (Madhouse)",
        year: "1996 / 1998",
        era: "ani-bubble-golden",
        universalEra: "later",
        tradition: "shojo-mahou",
        tagline: "Refines magical-girl storytelling with gentle empathy, non-violent card capture, and luminous costume design.",
        summary:
          "Moving away from Sailor Moon's villain-blasting battles, CLAMP and Madhouse centered inclusive love and everyday emotional care.",
        repliesTo: [
          {
            id: "ani-lupin-shojo",
            note: "Extends Year 24 Group shōjo sensitivity into modern magical-girl warmth.",
          },
          {
            id: "ani-sailor-moon",
            note: "Softens Sailor Moon's team combat into gentle, fashion-rich card capture.",
          },
        ],
      },

      // === ERA 4: POST-EVANGELION SURREALISM, PRESTIGE & GLOBAL BOOM (13) ===
      {
        id: "ani-utena",
        title: "Revolutionary Girl Utena",
        author: "Kunihiko Ikuhara & Be-Papas",
        year: "1997",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "shojo-mahou",
        tagline: "Deconstructs fairy-tale prince tropes and shōjo symbolism with avant-garde theatrical repetition.",
        summary:
          "Stepping out from Sailor Moon, Ikuhara turned duel staircases, shadow puppets, and queer longing into a radical feminist critique of patriarchy.",
        repliesTo: [
          {
            id: "ani-sailor-moon",
            note: "Ikuhara deconstructs Sailor Moon's fairy-tale romance from within shōjo aesthetics.",
          },
          {
            id: "ani-evangelion",
            note: "Shares Evangelion's late-1990s psychological deconstruction of genre clichés.",
          },
        ],
      },
      {
        id: "ani-one-piece",
        title: "One Piece",
        author: "Eiichiro Oda",
        year: "1997–Present",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Rebuilds the grand mythic adventure on cartoon rubberiness, geopolitical worldbuilding, and found-family freedom.",
        summary:
          "Against late-1990s cynicism, Oda crafted a multi-decade pirate odyssey weaving slapstick, historical oppression, and unforgettable emotional payoffs.",
        repliesTo: [
          {
            id: "ani-dragon-ball",
            note: "Inherits Toriyama's joyful clarity while expanding into vast political worldbuilding.",
          },
        ],
      },
      {
        id: "ani-cowboy-bebop",
        title: "Cowboy Bebop",
        author: "Shinichirō Watanabe & Sunrise",
        year: "1998",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Fuses jazz, Hong Kong noir, and melancholy westerns into episodic space-bounty-hunter cool.",
        summary:
          "Scored by Yoko Kanno, Cowboy Bebop proved an original TV anime could speak fluently to global cinema and music lovers via Adult Swim and Toonami.",
        repliesTo: [
          {
            id: "ani-lupin-shojo",
            note: "Channels Lupin III's jazz-soaked episodic caper cool into space noir.",
          },
          {
            id: "ani-evangelion",
            note: "Answers Eva's frantic introspection with cool, bruised adult fatalism.",
          },
        ],
      },
      {
        id: "ani-lain-flcl",
        title: "Serial Experiments Lain & FLCL",
        author: "Chiaki J. Konaka / Ryūtarō Nakamura & Kazuya Tsurumaki",
        year: "1998 / 2000",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Explodes late-night anime into haunted internet-dissociation (Lain) and manic six-episode Gainax coming-of-age (FLCL).",
        summary:
          "Lain foresaw online identity collapse in powerline hums, while FLCL compressed adolescent longing into hyper-kinetic sakuga and Pillows rock.",
        repliesTo: [
          {
            id: "ani-ghost-in-the-shell",
            note: "Lain shrinks Ghost in the Shell's global Net paranoia into a teenager's bedroom.",
          },
          {
            id: "ani-evangelion",
            note: "FLCL answers Evangelion's trauma with manic, cathartic Gainax exuberance.",
          },
        ],
      },
      {
        id: "ani-naruto-bleach",
        title: "Naruto & Bleach",
        author: "Masashi Kishimoto & Tite Kubo",
        year: "1999 / 2001",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Drives anime's 2000s global breakthrough with ninja-bond rivalries, stylish sword-poetry, and sakuga fight choreography.",
        summary:
          "Alongside One Piece, Kishimoto and Kubo defined the global 'Big Three' era—bridging Dragon Ball's lineage with modern emotional trauma and sleek character design.",
        repliesTo: [
          {
            id: "ani-dragon-ball",
            note: "Carries Jump's battle-shōnen torch into the 2000s global streaming wave.",
          },
          {
            id: "ani-yuyu-hxh",
            note: "Naruto draws Sasuke's clan vengeance and tournament exams from Togashi's blueprint.",
          },
        ],
      },
      {
        id: "ani-kon-satoshi",
        title: "Perfect Blue, Paranoia Agent & Paprika",
        author: "Satoshi Kon",
        year: "1997 / 2006",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Uses razor-sharp match-cut editing to collapse idol media, collective delusion, and shared dreams.",
        summary:
          "Kon treated animation's total control over the frame as a scalpel for dissecting modern Japanese media hysteria and fractured identity.",
        repliesTo: [
          {
            id: "ani-akira",
            note: "Emerged from Ōtomo's circle to turn animation inward toward psychological reality.",
          },
          {
            id: "ani-urusei-oshii",
            note: "Shares Oshii's fascination with illusion, urban solitude, and reality's seams.",
          },
        ],
      },
      {
        id: "ani-azuma-database",
        title: "Otaku: Japan's Database Animals",
        author: "Hiroki Azuma",
        year: "2001",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Theorizes post-Evangelion otaku culture as 'database consumption'—combining modular moe traits rather than grand narratives.",
        summary:
          "Azuma diagnosed a generational shift from grand ideological stories (Gundam, Eva) to remixable character elements ('moe' archetypes and visual novels).",
        repliesTo: [
          {
            id: "ani-evangelion",
            note: "Reads Evangelion as the last grand narrative before database-driven moe culture.",
          },
        ],
      },
      {
        id: "ani-fma",
        title: "Fullmetal Alchemist (Brotherhood)",
        author: "Hiromu Arakawa",
        year: "2001 / 2009",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Pairs tight 'equivalent exchange' alchemy rules with a disciplined, politically coherent anti-imperialist shōnen plot.",
        summary:
          "Arakawa proved serialized battle manga did not have to stretch indefinitely—delivering mystery, war-crime accountability, and moral closure.",
        repliesTo: [
          {
            id: "ani-yuyu-hxh",
            note: "Applies strict rule-bound magic ('equivalent exchange') to shōnen stakes.",
          },
          {
            id: "ani-dragon-ball",
            note: "Answers endless power creep with a tightly plotted, finite ensemble narrative.",
          },
        ],
      },
      {
        id: "ani-death-note-geass",
        title: "Death Note & Code Geass",
        author: "Tsugumi Ohba & Takeshi Obata; Ichirō Ōkouchi & Gorō Taniguchi",
        year: "2003 / 2006",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Replaces fistfights with cat-and-mouse genius mindgames and morally compromised antiheroes.",
        summary:
          "Death Note turned two geniuses' notebook chess match into global obsession, while Code Geass fused theatrical rebellion with Gundam-style mecha.",
        repliesTo: [
          {
            id: "ani-monster-urasawa",
            note: "Brings psychological thriller cat-and-mouse tension into mainstream shōnen/TV anime.",
          },
          {
            id: "ani-gundam",
            note: "Code Geass remixes Gundam's masked antihero into operatic high-stakes rebellion.",
          },
        ],
      },

      {
        id: "ani-gits-sac",
        title: "Ghost in the Shell: Stand Alone Complex",
        author: "Kenji Kamiyama (Production I.G)",
        year: "2002",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Coins 'stand alone complex'—leaderless meme-driven copycats without an original—inside prestige cyberpunk TV.",
        summary:
          "Bridging Shirow's procedural police tone and Oshii's philosophy, Kamiyama foresaw viral internet radicalization and institutional cover-ups.",
        repliesTo: [
          {
            id: "ani-ghost-in-the-shell",
            note: "Expands the 1995 film's networked identity into a 26-episode political procedural.",
          },
          {
            id: "ani-lain-flcl",
            note: "Deepens Lain's networked paranoia into viral 'stand alone complex' sociology.",
          },
        ],
      },
      {
        id: "ani-mushishi-aria",
        title: "Mushishi & Aria (Iyashikei / Healing Anime)",
        author: "Yuki Urushibara & Kozue Amano",
        year: "1999 / 2005",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Counters hyper-stimulated action with iyashikei ('healing' anime)—quiet nature spirits, mist, and slow wonder.",
        summary:
          "Urushibara's folkloric mushi journeys and Amano's Venetian Mars gondoliers turned peaceful attention into a restorative subgenre.",
        repliesTo: [
          {
            id: "ani-takahata-ghibli",
            note: "Continues Ghibli's animistic reverence for forest, water, and quiet observation.",
          },
          {
            id: "ani-heidi-wmt",
            note: "Revives World Masterpiece Theater's unhurried seasonal calm.",
          },
        ],
      },
      {
        id: "ani-gintama",
        title: "Gintama",
        author: "Hideaki Sorachi",
        year: "2003 / 2006",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Parodies every Weekly Shōnen Jump trope and fourth-wall anime budget joke while concealing genuine samurai pathos.",
        summary:
          "Sorachi's alien-occupied Edo turned meta-comedy into a surprisingly moving meditation on defeated friendships.",
        repliesTo: [
          {
            id: "ani-dragon-ball",
            note: "Lovingly lampoons Dragon Ball and Jump power-ups while honoring their heart.",
          },
          {
            id: "ani-one-piece",
            note: "Shares Jump camaraderie while exploding fourth-wall shōnen conventions.",
          },
          {
            id: "ani-urusei-oshii",
            note: "Inherits Takahashi's anything-goes slapstick ensemble comedy.",
          },
        ],
      },
      {
        id: "ani-clannad-key",
        title: "Clannad: After Story & Visual-Novel Anime",
        author: "Jun Maeda (Key) & Kyoto Animation",
        year: "2004 / 2007–2008",
        era: "ani-post-eva",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Adapts multi-route nakige ('crying game') visual novels into landmark family tragedy and adulthood melodrama.",
        summary:
          "Moving beyond high-school dating routes into marriage, work, and grief, Clannad: After Story proved bishōjo visual novels could carry mature pathos.",
        repliesTo: [
          {
            id: "ani-azuma-database",
            note: "Demonstrates that 'database' visual-novel archetypes can still sustain deep family tragedy.",
          },
          {
            id: "ani-urusei-oshii",
            note: "Evolves 1980s romantic-comedy archetypes into multi-route melodrama.",
          },
        ],
      },

      // === ERA 5: MOE CRAFT, META-DECONSTRUCTION & SAKUGA AUTEURS (13) ===
      {
        id: "ani-haruhi-kyoto",
        title: "The Melancholy of Haruhi Suzumiya & K-On!",
        author: "Kyoto Animation (Tatsuya Ishihara & Naoko Yamada)",
        year: "2006 / 2009",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Turns light-novel meta-comedy and 'slice-of-life' (nichijō-kei) high school tea time into luminous, detail-rich character acting.",
        summary:
          "By paying animators salaries instead of piece-rates, Kyoto Animation elevated everyday gestures, hair movement, and light into lush cinematic craft.",
        repliesTo: [
          {
            id: "ani-azuma-database",
            note: "Haruhi playfully self-references database tropes while KyoAni infuses moe with genuine craft.",
          },
          {
            id: "ani-urusei-oshii",
            note: "Updates school-club metafiction and Endless Eight repetition with KyoAni polish.",
          },
        ],
      },
      {
        id: "ani-gurren-lagann",
        title: "Tengen Toppa Gurren Lagann",
        author: "Hiroyuki Imaishi & Gainax / Studio Trigger",
        year: "2007",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Answers a decade of gloomy mecha deconstruction with unapologetic, galaxy-throwing super-robot affirmation.",
        summary:
          "Rejecting Evangelion's paralysis without forgetting loss, Imaishi's kinetic distortion and Trigger's signature bravura rebuilt hot-blooded mecha from the rubble.",
        repliesTo: [
          {
            id: "ani-evangelion",
            note: "Directly replies to Evangelion's despair with defiant, spiral-powered affirmation.",
          },
          {
            id: "ani-nagai-devilman",
            note: "Revives 1970s super-robot scale and Getter-style evolutionary energy.",
          },
        ],
      },
      {
        id: "ani-yuasa-tatami",
        title: "Mind Game, The Tatami Galaxy & Ping Pong the Animation",
        author: "Masaaki Yuasa",
        year: "2004 / 2010",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Embraces rubbery, rule-breaking distortion and mixed media to put expressive line above on-model polish.",
        summary:
          "From Mind Game's surreal burst to Ping Pong's raw charcoal energy, Yuasa proved anime could look wildly handmade and alive.",
        repliesTo: [
          {
            id: "ani-ashita-no-joe",
            note: "Ping Pong renews sports anime's existential soul through expressionist linework.",
          },
          {
            id: "ani-lain-flcl",
            note: "Extends late-1990s experimental freedom into unmistakable auteur animation.",
          },
        ],
      },
      {
        id: "ani-vagabond-vinland",
        title: "Vagabond & Vinland Saga",
        author: "Takehiko Inoue & Makoto Yukimura",
        year: "1998 / 2005",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Turns the blood-soaked warrior epic inward—asking what happens when a killer puts down the sword ('I have no enemies').",
        summary:
          "Inoue's brush-ink Miyamoto Musashi and Yukimura's Viking farming arc transformed seinen action into mature meditations on grace and nonviolence.",
        repliesTo: [
          {
            id: "ani-berserk",
            note: "Shifts dark-fantasy swordsmanship from endless vengeance toward quiet redemption.",
          },
        ],
      },
      {
        id: "ani-monogatari-shaft",
        title: "Bakemonogatari",
        author: "Nisio Isin & Akiyuki Shinbo (Shaft)",
        year: "2009",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Turns wordplay-heavy dialogue into avant-garde title cards, head-tilts, and minimalist architectural montage.",
        summary:
          "Shinbo and Studio Shaft solved static conversation scenes by treating TV anime like French New Wave collage.",
        repliesTo: [
          {
            id: "ani-azuma-database",
            note: "Pushes light-novel trope awareness into rapid-fire metafictional typography.",
          },
          {
            id: "ani-haruhi-kyoto",
            note: "Matches KyoAni's late-2000s light-novel prestige with radically stylized avant-garde cuts.",
          },
        ],
      },
      {
        id: "ani-madoka",
        title: "Puella Magi Madoka Magica",
        author: "Gen Urobuchi & Akiyuki Shinbo (Shaft)",
        year: "2011",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "shojo-mahou",
        tagline: "Does to the magical-girl genre what Evangelion did to mecha—exposing wish-fulfillment as thermodynamic entrapment.",
        summary:
          "With Urobuchi's fatalist script and Gekidan Inu Curry's collage witch labyrinths, Madoka turned cozy mahō shōjo conventions into cosmic tragedy.",
        repliesTo: [
          {
            id: "ani-sailor-moon",
            note: "Inverts Sailor Moon's bright magical-girl transformation into a Faustian bargain.",
          },
          {
            id: "ani-utena",
            note: "Extends Utena's theatrical critique of fairy-tale promises into cosmic horror.",
          },
          {
            id: "ani-evangelion",
            note: "Applies Evangelion's genre-deconstruction shock to the mahō shōjo canon.",
          },
        ],
      },
      {
        id: "ani-sao-isekai",
        title: "Sword Art Online & Re:Zero (The Modern Isekai Boom)",
        author: "Reki Kawahara & Tappei Nagatsuki",
        year: "2009 / 2012–2016",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Turns RPG stats and web-novel reincarnation ('isekai') into anime's dominant escapist—and self-critical—fantasy template.",
        summary:
          "SAO ignited VR-game fantasy at global scale, while Re:Zero weaponized save-scumming time loops to torture and humble its protagonist.",
        repliesTo: [
          {
            id: "ani-azuma-database",
            note: "Operationalizes JRPG stats and light-novel archetypes as a modular web-novel engine.",
          },
          {
            id: "ani-lain-flcl",
            note: "Shifts virtual-world anxieties from eerie 1990s cyberspace into MMORPG wish fulfillment.",
          },
        ],
      },
      {
        id: "ani-attack-on-titan",
        title: "Attack on Titan (Shingeki no Kyojin)",
        author: "Hajime Isayama",
        year: "2009 / 2013",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Grows from claustrophobic monster-survival action into a bleak geopolitical tragedy on cycles of historical hatred.",
        summary:
          "Powered by WIT Studio and MAPPA's kinetic 3D-rigged animation, Isayama's walled city flipped shōnen heroism into uneasy moral horror.",
        repliesTo: [
          {
            id: "ani-berserk",
            note: "Brings seinen-level dread, bodily carnage, and tragic determinism to global shōnen.",
          },
          {
            id: "ani-gundam",
            note: "Echoes Gundam's wartime cycles of vengeance across warring nations.",
          },
        ],
      },
      {
        id: "ani-yamada-silent-voice",
        title: "A Silent Voice (Koe no Katachi)",
        author: "Naoko Yamada (Kyoto Animation)",
        year: "2016",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Uses low-angle leg framing, shallow focus, and Kensuke Ushio's intimate score to depict guilt, bullying, and forgiveness.",
        summary:
          "Yamada translated KyoAni's slice-of-life sensitivity into devastating psychological cinema, proving quiet empathy could rival blockbuster spectacle.",
        repliesTo: [
          {
            id: "ani-haruhi-kyoto",
            note: "Directs Kyoto Animation's expressive character acting toward delicate emotional realism.",
          },
          {
            id: "ani-takahata-ghibli",
            note: "Continues Takahata's grounded, empathetic human portraiture in modern anime.",
          },
        ],
      },

      {
        id: "ani-hosoda",
        title: "The Girl Who Leapt Through Time, Summer Wars & Wolf Children",
        author: "Mamoru Hosoda",
        year: "2006 / 2009 / 2012",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Brings crisp digital-age family warmth and flat-shaded sakuga clarity to post-Ghibli theatrical anime.",
        summary:
          "Rising from Digimon and Madhouse, Hosoda bridged internet-era anxieties and rural family resilience in vibrant theatrical hits.",
        repliesTo: [
          {
            id: "ani-takahata-ghibli",
            note: "Carries Ghibli's theatrical family accessibility into the digital 2000s.",
          },
          {
            id: "ani-kon-satoshi",
            note: "Shares Madhouse-era crisp editing and virtual/real crossover themes.",
          },
        ],
      },
      {
        id: "ani-steins-gate",
        title: "Steins;Gate",
        author: "Chiyomaru Shikura / 5pb. & White Fox",
        year: "2009 / 2011",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Fuses Akihabara otaku culture, real-world internet conspiracy lore, and microwave time-travel tragedy.",
        summary:
          "Starting as a quirky visual-novel comedy before snapping into relentless causal grief, Steins;Gate became the quintessential 2010s sci-fi thriller.",
        repliesTo: [
          {
            id: "ani-lain-flcl",
            note: "Updates 1990s internet-paranoia sci-fi for Akihabara board culture.",
          },
          {
            id: "ani-clannad-key",
            note: "Applies Key-era visual-novel emotional stakes to hard time-loop tragedy.",
          },
          {
            id: "ani-azuma-database",
            note: "Self-consciously plays with Akihabara moe tropes before turning them tragic.",
          },
        ],
      },
      {
        id: "ani-haikyu-sports",
        title: "Haikyu!!",
        author: "Haruichi Furudate & Production I.G",
        year: "2012 / 2014",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Rebuilds sports anime without villains—celebrating volleyball tactics, teamwork, and pure joy in losing and growing.",
        summary:
          "Furudate's kinetic page layouts and Production I.G's fluid match animation made every opposing team deeply empathetic.",
        repliesTo: [
          {
            id: "ani-slam-dunk",
            note: "Inherits Slam Dunk's grounded athletic realism while stripping away villainous framing.",
          },
        ],
      },
      {
        id: "ani-march-comes-in",
        title: "March Comes in Like a Lion (3-gatsu no Lion)",
        author: "Chica Umino & Studio Shaft",
        year: "2007 / 2016",
        era: "ani-kyoto-deconstruction",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Merges shōjo emotional sensitivity with seinen shogi isolation and Shaft's expressive visual metaphor.",
        summary:
          "Umino's portrait of a teenage shogi prodigy battling depression turned everyday shared meals into life-saving grace.",
        repliesTo: [
          {
            id: "ani-monogatari-shaft",
            note: "Redirects Studio Shaft's stylized visual metaphors toward tender psychological healing.",
          },
          {
            id: "ani-lupin-shojo",
            note: "Channels classic shōjo interiority into modern seinen drama.",
          },
        ],
      },

      // === ERA 6: GLOBAL STREAMING, DARK SHŌNEN & POST-FANTASY (12) ===
      {
        id: "ani-shinkai",
        title: "Your Name (Kimi no Na wa)",
        author: "Makoto Shinkai",
        year: "2016",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "roots-auteur",
        tagline: "Turns hyper-detailed urban light, RADWIMPS pop, and post-3/11 disaster memory into a global box-office phenomenon.",
        summary:
          "Rising from solo indie animation, Shinkai captured millennial longing and disaster trauma in luminous, widely beloved theatrical melodrama.",
        repliesTo: [
          {
            id: "ani-takahata-ghibli",
            note: "Steps into post-Ghibli theatrical dominance with hyper-real modern backgrounds.",
          },
          {
            id: "ani-haruhi-kyoto",
            note: "Shares luminous high-school nostalgia and exquisite atmospheric lighting.",
          },
        ],
      },
      {
        id: "ani-mob-psycho",
        title: "Mob Psycho 100",
        author: "ONE & Yuzuru Tachikawa (Bones)",
        year: "2012 / 2016",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Subverts overpowered-protagonist tropes with paint-on-glass sakuga while arguing psychic gifts never replace kindness.",
        summary:
          "Studio Bones paired ONE's deadpan webcomic humility with explosive hand-drawn animation where emotional maturity matters more than power levels.",
        repliesTo: [
          {
            id: "ani-yuasa-tatami",
            note: "Embraces expressive distortion and experimental paint-on-glass over rigid model sheets.",
          },
          {
            id: "ani-dragon-ball",
            note: "Gently mocks power-scaling obsession in favor of self-acceptance.",
          },
        ],
      },
      {
        id: "ani-demon-slayer-jjk",
        title: "Demon Slayer & Jujutsu Kaisen",
        author: "ufotable & MAPPA (Koyoharu Gotouge / Gege Akutami)",
        year: "2019 / 2020",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Fuses ukiyo-e digital compositing and ruthless shōnen pacing to turn TV episodes into global theatrical blockbusters.",
        summary:
          "Demon Slayer shattered box-office records while Jujutsu Kaisen fused Togashi-style rule combat with relentless urban-horror sakuga.",
        repliesTo: [
          {
            id: "ani-yuyu-hxh",
            note: "Jujutsu Kaisen inherits Hunter × Hunter's binding-vow combat rules and dark edge.",
          },
          {
            id: "ani-naruto-bleach",
            note: "Carries Big Three exorcist/sword shōnen into the 4K digital compositing era.",
          },
        ],
      },
      {
        id: "ani-chainsaw-man",
        title: "Chainsaw Man",
        author: "Tatsuki Fujimoto",
        year: "2018 / 2022",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Crosses B-movie gore and cinephile pacing with an unvarnished look at poverty, exploitation, and small desires.",
        summary:
          "Fujimoto stripped Jump's hero of grand ideals—giving Denji humble dreams of jam on toast inside a vicious, cinematic devil-hunter world.",
        repliesTo: [
          {
            id: "ani-nagai-devilman",
            note: "Updates Devilman's half-devil tragedy for precarious modern youth.",
          },
          {
            id: "ani-lain-flcl",
            note: "Channels FLCL's chaotic adolescent irreverence into visceral horror-comedy.",
          },
        ],
      },
      {
        id: "ani-odd-taxi-bocchi",
        title: "Odd Taxi & Bocchi the Rock!",
        author: "Baku Kinoshita & Keiichirō Saitō",
        year: "2021 / 2022",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Proves original crime mysteries and mixed-media social-anxiety comedy can thrive outside shōnen/isekai formulas.",
        summary:
          "Odd Taxi hid sharp Tarantino-esque crime plotting behind animal avatars, while Bocchi turned K-On!'s band premise into claymation/glitch-art panic.",
        repliesTo: [
          {
            id: "ani-haruhi-kyoto",
            note: "Bocchi explodes K-On!'s gentle band club with frantic mixed-media anxiety.",
          },
          {
            id: "ani-kon-satoshi",
            note: "Odd Taxi echoes Kon's media-saturated urban mystery and unreliable framing.",
          },
        ],
      },
      {
        id: "ani-frieren",
        title: "Frieren: Beyond Journey's End",
        author: "Kanehito Yamada, Tsukasa Abe & Keiichirō Saitō (Madhouse)",
        year: "2020 / 2023",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Begins after the Demon King is already defeated—turning fantasy adventure into quiet grief, memory, and slow time.",
        summary:
          "Inverting decades of JRPG and isekai power-fantasy haste, Frieren follows an immortal elf learning too late to cherish fleeting human years.",
        repliesTo: [
          {
            id: "ani-sao-isekai",
            note: "Quietly repudiates disposable isekai questing with lived-in mortality and grief.",
          },
          {
            id: "ani-takahata-ghibli",
            note: "Brings Ghibli-like seasonal patience and quiet melancholy back to fantasy.",
          },
        ],
      },
      {
        id: "ani-dungeon-meshi",
        title: "Delicious in Dungeon (Dungeon Meshi)",
        author: "Ryōko Kui & Studio Trigger",
        year: "2014 / 2024",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Rebuilds classic RPG dungeon-crawling around ecology, food chains, and the humility of eating to survive.",
        summary:
          "Rather than treating dungeon monsters as XP pinatas, Kui designed a coherent biological ecosystem where cooking becomes worldbuilding.",
        repliesTo: [
          {
            id: "ani-sao-isekai",
            note: "Replaces video-game stat screens with grounded biological RPG ecology.",
          },
          {
            id: "ani-gurren-lagann",
            note: "Studio Trigger brings tactile expression and buoyant craft to Kui's meticulous world.",
          },
        ],
      },
      {
        id: "ani-industry-labor",
        title: "The Streaming Boom & Animator Labor Crisis",
        author: "Production Committees, Global Streaming & Sakuga Web-Gen",
        year: "2020–Present",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Collides record global streaming demand with crushed schedules, freelancer burnout, and a borderless web-gen animator wave.",
        summary:
          "As Netflix and Crunchyroll turn anime into a mainstream global industry, young freelance animators recruited over X/Twitter deliver jaw-dropping sakuga even as unsustainable studio schedules threaten the medium's foundation.",
        repliesTo: [
          {
            id: "ani-tezuka-mushi",
            note: "Inherits Mushi Pro's 1963 low-budget weekly crunch scaled to global streaming volume.",
          },
          {
            id: "ani-haruhi-kyoto",
            note: "Contrasts predatory production-committee crunch with KyoAni's salaried studio model.",
          },
          {
            id: "ani-demon-slayer-jjk",
            note: "Global blockbuster visuals spotlight the intense human labor behind modern sakuga.",
          },
        ],
      },
      {
        id: "ani-houseki-abyss",
        title: "Land of the Lustrous (Houseki no Kuni) & Made in Abyss",
        author: "Haruko Ichikawa (Orange) & Akihito Tsukushi",
        year: "2017",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "seinen-dark",
        tagline: "Uses luminous 3D CGI (Orange) and storybook watercolor innocence to stage Buddhist impermanence and abyssal horror.",
        summary:
          "Land of the Lustrous proved 3D CGI anime could achieve breathtaking expressive grace, while Made in Abyss contrasted cute character art with relentless descent.",
        repliesTo: [
          {
            id: "ani-madoka",
            note: "Extends Madoka's contrast between delicate visuals and brutal existential cost.",
          },
          {
            id: "ani-evangelion",
            note: "Houseki no Kuni echoes Evangelion's shattering identity and body transformation.",
          },
        ],
      },
      {
        id: "ani-kaguya-romcom",
        title: "Kaguya-sama: Love Is War",
        author: "Aka Akasaka & Shinichi Omata (A-1 Pictures)",
        year: "2015 / 2019",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "otaku-modern",
        tagline: "Crosses Death Note's hyper-dramatic mindgames with high-school rom-com to breathe fresh life into modern comedy.",
        summary:
          "Akasaka turned prideful confession avoidance into Death Note-style psychological warfare before letting genuine vulnerability win.",
        repliesTo: [
          {
            id: "ani-death-note-geass",
            note: "Parodies Death Note's over-the-top genius mindgames inside a school rom-com.",
          },
          {
            id: "ani-haruhi-kyoto",
            note: "Pairs ensemble school-council charm with inventive A-1 visual direction.",
          },
        ],
      },
      {
        id: "ani-cyberpunk-edgerunners",
        title: "Cyberpunk: Edgerunners",
        author: "Hiroyuki Imaishi & Studio Trigger",
        year: "2022",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "mecha-scifi",
        tagline: "Completes a global loop: Western tabletop/video-game cyberpunk remade through Studio Trigger's neon sakuga fury.",
        summary:
          "Commissioned by CD Projekt Red and Netflix, Edgerunners fused 1980s Akira/Bubble-era grit with Trigger's kinetic color and tragic street-kid ambition.",
        repliesTo: [
          {
            id: "ani-akira",
            note: "Revives Akira-era neon cybernetic body horror and urban speed.",
          },
          {
            id: "ani-gurren-lagann",
            note: "Channels Imaishi and Trigger's hyper-kinetic framing into tragic cyberpunk.",
          },
          {
            id: "ani-ghost-in-the-shell",
            note: "Inverts Ghost in the Shell's cool philosophy into street-level cyberpsychosis.",
          },
        ],
      },
      {
        id: "ani-dandadan-oshi",
        title: "Dandadan & Oshi no Ko",
        author: "Yukinobu Tatsu (Science SARU) & Aka Akasaka / Mengo Yokoyari",
        year: "2020–2024",
        era: "ani-global-streaming",
        universalEra: "later",
        tradition: "shonen-action",
        tagline: "Merges occult/alien screwball sakuga (Dandadan) and idol-industry revenge critique (Oshi no Ko) for the global streaming era.",
        summary:
          "Together they showcase 2020s manga/anime's genre-blurring agility—from Science SARU's kinetic color explosions to sharp media satire.",
        repliesTo: [
          {
            id: "ani-chainsaw-man",
            note: "Dandadan inherits Fujimoto-circle chaotic tonal whiplash and B-movie monsters.",
          },
          {
            id: "ani-yuasa-tatami",
            note: "Science SARU brings Yuasa's fearless mixed-media kineticism to Jump+ action.",
          },
          {
            id: "ani-kon-satoshi",
            note: "Oshi no Ko updates Perfect Blue's idol-industry critique for social-media fandom.",
          },
        ],
      },
    ],
  });
})();

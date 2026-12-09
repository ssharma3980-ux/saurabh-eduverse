/* Saurabh's EDUVERSE — list of games.
   To add a new game:
   1. Put its files in  games/class-<N>/<game-name>/index.html
   2. Put an 800x500 picture next to it called thumbnail.webp (or .png / .jpg)
   3. Add one line below. "topic" must be one of the keys in i18n.js (topics),
      or write the topic in English as "topicText".
   The website's Game Zone reads this file directly, so a new line here is all
   it takes for the game to appear on the site. */
window.EDU_GAMES = [
  { cls: 1,  path: 'class-1/plant-explorer-3d',       title: 'Plant Explorer 3D',             ch: 13, topicText: 'World of Plants', emoji: '🌳' },
  { cls: 1,  path: 'class-1/festival-islands-3d',     title: 'Festival Islands 3D',           ch: 12, topic: 'fest',    emoji: '🪔' },
  { cls: 1,  path: 'class-1/helper-town-express',     title: 'Helper Town Express',           ch: 10, topic: 'work',    emoji: '🛺' },
  { cls: 1,  path: 'class-1/pihus-sunny-day',         title: "Pihu's Sunny Day",              ch: 10, topicText: 'How do I Spend my Day?', emoji: '☀️' },
  { cls: 1,  path: 'class-1/times-mela',              title: 'Times Mela!',                   ch: 11, topicText: 'How Many Times? — repeated addition', emoji: '🎡' },
  { cls: 1,  path: 'class-1/riyas-money-market',      title: "Riya's Money Market",           ch: 12, topicText: 'How Much Can We Spend? — rupees & saving', emoji: '🪙' },
  { cls: 1,  path: 'class-1/utsav-express-3d',        title: 'Utsav Express 3D',              ch: 12, topicText: "Let's Celebrate — festival train", emoji: '🚂' },
  { cls: 1,  path: 'class-1/utsav-pattern-mela-3d',   title: 'Utsav Pattern Mela 3D',         ch: 9,  topicText: 'Patterns at Indian festivals', emoji: '🎨' },
  { cls: 2,  path: 'class-2/beach-bazaar-tens', title: 'Beach Bazaar Tens', ch: 1, topicText: 'A Day at the Beach — counting in groups (tens & ones)', emoji: '🦀' },
  { cls: 2,  path: 'class-2/shape-mela-band', title: 'Shape Mela Band', ch: 2, topicText: 'Shapes Around Us — 3D shapes', emoji: '🥁' },
  { cls: 2,  path: 'class-2/jumpys-number-jungle', title: "Jumpy's Number Jungle", ch: 3, topicText: 'Fun with Numbers — numbers 1 to 100', emoji: '🐸' },
  { cls: 2,  path: 'class-2/shadow-shape-show', title: 'Shadow Shape Show', ch: 4, topicText: 'Shadow Story — 2D shapes', emoji: '🪔' },
  { cls: 2,  path: 'class-2/line-yoga-park', title: 'Line Yoga Park', ch: 5, topicText: 'Playing with Lines — straight, curved, slanting lines', emoji: '✏️' },
  { cls: 2,  path: 'class-2/ranis-royal-measures-3d', title: "Rani's Royal Measures 3D", ch: 7, topicText: "Rani's Gift — length, weight & capacity", emoji: '⚖️' },
  { cls: 2,  path: 'class-2/guchhus-group-party-3d', title: "Guchhu's Group Party 3D", ch: 8, topicText: 'Grouping and Sharing — times, groups & equal shares', emoji: '🐙' },
  { cls: 2,  path: 'class-2/ritus-season-wheel-3d', title: "Ritu's Season Wheel 3D", ch: 9, topicText: 'Which Season is it? — seasons, calendar, time & directions', emoji: '🌈' },
  { cls: 2,  path: 'class-2/sikkus-fun-fair-3d', title: "Sikku's Fun Fair 3D", ch: 10, topicText: 'Fun at the Fair — rupees, paise, adding & spending', emoji: '🪙' },
  { cls: 2,  path: 'class-2/animal-kingdom-safari-3d', title: 'Animal Kingdom Safari 3D',     ch: 16, topicText: 'Animals Around Us', emoji: '🦁' },
  { cls: 3,  path: 'class-3/shirus-happy-home', title: "Shiru's Happy Home", ch: 1, topicText: "Family and Friends", emoji: '🐶' },
  { cls: 3,  path: 'class-3/phirkis-mela-trip', title: "Phirki's Mela Trip", ch: 2, topicText: "Going to the Mela — travel & safety", emoji: '🎠' },
  { cls: 3,  path: 'class-3/tulis-spring-valley', title: "Tuli's Spring Valley", ch: 3, topicText: "Celebrating Festivals", emoji: '🌷' },
  { cls: 3,  path: 'class-3/jamuns-green-trail', title: "Jamun's Green Trail", ch: 4, topicText: "Getting to Know Plants", emoji: '🌳' },
  { cls: 3,  path: 'class-3/tikkus-forest-friends', title: "Tikku's Forest Friends", ch: 5, topicText: "Plants and Animals Live Together", emoji: '🐦' },
  { cls: 3,  path: 'class-3/gilus-harmony-tree', title: "Gilu's Harmony Tree", ch: 6, topicText: "Living in Harmony", emoji: '🐿️' },
  { cls: 3,  path: 'class-3/matkus-water-quest', title: "Matku's Water Quest", ch: 7, topicText: "Water – A Precious Gift", emoji: '💧' },
  { cls: 3,  path: 'class-3/thalis-food-farm', title: "Thaali's Food Farm", ch: 8, topicText: "Food We Eat", emoji: '🍲' },
  { cls: 3,  path: 'class-3/chamkus-fit-park', title: "Chamku's Fit Park", ch: 9, topicText: "Staying Healthy and Happy", emoji: '🪥' },
  { cls: 3,  path: 'class-3/lensus-wonder-workshop', title: "Lensu's Wonder Workshop", ch: 10, topicText: "This World of Things — solids, liquids, gases", emoji: '🔍' },
  { cls: 3,  path: 'class-3/eentus-brick-village', title: "Eentu's Brick Village", ch: 11, topicText: "Making Things — pots, bricks & crafts", emoji: '🧱' },
  { cls: 3,  path: 'class-3/haris-zero-waste-village', title: "Hari's Zero Waste Village", ch: 12, topicText: "Taking Charge of Waste", emoji: '♻️' },
  { cls: 3,  path: 'class-3/bubbly-healthy-island-3d',title: "Bubbly's Healthy Happy Island 3D", ch: 9, topic: 'health', emoji: '🫧' },
  { cls: 3,  path: 'class-3/birbal-crow-count',       title: "Birbal's Crow Count",           ch: 0,  topic: 'hund',    emoji: '🐦' },
  { cls: 6,  path: 'class-6/bharat-ki-yatra-3d',      title: 'Bharat ki Yatra 3D',            ch: 9,  topic: 'sep',     emoji: '🚂' },
  { cls: 6,  path: 'class-6/boondi-water-journey-3d', title: "Boondi's Water Journey 3D",     ch: 8,  topic: 'water',   emoji: '💧' },
  { cls: 6,  path: 'class-6/separation-island-3d',    title: 'Separation Island 3D',          ch: 9,  topic: 'sep',     emoji: '🏝️' },
  { cls: 6,  path: 'class-6/taapu-temperature-trek',  title: "Taapu's Temperature Trek",      ch: 7,  topic: 'temp',    emoji: '🌡️' },
  { cls: 8,  path: 'class-8/microverse',             title: 'Microverse: Agents of the Invisible World', ch: 2, topicText: 'The Invisible Living World: Beyond Our Naked Eye', emoji: '🦠' },
  { cls: 8,  path: 'class-8/kaushal-bodh-world',      title: 'Kaushal Bodh World',            topicText: 'Skills: hydroponics, smart home, ads', emoji: '🛠️' },
  { cls: 9,  path: 'class-9/newton-games-3d',         title: 'Newton Games 3D',               ch: 6,  topic: 'force',   emoji: '🏆' },
  { cls: 9,  path: 'class-9/atom-lab-quest-3d',       title: 'Atom Lab Quest 3D',             ch: 9,  topic: 'atom',    emoji: '⚛️' },
  { cls: 9,  path: 'class-9/earth-system-quest-3d',   title: 'Earth System Quest 3D',         ch: 13, topic: 'earth',   emoji: '🌍' },
  { cls: 9,  path: 'class-9/physics-frontier',        title: 'Physics Frontier',              ch: 0,  topic: 'phys',    emoji: '🏙️',
    files: ['three.min.js','vendor.js','game.js','models/soldier.js','models/michelle.js','models/xbot.js','textures/waternormals.jpg'] },
  { cls: 9,  path: 'class-9/eduverse-3d-motion-forces', title: 'EDUVERSE 3D — Motion & Forces', ch: 4, topicText: 'Describing Motion · How Forces Affect Motion', emoji: '🚀' },
  { cls: 9,  path: 'class-9/kaushal-vikas-world',      title: 'Kaushal Vikas World',           topicText: 'Skill education for Class 9', emoji: '🛠️' },
  { cls: 10, path: 'class-10/reaction-express-3d',    title: 'Reaction Express 3D',           ch: 1,  topic: 'react',   emoji: '🚂' },
  { cls: 10, path: 'class-10/ph-rainbow-isles-3d',    title: 'pH Rainbow Isles 3D',           ch: 2,  topic: 'acid',    emoji: '🌈' },
  { cls: 10, path: 'class-10/metal-mountain-mine-3d', title: 'Metal Mountain Mine 3D',        ch: 3,  topic: 'metals',  emoji: '⛏️' },
  { cls: 10, path: 'class-10/life-engine-3d',         title: 'Life Engine 3D',                ch: 5,  topic: 'life',    emoji: '🫁' },
  { cls: 10, path: 'class-10/generation-spiral-3d',   title: 'Generation Spiral 3D',          ch: 7,  topic: 'repro',   emoji: '🌸' },
  { cls: 10, path: 'class-10/pea-code-garden-3d',     title: 'Pea Code Garden 3D',            ch: 8,  topic: 'hered',   emoji: '🫛' },
  { cls: 10, path: 'class-10/lumina-lighthouse-3d',   title: 'Lumina Lighthouse 3D',          ch: 9,  topic: 'light',   emoji: '🗼' },
  { cls: 10, path: 'class-10/iris-arch-3d',           title: 'Iris Arch 3D',                  ch: 10, topic: 'eye',     emoji: '👁️' },
  { cls: 10, path: 'class-10/little-green-planet-3d', title: 'Little Green Planet 3D',        ch: 13, topic: 'env',     emoji: '🌳' },
  { cls: 10, path: 'class-10/litmus-lab',             title: 'Litmus Lab',                    ch: 2,  topic: 'acid',    emoji: '🧪' },
  { cls: 10, path: 'class-10/carbon-citadel-3d',      title: 'Carbon Citadel 3D',             ch: 4,  topic: 'carbon',  emoji: '🏰' },
  { cls: 10, path: 'class-10/synapse-voyager',        title: 'Synapse Voyager',               ch: 6,  topic: 'control', emoji: '🧠' },
  { cls: 10, path: 'class-10/neuroatlas-3d',          title: 'NeuroAtlas 3D',                 ch: 6,  topic: 'control', emoji: '🧬' },
  { cls: 10, path: 'class-10/volt-city-3d',           title: 'Volt City 3D',                  ch: 11, topic: 'elec',    emoji: '⚡' },
  { cls: 10, path: 'class-10/magnet-quest-3d',        title: 'Magnet Quest 3D',               ch: 13, topic: 'magnet',  emoji: '🧲' },
  { cls: 10, path: 'class-10/magnet-heredity-quiz',   title: 'Magnet & Heredity MCQ Quiz',    ch: 0,  topic: 'quiz',    emoji: '📝' },

  /* Fun & Skills (not tied to a class) */
  { cls: 0, fun: true, path: 'fun/india-run',               title: 'INDIA RUN: Legends of Bharat', topicText: '15 Indian cities, monuments, festivals and multiplayer', emoji: '🏃' },
  { cls: 0, fun: true, path: 'fun/turbo-horizon-bharat',   title: 'Turbo Horizon: Bharat Edition', topic: 'race', emoji: '🏎️',
    files: ['../../vendor/three-r128/three.min.js','../../vendor/three-r128/postprocessing/EffectComposer.js','../../vendor/three-r128/postprocessing/RenderPass.js','../../vendor/three-r128/postprocessing/ShaderPass.js','../../vendor/three-r128/postprocessing/UnrealBloomPass.js','../../vendor/three-r128/shaders/CopyShader.js','../../vendor/three-r128/shaders/GammaCorrectionShader.js','../../vendor/three-r128/shaders/LuminosityHighPassShader.js'] },
  { cls: 0, fun: true, path: 'fun/typenova-typing-trainer', title: 'TypeNova — Typing Trainer',    topic: 'type', emoji: '⌨️' },
  { cls: 0, fun: true, path: 'fun/hanami-koi-pond',         title: 'Hanami Koi Pond',              topic: 'koi',  emoji: '🎏',
    files: ['../../vendor/three-r128/three.min.js'] },

  /* Projects & Apps */
  { cls: 0, app: true, path: 'apps/ai-crop-doctor-pro',         title: 'AI Crop Doctor Pro',                       topic: 'crop',   emoji: '🌿' },
  { cls: 0, app: true, path: 'apps/ai-crop-doctor-3-languages', title: 'AI Crop Doctor (English · हिन्दी · ગુજરાતી)', topic: 'crop',   emoji: '🌾' },
  { cls: 0, app: true, path: 'apps/ai-crop-doctor-web',         title: 'AI Crop Doctor Web',                       topic: 'crop',   emoji: '🍃' },
  { cls: 0, app: true, path: 'apps/ai-crop-doctor-gujarati',    title: 'AI Crop Doctor (ગુજરાતી · English)',         topic: 'crop',   emoji: '🌱' },
  { cls: 0, app: true, path: 'apps/career-genius',              title: 'Career Genius',                            topic: 'career', emoji: '🎓' },
  { cls: 0, app: true, path: 'apps/trainable-bot-studio',       title: 'Trainable Bot Studio',                     topic: 'bot',    emoji: '🤖' },
  { cls: 0, app: true, path: 'apps/eduverse-ai-bot',            title: 'Eduverse AI Bot (Telegram)',               topic: 'tg',     emoji: '💬' }
];

/* 3D labs that are already on the website */
window.EDU_LABS = [
  { title: 'Saurabh Eduverse Laboratory', url: '../lab/index.html',     emoji: '🔬' },
  { title: '3D Biology Discovery Lab',    url: '../lab/bio/index.html#/',     emoji: '🫀' },
  { title: 'Chemistry Lab — Test tubes, Salt analysis & Titration', url: '../lab/chemlab/index.html', emoji: '⚗️' },
  { title: 'Periodic Table 3D',           url: '../lab/ptable/index.html',  emoji: '🧪' }
];

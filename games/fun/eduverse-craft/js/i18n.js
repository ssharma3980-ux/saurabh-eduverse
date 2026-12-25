/* Eduverse Craft — English + Hindi. The site's language setting (Game Zone / main site) is used when it is Hindi. */
(function (root) {
  'use strict';
  var EN = {
    tagline: 'Build. Explore. Discover science.', byline: 'made by Saurabh Sir', play: 'Play', howTo: 'How to play', settings: 'Settings', backZone: 'Game Zone', back: 'Back',
    worlds: 'Your worlds', newWorld: 'New world', worldName: 'World name', defaultName: 'My Eduverse World', seed: 'Seed (optional)', seedHint: 'Leave empty for a surprise world',
    create: 'Create world', cancel: 'Cancel', survival: 'Survival', creative: 'Creative', lab: 'Science Lab',
    survivalD: 'Collect, craft tools, keep your energy up and clear the Smoglings at night.', creativeD: 'Every block, unlimited. Fly and build anything.', labD: 'A flat world for experiments: circuits, molecules and big builds.',
    noWorlds: 'No worlds yet. Create your first one!', del: 'Delete', confirmDel: 'Delete this world for ever?', play_: 'Play',
    renderDist: 'View distance', fov: 'Field of view', sens: 'Look speed', volume: 'Sound', music: 'Music', quality: 'Graphics', showFps: 'Show FPS', language: 'Language',
    on: 'On', off: 'Off', high: 'Fancy', low: 'Fast', done: 'Done', paused: 'Paused', resume: 'Back to game', sciBook: 'Science Book', saveQuit: 'Save & quit',
    youDied: 'You fainted!', deadHint: 'You keep everything you were carrying.', respawn: 'Wake up', loading: 'Loading…', building: 'Building your world…',
    seedLabel: 'Seed', dayLabel: 'Day %', dayN: 'Day % begins ☀', nightFalls: 'Night is falling 🌙', nightFallsD: 'Smoglings come out in the dark. Light a diya or build a shelter.',
    flyOn: 'Flying on ✈', flyOff: 'Flying off', tBuild: '🧱<br>Build', tMine: '⛏<br>Mine',
    welcome: 'Welcome to Eduverse Craft!', welcomeDesk: 'WASD to move · Space to jump · left click to dig · right click to build · E for your bag and workshop.',
    welcomeTouch: 'Left stick to move · drag to look · hold to dig · tap to build · ▦ for your bag and workshop.',
    clickToPlay: 'Click the world to start. Press Esc to pause.',
    needTier1: 'needs a pickaxe', needTier2: 'needs a stone pickaxe', needTier3: 'needs an iron pickaxe',
    invFull: 'Your bag is full', ate: 'You ate a', notHungry: 'You are not hungry', hungry: 'You are starving! Eat a mango or coconut.',
    saplingSoil: 'Saplings grow only on grass or soil.', treeGrew: 'Your sapling grew into a tree! 🌳', treeGrewD: 'Plants use sunlight, water and carbon dioxide to grow (photosynthesis).',
    smogWarn: 'A Smogling appeared!', smogWarnD: 'Smoglings are clouds of air pollution. Hit them to clear the air.',
    smogCleared: 'You cleared a Smogling! 🌿', smogClearedD: 'It left soot behind: tiny carbon particles from burning fuel. Cleaner fuels mean cleaner air.',
    newDiscovery: 'New discovery!', mission: 'Mission', missionDone: 'Mission complete!', molMade: 'You built a molecule:',
    circuitOn: 'The bulb is glowing! 💡', circuitOnD: 'The circuit is a closed loop, so current flows.',
    crafted: 'Crafted', craft: 'Make', bench: 'Workbench', kiln: 'Kiln', craftHint: 'Some things need a workbench or kiln nearby.',
    tab_bag: 'Bag', tab_blocks: 'Blocks', tab_craft: 'Workshop', tab_atoms: 'Atom Lab', tab_book: 'Science Book',
    cat_Nature: 'Nature', 'cat_Rocks & Minerals': 'Rocks & minerals', cat_Building: 'Building', cat_Science: 'Science', cat_Colours: 'Colours', cat_Items: 'Tools & items',
    bagHint: 'Click a slot to pick it up, click another to put it down. Right click picks up half.', palHint: 'Click a block to put it in your hotbar.',
    atomHint: 'Pick atoms and place them touching each other to build molecules.', atomHint2: 'Try two Hydrogen atoms touching one Oxygen atom.', moleculesToBuild: 'Molecules to build',
    missions: 'Missions', discoveries: 'Discoveries', lockedFact: 'Find, dig or build this block to unlock its fact.',
    layersTitle: 'Layers of the Earth', layersText: 'Dig down and watch the layer name on the top left. The top is the <b>crust</b> (soil, granite). Deeper is dark <b>basalt</b>, like the upper <b>mantle</b>, with pools of glowing magma. At the very bottom is the unbreakable <b>core boundary</b>. In the real Earth the crust is only about 5–70 km thick, the mantle goes down about 2,900 km, and the core is hotter than the surface of the Sun.',
    lay_crust: 'Crust · granite and soil', lay_mantle: 'Upper mantle (model) · basalt', lay_core: 'Core boundary', depthBelow: '% m below sea level',
    m_dig: 'Dig 10 blocks', md_dig: 'Hold the dig button on any block. Rocks need a pickaxe.',
    m_build: 'Place 20 blocks', md_build: 'Build a little home before night.',
    m_tree: 'Plant a sapling', md_tree: 'Saplings sometimes fall from leaves. Plant one on grass and watch it grow.',
    m_rocks: 'Collect 3 different minerals', md_rocks: 'Look for coloured crystals in rock: coal, haematite, malachite, bauxite, quartz, salt, sulfur, gold.',
    m_bench: 'Make and place a workbench', md_bench: 'Turn logs into planks, then 4 planks into a workbench.',
    m_glass: 'Make glass in a kiln', md_glass: 'Sand is silicon dioxide. A kiln melts it into glass.',
    m_deep: 'Reach the mantle layer', md_deep: 'Dig deep, below 14 blocks from the bottom, into the basalt.',
    m_circuit: 'Light a bulb', md_circuit: 'Make a closed loop: cell → copper wire → bulb → back to the cell.',
    m_water: 'Build a water molecule', md_water: 'In the Atom Lab: two H atoms both touching one O atom = H₂O.',
    m_molecules: 'Build 5 different molecules', md_molecules: 'Try CO₂, CH₄, NH₃, NaCl, O₂ …',
    m_solar: 'Light a bulb with sunlight', md_solar: 'Use a solar panel instead of a cell. It works only in daytime!',
    m_night: 'Survive a night', md_night: 'In Survival, stay safe until the sun rises.',
    mol_H2O: 'H₂O · Water', mold_H2O: 'Each water molecule has 2 hydrogen atoms joined to 1 oxygen atom.',
    mol_CO2: 'CO₂ · Carbon dioxide', mold_CO2: 'We breathe it out and plants take it in for photosynthesis.',
    mol_CH4: 'CH₄ · Methane', mold_CH4: 'The main gas in biogas and natural gas. Carbon has valency 4.',
    mol_NH3: 'NH₃ · Ammonia', mold_NH3: 'Used to make fertilisers like urea. Nitrogen has valency 3.',
    mol_NaCl: 'NaCl · Common salt', mold_NaCl: 'Sodium gives an electron to chlorine: an ionic compound.',
    mol_HCl: 'HCl · Hydrogen chloride', mold_HCl: 'Dissolved in water it is hydrochloric acid, also found in our stomach.',
    mol_H2: 'H₂ · Hydrogen gas', mold_H2: 'The lightest gas. A clean fuel: burning it makes only water.',
    mol_O2: 'O₂ · Oxygen gas', mold_O2: 'About 21% of air. Needed for burning and breathing.',
    mol_N2: 'N₂ · Nitrogen gas', mold_N2: 'About 78% of air. Its triple bond makes it very unreactive.',
    mol_Cl2: 'Cl₂ · Chlorine gas', mold_Cl2: 'A greenish-yellow gas used to disinfect water.',
    r_planks: 'Wood is made of cellulose fibres from the tree.', r_bench: 'Your crafting station for tools.', r_kiln: 'Bricks and rubble can hold very high heat.',
    r_diya: 'Clay holds the oil; the wick burns with a steady flame.', r_glass: 'Sand (SiO₂) + great heat → glass.', r_brick: 'Firing clay drives out water and makes it hard.',
    r_iron: 'Fe₂O₃ + carbon → iron + carbon dioxide (reduction).', r_copper: 'Heating malachite with carbon frees copper metal.', r_alu: 'Real factories use electricity (electrolysis) for aluminium.',
    r_soot: 'Soot is carbon, so it can be pressed into fuel again.', r_wire: 'Copper is ductile: it can be pulled into thin wires.',
    r_cell: 'Two different metals in salt water make a simple electric cell.', r_bulb: 'A thin wire inside glows when current flows.', r_solar: 'Silicon from quartz turns sunlight into electricity.',
    howtoHTML: '<div><h3>Move</h3><kbd>W A S D</kbd> walk · <kbd>Space</kbd> jump · <kbd>Ctrl</kbd> or double-tap W to run · <kbd>Shift</kbd> sneak. On phones use the left stick and drag to look.</div>' +
      '<div><h3>Dig and build</h3>Hold <kbd>left click</kbd> to dig, <kbd>right click</kbd> to place. On phones hold to dig and tap to build. Switch with the 🧱/⛏ button.</div>' +
      '<div><h3>Your stuff</h3><kbd>1–9</kbd> or mouse wheel picks a hotbar slot. <kbd>E</kbd> opens your bag, the Workshop, the Atom Lab and the Science Book.</div>' +
      '<div><h3>Survival</h3>Keep ❤ health and ⚡ energy up. Eat mangoes. Craft a workbench, then tools. Smoglings appear at night: light diyas and hit them to clear the air.</div>' +
      '<div><h3>Creative</h3>Every block is yours. Double-tap <kbd>Space</kbd> (or ✈ on phones) to fly. <kbd>Middle click</kbd> copies a block.</div>' +
      '<div><h3>Science</h3>Follow the missions on the top right. Build circuits, molecules, dig to the mantle and fill your Science Book with discoveries.</div>',
    tips: ['<b>Tip:</b> A bulb lights only in a <b>closed circuit</b>: cell → wire → bulb → back to the cell.', '<b>Did you know?</b> Granite forms when magma cools slowly deep underground.',
      '<b>Tip:</b> Haematite + coal in the kiln gives iron. That is how real blast furnaces work!', '<b>Did you know?</b> Two H atoms + one O atom make water, H₂O.',
      '<b>Tip:</b> Dig down to find basalt and glowing magma: the mantle layer.', '<b>Did you know?</b> The Taj Mahal is made of marble, a metamorphic rock.',
      '<b>Tip:</b> Solar panels only work in daylight. Try lighting a bulb with one!', '<b>Did you know?</b> The mango is India\'s national fruit, and the lotus its national flower.',
      '<b>Tip:</b> Smoglings are made of air pollution. Clear them at night in Survival.', '<b>Did you know?</b> Copper is used in wires because it is an excellent conductor.']
  };
  var HI = {
    tagline: 'बनाओ। खोजो। विज्ञान समझो।', byline: 'सौरभ सर द्वारा', play: 'खेलें', howTo: 'कैसे खेलें', settings: 'सेटिंग्स', backZone: 'गेम ज़ोन', back: 'वापस',
    worlds: 'आपकी दुनियाएँ', newWorld: 'नई दुनिया', worldName: 'दुनिया का नाम', defaultName: 'मेरी एडुवर्स दुनिया', seed: 'सीड (वैकल्पिक)', seedHint: 'खाली छोड़ें तो नई अनोखी दुनिया बनेगी',
    create: 'दुनिया बनाएँ', cancel: 'रद्द करें', survival: 'सर्वाइवल', creative: 'क्रिएटिव', lab: 'विज्ञान प्रयोगशाला',
    survivalD: 'चीज़ें इकट्ठा करें, औज़ार बनाएँ, अपनी ऊर्जा बनाए रखें और रात में स्मॉगलिंग्स को भगाएँ।', creativeD: 'हर ब्लॉक, असीमित। उड़ें और कुछ भी बनाएँ।', labD: 'प्रयोगों के लिए समतल दुनिया: सर्किट, अणु और बड़े निर्माण।',
    noWorlds: 'अभी कोई दुनिया नहीं है। अपनी पहली दुनिया बनाइए!', del: 'हटाएँ', confirmDel: 'क्या यह दुनिया हमेशा के लिए हटा दें?',
    renderDist: 'देखने की दूरी', fov: 'दृष्टि क्षेत्र', sens: 'घूमने की गति', volume: 'आवाज़', music: 'संगीत', quality: 'ग्राफ़िक्स', showFps: 'FPS दिखाएँ', language: 'भाषा',
    on: 'चालू', off: 'बंद', high: 'सुंदर', low: 'तेज़', done: 'ठीक है', paused: 'रुका हुआ', resume: 'खेल पर लौटें', sciBook: 'विज्ञान पुस्तिका', saveQuit: 'सेव करके बाहर जाएँ',
    youDied: 'आप बेहोश हो गए!', deadHint: 'आपका सारा सामान आपके पास ही रहेगा।', respawn: 'फिर से उठें', loading: 'लोड हो रहा है…', building: 'आपकी दुनिया बन रही है…',
    seedLabel: 'सीड', dayLabel: 'दिन %', dayN: 'दिन % शुरू हुआ ☀', nightFalls: 'रात हो रही है 🌙', nightFallsD: 'अँधेरे में स्मॉगलिंग्स निकलते हैं। दीया जलाएँ या घर बनाएँ।',
    flyOn: 'उड़ान चालू ✈', flyOff: 'उड़ान बंद', tBuild: '🧱<br>बनाएँ', tMine: '⛏<br>खोदें',
    welcome: 'एडुवर्स क्राफ़्ट में आपका स्वागत है!', welcomeDesk: 'चलने के लिए WASD · कूदने के लिए Space · खोदने के लिए बायाँ क्लिक · बनाने के लिए दायाँ क्लिक · थैला और वर्कशॉप के लिए E',
    welcomeTouch: 'बाएँ स्टिक से चलें · उँगली खींचकर देखें · दबाकर रखें तो खुदाई · टैप करें तो निर्माण · ▦ से थैला और वर्कशॉप',
    clickToPlay: 'शुरू करने के लिए दुनिया पर क्लिक करें। रोकने के लिए Esc दबाएँ।',
    needTier1: 'कुदाल चाहिए', needTier2: 'पत्थर की कुदाल चाहिए', needTier3: 'लोहे की कुदाल चाहिए',
    invFull: 'आपका थैला भर गया है', ate: 'आपने खाया:', notHungry: 'अभी आपको भूख नहीं है', hungry: 'आप बहुत भूखे हैं! आम या नारियल खाइए।',
    saplingSoil: 'पौधा सिर्फ़ घास या मिट्टी पर उगता है।', treeGrew: 'आपका पौधा पेड़ बन गया! 🌳', treeGrewD: 'पौधे धूप, पानी और कार्बन डाइऑक्साइड से भोजन बनाकर बढ़ते हैं (प्रकाश संश्लेषण)।',
    smogWarn: 'एक स्मॉगलिंग आ गया!', smogWarnD: 'स्मॉगलिंग वायु प्रदूषण के बादल हैं। हवा साफ़ करने के लिए उन्हें मारें।',
    smogCleared: 'आपने एक स्मॉगलिंग साफ़ कर दिया! 🌿', smogClearedD: 'उसने कालिख छोड़ी: ईंधन जलने से बने कार्बन के बारीक कण। साफ़ ईंधन से हवा साफ़ रहती है।',
    newDiscovery: 'नई खोज!', mission: 'मिशन', missionDone: 'मिशन पूरा!', molMade: 'आपने एक अणु बनाया:',
    circuitOn: 'बल्ब जल उठा! 💡', circuitOnD: 'सर्किट बंद लूप है, इसलिए धारा बह रही है।',
    crafted: 'बनाया:', craft: 'बनाएँ', bench: 'वर्कबेंच', kiln: 'भट्ठी', craftHint: 'कुछ चीज़ों के लिए पास में वर्कबेंच या भट्ठी चाहिए।',
    tab_bag: 'थैला', tab_blocks: 'ब्लॉक', tab_craft: 'वर्कशॉप', tab_atoms: 'परमाणु प्रयोगशाला', tab_book: 'विज्ञान पुस्तिका',
    cat_Nature: 'प्रकृति', 'cat_Rocks & Minerals': 'चट्टानें और खनिज', cat_Building: 'निर्माण', cat_Science: 'विज्ञान', cat_Colours: 'रंग', cat_Items: 'औज़ार और चीज़ें',
    bagHint: 'किसी खाने पर क्लिक करके उठाएँ, दूसरे पर क्लिक करके रखें। दायाँ क्लिक आधा उठाता है।', palHint: 'ब्लॉक पर क्लिक करें, वह आपकी हॉटबार में आ जाएगा।',
    atomHint: 'परमाणु चुनें और उन्हें एक-दूसरे से सटाकर रखें, अणु बन जाएगा।', atomHint2: 'दो हाइड्रोजन परमाणुओं को एक ऑक्सीजन परमाणु से सटाकर देखें।', moleculesToBuild: 'बनाने के लिए अणु',
    missions: 'मिशन', discoveries: 'खोजें', lockedFact: 'इस ब्लॉक को ढूँढें, खोदें या बनाएँ, तब इसकी जानकारी खुलेगी।',
    layersTitle: 'पृथ्वी की परतें', layersText: 'नीचे खोदते जाएँ और ऊपर बाईं ओर परत का नाम देखें। सबसे ऊपर <b>भूपर्पटी</b> (मिट्टी, ग्रेनाइट) है। उसके नीचे गहरे रंग का <b>बेसाल्ट</b> है, जैसे ऊपरी <b>मेंटल</b>, जहाँ चमकता मैग्मा भी है। सबसे नीचे न टूटने वाली <b>कोर की सीमा</b> है। असली पृथ्वी में भूपर्पटी लगभग 5–70 किमी मोटी है, मेंटल लगभग 2,900 किमी गहराई तक जाता है, और कोर सूर्य की सतह से भी ज़्यादा गर्म है।',
    lay_crust: 'भूपर्पटी · ग्रेनाइट और मिट्टी', lay_mantle: 'ऊपरी मेंटल (मॉडल) · बेसाल्ट', lay_core: 'कोर की सीमा', depthBelow: 'समुद्र तल से % मीटर नीचे',
    m_dig: '10 ब्लॉक खोदें', md_dig: 'किसी भी ब्लॉक पर खुदाई बटन दबाए रखें। चट्टानों के लिए कुदाल चाहिए।',
    m_build: '20 ब्लॉक रखें', md_build: 'रात से पहले एक छोटा घर बना लें।',
    m_tree: 'एक पौधा लगाएँ', md_tree: 'पत्तियों से कभी-कभी पौधा गिरता है। उसे घास पर लगाएँ और बढ़ता देखें।',
    m_rocks: '3 अलग-अलग खनिज इकट्ठा करें', md_rocks: 'चट्टानों में रंगीन क्रिस्टल ढूँढें: कोयला, हेमाटाइट, मैलाकाइट, बॉक्साइट, क्वार्ट्ज़, सेंधा नमक, गंधक, सोना।',
    m_bench: 'वर्कबेंच बनाकर रखें', md_bench: 'लकड़ी के लट्ठों से तख्ते बनाएँ, फिर 4 तख्तों से वर्कबेंच।',
    m_glass: 'भट्ठी में काँच बनाएँ', md_glass: 'रेत सिलिकॉन डाइऑक्साइड है। भट्ठी उसे पिघलाकर काँच बनाती है।',
    m_deep: 'मेंटल परत तक पहुँचें', md_deep: 'गहराई में खोदें, सबसे नीचे से 14 ब्लॉक से भी नीचे, बेसाल्ट तक।',
    m_circuit: 'एक बल्ब जलाएँ', md_circuit: 'बंद लूप बनाएँ: सेल → तांबे का तार → बल्ब → वापस सेल तक।',
    m_water: 'पानी का अणु बनाएँ', md_water: 'परमाणु प्रयोगशाला में: दो H परमाणु, दोनों एक O परमाणु से सटे = H₂O।',
    m_molecules: '5 अलग-अलग अणु बनाएँ', md_molecules: 'CO₂, CH₄, NH₃, NaCl, O₂ … बनाकर देखें।',
    m_solar: 'धूप से बल्ब जलाएँ', md_solar: 'सेल की जगह सोलर पैनल लगाएँ। यह सिर्फ़ दिन में काम करता है!',
    m_night: 'एक रात बचकर निकालें', md_night: 'सर्वाइवल में सूरज उगने तक सुरक्षित रहें।',
    mol_H2O: 'H₂O · पानी', mold_H2O: 'पानी के हर अणु में 2 हाइड्रोजन परमाणु 1 ऑक्सीजन परमाणु से जुड़े होते हैं।',
    mol_CO2: 'CO₂ · कार्बन डाइऑक्साइड', mold_CO2: 'हम इसे साँस में छोड़ते हैं और पौधे प्रकाश संश्लेषण के लिए इसे लेते हैं।',
    mol_CH4: 'CH₄ · मीथेन', mold_CH4: 'बायोगैस और प्राकृतिक गैस की मुख्य गैस। कार्बन की संयोजकता 4 है।',
    mol_NH3: 'NH₃ · अमोनिया', mold_NH3: 'यूरिया जैसे उर्वरक बनाने में काम आती है। नाइट्रोजन की संयोजकता 3 है।',
    mol_NaCl: 'NaCl · साधारण नमक', mold_NaCl: 'सोडियम अपना एक इलेक्ट्रॉन क्लोरीन को देता है: यह आयनिक यौगिक है।',
    mol_HCl: 'HCl · हाइड्रोजन क्लोराइड', mold_HCl: 'पानी में घुलकर यह हाइड्रोक्लोरिक अम्ल बनता है, जो हमारे पेट में भी होता है।',
    mol_H2: 'H₂ · हाइड्रोजन गैस', mold_H2: 'सबसे हल्की गैस। साफ़ ईंधन: जलने पर सिर्फ़ पानी बनता है।',
    mol_O2: 'O₂ · ऑक्सीजन गैस', mold_O2: 'हवा का लगभग 21%। जलने और साँस लेने के लिए ज़रूरी।',
    mol_N2: 'N₂ · नाइट्रोजन गैस', mold_N2: 'हवा का लगभग 78%। इसका तिहरा बंध इसे बहुत कम क्रियाशील बनाता है।',
    mol_Cl2: 'Cl₂ · क्लोरीन गैस', mold_Cl2: 'हरी-पीली गैस, जिससे पानी को कीटाणुरहित किया जाता है।',
    r_planks: 'लकड़ी पेड़ के सेलूलोज़ रेशों से बनी होती है।', r_bench: 'औज़ार बनाने की आपकी जगह।', r_kiln: 'ईंट और पत्थर बहुत ज़्यादा गर्मी सह सकते हैं।',
    r_diya: 'मिट्टी तेल को थामती है; बाती स्थिर लौ से जलती है।', r_glass: 'रेत (SiO₂) + बहुत ज़्यादा गर्मी → काँच।', r_brick: 'मिट्टी को पकाने से पानी निकल जाता है और वह सख़्त हो जाती है।',
    r_iron: 'Fe₂O₃ + कार्बन → लोहा + कार्बन डाइऑक्साइड (अपचयन)।', r_copper: 'मैलाकाइट को कार्बन के साथ गर्म करने से तांबा निकलता है।', r_alu: 'असली कारखानों में एल्युमिनियम बिजली से (विद्युत अपघटन) निकाला जाता है।',
    r_soot: 'कालिख कार्बन है, इसलिए उसे दबाकर फिर से ईंधन बनाया जा सकता है।', r_wire: 'तांबा तन्य है: उसे खींचकर पतले तार बनाए जा सकते हैं।',
    r_cell: 'नमक के पानी में दो अलग धातुएँ एक सरल विद्युत सेल बनाती हैं।', r_bulb: 'धारा बहने पर अंदर का पतला तार चमकने लगता है।', r_solar: 'क्वार्ट्ज़ से मिला सिलिकॉन धूप को बिजली में बदलता है।',
    howtoHTML: '<div><h3>चलना</h3><kbd>W A S D</kbd> चलें · <kbd>Space</kbd> कूदें · <kbd>Ctrl</kbd> या W दो बार दबाकर दौड़ें · <kbd>Shift</kbd> धीरे चलें। फ़ोन पर बाएँ स्टिक से चलें और उँगली खींचकर देखें।</div>' +
      '<div><h3>खोदना और बनाना</h3><kbd>बायाँ क्लिक</kbd> दबाए रखें तो खुदाई, <kbd>दायाँ क्लिक</kbd> से ब्लॉक रखें। फ़ोन पर दबाकर रखें तो खुदाई, टैप करें तो निर्माण। 🧱/⛏ बटन से बदलें।</div>' +
      '<div><h3>आपका सामान</h3><kbd>1–9</kbd> या माउस व्हील से हॉटबार चुनें। <kbd>E</kbd> से थैला, वर्कशॉप, परमाणु प्रयोगशाला और विज्ञान पुस्तिका खुलती है।</div>' +
      '<div><h3>सर्वाइवल</h3>❤ सेहत और ⚡ ऊर्जा बनाए रखें। आम खाएँ। पहले वर्कबेंच, फिर औज़ार बनाएँ। रात में स्मॉगलिंग्स आते हैं: दीये जलाएँ और उन्हें मारकर हवा साफ़ करें।</div>' +
      '<div><h3>क्रिएटिव</h3>हर ब्लॉक आपका है। उड़ने के लिए <kbd>Space</kbd> दो बार दबाएँ (फ़ोन पर ✈)। <kbd>बीच का क्लिक</kbd> ब्लॉक की नकल करता है।</div>' +
      '<div><h3>विज्ञान</h3>ऊपर दाईं ओर मिशन देखें। सर्किट और अणु बनाएँ, मेंटल तक खोदें और अपनी विज्ञान पुस्तिका को खोजों से भरें।</div>',
    tips: ['<b>सुझाव:</b> बल्ब सिर्फ़ <b>बंद सर्किट</b> में जलता है: सेल → तार → बल्ब → वापस सेल।', '<b>क्या आप जानते हैं?</b> ग्रेनाइट तब बनता है जब मैग्मा ज़मीन के अंदर धीरे-धीरे ठंडा होता है।',
      '<b>सुझाव:</b> भट्ठी में हेमाटाइट + कोयला = लोहा। असली वात्या भट्ठी भी ऐसे ही काम करती है!', '<b>क्या आप जानते हैं?</b> दो H परमाणु + एक O परमाणु से पानी, H₂O बनता है।',
      '<b>सुझाव:</b> नीचे खोदें तो बेसाल्ट और चमकता मैग्मा मिलेगा: मेंटल परत।', '<b>क्या आप जानते हैं?</b> ताजमहल संगमरमर से बना है, जो एक कायांतरित चट्टान है।',
      '<b>सुझाव:</b> सोलर पैनल सिर्फ़ दिन में काम करते हैं। इससे बल्ब जलाकर देखें!', '<b>क्या आप जानते हैं?</b> आम भारत का राष्ट्रीय फल है और कमल राष्ट्रीय फूल।',
      '<b>सुझाव:</b> स्मॉगलिंग वायु प्रदूषण से बने हैं। सर्वाइवल में रात को इन्हें साफ़ करें।', '<b>क्या आप जानते हैं?</b> तांबा बिजली का बहुत अच्छा चालक है, इसलिए तार तांबे के बनते हैं।']
  };
  var B = root.EC_B, I = root.EC_I;
  var HN = {}, HF = {};
  function h(id, name, fact) { HN[id] = name; if (fact) HF[id] = fact; }
  h(B.GRASS, 'घास का ब्लॉक', 'घास प्रकाश संश्लेषण से अपना भोजन बनाती है: धूप, पानी और कार्बन डाइऑक्साइड से।');
  h(B.SOIL, 'मिट्टी', 'मिट्टी हज़ारों सालों में बनती है, जब चट्टानें टूटकर मरे हुए पौधों की ह्यूमस से मिलती हैं।');
  h(B.GRANITE, 'ग्रेनाइट', 'ग्रेनाइट क्वार्ट्ज़, फ़ेल्सपार और अभ्रक से बनी आग्नेय चट्टान है। यह ज़मीन के अंदर मैग्मा के धीरे ठंडा होने से बनती है।');
  h(B.SAND, 'रेत', 'ज़्यादातर रेत क्वार्ट्ज़ के बारीक कण होते हैं, यानी सिलिकॉन डाइऑक्साइड (SiO₂)।');
  h(B.PEBBLES, 'कंकड़', 'बहते पानी की रगड़ से चट्टान के टुकड़े गोल और चिकने होकर कंकड़ बनते हैं।');
  h(B.NEEM_LOG, 'नीम का लट्ठा', 'नीम का पेड़ भारत का मूल निवासी है। इसकी पत्तियाँ प्राकृतिक कीट-रोधी हैं।');
  h(B.NEEM_LEAVES, 'नीम की पत्तियाँ', 'पत्तियों में रंध्र (स्टोमेटा) नाम के छोटे छिद्र होते हैं, जिनसे गैसें आती-जाती हैं।');
  h(B.WATER, 'पानी', 'पानी (H₂O) पृथ्वी की सतह का लगभग 71% हिस्सा ढकता है।');
  h(B.BASALT, 'बेसाल्ट', 'बेसाल्ट गहरे रंग की आग्नेय चट्टान है जो लावा के जल्दी ठंडा होने से बनती है। भारत का दक्कन ट्रैप बेसाल्ट से बना है।');
  h(B.CORE, 'कोर की सीमा', 'असली पृथ्वी में कोर लगभग 2,900 किमी नीचे शुरू होता है। यह न टूटने वाली परत इस दुनिया का तल है।');
  h(B.SNOW, 'बर्फ़ (हिम)', 'हिम तब बनता है जब बादलों में जलवाष्प सीधे बर्फ़ के क्रिस्टल में जम जाती है।');
  h(B.ICE, 'बर्फ़', 'बर्फ़ का घनत्व पानी से कम होता है, इसलिए वह तैरती है।');
  h(B.CLAY, 'चिकनी मिट्टी', 'चिकनी मिट्टी बहुत बारीक कणों से बनी होती है। यह पानी रोकती है और पकाने पर सख़्त हो जाती है।');
  h(B.SANDSTONE, 'बलुआ पत्थर', 'बलुआ पत्थर अवसादी चट्टान है: रेत की परतें दबकर और जुड़कर बनी।');
  h(B.COAL_ORE, 'कोयले की परत', 'कोयला ज़्यादातर कार्बन (C) है। यह लाखों साल पहले दबे पौधों से बना, इसलिए यह जीवाश्म ईंधन है।');
  h(B.HAEMATITE, 'हेमाटाइट', 'हेमाटाइट (Fe₂O₃) लोहे का मुख्य अयस्क है। इसे कार्बन के साथ गर्म करने पर लोहा मिलता है।');
  h(B.MALACHITE, 'मैलाकाइट', 'मैलाकाइट हरे रंग का कॉपर कार्बोनेट खनिज है और तांबे (Cu) का अयस्क है।');
  h(B.BAUXITE, 'बॉक्साइट', 'बॉक्साइट एल्युमिनियम (Al) का मुख्य अयस्क है। ओडिशा में बॉक्साइट के बड़े भंडार हैं।');
  h(B.GOLD_ORE, 'सोने की नस', 'सोना (Au) लगभग किसी से अभिक्रिया नहीं करता, इसलिए यह अक्सर शुद्ध धातु के रूप में मिलता है।');
  h(B.QUARTZ, 'क्वार्ट्ज़', 'क्वार्ट्ज़ सिलिकॉन डाइऑक्साइड (SiO₂) है, भूपर्पटी के सबसे आम खनिजों में से एक।');
  h(B.HALITE, 'सेंधा नमक', 'सेंधा नमक (हैलाइट) सोडियम क्लोराइड, NaCl है, यानी वही यौगिक जो खाने का नमक है।');
  h(B.SULFUR, 'गंधक', 'गंधक (S) पीले रंग की अधातु है, जो अक्सर ज्वालामुखियों के पास मिलती है।');
  h(B.PLANKS, 'लकड़ी के तख्ते', 'लकड़ी से बिजली आसानी से नहीं बहती, इसलिए यह कुचालक है।');
  h(B.GLASS, 'काँच', 'काँच रेत (SiO₂) को बहुत तेज़ गर्मी में पिघलाकर बनता है। यह कुचालक है।');
  h(B.BRICK, 'ईंट', 'ईंटें चिकनी मिट्टी के ब्लॉक हैं जिन्हें भट्ठी में पकाकर सख़्त किया जाता है।');
  h(B.RUBBLE, 'पत्थर के टुकड़े', 'टूटी चट्टान के टुकड़े। मज़बूत दीवारों के लिए अच्छे।');
  h(B.IRON_BLOCK, 'लोहे का ब्लॉक', 'लोहा (Fe) चुंबकीय है और बिजली का चालक है।');
  h(B.COPPER_BLOCK, 'तांबे का ब्लॉक', 'तांबा (Cu) बिजली के सबसे अच्छे चालकों में से एक है। इसीलिए तार तांबे के बनते हैं।');
  h(B.ALU_BLOCK, 'एल्युमिनियम का ब्लॉक', 'एल्युमिनियम (Al) हल्का है और इसमें जंग नहीं लगता। इसका उपयोग हवाई जहाज़ और पन्नी में होता है।');
  h(B.GOLD_BLOCK, 'सोने का ब्लॉक', 'सोना बिजली का अच्छा चालक है और कभी काला नहीं पड़ता।');
  h(B.DIYA, 'दीया', 'दीया मिट्टी का तेल वाला दीपक है। तेल जलने पर रासायनिक ऊर्जा प्रकाश और ऊष्मा में बदलती है।');
  h(B.CELL, 'विद्युत सेल', 'सेल रासायनिक ऊर्जा को विद्युत ऊर्जा में बदलता है। धारा सिर्फ़ बंद सर्किट में बहती है।');
  h(B.BULB, 'बल्ब', 'बंद सर्किट में धारा बहने पर बल्ब जलता है।');
  h(B.BULB_ON, 'बल्ब (जलता हुआ)', 'सर्किट बंद है, इसलिए धारा बह रही है और बल्ब जल रहा है।');
  h(B.SOLAR, 'सोलर पैनल', 'सोलर सेल सिलिकॉन से बनते हैं। ये धूप को सीधे बिजली में बदलते हैं, पर सिर्फ़ दिन में।');
  h(B.WIRE, 'तांबे का तार', 'तार सर्किट के हिस्सों को जोड़ता है। सेल से बल्ब तक और फिर वापस सेल तक लूप बनाएँ।');
  h(B.WORKBENCH, 'वर्कबेंच', 'औज़ार और विज्ञान के उपकरण बनाने के लिए वर्कबेंच के पास खड़े हों।');
  h(B.KILN, 'भट्ठी', 'भट्ठी बहुत गर्म चूल्हा है, जिसमें मिट्टी पकाई जाती है और अयस्क गलाए जाते हैं।');
  h(B.MARBLE, 'संगमरमर', 'संगमरमर कायांतरित चट्टान है जो चूना पत्थर पर गर्मी और दबाव से बनती है। ताजमहल मकराना के संगमरमर से बना है।');
  h(B.TERRACOTTA, 'टेराकोटा', 'टेराकोटा का अर्थ है "पकी हुई मिट्टी"।');
  h(B.MANGO_LEAVES, 'आम की पत्तियाँ', 'आम (मैंजिफ़ेरा इंडिका) भारत का राष्ट्रीय फल है।');
  h(B.DEODAR_LOG, 'देवदार का लट्ठा', 'देवदार हिमालय की ऊँचाइयों पर उगता है।');
  h(B.DEODAR_LEAVES, 'देवदार की सुइयाँ', 'शंकुधारी पेड़ों की पत्तियाँ सुई जैसी होती हैं, जिससे ठंडी सूखी हवा में कम पानी उड़ता है।');
  h(B.PALM_LOG, 'नारियल का तना', 'नारियल के पेड़ केरल जैसे रेतीले तटों पर खूब उगते हैं।');
  h(B.PALM_LEAVES, 'नारियल के पत्ते', 'नारियल के पत्ते बहुत बड़े संयुक्त पत्ते होते हैं।');
  h(B.CACTUS, 'नागफनी', 'नागफनी अपने मोटे तने में पानी जमा करती है। इसकी पत्तियाँ काँटे बन गई हैं, जिससे बहुत कम पानी उड़ता है।');
  h(B.MARIGOLD, 'गेंदा', 'गेंदे के फूल भारतीय त्योहारों की मालाओं में लगते हैं।');
  h(B.TALL_GRASS, 'लंबी घास', 'घास की रेशेदार जड़ें मिट्टी को बाँधकर रखती हैं।');
  h(B.SAPLING, 'पौधा', 'पौधा छोटा पेड़ है। इसे मिट्टी पर लगाएँ; धूप और पानी से यह बढ़ता है।');
  h(B.MAGMA, 'मैग्मा', 'मैग्मा सतह के नीचे पिघली चट्टान है। ज्वालामुखी से बाहर आने पर इसे लावा कहते हैं।');
  h(B.AT_H, 'हाइड्रोजन परमाणु', 'हाइड्रोजन (H): परमाणु क्रमांक 1, सबसे हल्का तत्व। संयोजकता 1।');
  h(B.AT_O, 'ऑक्सीजन परमाणु', 'ऑक्सीजन (O): परमाणु क्रमांक 8। संयोजकता 2। हमें साँस लेने के लिए इसकी ज़रूरत है।');
  h(B.AT_C, 'कार्बन परमाणु', 'कार्बन (C): परमाणु क्रमांक 6। संयोजकता 4। यह हर जीवित चीज़ में है।');
  h(B.AT_N, 'नाइट्रोजन परमाणु', 'नाइट्रोजन (N): परमाणु क्रमांक 7। संयोजकता 3। हवा का लगभग 78% नाइट्रोजन है।');
  h(B.AT_NA, 'सोडियम परमाणु', 'सोडियम (Na): परमाणु क्रमांक 11। बहुत क्रियाशील धातु। संयोजकता 1।');
  h(B.AT_CL, 'क्लोरीन परमाणु', 'क्लोरीन (Cl): परमाणु क्रमांक 17। संयोजकता 1। पीने के पानी को सुरक्षित बनाने में काम आती है।');
  var tilesHi = [['TILE_RED', 'लाल'], ['TILE_ORANGE', 'नारंगी'], ['TILE_YELLOW', 'पीली'], ['TILE_GREEN', 'हरी'], ['TILE_TEAL', 'फ़िरोज़ी'], ['TILE_BLUE', 'नीली'], ['TILE_PURPLE', 'बैंगनी'], ['TILE_WHITE', 'सफ़ेद']];
  tilesHi.forEach(function (t) { h(B[t[0]], t[1] + ' मिट्टी की टाइल', 'पकाने से पहले मिट्टी में मिलाए गए खनिजों से टाइलों को रंग मिलता है।'); });
  h(B.SNOW_GRASS, 'बर्फ़ ढकी घास', 'बर्फ़ अच्छी ऊष्मारोधी है। यह नीचे की ज़मीन को गर्म रखती है।');
  h(B.LOTUS, 'कमल', 'कमल भारत का राष्ट्रीय फूल है। इसकी पत्तियाँ पानी को दूर रखती हैं।');
  h(I.STICK, 'छड़ी', 'औज़ारों के लिए साधारण हत्था।');
  h(I.WOOD_PICK, 'लकड़ी की कुदाल', 'कुदाल एक उत्तोलक है: हत्थे पर छोटा बल, नोक पर बड़ा बल देता है।');
  h(I.STONE_PICK, 'पत्थर की कुदाल', 'सख़्त नोक वाले औज़ार सख़्त चट्टानें तोड़ सकते हैं और धातु के अयस्क निकाल सकते हैं।');
  h(I.IRON_PICK, 'लोहे की कुदाल', 'लोहे के औज़ार हर अयस्क निकाल सकते हैं, सोना भी।');
  h(I.WOOD_AXE, 'लकड़ी की कुल्हाड़ी', 'कुल्हाड़ी का फल एक फन्नी (वेज) है: यह लकड़ी को चीर देता है।');
  h(I.STONE_AXE, 'पत्थर की कुल्हाड़ी'); h(I.IRON_AXE, 'लोहे की कुल्हाड़ी');
  h(I.WOOD_BLADE, 'लकड़ी की तलवार', 'स्मॉगलिंग्स को साफ़ करती है।'); h(I.IRON_BLADE, 'लोहे की तलवार', 'स्मॉगलिंग्स को तेज़ी से साफ़ करती है।');
  h(I.COAL, 'कोयला', 'कोयला ईंधन है। भट्ठी में इसका कार्बन धातु के अयस्कों से ऑक्सीजन खींच लेता है।');
  h(I.IRON_INGOT, 'लोहे की सिल्ली', 'Fe₂O₃ + कार्बन → लोहा + कार्बन डाइऑक्साइड। इसे अपचयन कहते हैं।');
  h(I.COPPER_INGOT, 'तांबे की सिल्ली', 'तांबा तन्य है: इसे खींचकर पतले तार बनाए जा सकते हैं।');
  h(I.ALU_INGOT, 'एल्युमिनियम की सिल्ली', 'असली कारखानों में बॉक्साइट से एल्युमिनियम बिजली (विद्युत अपघटन) से निकाला जाता है।');
  h(I.GOLD_INGOT, 'सोने की सिल्ली', 'सोना इतना आघातवर्ध्य है कि 1 ग्राम सोने को पीटकर लगभग 1 वर्ग मीटर की परत बनाई जा सकती है।');
  h(I.MANGO, 'आम', 'आम में विटामिन C और विटामिन A भरपूर होते हैं।');
  h(I.SOOT, 'कालिख', 'कालिख ईंधन जलने से बने कार्बन के बारीक कण हैं। यह हवा को प्रदूषित करती है और फेफड़ों को नुकसान पहुँचाती है।');
  h(I.COCONUT, 'नारियल', 'नारियल पानी पर तैरता है, इसलिए वह समुद्र पार करके दूर के तटों पर उग सकता है।');

  var lang = 'en';
  root.EC_detectLang = function () {
    try {
      var g = localStorage.getItem('eduLang'); if (g) return g === 'hi' ? 'hi' : 'en';
      var s = localStorage.getItem('se_lang'); if (s) return JSON.parse(s) === 'hi' ? 'hi' : 'en';
    } catch (e) { }
    return 'en';
  };
  root.EC_setLang = function (l) { lang = l === 'hi' ? 'hi' : 'en'; };
  root.EC_T = function (k, arg) {
    var v = (lang === 'hi' && HI[k] !== undefined) ? HI[k] : EN[k];
    if (v === undefined) return k;
    if (typeof v === 'string' && arg !== undefined) v = v.replace('%', arg);
    return v;
  };
  root.EC_bname = function (id) { return (lang === 'hi' && HN[id]) || EC_name(id); };
  root.EC_bfact = function (id) { if (lang === 'hi' && HF[id]) return HF[id]; var d = EC_def(id); return d ? d.fact : ''; };
})(this);

/* Eduverse Craft — block and item definitions (original names, art and facts).
   Shared by the page and the world worker (worker only needs the ids). */
(function (root) {
  'use strict';
  var B = {
    AIR: 0, GRASS: 1, SOIL: 2, GRANITE: 3, SAND: 4, PEBBLES: 5, NEEM_LOG: 6, NEEM_LEAVES: 7, WATER: 8,
    BASALT: 9, CORE: 10, SNOW: 11, ICE: 12, CLAY: 13, SANDSTONE: 14, COAL_ORE: 15, HAEMATITE: 16,
    MALACHITE: 17, BAUXITE: 18, GOLD_ORE: 19, QUARTZ: 20, HALITE: 21, SULFUR: 22, PLANKS: 23, GLASS: 24,
    BRICK: 25, RUBBLE: 26, IRON_BLOCK: 27, COPPER_BLOCK: 28, ALU_BLOCK: 29, GOLD_BLOCK: 30, DIYA: 31,
    CELL: 32, BULB: 33, BULB_ON: 34, SOLAR: 35, WIRE: 36, WORKBENCH: 37, KILN: 38, MARBLE: 39,
    TERRACOTTA: 40, MANGO_LEAVES: 41, DEODAR_LOG: 42, DEODAR_LEAVES: 43, PALM_LOG: 44, PALM_LEAVES: 45,
    CACTUS: 46, MARIGOLD: 47, TALL_GRASS: 48, SAPLING: 49, MAGMA: 50,
    AT_H: 51, AT_O: 52, AT_C: 53, AT_N: 54, AT_NA: 55, AT_CL: 56,
    TILE_RED: 57, TILE_ORANGE: 58, TILE_YELLOW: 59, TILE_GREEN: 60, TILE_TEAL: 61, TILE_BLUE: 62, TILE_PURPLE: 63, TILE_WHITE: 64,
    SNOW_GRASS: 65, LOTUS: 66
  };
  var I = {
    STICK: 128, WOOD_PICK: 129, STONE_PICK: 130, IRON_PICK: 131, WOOD_AXE: 132, STONE_AXE: 133, IRON_AXE: 134,
    WOOD_BLADE: 135, IRON_BLADE: 136, COAL: 137, IRON_INGOT: 138, COPPER_INGOT: 139, ALU_INGOT: 140,
    GOLD_INGOT: 141, MANGO: 142, SOOT: 143, COCONUT: 144
  };
  root.EC_B = B; root.EC_I = I;
  if (typeof document === 'undefined') return; // worker stops here

  /* d(name, tiles, opts). tiles: one name, or [top, side, bottom]. */
  var D = [];
  function d(id, name, tiles, o) {
    o = o || {};
    if (typeof tiles === 'string') tiles = [tiles, tiles, tiles];
    D[id] = {
      id: id, name: name, tiles: tiles,
      solid: o.solid !== false, opaque: o.opaque !== false && !o.cut && !o.liquid && !o.shape,
      cut: !!o.cut, liquid: !!o.liquid, shape: o.shape || 'cube', emit: o.emit || null,
      hard: o.hard == null ? 1 : o.hard, tool: o.tool || null, tier: o.tier || 0,
      drop: o.drop === undefined ? id : o.drop, cat: o.cat || 'Building', sym: o.sym || '',
      fact: o.fact || '', conduct: !!o.conduct, creativeOnly: !!o.creativeOnly, hidden: !!o.hidden,
      snd: o.snd || 'stone', color: o.color || '#888'
    };
  }
  var N = 'Nature', R = 'Rocks & Minerals', BU = 'Building', S = 'Science', A = 'Atoms', C = 'Colours';
  d(B.GRASS, 'Grass Block', ['grass_top', 'grass_side', 'soil'], { hard: .6, tool: 'shovel', drop: B.SOIL, cat: N, snd: 'grass', color: '#6cbf4a', fact: 'Grass makes its own food by photosynthesis, using sunlight, water and carbon dioxide.' });
  d(B.SOIL, 'Soil', 'soil', { hard: .5, tool: 'shovel', cat: N, snd: 'soil', color: '#8a5a3a', fact: 'Soil forms over thousands of years as rocks break down and mix with humus from dead plants.' });
  d(B.GRANITE, 'Granite', 'granite', { hard: 4, tool: 'pick', tier: 1, drop: B.RUBBLE, cat: R, color: '#9a8f8c', fact: 'Granite is an igneous rock made of quartz, feldspar and mica. It forms when magma cools slowly underground.' });
  d(B.SAND, 'Sand', 'sand', { hard: .5, tool: 'shovel', cat: N, snd: 'sand', color: '#e8cf94', fact: 'Most sand is tiny grains of quartz, which is silicon dioxide (SiO₂).' });
  d(B.PEBBLES, 'Pebbles', 'pebbles', { hard: .7, tool: 'shovel', cat: N, snd: 'sand', color: '#8f8a86', fact: 'Pebbles are bits of rock rounded and smoothed by flowing water.' });
  d(B.NEEM_LOG, 'Neem Log', ['neem_top', 'neem_bark', 'neem_top'], { hard: 2, tool: 'axe', cat: N, snd: 'wood', color: '#7a5a3c', fact: 'The neem tree is native to India. Its leaves are used as a natural insect repellent.' });
  d(B.NEEM_LEAVES, 'Neem Leaves', 'neem_leaves', { hard: .3, cut: true, drop: -1, cat: N, snd: 'leaf', color: '#4f9a3a', fact: 'Leaves have tiny pores called stomata that let gases in and out.' });
  d(B.WATER, 'Water', 'water', { solid: false, liquid: true, hard: -1, drop: -1, cat: N, snd: 'water', color: '#3a8fd6', fact: 'Water (H₂O) covers about 71% of Earth\'s surface.' });
  d(B.BASALT, 'Basalt', 'basalt', { hard: 6, tool: 'pick', tier: 1, cat: R, color: '#4a4c55', fact: 'Basalt is a dark igneous rock formed when lava cools quickly. The Deccan Traps of India are made of basalt.' });
  d(B.CORE, 'Core Boundary', 'core', { hard: -1, drop: -1, cat: R, creativeOnly: true, color: '#2a1414', fact: 'In the real Earth the core begins about 2,900 km down. This unbreakable layer is the bottom of this world.' });
  d(B.SNOW, 'Snow', 'snow', { hard: .4, tool: 'shovel', cat: N, snd: 'snow', color: '#f1f6fb', fact: 'Snow forms when water vapour in clouds freezes straight into ice crystals.' });
  d(B.ICE, 'Ice', 'ice', { hard: .6, tool: 'pick', drop: -1, cat: N, snd: 'glass', color: '#a8d8f0', fact: 'Ice is less dense than liquid water, so it floats.' });
  d(B.CLAY, 'Clay', 'clay', { hard: .6, tool: 'shovel', cat: N, snd: 'soil', color: '#9eaab6', fact: 'Clay is made of very fine particles. It holds water and hardens when baked.' });
  d(B.SANDSTONE, 'Sandstone', ['sandstone_top', 'sandstone', 'sandstone_top'], { hard: 3, tool: 'pick', tier: 1, cat: R, color: '#dcc188', fact: 'Sandstone is a sedimentary rock: layers of sand pressed and cemented together.' });
  d(B.COAL_ORE, 'Coal Seam', 'coal_ore', { hard: 4.5, tool: 'pick', tier: 1, drop: I.COAL, cat: R, sym: 'C', color: '#3a3a3e', fact: 'Coal is mostly carbon (C). It formed from plants buried millions of years ago, so it is a fossil fuel.' });
  d(B.HAEMATITE, 'Haematite', 'haematite', { hard: 5, tool: 'pick', tier: 2, cat: R, sym: 'Fe₂O₃', color: '#a5523f', fact: 'Haematite (Fe₂O₃) is the main ore of iron. Heating it with carbon gives iron metal.' });
  d(B.MALACHITE, 'Malachite', 'malachite', { hard: 5, tool: 'pick', tier: 2, cat: R, sym: 'Cu', color: '#2e9e72', fact: 'Malachite is a green copper carbonate mineral and an ore of copper (Cu).' });
  d(B.BAUXITE, 'Bauxite', 'bauxite', { hard: 5, tool: 'pick', tier: 2, cat: R, sym: 'Al', color: '#c8775a', fact: 'Bauxite is the main ore of aluminium (Al). Odisha in India has large bauxite deposits.' });
  d(B.GOLD_ORE, 'Gold Vein', 'gold_ore', { hard: 5.5, tool: 'pick', tier: 3, cat: R, sym: 'Au', color: '#d9b440', fact: 'Gold (Au) hardly reacts with anything, so it is often found as pure metal.' });
  d(B.QUARTZ, 'Quartz', 'quartz', { hard: 4, tool: 'pick', tier: 1, cat: R, sym: 'SiO₂', color: '#e9dfe8', snd: 'glass', fact: 'Quartz is silicon dioxide (SiO₂), one of the most common minerals in Earth\'s crust.' });
  d(B.HALITE, 'Rock Salt', 'halite', { hard: 3, tool: 'pick', tier: 1, cat: R, sym: 'NaCl', color: '#f0d4d8', fact: 'Rock salt (halite) is sodium chloride, NaCl, the same compound as table salt.' });
  d(B.SULFUR, 'Sulfur', 'sulfur', { hard: 3, tool: 'pick', tier: 1, cat: R, sym: 'S', color: '#e2d23a', fact: 'Sulfur (S) is a yellow non-metal often found near volcanoes.' });
  d(B.PLANKS, 'Wood Planks', 'planks', { hard: 2, tool: 'axe', cat: BU, snd: 'wood', color: '#c08a52', fact: 'Wood does not let electricity flow easily, so it is an insulator.' });
  d(B.GLASS, 'Glass', 'glass', { hard: .5, cut: true, drop: -1, cat: BU, snd: 'glass', color: '#cfe9f2', fact: 'Glass is made by melting sand (SiO₂) at very high temperature. It is an insulator.' });
  d(B.BRICK, 'Brick', 'brick', { hard: 4, tool: 'pick', tier: 1, cat: BU, color: '#b5523a', fact: 'Bricks are clay blocks baked hard in a kiln.' });
  d(B.RUBBLE, 'Rubble Stone', 'rubble', { hard: 4, tool: 'pick', tier: 1, cat: BU, color: '#8d8682', fact: 'Broken rock pieces. Good for strong walls.' });
  d(B.IRON_BLOCK, 'Iron Block', 'iron_block', { hard: 5, tool: 'pick', tier: 2, cat: S, conduct: true, snd: 'metal', color: '#c9ccd1', fact: 'Iron (Fe) is magnetic and conducts electricity.' });
  d(B.COPPER_BLOCK, 'Copper Block', 'copper_block', { hard: 5, tool: 'pick', tier: 2, cat: S, conduct: true, snd: 'metal', color: '#d98a4e', fact: 'Copper (Cu) is one of the best conductors of electricity. That is why wires are made of it.' });
  d(B.ALU_BLOCK, 'Aluminium Block', 'alu_block', { hard: 5, tool: 'pick', tier: 2, cat: S, conduct: true, snd: 'metal', color: '#dfe5ea', fact: 'Aluminium (Al) is light and does not rust. It is used in aircraft and foil.' });
  d(B.GOLD_BLOCK, 'Gold Block', 'gold_block', { hard: 5, tool: 'pick', tier: 2, cat: S, conduct: true, snd: 'metal', color: '#f0c83c', fact: 'Gold conducts electricity well and never tarnishes.' });
  d(B.DIYA, 'Diya Lamp', 'diya', { shape: 'diya', solid: false, hard: .1, cat: BU, emit: [1.0, .62, .25], snd: 'soil', color: '#d0763a', fact: 'A diya is a clay oil lamp. Burning oil releases stored chemical energy as light and heat.' });
  d(B.CELL, 'Electric Cell', ['cell_top', 'cell_side', 'cell_bottom'], { hard: 1, cat: S, conduct: true, snd: 'metal', color: '#2f3a48', fact: 'A cell changes chemical energy into electrical energy. Current flows only around a closed circuit.' });
  d(B.BULB, 'Bulb', 'bulb', { hard: .5, cut: false, cat: S, conduct: true, snd: 'glass', color: '#e8e2c8', fact: 'A bulb glows when an electric current flows through it in a closed circuit.' });
  d(B.BULB_ON, 'Bulb (glowing)', 'bulb_on', { hard: .5, drop: B.BULB, cat: S, conduct: true, emit: [1.0, .92, .62], snd: 'glass', hidden: true, color: '#fff2b0', fact: 'The circuit is closed, so current flows and the bulb glows.' });
  d(B.SOLAR, 'Solar Panel', ['solar_top', 'metal_side', 'metal_side'], { hard: 1, cat: S, conduct: true, snd: 'metal', color: '#24477a', fact: 'Solar cells are made of silicon. They turn sunlight straight into electricity, but only by day.' });
  d(B.WIRE, 'Copper Wire', 'wire', { shape: 'wire', solid: false, hard: .1, cat: S, conduct: true, snd: 'metal', color: '#d98a4e', fact: 'Wires join the parts of a circuit. Make a loop from a cell, through a bulb, and back to the cell.' });
  d(B.WORKBENCH, 'Workbench', ['bench_top', 'bench_side', 'planks'], { hard: 2, tool: 'axe', cat: BU, snd: 'wood', color: '#b07a46', fact: 'Stand near a workbench to craft tools and science devices.' });
  d(B.KILN, 'Kiln', ['kiln_top', 'kiln_side', 'kiln_top'], { hard: 4, tool: 'pick', tier: 1, cat: BU, color: '#9a4b36', fact: 'A kiln is a very hot oven for firing clay and smelting ores.' });
  d(B.MARBLE, 'Marble', 'marble', { hard: 4, tool: 'pick', tier: 1, cat: BU, color: '#f2efe9', fact: 'Marble is a metamorphic rock made from limestone by heat and pressure. The Taj Mahal is built of Makrana marble.' });
  d(B.TERRACOTTA, 'Terracotta', 'terracotta', { hard: 3, tool: 'pick', tier: 1, cat: BU, color: '#c8683e', fact: 'Terracotta means "baked earth". It is fired clay.' });
  d(B.MANGO_LEAVES, 'Mango Leaves', 'mango_leaves', { hard: .3, cut: true, drop: -1, cat: N, snd: 'leaf', color: '#3f8a34', fact: 'The mango (Mangifera indica) is the national fruit of India.' });
  d(B.DEODAR_LOG, 'Deodar Log', ['deodar_top', 'deodar_bark', 'deodar_top'], { hard: 2, tool: 'axe', cat: N, snd: 'wood', color: '#5a4030', fact: 'The deodar cedar grows high in the Himalayas.' });
  d(B.DEODAR_LEAVES, 'Deodar Needles', 'deodar_leaves', { hard: .3, cut: true, drop: -1, cat: N, snd: 'leaf', color: '#2f6a4f', fact: 'Conifers have needle-shaped leaves that lose less water in cold, dry air.' });
  d(B.PALM_LOG, 'Palm Trunk', ['palm_top', 'palm_bark', 'palm_top'], { hard: 2, tool: 'axe', cat: N, snd: 'wood', color: '#a5865a', fact: 'Coconut palms grow well on sandy coasts such as Kerala\'s.' });
  d(B.PALM_LEAVES, 'Palm Fronds', 'palm_leaves', { hard: .3, cut: true, drop: -1, cat: N, snd: 'leaf', color: '#5ba83a', fact: 'Palm fronds are huge compound leaves.' });
  d(B.CACTUS, 'Cactus', ['cactus_top', 'cactus_side', 'cactus_top'], { hard: .5, cat: N, snd: 'leaf', color: '#3f8f44', fact: 'A cactus stores water in its thick stem. Its leaves are spines, which lose very little water.' });
  d(B.MARIGOLD, 'Marigold', 'marigold', { shape: 'cross', solid: false, hard: 0, cat: N, snd: 'leaf', color: '#f39c1e', fact: 'Marigolds are used in garlands for Indian festivals.' });
  d(B.TALL_GRASS, 'Tall Grass', 'tall_grass', { shape: 'cross', solid: false, hard: 0, drop: -1, cat: N, snd: 'leaf', color: '#6cbf4a', fact: 'Grasses have fibrous roots that hold soil together.' });
  d(B.SAPLING, 'Sapling', 'sapling', { shape: 'cross', solid: false, hard: 0, cat: N, snd: 'leaf', color: '#5aa83a', fact: 'A sapling is a young tree. Plant it on soil; with light and water it grows.' });
  d(B.MAGMA, 'Magma', 'magma', { hard: -1, drop: -1, cat: R, solid: false, liquid: true, emit: [1.0, .45, .15], creativeOnly: true, color: '#ff6a1a', fact: 'Magma is molten rock below the surface. When it comes out of a volcano it is called lava.' });
  d(B.AT_H, 'Hydrogen Atom', 'at_h', { hard: .3, cat: A, sym: 'H', creativeOnly: true, snd: 'glass', color: '#f4f4f4', fact: 'Hydrogen (H): atomic number 1, the lightest element. Valency 1.' });
  d(B.AT_O, 'Oxygen Atom', 'at_o', { hard: .3, cat: A, sym: 'O', creativeOnly: true, snd: 'glass', color: '#e0413a', fact: 'Oxygen (O): atomic number 8. Valency 2. We need it to breathe.' });
  d(B.AT_C, 'Carbon Atom', 'at_c', { hard: .3, cat: A, sym: 'C', creativeOnly: true, snd: 'glass', color: '#3a3d44', fact: 'Carbon (C): atomic number 6. Valency 4. It is in every living thing.' });
  d(B.AT_N, 'Nitrogen Atom', 'at_n', { hard: .3, cat: A, sym: 'N', creativeOnly: true, snd: 'glass', color: '#3a64d8', fact: 'Nitrogen (N): atomic number 7. Valency 3. About 78% of air is nitrogen.' });
  d(B.AT_NA, 'Sodium Atom', 'at_na', { hard: .3, cat: A, sym: 'Na', creativeOnly: true, snd: 'glass', color: '#9a5ad8', fact: 'Sodium (Na): atomic number 11. A very reactive metal. Valency 1.' });
  d(B.AT_CL, 'Chlorine Atom', 'at_cl', { hard: .3, cat: A, sym: 'Cl', creativeOnly: true, snd: 'glass', color: '#3ac25a', fact: 'Chlorine (Cl): atomic number 17. Valency 1. Used to make drinking water safe.' });
  var tiles = [['TILE_RED', 'Red', '#d8453f'], ['TILE_ORANGE', 'Orange', '#ee8a2c'], ['TILE_YELLOW', 'Yellow', '#f2cb3a'], ['TILE_GREEN', 'Green', '#4bb04f'], ['TILE_TEAL', 'Teal', '#2eaaa0'], ['TILE_BLUE', 'Blue', '#3b6fd8'], ['TILE_PURPLE', 'Purple', '#8a4fc8'], ['TILE_WHITE', 'White', '#eeeae2']];
  tiles.forEach(function (t) { d(B[t[0]], t[1] + ' Clay Tile', 'tile_' + t[1].toLowerCase(), { hard: 2, tool: 'pick', tier: 1, cat: C, color: t[2], fact: 'Clay tiles get their colours from minerals mixed into the clay before firing.' }); });
  d(B.SNOW_GRASS, 'Snowy Grass', ['snow', 'snow_side', 'soil'], { hard: .6, tool: 'shovel', drop: B.SOIL, cat: N, snd: 'snow', color: '#e8eef4', fact: 'Snow is a good insulator. It keeps the ground below it warmer.' });
  d(B.LOTUS, 'Lotus', 'lotus', { shape: 'cross', solid: false, hard: 0, cat: N, snd: 'leaf', color: '#f08bb5', fact: 'The lotus is the national flower of India. Its leaves repel water.' });

  /* Items (non-block). tool: pick/axe/blade; tier 1 wood, 2 stone, 3 iron. */
  var IT = [];
  function it(id, name, icon, o) { o = o || {}; IT[id] = { id: id, name: name, icon: icon, tool: o.tool || null, tier: o.tier || 0, speed: o.speed || 1, dmg: o.dmg || 1, food: o.food || 0, fact: o.fact || '', stack: o.stack || 64 }; }
  it(I.STICK, 'Stick', 'stick', { fact: 'A simple handle for tools.' });
  it(I.WOOD_PICK, 'Wooden Pickaxe', 'pick_wood', { tool: 'pick', tier: 1, speed: 3, dmg: 2, stack: 1, fact: 'A pickaxe is a lever: a small push on the handle gives a big force at the tip.' });
  it(I.STONE_PICK, 'Stone Pickaxe', 'pick_stone', { tool: 'pick', tier: 2, speed: 5, dmg: 3, stack: 1, fact: 'Harder tool tips can break harder rocks and mine metal ores.' });
  it(I.IRON_PICK, 'Iron Pickaxe', 'pick_iron', { tool: 'pick', tier: 3, speed: 8, dmg: 4, stack: 1, fact: 'Iron tools can mine every ore, even gold.' });
  it(I.WOOD_AXE, 'Wooden Axe', 'axe_wood', { tool: 'axe', tier: 1, speed: 3, dmg: 3, stack: 1, fact: 'An axe blade is a wedge: it splits wood apart.' });
  it(I.STONE_AXE, 'Stone Axe', 'axe_stone', { tool: 'axe', tier: 2, speed: 5, dmg: 4, stack: 1 });
  it(I.IRON_AXE, 'Iron Axe', 'axe_iron', { tool: 'axe', tier: 3, speed: 8, dmg: 5, stack: 1 });
  it(I.WOOD_BLADE, 'Wooden Blade', 'blade_wood', { tool: 'blade', tier: 1, dmg: 4, stack: 1, fact: 'Clears away Smoglings.' });
  it(I.IRON_BLADE, 'Iron Blade', 'blade_iron', { tool: 'blade', tier: 3, dmg: 7, stack: 1, fact: 'Clears away Smoglings fast.' });
  it(I.COAL, 'Coal', 'coal', { fact: 'Coal is fuel. In the kiln its carbon pulls oxygen out of metal ores.' });
  it(I.IRON_INGOT, 'Iron Ingot', 'ingot_iron', { fact: 'Fe₂O₃ + carbon → iron + carbon dioxide. This is called reduction.' });
  it(I.COPPER_INGOT, 'Copper Ingot', 'ingot_copper', { fact: 'Copper is ductile: it can be drawn into thin wires.' });
  it(I.ALU_INGOT, 'Aluminium Ingot', 'ingot_alu', { fact: 'In real factories aluminium is taken out of bauxite using electricity (electrolysis).' });
  it(I.GOLD_INGOT, 'Gold Ingot', 'ingot_gold', { fact: 'Gold is so malleable that 1 gram can be beaten into a sheet about 1 square metre.' });
  it(I.MANGO, 'Mango', 'mango', { food: 5, fact: 'Mangoes are rich in vitamin C and vitamin A.' });
  it(I.SOOT, 'Soot', 'soot', { fact: 'Soot is tiny carbon particles from burning fuel. It pollutes air and harms lungs.' });
  it(I.COCONUT, 'Coconut', 'coconut', { food: 4, fact: 'A coconut floats, so it can travel across seas and grow on far beaches.' });

  root.EC_BLOCKS = D; root.EC_ITEMS = IT;
  root.EC_def = function (id) { return id >= 128 ? IT[id] : D[id]; };
  root.EC_name = function (id) { var x = root.EC_def(id); return x ? x.name : '?'; };
})(this);

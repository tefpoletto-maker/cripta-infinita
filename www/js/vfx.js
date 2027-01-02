// Motor de VFX Pixel Art, Atlas de Sprites de Ataque 16x16, Particulas, Trauma Camera Shake e Hit Stop
// Garante que TODA habilidade do jogador, evocacao e monstro tenha animacao e Sprite de ataque proprios.

const SPRITE_PALETTE = {
  '.': null,
  'K': '#0d0a14',
  'W': '#ffffff',
  'S': '#cfd8e8',
  'G': '#7e8ba3',
  'Y': '#fff2a1',
  'O': '#f5a623',
  'R': '#e63946',
  'D': '#8f1d2c',
  'B': '#4fd1e8',
  'U': '#266cc4',
  'V': '#59ff7d',
  'E': '#2b9348',
  'P': '#c77dff',
  'M': '#6b2aad',
  'T': '#9c6b43',
  'L': '#5c3d24',
};

// 29 Sprites Pixel Art 16x16 exclusivos para cada familia de habilidade (Heroi, Evocacoes e Monstros)
const ATTACK_SPRITE_GRIDS = {
  sword: [
    '............KKK.',
    '...........KWWK.',
    '..........KWSWK.',
    '.........KWSWK..',
    '........KWSWK...',
    '.......KWSWK....',
    '......KWSWK.....',
    '..KK.KWSWK......',
    '..KOKWSWK.......',
    '...KOOOK........',
    '..KOTOK.........',
    '.KTTK.KO........',
    'KTK...KK........',
    'KK..............',
    '................',
    '................',
  ],
  twin_blades: [
    '.KKK........KKK.',
    '.KWWK......KWWK.',
    '..KWSK....KSWK..',
    '...KWSK..KSWK...',
    '....KWSKKSWK....',
    '.....KWWWWK.....',
    '.....KSWWSK.....',
    '....KSWKKSWK....',
    '...KOOK..KOOK...',
    '..KTTK....KTTK..',
    '.KTK........KTK.',
    '.KK..........KK.',
    '................',
    '................',
    '................',
    '................',
  ],
  dagger: [
    '................',
    '..........KKKK..',
    '.........KWWWK..',
    '........KWSSK...',
    '.......KWSSK....',
    '......KWSSK.....',
    '....KKWSSK......',
    '....KOOOK.......',
    '.....KTK........',
    '....KTTK........',
    '...KPK..........',
    '...KK...........',
    '................',
    '................',
    '................',
    '................',
  ],
  axe: [
    '.....KKKKKK.....',
    '...KKWWWWWWKK...',
    '..KWSSSSSSSSWK..',
    '.KWSGGGGKTGGSWK.',
    '.KWSGGGKTKGGSWK.',
    '..KWSSKTKSSSWK..',
    '...KKKTKKKKKK...',
    '.....KTK........',
    '....KTTK........',
    '....KTK.........',
    '...KTTK.........',
    '...KTK..........',
    '..KTTK..........',
    '..KOK...........',
    '..KK............',
    '................',
  ],
  hammer: [
    '...KKKKKKKKKK...',
    '..KWWWWWWWWWWK..',
    '.KWSSSSSSSSSSWK.',
    '.KWSGGGGGGGGSWK.',
    '.KWSSYYYYYYSSWK.',
    '..KKKKKKKKKKKK..',
    '......KTTK......',
    '......KTTK......',
    '......KTTK......',
    '......KTTK......',
    '......KTTK......',
    '......KOOK......',
    '......KTTK......',
    '......KKKK......',
    '................',
    '................',
  ],
  shield_bash: [
    '...KKKKKKKKKK...',
    '..KYYYYYYYYYYK..',
    '.KYUUUUUUUUUUYK.',
    '.KYUBBBBBBBBUYk.'.replace('k', 'K'),
    '.KYUBWWYYWWBUYK.',
    '.KYUBBBBBBBBUYK.',
    '.KYUUUUYYUUUUYK.',
    '..KYUUUYYUUUYK..',
    '..KYUUUYYUUUYK..',
    '...KYUUUUUUYK...',
    '....KYUUUUYK....',
    '.....KYYYYK.....',
    '......KKKK......',
    '................',
    '................',
    '................',
  ],
  arrow: [
    '...........KKKK.',
    '..........KWWWK.',
    '.........KWSSWK.',
    '........KTTTWK..',
    '.......KTTTK....',
    '......KTTTK.....',
    '.....KTTTK......',
    '....KTTTK.......',
    '...KTTTK........',
    '..KVVVK.........',
    '.KVVVVK.........',
    'KVV.VK..........',
    'KK..K...........',
    '................',
    '................',
    '................',
  ],
  silver_arrow: [
    '...........KKKK.',
    '..........KWWWK.',
    '.........KYYYYK.',
    '........KBBBBWK.',
    '.......KWWBK....',
    '......KWWBK.....',
    '.....KWWBK......',
    '....KWWBK.......',
    '...KWWBK........',
    '..KYYYK.........',
    '.KYYYYK.........',
    'KYY.YK..........',
    'KK..K...........',
    '................',
    '................',
    '................',
  ],
  bear_trap: [
    '................',
    '................',
    '..K..K..K..K..K.',
    '.KWKKWKKWKKWKKWK',
    '.KSSSSSSSSSSSSSK',
    '.KGGGGGGGGGGGGGK',
    '..KKKOOOOOOOKKK.',
    '...KSSSSSSSSSK..',
    '..KWKKWKKWKKWKK.',
    '..K..K..K..K..K.',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  claw: [
    '.KK...KK...KK...',
    'KWWK.KWWK.KWWK..',
    '.KRRK.KRRK.KRRK.',
    '..KRRK.KRRK.KRRK',
    '...KRRK.KRRK.KRK',
    '....KRRK.KRRK.KK',
    '.....KRRK.KRRK..',
    '......KDDK.KDDK.',
    '.......KDK..KDK.',
    '........KK...KK.',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  fang: [
    '..KKKKKKKKKKKK..',
    '.KDDDDDDDDDDDDK.',
    '.KWWWRRRRRRWWWK.',
    '.KWWWRWKKWRWWWK.',
    '..KWWK.KK.KWWK..',
    '..KWWK....KWWK..',
    '...KWK....KWK...',
    '...KRK....KRK...',
    '...KK......KK...',
    '....K......K....',
    '...KRK....KRK...',
    '....K......K....',
    '................',
    '................',
    '................',
    '................',
  ],
  fireball: [
    '.......KK.......',
    '.....KKOOKK.....',
    '....KOOOOOOK....',
    '...KOOYYYYOOK...',
    '..KORRYYYYRROK..',
    '.KORRYWWWWYRROK.',
    '.KORRYWWWWYRROK.',
    '.KORRYYYYYYRROK.',
    '..KRRRYYYYRRRK..',
    '..KDRRRRRRRRDK..',
    '...KDDDRRRDDK...',
    '....KKDDDDKK....',
    '......KKKK......',
    '................',
    '................',
    '................',
  ],
  ice_shard: [
    '.......KK.......',
    '......KWWK......',
    '.....KWBBWK.....',
    '....KWBBBBWK....',
    '...KWBBWWBBWK...',
    '..KWBBWWWWBBWK..',
    '..KUBBWWWWBBUK..',
    '...KUBBBBBBUK...',
    '....KUBBBBUK....',
    '.....KUUUUK.....',
    '......KUUk......'.replace('k', 'K'),
    '.......KK.......',
    '................',
    '................',
    '................',
    '................',
  ],
  boulder: [
    '....KKKKKKKK....',
    '..KKTTTTTTTTKK..',
    '.KTTTLLLLLLTTTK.',
    '.KTTLLTTTTLLTTK.',
    'KTTLTTTTTTTLTTTK',
    'KTTTLTTTTTTLTTTK',
    'KLLLLTTTTTTLLLLK',
    '.KLLLLTTTTLLLLK.',
    '.KTTTLLLLLLTTTK.',
    '..KKLLLLLLLLKK..',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  thunder: [
    '.......KKKKKK...',
    '......KYYYYWK...',
    '.....KYYWWWK....',
    '....KYYWWK......',
    '...KYYYYKKKK....',
    '..KYYYYWWWWK....',
    '.....KKYYWK.....',
    '....KYYWWK......',
    '...KYYWWK.......',
    '..KYYWK.........',
    '.KYYK...........',
    '.KK.............',
    '................',
    '................',
    '................',
    '................',
  ],
  skull: [
    '....KKKKKKKK....',
    '..KKWWWWWWWWKK..',
    '.KWWWWWWWWWWWWK.',
    '.KWWKKKWWKKKWWK.',
    '.KWWKPKWWKPKWWK.',
    '.KWWKKKWWKKKWWK.',
    '.KWWWWWWWWWWWWK.',
    '..KWWWWKKWWWWK..',
    '...KWWKWWKWWK...',
    '...KKKKKKKKKK...',
    '....KWKWWKWK....',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
    '................',
  ],
  scythe: [
    '...KKKKKKKKK....',
    '.KKWWWWWWWWWK...',
    'KWPPPPPPPPPPWK..',
    'KWPMMMMMMMKKTK..',
    'KWMKKKKKK..KTK..',
    '.KK.......KTTK..',
    '..........KTK...',
    '.........KTTK...',
    '.........KTK....',
    '........KTTK....',
    '........KTK.....',
    '.......KTTK.....',
    '.......KPK......',
    '.......KK.......',
    '................',
    '................',
  ],
  cross: [
    '......KKKK......',
    '.....KYYYYK.....',
    '.....KYWWYK.....',
    '..KKKKYWWYKKKK..',
    '.KYYYYWWWWYYYYK.',
    '.KYWWWWWWWWWWYK.',
    '.KYYYYWWWWYYYYK.',
    '..KKKKYWWYKKKK..',
    '.....KYWWYK.....',
    '.....KYWWYK.....',
    '.....KYWWYK.....',
    '.....KYYYYK.....',
    '......KKKK......',
    '................',
    '................',
    '................',
  ],
  chalice: [
    '...KKKKKKKKKK...',
    '..KYYYYYYYYYYK..',
    '..KYVVVVVVVVYK..',
    '...KYWWWWWWYK...',
    '...KYYYYYYYYK...',
    '....KYYYYYYK....',
    '.....KYYYYK.....',
    '......KYYK......',
    '......KYYK......',
    '.....KYYYYK.....',
    '....KYYYYYYK....',
    '...KKKKKKKKKK...',
    '................',
    '................',
    '................',
    '................',
  ],
  flask_acid: [
    '......KKKK......',
    '.....KTTTTK.....',
    '......KSSK......',
    '.....KWWWWK.....',
    '....KWVVVVWK....',
    '...KWVVWWVVWK...',
    '..KWVVVVVVVVWK..',
    '..KWVVEEEEVVWK..',
    '..KWEEEEEEEEWK..',
    '...KWWWWWWWWK...',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  bomb: [
    '.........KKOYY..',
    '........KTTKOY..',
    '.......KKKK.....',
    '.....KKGGGGKK...',
    '....KGGWWWWGGK..',
    '...KGGWWGGGGGGK.',
    '...KGGGGGGGGGGK.',
    '...KGGGGKKKGGGK.',
    '...KGGGKKKKKGGK.',
    '....KGGGKKKGGK..',
    '.....KKGGGGKK...',
    '.......KKKK.....',
    '................',
    '................',
    '................',
    '................',
  ],
  gear: [
    '......KKKK......',
    '..KK.KOOOO.KK...',
    '.KOOKOOOOOOKOOK.',
    '..KOOOOOOOOOOK..',
    '.KOOOKKKKKKOOOK.',
    'KOOOKSGGGGSKOOOK',
    'KOOOKSGKKGSKOOOK',
    'KOOOKSGKKGSKOOOK',
    'KOOOKSGGGGSKOOOK',
    '.KOOOKKKKKKOOOK.',
    '..KOOOOOOOOOOK..',
    '.KOOKOOOOOOKOOK.',
    '..KK..KKKK..KK..',
    '................',
    '................',
    '................',
  ],
  totem: [
    '....KKKKKKKK....',
    '..KKOOOOOOOOkk..'.replace('kk', 'KK'),
    '.KOOYYKTTKYYOOK.',
    '.KTTTTWWWWTTTTK.',
    '..KKKKTTTTKKKK..',
    '...KTTVVVVTTK...',
    '...KTTVWWVTTK...',
    '...KTTTTTTTTK...',
    '...KTTTRRTTTK...',
    '...KTTTRRTTTK...',
    '..KTTTTTTTTTTK..',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
    '................',
    '................',
  ],
  paw: [
    '..KK...KK...KK..',
    '.KBBK.KBBK.KBBK.',
    '.KWWK.KWWK.KWWK.',
    '..KK...KK...KK..',
    '.KK..........KK.',
    'KBBK..KKKK..KBBK',
    'KWWK.KBBBBK.KWWK',
    '.KK.KBWWWWBK.KK.',
    '....KBWWWWBK....',
    '....KBBBBBBK....',
    '.....KKKKKK.....',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  mirror: [
    '....KKKKKKKK....',
    '...KPPPPPPPPK...',
    '..KPBBBBBBBBPK..',
    '..KPBWWBBBBBPK..',
    '..KPBWBBBBWBPK..',
    '..KPBBBBBWBBPK..',
    '..KPBBBBWBBBPK..',
    '..KPBBBBBBBBPK..',
    '...KPPPPPPPPK...',
    '....KKKKKKKK....',
    '......KPPK......',
    '.....KPPPPK.....',
    '.....KKKKKK.....',
    '................',
    '................',
    '................',
  ],
  hourglass: [
    '..KKKKKKKKKKKK..',
    '..KOOOOOOOOOOK..',
    '...KWYYYYYYWK...',
    '....KWYYYYWK....',
    '.....KWYYWK.....',
    '......KYYK......',
    '......KYYK......',
    '.....KWYYWK.....',
    '....KWWYYWWK....',
    '...KWWYYYYWWK...',
    '..KOOOOOOOOOOK..',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
    '................',
    '................',
  ],
  horn: [
    '..........KKKK..',
    '.........KYYYYK.',
    '........KYOOOOYK',
    '.......KYOOOOOYK',
    '......KYOOOKKKK.',
    '....KKYOOOK.....',
    '..KKTTYOOK......',
    '.KTTTTYOK.......',
    '.KTTKKYK........',
    '..KK..K.........',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  eye_curse: [
    '................',
    '....KKKKKKKK....',
    '..KKPPPPPPPPKK..',
    '.KPPWWWWWWWWPPK.',
    'KPPWWMMMMMMWWPPK',
    'KPWWMMRRRRMMWWPK',
    'KPWWMRKKKKRMWWPK',
    'KPWWMMRRRRMMWWPK',
    'KPPWWMMMMMMWWPPK',
    '.KPPWWWWWWWWPPK.',
    '..KKPPPPPPPPKK..',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
    '................',
  ],
  cauldron: [
    '....KVV..VVK....',
    '...KVVVVVVVVK...',
    '..KKKKKKKKKKKK..',
    '..KGGGGGGGGGGK..',
    '.KGGGGWWWWGGGGK.',
    '.KGGGGGGGGGGGGK.',
    '.KGGGGGGGGGGGGK.',
    '..KGGGGGGGGGGK..',
    '...KKKKKKKKKK...',
    '...KGGK..KGGK...',
    '...KKK....KKK...',
    '................',
    '................',
    '................',
    '................',
  ],
  potion: [
    '......KKKK......',
    '.....KTTTTK.....',
    '......KSSK......',
    '.....KWWWWK.....',
    '....KWRRRRWK....',
    '...KWRRWWWRWK...',
    '..KWRRRRRRRRWK..',
    '..KWRRDDDDDRWK..',
    '..KWDDDDDDDDWK..',
    '...KWWWWWWWWK...',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  vortex: [
    '....KKKKKKKK....',
    '..KKPPPPPPPPKK..',
    '.KPPBBBBBBBBPPK.',
    'KPPBBWWWWWWBBPPK',
    'KPBBWWMMMMWWBBPK',
    'KPBBWMMKKMMWBBPK',
    'KPBBWMKWWKMWBBPK',
    'KPBBWMMKKMMWBBPK',
    'KPBBWWMMMMWWBBPK',
    'KPPBBWWWWWWBBPPK',
    '.KPPBBBBBBBBPPK.',
    '..KKPPPPPPPPKK..',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
  ],
  mp_orb: [
    '....KKKKKKKK....',
    '..KKUUUUUUUUKK..',
    '.KUUBBBBBBBBUUK.',
    'KUUBBWWWWWWBBUUK',
    'KUBBWWWWBBBBBUUK',
    'KUBBWWBBBBBBBUUK',
    'KUBBBBBBBBBBBUUK',
    'KUUBBBBBBBBBBUUK',
    '.KUUBBBBBBBUUK..',
    '..KKUUUUUUUUKK..',
    '....KKKKKKKK....',
    '.....KYYYYK.....',
    '....KKKKKKKK....',
    '................',
    '................',
    '................',
  ],
  stun_star: [
    '.......KK.......',
    '......KYYK......',
    '..KK..KYYK..KK..',
    '.KYYKKYYYYKKYYK.',
    '..KYYYYWWYYYYK..',
    '...KYYWWWWYYK...',
    '.KKKYYWWWWYYKKK.',
    'KYYYYYWWWWYYYYYK',
    '.KKKYYWWWWYYKKK.',
    '...KYYWWWWYYK...',
    '..KYYYYWWYYYYK..',
    '.KYYKKYYYYKKYYK.',
    '..KK..KYYK..KK..',
    '......KYYK......',
    '.......KK.......',
    '................',
  ],
  bag_icon: [
    '.....KKKKKK.....',
    '....KTTTTTTK....',
    '...KTK....KTK...',
    '..KKKKKKKKKKKK..',
    '.KTTTTTTTTTTTTK.',
    'KTTLLLLLLLLLLTTK',
    'KTTLYYYYYYYYLLTK',
    'KTTLTTTTTTTTLLTK',
    'KTTTTTKKKKTTTTTK',
    'KTTTTTKYYKTTTTTK',
    'KTTTTTKKKKTTTTTK',
    'KTTLLLLLLLLLLTTK',
    '.KTTTTTTTTTTTTK.',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
  ],
  tree_icon: [
    '.....KKKKKK.....',
    '...KKVVVVVVKK...',
    '..KVVEEVVEEVVK..',
    '.KVVEVVYYVVEVVK.',
    'KVVEEVYYYYVEEVVK',
    'KVVEVVYYYYVVEVVK',
    '.KVVEEVVVVEEVVK.',
    '..KKVVEEEEVVKK..',
    '....KKTTTTKK....',
    '......KTTK......',
    '......KTTK......',
    '.....KTTTTK.....',
    '....KTTLLTTK....',
    '....KKKKKKKK....',
    '................',
    '................',
  ],
  book_icon: [
    '..KKKKKKKKKKKK..',
    '.KUUUUUUUUUUUUk.'.replace('k', 'K'),
    '.KUBBBBBBBBBBUK.',
    '.KUBWWYYYYWWBUK.',
    '.KUBBYYYYYYBBUK.',
    '.KUBBBYYYYBBBUK.',
    '.KUBBBBBBBBBBUK.',
    '.KUBBWWWWWWBBUK.',
    '.KUBBBBBBBBBBUK.',
    '.KUBBWWWWWWBBUK.',
    '.KUUUUUUUUUUUUK.',
    '.KWWWWWWWWWWWWK.',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
    '................',
  ],
  flee_icon: [
    '........KKKK....',
    '.......KWWWWK...',
    '......KWWBBWK...',
    '..KKKKKWWBWK....',
    '.KTTTTTTWWK.....',
    '.KTTLLLLTTK.....',
    '..KTTTTTTTK.....',
    '..KTTTTTTTK.....',
    '.KTTTTTTTTTK....',
    'KTTTTTTTYYYYK...',
    'KLLLLLLLLLLLK...',
    'KKKKKKKKKKKKK...',
    '................',
    '................',
    '................',
    '................',
  ],
  target_icon: [
    '......KKKK......',
    '....KKYYYYKK....',
    '...KYYKKKKYYK...',
    '..KYYK....KYYK..',
    '.KYYK..KK..KYYK.',
    '.KYK..KRRK..KYK.',
    'KYYK.KRRRRK.KYYK',
    'KYYK.KRRRRK.KYYK',
    '.KYK..KRRK..KYK.',
    '.KYYK..KK..KYYK.',
    '..KYYK....KYYK..',
    '...KYYKKKKYYK...',
    '....KKYYYYKK....',
    '......KKKK......',
    '................',
    '................',
  ],
  arrow_up: [
    '.......KK.......',
    '......KYYK......',
    '.....KYWWYK.....',
    '....KYYWWYYK....',
    '...KYYYYYYYYK...',
    '..KYYYYYYYYYYK..',
    '.KYYYYOOOOYYYYK.',
    '.KKKKKKKKKKKKKK.',
    '.....KYYYYK.....',
    '.....KYOOYK.....',
    '.....KYOOYK.....',
    '.....KYOOYK.....',
    '.....KOOOO......'.replace('......', 'K.....'),
    '.....KKKKKK.....',
    '................',
    '................',
  ],
  arrow_down: [
    '................',
    '.....KKKKKK.....',
    '.....KYYYYK.....',
    '.....KYOOYK.....',
    '.....KYOOYK.....',
    '.....KYOOYK.....',
    '.KKKKKYYYYKKKKK.',
    '.KYYYYWWWWYYYYK.',
    '..KYYYYWWYYYYK..',
    '...KYYYYYYYYK...',
    '....KYYYYYYK....',
    '.....KYOOYK.....',
    '......KYYK......',
    '.......KK.......',
    '................',
    '................',
  ],
  arrow_left: [
    '................',
    '......KK........',
    '.....KYYK.......',
    '....KYWWYK......',
    '...KYYWWYKKKKKK.',
    '..KYYYYYYYYYYYK.',
    '.KYYYYWWWWOOOOOK',
    '.KYYYYWWWWOOOOOK',
    '..KYYYYYYYYYYYK.',
    '...KYYOOYKKKKKK.',
    '....KYOOYK......',
    '.....KYYK.......',
    '......KK........',
    '................',
    '................',
    '................',
  ],
  arrow_right: [
    '................',
    '........KK......',
    '.......KYYK.....',
    '......KYWWYK....',
    '.KKKKKKYWWYYK...',
    '.KYYYYYYYYYYYK..',
    'KOOOOOWWWWYYYYK.',
    'KOOOOOWWWWYYYYK.',
    '.KYYYYYYYYYYYK..',
    '.KKKKKKYOOYYK...',
    '......KYOOYK....',
    '.......KYYK.....',
    '........KK......',
    '................',
    '................',
    '................',
  ],
  star_gold: [
    '.......KK.......',
    '......KYYK......',
    '......KYWK......',
    '.KKKKKKYYKKKKKK.',
    'KYYYYYYWWYYYYYYK',
    '.KYYYYWWWWYYYYK.',
    '..KYYYYYYYYYYK..',
    '...KYYYYYYYYK...',
    '..KYYYYOOYYYYK..',
    '..KYYYK..KYYYK..',
    '.KYYYK....KYYYK.',
    '.KYYK......KYYK.',
    '.KKK........KKK.',
    '................',
    '................',
    '................',
  ],
  diamond_gem: [
    '.......KK.......',
    '......KBBK......',
    '.....KBWWBK.....',
    '....KBBWWBBK....',
    '...KBBBWWBBBK...',
    '..KBBBBWWBBBBK..',
    '.KBBWWWWWWWWBBK.',
    'KBBWWBBBBBBWWBBK',
    '.KBBBBUUUUUBBBK.',
    '..KBBBUUUUBBBK..',
    '...KBBUUUUBBK...',
    '....KBUUUUBK....',
    '.....KUUUUk.....'.replace('k', 'K'),
    '......KUUk......'.replace('k', 'K'),
    '.......KK.......',
    '................',
  ],
  speed_icon: [
    '..KK....KK......',
    '..KYYK..KYYK....',
    '..KYWYK.KYWYK...',
    '..KYYWYKKYYWYK..',
    '..KYYYYKYYYYYYK.',
    '..KYYYYWKYYYYWWK',
    '..KYYYYWKYYYYWWK',
    '..KYYYYKYYYYYYK.',
    '..KYYOYKKYYOYK..',
    '..KYOYK.KYOYK...',
    '..KYYK..KYYK....',
    '..KK....KK......',
    '................',
    '................',
    '................',
    '................',
  ],
  male_icon: [
    '........KKKKKKK.',
    '........KBBBBBK.',
    '..........KWWBK.',
    '.........KBWBK..',
    '....KKKKKBBK.KK.',
    '...KBBBBBBK..K..',
    '..KBBKKKKBBK....',
    '..KBK....KBK....',
    '..KBK....KBK....',
    '..KBBKKKKBBK....',
    '...KBBBBBBK.....',
    '....KKKKKK......',
    '................',
    '................',
    '................',
    '................',
  ],
  female_icon: [
    '....KKKKKK......',
    '...KPPPPPPK.....',
    '..KPPWWWWPPK....',
    '..KPWKKKKWPK....',
    '..KPK....KPK....',
    '..KPPKKKKPPK....',
    '...KPPPPPPK.....',
    '....KKPPKK......',
    '.....KPPK.......',
    '...KKKPPKKK.....',
    '...KPPPPPPK.....',
    '...KKKPPKKK.....',
    '.....KPPK.......',
    '.....KKKK.......',
    '................',
    '................',
  ],
};

const attackSpriteCache = new Map();
const attackSpriteUrlCache = new Map();

export function getAttackSpriteCanvas(spriteKey) {
  const key = ATTACK_SPRITE_GRIDS[spriteKey] ? spriteKey : 'sword';
  if (attackSpriteCache.has(key)) return attackSpriteCache.get(key);
  const grid = ATTACK_SPRITE_GRIDS[key];
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const col = SPRITE_PALETTE[row[x]];
      if (col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  attackSpriteCache.set(key, c);
  return c;
}

export function getPixelIconDataUrl(spriteKey) {
  const key = ATTACK_SPRITE_GRIDS[spriteKey] ? spriteKey : 'sword';
  if (attackSpriteUrlCache.has(key)) return attackSpriteUrlCache.get(key);
  const url = getAttackSpriteCanvas(key).toDataURL('image/png');
  attackSpriteUrlCache.set(key, url);
  return url;
}

export class VfxEngine {
  constructor() {
    this.effects = [];
    this.spriteAnims = [];
    this.particles = [];
    this.floaters = [];
    this.trauma = 0;      // 0..1 -> shake proporcional a trauma^2
    this.hitStop = 0;     // frames congelados em criticos/ultimates
    this.flashColor = null;
    this.flashAlpha = 0;
    this.reducedMotion = false;
    this.speedMult = 1;
    this._timers = new Set();
  }

  clear() {
    this._timers.forEach((id) => clearTimeout(id));
    this._timers.clear();
    this.effects = [];
    this.spriteAnims = [];
    this.particles = [];
    this.floaters = [];
    this.trauma = 0;
    this.hitStop = 0;
    this.flashAlpha = 0;
  }

  addTrauma(amount) {
    if (this.reducedMotion) {
      this.trauma = 0;
      return;
    }
    this.trauma = Math.min(1, this.trauma + amount);
  }

  addHitStop(frames) {
    if (this.reducedMotion) return;
    const scaled = this.speedMult > 1 ? Math.max(1, Math.round(frames / this.speedMult)) : frames;
    this.hitStop = Math.max(this.hitStop, scaled);
  }

  flash(color, alpha = 0.45) {
    this.flashColor = color;
    this.flashAlpha = this.reducedMotion ? Math.min(0.08, alpha * 0.25) : alpha;
  }

  addFloater(text, color, x, y, big = false) {
    this.floaters.push({
      text,
      color,
      x: x + (Math.random() * 18 - 9),
      y,
      vy: big ? -1.15 : -0.85,
      life: big ? 68 : 56,
      maxLife: big ? 68 : 56,
      big,
    });
  }

  spawnParticles(x, y, color, count = 12, speed = 3.2, gravity = 0.08, size = 4) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.85) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - (gravity > 0 ? 1.2 : 0),
        gravity,
        color,
        size: size + (Math.random() > 0.6 ? 2 : 0),
        life: 22 + Math.floor(Math.random() * 18),
        maxLife: 40,
      });
    }
  }

  // Anima um Sprite de Ataque 16x16 proprio entre atacante (sx, sy) e alvo (tx, ty)
  spawnSkillSprite(spriteKey, motion = 'cleave', sx = 120, sy = 210, tx = 360, ty = 170, accentColor = '#fff5a8', scaleSize = 48) {
    const durByMotion = {
      projectile: 28,
      arc_toss: 30,
      sky_drop: 30,
      cleave: 26,
      thrust: 24,
      rising: 30,
      orbit: 32,
      slam: 28,
    };
    const maxLife = durByMotion[motion] || 28;
    this.spriteAnims.push({
      spriteKey: ATTACK_SPRITE_GRIDS[spriteKey] ? spriteKey : 'sword',
      motion,
      sx,
      sy,
      tx,
      ty,
      accentColor,
      size: scaleSize,
      t: 0,
      maxLife,
    });
  }

  // Dispara multiplos rasgos sequenciais e cruzados na tela para ataques duplos/triplos
  spawnMultiHit(sx, sy, tx, ty, hits = 2, spriteKey = 'twin_blades') {
    const count = Math.max(2, Math.min(4, hits));
    for (let i = 0; i < count; i++) {
      const tid = setTimeout(() => {
        this._timers.delete(tid);
        const ox = (i - (count - 1) / 2) * 14;
        const oy = (i % 2 === 0 ? -9 : 9);
        this.effects.push({
          kind: 'slash_arc',
          sx, sy,
          tx: tx + ox,
          ty: ty + oy,
          angleIdx: i,
          t: 0,
          maxLife: 22,
        });
        this.spawnSkillSprite(spriteKey, i % 2 === 0 ? 'cleave' : 'thrust', sx, sy, tx + ox, ty + oy, '#fff5a8', 42);
        this.spawnParticles(tx + ox, ty + oy, i % 2 === 0 ? '#fff5a8' : '#ff6b7a', 11, 4.2, 0.05, 3);
        this.addTrauma(0.24);
      }, i * 135);
      this._timers.add(tid);
    }
  }

  // Dispara uma animacao dedicada de golpe/magia/buff entre origem (sx, sy) e alvo (tx, ty)
  spawnEffect(kind, sx, sy, tx, ty) {
    if (kind === 'multi_slash') {
      this.spawnMultiHit(sx, sy, tx, ty, 2);
      return;
    }
    const durMap = {
      slash: 24,
      multi_slash: 30,
      pierce_blood: 26,
      holy: 34,
      fire: 32,
      lightning: 26,
      ice: 30,
      earth: 32,
      poison: 30,
      shadow_combo: 30,
      prismatic: 34,
      shield: 30,
      heal: 32,
      mana: 30,
      fury: 32,
      summon: 34,
      dodge_trail: 24,
      boss_blast: 34,
      trap_spikes: 28,
      coin_burst: 30,
    };
    const maxLife = durMap[kind] || 26;
    this.effects.push({ kind, sx, sy, tx, ty, t: 0, maxLife });

    if (kind === 'slash') this.spawnParticles(tx, ty, '#ffffff', 10, 3.4, 0.04, 3);
    else if (kind === 'multi_slash') this.spawnParticles(tx, ty, '#f7d547', 16, 4.0, 0.05, 3);
    else if (kind === 'pierce_blood') this.spawnParticles(tx, ty, '#ff2e4c', 18, 3.8, 0.14, 4);
    else if (kind === 'holy') { this.spawnParticles(tx, ty, '#fff5a8', 20, 3.2, -0.05, 4); this.flash('#fff5a8', 0.28); }
    else if (kind === 'fire') { this.spawnParticles(tx, ty, '#f08c2e', 20, 3.8, -0.04, 5); this.spawnParticles(tx, ty, '#f7d547', 10, 2.5, -0.06, 3); }
    else if (kind === 'lightning') { this.spawnParticles(tx, ty, '#4fd1e8', 18, 4.6, 0, 3); this.flash('#c4f7ff', 0.30); }
    else if (kind === 'ice') this.spawnParticles(tx, ty, '#99f3ff', 18, 3.4, 0.09, 4);
    else if (kind === 'earth') this.spawnParticles(tx, ty + 20, '#8c6b4d', 20, 4.0, 0.2, 5);
    else if (kind === 'poison') this.spawnParticles(tx, ty, '#59ff7d', 18, 2.6, -0.07, 4);
    else if (kind === 'shadow_combo') { this.spawnParticles(tx, ty, '#9c4ce8', 22, 4.2, 0, 4); this.flash('#522285', 0.26); }
    else if (kind === 'prismatic') {
      this.spawnParticles(tx, ty, '#f08c2e', 10, 4.0, 0, 4);
      this.spawnParticles(tx, ty, '#4fd1e8', 10, 4.0, 0, 4);
      this.spawnParticles(tx, ty, '#e84c88', 10, 4.0, 0, 4);
      this.flash('#ffffff', 0.26);
    } else if (kind === 'shield') this.spawnParticles(tx, ty, '#4fd1e8', 14, 2.4, -0.04, 3);
    else if (kind === 'heal') this.spawnParticles(tx, ty, '#47b865', 16, 2.2, -0.09, 4);
    else if (kind === 'mana') this.spawnParticles(tx, ty, '#59a6ff', 16, 2.4, -0.08, 4);
    else if (kind === 'fury') this.spawnParticles(tx, ty, '#ff3b52', 18, 2.8, -0.1, 4);
    else if (kind === 'summon') { this.spawnParticles(tx, ty, '#4fd1e8', 22, 3.4, -0.06, 4); this.flash('#4fd1e8', 0.22); }
    else if (kind === 'dodge_trail') this.spawnParticles(tx, ty, '#c9b3ff', 12, 2.6, 0, 3);
    else if (kind === 'boss_blast') { this.spawnParticles(tx, ty, '#ff2e63', 26, 4.8, 0.05, 5); this.flash('#ff2e63', 0.32); }
    else if (kind === 'trap_spikes') this.spawnParticles(tx, ty, '#cfd8e8', 16, 3.6, 0.16, 4);
    else if (kind === 'coin_burst') this.spawnParticles(tx, ty, '#f7d547', 20, 3.6, 0.12, 4);
  }

  getShakeOffset() {
    if (this.reducedMotion || this.trauma <= 0.01) return { x: 0, y: 0 };
    const mag = this.trauma * this.trauma * 14;
    return {
      x: Math.round((Math.random() * 2 - 1) * mag),
      y: Math.round((Math.random() * 2 - 1) * mag),
    };
  }

  update() {
    if (this.hitStop > 0) {
      this.hitStop -= 1;
      return false;
    }
    const step = this.speedMult > 1 ? 2 : 1;
    this.trauma = Math.max(0, this.trauma - 0.042 * step);
    if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - 0.042 * step);

    this.effects.forEach((ef) => { ef.t += step; });
    this.effects = this.effects.filter((ef) => ef.t < ef.maxLife);

    this.spriteAnims.forEach((sa) => { sa.t += step; });
    this.spriteAnims = this.spriteAnims.filter((sa) => sa.t < sa.maxLife);

    this.particles.forEach((p) => {
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.vy += p.gravity * step;
      p.life -= step;
    });
    this.particles = this.particles.filter((p) => p.life > 0);

    this.floaters.forEach((f) => {
      f.y += f.vy * step;
      f.vy *= 0.96;
      f.life -= step;
    });
    this.floaters = this.floaters.filter((f) => f.life > 0);
    return true;
  }

  draw(ctx, W, H) {
    // 1. Efeitos principais pixel art
    this.effects.forEach((ef) => {
      const p = ef.t / ef.maxLife;
      const { sx, sy, tx, ty, kind } = ef;
      ctx.save();

      if (kind === 'slash') {
        ctx.strokeStyle = p < 0.4 ? '#ffffff' : '#cfd8e8';
        ctx.lineWidth = Math.max(2, Math.round(7 * (1 - p)));
        ctx.beginPath();
        ctx.moveTo(tx - 38, ty - 34);
        ctx.quadraticCurveTo(tx + 8, ty - 14, tx + 38, ty + 34);
        ctx.stroke();
      } else if (kind === 'slash_arc') {
        const idx = ef.angleIdx || 0;
        const sweep = Math.min(1, p * 1.55);
        const dirs = [
          [-48, -36, 48, 36],
          [48, -36, -48, 36],
          [-52, 4, 52, -4],
          [0, -48, 0, 48],
        ];
        const [x0, y0, x1, y1] = dirs[idx % dirs.length];
        const cx = tx + x0 + (x1 - x0) * sweep;
        const cy = ty + y0 + (y1 - y0) * sweep;
        const alpha = Math.max(0, 1 - p * 0.85);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = idx % 2 === 0 ? '#fff5a8' : '#ff6b7a';
        ctx.lineWidth = Math.max(2, Math.round(9 * (1 - p * 0.55)));
        ctx.beginPath();
        ctx.moveTo(tx + x0, ty + y0);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, Math.round(3.5 * (1 - p * 0.6)));
        ctx.beginPath();
        ctx.moveTo(tx + x0 * 0.72, ty + y0 * 0.72);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (kind === 'multi_slash') {
        ctx.strokeStyle = '#fff5a8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tx - 36, ty - 30); ctx.lineTo(tx + 36, ty + 30);
        ctx.stroke();
        if (p > 0.25) {
          ctx.strokeStyle = '#ff6b7a';
          ctx.beginPath();
          ctx.moveTo(tx + 36, ty - 30); ctx.lineTo(tx - 36, ty + 30);
          ctx.stroke();
        }
      } else if (kind === 'pierce_blood') {
        const cx = sx + (tx - sx) * Math.min(1, p * 1.6);
        const cy = sy + (ty - sy) * Math.min(1, p * 1.6);
        ctx.strokeStyle = '#ff2e4c';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(sx, sy); ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - 6, ty - 6, 12, 12);
      } else if (kind === 'holy') {
        const bw = Math.round(54 * Math.sin(p * Math.PI));
        ctx.fillStyle = 'rgba(255, 245, 168, 0.72)';
        ctx.fillRect(tx - bw / 2, 0, bw, ty + 36);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - bw / 4, 0, bw / 2, ty + 36);
      } else if (kind === 'fire') {
        if (p < 0.5) {
          const k = p * 2;
          const fx = sx + (tx - sx) * k;
          const fy = sy + (ty - sy) * k - Math.sin(k * Math.PI) * 32;
          ctx.fillStyle = '#d93848'; ctx.fillRect(fx - 14, fy - 14, 28, 28);
          ctx.fillStyle = '#f08c2e'; ctx.fillRect(fx - 10, fy - 10, 20, 20);
          ctx.fillStyle = '#fff5a8'; ctx.fillRect(fx - 5, fy - 5, 10, 10);
        } else {
          const r = 18 + (p - 0.5) * 90;
          ctx.fillStyle = 'rgba(240, 140, 46, 0.75)';
          ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255, 245, 168, 0.85)';
          ctx.beginPath(); ctx.arc(tx, ty, r * 0.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (kind === 'lightning') {
        ctx.strokeStyle = p < 0.5 ? '#ffffff' : '#4fd1e8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(tx - 12, 0);
        ctx.lineTo(tx + 16, ty * 0.35);
        ctx.lineTo(tx - 14, ty * 0.65);
        ctx.lineTo(tx + 6, ty + 16);
        ctx.stroke();
      } else if (kind === 'ice') {
        const k = Math.min(1, p * 1.6);
        const ix = sx + (tx - sx) * k;
        const iy = sy + (ty - sy) * k;
        ctx.fillStyle = '#4fd1e8';
        ctx.fillRect(ix - 14, iy - 6, 28, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ix - 8, iy - 3, 16, 6);
        if (p > 0.5) {
          ctx.strokeStyle = '#99f3ff';
          ctx.lineWidth = 4;
          ctx.strokeRect(tx - 26, ty - 26, 52, 52);
        }
      } else if (kind === 'earth') {
        const h = Math.round(58 * Math.sin(p * Math.PI));
        ctx.fillStyle = '#6e5239';
        ctx.fillRect(tx - 32, ty + 32 - h, 18, h);
        ctx.fillRect(tx - 8, ty + 36 - h * 1.2, 20, h * 1.2);
        ctx.fillRect(tx + 16, ty + 32 - h * 0.9, 16, h * 0.9);
      } else if (kind === 'poison') {
        const r = 14 + p * 44;
        ctx.fillStyle = `rgba(71, 184, 101, ${0.7 * (1 - p)})`;
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#b5ffc7';
        ctx.fillRect(tx - 14, ty - p * 34, 8, 8);
        ctx.fillRect(tx + 10, ty - p * 26, 6, 6);
      } else if (kind === 'shadow_combo') {
        ctx.strokeStyle = '#c48aff';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(tx - 44, ty); ctx.lineTo(tx + 44, ty);
        ctx.moveTo(tx, ty - 44); ctx.lineTo(tx, ty + 44);
        ctx.stroke();
        ctx.strokeStyle = '#ff2e63';
        ctx.lineWidth = 4;
        ctx.strokeRect(tx - 24 * p, ty - 24 * p, 48 * p, 48 * p);
      } else if (kind === 'prismatic') {
        ['#f08c2e', '#4fd1e8', '#e84c88'].forEach((col, i) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(tx, ty, 16 + i * 12 + p * 26, 0, Math.PI * 2);
          ctx.stroke();
        });
      } else if (kind === 'shield') {
        ctx.strokeStyle = '#4fd1e8';
        ctx.lineWidth = 5;
        ctx.globalAlpha = 1 - p * 0.7;
        ctx.beginPath(); ctx.arc(tx, ty, 24 + p * 28, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(79, 209, 232, 0.22)';
        ctx.fill();
      } else if (kind === 'heal') {
        ctx.fillStyle = '#47b865';
        const lift = p * 38;
        [-22, 0, 22].forEach((ox, i) => {
          const oy = lift + i * 8;
          ctx.fillRect(tx + ox - 2, ty + 14 - oy, 4, 12);
          ctx.fillRect(tx + ox - 6, ty + 18 - oy, 12, 4);
        });
      } else if (kind === 'mana') {
        ctx.strokeStyle = '#59a6ff';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(tx, ty, 44 * (1 - p) + 8, 0, Math.PI * 2); ctx.stroke();
      } else if (kind === 'fury') {
        ctx.strokeStyle = '#ff3b52';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(tx, ty, 22 + p * 34, 0, Math.PI * 2); ctx.stroke();
      } else if (kind === 'summon') {
        ctx.strokeStyle = '#f7d547';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(tx, ty + 24, 34 * (1 - p * 0.2), 12, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(79, 209, 232, ${0.65 * (1 - p)})`;
        ctx.fillRect(tx - 16, ty - 50, 32, 76);
      } else if (kind === 'boss_blast') {
        const r = 20 + p * 66;
        ctx.fillStyle = `rgba(255, 46, 99, ${0.65 * (1 - p)})`;
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'trap_spikes') {
        const h = Math.round(44 * Math.sin(p * Math.PI));
        ctx.fillStyle = '#cfd8e8';
        [-24, -8, 8, 24].forEach((ox) => ctx.fillRect(tx + ox - 3, ty + 28 - h, 6, h));
      } else if (kind === 'coin_burst') {
        const r = 14 + p * 36;
        ctx.strokeStyle = `rgba(247, 213, 71, ${0.9 * (1 - p)})`;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    // 2. Sprites Pixel Art de Ataque (16x16 escalados com nitidez)
    this.spriteAnims.forEach((sa) => {
      const p = sa.t / sa.maxLife;
      const img = getAttackSpriteCanvas(sa.spriteKey);
      const dir = sa.tx >= sa.sx ? 1 : -1;
      let cx = sa.tx;
      let cy = sa.ty;
      let rot = 0;
      let sc = 1;
      let alpha = p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1;

      if (sa.motion === 'projectile') {
        const k = Math.min(1, p * 1.32);
        cx = sa.sx + (sa.tx - sa.sx) * k;
        cy = sa.sy + (sa.ty - sa.sy) * k;
        rot = Math.atan2(sa.ty - sa.sy, sa.tx - sa.sx) + Math.PI * 0.25;
        sc = k < 1 ? 0.95 : (1.15 - (p - 0.75) * 0.5);
      } else if (sa.motion === 'arc_toss') {
        const k = Math.min(1, p * 1.28);
        cx = sa.sx + (sa.tx - sa.sx) * k;
        cy = sa.sy + (sa.ty - sa.sy) * k - Math.sin(k * Math.PI) * 52;
        rot = p * Math.PI * 3.2 * dir;
      } else if (sa.motion === 'sky_drop') {
        const k = Math.min(1, p * 1.45);
        cx = sa.tx - dir * 24 * (1 - k);
        cy = (sa.ty - 118) + 118 * k;
        sc = k < 1 ? 1.05 : 1.22;
      } else if (sa.motion === 'thrust') {
        const k = Math.sin(Math.min(1, p * 1.35) * Math.PI);
        cx = sa.tx - dir * (34 * (1 - k));
        cy = sa.ty - 6;
        rot = dir > 0 ? 0.35 : -2.35;
        sc = 0.95 + k * 0.25;
      } else if (sa.motion === 'slam') {
        const k = Math.min(1, p * 1.6);
        cx = sa.tx;
        cy = sa.ty - 54 * (1 - k);
        rot = dir * (-0.9 + k * 1.15);
        sc = 1.0 + Math.sin(p * Math.PI) * 0.26;
      } else if (sa.motion === 'rising') {
        cx = sa.tx;
        cy = sa.ty + 18 - p * 44;
        sc = 0.88 + Math.sin(p * Math.PI) * 0.26;
      } else if (sa.motion === 'orbit') {
        const ang = p * Math.PI * 2.4;
        cx = sa.tx + Math.cos(ang) * 28;
        cy = sa.ty - 8 + Math.sin(ang) * 16;
        sc = 0.92 + Math.sin(p * Math.PI) * 0.2;
      } else {
        // cleave (corte em arco sobre o alvo)
        const arc = (p - 0.5) * 1.65;
        cx = sa.tx + Math.sin(arc) * 24 * dir;
        cy = sa.ty - Math.cos(arc) * 18 + 6;
        rot = arc * dir;
        sc = 0.95 + Math.sin(p * Math.PI) * 0.24;
      }

      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = alpha * 0.36;
      ctx.fillStyle = sa.accentColor || '#fff5a8';
      ctx.beginPath();
      ctx.arc(Math.round(cx), Math.round(cy), Math.round(sa.size * 0.44 * sc), 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.translate(Math.round(cx), Math.round(cy));
      if (dir < 0 && sa.motion !== 'projectile' && sa.motion !== 'arc_toss') ctx.scale(-1, 1);
      if (rot !== 0) ctx.rotate(rot);
      const drawSz = Math.round(sa.size * sc);
      ctx.drawImage(img, Math.round(-drawSz / 2), Math.round(-drawSz / 2), drawSz, drawSz);
      ctx.restore();
    });

    // 3. Particulas pixel art
    this.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });
    ctx.globalAlpha = 1;

    // 4. Flash de tela em impactos fortes
    if (this.flashAlpha > 0.01 && this.flashColor) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    // 5. Numeros flutuantes com escala elastica (Scale Punch)
    this.floaters.forEach((f) => {
      const progress = 1 - f.life / f.maxLife;
      const scale = progress < 0.18 ? (1.45 - progress * 2.2) : 1.0;
      ctx.save();
      ctx.translate(Math.round(f.x), Math.round(f.y));
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.min(1, (f.life / f.maxLife) * 1.4);
      ctx.font = f.big ? 'bold 21px monospace' : 'bold 17px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#120e1a';
      ctx.fillText(f.text, 2, 2);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  }
}

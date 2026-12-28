// Dados completos V7:
// - Sistema de 2 conjuntos de tipos (Elemental: Agua > Fogo > Terra > Raio > Agua | Oculto: Veneno > Sagrado > Maldito > Veneno) + Neutro
// - Tipagem dupla (1 ou 2 tipos) para monstros e para o jogador (Capacete + Armadura), e tipo do ataque basico pela Arma
// - Habilidades com modo de alvo: single (1 alvo), multi2 (ate 2 alvos), all (todos), self (proprio/evocacao)
// - Tooltips de todos os status de combate (ESC, VEN, SANG, QUEIM, GELO, STUN, ILUS, EVOC, FURIA)
// - 3 Classes Base com arvore Nv.0 a Nv.20, 15 Armas Tematicas e 7 Conjuntos de Armadura (1 por tipo)

import { EXTRA_HERO_CLASSES, EXTRA_WEAPON_TEMPLATES, EXTRA_STARTER_GEAR } from './classes_extra.js?v=103';

export const FLOOR_THEMES = [
  { name: 'Catacumbas de Pedra', biomeKey: 'biome_stone', banner: 'banner_red', wall: '#202230', floor: '#2a2d3d', floorDark: '#161824', floorAccent: '#34384c', platform: '#3c4057', trim: '#707894' },
  { name: 'Tumba do Deserto', biomeKey: 'biome_desert', banner: 'banner_blue', wall: '#382a1e', floor: '#4a3826', floorDark: '#241b12', floorAccent: '#5c4630', platform: '#695035', trim: '#c9a059' },
  { name: 'Templo da Selva', biomeKey: 'biome_jungle', banner: 'banner_red', wall: '#192920', floor: '#24382c', floorDark: '#101c15', floorAccent: '#2e4738', platform: '#365442', trim: '#6b9468' },
  { name: 'Forja Infernal', biomeKey: 'biome_lava', banner: 'banner_purple', wall: '#2b1318', floor: '#38191e', floorDark: '#1a0a0d', floorAccent: '#4a2126', platform: '#59262b', trim: '#d96b2b' },
];

// Modificadores aleatorios de andar (Fator RNG / Rejogabilidade a partir do Andar 2!)
export const FLOOR_MODIFIERS = [
  { id: 'stable', name: 'Andar Estavel', color: '#aeb6cc', desc: 'Sem alteracao especial neste andar.', enemyHp: 1.0, enemyAtk: 1.0, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.0, xpMult: 1.0, dropBonus: 0, superMult: 1.25, resistMult: 0.75, extraTreasure: false },
  { id: 'blood_fury', name: 'Furia Profunda', color: '#ff6b7a', desc: 'Inimigos +14% ATQ, mas concedem +20% Ouro e Almas.', enemyHp: 1.0, enemyAtk: 1.14, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.20, xpMult: 1.0, dropBonus: 0, superMult: 1.25, resistMult: 0.75, extraTreasure: false },
  { id: 'stone_shell', name: 'Couraca Ancestral', color: '#deb887', desc: 'Inimigos +16% HP e +2 DEF, mas concedem +20% XP.', enemyHp: 1.16, enemyAtk: 1.0, enemyDefAdd: 2, mpCostMult: 1.0, goldMult: 1.0, xpMult: 1.20, dropBonus: 0, superMult: 1.25, resistMult: 0.75, extraTreasure: false },
  { id: 'arcane_fog', name: 'Nevoa Arcana', color: '#c77dff', desc: 'Habilidades custam +20% MP, mas inimigos dao +25% Almas.', enemyHp: 1.0, enemyAtk: 1.0, enemyDefAdd: 0, mpCostMult: 1.20, goldMult: 1.25, xpMult: 1.0, dropBonus: 0, superMult: 1.25, resistMult: 0.75, extraTreasure: false },
  { id: 'elemental_echo', name: 'Eco Elemental', color: '#8ae8ff', desc: 'Fraquezas/resistencias sobem para 1,5x / 0,5x para ambos os lados!', enemyHp: 1.04, enemyAtk: 1.04, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.10, xpMult: 1.10, dropBonus: 0, superMult: 1.50, resistMult: 0.50, extraTreasure: false },
  { id: 'fortune_vault', name: 'Camara da Fortuna', color: '#f7d547', desc: '+30% Ouro e +10% chance de loot, mas inimigos +10% HP e ATQ.', enemyHp: 1.10, enemyAtk: 1.10, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.30, xpMult: 1.0, dropBonus: 0.10, superMult: 1.25, resistMult: 0.75, extraTreasure: false },
  { id: 'toxic_miasma', name: 'Miasma Sombrio', color: '#85ff9e', desc: 'Inimigos +10% ATQ e aplicam status com mais frequencia (+15% XP).', enemyHp: 1.0, enemyAtk: 1.10, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.10, xpMult: 1.15, dropBonus: 0.05, superMult: 1.25, resistMult: 0.75, extraTreasure: false, debuffBonus: 0.18 },
  { id: 'explorer_blessing', name: 'Bencao do Explorador', color: '#63e68d', desc: '1 Sala de Tesouro extra no mapa e +10% HP/MP ao entrar.', enemyHp: 1.0, enemyAtk: 1.0, enemyDefAdd: 0, mpCostMult: 1.0, goldMult: 1.0, xpMult: 1.0, dropBonus: 0, superMult: 1.25, resistMult: 0.75, extraTreasure: true },
];

// ==========================================
// SISTEMA DE TIPOS (2 CONJUNTOS PEDRA-PAPEL-TESOURA + NEUTRO)
// ==========================================
export const COMBAT_TYPES = {
  neutral: {
    id: 'neutral', name: 'Neutro', short: 'NEU', color: '#cfd6e6', bg: '#373c4f',
    beats: null, losesTo: null,
    desc: 'Tipo Neutro: causa 1x em todos os tipos e recebe 1x de todos os tipos.',
  },
  // Conjunto 1: Ciclo Elemental (Agua -> Fogo -> Terra -> Raio -> Agua)
  water: {
    id: 'water', name: 'Agua', short: 'AGU', color: '#8ae8ff', bg: '#165a7d',
    beats: 'fire', losesTo: 'lightning',
    desc: 'Ciclo Elemental: causa 1,25x e resiste (0,75x) a Fogo. Fraco contra Raio.',
  },
  fire: {
    id: 'fire', name: 'Fogo', short: 'FOG', color: '#ffb26b', bg: '#8a2b13',
    beats: 'earth', losesTo: 'water',
    desc: 'Ciclo Elemental: causa 1,25x e resiste (0,75x) a Terra. Fraco contra Agua.',
  },
  earth: {
    id: 'earth', name: 'Terra', short: 'TER', color: '#deb887', bg: '#5c4024',
    beats: 'lightning', losesTo: 'fire',
    desc: 'Ciclo Elemental: causa 1,25x e resiste (0,75x) a Raio. Fraco contra Fogo.',
  },
  lightning: {
    id: 'lightning', name: 'Raio', short: 'RAI', color: '#fff078', bg: '#70580b',
    beats: 'water', losesTo: 'earth',
    desc: 'Ciclo Elemental: causa 1,25x e resiste (0,75x) a Agua. Fraco contra Terra.',
  },
  // Conjunto 2: Triangulo Oculto (Veneno -> Sagrado -> Maldito -> Veneno)
  poison: {
    id: 'poison', name: 'Veneno', short: 'VEN', color: '#85ff9e', bg: '#1e5c2c',
    beats: 'holy', losesTo: 'cursed',
    desc: 'Triangulo Oculto: causa 1,25x e resiste (0,75x) a Sagrado. Fraco contra Maldito.',
  },
  holy: {
    id: 'holy', name: 'Sagrado', short: 'SAG', color: '#fff5b8', bg: '#7a5c14',
    beats: 'cursed', losesTo: 'poison',
    desc: 'Triangulo Oculto: causa 1,25x e resiste (0,75x) a Maldito. Fraco contra Veneno.',
  },
  cursed: {
    id: 'cursed', name: 'Maldito', short: 'MAL', color: '#d89eff', bg: '#4e1d6e',
    beats: 'poison', losesTo: 'holy',
    desc: 'Triangulo Oculto: causa 1,25x e resiste (0,75x) a Veneno. Fraco contra Sagrado.',
  },
};

export function normalizeType(t) {
  if (!t || t === 'neutral') return 'neutral';
  if (t === 'ice') return 'water';
  if (t === 'burn') return 'fire';
  if (t === 'chill') return 'water';
  return COMBAT_TYPES[t] ? t : 'neutral';
}

// Calcula multiplicador com suporte a 1 ou 2 tipos defensivos:
// Vantagem (+1) e resistencia (-1) se anulam para 1.0x (Neutro).
// Ex: Agua vs [Fogo, Raio] = +1 (Fogo) e -1 (Raio) = 0 -> 1.0x Neutro!
export function getTypeMultiplier(rawAtkType, rawDefTypes) {
  const atkType = normalizeType(rawAtkType);
  if (atkType === 'neutral') return { mult: 1.0, relation: 'neutral' };
  const atkInfo = COMBAT_TYPES[atkType];
  if (!atkInfo) return { mult: 1.0, relation: 'neutral' };

  const uniqueDefs = [...new Set((rawDefTypes || ['neutral']).map(normalizeType))].filter((t) => t !== 'neutral');
  if (uniqueDefs.length === 0) return { mult: 1.0, relation: 'neutral' };

  let net = 0;
  for (const d of uniqueDefs) {
    if (atkInfo.beats === d) net += 1;
    else if (atkInfo.losesTo === d) net -= 1;
  }

  if (net > 0) return { mult: 1.25, relation: 'super' };
  if (net < 0) return { mult: 0.75, relation: 'resist' };
  return { mult: 1.0, relation: 'neutral' };
}

// Dicionario de explicacoes para hover/toque nas caixinhas de status em combate
export const STATUS_TOOLTIPS = {
  shield: {
    title: 'Barreira (ESC)',
    desc: 'Absorve dano direto antes de reduzir a Vida (HP). Parte ou toda a barreira pode ser quebrada por ataques.',
  },
  poison: {
    title: 'Veneno (VEN)',
    desc: 'Causa dano toxico continuo no inicio de cada turno ate os turnos acabarem. Pode ativar combos do Ladino.',
  },
  bleed: {
    title: 'Sangramento (SANG)',
    desc: 'Causa dano fisico continuo por turno. Habilidades de Mercenario e Assassino ampliam dano em alvos sangrando.',
  },
  burn: {
    title: 'Queimadura (QUEIM)',
    desc: 'Incendeia o alvo causando dano de fogo todo turno. Amplificada por passivas igneas.',
  },
  chill: {
    title: 'Congelamento (GELO)',
    desc: 'Enfraquece os movimentos do alvo, reduzindo o Ataque causado em cerca de 25% enquanto durar.',
  },
  stun: {
    title: 'Atordoado (STUN)',
    desc: 'Impede o alvo de agir no proximo turno, fazendo ele perder completamente a intencao atual.',
  },
  illusion: {
    title: 'Esquiva Ilusoria (ILUS)',
    desc: 'Clones ilusorios anulam completamente o proximo ataque recebido e disparam um contra-ataque de Raio.',
  },
  summon: {
    title: 'Evocacao Elemental',
    desc: 'Criatura aliada com barra de vida propria. Ataca automaticamente todo turno com seu elemento e pode absorver ataques inimigos no seu lugar.',
  },
  fury: {
    title: 'Furia (+ATQ)',
    desc: 'O combatente recebeu bonus de ataque crescente durante esta batalha.',
  },
  evil: {
    title: 'Criatura Maligna',
    desc: 'Alvo vulneravel a passivas sagradas do Paladino e bonus de dano Sagrado.',
  },
  elite: {
    title: 'Inimigo Elite',
    desc: 'Oponente reforcado com coroa dourada. Garante Equipamento Incomum+ e chance rara de Pedra de Encantamento.',
  },
  beast: {
    title: 'Forma Bestial (FERA)',
    desc: 'Transformacao do Xama: +45% Ataque e +4 Defesa enquanto durar.',
  },
  ammo: {
    title: 'Municao Elemental (MUN)',
    desc: 'Tipo elemental selecionado pelo Cacador para seus disparos.',
  },
  armorBuff: {
    title: 'Pocao de Armadura (+DEF)',
    desc: 'Concede Defesa fixa extra ate o fim do combate atual alem da Barreira imediata.',
  },
  guard: {
    title: 'Postura de Guarda (-Dano)',
    desc: 'Reduz o dano recebido dos golpes inimigos neste turno, ideal contra ataques Pesados.',
  },
  evade: {
    title: 'Postura Evasiva (+Esquiva)',
    desc: 'Aumenta drasticamente sua chance de esquivar completamente dos golpes neste turno (limite 70%).',
  },
  acid: {
    title: 'Corrosao Acida (ACIDO)',
    desc: 'Reduz 30% da Defesa Fisica (DEF) e Defesa Magica (DEFM) do alvo enquanto durar.',
  },
  charge: {
    title: 'Carregando Golpe de Chefe',
    desc: 'O Chefe prepara um ataque massivo por 2 turnos que tambem regenera sua Vida! Atordoe ou defenda-se!',
  },
  ultReady: {
    title: 'Ultimate Carregada (10/10)',
    desc: 'Toque diretamente no Heroi na arena (ou no botao Ultimate) para liberar! Requer MP significativo.',
  },
  ultProg: {
    title: 'Carga da Ultimate',
    desc: 'Carrega +1 a cada turno de combate e persiste entre batalhas ate atingir 10/10.',
  },
};

export const TARGET_LABELS = {
  single: '1 Alvo',
  multi2: '2 Alvos',
  all: 'Todos',
  self: 'Proprio',
};

export const HERO_CLASSES = [
  {
    id: 'warrior',
    name: 'Guerreiro',
    sprite: 'warrior',
    unlock: { mode: 'free' },
    role: 'Combate corpo a corpo versatil',
    stats: { hp: 74, mp: 40, atk: 10, mag: 5, def: 4, mdef: 2, crit: 0.09, dodge: 0.06 },
    levelGrowth: { maxHp: 4, maxMp: 1, atkOdd: 1 },
    baseSkill: {
      id: 'w_base',
      name: 'Corte Firme',
      mp: 0,
      type: 'attack_regen',
      category: 'physical',
      attackType: 'weapon',
      targetMode: 'single',
      mult: 1.0,
      mpGain: 6,
      desc: 'Golpe confiavel sem custo de mana que recupera 6 MP. Usa o tipo da Arma.',
    },
    baseDefenseSkill: {
      id: 'w_def0',
      name: 'Levantar Escudo',
      mp: 4,
      type: 'starter_defend',
      category: 'defense',
      attackType: 'earth',
      targetMode: 'self',
      shieldBase: 16,
      guardPct: 0.30,
      isStarterDefense: true,
      desc: 'Defesa inicial: +16 Barreira e reduz 30% do dano recebido neste turno.',
    },
    branches: {
      A: {
        id: 'A',
        name: 'Lamina Agil',
        tag: '+Dano e +Esquiva',
        desc: 'Foco em velocidade, golpes multiplos e esquiva mortal.',
        nodes: {
          1: {
            name: 'Estocada Veloz',
            kind: 'active_passive',
            summary: 'Ativa Estocada Veloz (1 Alvo) + Passiva (+3 ATQ, +7% Esquiva).',
            passiveBonus: { atk: 3, dodge: 0.07 },
            skill: {
              id: 'w_a1', name: 'Estocada Veloz', mp: 8, type: 'attack', category: 'physical',
              attackType: 'weapon', targetMode: 'single',
              mult: 1.38, bonusCrit: 0.18, desc: 'Ataque rapido com alta chance de critico.',
            },
          },
          3: {
            name: 'Reflexo de Duelista',
            kind: 'passive',
            summary: '+7% Esquiva. Esquivar concede +25% ATQ no turno seguinte.',
            passiveBonus: { dodge: 0.07 },
            flag: 'w_dodge_fury',
          },
          5: {
            name: 'Danca das Laminas',
            kind: 'active',
            summary: 'Ativa (2 Alvos): golpeia ate 2 oponentes com cortes velozes.',
            skill: {
              id: 'w_a5', name: 'Danca das Laminas', mp: 15, cd: 1, type: 'multi', category: 'physical',
              attackType: 'weapon', targetMode: 'multi2',
              hits: 2, mult: 0.92, desc: 'Acerta ate 2 inimigos (ou 2x no mesmo se houver so 1). Recarga: 1t.',
            },
          },
          7: {
            name: 'Fio Afiado',
            kind: 'passive',
            summary: '+20% dano em habilidades fisicas e +8% Critico.',
            passiveBonus: { skillDmgPct: 0.2, crit: 0.08 },
          },
          9: {
            name: 'Mestre da Agilidade',
            kind: 'capstone',
            summary: 'Estrela: +10% Esquiva e contra-ataque automatico ao esquivar.',
            passiveBonus: { dodge: 0.1 },
            flag: 'w_dodge_counter',
          },
        },
      },
      B: {
        id: 'B',
        name: 'Muralha Viva',
        tag: '+Vida e +Defesa',
        desc: 'Foco em resistencia extrema, barreiras e sustentacao.',
        nodes: {
          1: {
            name: 'Golpe de Escudo',
            kind: 'active_passive',
            summary: 'Ativa Golpe de Escudo (Terra, 2 Alvos + Barreira) + Passiva (+24 HP, +3 DEF).',
            passiveBonus: { maxHp: 24, def: 3 },
            skill: {
              id: 'w_b1', name: 'Golpe de Escudo', mp: 9, type: 'attack_shield', category: 'defense',
              attackType: 'earth', targetMode: 'multi2',
              mult: 0.98, shieldBase: 16, desc: 'Onda de escudo de Terra em ate 2 alvos e gera Barreira.',
            },
          },
          3: {
            name: 'Pele de Aco',
            kind: 'passive',
            summary: '+3 DEF e reduz 14% de todo dano recebido.',
            passiveBonus: { def: 3, dmgReduction: 0.14 },
          },
          5: {
            name: 'Postura Inabalavel',
            kind: 'active',
            summary: 'Ativa (Proprio): cria barreira forte e recupera Vida.',
            skill: {
              id: 'w_b5', name: 'Postura Inabalavel', mp: 15, cd: 2, type: 'shield_heal', category: 'defense',
              attackType: 'earth', targetMode: 'self',
              shieldBase: 24, healBase: 18, desc: 'Gera barreira e cura ferimentos. Recarga: 2t.',
            },
          },
          7: {
            name: 'Vigor de Tita',
            kind: 'passive',
            summary: '+32 HP Maximo e cura 10 HP ao vencer cada combate.',
            passiveBonus: { maxHp: 32, postCombatHeal: 10 },
          },
          9: {
            name: 'Bastiao Supremo',
            kind: 'capstone',
            summary: 'Estrela: comeca todo combate com 24 de Barreira e +4 DEF.',
            passiveBonus: { def: 4, startShield: 24 },
          },
        },
      },
    },
    prestiges: {
      paladin: {
        id: 'paladin',
        name: 'Paladino',
        sprite: 'paladin',
        tag: 'Sustentacao, Sagrado e Purificacao',
        desc: 'Focado em sustentabilidade, dano Sagrado contra Malditos e remocao de penalidades.',
        modSummary: 'Skills de dano viram tipo [Sagrado] (+cura leve); skills de defesa ganham [Purifica].',
        passiveName: 'Aura Sagrada',
        passiveDesc: '+25% dano extra contra Malditos e recupera 10% do dano causado como Vida.',
        passiveBonus: { holyVsEvil: 0.25, lifesteal: 0.10, maxHp: 20, atk: 3 },
        skillMods: {
          attack: { tag: 'Sagrado', holy: true, forceAttackType: 'holy', bonusMult: 0.12, minorHealPct: 0.10 },
          defense: { tag: 'Purifica', cleanse: true },
        },
        nodes: {
          11: {
            name: 'Martelo Purificador',
            kind: 'active',
            summary: 'Ativa (Sagrado, 2 Alvos, Recarga 1t): golpe sagrado que purifica penalidades e cura HP.',
            skill: {
              id: 'p_11', name: 'Martelo Purificador', mp: 16, cd: 1, type: 'holy_cleanse', category: 'physical',
              attackType: 'holy', targetMode: 'multi2',
              mult: 1.48, healBase: 20, holy: true, cleanse: true,
              desc: 'Onda Sagrada em ate 2 alvos, cura HP e purifica. Recarga: 1t.',
            },
          },
          13: { name: 'Fe Inabalavel', kind: 'passive', summary: '+22 HP Maximo, +3 DEF e +8% reducao de dano.', passiveBonus: { maxHp: 22, def: 3, dmgReduction: 0.08 } },
          15: { name: 'Luz Redentora', kind: 'passive', summary: 'Curas e barreiras +20% mais fortes; bonus sagrado +15%.', passiveBonus: { healPower: 0.20, holyVsEvil: 0.15 } },
          17: { name: 'Escudo da Graca', kind: 'passive', summary: 'Recupera 4 MP e +8 Barreira ao usar habilidades sagradas ou de cura.', flag: 'paladin_grace' },
          19: { name: 'Bencao Eterna', kind: 'passive', summary: '+26 HP Maximo e +14% dano em habilidades.', passiveBonus: { maxHp: 26, skillDmgPct: 0.14 } },
          20: {
            name: 'Julgamento Celestial',
            kind: 'ultimate',
            summary: 'ULTIMATE (Sagrado, TODOS): pilar sagrado em todos os inimigos, purifica tudo e cura 38% HP.',
            ultimate: {
              id: 'p_ult', name: 'Julgamento Celestial', mp: 38, cooldown: 10, type: 'paladin_ult', category: 'physical',
              attackType: 'holy', targetMode: 'all',
              mult: 2.30, holy: true, cleanse: true,
              desc: 'Dano Sagrado em TODOS os inimigos, purifica penalidades e cura 38% HP.',
            },
          },
        },
      },
      mercenary: {
        id: 'mercenary',
        name: 'Mercenario',
        sprite: 'mercenary',
        tag: 'Perfurante, Sangramento e Esquiva',
        desc: 'Focado em dano direto perfurante, sangramento acumulavel e alta esquiva.',
        modSummary: 'Skills de dano ganham [Sangra] e perfuram 35% da defesa inimiga.',
        passiveName: 'Lamina Serrilhada',
        passiveDesc: '+10% Esquiva e ataques ignoram 35% da defesa inimiga.',
        passiveBonus: { dodge: 0.1, armorPierce: 0.35, atk: 4 },
        skillMods: { attack: { tag: 'Sangra', applyBleed: 2, pierceBonus: 0.35 } },
        nodes: {
          11: {
            name: 'Corte Perfurante',
            kind: 'active',
            summary: 'Ativa (1 Alvo): ignora 100% da defesa, aplica Sangramento e dobra bonus se ja sangrar.',
            skill: {
              id: 'm_11', name: 'Corte Perfurante', mp: 16, cd: 1, type: 'pierce_bleed', category: 'physical',
              attackType: 'weapon', targetMode: 'single',
              mult: 1.68, applyBleed: 3, desc: 'Ignora armadura, causa Sangramento e bonus se sangrando. Recarga: 1t.',
            },
          },
          13: { name: 'Instinto Letal', kind: 'passive', summary: '+10% Esquiva e +18% Critico contra inimigos com Sangramento.', passiveBonus: { dodge: 0.1 }, flag: 'merc_bleed_crit' },
          15: { name: 'Hemorragia', kind: 'passive', summary: 'Sangramento causa +60% dano por turno e +15% dano de habilidades.', passiveBonus: { bleedPower: 0.6, skillDmgPct: 0.15 } },
          17: { name: 'Passo Evasivo', kind: 'passive', summary: 'Golpe perfurante concede +16% Esquiva no turno seguinte.', flag: 'merc_evasive' },
          19: { name: 'Sede de Batalha', kind: 'passive', summary: '+6 ATQ e +12% Critico.', passiveBonus: { atk: 6, crit: 0.12 } },
          20: {
            name: 'Execucao Sanguinaria',
            kind: 'ultimate',
            summary: 'ULTIMATE (TODOS): tempestade de cortes que detona Sangramento de todos os inimigos!',
            ultimate: {
              id: 'm_ult', name: 'Execucao Sanguinaria', mp: 36, cooldown: 10, type: 'merc_ult', category: 'physical',
              attackType: 'weapon', targetMode: 'all',
              hits: 2, mult: 1.20, desc: 'Ataques perfurantes em TODOS que explodem Sangramento acumulado.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 2: MAGO
  // ==========================================
  {
    id: 'mage',
    name: 'Mago',
    sprite: 'mage',
    unlock: { mode: 'free' },
    role: 'Magias destrutivas ou controle elemental',
    stats: { hp: 56, mp: 58, atk: 5, mag: 11, def: 2, mdef: 4, crit: 0.11, dodge: 0.06 },
    levelGrowth: { maxHp: 2, maxMp: 3, magOdd: 1 },
    baseSkill: {
      id: 'mg_base',
      name: 'Centelha Arcana',
      mp: 0,
      type: 'attack_regen',
      category: 'magic',
      attackType: 'weapon',
      targetMode: 'single',
      mult: 0.9,
      mpGain: 8,
      desc: 'Disparo basico que restaura 8 MP. Usa o tipo do Cajado equipado.',
    },
    baseDefenseSkill: {
      id: 'mg_def0',
      name: 'Barreira Arcana',
      mp: 5,
      type: 'starter_defend',
      category: 'defense',
      attackType: 'water',
      targetMode: 'self',
      shieldBase: 14,
      guardPct: 0.25,
      mpGain: 6,
      isStarterDefense: true,
      desc: 'Defesa inicial: +14 Barreira, +6 MP e reduz 25% do dano recebido neste turno.',
    },
    branches: {
      A: {
        id: 'A',
        name: 'Fogo e Raio',
        tag: 'Dano Explosivo',
        desc: 'Magias ofensivas em area focadas em queimadura, choques e criticos.',
        nodes: {
          1: {
            name: 'Bola de Fogo',
            kind: 'active_passive',
            summary: 'Ativa Bola de Fogo (Fogo, 2 Alvos + Queima) + Passiva (+3 MAG).',
            passiveBonus: { mag: 3 },
            skill: {
              id: 'mg_a1', name: 'Bola de Fogo', mp: 12, type: 'burn', category: 'magic',
              element: 'fire', attackType: 'fire', targetMode: 'multi2',
              mult: 1.38, desc: 'Explosao de Fogo em ate 2 inimigos com Queimadura por 3 turnos.',
            },
          },
          3: { name: 'Chama Intensa', kind: 'passive', summary: 'Queimadura causa +45% dano e +8% Critico magico.', passiveBonus: { burnPower: 0.45, crit: 0.08 } },
          5: {
            name: 'Relampago',
            kind: 'active',
            summary: 'Ativa (Raio, TODOS): cadeia eletrica perfurante em todos os oponentes.',
            skill: {
              id: 'mg_a5', name: 'Relampago', mp: 18, cd: 1, type: 'pierce', category: 'magic',
              element: 'lightning', attackType: 'lightning', targetMode: 'all',
              mult: 1.38, bonusCrit: 0.18, desc: 'Descarga de Raio em TODOS os inimigos. Recarga: 1t.',
            },
          },
          7: { name: 'Sobrecarga Arcana', kind: 'passive', summary: '+18% dano em todas as magias ofensivas.', passiveBonus: { skillDmgPct: 0.18 } },
          9: { name: 'Furia Elemental', kind: 'capstone', summary: 'Estrela: +12% Critico magico e recupera 4 MP ao acertar critico (1x/turno).', passiveBonus: { crit: 0.12 }, flag: 'mg_crit_mp' },
        },
      },
      B: {
        id: 'B',
        name: 'Gelo e Terra',
        tag: 'Controle e Protecao',
        desc: 'Magias de Agua e Terra para congelamento, atordoamento e protecao.',
        nodes: {
          1: {
            name: 'Lanca de Gelo',
            kind: 'active_passive',
            summary: 'Ativa Lanca de Gelo (Agua, 1 Alvo + Congela) + Passiva (+18 HP, +3 DEF).',
            passiveBonus: { maxHp: 18, def: 3 },
            skill: {
              id: 'mg_b1', name: 'Lanca de Gelo', mp: 11, type: 'chill', category: 'magic',
              element: 'water', attackType: 'water', targetMode: 'single',
              mult: 1.34, desc: 'Dano de Agua que reduz o ataque do alvo por 2 turnos.',
            },
          },
          3: { name: 'Armadura de Rocha', kind: 'passive', summary: 'Ganha +12 Barreira sempre que lancar magia de Agua ou Terra.', flag: 'mg_rock_shield' },
          5: {
            name: 'Prisao de Pedra',
            kind: 'active',
            summary: 'Ativa (Terra, 2 Alvos): esmaga ate 2 inimigos com alta chance de Stun.',
            skill: {
              id: 'mg_b5', name: 'Prisao de Pedra', mp: 17, cd: 2, type: 'heavy_stun', category: 'magic',
              element: 'earth', attackType: 'earth', targetMode: 'multi2',
              mult: 1.28, stunChance: 0.55, desc: 'Rochas de Terra em ate 2 alvos com chance de Stun. Recarga: 2t.',
            },
          },
          7: { name: 'Dominio Glacial', kind: 'passive', summary: 'Inimigos congelados ou atordoados sofrem +25% de dano.', flag: 'mg_control_amp' },
          9: { name: 'Muralha Telurica', kind: 'capstone', summary: 'Estrela: +20 MP Maximo, +4 DEF e -1 custo de MP nas magias.', passiveBonus: { maxMp: 20, def: 4, mpDiscount: 1 } },
        },
      },
    },
    prestiges: {
      archmage: {
        id: 'archmage',
        name: 'Arquimago',
        sprite: 'archmage',
        tag: 'Dano Bruto Amplificado',
        desc: 'Amplia drasticamente o poder destrutivo e a perfuracao das magias.',
        modSummary: 'Todas as magias ganham [Amplificada] (+20% dano bruto e perfuracao magica).',
        passiveName: 'Poder Arcano Supremo',
        passiveDesc: '+20% dano bruto em todas as magias e +20 MP Maximo.',
        passiveBonus: { skillDmgPct: 0.20, maxMp: 20, mag: 3 },
        skillMods: { magic: { tag: 'Amplificada', bonusMult: 0.20, pierceBonus: 0.35 } },
        nodes: {
          11: {
            name: 'Explosao Estelar',
            kind: 'active',
            summary: 'Ativa (Neutro, TODOS, Recarga 2t): magia arcana massiva que atravessa defesa.',
            skill: {
              id: 'am_11', name: 'Explosao Estelar', mp: 22, cd: 2, type: 'pierce', category: 'magic',
              attackType: 'neutral', targetMode: 'all',
              mult: 1.65, desc: 'Energia pura em TODOS ignorando defesa. Recarga: 2t.',
            },
          },
          13: { name: 'Fluxo de Mana', kind: 'passive', summary: '+24 MP Maximo e regenera +3 MP no inicio de cada turno.', passiveBonus: { maxMp: 24, turnMpRegen: 3 } },
          15: { name: 'Ressonancia', kind: 'passive', summary: 'A cada 2 magias no combate, a proxima causa +35% dano.', flag: 'am_resonance' },
          17: { name: 'Mente Brilhante', kind: 'passive', summary: '+12% Critico magico e reduz custo de MP em 1.', passiveBonus: { crit: 0.12, mpDiscount: 1 } },
          19: { name: 'Singularidade', kind: 'passive', summary: '+15% dano em todas as magias e +4 MAG.', passiveBonus: { skillDmgPct: 0.15, mag: 4 } },
          20: {
            name: 'Cataclismo Meteorico',
            kind: 'ultimate',
            summary: 'ULTIMATE (Fogo, TODOS): chuva de meteoros em todos os inimigos com Queimadura.',
            ultimate: {
              id: 'am_ult', name: 'Cataclismo Meteorico', mp: 42, cooldown: 10, type: 'archmage_ult', category: 'magic',
              attackType: 'fire', targetMode: 'all',
              mult: 2.65, desc: 'Dano de Fogo extremo em TODOS os inimigos, ignora DEFM e incendeia.',
            },
          },
        },
      },
      evoker: {
        id: 'evoker',
        name: 'Evocador',
        sprite: 'evoker',
        tag: 'Ate 2 Elementais com Barra de Vida',
        desc: 'Transforma suas magias em ate 2 Elementais vivos que atacam e absorvem golpes no seu lugar.',
        modSummary: 'Magias ganham [Evocacao]: invocam Elemental do elemento da magia (ate 2 ativos!).',
        passiveName: 'Vinculo Elemental',
        passiveDesc: 'Ate 2 Elementais simultaneos com HP proprio que atacam e atraem golpes inimigos.',
        passiveBonus: { maxHp: 18, maxMp: 15 },
        skillMods: { magic: { tag: 'Evocacao', summonsElemental: true } },
        nodes: {
          11: {
            name: 'Golem Elemental',
            kind: 'active',
            summary: 'Ativa (Terra, Evoca, Recarga 2t): invoca Golem tanque + Barreira.',
            skill: {
              id: 'ev_11', name: 'Golem Elemental', mp: 18, cd: 2, type: 'summon_golem', category: 'magic',
              element: 'earth', attackType: 'earth', targetMode: 'self',
              shieldBase: 20, desc: 'Invoca Golem de Terra resistente e gera Barreira. Recarga: 2t.',
            },
          },
          13: { name: 'Pacto dos Espiritos', kind: 'passive', summary: 'Evocacoes ganham +30% HP Maximo e +30% Ataque.', passiveBonus: { summonHpPct: 0.30, summonPower: 0.30 } },
          15: { name: 'Escudo Simbiotico', kind: 'passive', summary: 'Enquanto houver Evocacao viva, voce sofre 18% menos dano.', flag: 'ev_symbiotic' },
          17: { name: 'Furia Invocada', kind: 'passive', summary: 'Evocacoes atacam duas vezes se o alvo tiver penalidade.', flag: 'ev_double_strike' },
          19: { name: 'Coro dos Elementos', kind: 'passive', summary: 'Evocacoes ganham +25% dano e +16 MP Maximo.', passiveBonus: { summonPower: 0.25, maxMp: 16 } },
          20: {
            name: 'Avatar Elemental',
            kind: 'ultimate',
            summary: 'ULTIMATE (Raio, TODOS + Evoca): invoca Avatar Supremo de alta Vida e atinge todos!',
            ultimate: {
              id: 'ev_ult', name: 'Avatar Elemental', mp: 40, cooldown: 10, type: 'evoker_ult', category: 'magic',
              attackType: 'lightning', targetMode: 'all',
              mult: 2.1, desc: 'Invoca o Avatar dos Elementos (alta Vida e Ataque) e eletrocuta TODOS.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 3: LADINO
  // ==========================================
  {
    id: 'rogue',
    name: 'Ladino',
    sprite: 'rogue',
    unlock: { mode: 'free' },
    role: 'Venenos letais ou criticos precisos',
    stats: { hp: 60, mp: 42, atk: 10, mag: 6, def: 2, mdef: 2, crit: 0.14, dodge: 0.11 },
    levelGrowth: { maxHp: 3, maxMp: 2, atkOdd: 1, crit: 0.01 },
    baseSkill: {
      id: 'rg_base',
      name: 'Corte Furtivo',
      mp: 0,
      type: 'attack_regen',
      category: 'physical',
      attackType: 'weapon',
      targetMode: 'single',
      mult: 1.0,
      mpGain: 5,
      bonusCrit: 0.06,
      desc: 'Corte agil sem custo que restaura 5 MP. Usa o tipo da Adaga.',
    },
    baseDefenseSkill: {
      id: 'rg_def0',
      name: 'Passo Sombrio',
      mp: 4,
      type: 'starter_evade',
      category: 'defense',
      attackType: 'neutral',
      targetMode: 'self',
      dodgeBonus: 0.45,
      shieldBase: 6,
      isStarterDefense: true,
      desc: 'Evasao inicial: +45% Esquiva neste turno e +6 Barreira contra ataques pesados.',
    },
    branches: {
      A: {
        id: 'A',
        name: 'Mestre do Veneno',
        tag: 'Veneno Acumulavel',
        desc: 'Enfraquece e derrete grupos com toxinas persistentes.',
        nodes: {
          1: {
            name: 'Lamina Toxica',
            kind: 'active_passive',
            summary: 'Ativa Lamina Toxica (Veneno, 1 Alvo) + Passiva (+20% dano de Veneno).',
            passiveBonus: { poisonPower: 0.2 },
            skill: {
              id: 'rg_a1', name: 'Lamina Toxica', mp: 10, type: 'poison', category: 'physical',
              attackType: 'poison', targetMode: 'single',
              mult: 1.25, applyPoison: 3, desc: 'Corte de Veneno que intoxica o alvo por 3 turnos.',
            },
          },
          3: { name: 'Toxina Corrosiva', kind: 'passive', summary: 'Inimigos envenenados perdem 35% da defesa contra seus ataques.', flag: 'rg_corrosive' },
          5: {
            name: 'Frasco de Praga',
            kind: 'active',
            summary: 'Ativa (Veneno, TODOS, Recarga 1t): nuvem toxica que envenena e enfraquece todos.',
            skill: {
              id: 'rg_a5', name: 'Frasco de Praga', mp: 15, cd: 1, type: 'poison_chill', category: 'physical',
              attackType: 'poison', targetMode: 'all',
              mult: 1.08, applyPoison: 4, desc: 'Aplica Veneno e Gelo em TODOS. Recarga: 1t.',
            },
          },
          7: { name: 'Veneno Letal', kind: 'passive', summary: 'Veneno causa +55% de dano por turno e +10% Esquiva.', passiveBonus: { poisonPower: 0.55, dodge: 0.1 } },
          9: { name: 'Mestre Alquimista', kind: 'capstone', summary: 'Estrela: Corte Furtivo tem 70% de chance de aplicar Veneno.', flag: 'rg_basic_poison' },
        },
      },
      B: {
        id: 'B',
        name: 'Ataque Critico',
        tag: 'Criticos Devastadores',
        desc: 'Foco em golpes cirurgicos de multiplicador extremo.',
        nodes: {
          1: {
            name: 'Golpe Preciso',
            kind: 'active_passive',
            summary: 'Ativa Golpe Preciso (1 Alvo, +28% Critico) + Passiva (+8% Critico).',
            passiveBonus: { crit: 0.08 },
            skill: {
              id: 'rg_b1', name: 'Golpe Preciso', mp: 10, type: 'attack', category: 'physical',
              attackType: 'weapon', targetMode: 'single',
              mult: 1.25, bonusCrit: 0.28, desc: 'Ataque focado em pontos vitais com alta chance de critico.',
            },
          },
          3: { name: 'Ponto Vital', kind: 'passive', summary: 'Multiplicador de critico sobe de 1.65x para 1.95x.', passiveBonus: { critMultBonus: 0.30 } },
          5: {
            name: 'Emboscada',
            kind: 'active',
            summary: 'Ativa (Maldito, 2 Alvos, Recarga 2t): Critico garantido em ate 2 inimigos e +Esquiva.',
            skill: {
              id: 'rg_b5', name: 'Emboscada', mp: 18, cd: 2, type: 'ambush', category: 'physical',
              attackType: 'cursed', targetMode: 'multi2',
              mult: 1.20, desc: 'Golpe critico garantido em ate 2 alvos + Esquiva. Recarga: 2t.',
            },
          },
          7: { name: 'Frenesi Critico', kind: 'passive', summary: 'Acertar critico restaura 4 MP (1x/turno) e +6% Esquiva.', passiveBonus: { dodge: 0.06 }, flag: 'rg_crit_mp' },
          9: { name: 'Olho Mortal', kind: 'capstone', summary: 'Estrela: +12% Critico e acertos criticos ignoram 35% da defesa.', passiveBonus: { crit: 0.12 }, flag: 'rg_crit_pierce' },
        },
      },
    },
    prestiges: {
      assassin: {
        id: 'assassin',
        name: 'Assassino',
        sprite: 'assassin',
        tag: 'Combos Encadeados (Veneno > Stun > Sangra)',
        desc: 'Prepara combos: Envenenado leva Stun; Stun leva Sangramento e dano massivo.',
        modSummary: 'Golpes previos ganham [Combo]: Veneno dispara Stun; Stun dispara Sangramento +45% dano.',
        passiveName: 'Cadeia Letal',
        passiveDesc: '+25% dano contra inimigos com Veneno, Stun ou Sangramento.',
        passiveBonus: { comboBonus: 0.25, atk: 3 },
        skillMods: { attack: { tag: 'Combo', comboChain: true } },
        nodes: {
          11: {
            name: 'Golpe do Gatilho',
            kind: 'active',
            summary: 'Ativa (Veneno, 2 Alvos, Recarga 1t): encadeia Veneno > Stun > Sangra > Crit.',
            skill: {
              id: 'as_11', name: 'Golpe do Gatilho', mp: 15, cd: 1, type: 'assassin_combo', category: 'physical',
              attackType: 'poison', targetMode: 'multi2',
              mult: 1.42, desc: 'Encadeia combos de status em ate 2 alvos. Recarga: 1t.',
            },
          },
          13: { name: 'Oportunista', kind: 'passive', summary: 'Cada penalidade diferente no inimigo concede +22% dano extra.', flag: 'as_opportunist' },
          15: { name: 'Execucao Silenciosa', kind: 'passive', summary: 'Ativar combo restaura 4 MP (1x/turno) e perfura 40% da defesa.', passiveBonus: { armorPierce: 0.4 }, flag: 'as_combo_mp' },
          17: { name: 'Marca da Morte', kind: 'passive', summary: 'Aplicar Stun ou Sangramento garante Critico no proximo ataque.', flag: 'as_death_mark' },
          19: { name: 'Sombra Letal', kind: 'passive', summary: '+14% Critico e +20% dano em habilidades.', passiveBonus: { crit: 0.14, skillDmgPct: 0.2 } },
          20: {
            name: 'Sinfonia das Sombras',
            kind: 'ultimate',
            summary: 'ULTIMATE (Maldito, TODOS): cadeia completa de Veneno, Stun, Sangramento e Critico em TODOS!',
            ultimate: {
              id: 'as_ult', name: 'Sinfonia das Sombras', mp: 36, cooldown: 10, type: 'assassin_ult', category: 'physical',
              attackType: 'cursed', targetMode: 'all',
              mult: 0.90, desc: 'Executa Veneno -> Stun -> Sangramento -> Critico em TODOS os inimigos.',
            },
          },
        },
      },
      trickster: {
        id: 'trickster',
        name: 'Trapaceiro Arcano',
        sprite: 'trickster',
        tag: 'Esquiva Ilusoria e Dano Elemental',
        desc: 'Cria clones ilusorios que anulam ataques e imbui armas com Fogo, Agua e Raio.',
        modSummary: 'Golpes previos ganham [Elemental] (+35% dano elemental perfurante + efeito elemental).',
        passiveName: 'Lamina Ilusoria',
        passiveDesc: '+12% Esquiva e ataques adicionam +22% dano Elemental que ignora armadura fisica.',
        passiveBonus: { dodge: 0.12, elementalBonus: 0.22 },
        skillMods: { attack: { tag: 'Elemental', elementalImbue: true } },
        nodes: {
          11: {
            name: 'Espelho das Sombras',
            kind: 'active',
            summary: 'Ativa (Proprio, Recarga 2t): cria 2 cargas de Esquiva Ilusoria.',
            skill: {
              id: 'tr_11', name: 'Espelho das Sombras', mp: 16, cd: 2, type: 'illusion_mirror', category: 'magic',
              attackType: 'lightning', targetMode: 'self',
              illusionGain: 2, desc: 'Gera 2 Ilusoes que anulam golpes e contra-atacam. Recarga: 2t.',
            },
          },
          13: { name: 'Manto Fantasma', kind: 'passive', summary: 'Comeca todo combate com 1 Esquiva Ilusoria e +5% Esquiva.', passiveBonus: { dodge: 0.05, startIllusions: 1 } },
          15: { name: 'Lamina Prismatica', kind: 'passive', summary: 'Dano elemental dos ataques sobe +14% e aplica Queimadura/Gelo.', passiveBonus: { elementalBonus: 0.14 } },
          17: { name: 'Contra-Ilusao', kind: 'passive', summary: 'Esquivar dispara Raio e recupera 4 MP (1x/turno).', flag: 'tr_illusion_counter' },
          19: { name: 'Mestre dos Espelhos', kind: 'passive', summary: '+8% Esquiva, +10% Critico e +16 MP Maximo.', passiveBonus: { dodge: 0.08, crit: 0.1, maxMp: 16 } },
          20: {
            name: 'Tempestade Fantasma',
            kind: 'ultimate',
            summary: 'ULTIMATE (Raio, TODOS): gera 2 Ilusoes e acerta TODOS os inimigos com Fogo, Gelo e Raio!',
            ultimate: {
              id: 'tr_ult', name: 'Tempestade Fantasma', mp: 38, cooldown: 10, type: 'trickster_ult', category: 'magic',
              attackType: 'lightning', targetMode: 'all',
              mult: 2.2, desc: 'Cria 2 Ilusoes e desfere tempestade prismatica critica em TODOS.',
            },
          },
        },
      },
    },
  },
  ...EXTRA_HERO_CLASSES,
];

export function xpRequiredForLevel(level) {
  const table = [
    24, 34, 46, 62, 82, 108, 138, 174, 216, 265,
    320, 380, 445, 515, 590, 670, 755, 845, 940, 1040,
  ];
  if (level < table.length) return table[level];
  return Math.round(1040 + (level - 19) * 150);
}

// Reliquias Eternas (salvas entre rodadas e aprimoraveis ate Nv.7 na Forja!)
export const PERMANENT_RELICS = [
  { id: 'ruby_ring', name: 'Anel de Rubi', cost: 25, maxLvl: 7, desc: '+8% Vida Maxima por nivel em todas as runs (ate +56%).', bonus: { hpPct: 0.08 } },
  { id: 'sapphire_amulet', name: 'Amuleto de Safira', cost: 25, maxLvl: 7, desc: '+9% Mana Maxima por nivel e +1 MP/sala a cada 2 niveis.', bonus: { mpPct: 0.09, roomMpHalf: 1 } },
  { id: 'runic_blade', name: 'Espada Runica', cost: 30, maxLvl: 7, desc: '+1 ATQ Fisico e +1 ATQ Magico por nivel (ate +7/+7).', bonus: { atkFlat: 1, magFlat: 1 } },
  { id: 'iron_buckler', name: 'Broquel Antigo', cost: 30, maxLvl: 7, desc: '+1 DEF Fisica e +1 DEF Magica por nivel (ate +7/+7).', bonus: { defFlat: 1, mdefFlat: 1 } },
  { id: 'fortune_coin', name: 'Moeda da Fortuna', cost: 35, maxLvl: 7, desc: '+12% Ouro e Almas Eternas por nivel (ate +84%).', bonus: { goldPct: 0.12 } },
  { id: 'sage_tome', name: 'Tomo do Sabio', cost: 35, maxLvl: 7, desc: '+10% XP ganho por nivel (ate +70%).', bonus: { xpPct: 0.10 } },
  { id: 'shadow_cloak', name: 'Capa da Sombra', cost: 45, maxLvl: 7, desc: '+2% Esquiva e +2% Critico por nivel (ate +14%).', bonus: { dodge: 0.02, crit: 0.02 } },
  { id: 'dragon_tooth', name: 'Dente de Dragao', cost: 55, maxLvl: 7, desc: '+7% dano em todas as habilidades por nivel (ate +49%).', bonus: { skillDmgPct: 0.07 } },
  { id: 'vampire_fang', name: 'Presa Vampirica', cost: 70, maxLvl: 7, desc: '+2% Roubo de Vida por nivel (ate +14%).', bonus: { lifesteal: 0.02 } },
  { id: 'cartographer_eye', name: 'Olho do Cartografo', cost: 50, maxLvl: 1, desc: 'Revela o conteudo das salas adjacentes no minimapa.', bonus: { revealAdjacent: 1 } },
  { id: 'phoenix_heart', name: 'Coracao de Fenix', cost: 130, maxLvl: 1, desc: 'Revive 1x por run com 45% de Vida.', bonus: { autoRevive: 1 } },
];

// Monstros, Elites e Bosses 16-bit 64x64 com separacao Fisico (ATQ/DEF) vs Magico (MAG/DEFM),
// perfis fisicos, especiais e hibridos, monstros de desgaste/dreno de MP e chefes epicos com Forma 2!
export const MONSTERS = [
  { name: 'Rato Gigante', sprite: 'rat', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 38, atk: 10, mag: 5, def: 2, mdef: 1, xp: 17, gold: 8, minFloor: 1, trait: 'bleed', pattern: ['attack', 'multi', 'debuff'] },
  { name: 'Morcego Eletrico', sprite: 'bat', types: ['lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 36, atk: 6, mag: 11, def: 1, mdef: 4, xp: 17, gold: 8, minFloor: 1, pattern: ['multi', 'attack', 'heavy'] },
  { name: 'Slime Acido', sprite: 'slime_acid', types: ['poison', 'water'], attackType: 'poison', atkStyle: 'magic', hp: 44, atk: 7, mag: 11, def: 2, mdef: 4, xp: 18, gold: 8, minFloor: 1, trait: 'poison', pattern: ['attack', 'debuff', 'heavy'] },
  { name: 'Slime de Magma', sprite: 'slime_magma', types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'hybrid', hp: 52, atk: 12, mag: 13, def: 4, mdef: 3, xp: 23, gold: 10, minFloor: 1, trait: 'burn', pattern: ['debuff', 'heavy', 'attack'] },
  { name: 'Slime Glacial', sprite: 'slime_frost', types: ['water'], attackType: 'water', atkStyle: 'magic', hp: 66, atk: 7, mag: 10, def: 3, mdef: 8, xp: 24, gold: 10, minFloor: 1, trait: 'chill', pattern: ['defend', 'drain_mp', 'debuff', 'attack'] },
  { name: 'Armadura Animada', sprite: 'monster_animated_armor', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 82, atk: 10, mag: 5, def: 9, mdef: 3, xp: 26, gold: 12, minFloor: 1, pattern: ['defend', 'drain_mp', 'attack', 'defend'] },
  { name: 'Goblin Saqueador', sprite: 'goblin_raider', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 46, atk: 12, mag: 5, def: 3, mdef: 1, xp: 21, gold: 11, minFloor: 1, pattern: ['attack', 'multi', 'defend'] },
  { name: 'Goblin Xama', sprite: 'goblin_shaman', types: ['lightning', 'poison'], attackType: 'lightning', atkStyle: 'magic', hp: 46, atk: 6, mag: 14, def: 1, mdef: 6, xp: 24, gold: 12, minFloor: 1, trait: 'poison', pattern: ['debuff', 'drain_mp', 'fury', 'heavy'] },
  { name: 'Goblin Blindado', sprite: 'goblin_berserker', types: ['earth', 'fire'], attackType: 'fire', atkStyle: 'physical', hp: 60, atk: 16, mag: 7, def: 5, mdef: 2, xp: 30, gold: 15, minFloor: 2, trait: 'bleed', pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Esqueleto Guerreiro', sprite: 'skeleton_warrior', types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 56, atk: 13, mag: 6, def: 5, mdef: 2, xp: 25, gold: 12, minFloor: 1, evil: true, pattern: ['defend', 'attack', 'heavy'] },
  { name: 'Esqueleto Arqueiro', sprite: 'skeleton_cursed', types: ['cursed', 'poison'], attackType: 'poison', atkStyle: 'physical', hp: 58, atk: 16, mag: 8, def: 3, mdef: 3, xp: 31, gold: 15, minFloor: 2, evil: true, trait: 'poison', pattern: ['debuff', 'multi', 'heavy'] },
  { name: 'Mumia Antiga', sprite: 'mummy', types: ['cursed', 'earth'], attackType: 'cursed', atkStyle: 'hybrid', hp: 72, atk: 14, mag: 14, def: 5, mdef: 6, xp: 32, gold: 16, minFloor: 2, evil: true, trait: 'poison', pattern: ['defend', 'drain_mp', 'debuff', 'heavy'] },
  { name: 'Aranha Gigante', sprite: 'spider', types: ['poison'], attackType: 'poison', atkStyle: 'physical', hp: 60, atk: 16, mag: 8, def: 3, mdef: 2, xp: 33, gold: 16, minFloor: 1, trait: 'poison', pattern: ['debuff', 'multi', 'heavy'] },
  { name: 'Kobold Brutamontes', sprite: 'orc_brute', types: ['fire', 'earth'], attackType: 'earth', atkStyle: 'physical', hp: 76, atk: 18, mag: 7, def: 6, mdef: 2, xp: 36, gold: 17, minFloor: 2, pattern: ['fury', 'heavy', 'attack'] },
  { name: 'Golem de Pedra', sprite: 'monster_stone_golem', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 108, atk: 14, mag: 6, def: 11, mdef: 4, xp: 44, gold: 20, minFloor: 2, pattern: ['defend', 'drain_mp', 'heavy', 'defend'] },
  { name: 'Espectro Sifao', sprite: 'monster_siphon_wraith', types: ['cursed', 'water'], attackType: 'water', atkStyle: 'magic', hp: 92, atk: 7, mag: 13, def: 3, mdef: 11, xp: 42, gold: 19, minFloor: 2, evil: true, trait: 'chill', pattern: ['drain_mp', 'defend', 'debuff', 'attack'] },
  { name: 'Sentinela Radiante', sprite: 'monster_radiant_sentinel', types: ['holy', 'earth'], attackType: 'holy', atkStyle: 'hybrid', hp: 82, atk: 16, mag: 17, def: 6, mdef: 7, xp: 40, gold: 20, minFloor: 2, pattern: ['defend', 'attack', 'heavy'] },
  { name: 'Cultista Sombrio', sprite: 'cultist_shadow', types: ['cursed', 'fire'], attackType: 'fire', atkStyle: 'magic', hp: 62, atk: 8, mag: 18, def: 2, mdef: 7, xp: 38, gold: 18, minFloor: 2, evil: true, trait: 'burn', pattern: ['fury', 'debuff', 'heavy'] },
  { name: 'Cultista de Sangue', sprite: 'cultist_blood', types: ['cursed'], attackType: 'cursed', atkStyle: 'magic', hp: 74, atk: 9, mag: 19, def: 3, mdef: 8, xp: 44, gold: 21, minFloor: 3, evil: true, trait: 'bleed', pattern: ['debuff', 'drain_mp', 'multi', 'heavy'] },
  { name: 'Mimico Voraz', sprite: 'mimic', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 88, atk: 18, mag: 9, def: 7, mdef: 4, xp: 46, gold: 30, minFloor: 2, pattern: ['defend', 'heavy', 'multi'] },
  { name: 'Demonio Menor', sprite: 'demon_imp', types: ['fire', 'lightning'], attackType: 'fire', atkStyle: 'magic', hp: 88, atk: 12, mag: 21, def: 4, mdef: 7, xp: 52, gold: 24, minFloor: 3, evil: true, trait: 'burn', pattern: ['multi', 'debuff', 'heavy'] },
  { name: 'Demonio Abissal', sprite: 'demon_abyss', types: ['cursed', 'fire'], attackType: 'cursed', atkStyle: 'hybrid', hp: 106, atk: 24, mag: 24, def: 6, mdef: 7, xp: 62, gold: 28, minFloor: 4, evil: true, trait: 'poison', pattern: ['fury', 'heavy', 'multi'] },
  { name: 'Cavaleiro Osseo', sprite: 'knight_dark', types: ['cursed', 'earth'], attackType: 'cursed', atkStyle: 'physical', hp: 112, atk: 23, mag: 10, def: 11, mdef: 4, xp: 64, gold: 31, minFloor: 4, evil: true, trait: 'bleed', pattern: ['defend', 'heavy', 'debuff'] },
  { name: 'Espectro da Lanterna', sprite: 'knight_spectral', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'magic', hp: 102, atk: 10, mag: 25, def: 4, mdef: 11, xp: 68, gold: 32, minFloor: 3, evil: true, trait: 'chill', pattern: ['drain_mp', 'debuff', 'multi', 'heavy'] },
];

export const ELITES = [
  { name: 'Minotauro Executor', sprite: 'elite_minotaur', types: ['earth', 'fire'], attackType: 'earth', atkStyle: 'physical', hp: 118, atk: 18, mag: 9, def: 7, mdef: 3, xp: 54, gold: 28, souls: 20, minFloor: 1, trait: 'bleed', evil: false, pattern: ['fury', 'heavy', 'defend', 'multi'] },
  { name: 'Campeao Goblin', sprite: 'elite_goblin_champ', types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'physical', hp: 102, atk: 17, mag: 8, def: 6, mdef: 3, xp: 48, gold: 26, souls: 18, minFloor: 1, trait: 'bleed', evil: false, pattern: ['fury', 'multi', 'heavy', 'defend'] },
  { name: 'Espectro Sombrio', sprite: 'elite_shadow_wraith', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'magic', hp: 114, atk: 10, mag: 18, def: 4, mdef: 9, xp: 52, gold: 28, souls: 20, minFloor: 2, trait: 'chill', evil: true, pattern: ['defend', 'drain_mp', 'debuff', 'heavy', 'multi'] },
  { name: 'Lorde Demonio', sprite: 'elite_demon_lord', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 162, atk: 24, mag: 25, def: 7, mdef: 8, xp: 76, gold: 40, souls: 28, minFloor: 3, trait: 'burn', evil: true, pattern: ['debuff', 'fury', 'multi', 'heavy'] },
];

export const BOSSES = [
  { name: 'Rei Goblin', sprite: 'boss_goblin', types: ['earth', 'poison'], attackType: 'earth', atkStyle: 'physical', hp: 225, atk: 16, mag: 9, def: 7, mdef: 5, special: 'Grito de Guerra', trait: 'bleed', evil: false, minionPool: ['Goblin Saqueador', 'Goblin Xama'], pattern: ['attack', 'multi', 'defend', 'summon_minion', 'attack', 'charge_1', 'heavy', 'defend'] },
  { name: 'Lich Antigo', sprite: 'boss_lich', types: ['cursed', 'water'], attackType: 'cursed', atkStyle: 'magic', hp: 310, atk: 12, mag: 22, def: 6, mdef: 10, special: 'Dreno Necrotico', trait: 'poison', evil: true, minionPool: ['Esqueleto Guerreiro', 'Espectro Sifao'], pattern: ['debuff', 'drain_mp', 'attack', 'summon_minion', 'defend', 'charge_1', 'heavy', 'multi'] },
  { name: 'Minotauro Rei', sprite: 'boss_minotaur', types: ['earth', 'fire'], attackType: 'earth', atkStyle: 'physical', hp: 365, atk: 25, mag: 12, def: 11, mdef: 6, special: 'Machado Titanico', trait: 'bleed', evil: false, minionPool: ['Kobold Brutamontes', 'Goblin Blindado'], pattern: ['fury', 'heavy', 'summon_minion', 'multi', 'charge_1', 'defend'] },
  { name: 'Golem de Magma', sprite: 'boss_golem', types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'hybrid', hp: 420, atk: 26, mag: 24, def: 13, mdef: 9, special: 'Esmagamento Igneo', trait: 'burn', evil: false, minionPool: ['Slime de Magma', 'Armadura Animada'], pattern: ['defend', 'heavy', 'summon_minion', 'charge_1', 'fury', 'heavy'] },
  { name: 'Dragao de Cinzas', sprite: 'boss_dragon', phase2Sprite: 'boss_dragon_phase2', hasPhase2: true, types: ['fire', 'lightning'], attackType: 'fire', atkStyle: 'hybrid', hp: 465, atk: 29, mag: 30, def: 11, mdef: 11, special: 'Sopro Flamejante', trait: 'burn', evil: false, minionPool: ['Demonio Menor', 'Slime de Magma'], pattern: ['debuff', 'summon_minion', 'multi', 'charge_1', 'fury', 'heavy'] },
  { name: 'Olho do Abismo', sprite: 'boss_abyss', types: ['cursed', 'lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 525, atk: 18, mag: 34, def: 9, mdef: 14, special: 'Raio do Caos', trait: 'poison', evil: true, minionPool: ['Cultista de Sangue', 'Demonio Abissal'], pattern: ['fury', 'summon_minion', 'drain_mp', 'charge_1', 'multi', 'heavy'] },
];

// ==========================================
// 4 SLOTS + 15 ARMAS TEMATICAS (COM TIPO) + 7 CONJUNTOS DE ARMADURA (1 POR TIPO)
// ==========================================
export const EQUIP_SLOTS = [
  { id: 'weapon', label: 'Arma' },
  { id: 'helmet', label: 'Capacete' },
  { id: 'armor', label: 'Armadura' },
  { id: 'accessory', label: 'Colar/Acessorio' },
];

export const MAX_UPGRADE_LVL = 3;

export const EQUIP_RARITIES = [
  { id: 'common', label: 'Comum', color: '#cfd6e6', mult: 1.0, sell: 14, maxEnchants: 1 },
  { id: 'uncommon', label: 'Incomum', color: '#58e083', mult: 1.35, sell: 24, maxEnchants: 1 },
  { id: 'rare', label: 'Raro', color: '#59a6ff', mult: 1.75, sell: 38, maxEnchants: 1 },
  { id: 'legendary', label: 'Lendario', color: '#ffae2b', mult: 2.3, sell: 68, maxEnchants: 2 },
];

export function getMaxEnchants(item) {
  if (!item) return 1;
  const r = EQUIP_RARITIES[item.rarity || 0];
  return r ? r.maxEnchants : 1;
}

// 10 Conjuntos de Armadura (7 elementais/ocultos + 3 neutros; Capacete + Armadura definem tipos defensivos!)
export const ARMOR_SETS = {
  gargoyle: {
    id: 'gargoyle', name: 'Gargula', elementType: 'earth', color: '#deb887',
    pieces: { helmet: 'Elmo de Gargula', armor: 'Couraca de Gargula', accessory: 'Colar de Pedra Viva' },
    bonus2: '+14 Barreira inicial e +3 DEF',
    bonus3: 'Pele Petrificada (-18% dano recebido e reflete 20% do dano)',
  },
  phoenix: {
    id: 'phoenix', name: 'Fenix', elementType: 'fire', color: '#ff944d',
    pieces: { helmet: 'Diadema de Brasas', armor: 'Manto Incandescente', accessory: 'Colar de Cinzas' },
    bonus2: '+16% dano em habilidades e +20 HP',
    bonus3: 'Chama Viva (ataques queimam e cura 8% HP ao vencer)',
  },
  glacier: {
    id: 'glacier', name: 'Geleira', elementType: 'water', color: '#8ae8ff',
    pieces: { helmet: 'Elmo Glacial', armor: 'Cota de Gelo', accessory: 'Colar da Mare' },
    bonus2: '+16 HP Max e +18 MP Max',
    bonus3: 'Manto Gelido (reduz 15% dano e congela atacantes)',
  },
  arcane: {
    id: 'arcane', name: 'Tempestade', elementType: 'lightning', color: '#fff078',
    pieces: { helmet: 'Tiara Trovejante', armor: 'Tunica da Tempestade', accessory: 'Colar de Safira' },
    bonus2: '+22 MP Max e +5 MP por turno',
    bonus3: 'Fluxo Supremo (-2 custo de MP e +20% dano em habilidades)',
  },
  shadow: {
    id: 'shadow', name: 'Vibora', elementType: 'poison', color: '#85ff9e',
    pieces: { helmet: 'Capuz da Vibora', armor: 'Veste Venenosa', accessory: 'Colar da Peconha' },
    bonus2: '+12% Esquiva e +15 MP Max',
    bonus3: 'Vulto Ilusorio (comeca todo combate com 1 Esquiva Ilusoria)',
  },
  seraph: {
    id: 'seraph', name: 'Serafim', elementType: 'holy', color: '#fff5b8',
    pieces: { helmet: 'Coroa Radiante', armor: 'Armadura Sagrada', accessory: 'Colar da Aurora' },
    bonus2: '+22 HP Max e +8% Roubo de Vida',
    bonus3: 'Luz Protetora (purifica penalidades e +15% cura/barreira)',
  },
  skeleton: {
    id: 'skeleton', name: 'Esqueleto', elementType: 'cursed', color: '#d89eff',
    pieces: { helmet: 'Cranio Coroado', armor: 'Costelas de Osso', accessory: 'Colar Necrotico' },
    bonus2: '+10% Critico e +8% Esquiva',
    bonus3: 'Pacto Osseo (revive 1x por andar com 30% de Vida)',
  },
  gladiator: {
    id: 'gladiator', name: 'Gladiador', elementType: 'neutral', color: '#d9b589',
    pieces: { helmet: 'Elmo de Gladiador', armor: 'Couraca de Arena', accessory: 'Colar do Campeao' },
    bonus2: '+4 ATQ Fisico e +10% Critico',
    bonus3: 'Furia da Arena (+25% Penetracao de Armadura e +12% Roubo de Vida)',
  },
  sentinel: {
    id: 'sentinel', name: 'Sentinela', elementType: 'neutral', color: '#b8c4d8',
    pieces: { helmet: 'Elmo de Aco Real', armor: 'Armadura de Placas', accessory: 'Medalhao da Guarda' },
    bonus2: '+4 DEF, +4 DEFM e +18 HP Max',
    bonus3: 'Baluarte Inabalavel (+22 Barreira inicial e -14% dano recebido)',
  },
  wanderer: {
    id: 'wanderer', name: 'Andarilho', elementType: 'neutral', color: '#c9b79c',
    pieces: { helmet: 'Capuz do Andarilho', armor: 'Manto do Andarilho', accessory: 'Amuleto da Estrada' },
    bonus2: '+10% Esquiva, +15% Efeito de Pocoes e +14 MP Max',
    bonus3: 'Instinto de Sobrevivencia (+25% preservar pocao, cura 10% HP ao vencer e +4 MP/turno)',
  },
};

// 5 Familias de Armas por Classe (15 armas tematicas com attackType para o ataque basico!)
export const WEAPON_TEMPLATES = {
  warrior: [
    { name: 'Maca Atordoante', attackType: 'earth', effect: 'stun', effectLabel: 'Terra | 28% chance Stun', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), def: Math.max(1, Math.round(0.9 * p)) }) },
    { name: 'Lamina Sagrada', attackType: 'holy', effect: 'holy', effectLabel: 'Sagrado | +bonus vs Malditos', build: (p) => ({ atk: Math.max(2, Math.round(2.5 * p)), maxHp: Math.round(6 * p) }) },
    { name: 'Machado Serrilhado', attackType: 'cursed', effect: 'bleed', effectLabel: 'Maldito | Aplica Sangramento', build: (p) => ({ atk: Math.max(2, Math.round(2.6 * p)), crit: 0.05 }) },
    { name: 'Montante de Aco', attackType: 'neutral', effect: 'heavy', effectLabel: 'Neutro | Alto dano bruto', build: (p) => ({ atk: Math.max(3, Math.round(3.3 * p)) }) },
    { name: 'Lanca Perfurante', attackType: 'lightning', effect: 'pierce', effectLabel: 'Raio | Perfura 30% defesa', build: (p) => ({ atk: Math.max(2, Math.round(2.5 * p)), def: Math.max(1, Math.round(1.0 * p)) }) },
  ],
  mage: [
    { name: 'Cajado de Fogo', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ mag: Math.max(3, Math.round(2.9 * p)), maxMp: Math.round(5 * p) }) },
    { name: 'Cajado de Gelo', attackType: 'water', effect: 'chill', effectLabel: 'Agua | Aplica Congelamento', build: (p) => ({ mag: Math.max(2, Math.round(2.4 * p)), maxMp: Math.round(9 * p) }) },
    { name: 'Cajado de Raio', attackType: 'lightning', effect: 'lightning', effectLabel: 'Raio | Perfurante + Critico', build: (p) => ({ mag: Math.max(2, Math.round(2.7 * p)), crit: 0.09 }) },
    { name: 'Cajado de Terra', attackType: 'earth', effect: 'earth', effectLabel: 'Terra | +6 Barreira ao atacar', build: (p) => ({ mag: Math.max(2, Math.round(2.2 * p)), def: Math.max(1, Math.round(1.2 * p)), mdef: Math.max(1, Math.round(1.2 * p)), maxHp: Math.round(7 * p) }) },
    { name: 'Cajado Arcano Geral', attackType: 'neutral', effect: 'arcane', effectLabel: 'Neutro | +MP e +3 MP/turno', build: (p) => ({ mag: Math.max(2, Math.round(2.1 * p)), maxMp: Math.round(12 * p) }) },
  ],
  rogue: [
    { name: 'Adaga Venenosa', attackType: 'poison', effect: 'poison', effectLabel: 'Veneno | Aplica Veneno', build: (p) => ({ atk: Math.max(2, Math.round(2.3 * p)), crit: 0.04 }) },
    { name: 'Adaga da Precisao', attackType: 'lightning', effect: 'crit', effectLabel: 'Raio | Critico elevado', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), crit: Number(Math.min(0.24, 0.08 + 0.03 * p).toFixed(2)) }) },
    { name: 'Adaga das Sombras', attackType: 'cursed', effect: 'dodge', effectLabel: 'Maldito | Esquiva elevada', build: (p) => ({ atk: Math.max(2, Math.round(2.3 * p)), dodge: Number(Math.min(0.2, 0.07 + 0.03 * p).toFixed(2)) }) },
    { name: 'Adaga Pesada de Aco', attackType: 'neutral', effect: 'heavy', effectLabel: 'Neutro | Stats fisicos maiores', build: (p) => ({ atk: Math.max(3, Math.round(3.1 * p)), maxHp: Math.round(5 * p) }) },
    { name: 'Adaga Vampirica', attackType: 'cursed', effect: 'vamp', effectLabel: 'Maldito | Roubo de Vida', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), lifesteal: 0.1 }) },
  ],
  ...EXTRA_WEAPON_TEMPLATES,
};

const ARMOR_SET_KEYS = Object.keys(ARMOR_SETS);

export const STARTER_GEAR = {
  warrior: {
    weapon: { id: 'st_w', slot: 'weapon', name: 'Espada Enferrujada', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Arma inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_wa', slot: 'armor', name: 'Couraca Gasta', rarity: 0, setId: 'gargoyle', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, maxHp: 4 }, sell: 6 },
    accessory: null,
  },
  mage: {
    weapon: { id: 'st_m', slot: 'weapon', name: 'Cajado Rachado', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Cajado inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mag: 1, maxMp: 4 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_ma', slot: 'armor', name: 'Tunica Puida', rarity: 0, setId: 'arcane', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mdef: 1, maxMp: 3 }, sell: 6 },
    accessory: null,
  },
  rogue: {
    weapon: { id: 'st_r', slot: 'weapon', name: 'Adaga Cega', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Adaga inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1, crit: 0.02 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_ra', slot: 'armor', name: 'Veste Remendada', rarity: 0, setId: 'shadow', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 1, dodge: 0.02 }, sell: 6 },
    accessory: null,
  },
  ...EXTRA_STARTER_GEAR,
};

export function generateEquipment(floor, minRarity = 0, forcedSlot = null, classId = 'warrior') {
  const slot = forcedSlot || EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].id;
  let rarity = minRarity;
  const roll = Math.random() + floor * 0.05;
  if (roll > 1.08) rarity = Math.max(rarity, 3);
  else if (roll > 0.78) rarity = Math.max(rarity, 2);
  else if (roll > 0.45) rarity = Math.max(rarity, 1);
  rarity = Math.min(3, rarity);

  // Equipamentos encontrados podem vir refinados em +1 ou +2 (forja chega ate +3!)
  const upgRoll = Math.random() + (floor - 1) * 0.04 + rarity * 0.06;
  const upgradeLvl = upgRoll > 1.06 ? 2 : (upgRoll > 0.72 ? 1 : 0);

  const rInfo = EQUIP_RARITIES[rarity];
  const power = (1 + (floor - 1) * 0.4) * rInfo.mult;

  // Maioria das armas e armaduras nasce NEUTRA; poucos itens raros trazem tipagem elemental/oculta!
  const typedChance = [0.15, 0.24, 0.34, 0.48][rarity] || 0.15;

  if (slot === 'weapon') {
    const pool = WEAPON_TEMPLATES[classId] || WEAPON_TEMPLATES.warrior;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const stats = tpl.build(power);
    const keepType = tpl.attackType && tpl.attackType !== 'neutral' && Math.random() < typedChance;
    const finalType = keepType ? tpl.attackType : 'neutral';
    const rawDetail = (tpl.effectLabel || '').includes('|') ? tpl.effectLabel.split('|')[1].trim() : tpl.effectLabel;
    const finalLabel = keepType ? tpl.effectLabel : `Neutro | ${rawDetail}`;
    return {
      id: `eq_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
      slot: 'weapon',
      name: tpl.name,
      rarity,
      attackType: finalType,
      weaponEffect: tpl.effect,
      effectLabel: finalLabel,
      upgradeLvl,
      spentGold: 0,
      enchants: [],
      stats,
      sell: Math.round(rInfo.sell * (1 + (floor - 1) * 0.25 + upgradeLvl * 0.2)),
    };
  }

  const setId = ARMOR_SET_KEYS[Math.floor(Math.random() * ARMOR_SET_KEYS.length)];
  const setObj = ARMOR_SETS[setId];
  const stats = {};

  const isMagicSet = setId === 'arcane' || setId === 'seraph' || setId === 'phoenix';
  const isPhysSet = setId === 'gargoyle' || setId === 'skeleton' || setId === 'gladiator';
  if (slot === 'helmet') {
    stats.def = Math.max(1, Math.round((isPhysSet ? 1.8 : (isMagicSet ? 1.0 : 1.4)) * power));
    stats.mdef = Math.max(1, Math.round((isMagicSet ? 1.8 : (isPhysSet ? 1.0 : 1.4)) * power));
    stats.maxMp = Math.round(6 * power);
    if (rarity >= 2) stats.maxHp = Math.round(6 * power);
  } else if (slot === 'armor') {
    stats.def = Math.max(1, Math.round((isPhysSet ? 2.4 : (isMagicSet ? 1.2 : 1.8)) * power));
    stats.mdef = Math.max(1, Math.round((isMagicSet ? 2.4 : (isPhysSet ? 1.2 : 1.8)) * power));
    stats.maxHp = Math.round(11 * power);
  } else {
    stats.crit = Number(Math.min(0.16, 0.03 + 0.02 * power).toFixed(2));
    stats.dodge = Number(Math.min(0.16, 0.03 + 0.02 * power).toFixed(2));
    if (setId === 'arcane' || setId === 'glacier' || setId === 'wanderer') stats.maxMp = Math.round(10 * power);
    if (setId === 'gargoyle' || setId === 'sentinel') stats.startShield = Math.round(6 * power);
    if (setId === 'phoenix' || setId === 'seraph') stats.maxHp = Math.round(8 * power);
    if (setId === 'gladiator') stats.atk = Math.max(1, Math.round(1.2 * power));
  }

  const hasArmorType = (slot === 'helmet' || slot === 'armor') && setObj.elementType !== 'neutral' && Math.random() < typedChance;

  return {
    id: `eq_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
    slot,
    name: setObj.pieces[slot],
    rarity,
    setId,
    elementType: hasArmorType ? setObj.elementType : 'neutral',
    upgradeLvl,
    spentGold: 0,
    enchants: [],
    stats,
    sell: Math.round(rInfo.sell * (1 + (floor - 1) * 0.25 + upgradeLvl * 0.2)),
  };
}

export function formatEquipStats(stats) {
  if (!stats) return 'Sem bonus';
  const labels = {
    atk: (v) => `+${v} ATQ`,
    mag: (v) => `+${v} MAG`,
    def: (v) => `+${v} DEF`,
    mdef: (v) => `+${v} DEFM`,
    maxHp: (v) => `+${v} HP`,
    maxMp: (v) => `+${v} MP`,
    crit: (v) => `+${Math.round(v * 100)}% CRIT`,
    dodge: (v) => `+${Math.round(v * 100)}% ESQ`,
    startShield: (v) => `+${v} ESC Inicial`,
    lifesteal: (v) => `+${Math.round(v * 100)}% Roubo Vida`,
    revealAdjacent: () => 'Revela Minimapa',
  };
  return Object.entries(stats)
    .filter(([, v]) => v)
    .map(([k, v]) => (labels[k] ? labels[k](v) : `${k} +${v}`))
    .join(' | ');
}

export const ENCHANT_CRYSTALS = [
  { id: 'crys_fury', name: 'Pedra da Furia', kind: 'offensive', icon: 'crystal_red', desc: '+3 ATQ Fisico e +3 MAG.', bonus: { atk: 3, mag: 3 }, tag: 'Furia', effect: null, sell: 32 },
  { id: 'crys_might', name: 'Pedra da Forca', kind: 'offensive', icon: 'crystal_red', desc: '+5 ATQ Fisico.', bonus: { atk: 5 }, tag: 'Forca', effect: null, sell: 34 },
  { id: 'crys_wisdom', name: 'Pedra da Sabedoria', kind: 'offensive', icon: 'crystal_arcane', desc: '+5 MAG (Ataque Magico).', bonus: { mag: 5 }, tag: 'Sabedoria', effect: null, sell: 34 },
  { id: 'crys_blood', name: 'Pedra Sanguinaria', kind: 'offensive', icon: 'crystal_red', desc: '+6% Critico e aplica Sangramento.', bonus: { crit: 0.06 }, tag: 'Sanguinario', effect: 'bleed', sell: 36 },
  { id: 'crys_arcane', name: 'Pedra Arcana', kind: 'offensive', icon: 'crystal_arcane', desc: '+14 MP Max, +2 MAG e +12% dano em habilidades.', bonus: { maxMp: 14, mag: 2, skillDmgPct: 0.12 }, tag: 'Arcano', effect: null, sell: 36 },
  { id: 'crys_wall', name: 'Pedra da Muralha', kind: 'defensive', icon: 'crystal_blue', desc: '+3 DEF, +3 DEFM e +10 Barreira inicial.', bonus: { def: 3, mdef: 3, startShield: 10 }, tag: 'Muralha', effect: null, sell: 32 },
  { id: 'crys_iron', name: 'Pedra de Ferro', kind: 'defensive', icon: 'crystal_blue', desc: '+5 DEF Fisica.', bonus: { def: 5 }, tag: 'Ferro', effect: null, sell: 34 },
  { id: 'crys_ward', name: 'Pedra do Aegis', kind: 'defensive', icon: 'crystal_blue', desc: '+5 DEFM (Defesa Magica).', bonus: { mdef: 5 }, tag: 'Aegis', effect: null, sell: 34 },
  { id: 'crys_vital', name: 'Pedra Vital', kind: 'defensive', icon: 'crystal_blue', desc: '+22 HP Maximo e -6% dano recebido.', bonus: { maxHp: 22, dmgReduction: 0.06 }, tag: 'Vital', effect: null, sell: 36 },
  { id: 'crys_ghost', name: 'Pedra Espectral', kind: 'defensive', icon: 'crystal_arcane', desc: '+8% Esquiva.', bonus: { dodge: 0.08 }, tag: 'Espectral', effect: null, sell: 32 },
  { id: 'crys_vamp', name: 'Pedra da Graca', kind: 'defensive', icon: 'crystal_blue', desc: '+7% Roubo de Vida, +2 DEF e +2 DEFM.', bonus: { lifesteal: 0.07, def: 2, mdef: 2 }, tag: 'Vampirico', effect: null, sell: 38 },
];

// Poucas Pedras Raras de Imbuicao (apenas ~22% dos drops de pedra) que realmente mudam o TIPO do item!
export const TYPE_IMBUE_CRYSTALS = [
  { id: 'crys_imbue_fire', name: 'Pedra Elemental: Fogo', kind: 'offensive', icon: 'crystal_red', desc: 'RARA: muda o tipo da Arma/Armadura para FOGO + +2 ATQ/MAG e Queimadura.', bonus: { atk: 2, mag: 2 }, tag: 'Tipo: Fogo', effect: 'burn', setType: 'fire', sell: 46 },
  { id: 'crys_imbue_water', name: 'Pedra Elemental: Agua', kind: 'defensive', icon: 'crystal_blue', desc: 'RARA: muda o tipo da Arma/Armadura para AGUA + +14 MP Max e +2 DEFM.', bonus: { maxMp: 14, mdef: 2 }, tag: 'Tipo: Agua', effect: null, setType: 'water', sell: 46 },
  { id: 'crys_imbue_holy', name: 'Pedra Oculta: Sagrado', kind: 'defensive', icon: 'crystal_blue', desc: 'RARA: muda o tipo da Arma/Armadura para SAGRADO + +6% Roubo de Vida.', bonus: { lifesteal: 0.06 }, tag: 'Tipo: Sagrado', effect: 'holy', setType: 'holy', sell: 48 },
  { id: 'crys_imbue_poison', name: 'Pedra Oculta: Veneno', kind: 'offensive', icon: 'crystal_arcane', desc: 'RARA: muda o tipo da Arma/Armadura para VENENO + aplica Veneno.', bonus: { crit: 0.04 }, tag: 'Tipo: Veneno', effect: 'poison', setType: 'poison', sell: 46 },
];

export function rollRandomCrystal() {
  const pool = Math.random() < 0.22 ? TYPE_IMBUE_CRYSTALS : ENCHANT_CRYSTALS;
  const base = pool[Math.floor(Math.random() * pool.length)];
  return { ...base, uid: `cry_${Date.now()}_${Math.floor(Math.random() * 9999)}`, itemKind: 'crystal' };
}

export function getEquipIconKey(item) {
  if (!item) return 'item_armor';
  if (item.slot === 'weapon') {
    const n = (item.name || '').toLowerCase();
    if (n.includes('alambique') || n.includes('frasco')) return 'item_pot_poison';
    if (n.includes('cajado') || n.includes('varinha') || n.includes('galho') || n.includes('totem') || n.includes('cetro') || n.includes('grimorio') || n.includes('orbe') || n.includes('regua')) return 'item_staff';
    if (n.includes('adaga') || n.includes('arco') || n.includes('besta') || n.includes('lanca') || n.includes('forcado') || n.includes('pistola')) return 'item_dagger';
    if (n.includes('maca') || n.includes('machado') || n.includes('martelo') || n.includes('frigideira') || n.includes('chave') || n.includes('foice') || n.includes('incensario') || n.includes('canhao')) return 'item_mace';
    return 'item_sword';
  }
  if (item.slot === 'helmet') {
    return (item.setId === 'shadow' || item.setId === 'arcane' || item.setId === 'wanderer') ? 'item_hood' : 'item_helm';
  }
  if (item.slot === 'armor') {
    return (item.setId === 'arcane' || item.setId === 'phoenix' || item.setId === 'shadow' || item.setId === 'wanderer') ? 'item_robe' : 'item_armor';
  }
  return item.setId === 'skeleton' ? 'item_skull_neck' : 'item_amulet';
}

export const RIDDLES = [
  { q: 'Tenho cidades, mas nao tenho casas. Tenho rios, mas nao tenho agua. O que sou?', options: ['Um Mapa', 'Uma Ampulheta', 'Um Espelho'], answer: 0 },
  { q: 'Quanto mais voce tira de mim, maior eu fico. O que sou?', options: ['Uma Divida', 'Um Buraco', 'Uma Sombra'], answer: 1 },
  { q: 'Nao tenho boca, mas falo. Nao tenho ouvidos, mas ouco. Vivo nas cavernas. Quem sou?', options: ['O Vento', 'O Eco', 'O Fantasma'], answer: 1 },
  { q: 'Se me alimentar, eu vivo. Se me der agua, eu morro. O que sou?', options: ['O Fogo', 'A Ferrugem', 'A Pedra'], answer: 0 },
  { q: 'Quebro apenas quando voce pronuncia meu nome. O que sou?', options: ['O Vidro', 'O Silencio', 'O Gelo'], answer: 1 },
  { q: 'Sempre estou a sua frente, mas voce nunca consegue me ver. O que sou?', options: ['O Futuro', 'O Horizonte', 'O Escuro'], answer: 0 },
  { q: 'No RPG de mesa, qual dado decide acertos criticos e falhas criticas?', options: ['D6', 'D12', 'D20'], answer: 2 },
  { q: 'Corro sem pernas, caio sem me machucar e jamais volto para tras. O que sou?', options: ['Um Rio', 'O Tempo', 'Uma Flecha'], answer: 0 },
];

export const TRAPS = [
  { name: 'Espinhos Retrateis', desc: 'O chao range e placas de pressao afundam sob seus pes!' },
  { name: 'Nevoa Venenosa', desc: 'Fendas na parede expelem um gas verde sufocante!' },
  { name: 'Lamina Pendular', desc: 'Uma foice de aco corta o corredor em ritmo mortal!' },
  { name: 'Runa Explosiva', desc: 'Um selo arcano brilha no ladrilho central prestes a detonar!' },
];

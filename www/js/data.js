// Dados completos V7:
// - Sistema de 2 conjuntos de tipos (Elemental: Agua > Fogo > Terra > Raio > Agua | Oculto: Veneno > Sagrado > Maldito > Veneno) + Neutro
// - Tipagem dupla (1 ou 2 tipos) para monstros e para o jogador (Capacete + Armadura), e tipo do ataque basico pela Arma
// - Habilidades com modo de alvo: single (1 alvo), multi2 (ate 2 alvos), all (todos), self (proprio/evocacao)
// - Tooltips de todos os status de combate (ESC, VEN, SANG, QUEIM, GELO, STUN, ILUS, EVOC, FURIA)
// - 3 Classes Base com arvore Nv.0 a Nv.20, 15 Armas Tematicas e 7 Conjuntos de Armadura (1 por tipo)

import { EXTRA_HERO_CLASSES, EXTRA_WEAPON_TEMPLATES, EXTRA_STARTER_GEAR } from './classes_extra.js?v=143';

export const FLOOR_THEMES = [
  { name: 'Catacumbas de Pedra', biomeKey: 'biome_stone', banner: 'banner_red', wall: '#202230', floor: '#2a2d3d', floorDark: '#161824', floorAccent: '#34384c', platform: '#3c4057', trim: '#707894' },
  { name: 'Tumba do Deserto', biomeKey: 'biome_desert', banner: 'banner_blue', wall: '#382a1e', floor: '#4a3826', floorDark: '#241b12', floorAccent: '#5c4630', platform: '#695035', trim: '#c9a059' },
  { name: 'Templo da Selva', biomeKey: 'biome_jungle', banner: 'banner_red', wall: '#192920', floor: '#24382c', floorDark: '#101c15', floorAccent: '#2e4738', platform: '#365442', trim: '#6b9468' },
  { name: 'Forja Infernal', biomeKey: 'biome_lava', banner: 'banner_purple', wall: '#2b1318', floor: '#38191e', floorDark: '#1a0a0d', floorAccent: '#4a2126', platform: '#59262b', trim: '#d96b2b' },
  { name: 'Esgotos Subterraneos', biomeKey: 'biome_sewers', banner: 'banner_blue', wall: '#182422', floor: '#20302d', floorDark: '#0f1816', floorAccent: '#29403b', platform: '#324d47', trim: '#61997c' },
  { name: 'Cripta Congelada', biomeKey: 'biome_frozen_crypt', banner: 'banner_blue', wall: '#182638', floor: '#20344d', floorDark: '#0e1926', floorAccent: '#2a4361', platform: '#345275', trim: '#82d0f5' },
  { name: 'Floresta de Cogumelos', biomeKey: 'biome_mushroom_forest', banner: 'banner_purple', wall: '#231830', floor: '#312142', floorDark: '#150d1f', floorAccent: '#3f2b54', platform: '#4c3466', trim: '#b478e8' },
  { name: 'Mina de Cristais', biomeKey: 'biome_crystal_mine', banner: 'banner_blue', wall: '#191f36', floor: '#232b4a', floorDark: '#0f1324', floorAccent: '#2e3861', platform: '#384575', trim: '#70c5ff' },
  { name: 'Cemiterio Maldito', biomeKey: 'biome_cemetery', banner: 'banner_purple', wall: '#1d1c26', floor: '#282633', floorDark: '#111017', floorAccent: '#343242', platform: '#3e3c4f', trim: '#9288b5' },
  { name: 'Biblioteca Arcana', biomeKey: 'biome_arcane_library', banner: 'banner_blue', wall: '#281d2e', floor: '#382940', floorDark: '#18101c', floorAccent: '#473452', platform: '#543e61', trim: '#d9a857' },
  { name: 'Templo Submerso', biomeKey: 'biome_sunken_temple', banner: 'banner_blue', wall: '#12262e', floor: '#193540', floorDark: '#0a171c', floorAccent: '#214552', platform: '#295463', trim: '#56c7c7' },
  { name: 'Torre do Relogio', biomeKey: 'biome_clock_tower', banner: 'banner_red', wall: '#29211c', floor: '#382d26', floorDark: '#17120f', floorAccent: '#473930', platform: '#57463a', trim: '#d6a456' },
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
    desc: 'Absorve dano direto antes de reduzir a Vida (HP). Barreira nao utilizada se deteriora ao fim de cada turno, perdendo 50% + 5.',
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
    desc: 'Reduz 26% da Defesa Fisica (DEF) e Defesa Magica (DEFM) e causa dano corrosivo continuo.',
  },
  charge: {
    title: 'Carregando Ritual Regenerativo',
    desc: 'Este Chefe prepara por 2 turnos uma magia vital que causa dano e restaura parte moderada da Vida. Atordoe para interromper!',
  },
  ultReady: {
    title: 'Ultimate Carregada (10/10)',
    desc: 'Toque diretamente no Heroi na arena (ou no botao Ultimate) para liberar! Sem custo de MP.',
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
    stats: { hp: 78, mp: 42, atk: 11, mag: 5, def: 4, mdef: 3, crit: 0.09, dodge: 0.06 },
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
      mpGain: 4,
      desc: 'Golpe confiavel sem custo de mana que recupera 4 MP. Usa o tipo da Arma.',
    },
    baseDefenseSkill: {
      id: 'w_def0',
      name: 'Levantar Escudo',
      mp: 5,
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
              id: 'w_a1', name: 'Estocada Veloz', mp: 10, type: 'attack', category: 'physical',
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
              id: 'w_a5', name: 'Danca das Laminas', mp: 18, cd: 1, type: 'multi', category: 'physical',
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
              id: 'w_b1', name: 'Golpe de Escudo', mp: 11, type: 'attack_shield', category: 'defense',
              attackType: 'earth', targetMode: 'multi2',
              mult: 1.18, defScaling: 0.45, shieldBase: 16, desc: 'Onda de escudo de Terra em ate 2 alvos (escala com DEF) e gera Barreira.',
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
            summary: 'Ativa (Terra, 1 Alvo): cria barreira forte, recupera Vida e golpeia c/ escudo (escala c/ DEF).',
            skill: {
              id: 'w_b5', name: 'Postura Inabalavel', mp: 18, cd: 2, type: 'shield_heal', category: 'defense',
              attackType: 'earth', targetMode: 'single', mult: 1.24, defScaling: 0.65,
              shieldBase: 24, healBase: 18, desc: 'Gera barreira, cura ferimentos e golpeia c/ escudo. Recarga: 2t.',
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
            summary: 'Estrela: +24 Barreira inicial, +4 DEF e converte 45% da sua DEF em ATQ!',
            passiveBonus: { def: 4, startShield: 24 },
            flag: 'w_def_to_atk',
          },
        },
      },
    },
    prestiges: {
      paladin: {
        id: 'paladin',
        name: 'Paladino',
        sprite: 'paladin',
        tag: 'Ramos: Penitencia (Cura/Buffs) ou Expurgo (Dano Sagrado/Debuffs)',
        desc: 'Campeao sagrado que escolhe entre autossustentacao divina inabalavel ou castigo luminoso contra os inimigos.',
        passiveName: 'Aura Consagrada',
        passiveDesc: '+24 HP Max, +3 DEF, +2 DEFM, +18% Perfuracao e +24% dano contra Malignos.',
        passiveBonus: { maxHp: 24, def: 3, mdef: 2, armorPierce: 0.18, holyVsEvil: 0.24 },
        branches: {
          A: {
            id: 'A',
            name: 'Penitencia',
            tag: 'Cura, Barreiras e Buffs',
            desc: 'Focado em curas constantes, purificacao e fortalecimento proprio.',
            nodes: {
              11: {
                name: 'Martelo da Penitencia',
                kind: 'active_passive',
                summary: 'Ativa (Sagrado, 1 Alvo, Recarga 1t: dano c/ DEF + Cura + Purifica) + Passiva (+18% cura).',
                passiveBonus: { healPower: 0.18 },
                skill: {
                  id: 'pal_a11',
                  name: 'Martelo da Penitencia',
                  mp: 18,
                  cd: 1,
                  type: 'holy_cleanse',
                  category: 'physical',
                  attackType: 'holy',
                  targetMode: 'single',
                  mult: 1.55,
                  defScaling: 0.55,
                  healBase: 22,
                  holy: true,
                  cleanse: true,
                  desc: 'Golpe Sagrado (escala c/ DEF) que cura Vida e purifica penalidades. Recarga: 1t.',
                },
              },
              13: {
                name: 'Voto de Pureza',
                kind: 'passive',
                summary: 'Habilidades sagradas ou de cura restauram +4 MP, geram +10 Barreira e +10% Roubo de Vida.',
                passiveBonus: { lifesteal: 0.1 },
                flag: 'paladin_grace',
              },
              15: {
                name: 'Egide de Luz',
                kind: 'active',
                summary: 'Ativa (Sagrado, TODOS, Recarga 2t): cura 28% HP, +26 ESC, purifica, +25% ATQ e onda Sagrada c/ DEF!',
                skill: {
                  id: 'pal_a15',
                  name: 'Egide de Luz',
                  mp: 20,
                  cd: 2,
                  type: 'paladin_aegis',
                  category: 'defense',
                  attackType: 'holy',
                  targetMode: 'all',
                  mult: 1.28,
                  defScaling: 0.7,
                  holy: true,
                  shieldBase: 26,
                  healPct: 0.28,
                  cleanse: true,
                  desc: 'Cura 28% HP, +26 Barreira, purifica, +25% ATQ e irradia luz Sagrada em TODOS. Recarga: 2t.',
                },
              },
              17: {
                name: 'Fe Inabalavel',
                kind: 'passive',
                summary: '+26 HP Maximo, +4 DEF e reduz 12% de todo dano recebido.',
                passiveBonus: { maxHp: 26, def: 4, dmgReduction: 0.12 },
              },
              19: {
                name: 'Martir Imortal',
                kind: 'capstone',
                summary: 'Estrela: +25% poder de cura/barreira e sobrevive 1x por combate a golpe fatal com 25% HP!',
                passiveBonus: { healPower: 0.25, maxHp: 20 },
                flag: 'pal_martyr_save',
              },
            },
          },
          B: {
            id: 'B',
            name: 'Expurgo',
            tag: 'Dano Sagrado e Debuffs',
            desc: 'Julga os inimigos com golpes Sagrados perfurantes, queimadura solar e enfraquecimento.',
            nodes: {
              11: {
                name: 'Veredito Solar',
                kind: 'active_passive',
                summary: 'Ativa (Sagrado, 2 Alvos, Recarga 1t: perfura + Queima + Gelo) + Passiva (+3 ATQ).',
                passiveBonus: { atk: 3 },
                skill: {
                  id: 'pal_b11',
                  name: 'Veredito Solar',
                  mp: 19,
                  cd: 1,
                  type: 'holy_purge',
                  category: 'physical',
                  attackType: 'holy',
                  targetMode: 'multi2',
                  mult: 1.5,
                  defScaling: 0.45,
                  pierceBonus: 0.25,
                  holy: true,
                  desc: 'Onda Sagrada em ate 2 alvos que aplica Queimadura e reduz o ataque inimigo (Gelo). Recarga: 1t.',
                },
              },
              13: {
                name: 'Lamina Santificada',
                kind: 'passive',
                summary: 'Todos os seus ataques viram tipo Sagrado, ignoram 26% da defesa e +25% dano vs Malditos.',
                passiveBonus: { armorPierce: 0.26, holyVsEvil: 0.25 },
                flag: 'pal_holy_strikes',
              },
              15: {
                name: 'Correntes do Juizo',
                kind: 'active',
                summary: 'Ativa (Sagrado, TODOS, Recarga 2t): quebra 38% da defesa (Acido) de TODOS com chance de Stun.',
                skill: {
                  id: 'pal_b15',
                  name: 'Correntes do Juizo',
                  mp: 22,
                  cd: 2,
                  type: 'heavy_stun',
                  category: 'physical',
                  attackType: 'holy',
                  targetMode: 'all',
                  mult: 1.38,
                  defScaling: 0.4,
                  stunChance: 0.42,
                  applyAcid: 3,
                  holy: true,
                  desc: 'Julga TODOS aplicando Exposicao (-38% DEF/DEFM) e chance de Stun. Recarga: 2t.',
                },
              },
              17: {
                name: 'Zelo Purificador',
                kind: 'passive',
                summary: '+18% dano em habilidades e +20% dano contra inimigos com penalidades.',
                passiveBonus: { skillDmgPct: 0.18, comboBonus: 0.2 },
              },
              19: {
                name: 'Avatar do Expurgo',
                kind: 'capstone',
                summary: 'Estrela: +5 ATQ, +12% Critico e todos os golpes Sagrados incendeiam o alvo!',
                passiveBonus: { atk: 5, crit: 0.12 },
                flag: 'pal_holy_burn',
              },
            },
          },
        },
        ultimate: {
          name: 'Julgamento Celestial',
          summary: 'ULTIMATE (Sagrado, TODOS): pilar sagrado perfurante em TODOS, purifica tudo e cura 38% HP.',
          ultimate: {
            id: 'p_ult',
            name: 'Julgamento Celestial',
            mp: 0,
            cooldown: 10,
            type: 'paladin_ult',
            category: 'physical',
            attackType: 'holy',
            targetMode: 'all',
            mult: 2.65,
            defScaling: 0.65,
            holy: true,
            cleanse: true,
            desc: 'Dano Sagrado em TODOS os inimigos, purifica penalidades e cura 38% HP.',
          },
        },
      },
      mercenary: {
        id: 'mercenary',
        name: 'Mercenario',
        sprite: 'mercenary',
        tag: 'Ramos: Oportunista (Critico/Veneno/Sangra) ou Vingativo (Esquiva/Contra-Ataque)',
        desc: 'Combatente letal que explora feridas abertas com toxinas ou pune cada ataque inimigo com esquiva e riposta.',
        passiveName: 'Instinto Mercenario',
        passiveDesc: '+5 ATQ, +12% dano em habilidades e ataques ignoram 26% da defesa inimiga.',
        passiveBonus: { atk: 5, armorPierce: 0.26, skillDmgPct: 0.12 },
        branches: {
          A: {
            id: 'A',
            name: 'Oportunista',
            tag: 'Critico, Veneno e Sangramento',
            desc: 'Maximiza ataque e dano critico rasgando alvos com Veneno e Sangramento.',
            nodes: {
              11: {
                name: 'Corte Perfurante',
                kind: 'active_passive',
                summary: 'Ativa (1 Alvo, Recarga 1t: 100% perfurante + Sangra + bonus se ferido) + Passiva (+3 ATQ).',
                passiveBonus: { atk: 3 },
                skill: {
                  id: 'mc_a11',
                  name: 'Corte Perfurante',
                  mp: 19,
                  cd: 1,
                  type: 'pierce_bleed',
                  category: 'physical',
                  attackType: 'weapon',
                  targetMode: 'single',
                  mult: 1.65,
                  applyBleed: 3,
                  desc: 'Ignora 100% da defesa, aplica Sangramento e causa +35% dano se ja sangrar. Recarga: 1t.',
                },
              },
              13: {
                name: 'Lamina Envenenada',
                kind: 'passive',
                summary: 'Golpes fisicos aplicam Sangramento + Veneno (2t) e ganham +18% Critico em alvos feridos.',
                flag: 'merc_serrated_poison',
              },
              15: {
                name: 'Golpe Sujo',
                kind: 'active',
                summary: 'Ativa (Veneno, 2 Alvos, Recarga 1t): 2 cortes toxicos com alta chance critica.',
                skill: {
                  id: 'mc_a15',
                  name: 'Golpe Sujo',
                  mp: 20,
                  cd: 1,
                  type: 'multi',
                  category: 'physical',
                  attackType: 'poison',
                  targetMode: 'multi2',
                  hits: 2,
                  mult: 0.96,
                  bonusCrit: 0.2,
                  applyBleed: 2,
                  desc: 'Duplo corte de Veneno e Sangramento com +20% Critico. Recarga: 1t.',
                },
              },
              17: {
                name: 'Hemorragia Toxica',
                kind: 'passive',
                summary: '+50% dano de Sangramento/Veneno e +0.30x multiplicador de dano Critico.',
                passiveBonus: { bleedPower: 0.5, poisonPower: 0.5, critMultBonus: 0.3 },
              },
              19: {
                name: 'Carniceiro Implacavel',
                kind: 'capstone',
                summary: 'Estrela: +6 ATQ, +12% Critico e +20% Perfuracao de Armadura.',
                passiveBonus: { atk: 6, crit: 0.12, armorPierce: 0.2 },
              },
            },
          },
          B: {
            id: 'B',
            name: 'Vingativo',
            tag: 'Esquiva e Contra-Ataques',
            desc: 'Eleva a esquiva e estabelece contra-ataques punitivos sempre que tentam atingi-lo.',
            nodes: {
              11: {
                name: 'Postura de Riposta',
                kind: 'active_passive',
                summary: 'Ativa (1 Alvo, Recarga 1t: ataca + +30% Esquiva e Riposta 1t) + Passiva (+8% Esquiva).',
                passiveBonus: { dodge: 0.08 },
                skill: {
                  id: 'mc_b11',
                  name: 'Postura de Riposta',
                  mp: 17,
                  cd: 1,
                  type: 'merc_riposte',
                  category: 'physical',
                  attackType: 'weapon',
                  targetMode: 'single',
                  mult: 1.42,
                  dodgeBonus: 0.3,
                  desc: 'Golpeia o alvo e prepara Riposta (+30% Esquiva e contra-ataque pesado por 1t). Recarga: 1t.',
                },
              },
              13: {
                name: 'Troco Letal',
                kind: 'passive',
                summary: 'Ao esquivar OU sofrer golpe direto, contra-ataca o agressor com 95% ATQ perfurante!',
                passiveBonus: { dodge: 0.06 },
                flag: 'merc_vengeful_counter',
              },
              15: {
                name: 'Corte Fantasma',
                kind: 'active',
                summary: 'Ativa (Arma, TODOS, Recarga 1t): rasga todos os inimigos e concede +20% Esquiva + Furia.',
                skill: {
                  id: 'mc_b15',
                  name: 'Corte Fantasma',
                  mp: 21,
                  cd: 1,
                  type: 'dodge_strike',
                  category: 'physical',
                  attackType: 'weapon',
                  targetMode: 'all',
                  mult: 1.32,
                  dodgeBonus: 0.2,
                  pierceBonus: 0.25,
                  desc: 'Corte veloz em TODOS que concede +20% Esquiva neste turno. Recarga: 1t.',
                },
              },
              17: {
                name: 'Passo Indomavel',
                kind: 'passive',
                summary: '+10% Esquiva, -12% dano recebido e esquivar restaura +4 MP (1x/turno).',
                passiveBonus: { dodge: 0.1, dmgReduction: 0.12 },
                flag: 'tr_illusion_counter',
              },
              19: {
                name: 'Vendeta Sangrenta',
                kind: 'capstone',
                summary: 'Estrela: +10% Esquiva, +10% Roubo de Vida e contra-ataques causam +35% dano e Sangramento!',
                passiveBonus: { dodge: 0.1, lifesteal: 0.1, atk: 4 },
                flag: 'bb_counter_bleed_heal',
              },
            },
          },
        },
        ultimate: {
          name: 'Execucao Sanguinaria',
          summary: 'ULTIMATE (TODOS): tempestade dupla perfurante que detona Sangramento e Veneno de todos!',
          ultimate: {
            id: 'm_ult',
            name: 'Execucao Sanguinaria',
            mp: 0,
            cooldown: 10,
            type: 'merc_ult',
            category: 'physical',
            attackType: 'weapon',
            targetMode: 'all',
            hits: 2,
            mult: 1.48,
            desc: 'Ataques perfurantes em TODOS que explodem Sangramento acumulado.',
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
    stats: { hp: 64, mp: 60, atk: 5, mag: 11, def: 3, mdef: 4, crit: 0.11, dodge: 0.06 },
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
      mpGain: 6,
      desc: 'Disparo basico que restaura 6 MP. Usa o tipo do Cajado equipado.',
    },
    baseDefenseSkill: {
      id: 'mg_def0',
      name: 'Barreira Arcana',
      mp: 6,
      type: 'starter_defend',
      category: 'defense',
      attackType: 'water',
      targetMode: 'self',
      shieldBase: 14,
      guardPct: 0.25,
      mpGain: 4,
      isStarterDefense: true,
      desc: 'Defesa inicial: +14 Barreira, +4 MP e reduz 25% do dano recebido neste turno.',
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
            summary: 'Ativa Bola de Fogo (Fogo, 2 Alvos + Queima) + Passiva (+3 MAG, +10 HP).',
            passiveBonus: { mag: 3, maxHp: 10 },
            skill: {
              id: 'mg_a1', name: 'Bola de Fogo', mp: 15, type: 'burn', category: 'magic',
              element: 'fire', attackType: 'fire', targetMode: 'multi2',
              mult: 1.30, desc: 'Explosao de Fogo em ate 2 inimigos com Queimadura por 3 turnos.',
            },
          },
          3: { name: 'Chama Intensa', kind: 'passive', summary: 'Queimadura causa +45% dano e +8% Critico magico.', passiveBonus: { burnPower: 0.45, crit: 0.08 } },
          5: {
            name: 'Relampago',
            kind: 'active',
            summary: 'Ativa (Raio, TODOS): cadeia eletrica perfurante em todos os oponentes.',
            skill: {
              id: 'mg_a5', name: 'Relampago', mp: 22, cd: 1, type: 'pierce', category: 'magic',
              element: 'lightning', attackType: 'lightning', targetMode: 'all',
              mult: 1.28, bonusCrit: 0.18, desc: 'Descarga de Raio em TODOS os inimigos. Recarga: 1t.',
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
            summary: 'Ativa Lanca de Gelo (Agua, 1 Alvo + Congela) + Passiva (+18 HP, +3 DEF, +2 MAG).',
            passiveBonus: { maxHp: 18, def: 3, mag: 2 },
            skill: {
              id: 'mg_b1', name: 'Lanca de Gelo', mp: 13, type: 'chill', category: 'magic',
              element: 'water', attackType: 'water', targetMode: 'single',
              mult: 1.42, desc: 'Dano de Agua que reduz o ataque do alvo por 2 turnos.',
            },
          },
          3: { name: 'Armadura de Rocha', kind: 'passive', summary: '+15% dano magico e ganha +12 Barreira ao lancar magia de Agua ou Terra.', passiveBonus: { skillDmgPct: 0.15 }, flag: 'mg_rock_shield' },
          5: {
            name: 'Prisao de Pedra',
            kind: 'active',
            summary: 'Ativa (Terra, 2 Alvos + Evoca Elemental): esmaga ate 2 alvos com Stun e evoca Golem.',
            skill: {
              id: 'mg_b5', name: 'Prisao de Pedra', mp: 21, cd: 1, type: 'heavy_stun', category: 'magic',
              element: 'earth', attackType: 'earth', targetMode: 'multi2',
              mult: 1.36, stunChance: 0.55, pierceBonus: 0.25, summonsElemental: true,
              desc: 'Rochas perfurantes em ate 2 alvos com chance de Stun e evoca Golem de Terra. Recarga: 1t.',
            },
          },
          7: { name: 'Dominio Glacial', kind: 'passive', summary: 'Inimigos congelados ou atordoados sofrem +25% de dano.', flag: 'mg_control_amp' },
          9: { name: 'Muralha Telurica', kind: 'capstone', summary: 'Estrela: +20 MP Max, +4 DEF, -1 custo MP e soma 45% da DEFM ao seu MAG!', passiveBonus: { maxMp: 20, def: 4, mpDiscount: 1 }, flag: 'mg_defm_to_mag' },
        },
      },
    },
    prestiges: {
      archmage: {
        id: 'archmage',
        name: 'Arquimago',
        sprite: 'archmage',
        tag: 'Ramos: Explosao (Dano Elemental + Efeitos) ou Protecao (Escudos Elementais)',
        desc: 'Mestre supremo da magia que escolhe entre devastacao elemental cataclismica ou escudos elementais intransponiveis.',
        passiveName: 'Erudicao Arcana',
        passiveDesc: '+20 MP Maximo, +3 MAG e +12% dano magico.',
        passiveBonus: { maxMp: 20, mag: 3, skillDmgPct: 0.12 },
        branches: {
          A: {
            id: 'A',
            name: 'Explosao',
            tag: 'Danos Elementais e Efeitos Extras',
            desc: 'Amplia o dano elemental e adiciona efeitos secundarios destrutivos em todas as magias.',
            nodes: {
              11: {
                name: 'Explosao Estelar',
                kind: 'active_passive',
                summary: 'Ativa (Neutro, TODOS, Recarga 2t: 100% perfurante + Queima) + Passiva (+3 MAG).',
                passiveBonus: { mag: 3 },
                skill: {
                  id: 'am_a11',
                  name: 'Explosao Estelar',
                  mp: 25,
                  cd: 2,
                  type: 'pierce',
                  category: 'magic',
                  attackType: 'neutral',
                  targetMode: 'all',
                  mult: 1.62,
                  desc: 'Energia arcana pura em TODOS ignorando 100% da DEFM. Recarga: 2t.',
                },
              },
              13: {
                name: 'Catalisador Elemental',
                kind: 'passive',
                summary: 'Magias ofensivas ignoram 30% DEFM e aplicam Queimadura ou Congelamento adicional.',
                passiveBonus: { armorPierce: 0.3 },
                flag: 'am_elem_catalyst',
              },
              15: {
                name: 'Convergencia Tripla',
                kind: 'active',
                summary: 'Ativa (Raio, 2 Alvos, Recarga 1t): 3 descargas elementais com alta chance de Critico.',
                skill: {
                  id: 'am_a15',
                  name: 'Convergencia Tripla',
                  mp: 22,
                  cd: 1,
                  type: 'multi',
                  category: 'magic',
                  attackType: 'lightning',
                  targetMode: 'multi2',
                  hits: 3,
                  mult: 0.72,
                  bonusCrit: 0.18,
                  desc: 'Dispara 3 raios elementais concentrados em ate 2 alvos. Recarga: 1t.',
                },
              },
              17: {
                name: 'Ressonancia Explosiva',
                kind: 'passive',
                summary: 'A cada 2 magias no combate, a proxima causa +32% dano e +10% Critico.',
                passiveBonus: { crit: 0.1 },
                flag: 'am_resonance',
              },
              19: {
                name: 'Singularidade',
                kind: 'capstone',
                summary: 'Estrela: +5 MAG, +18% dano em todas as magias e reduz custo de MP em 1.',
                passiveBonus: { mag: 5, skillDmgPct: 0.18, mpDiscount: 1 },
              },
            },
          },
          B: {
            id: 'B',
            name: 'Protecao',
            tag: 'Escudos Elementais Poderosos',
            desc: 'Tece barreiras elementais massivas que protegem, refletem golpes e fortalecem suas magias.',
            nodes: {
              11: {
                name: 'Manto Prismatico',
                kind: 'active_passive',
                summary: 'Ativa (Agua, 2 Alvos, Recarga 1t: dano + +28 Barreira) + Passiva (+18 HP Max).',
                passiveBonus: { maxHp: 18 },
                skill: {
                  id: 'am_b11',
                  name: 'Manto Prismatico',
                  mp: 18,
                  cd: 1,
                  type: 'attack_shield',
                  category: 'magic',
                  attackType: 'water',
                  targetMode: 'multi2',
                  mult: 1.35,
                  shieldBase: 28,
                  desc: 'Onda elemental em ate 2 alvos que ergue +28 Barreira protetora. Recarga: 1t.',
                },
              },
              13: {
                name: 'Egide dos Elementos',
                kind: 'passive',
                summary: 'Comeca toda luta com +24 Barreira; lancar qualquer magia gera +12 Barreira.',
                passiveBonus: { startShield: 24 },
                flag: 'am_mana_ward',
              },
              15: {
                name: 'Supernova de Cristal',
                kind: 'active',
                summary: 'Ativa (Terra, TODOS, Recarga 1t): ganha +24 Barreira e explode 35% da sua Barreira em TODOS!',
                skill: {
                  id: 'am_b15',
                  name: 'Supernova de Cristal',
                  mp: 22,
                  cd: 1,
                  type: 'priest_dome',
                  category: 'magic',
                  attackType: 'earth',
                  targetMode: 'all',
                  mult: 1.32,
                  shieldBase: 24,
                  healBase: 12,
                  pierceBonus: 0.25,
                  desc: 'Ergue +24 Barreira, regenera 12 HP e detona sua Barreira em TODOS os inimigos. Recarga: 1t.',
                },
              },
              17: {
                name: 'Reator Arcano',
                kind: 'passive',
                summary: '+24 MP Max, +3 MP por turno e +25% forca em todas as Barreiras geradas.',
                passiveBonus: { maxMp: 24, turnMpRegen: 3, healPower: 0.25 },
              },
              19: {
                name: 'Fortaleza Astral',
                kind: 'capstone',
                summary: 'Estrela: +4 DEF, +5 DEFM, -14% dano recebido e 25% da sua Barreira atual soma ao seu MAG!',
                passiveBonus: { def: 4, mdef: 5, dmgReduction: 0.14 },
                flag: 'am_shield_to_mag',
              },
            },
          },
        },
        ultimate: {
          name: 'Cataclismo Meteorico',
          summary: 'ULTIMATE (Fogo, TODOS): chuva de meteoros em todos os inimigos ignorando DEFM com Queimadura.',
          ultimate: {
            id: 'am_ult',
            name: 'Cataclismo Meteorico',
            mp: 0,
            cooldown: 10,
            type: 'archmage_ult',
            category: 'magic',
            attackType: 'fire',
            targetMode: 'all',
            mult: 2.65,
            desc: 'Dano de Fogo extremo em TODOS os inimigos, ignora DEFM e incendeia.',
          },
        },
      },
      evoker: {
        id: 'evoker',
        name: 'Evocador',
        sprite: 'evoker',
        tag: 'Ramos: Ampliar (Todos os Tipos/Duplo Tipo) ou Especializar (Elementais Fortes)',
        desc: 'Domina evocacoes vivas: amplia o repertorio para todos os tipos ocultos e duplos ou fortalece os elementais base.',
        passiveName: 'Vinculo Elemental',
        passiveDesc: 'Sem trava de invocacao repetida; magias c/ MP invocam Elemental (+25% HP/+18% ATQ Evoc. e +16% Perfuracao).',
        passiveBonus: { maxHp: 22, maxMp: 18, summonHpPct: 0.25, summonPower: 0.18, armorPierce: 0.16 },
        flag: 'ev_spell_summon',
        branches: {
          A: {
            id: 'A',
            name: 'Ampliar',
            tag: 'Todos os Tipos e Multi-Tipos',
            desc: 'Cria invocacoes variadas com acesso a Sagrado, Maldito, Veneno e combinacoes de multiplos tipos.',
            nodes: {
              11: {
                name: 'Evocar Quimera Oculta',
                kind: 'active_passive',
                summary: 'Ativa (Maldito, 2 Alvos, Recarga 1t: ataca + evoca Elemental Oculto duplo tipo) + Passiva (+3 MAG).',
                passiveBonus: { mag: 3 },
                skill: {
                  id: 'ev_a11',
                  name: 'Evocar Quimera Oculta',
                  mp: 18,
                  cd: 1,
                  type: 'evoker_occult_summon',
                  category: 'magic',
                  attackType: 'cursed',
                  targetMode: 'multi2',
                  mult: 1.32,
                  desc: 'Golpeia ate 2 alvos e evoca Elemental de dupla tipagem (Maldito/Fogo, Sagrado/Raio ou Veneno/Agua). Recarga: 1t.',
                },
              },
              13: {
                name: 'Prisma dos Sete Reinos',
                kind: 'passive',
                summary: 'Evocacoes usam o melhor tipo secundario contra o alvo (+25% dano) e aplicam penalidades ao atacar.',
                passiveBonus: { summonPower: 0.22 },
                flag: 'ev_prismatic_summons',
              },
              15: {
                name: 'Convergencia Planar',
                kind: 'active',
                summary: 'Ativa (Sagrado, TODOS, Recarga 2t): pulso prismatico em TODOS + evoca Elemental Serafim (Sagrado/Raio).',
                skill: {
                  id: 'ev_a15',
                  name: 'Convergencia Planar',
                  mp: 23,
                  cd: 2,
                  type: 'evoker_planar_pulse',
                  category: 'magic',
                  attackType: 'holy',
                  targetMode: 'all',
                  mult: 1.4,
                  pierceBonus: 0.25,
                  desc: 'Explosao multi-elemental em TODOS e evoca Elemental Serafim de dupla tipagem. Recarga: 2t.',
                },
              },
              17: {
                name: 'Coro Polivalente',
                kind: 'passive',
                summary: 'Com 2 evocacoes de tipos distintos em campo, ganha +22% dano magico e +3 MP por turno.',
                passiveBonus: { turnMpRegen: 3, skillDmgPct: 0.14 },
                flag: 'ev_diverse_choir',
              },
              19: {
                name: 'Arquiteto Planar',
                kind: 'capstone',
                summary: 'Estrela: comeca toda luta com 1 Elemental Oculto duplo tipo + +4 MAG e +30% ATQ nas evocacoes!',
                passiveBonus: { mag: 4, summonPower: 0.3 },
                flag: 'ev_start_occult',
              },
            },
          },
          B: {
            id: 'B',
            name: 'Especializar',
            tag: 'Elementais Base Puros e Colossais',
            desc: 'Mantem foco nos 4 elementos classicos da classe base, tornando cada evocacao muito mais forte e resistente.',
            nodes: {
              11: {
                name: 'Colosso Primordial',
                kind: 'active_passive',
                summary: 'Ativa (Terra, TODOS, Recarga 2t: evoca Golem Blindado + +22 ESC + abalo sismico) + Passiva (+25% HP Evoc.).',
                passiveBonus: { summonHpPct: 0.25 },
                skill: {
                  id: 'ev_b11',
                  name: 'Colosso Primordial',
                  mp: 20,
                  cd: 2,
                  type: 'summon_golem',
                  category: 'magic',
                  element: 'earth',
                  attackType: 'earth',
                  targetMode: 'all',
                  mult: 1.28,
                  shieldBase: 22,
                  desc: 'Invoca Golem Primordial de Terra, gera +22 Barreira e abala TODOS os inimigos. Recarga: 2t.',
                },
              },
              13: {
                name: 'Nucleo Temperado',
                kind: 'passive',
                summary: 'Elementais de Fogo, Agua, Terra e Raio ganham +40% HP Maximo e +35% Ataque.',
                passiveBonus: { summonHpPct: 0.4, summonPower: 0.35 },
              },
              15: {
                name: 'Comando Elemental',
                kind: 'active',
                summary: 'Ativa (Raio, 1 Alvo, Recarga 1t): marca o alvo e faz TODAS as evocacoes vivas atacarem na hora!',
                skill: {
                  id: 'ev_b15',
                  name: 'Comando Elemental',
                  mp: 19,
                  cd: 1,
                  type: 'summon_command_strike',
                  category: 'magic',
                  attackType: 'lightning',
                  targetMode: 'single',
                  mult: 1.35,
                  pierceBonus: 0.25,
                  desc: 'Eletrocuta o alvo e ordena ataque imediato extra de todas as suas evocacoes. Recarga: 1t.',
                },
              },
              17: {
                name: 'Escudo Simbiotico',
                kind: 'passive',
                summary: 'Com evocacao viva, voce sofre 20% menos dano e evocacoes atacam 2x alvos com debuff.',
                flag: 'ev_symbiotic_double',
              },
              19: {
                name: 'Titas Primordiais',
                kind: 'capstone',
                summary: 'Estrela: +40% HP e +35% ATQ nas evocacoes, e lancar magias cura 20% da Vida delas!',
                passiveBonus: { summonHpPct: 0.4, summonPower: 0.35 },
                flag: 'ar_repair_on_skill',
              },
            },
          },
        },
        ultimate: {
          name: 'Avatar Elemental',
          summary: 'ULTIMATE (Raio, TODOS + Evoca): invoca Avatar Supremo de alta Vida e eletrocuta TODOS!',
          ultimate: {
            id: 'ev_ult',
            name: 'Avatar Elemental',
            mp: 0,
            cooldown: 10,
            type: 'evoker_ult',
            category: 'magic',
            attackType: 'lightning',
            targetMode: 'all',
            mult: 2.15,
            desc: 'Invoca o Avatar dos Elementos (alta Vida e Ataque) e eletrocuta TODOS.',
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
    stats: { hp: 70, mp: 44, atk: 11, mag: 6, def: 3, mdef: 3, crit: 0.14, dodge: 0.13 },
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
      mpGain: 4,
      bonusCrit: 0.06,
      desc: 'Corte agil sem custo que restaura 4 MP. Usa o tipo da Adaga.',
    },
    baseDefenseSkill: {
      id: 'rg_def0',
      name: 'Passo Sombrio',
      mp: 5,
      type: 'starter_evade',
      category: 'defense',
      attackType: 'neutral',
      targetMode: 'self',
      dodgeBonus: 0.45,
      shieldBase: 11,
      isStarterDefense: true,
      desc: 'Evasao inicial: +45% Esquiva neste turno e +11 Barreira contra ataques pesados.',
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
            summary: 'Ativa Lamina Toxica (Veneno, 1 Alvo) + Passiva (+2 ATQ, +10 HP, +22% dano de Veneno).',
            passiveBonus: { atk: 2, maxHp: 10, poisonPower: 0.22 },
            skill: {
              id: 'rg_a1', name: 'Lamina Toxica', mp: 12, type: 'poison', category: 'physical',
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
              id: 'rg_a5', name: 'Frasco de Praga', mp: 18, cd: 1, type: 'poison_chill', category: 'physical',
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
            summary: 'Ativa Golpe Preciso (1 Alvo, +28% Critico) + Passiva (+2 ATQ, +8 HP, +8% Critico).',
            passiveBonus: { atk: 2, maxHp: 8, crit: 0.08 },
            skill: {
              id: 'rg_b1', name: 'Golpe Preciso', mp: 12, type: 'attack', category: 'physical',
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
              id: 'rg_b5', name: 'Emboscada', mp: 22, cd: 2, type: 'ambush', category: 'physical',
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
        tag: 'Ramos: Esquiva Total (Contra-Ataque/Escudo) ou Critico Brutal (Super Criticos)',
        desc: 'Mestre das sombras que escolhe entre tornar-se intocavel devolvendo golpes ou desferir criticos devastadores.',
        passiveName: 'Instinto Assassino',
        passiveDesc: '+3 ATQ e +18% dano contra inimigos com qualquer penalidade.',
        passiveBonus: { atk: 3, comboBonus: 0.18 },
        branches: {
          A: {
            id: 'A',
            name: 'Esquiva Total',
            tag: 'Esquiva Maxima, Contra-Ataque e Escudos',
            desc: 'Eleva a esquiva ate o limite de 70%, devolvendo cortes e ganhando escudos sempre que desvia.',
            nodes: {
              11: {
                name: 'Danca das Sombras',
                kind: 'active_passive',
                summary: 'Ativa (Arma, 2 Alvos, Recarga 1t: ataca + +32% Esquiva + +12 ESC) + Passiva (+8% Esquiva).',
                passiveBonus: { dodge: 0.08 },
                skill: {
                  id: 'as_a11',
                  name: 'Danca das Sombras',
                  mp: 17,
                  cd: 1,
                  type: 'dodge_strike',
                  category: 'physical',
                  attackType: 'weapon',
                  targetMode: 'multi2',
                  mult: 1.38,
                  dodgeBonus: 0.32,
                  shieldBase: 12,
                  desc: 'Golpeia ate 2 alvos, ganha +12 Barreira e +32% Esquiva neste turno. Recarga: 1t.',
                },
              },
              13: {
                name: 'Reflexo Espectral',
                kind: 'passive',
                summary: 'Ao esquivar, devolve um corte perfurante de 110% ATQ e ganha +14 Barreira!',
                passiveBonus: { dodge: 0.06 },
                flag: 'as_dodge_shield_counter',
              },
              15: {
                name: 'Nevoa Cortante',
                kind: 'active',
                summary: 'Ativa (Veneno, TODOS, Recarga 2t): aplica Veneno + Gelo em TODOS e +38% Esquiva por 1t.',
                skill: {
                  id: 'as_a15',
                  name: 'Nevoa Cortante',
                  mp: 21,
                  cd: 2,
                  type: 'dodge_strike',
                  category: 'physical',
                  attackType: 'poison',
                  targetMode: 'all',
                  mult: 1.25,
                  dodgeBonus: 0.38,
                  shieldBase: 14,
                  applyPoison: 3,
                  desc: 'Envenena TODOS, ergue +14 Barreira e garante +38% Esquiva neste turno. Recarga: 2t.',
                },
              },
              17: {
                name: 'Intocavel',
                kind: 'passive',
                summary: '+10% Esquiva permanente; esquivar restaura +4 MP e garante Critico no proximo ataque.',
                passiveBonus: { dodge: 0.1 },
                flag: 'as_dodge_crit',
              },
              19: {
                name: 'Vulto Letal',
                kind: 'capstone',
                summary: 'Estrela: +10% Esquiva, +4 ATQ e sua Esquiva atual soma bonus equivalente ao dano das skills!',
                passiveBonus: { dodge: 0.1, atk: 4, armorPierce: 0.25 },
                flag: 'as_dodge_scales_dmg',
              },
            },
          },
          B: {
            id: 'B',
            name: 'Critico Brutal',
            tag: 'Chance Critica e Super Multiplicador',
            desc: 'Eleva drasticamente a chance de critico e faz acertos criticos causarem muito mais dano que o normal.',
            nodes: {
              11: {
                name: 'Execucao Cirurgica',
                kind: 'active_passive',
                summary: 'Ativa (1 Alvo, Recarga 1t: +35% Critico, perfura 45% DEF + Sangra) + Passiva (+10% Critico).',
                passiveBonus: { crit: 0.1 },
                skill: {
                  id: 'as_b11',
                  name: 'Execucao Cirurgica',
                  mp: 18,
                  cd: 1,
                  type: 'attack',
                  category: 'physical',
                  attackType: 'weapon',
                  targetMode: 'single',
                  mult: 1.52,
                  bonusCrit: 0.35,
                  pierceBonus: 0.45,
                  applyBleed: 3,
                  desc: 'Golpe cirurgico com +35% Critico que ignora 45% DEF e aplica Sangramento. Recarga: 1t.',
                },
              },
              13: {
                name: 'Anatomia Letal',
                kind: 'passive',
                summary: 'Multiplicador de dano Critico sobe +0.45x e acertos criticos ignoram 35% da defesa.',
                passiveBonus: { critMultBonus: 0.45 },
                flag: 'rg_crit_pierce',
              },
              15: {
                name: 'Golpe de Misericordia',
                kind: 'active',
                summary: 'Ativa (Maldito, 2 Alvos, Recarga 1t): CRITICO GARANTIDO perfurante em ate 2 inimigos!',
                skill: {
                  id: 'as_b15',
                  name: 'Golpe de Misericordia',
                  mp: 21,
                  cd: 1,
                  type: 'ambush',
                  category: 'physical',
                  attackType: 'cursed',
                  targetMode: 'multi2',
                  mult: 1.28,
                  pierceBonus: 0.3,
                  desc: 'Acerto Critico garantido em ate 2 alvos ignorando 30% DEF. Recarga: 1t.',
                },
              },
              17: {
                name: 'Sede Carmesim',
                kind: 'passive',
                summary: '+12% Critico, +10% Roubo de Vida e cada penalidade no alvo soma +18% dano.',
                passiveBonus: { crit: 0.12, lifesteal: 0.1 },
                flag: 'as_opportunist',
              },
              19: {
                name: 'Carrasco das Sombras',
                kind: 'capstone',
                summary: 'Estrela: +14% Critico, +5 ATQ e mais +0.50x no multiplicador de dano Critico!',
                passiveBonus: { crit: 0.14, atk: 5, critMultBonus: 0.5 },
              },
            },
          },
        },
        ultimate: {
          name: 'Sinfonia das Sombras',
          summary: 'ULTIMATE (Maldito, TODOS): cadeia completa de Veneno, Stun, Sangramento e Critico em TODOS!',
          ultimate: {
            id: 'as_ult',
            name: 'Sinfonia das Sombras',
            mp: 0,
            cooldown: 10,
            type: 'assassin_ult',
            category: 'physical',
            attackType: 'cursed',
            targetMode: 'all',
            mult: 0.92,
            desc: 'Executa Veneno, Stun, Sangramento e Critico em TODOS os inimigos.',
          },
        },
      },
      trickster: {
        id: 'trickster',
        name: 'Trapaceiro Arcano',
        sprite: 'trickster',
        tag: 'Ramos: Mestre da Magia (Magias Elementais) ou Mestre das Ilusoes (Clones/Esquiva)',
        desc: 'Combina agilidade furtiva com arcano: conjura magias elementais diretas ou domina o campo com clones ilusorios.',
        passiveName: 'Astucia Arcana',
        passiveDesc: '+3 ATQ, +3 MAG, +8% Esquiva e +18% Perfuracao.',
        passiveBonus: { atk: 3, mag: 3, dodge: 0.08, armorPierce: 0.18 },
        branches: {
          A: {
            id: 'A',
            name: 'Mestre da Magia',
            tag: 'Magias e Laminas Elementais',
            desc: 'Ganha acesso a magias de dano elemental variado que usam o maior atributo entre ATQ e MAG.',
            nodes: {
              11: {
                name: 'Adagas Flamejantes',
                kind: 'active_passive',
                summary: 'Ativa (Fogo, 2 Alvos, Recarga 1t: magia adaptativa + Queima) + Passiva (+3 MAG, +3 ATQ).',
                passiveBonus: { mag: 3, atk: 3 },
                skill: {
                  id: 'tr_a11',
                  name: 'Adagas Flamejantes',
                  mp: 17,
                  cd: 1,
                  type: 'burn',
                  category: 'magic',
                  attackType: 'fire',
                  targetMode: 'multi2',
                  mult: 1.44,
                  adaptiveOff: true,
                  pierceBonus: 0.25,
                  desc: 'Conjura adagas de Fogo em ate 2 alvos aplicando Queimadura (escala c/ ATQ ou MAG). Recarga: 1t.',
                },
              },
              13: {
                name: 'Imbuicao Prismatica',
                kind: 'passive',
                summary: 'Todos os seus golpes adicionam +26% dano Elemental extra e aplicam Queimadura ou Gelo.',
                passiveBonus: { elementalBonus: 0.26 },
                flag: 'tr_elem_imbue',
              },
              15: {
                name: 'Vortice Tri-Elemental',
                kind: 'active',
                summary: 'Ativa (Raio, TODOS, Recarga 1t): explosao elemental perfurante em TODOS com Gelo e Queima.',
                skill: {
                  id: 'tr_a15',
                  name: 'Vortice Tri-Elemental',
                  mp: 22,
                  cd: 1,
                  type: 'alch_bomb',
                  category: 'magic',
                  attackType: 'lightning',
                  targetMode: 'all',
                  mult: 1.38,
                  adaptiveOff: true,
                  pierceBonus: 0.3,
                  desc: 'Tempestade de Fogo, Agua e Raio em TODOS (usa maior entre ATQ e MAG). Recarga: 1t.',
                },
              },
              17: {
                name: 'Fluxo Trapaceiro',
                kind: 'passive',
                summary: '+18% dano em habilidades, -1 custo de MP e regenera +3 MP por turno.',
                passiveBonus: { skillDmgPct: 0.18, mpDiscount: 1, turnMpRegen: 3 },
              },
              19: {
                name: 'Arcanista Furtivo',
                kind: 'capstone',
                summary: 'Estrela: +5 ATQ, +5 MAG, +12% Critico e mais +20% dano Elemental!',
                passiveBonus: { atk: 5, mag: 5, crit: 0.12, elementalBonus: 0.2 },
              },
            },
          },
          B: {
            id: 'B',
            name: 'Mestre das Ilusoes',
            tag: 'Clones Ilusorios e Esquiva',
            desc: 'Multiplica clones ilusorios que anulam ataques inteiros e contra-atacam com descargas de Raio.',
            nodes: {
              11: {
                name: 'Espelho das Sombras',
                kind: 'active_passive',
                summary: 'Ativa (Proprio, Recarga 2t: cria 2 Ilusoes) + Passiva (+8% Esquiva).',
                passiveBonus: { dodge: 0.08 },
                skill: {
                  id: 'tr_b11',
                  name: 'Espelho das Sombras',
                  mp: 19,
                  cd: 2,
                  type: 'illusion_mirror',
                  category: 'magic',
                  attackType: 'lightning',
                  targetMode: 'self',
                  illusionGain: 2,
                  desc: 'Gera 2 Ilusoes que anulam golpes recebidos e contra-atacam com Raio. Recarga: 2t.',
                },
              },
              13: {
                name: 'Manto Fantasma',
                kind: 'passive',
                summary: 'Comeca toda luta com 1 Esquiva Ilusoria ativa, +6% Esquiva e contra-ataques +45% mais fortes.',
                passiveBonus: { startIllusions: 1, dodge: 0.06 },
                flag: 'tr_strong_illusion',
              },
              15: {
                name: 'Assalto Espelhado',
                kind: 'active',
                summary: 'Ativa (Raio, TODOS, Recarga 1t): ataca TODOS (+30% dano por Ilusao ativa) e cria +1 Ilusao!',
                skill: {
                  id: 'tr_b15',
                  name: 'Assalto Espelhado',
                  mp: 21,
                  cd: 1,
                  type: 'trickster_clone_strike',
                  category: 'magic',
                  attackType: 'lightning',
                  targetMode: 'all',
                  mult: 1.32,
                  adaptiveOff: true,
                  pierceBonus: 0.25,
                  desc: 'Clones atacam TODOS os inimigos (+30% dano por Ilusao) e gera +1 Ilusao. Recarga: 1t.',
                },
              },
              17: {
                name: 'Contra-Ilusao',
                kind: 'passive',
                summary: 'Esquivar ou consumir Ilusao restaura +5 MP e concede +10 Barreira.',
                passiveBonus: { dodge: 0.08 },
                flag: 'tr_illusion_counter',
              },
              19: {
                name: 'Senhor dos Espelhos',
                kind: 'capstone',
                summary: 'Estrela: comeca combate com +1 Ilusao extra (ate 2!), +10% Esquiva e +14% Critico!',
                passiveBonus: { startIllusions: 1, dodge: 0.1, crit: 0.14 },
              },
            },
          },
        },
        ultimate: {
          name: 'Tempestade Fantasma',
          summary: 'ULTIMATE (Raio, TODOS): gera 2 Ilusoes e acerta TODOS os inimigos com Fogo, Agua e Raio!',
          ultimate: {
            id: 'tr_ult',
            name: 'Tempestade Fantasma',
            mp: 0,
            cooldown: 10,
            type: 'trickster_ult',
            category: 'magic',
            attackType: 'lightning',
            targetMode: 'all',
            mult: 2.25,
            adaptiveOff: true,
            desc: 'Cria 2 Ilusoes e desfere tempestade prismatica critica em TODOS.',
          },
        },
      },
    },
  },
  ...EXTRA_HERO_CLASSES,
];

// ==========================================
// MOTOR MATEMATICO INSPIRADO NA BULBAPEDIA (GERACOES III A IX)
// ==========================================

// Curva cubica de crescimento de XP por nivel (Delta T(L) = T(L+1) - T(L), familia Medium Fast/Slow)
export function xpRequiredForLevel(level) {
  const lv = Math.max(0, Math.floor(level || 0));
  return Math.round(14 + 2.35 * lv * lv + 0.14 * lv * lv * lv + 5.5 * lv);
}

// Nivel equivalente esperado das criaturas em cada Andar (usado no termo de Nivel do dano e no XP escalonado)
export function getFloorExpectedLevel(floor, tier = 'normal') {
  const fl = Math.max(1, Math.floor(floor || 1));
  let base;
  if (fl <= 5) base = 1 + Math.round((fl - 1) * 1.9);
  else if (fl <= 15) base = 9 + Math.round((fl - 5) * 1.1);
  else if (fl <= 30) base = 20 + Math.round((fl - 15) * 0.68);
  else base = 30 + (fl - 30);
  const tierAdd = (tier === 'boss' || tier === 'secret_boss')
    ? 2
    : ((tier === 'elite' || tier === 'distortion' || tier === 'rare') ? 1 : 0);
  return Math.max(1, base + tierAdd);
}

// Formula escalonada oficial de XP (Bulbapedia Gen V, VII, VIII e IX): ((2*L + 10) / (L + Lp + 10))^2.5
export function calcBulbapediaScaledXp(rawXp, enemyLevel, heroLevel) {
  const L = Math.max(1, enemyLevel || 1);
  const Lp = Math.max(0, heroLevel || 0);
  const factor = Math.pow((2 * L + 10) / (L + Lp + 10), 2.5);
  const clamped = Math.max(0.18, Math.min(1.75, factor));
  return Math.max(1, Math.round((rawXp || 1) * clamped));
}

// Multiplicador de estagios (-6 a +6) para atributos regulares (base 2/2)
export function getBulbapediaStatStageMult(stage = 0) {
  const s = Math.max(-6, Math.min(6, Math.round(stage || 0)));
  return s >= 0 ? (2 + s) / 2 : 2 / (2 - s);
}

// Multiplicador de estagios (-6 a +6) para Precisao e Esquiva combinadas (base 3/3, piso 33,3% em -6)
export function getBulbapediaAccEvaMult(netStage = 0) {
  const s = Math.max(-6, Math.min(6, Math.round(netStage || 0)));
  return s >= 0 ? (3 + s) / 3 : 3 / (3 - s);
}

// Estagios de Acerto Critico (Bulbapedia Gen VI+: +0 = 1/24, +1 = 1/8, +2 = 1/2, +3+ = 100%)
// interpolados suavemente com o atributo Critico da classe/equipamentos
export function calcBulbapediaCritChance(statCrit = 0.05, skillBonusCrit = 0) {
  let stage = 0;
  if (skillBonusCrit >= 0.30) stage += 2;
  else if (skillBonusCrit >= 0.10) stage += 1;
  if (statCrit >= 0.48) stage += 2;
  else if (statCrit >= 0.24) stage += 1;
  if (stage >= 3) return 1.0;
  const stageBase = [1 / 24, 1 / 8, 1 / 2, 1.0][stage];
  const residual = Math.max(0, statCrit - (stage >= 2 ? 0.28 : (stage === 1 ? 0.10 : 0.04))) * 0.75
    + (skillBonusCrit > 0 && skillBonusCrit < 0.10 ? skillBonusCrit : 0);
  return Math.min(0.96, Math.max(statCrit, stageBase + residual));
}

// Variacao aleatoria discreta em 16 passos (0,85 a 1,00 em incrementos de 0,01)
export function rollBulbapediaRandom() {
  return (85 + Math.floor(Math.random() * 16)) / 100;
}

// Equacao central de Dano da Bulbapedia (Nivel, Poder, razao multiplicativa A/D e cadeia de modificadores)
export function calcBulbapediaDamage({
  attackerLevel = 12,
  power = 65,
  atkStat = 10,
  defStat = 3,
  targetsMult = 1.0,
  stabMult = 1.0,
  typeMult = 1.0,
  critMult = 1.0,
  statusAtkMult = 1.0,
  otherMult = 1.0,
  randomMult = 1.0,
} = {}) {
  const lvTerm = Math.floor((2 * Math.max(1, attackerLevel)) / 5) + 2;
  const aEff = 6 + Math.max(1, atkStat) * 1.35;
  const dEff = 10 + Math.max(0, defStat) * 1.45;
  const base = Math.floor((lvTerm * Math.max(12, power) * (aEff / dEff)) / 50) + 2;
  const modChain = targetsMult * stabMult * typeMult * critMult * statusAtkMult * otherMult * randomMult;
  return Math.max(1, Math.floor(base * modChain));
}

// Reliquias Eternas (salvas entre rodadas e aprimoraveis ate Nv.7 na Forja!)
// Reliquias mais fortes sao desbloqueadas ao superar os Andares 10, 15 e 20 com qualquer classe!
export const PERMANENT_RELICS = [
  { id: 'ruby_ring', name: 'Anel de Rubi', cost: 25, maxLvl: 5, unlockFloor: 0, desc: 'Nv.1: +8% Vida Maxima e +2 Barreira fixos (ate +40% HP e +10 ESC no Nv.5 da reliquia).', bonus: { hpPct: 0.08, startShield: 2 } },
  { id: 'sapphire_amulet', name: 'Amuleto de Safira', cost: 25, maxLvl: 5, unlockFloor: 0, desc: 'Nv.1: +8% Mana Maxima e +1 MP/sala fixos (ate +40% MP e +3 MP/sala no Nv.5 da reliquia).', bonus: { mpPct: 0.08, roomMpHalf: 1 } },
  { id: 'iron_buckler', name: 'Broquel Antigo', cost: 30, maxLvl: 10, unlockFloor: 0, tierFloorGates: { 8: 10 }, desc: 'Nv.1: +1 DEF e +1 DEFM fixos (ate +7 inicial; supere o Andar 10 p/ elevar ate +10 no Nv.10).', bonus: { defFlat: 1, mdefFlat: 1 } },
  { id: 'fortune_coin', name: 'Moeda da Fortuna', cost: 35, maxLvl: 5, unlockFloor: 0, passiveAccount: true, desc: '[Passiva Permanente: nao ocupa slot!] Nv.1: +5% Ouro ganho fixo (ate +25% Ouro no Nv.5 da reliquia).', bonus: { goldPct: 0.05 } },
  { id: 'sage_tome', name: 'Tomo do Sabio', cost: 35, maxLvl: 5, unlockFloor: 0, desc: 'Nv.1: +5% XP ganho fixo (ate +25% XP no Nv.5 da reliquia).', bonus: { xpPct: 0.05 } },
  { id: 'runic_blade', name: 'Espada Runica', cost: 30, maxLvl: 10, unlockFloor: 10, desc: 'Nv.1: +1 ATQ e +1 MAG fixos (ate +10 ATQ e +10 MAG no Nv.10 da reliquia).', bonus: { atkFlat: 1, magFlat: 1 } },
  { id: 'cartographer_eye', name: 'Olho do Cartografo', cost: 50, maxLvl: 1, unlockFloor: 10, passiveAccount: true, desc: '[Passiva Permanente: nao ocupa slot!] Revela salas adjacentes no minimapa.', bonus: { revealAdjacent: 1 } },
  { id: 'shadow_cloak', name: 'Capa da Sombra', cost: 45, maxLvl: 10, unlockFloor: 15, desc: 'Nv.1: +2% Esquiva e +2% Critico fixos (ate +20% no Nv.10 da reliquia).', bonus: { dodge: 0.02, crit: 0.02 } },
  { id: 'dragon_tooth', name: 'Dente de Dragao', cost: 55, maxLvl: 5, unlockFloor: 15, desc: 'Nv.1: +4% dano de habilidades fixo (ate +20% no Nv.5 da reliquia).', bonus: { skillDmgPct: 0.04 } },
  { id: 'vampire_fang', name: 'Presa Vampirica', cost: 50, maxLvl: 5, unlockFloor: 20, desc: 'Nv.1: +2% Roubo de Vida e +1% Cura pos-luta fixos (ate +10% Vamp e +5% Cura no Nv.5).', bonus: { lifesteal: 0.02, postCombatHealPct: 0.01 } },
  { id: 'phoenix_heart', name: 'Coracao de Fenix', cost: 240, maxLvl: 1, unlockFloor: 20, desc: 'Bonus fixo: revive 1x por partida com 50% HP/MP, +12 Barreira inicial e cura 4% HP apos cada luta.', bonus: { autoRevive: 1, postCombatHealPct: 0.04, startShield: 12 } },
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
  { name: 'Minotauro Executor', sprite: 'elite_minotaur', types: ['earth', 'fire'], attackType: 'earth', atkStyle: 'physical', hp: 118, atk: 18, mag: 9, def: 7, mdef: 3, xp: 54, gold: 28, souls: 20, minFloor: 1, trait: 'bleed', evil: false, biomes: ['biome_stone', 'biome_lava', 'biome_clock_tower'], pattern: ['fury', 'heavy', 'defend', 'multi'] },
  { name: 'Campeao Goblin', sprite: 'elite_goblin_champ', types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'physical', hp: 102, atk: 17, mag: 8, def: 6, mdef: 3, xp: 48, gold: 26, souls: 18, minFloor: 1, trait: 'bleed', evil: false, biomes: ['biome_stone', 'biome_sewers', 'biome_crystal_mine'], pattern: ['fury', 'multi', 'heavy', 'defend'] },
  { name: 'Espectro Sombrio', sprite: 'elite_shadow_wraith', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'magic', hp: 114, atk: 10, mag: 18, def: 4, mdef: 9, xp: 52, gold: 28, souls: 20, minFloor: 2, trait: 'chill', evil: true, biomes: ['biome_cemetery', 'biome_frozen_crypt', 'biome_arcane_library'], pattern: ['defend', 'drain_mp', 'debuff', 'heavy', 'multi'] },
  { name: 'Lorde Demonio', sprite: 'elite_demon_lord', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 162, atk: 24, mag: 25, def: 7, mdef: 8, xp: 76, gold: 40, souls: 28, minFloor: 3, trait: 'burn', evil: true, biomes: ['biome_lava', 'biome_cemetery'], pattern: ['debuff', 'fury', 'multi', 'heavy'] },
  // 12 Elites Miticos e Folcloricos (Expansao)
  { name: 'Cerbero Infernal', sprite: 'cerberus', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'physical', hp: 140, atk: 22, mag: 14, def: 6, mdef: 5, xp: 64, gold: 34, souls: 24, minFloor: 2, trait: 'burn', evil: true, biomes: ['biome_lava', 'biome_cemetery'], pattern: ['multi', 'fury', 'debuff', 'heavy'] },
  { name: 'Quimera Ancestral', sprite: 'chimera', types: ['fire', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 148, atk: 21, mag: 21, def: 6, mdef: 6, xp: 68, gold: 35, souls: 24, minFloor: 2, trait: 'poison', evil: false, biomes: ['biome_jungle', 'biome_crystal_mine'], pattern: ['debuff', 'multi', 'heavy', 'fury'] },
  { name: 'Hidra das Profundezas', sprite: 'hydra', types: ['water', 'poison'], attackType: 'water', atkStyle: 'hybrid', hp: 158, atk: 20, mag: 22, def: 7, mdef: 7, xp: 72, gold: 36, souls: 25, minFloor: 3, trait: 'poison', evil: false, biomes: ['biome_sunken_temple', 'biome_sewers'], pattern: ['multi', 'defend', 'debuff', 'heavy'] },
  { name: 'Grifo Real', sprite: 'griffin', types: ['lightning', 'holy'], attackType: 'lightning', atkStyle: 'physical', hp: 126, atk: 21, mag: 15, def: 6, mdef: 6, xp: 58, gold: 32, souls: 22, minFloor: 2, trait: 'bleed', evil: false, biomes: ['biome_clock_tower', 'biome_arcane_library'], pattern: ['multi', 'fury', 'heavy', 'defend'] },
  { name: 'Valquiria Dourada', sprite: 'valkyrie', types: ['holy', 'lightning'], attackType: 'holy', atkStyle: 'hybrid', hp: 138, atk: 22, mag: 22, def: 7, mdef: 8, xp: 66, gold: 35, souls: 24, minFloor: 3, trait: null, evil: false, biomes: ['biome_frozen_crypt', 'biome_clock_tower'], pattern: ['defend', 'multi', 'heavy', 'fury'] },
  { name: 'Fenrir Glacial', sprite: 'fenrir', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'physical', hp: 144, atk: 23, mag: 13, def: 6, mdef: 6, xp: 66, gold: 34, souls: 24, minFloor: 2, trait: 'chill', evil: true, biomes: ['biome_frozen_crypt', 'biome_cemetery'], pattern: ['fury', 'multi', 'debuff', 'heavy'] },
  { name: 'Esfinge do Deserto', sprite: 'sphinx', types: ['earth', 'holy'], attackType: 'earth', atkStyle: 'magic', hp: 134, atk: 14, mag: 23, def: 6, mdef: 9, xp: 62, gold: 35, souls: 23, minFloor: 2, trait: null, evil: false, biomes: ['biome_desert', 'biome_arcane_library'], pattern: ['defend', 'drain_mp', 'heavy', 'attack'] },
  { name: 'Anubis Guardiao', sprite: 'anubis', types: ['cursed', 'holy'], attackType: 'cursed', atkStyle: 'hybrid', hp: 146, atk: 20, mag: 24, def: 6, mdef: 9, xp: 70, gold: 38, souls: 25, minFloor: 3, trait: 'bleed', evil: true, biomes: ['biome_desert', 'biome_cemetery'], pattern: ['drain_mp', 'debuff', 'heavy', 'defend'] },
  { name: 'Fenix Solar', sprite: 'phoenix', types: ['fire', 'holy'], attackType: 'fire', atkStyle: 'magic', hp: 132, atk: 12, mag: 25, def: 5, mdef: 9, xp: 66, gold: 36, souls: 24, minFloor: 3, trait: 'burn', evil: false, biomes: ['biome_lava', 'biome_desert'], pattern: ['debuff', 'fury', 'heavy', 'defend'] },
  { name: 'Boitata Guardiao', sprite: 'boitata', types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'magic', hp: 142, atk: 16, mag: 23, def: 6, mdef: 8, xp: 64, gold: 34, souls: 24, minFloor: 2, trait: 'burn', evil: false, biomes: ['biome_jungle', 'biome_mushroom_forest', 'biome_lava'], pattern: ['debuff', 'multi', 'heavy', 'defend'] },
  { name: 'Mapinguari Ancestral', sprite: 'mapinguari', types: ['earth', 'cursed'], attackType: 'earth', atkStyle: 'physical', hp: 166, atk: 24, mag: 11, def: 9, mdef: 5, xp: 72, gold: 36, souls: 26, minFloor: 3, trait: 'bleed', evil: true, biomes: ['biome_jungle', 'biome_mushroom_forest'], pattern: ['defend', 'fury', 'heavy', 'attack'] },
  { name: 'Kraken Abissal', sprite: 'kraken', types: ['water', 'lightning'], attackType: 'water', atkStyle: 'hybrid', hp: 160, atk: 22, mag: 24, def: 7, mdef: 8, xp: 74, gold: 38, souls: 26, minFloor: 3, trait: 'chill', evil: false, biomes: ['biome_sunken_temple', 'biome_sewers'], pattern: ['multi', 'drain_mp', 'debuff', 'heavy'] },
];

// Expansao de Monstros (variantes elementais + criaturas de fantasia e folclore brasileiro).
// Cada run seleciona um subconjunto + afinidade do bioma atual para manter alta rejogabilidade!
export const EXPANSION_MONSTERS = [
  // Variantes Elementais (Slimes, Morcegos, Goblins, Esqueletos)
  { name: 'Slime Comum', sprite: 'slime_neutral', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 44, atk: 10, mag: 7, def: 3, mdef: 2, xp: 18, gold: 8, minFloor: 1, biomes: ['biome_stone', 'biome_sewers'], pattern: ['attack', 'defend', 'attack'] },
  { name: 'Slime de Fogo', sprite: 'slime_fire', types: ['fire'], attackType: 'fire', atkStyle: 'magic', hp: 48, atk: 8, mag: 12, def: 2, mdef: 4, xp: 21, gold: 9, minFloor: 1, trait: 'burn', biomes: ['biome_lava', 'biome_desert'], pattern: ['debuff', 'attack', 'heavy'] },
  { name: 'Slime de Gelo', sprite: 'slime_ice', types: ['water'], attackType: 'water', atkStyle: 'magic', hp: 54, atk: 7, mag: 11, def: 3, mdef: 6, xp: 22, gold: 10, minFloor: 1, trait: 'chill', biomes: ['biome_frozen_crypt', 'biome_sunken_temple'], pattern: ['defend', 'debuff', 'attack'] },
  { name: 'Slime de Terra', sprite: 'slime_earth', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 62, atk: 11, mag: 6, def: 6, mdef: 3, xp: 23, gold: 10, minFloor: 1, biomes: ['biome_crystal_mine', 'biome_stone'], pattern: ['defend', 'attack', 'heavy'] },
  { name: 'Slime Eletrico', sprite: 'slime_lightning', types: ['lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 46, atk: 7, mag: 13, def: 2, mdef: 5, xp: 22, gold: 10, minFloor: 1, biomes: ['biome_clock_tower', 'biome_crystal_mine'], pattern: ['multi', 'attack', 'heavy'] },
  { name: 'Slime Venenoso', sprite: 'slime_poison', types: ['poison'], attackType: 'poison', atkStyle: 'magic', hp: 50, atk: 8, mag: 12, def: 2, mdef: 5, xp: 22, gold: 10, minFloor: 1, trait: 'poison', biomes: ['biome_sewers', 'biome_mushroom_forest'], pattern: ['debuff', 'attack', 'drain_mp'] },
  { name: 'Slime Maldito', sprite: 'slime_cursed', types: ['cursed'], attackType: 'cursed', atkStyle: 'magic', hp: 54, atk: 8, mag: 14, def: 3, mdef: 6, xp: 25, gold: 11, minFloor: 2, evil: true, trait: 'poison', biomes: ['biome_cemetery', 'biome_arcane_library'], pattern: ['drain_mp', 'debuff', 'heavy'] },

  { name: 'Morcego das Cavernas', sprite: 'bat_neutral', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 36, atk: 10, mag: 5, def: 2, mdef: 2, xp: 17, gold: 8, minFloor: 1, biomes: ['biome_stone', 'biome_crystal_mine'], pattern: ['multi', 'attack', 'attack'] },
  { name: 'Morcego Igneo', sprite: 'bat_fire', types: ['fire'], attackType: 'fire', atkStyle: 'magic', hp: 42, atk: 8, mag: 13, def: 2, mdef: 4, xp: 21, gold: 10, minFloor: 1, trait: 'burn', biomes: ['biome_lava'], pattern: ['multi', 'debuff', 'heavy'] },
  { name: 'Morcego Gelido', sprite: 'bat_frost', types: ['water'], attackType: 'water', atkStyle: 'magic', hp: 44, atk: 7, mag: 13, def: 2, mdef: 5, xp: 22, gold: 10, minFloor: 1, trait: 'chill', biomes: ['biome_frozen_crypt'], pattern: ['debuff', 'multi', 'attack'] },
  { name: 'Morcego de Pedra', sprite: 'bat_earth', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 50, atk: 12, mag: 6, def: 5, mdef: 3, xp: 23, gold: 10, minFloor: 2, biomes: ['biome_crystal_mine', 'biome_desert'], pattern: ['defend', 'multi', 'heavy'] },
  { name: 'Morcego Trovao', sprite: 'bat_lightning', types: ['lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 42, atk: 7, mag: 14, def: 2, mdef: 5, xp: 23, gold: 11, minFloor: 2, biomes: ['biome_clock_tower'], pattern: ['multi', 'heavy', 'attack'] },
  { name: 'Morcego Peconhento', sprite: 'bat_poison', types: ['poison'], attackType: 'poison', atkStyle: 'physical', hp: 44, atk: 12, mag: 9, def: 2, mdef: 4, xp: 22, gold: 10, minFloor: 1, trait: 'poison', biomes: ['biome_sewers', 'biome_mushroom_forest'], pattern: ['debuff', 'multi', 'attack'] },
  { name: 'Morcego Vampiro', sprite: 'bat_cursed', types: ['cursed'], attackType: 'cursed', atkStyle: 'hybrid', hp: 48, atk: 13, mag: 13, def: 3, mdef: 5, xp: 26, gold: 12, minFloor: 2, evil: true, trait: 'bleed', biomes: ['biome_cemetery'], pattern: ['debuff', 'drain_mp', 'multi'] },

  { name: 'Goblin Batedor', sprite: 'goblin_neutral', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 44, atk: 12, mag: 5, def: 3, mdef: 2, xp: 20, gold: 11, minFloor: 1, biomes: ['biome_stone', 'biome_sewers'], pattern: ['attack', 'multi', 'defend'] },
  { name: 'Goblin Piromante', sprite: 'goblin_fire', types: ['fire'], attackType: 'fire', atkStyle: 'magic', hp: 48, atk: 7, mag: 15, def: 2, mdef: 5, xp: 25, gold: 13, minFloor: 2, trait: 'burn', biomes: ['biome_lava', 'biome_desert'], pattern: ['debuff', 'fury', 'heavy'] },
  { name: 'Goblin Glacial', sprite: 'goblin_frost', types: ['water'], attackType: 'water', atkStyle: 'magic', hp: 52, atk: 8, mag: 14, def: 3, mdef: 6, xp: 25, gold: 13, minFloor: 2, trait: 'chill', biomes: ['biome_frozen_crypt'], pattern: ['defend', 'debuff', 'heavy'] },
  { name: 'Goblin Minerador', sprite: 'goblin_earth', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 58, atk: 14, mag: 6, def: 5, mdef: 2, xp: 26, gold: 14, minFloor: 1, biomes: ['biome_crystal_mine', 'biome_stone'], pattern: ['defend', 'attack', 'heavy'] },
  { name: 'Goblin Bobina', sprite: 'goblin_lightning', types: ['lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 48, atk: 8, mag: 15, def: 2, mdef: 5, xp: 26, gold: 13, minFloor: 2, biomes: ['biome_clock_tower'], pattern: ['multi', 'drain_mp', 'heavy'] },
  { name: 'Goblin Alquimista', sprite: 'goblin_poison', types: ['poison'], attackType: 'poison', atkStyle: 'magic', hp: 50, atk: 8, mag: 14, def: 2, mdef: 5, xp: 25, gold: 13, minFloor: 1, trait: 'poison', biomes: ['biome_sewers', 'biome_mushroom_forest'], pattern: ['debuff', 'attack', 'heavy'] },
  { name: 'Goblin Amaldicoado', sprite: 'goblin_cursed', types: ['cursed'], attackType: 'cursed', atkStyle: 'hybrid', hp: 56, atk: 15, mag: 14, def: 4, mdef: 5, xp: 29, gold: 15, minFloor: 2, evil: true, trait: 'bleed', biomes: ['biome_cemetery'], pattern: ['fury', 'debuff', 'multi'] },

  { name: 'Esqueleto Comum', sprite: 'skeleton_neutral', types: ['neutral'], attackType: 'neutral', atkStyle: 'physical', hp: 52, atk: 13, mag: 5, def: 4, mdef: 2, xp: 24, gold: 11, minFloor: 1, evil: true, biomes: ['biome_stone', 'biome_cemetery'], pattern: ['attack', 'defend', 'heavy'] },
  { name: 'Esqueleto de Cinzas', sprite: 'skeleton_fire', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 62, atk: 15, mag: 15, def: 4, mdef: 4, xp: 31, gold: 15, minFloor: 2, evil: true, trait: 'burn', biomes: ['biome_lava', 'biome_desert'], pattern: ['debuff', 'attack', 'heavy'] },
  { name: 'Esqueleto Gelido', sprite: 'skeleton_frost', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'physical', hp: 66, atk: 15, mag: 12, def: 5, mdef: 5, xp: 32, gold: 15, minFloor: 2, evil: true, trait: 'chill', biomes: ['biome_frozen_crypt'], pattern: ['defend', 'debuff', 'heavy'] },
  { name: 'Esqueleto Fossil', sprite: 'skeleton_earth', types: ['earth', 'cursed'], attackType: 'earth', atkStyle: 'physical', hp: 74, atk: 16, mag: 7, def: 7, mdef: 3, xp: 34, gold: 16, minFloor: 2, evil: true, biomes: ['biome_desert', 'biome_crystal_mine'], pattern: ['defend', 'heavy', 'attack'] },
  { name: 'Esqueleto Voltaico', sprite: 'skeleton_lightning', types: ['lightning', 'cursed'], attackType: 'lightning', atkStyle: 'magic', hp: 58, atk: 10, mag: 18, def: 3, mdef: 6, xp: 34, gold: 16, minFloor: 2, evil: true, biomes: ['biome_clock_tower', 'biome_arcane_library'], pattern: ['multi', 'drain_mp', 'heavy'] },
  { name: 'Esqueleto Pestilento', sprite: 'skeleton_poison', types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'physical', hp: 62, atk: 16, mag: 10, def: 4, mdef: 4, xp: 33, gold: 15, minFloor: 2, evil: true, trait: 'poison', biomes: ['biome_sewers', 'biome_cemetery'], pattern: ['debuff', 'multi', 'heavy'] },
  { name: 'Esqueleto Profano', sprite: 'skeleton_cursed_exp', types: ['cursed'], attackType: 'cursed', atkStyle: 'magic', hp: 68, atk: 12, mag: 19, def: 4, mdef: 7, xp: 36, gold: 17, minFloor: 3, evil: true, trait: 'bleed', biomes: ['biome_cemetery', 'biome_arcane_library'], pattern: ['drain_mp', 'debuff', 'heavy'] },

  // Criaturas Classicas de RPG & Mitologia
  { name: 'Kobold Lanceiro', sprite: 'kobold', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 46, atk: 12, mag: 5, def: 3, mdef: 2, xp: 20, gold: 11, minFloor: 1, biomes: ['biome_crystal_mine', 'biome_stone'], pattern: ['attack', 'multi', 'defend'] },
  { name: 'Gnoll Cacador', sprite: 'gnoll', types: ['earth'], attackType: 'neutral', atkStyle: 'physical', hp: 64, atk: 16, mag: 6, def: 4, mdef: 2, xp: 30, gold: 14, minFloor: 2, trait: 'bleed', biomes: ['biome_desert', 'biome_jungle'], pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Homem-Lagarto', sprite: 'lizardfolk', types: ['water', 'earth'], attackType: 'water', atkStyle: 'physical', hp: 68, atk: 16, mag: 9, def: 6, mdef: 4, xp: 33, gold: 15, minFloor: 2, biomes: ['biome_sunken_temple', 'biome_sewers', 'biome_jungle'], pattern: ['defend', 'attack', 'heavy'] },
  { name: 'Harpia Veloz', sprite: 'harpy', types: ['lightning'], attackType: 'lightning', atkStyle: 'physical', hp: 54, atk: 15, mag: 11, def: 2, mdef: 5, xp: 29, gold: 14, minFloor: 2, trait: 'bleed', biomes: ['biome_clock_tower', 'biome_desert'], pattern: ['multi', 'debuff', 'attack'] },
  { name: 'Draugr Nordico', sprite: 'draugr', types: ['water', 'cursed'], attackType: 'water', atkStyle: 'physical', hp: 78, atk: 18, mag: 10, def: 7, mdef: 4, xp: 38, gold: 18, minFloor: 2, evil: true, trait: 'chill', biomes: ['biome_frozen_crypt', 'biome_cemetery'], pattern: ['defend', 'heavy', 'debuff'] },
  { name: 'Centauro Lanceiro', sprite: 'centaur', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 80, atk: 19, mag: 8, def: 5, mdef: 4, xp: 39, gold: 18, minFloor: 2, biomes: ['biome_jungle', 'biome_desert'], pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Urso-Coruja', sprite: 'owlbear', types: ['earth'], attackType: 'neutral', atkStyle: 'physical', hp: 92, atk: 20, mag: 7, def: 7, mdef: 3, xp: 44, gold: 20, minFloor: 2, trait: 'bleed', biomes: ['biome_jungle', 'biome_mushroom_forest'], pattern: ['fury', 'heavy', 'multi'] },
  { name: 'Olho Flutuante', sprite: 'floating_eye', types: ['lightning', 'cursed'], attackType: 'lightning', atkStyle: 'magic', hp: 62, atk: 7, mag: 19, def: 2, mdef: 8, xp: 36, gold: 18, minFloor: 2, evil: true, biomes: ['biome_arcane_library', 'biome_crystal_mine'], pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Golem de Carne', sprite: 'flesh_golem', types: ['cursed', 'earth'], attackType: 'cursed', atkStyle: 'physical', hp: 104, atk: 19, mag: 8, def: 8, mdef: 4, xp: 46, gold: 21, minFloor: 3, evil: true, trait: 'poison', biomes: ['biome_cemetery', 'biome_sewers'], pattern: ['defend', 'heavy', 'attack'] },
  { name: 'Cubo Gelatinoso', sprite: 'gelatinous_cube', types: ['poison', 'water'], attackType: 'poison', atkStyle: 'magic', hp: 96, atk: 11, mag: 16, def: 6, mdef: 7, xp: 42, gold: 20, minFloor: 2, trait: 'poison', biomes: ['biome_sewers', 'biome_stone'], pattern: ['defend', 'drain_mp', 'debuff'] },
  { name: 'Cubo Acido', sprite: 'cubo_gelatinoso', types: ['poison'], attackType: 'poison', atkStyle: 'magic', hp: 86, atk: 10, mag: 15, def: 5, mdef: 6, xp: 38, gold: 18, minFloor: 2, trait: 'poison', biomes: ['biome_sewers', 'biome_mushroom_forest'], pattern: ['debuff', 'defend', 'heavy'] },
  { name: 'Basilisco Petrificante', sprite: 'basilisk', types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 88, atk: 18, mag: 17, def: 7, mdef: 5, xp: 44, gold: 21, minFloor: 3, trait: 'poison', biomes: ['biome_crystal_mine', 'biome_desert'], pattern: ['debuff', 'defend', 'heavy'] },
  { name: 'Medusa Gorgona', sprite: 'medusa', types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 82, atk: 12, mag: 21, def: 4, mdef: 8, xp: 48, gold: 23, minFloor: 3, evil: true, trait: 'poison', biomes: ['biome_sunken_temple', 'biome_desert'], pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Vampiro Nobre', sprite: 'vampire', types: ['cursed'], attackType: 'cursed', atkStyle: 'hybrid', hp: 86, atk: 20, mag: 20, def: 5, mdef: 7, xp: 50, gold: 26, minFloor: 3, evil: true, trait: 'bleed', biomes: ['biome_cemetery', 'biome_clock_tower'], pattern: ['debuff', 'drain_mp', 'multi', 'heavy'] },
  { name: 'Devorador de Mentes', sprite: 'mind_flayer', types: ['cursed', 'lightning'], attackType: 'cursed', atkStyle: 'magic', hp: 84, atk: 9, mag: 24, def: 3, mdef: 10, xp: 54, gold: 26, minFloor: 3, evil: true, biomes: ['biome_arcane_library', 'biome_sunken_temple'], pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Manticora', sprite: 'manticore', types: ['fire', 'poison'], attackType: 'poison', atkStyle: 'physical', hp: 96, atk: 22, mag: 14, def: 6, mdef: 5, xp: 52, gold: 25, minFloor: 3, trait: 'poison', biomes: ['biome_desert', 'biome_lava'], pattern: ['multi', 'debuff', 'heavy'] },
  { name: 'Ciclope Colossal', sprite: 'cyclops', types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 112, atk: 24, mag: 7, def: 9, mdef: 3, xp: 54, gold: 25, minFloor: 3, biomes: ['biome_crystal_mine', 'biome_stone'], pattern: ['fury', 'heavy', 'defend'] },
  { name: 'Oni Guerreiro', sprite: 'oni', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'physical', hp: 98, atk: 23, mag: 14, def: 7, mdef: 5, xp: 52, gold: 25, minFloor: 3, evil: true, trait: 'burn', biomes: ['biome_lava', 'biome_clock_tower'], pattern: ['fury', 'heavy', 'multi'] },
  { name: 'Tengu da Tempestade', sprite: 'tengu', types: ['lightning'], attackType: 'lightning', atkStyle: 'hybrid', hp: 78, atk: 19, mag: 20, def: 4, mdef: 7, xp: 46, gold: 22, minFloor: 3, biomes: ['biome_clock_tower', 'biome_arcane_library'], pattern: ['multi', 'fury', 'heavy'] },
  { name: 'Kitsune Espiritual', sprite: 'kitsune', types: ['fire', 'holy'], attackType: 'fire', atkStyle: 'magic', hp: 74, atk: 10, mag: 21, def: 3, mdef: 9, xp: 45, gold: 22, minFloor: 3, trait: 'burn', biomes: ['biome_arcane_library', 'biome_mushroom_forest'], pattern: ['debuff', 'drain_mp', 'heavy'] },
  { name: 'Serpente Naga', sprite: 'snake_person', types: ['poison', 'water'], attackType: 'poison', atkStyle: 'hybrid', hp: 74, atk: 16, mag: 17, def: 4, mdef: 6, xp: 38, gold: 18, minFloor: 2, trait: 'poison', biomes: ['biome_sunken_temple', 'biome_jungle'], pattern: ['debuff', 'multi', 'heavy'] },

  // Folclore Brasileiro (integrado aos biomas naturais e sombrios!)
  { name: 'Javali Selvagem', sprite: 'javali', types: ['earth'], attackType: 'neutral', atkStyle: 'physical', hp: 56, atk: 15, mag: 5, def: 4, mdef: 2, xp: 24, gold: 11, minFloor: 1, trait: 'bleed', biomes: ['biome_jungle', 'biome_mushroom_forest'], pattern: ['fury', 'attack', 'heavy'] },
  { name: 'Saci Travesso', sprite: 'saci', types: ['fire', 'lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 52, atk: 9, mag: 15, def: 2, mdef: 6, xp: 28, gold: 16, minFloor: 1, trait: 'burn', biomes: ['biome_jungle', 'biome_mushroom_forest'], pattern: ['multi', 'debuff', 'drain_mp'] },
  { name: 'Curupira Guardiao', sprite: 'curupira', types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'hybrid', hp: 66, atk: 16, mag: 16, def: 4, mdef: 5, xp: 34, gold: 16, minFloor: 2, trait: 'burn', biomes: ['biome_jungle', 'biome_mushroom_forest'], pattern: ['debuff', 'multi', 'heavy'] },
  { name: 'Iara das Aguas', sprite: 'iara', types: ['water'], attackType: 'water', atkStyle: 'magic', hp: 70, atk: 8, mag: 19, def: 3, mdef: 8, xp: 38, gold: 19, minFloor: 2, trait: 'chill', biomes: ['biome_sunken_temple', 'biome_jungle'], pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Vitoria-Regia Guardia', sprite: 'vitoria_regia_guardia', types: ['water', 'earth'], attackType: 'earth', atkStyle: 'magic', hp: 84, atk: 11, mag: 16, def: 7, mdef: 7, xp: 38, gold: 18, minFloor: 2, trait: 'poison', biomes: ['biome_sunken_temple', 'biome_jungle'], pattern: ['defend', 'debuff', 'attack'] },
  { name: 'Lobisomem da Mata', sprite: 'lobisomem', types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 82, atk: 21, mag: 9, def: 5, mdef: 4, xp: 42, gold: 20, minFloor: 2, evil: true, trait: 'bleed', biomes: ['biome_cemetery', 'biome_jungle'], pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Cuca Feiticeira', sprite: 'cuca', types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 86, atk: 12, mag: 22, def: 5, mdef: 8, xp: 46, gold: 22, minFloor: 3, evil: true, trait: 'poison', biomes: ['biome_mushroom_forest', 'biome_jungle'], pattern: ['debuff', 'drain_mp', 'heavy'] },
  { name: 'Mula Sem Cabeca', sprite: 'mula_sem_cabeca', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 88, atk: 20, mag: 20, def: 5, mdef: 6, xp: 46, gold: 22, minFloor: 3, evil: true, trait: 'burn', biomes: ['biome_cemetery', 'biome_lava'], pattern: ['fury', 'debuff', 'multi', 'heavy'] },
  { name: 'Pisadeira Sombria', sprite: 'pisadeira', types: ['cursed'], attackType: 'cursed', atkStyle: 'magic', hp: 74, atk: 12, mag: 21, def: 3, mdef: 8, xp: 42, gold: 20, minFloor: 2, evil: true, trait: 'chill', biomes: ['biome_cemetery', 'biome_arcane_library'], pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Capelobo', sprite: 'capelobo', types: ['cursed', 'earth'], attackType: 'cursed', atkStyle: 'physical', hp: 90, atk: 22, mag: 10, def: 6, mdef: 4, xp: 46, gold: 21, minFloor: 3, evil: true, trait: 'bleed', biomes: ['biome_jungle', 'biome_cemetery'], pattern: ['fury', 'debuff', 'heavy'] },
];

// ENCONTROS ESPECIAIS RAROS (Anomalias SCP, Criptideos, Lendas Urbanas e Easter Eggs!)
// Aparecem raramente (nao em toda run), concedendo Ouro/Almas extras + Loot Raro ou Cristal garantido!
export const RARE_ENCOUNTERS = [
  // Anomalias SCP
  { name: 'SCP-049 Medico da Peste', sprite: 'scp_049_plague_doctor', rareTag: 'ANOMALIA SCP', types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 96, atk: 11, mag: 21, def: 5, mdef: 8, xp: 52, gold: 34, minFloor: 2, evil: true, trait: 'poison', pattern: ['debuff', 'drain_mp', 'heavy'] },
  { name: 'SCP-173 A Estatua', sprite: 'scp_173_statue', rareTag: 'ANOMALIA SCP', types: ['earth', 'neutral'], attackType: 'earth', atkStyle: 'physical', hp: 106, atk: 24, mag: 8, def: 11, mdef: 5, xp: 56, gold: 36, minFloor: 2, trait: 'bleed', pattern: ['defend', 'heavy', 'multi'] },
  { name: 'SCP-096 O Timido', sprite: 'scp_096_shy_guy', rareTag: 'ANOMALIA SCP', types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 92, atk: 22, mag: 8, def: 4, mdef: 4, xp: 54, gold: 36, minFloor: 2, evil: true, trait: 'bleed', pattern: ['fury', 'fury', 'multi', 'heavy'] },
  { name: 'SCP-106 O Velho', sprite: 'scp_106_old_man', rareTag: 'ANOMALIA SCP', types: ['cursed', 'poison'], attackType: 'cursed', atkStyle: 'magic', hp: 104, atk: 13, mag: 22, def: 6, mdef: 9, xp: 58, gold: 38, minFloor: 3, evil: true, trait: 'poison', pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'SCP-087 Espectro da Escada', sprite: 'scp_087_ghost', rareTag: 'ANOMALIA SCP', types: ['cursed', 'water'], attackType: 'cursed', atkStyle: 'magic', hp: 88, atk: 9, mag: 20, def: 4, mdef: 9, xp: 50, gold: 34, minFloor: 2, evil: true, trait: 'chill', pattern: ['drain_mp', 'debuff', 'attack'] },
  { name: 'SCP-682 Reptil Indestrutivel', sprite: 'scp_682_reptile', rareTag: 'ANOMALIA SCP', types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 126, atk: 23, mag: 18, def: 9, mdef: 7, xp: 64, gold: 44, minFloor: 3, evil: true, trait: 'poison', pattern: ['defend', 'fury', 'heavy', 'multi'] },
  { name: 'SCP-939 Predador Mimico', sprite: 'scp_939_dog', rareTag: 'ANOMALIA SCP', types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'physical', hp: 96, atk: 21, mag: 12, def: 5, mdef: 5, xp: 52, gold: 34, minFloor: 2, evil: true, trait: 'bleed', pattern: ['multi', 'debuff', 'heavy'] },
  { name: 'SCP-999 Geleia Amigavel', sprite: 'scp_999_blob', rareTag: 'ENCONTRO BONUS', types: ['holy'], attackType: 'neutral', atkStyle: 'magic', hp: 64, atk: 5, mag: 6, def: 3, mdef: 3, xp: 45, gold: 55, minFloor: 2, evil: false, pattern: ['defend', 'attack', 'defend'] },
  // Criptideos & Lendas Urbanas
  { name: 'Siren Head', sprite: 'siren_head', rareTag: 'LENDARIO RARO', types: ['lightning', 'cursed'], attackType: 'lightning', atkStyle: 'hybrid', hp: 112, atk: 21, mag: 22, def: 6, mdef: 7, xp: 60, gold: 40, minFloor: 3, evil: true, trait: 'chill', pattern: ['drain_mp', 'multi', 'heavy'] },
  { name: 'Mothman', sprite: 'mothman', rareTag: 'CRIPTIDEO RARO', types: ['lightning', 'cursed'], attackType: 'lightning', atkStyle: 'magic', hp: 90, atk: 12, mag: 21, def: 4, mdef: 8, xp: 52, gold: 36, minFloor: 2, evil: true, pattern: ['debuff', 'multi', 'heavy'] },
  { name: 'Chupacabra', sprite: 'chupacabra', rareTag: 'CRIPTIDEO RARO', types: ['cursed', 'poison'], attackType: 'cursed', atkStyle: 'physical', hp: 84, atk: 20, mag: 10, def: 4, mdef: 4, xp: 48, gold: 34, minFloor: 2, evil: true, trait: 'bleed', pattern: ['multi', 'fury', 'debuff'] },
  { name: 'ET de Varginha', sprite: 'et_varginha', rareTag: 'ENCONTRO SECRETO', types: ['lightning', 'poison'], attackType: 'lightning', atkStyle: 'magic', hp: 82, atk: 9, mag: 21, def: 3, mdef: 9, xp: 52, gold: 42, minFloor: 2, evil: false, pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Chupa-Cu de Goianinha', sprite: 'chupa_cu_goianinha', rareTag: 'LENDA SECRETA', types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 92, atk: 22, mag: 12, def: 5, mdef: 5, xp: 55, gold: 44, minFloor: 2, evil: true, trait: 'bleed', pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Jackalope Mistico', sprite: 'jackalope', rareTag: 'TESOURO VIVO', types: ['earth', 'holy'], attackType: 'holy', atkStyle: 'physical', hp: 66, atk: 14, mag: 12, def: 3, mdef: 5, xp: 46, gold: 56, minFloor: 2, evil: false, pattern: ['multi', 'defend', 'attack'] },
  // Easter Eggs / Memes Raros
  { name: 'Doge Samurai', sprite: 'doge_samurai', rareTag: 'EASTER EGG', types: ['neutral', 'lightning'], attackType: 'lightning', atkStyle: 'physical', hp: 88, atk: 22, mag: 10, def: 6, mdef: 5, xp: 54, gold: 48, minFloor: 2, evil: false, trait: 'bleed', pattern: ['fury', 'multi', 'heavy'] },
  { name: 'Sapo Mago', sprite: 'frog_wizard', rareTag: 'EASTER EGG', types: ['water', 'lightning'], attackType: 'water', atkStyle: 'magic', hp: 80, atk: 8, mag: 22, def: 4, mdef: 8, xp: 52, gold: 46, minFloor: 2, evil: false, trait: 'chill', pattern: ['drain_mp', 'debuff', 'heavy'] },
  { name: 'Nyan Cat Cosmico', sprite: 'nyan_cat', rareTag: 'EASTER EGG', types: ['holy', 'lightning'], attackType: 'holy', atkStyle: 'magic', hp: 72, atk: 10, mag: 18, def: 3, mdef: 6, xp: 50, gold: 60, minFloor: 2, evil: false, pattern: ['multi', 'defend', 'heavy'] },
  { name: 'O Impostor', sprite: 'impostor', rareTag: 'EASTER EGG', types: ['fire', 'cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 86, atk: 23, mag: 11, def: 4, mdef: 4, xp: 52, gold: 45, minFloor: 2, evil: true, trait: 'bleed', pattern: ['multi', 'fury', 'heavy'] },
  { name: 'Goblin Trollface', sprite: 'trollface_goblin', rareTag: 'EASTER EGG', types: ['poison', 'neutral'], attackType: 'poison', atkStyle: 'physical', hp: 78, atk: 16, mag: 12, def: 4, mdef: 4, xp: 48, gold: 54, minFloor: 2, evil: false, trait: 'poison', pattern: ['debuff', 'multi', 'defend'] },
];

// 6 Chefes Fixos de Marco (Andares Multiplos de 5, todos com Fase 2 Desperta!)
// Apenas chefes mais frageis e com magia vital/sagrada/cosmica possuem canHeal: true (frequencia e potencia reduzidas).
export const MILESTONE_BOSSES = {
  5: { name: 'Dragao de Cinzas', sprite: 'boss_dragon', phase2Sprite: 'boss_dragon_phase2', hasPhase2: true, canHeal: false, types: ['fire', 'lightning'], attackType: 'fire', atkStyle: 'hybrid', hp: 280, atk: 29, mag: 30, def: 9, mdef: 9, special: 'Sopro Flamejante', trait: 'burn', evil: false, minionPool: ['Demonio Menor', 'Slime de Magma'], pattern: ['debuff', 'multi', 'summon_minion', 'heavy', 'fury', 'heavy'] },
  10: { name: 'Anubis, Senhor dos Mortos', sprite: 'anubis', hasPhase2: true, canHeal: true, types: ['cursed', 'holy'], attackType: 'cursed', atkStyle: 'hybrid', hp: 285, atk: 29, mag: 34, def: 8, mdef: 12, special: 'Balanca das Almas', trait: 'bleed', evil: true, minionPool: ['Mumia Antiga', 'Cavaleiro Osseo'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'heavy', 'multi', 'attack', 'debuff', 'charge_1'] },
  15: { name: 'Kraken Abissal', sprite: 'kraken', hasPhase2: true, canHeal: false, types: ['water', 'lightning'], attackType: 'water', atkStyle: 'hybrid', hp: 335, atk: 32, mag: 35, def: 11, mdef: 11, special: 'Maremoto Eletrico', trait: 'chill', evil: false, minionPool: ['Espectro Sifao', 'Espectro da Lanterna'], pattern: ['multi', 'drain_mp', 'summon_minion', 'debuff', 'heavy', 'multi'] },
  20: { name: 'Fenix Solar Imortal', sprite: 'phoenix', hasPhase2: true, canHeal: true, types: ['fire', 'holy'], attackType: 'fire', atkStyle: 'magic', hp: 305, atk: 24, mag: 38, def: 8, mdef: 13, special: 'Supernova Renascida', trait: 'burn', evil: false, minionPool: ['Slime de Magma', 'Sentinela Radiante'], pattern: ['debuff', 'fury', 'summon_minion', 'heavy', 'multi', 'debuff', 'heavy', 'charge_1'] },
  25: { name: 'Siren Head, Eco do Abismo', sprite: 'siren_head', hasPhase2: true, canHeal: false, types: ['lightning', 'cursed'], attackType: 'lightning', atkStyle: 'hybrid', hp: 355, atk: 36, mag: 38, def: 11, mdef: 12, special: 'Sirene Ensurdecedora', trait: 'chill', evil: true, minionPool: ['Espectro da Lanterna', 'Cavaleiro Osseo'], pattern: ['drain_mp', 'multi', 'summon_minion', 'fury', 'heavy', 'multi'] },
  30: { name: 'Olho do Abismo, Soberano Eterno', sprite: 'boss_abyss', hasPhase2: true, canHeal: true, types: ['cursed', 'lightning'], attackType: 'lightning', atkStyle: 'magic', hp: 365, atk: 32, mag: 44, def: 11, mdef: 14, special: 'Juizo do Abismo', trait: 'poison', evil: true, minionPool: ['Cultista de Sangue', 'Demonio Abissal'], pattern: ['fury', 'summon_minion', 'drain_mp', 'multi', 'heavy', 'debuff', 'heavy', 'charge_1'] },
};

// 6 Blocos Semiscriptados (Andares 1..4, 6..9, 11..14, 16..19, 21..24, 26..29):
// Cada bloco tem 6 opcoes distintas de Boss; 4 sao sorteados sem repeticao por bloco em cada run!
export const BOSS_BLOCKS = [
  // Bloco 1 (Andares 1 a 4): Catacumbas e Ruinas Classicas (fecha no A5 Dragao de Cinzas)
  [
    { name: 'Rei Goblin', sprite: 'boss_goblin', canHeal: false, types: ['earth', 'poison'], attackType: 'earth', atkStyle: 'physical', hp: 235, atk: 20, mag: 11, def: 7, mdef: 5, special: 'Grito de Guerra', trait: 'bleed', evil: false, minionPool: ['Goblin Saqueador', 'Goblin Xama'], pattern: ['attack', 'multi', 'summon_minion', 'heavy', 'defend', 'attack'] },
    { name: 'Lich Antigo', sprite: 'boss_lich', canHeal: true, types: ['cursed', 'water'], attackType: 'cursed', atkStyle: 'magic', hp: 205, atk: 12, mag: 22, def: 5, mdef: 9, special: 'Dreno Necrotico', trait: 'poison', evil: true, minionPool: ['Esqueleto Guerreiro', 'Espectro Sifao'], pattern: ['debuff', 'drain_mp', 'attack', 'summon_minion', 'heavy', 'multi', 'defend', 'charge_1'] },
    { name: 'Minotauro Rei', sprite: 'boss_minotaur', canHeal: false, types: ['earth', 'fire'], attackType: 'earth', atkStyle: 'physical', hp: 255, atk: 23, mag: 12, def: 9, mdef: 6, special: 'Machado Titanico', trait: 'bleed', evil: false, minionPool: ['Kobold Brutamontes', 'Goblin Blindado'], pattern: ['fury', 'heavy', 'summon_minion', 'multi', 'attack', 'heavy'] },
    { name: 'Golem de Magma', sprite: 'boss_golem', canHeal: false, types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'hybrid', hp: 270, atk: 22, mag: 21, def: 10, mdef: 8, special: 'Esmagamento Igneo', trait: 'burn', evil: false, minionPool: ['Slime de Magma', 'Armadura Animada'], pattern: ['defend', 'heavy', 'summon_minion', 'attack', 'fury', 'heavy'] },
    { name: 'Urso-Coruja Alfa', sprite: 'owlbear', canHeal: false, types: ['earth', 'neutral'], attackType: 'earth', atkStyle: 'physical', hp: 248, atk: 22, mag: 12, def: 8, mdef: 6, special: 'Investida Selvagem', trait: 'bleed', evil: false, minionPool: ['Goblin Saqueador', 'Kobold Lanceiro'], pattern: ['attack', 'fury', 'multi', 'summon_minion', 'heavy', 'attack'] },
    { name: 'Abominacao de Carne', sprite: 'flesh_golem', canHeal: false, types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'physical', hp: 262, atk: 21, mag: 18, def: 8, mdef: 7, special: 'Costura Profana', trait: 'poison', evil: true, minionPool: ['Esqueleto Guerreiro', 'Slime Acido'], pattern: ['defend', 'debuff', 'summon_minion', 'heavy', 'multi', 'attack'] },
  ],
  // Bloco 2 (Andares 6 a 9): Folclore, Selvas e Areias Miticas (fecha no A10 Anubis)
  [
    { name: 'Boitata Guardiao', sprite: 'boitata', canHeal: false, types: ['fire', 'earth'], attackType: 'fire', atkStyle: 'magic', hp: 335, atk: 22, mag: 32, def: 9, mdef: 11, special: 'Chama da Mata', trait: 'burn', evil: false, minionPool: ['Slime de Magma', 'Cultista Sombrio'], pattern: ['debuff', 'multi', 'summon_minion', 'heavy', 'attack', 'defend'] },
    { name: 'Esfinge do Deserto', sprite: 'sphinx', canHeal: true, types: ['earth', 'holy'], attackType: 'earth', atkStyle: 'magic', hp: 295, atk: 20, mag: 33, def: 7, mdef: 12, special: 'Enigma da Areia', trait: null, evil: false, minionPool: ['Mumia Antiga', 'Sentinela Radiante'], pattern: ['drain_mp', 'attack', 'summon_minion', 'heavy', 'multi', 'defend', 'drain_mp', 'charge_1'] },
    { name: 'Cerbero Infernal', sprite: 'cerberus', canHeal: false, types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'physical', hp: 355, atk: 33, mag: 20, def: 10, mdef: 8, special: 'Mordida Tripla', trait: 'burn', evil: true, minionPool: ['Demonio Menor', 'Esqueleto Guerreiro'], pattern: ['multi', 'fury', 'summon_minion', 'debuff', 'heavy', 'multi'] },
    { name: 'Fenrir Glacial', sprite: 'fenrir', canHeal: false, types: ['water', 'cursed'], attackType: 'water', atkStyle: 'physical', hp: 362, atk: 34, mag: 19, def: 10, mdef: 9, special: 'Uivo do Inverno', trait: 'chill', evil: true, minionPool: ['Slime Glacial', 'Espectro Sifao'], pattern: ['fury', 'multi', 'summon_minion', 'debuff', 'heavy', 'attack'] },
    { name: 'Grifo Soberano', sprite: 'griffin', canHeal: false, types: ['lightning', 'holy'], attackType: 'lightning', atkStyle: 'physical', hp: 348, atk: 33, mag: 24, def: 9, mdef: 10, special: 'Mergulho Trovejante', trait: 'bleed', evil: false, minionPool: ['Sentinela Radiante', 'Harpia Veloz'], pattern: ['multi', 'fury', 'summon_minion', 'heavy', 'attack', 'defend'] },
    { name: 'Basilisco Rei', sprite: 'basilisk', canHeal: false, types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 360, atk: 31, mag: 28, def: 11, mdef: 10, special: 'Presa Petrificante', trait: 'poison', evil: false, minionPool: ['Aranha Gigante', 'Slime Acido'], pattern: ['debuff', 'defend', 'summon_minion', 'heavy', 'multi', 'attack'] },
  ],
  // Bloco 3 (Andares 11 a 14): Abismos, Aguas Profundas e Maldicoes (fecha no A15 Kraken Abissal)
  [
    { name: 'Cuca Arquifeiticeira', sprite: 'cuca', canHeal: true, types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 305, atk: 19, mag: 34, def: 7, mdef: 12, special: 'Caldeirao Maldito', trait: 'poison', evil: true, minionPool: ['Slime Acido', 'Cultista de Sangue'], pattern: ['debuff', 'drain_mp', 'summon_minion', 'heavy', 'multi', 'debuff', 'attack', 'charge_1'] },
    { name: 'Hidra das Profundezas', sprite: 'hydra', canHeal: false, types: ['water', 'poison'], attackType: 'water', atkStyle: 'hybrid', hp: 380, atk: 31, mag: 32, def: 11, mdef: 11, special: 'Tres Cabecas', trait: 'poison', evil: false, minionPool: ['Slime Acido', 'Slime Glacial'], pattern: ['multi', 'defend', 'summon_minion', 'debuff', 'heavy', 'multi'] },
    { name: 'Medusa Imperatriz', sprite: 'medusa', canHeal: false, types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 350, atk: 22, mag: 35, def: 9, mdef: 12, special: 'Olhar Petrificante', trait: 'poison', evil: true, minionPool: ['Aranha Gigante', 'Cultista Sombrio'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'heavy', 'multi', 'debuff'] },
    { name: 'Mapinguari Ancestral', sprite: 'mapinguari', canHeal: false, types: ['earth', 'cursed'], attackType: 'earth', atkStyle: 'physical', hp: 395, atk: 36, mag: 16, def: 13, mdef: 8, special: 'Rugido da Selva', trait: 'bleed', evil: true, minionPool: ['Golem de Pedra', 'Kobold Brutamontes'], pattern: ['defend', 'fury', 'summon_minion', 'heavy', 'multi', 'heavy'] },
    { name: 'Capelobo Devorador', sprite: 'capelobo', canHeal: false, types: ['cursed', 'earth'], attackType: 'cursed', atkStyle: 'physical', hp: 385, atk: 35, mag: 20, def: 11, mdef: 9, special: 'Faro Sanguinario', trait: 'bleed', evil: true, minionPool: ['Cultista de Sangue', 'Lobisomem da Mata'], pattern: ['fury', 'multi', 'summon_minion', 'heavy', 'debuff', 'attack'] },
    { name: 'Imperatriz Naga', sprite: 'snake_person', canHeal: false, types: ['water', 'poison'], attackType: 'water', atkStyle: 'magic', hp: 365, atk: 26, mag: 35, def: 10, mdef: 11, special: 'Mare Peconhenta', trait: 'poison', evil: false, minionPool: ['Homem-Lagarto', 'Slime Glacial'], pattern: ['debuff', 'multi', 'summon_minion', 'drain_mp', 'heavy', 'multi'] },
  ],
  // Bloco 4 (Andares 16 a 19): Senhores da Noite e Lendas Miticas (fecha no A20 Fenix Solar Imortal)
  [
    { name: 'Quimera Alfa', sprite: 'chimera', canHeal: false, types: ['fire', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 375, atk: 33, mag: 33, def: 11, mdef: 10, special: 'Furia Tricefala', trait: 'poison', evil: false, minionPool: ['Demonio Menor', 'Aranha Gigante'], pattern: ['debuff', 'multi', 'summon_minion', 'fury', 'heavy', 'multi'] },
    { name: 'Conde Vampiro', sprite: 'vampire', canHeal: true, types: ['cursed'], attackType: 'cursed', atkStyle: 'hybrid', hp: 320, atk: 31, mag: 34, def: 8, mdef: 11, special: 'Banquete Carmesim', trait: 'bleed', evil: true, minionPool: ['Cultista de Sangue', 'Morcego Eletrico'], pattern: ['debuff', 'drain_mp', 'summon_minion', 'multi', 'heavy', 'debuff', 'multi', 'charge_1'] },
    { name: 'Oni Shogun', sprite: 'oni', canHeal: false, types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'physical', hp: 392, atk: 37, mag: 22, def: 12, mdef: 9, special: 'Clava Demoniaca', trait: 'burn', evil: true, minionPool: ['Demonio Abissal', 'Cavaleiro Osseo'], pattern: ['fury', 'heavy', 'summon_minion', 'multi', 'defend', 'heavy'] },
    { name: 'Valquiria Suprema', sprite: 'valkyrie', canHeal: false, types: ['holy', 'lightning'], attackType: 'holy', atkStyle: 'hybrid', hp: 380, atk: 34, mag: 34, def: 11, mdef: 12, special: 'Julgamento Celeste', trait: null, evil: false, minionPool: ['Sentinela Radiante', 'Armadura Animada'], pattern: ['defend', 'multi', 'summon_minion', 'fury', 'heavy', 'attack'] },
    { name: 'Kitsune de Nove Caudas', sprite: 'kitsune', canHeal: true, types: ['fire', 'holy'], attackType: 'fire', atkStyle: 'magic', hp: 315, atk: 22, mag: 37, def: 7, mdef: 13, special: 'Chama Raposa Astral', trait: 'burn', evil: false, minionPool: ['Espectro da Lanterna', 'Sentinela Radiante'], pattern: ['drain_mp', 'multi', 'summon_minion', 'debuff', 'heavy', 'attack', 'multi', 'charge_1'] },
    { name: 'Arquidemonio da Forja', sprite: 'elite_demon_lord', canHeal: false, types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 395, atk: 35, mag: 34, def: 12, mdef: 11, special: 'Chama do Abismo', trait: 'burn', evil: true, minionPool: ['Demonio Abissal', 'Slime de Magma'], pattern: ['fury', 'debuff', 'summon_minion', 'heavy', 'multi', 'heavy'] },
  ],
  // Bloco 5 (Andares 21 a 24): Titans e Fendas Dimensionais (fecha no A25 Siren Head)
  [
    { name: 'Manticora Real', sprite: 'manticore', canHeal: false, types: ['fire', 'poison'], attackType: 'poison', atkStyle: 'physical', hp: 390, atk: 36, mag: 24, def: 11, mdef: 10, special: 'Chuva de Espinhos', trait: 'poison', evil: false, minionPool: ['Demonio Abissal', 'Aranha Gigante'], pattern: ['multi', 'debuff', 'summon_minion', 'fury', 'heavy', 'multi'] },
    { name: 'Ciclope Tita', sprite: 'cyclops', canHeal: false, types: ['earth'], attackType: 'earth', atkStyle: 'physical', hp: 415, atk: 39, mag: 16, def: 14, mdef: 8, special: 'Terremoto Colossal', trait: 'bleed', evil: false, minionPool: ['Golem de Pedra', 'Armadura Animada'], pattern: ['defend', 'fury', 'summon_minion', 'heavy', 'attack', 'heavy'] },
    { name: 'Devorador de Mentes Ancestral', sprite: 'mind_flayer', canHeal: true, types: ['cursed', 'lightning'], attackType: 'cursed', atkStyle: 'magic', hp: 330, atk: 19, mag: 40, def: 7, mdef: 14, special: 'Colapso Mental', trait: 'chill', evil: true, minionPool: ['Espectro Sifao', 'Cultista de Sangue'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'heavy', 'multi', 'drain_mp', 'debuff', 'charge_1'] },
    { name: 'Tengu Lorde dos Ventos', sprite: 'tengu', canHeal: false, types: ['lightning'], attackType: 'lightning', atkStyle: 'hybrid', hp: 380, atk: 35, mag: 36, def: 10, mdef: 12, special: 'Furacao Eletrico', trait: 'bleed', evil: false, minionPool: ['Espectro da Lanterna', 'Morcego Eletrico'], pattern: ['multi', 'fury', 'summon_minion', 'heavy', 'defend', 'multi'] },
    { name: 'Mothman Profeta do Vazio', sprite: 'mothman', canHeal: false, types: ['cursed', 'lightning'], attackType: 'lightning', atkStyle: 'hybrid', hp: 385, atk: 33, mag: 37, def: 10, mdef: 12, special: 'Pressagio Rubro', trait: 'chill', evil: true, minionPool: ['Espectro Sifao', 'Morcego Eletrico'], pattern: ['debuff', 'multi', 'summon_minion', 'drain_mp', 'heavy', 'multi'] },
    { name: 'Olho Tirano Arcano', sprite: 'floating_eye', canHeal: false, types: ['cursed', 'lightning'], attackType: 'cursed', atkStyle: 'magic', hp: 395, atk: 20, mag: 40, def: 10, mdef: 14, special: 'Raio Desintegrador', trait: 'burn', evil: true, minionPool: ['Cultista de Sangue', 'Armadura Animada'], pattern: ['drain_mp', 'multi', 'summon_minion', 'heavy', 'debuff', 'heavy'] },
  ],
  // Bloco 6 (Andares 26 a 29): Camara de Contencao Profunda SCP (fecha no A30 Olho do Abismo)
  [
    { name: 'SCP-049 Doutor da Peste', sprite: 'scp_049_plague_doctor', canHeal: true, types: ['poison', 'cursed'], attackType: 'poison', atkStyle: 'magic', hp: 340, atk: 22, mag: 39, def: 8, mdef: 13, special: 'A Cura Final', trait: 'poison', evil: true, minionPool: ['Esqueleto Guerreiro', 'Cultista de Sangue'], pattern: ['debuff', 'drain_mp', 'summon_minion', 'heavy', 'multi', 'debuff', 'attack', 'charge_1'] },
    { name: 'SCP-106 O Velho do Abismo', sprite: 'scp_106_old_man', canHeal: false, types: ['cursed', 'poison'], attackType: 'cursed', atkStyle: 'magic', hp: 400, atk: 26, mag: 40, def: 11, mdef: 14, special: 'Dimensao de Bolso', trait: 'poison', evil: true, minionPool: ['Espectro Sifao', 'Demonio Abissal'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'heavy', 'defend', 'multi'] },
    { name: 'SCP-096 O Timido Enfurecido', sprite: 'scp_096_shy_guy', canHeal: false, types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 395, atk: 42, mag: 20, def: 10, mdef: 10, special: 'Furia Incontrolavel', trait: 'bleed', evil: true, minionPool: ['Cavaleiro Osseo', 'Demonio Abissal'], pattern: ['fury', 'multi', 'summon_minion', 'fury', 'heavy', 'multi'] },
    { name: 'SCP-682 Reptil Indestrutivel', sprite: 'scp_682_reptile', canHeal: false, types: ['earth', 'poison'], attackType: 'poison', atkStyle: 'hybrid', hp: 425, atk: 39, mag: 34, def: 14, mdef: 12, special: 'Adaptacao Absoluta', trait: 'poison', evil: true, minionPool: ['Golem de Pedra', 'Demonio Abissal'], pattern: ['defend', 'fury', 'summon_minion', 'heavy', 'multi', 'heavy'] },
    { name: 'SCP-939 Matriarca das Vozes', sprite: 'scp_939_dog', canHeal: false, types: ['cursed', 'poison'], attackType: 'cursed', atkStyle: 'physical', hp: 405, atk: 41, mag: 24, def: 12, mdef: 10, special: 'Eco Predatorio', trait: 'bleed', evil: true, minionPool: ['Demonio Abissal', 'Cultista de Sangue'], pattern: ['multi', 'fury', 'summon_minion', 'heavy', 'debuff', 'multi'] },
    { name: 'SCP-087 Entidade da Escadaria', sprite: 'scp_087_ghost', canHeal: false, types: ['cursed', 'water'], attackType: 'cursed', atkStyle: 'magic', hp: 395, atk: 24, mag: 42, def: 10, mdef: 14, special: 'Abismo Sem Fim', trait: 'chill', evil: true, minionPool: ['Espectro Sifao', 'Cavaleiro Osseo'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'multi', 'heavy', 'drain_mp'] },
  ],
];

// Lista completa dos 42 Chefes Principais (36 de bloco + 6 de marco) para Modo Infinito e consultas globais
export const BOSSES = [
  ...BOSS_BLOCKS[0], MILESTONE_BOSSES[5],
  ...BOSS_BLOCKS[1], MILESTONE_BOSSES[10],
  ...BOSS_BLOCKS[2], MILESTONE_BOSSES[15],
  ...BOSS_BLOCKS[3], MILESTONE_BOSSES[20],
  ...BOSS_BLOCKS[4], MILESTONE_BOSSES[25],
  ...BOSS_BLOCKS[5], MILESTONE_BOSSES[30],
];

// CHEFES SECRETOS (raros e com condicoes ocultas, nem todo jogador casual encontra!
// Derrotar um Chefe Secreto garante Equipamento Lendario + Pedra de Encantamento!)
export const SECRET_BOSSES = [
  { name: 'Mula Sem Cabeca Infernal', sprite: 'mula_sem_cabeca', secretTag: 'CHEFE SECRETO', minFloor: 6, canHeal: false, types: ['fire', 'cursed'], attackType: 'fire', atkStyle: 'hybrid', hp: 360, atk: 32, mag: 32, def: 10, mdef: 10, special: 'Galope das Brasas', trait: 'burn', evil: true, minionPool: ['Demonio Menor', 'Cultista Sombrio'], pattern: ['fury', 'debuff', 'summon_minion', 'multi', 'heavy', 'multi'] },
  { name: 'SCP-173 A Estatua Absoluta', sprite: 'scp_173_statue', secretTag: 'CHEFE SECRETO', minFloor: 7, canHeal: false, types: ['earth', 'neutral'], attackType: 'earth', atkStyle: 'physical', hp: 380, atk: 37, mag: 16, def: 14, mdef: 9, special: 'Piscar Mortal', trait: 'bleed', evil: false, minionPool: ['Armadura Animada', 'Golem de Pedra'], pattern: ['defend', 'heavy', 'multi', 'heavy', 'attack'] },
  { name: 'Doge Samurai, Mestre da Lamina', sprite: 'doge_samurai', secretTag: 'CHEFE SECRETO', minFloor: 8, canHeal: false, types: ['neutral', 'lightning'], attackType: 'lightning', atkStyle: 'physical', hp: 368, atk: 38, mag: 20, def: 11, mdef: 10, special: 'Corte Relampago', trait: 'bleed', evil: false, minionPool: ['Cavaleiro Osseo', 'Sentinela Radiante'], pattern: ['fury', 'multi', 'heavy', 'defend', 'multi'] },
  { name: 'ET de Varginha, Soberano Estelar', sprite: 'et_varginha', secretTag: 'CHEFE SECRETO', minFloor: 11, canHeal: false, types: ['lightning', 'poison'], attackType: 'lightning', atkStyle: 'magic', hp: 372, atk: 20, mag: 38, def: 9, mdef: 14, special: 'Feixe Cosmico', trait: 'chill', evil: false, minionPool: ['Espectro Sifao', 'Cultista Sombrio'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'heavy', 'multi', 'drain_mp'] },
  { name: 'Chupa-Cu de Goianinha, Terror Noturno', sprite: 'chupa_cu_goianinha', secretTag: 'CHEFE SECRETO', minFloor: 12, peasantBoost: true, canHeal: false, types: ['cursed'], attackType: 'cursed', atkStyle: 'physical', hp: 385, atk: 38, mag: 24, def: 11, mdef: 10, special: 'Emboscada da Meia-Noite', trait: 'bleed', evil: true, minionPool: ['Cultista de Sangue', 'Esqueleto Arqueiro'], pattern: ['fury', 'multi', 'summon_minion', 'heavy', 'debuff', 'multi'] },
  { name: 'Sapo Mago Arquiarcanista', sprite: 'frog_wizard', secretTag: 'CHEFE SECRETO', minFloor: 14, canHeal: true, types: ['water', 'lightning'], attackType: 'water', atkStyle: 'magic', hp: 325, atk: 20, mag: 40, def: 8, mdef: 14, special: 'Diluvio Arcano', trait: 'chill', evil: false, minionPool: ['Slime Glacial', 'Espectro da Lanterna'], pattern: ['drain_mp', 'debuff', 'summon_minion', 'multi', 'heavy', 'drain_mp', 'attack', 'charge_1'] },
  { name: 'Nyan Cat, Entidade Cosmica', sprite: 'nyan_cat', secretTag: 'CHEFE ULTRA SECRETO', minFloor: 18, hasPhase2: true, canHeal: true, types: ['holy', 'lightning'], attackType: 'holy', atkStyle: 'magic', hp: 335, atk: 26, mag: 42, def: 9, mdef: 14, special: 'Arco-Iris Estelar', trait: 'burn', evil: false, minionPool: ['Sentinela Radiante', 'Espectro da Lanterna'], pattern: ['multi', 'fury', 'summon_minion', 'heavy', 'multi', 'attack', 'heavy', 'charge_1'] },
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
export const COSMIC_MAX_UPGRADE_LVL = 5;

export const EQUIP_RARITIES = [
  { id: 'common', label: 'Comum', color: '#cfd6e6', mult: 1.0, sell: 14, maxEnchants: 1 },
  { id: 'uncommon', label: 'Incomum', color: '#58e083', mult: 1.24, sell: 24, maxEnchants: 1 },
  { id: 'rare', label: 'Raro', color: '#59a6ff', mult: 1.50, sell: 38, maxEnchants: 1 },
  { id: 'legendary', label: 'Lendario', color: '#ffae2b', mult: 1.82, sell: 68, maxEnchants: 2 },
  { id: 'cosmic', label: 'Cosmico', color: '#d870ff', mult: 2.32, sell: 210, maxEnchants: 3, isCosmic: true },
];

export function isCosmicEquip(item) {
  return Boolean(item && (item.isCosmic || item.rarity === 4));
}

export function getItemMaxUpgrade(item) {
  return isCosmicEquip(item) ? COSMIC_MAX_UPGRADE_LVL : MAX_UPGRADE_LVL;
}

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
    bonus2: '+16 Barreira inicial e +3 DEF',
    bonus3: 'Pele Petrificada (-20% dano recebido, +3 ESC/andar e reflete 45% do dano)',
  },
  phoenix: {
    id: 'phoenix', name: 'Fenix', elementType: 'fire', color: '#ff944d',
    pieces: { helmet: 'Diadema de Brasas', armor: 'Manto Incandescente', accessory: 'Colar de Cinzas' },
    bonus2: '+14% dano em habilidades e +20 HP',
    bonus3: 'Chama Viva (55% chance de Queimar nos golpes e cura 7% HP ao vencer)',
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
    bonus2: '+22 MP Max e +4 MP por turno',
    bonus3: 'Fluxo Supremo (-2 custo de MP e +15% dano em habilidades)',
  },
  shadow: {
    id: 'shadow', name: 'Vibora', elementType: 'poison', color: '#85ff9e',
    pieces: { helmet: 'Capuz da Vibora', armor: 'Veste Venenosa', accessory: 'Colar da Peconha' },
    bonus2: '+12% Esquiva e +15 MP Max',
    bonus3: 'Vulto Ilusorio (1 Esquiva Ilusoria inicial, -8% dano recebido e +18% dano em alvos c/ penalidade)',
  },
  seraph: {
    id: 'seraph', name: 'Serafim', elementType: 'holy', color: '#fff5b8',
    pieces: { helmet: 'Coroa Radiante', armor: 'Armadura Sagrada', accessory: 'Colar da Aurora' },
    bonus2: '+22 HP Max e +9% Roubo de Vida',
    bonus3: 'Luz Protetora (purifica penalidades, -10% dano recebido e +25% cura/barreira)',
  },
  skeleton: {
    id: 'skeleton', name: 'Esqueleto', elementType: 'cursed', color: '#d89eff',
    pieces: { helmet: 'Cranio Coroado', armor: 'Costelas de Osso', accessory: 'Colar Necrotico' },
    bonus2: '+10% Critico e +8% Esquiva',
    bonus3: 'Pacto Osseo (revive 1x por andar com 40% de Vida e +15% Perfuracao)',
  },
  gladiator: {
    id: 'gladiator', name: 'Gladiador', elementType: 'neutral', color: '#d9b589',
    pieces: { helmet: 'Elmo de Gladiador', armor: 'Couraca de Arena', accessory: 'Colar do Campeao' },
    bonus2: '+4 ATQ Fisico e +10% Critico',
    bonus3: 'Furia da Arena (+22% Penetracao de Armadura e +12% Roubo de Vida)',
  },
  sentinel: {
    id: 'sentinel', name: 'Sentinela', elementType: 'neutral', color: '#b8c4d8',
    pieces: { helmet: 'Elmo de Aco Real', armor: 'Armadura de Placas', accessory: 'Medalhao da Guarda' },
    bonus2: '+4 DEF, +4 DEFM e +18 HP Max',
    bonus3: 'Baluarte Inabalavel (+24 Barreira inicial, -14% dano e converte 30% DEF em ATQ/MAG)',
  },
  wanderer: {
    id: 'wanderer', name: 'Andarilho', elementType: 'neutral', color: '#c9b79c',
    pieces: { helmet: 'Capuz do Andarilho', armor: 'Manto do Andarilho', accessory: 'Amuleto da Estrada' },
    bonus2: '+10% Esquiva, +15% Efeito de Pocoes e +14 MP Max',
    bonus3: 'Instinto de Sobrevivencia (+25% preservar pocao, cura 7% HP ao vencer e +4 MP/turno)',
  },
  cosmic: {
    id: 'cosmic', name: 'Cosmico', elementType: 'neutral', color: '#d870ff', isCosmicSet: true, maxPieces: 4,
    pieces: {
      weapon: 'Lamina Astral do Vazio',
      helmet: 'Coroa Singular do Cosmos',
      armor: 'Manto Nebular do Infinito',
      accessory: 'Orbe Astral do Infinito',
    },
    bonus2: '+5 ATQ/MAG, +4 DEF/DEFM e +24 HP/MP Max',
    bonus3: 'Convergencia Astral (+18% dano em habilidades, +8% Roubo de Vida, -12% dano recebido e +4 MP/turno)',
    bonus4: 'Singularidade Plena (+10% Critico/Esquiva, +20% Penetracao de Armadura e +25 Barreira inicial)',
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
    { name: 'Adaga Vampirica', attackType: 'cursed', effect: 'vamp', effectLabel: 'Maldito | Roubo de Vida (13%)', build: (p) => ({ atk: Math.max(2, Math.round(2.5 * p)), lifesteal: 0.13 }) },
  ],
  ...EXTRA_WEAPON_TEMPLATES,
};

const ARMOR_SET_KEYS = Object.keys(ARMOR_SETS).filter((k) => k !== 'cosmic');

export const STARTER_GEAR = {
  warrior: {
    weapon: { id: 'st_w', slot: 'weapon', name: 'Espada Enferrujada', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Arma inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 2 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_wa', slot: 'armor', name: 'Couraca Gasta', rarity: 0, setId: 'gargoyle', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, maxHp: 6 }, sell: 6 },
    accessory: null,
  },
  mage: {
    weapon: { id: 'st_m', slot: 'weapon', name: 'Cajado Rachado', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Cajado inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mag: 2, maxMp: 4 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_ma', slot: 'armor', name: 'Tunica Puida', rarity: 0, setId: 'arcane', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 2, maxHp: 6, maxMp: 4 }, sell: 6 },
    accessory: null,
  },
  rogue: {
    weapon: { id: 'st_r', slot: 'weapon', name: 'Adaga Cega', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Adaga inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 2, crit: 0.03 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_ra', slot: 'armor', name: 'Veste Remendada', rarity: 0, setId: 'shadow', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 2, mdef: 2, dodge: 0.04, startShield: 8 }, sell: 6 },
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
      dropFloor: floor,
      attackType: finalType,
      weaponEffect: tpl.effect,
      effectLabel: finalLabel,
      upgradeLvl,
      spentGold: 0,
      enchants: [],
      stats,
      sell: Math.round(rInfo.sell * (0.80 + (floor - 1) * 0.08 + upgradeLvl * 0.15)),
      buyPrice: Math.round(rInfo.sell * 4.4 * (1 + (floor - 1) * 0.16 + Math.max(0, floor - 8) * 0.09 + upgradeLvl * 0.18)),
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
    dropFloor: floor,
    setId,
    elementType: hasArmorType ? setObj.elementType : 'neutral',
    upgradeLvl,
    spentGold: 0,
    enchants: [],
    stats,
    sell: Math.round(rInfo.sell * (0.80 + (floor - 1) * 0.08 + upgradeLvl * 0.15)),
    buyPrice: Math.round(rInfo.sell * 4.4 * (1 + (floor - 1) * 0.16 + Math.max(0, floor - 8) * 0.09 + upgradeLvl * 0.18)),
  };
}

// Equipamento Cosmico Exclusivo (Raridade 4 com Aura Roxa, Set Proprio Omni-Atributos p/ qualquer build, Refino ate +5!)
export function generateCosmicEquipment(floor, forcedSlot = null) {
  const slot = forcedSlot || EQUIP_SLOTS[Math.floor(Math.random() * EQUIP_SLOTS.length)].id;
  const rarity = 4;
  const rInfo = EQUIP_RARITIES[4];
  const setObj = ARMOR_SETS.cosmic;
  const power = (1 + (Math.max(1, floor) - 1) * 0.40) * rInfo.mult;
  const upgradeLvl = Math.random() < 0.18 ? 1 : 0;

  let stats;
  if (slot === 'weapon') {
    stats = {
      atk: Math.max(5, Math.round(2.30 * power)),
      mag: Math.max(5, Math.round(2.30 * power)),
      def: Math.max(2, Math.round(0.75 * power)),
      mdef: Math.max(2, Math.round(0.75 * power)),
      maxHp: Math.round(5.5 * power),
      maxMp: Math.round(5.0 * power),
      crit: Number(Math.min(0.14, 0.04 + 0.008 * power).toFixed(2)),
      dodge: Number(Math.min(0.12, 0.03 + 0.007 * power).toFixed(2)),
    };
    return {
      id: `cos_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
      slot: 'weapon',
      name: setObj.pieces.weapon,
      rarity,
      dropFloor: floor,
      isCosmic: true,
      setId: 'cosmic',
      attackType: 'neutral',
      weaponEffect: 'arcane',
      effectLabel: 'Cosmico | Omni-Atributos + +3 MP/turno (Refina ate +5)',
      upgradeLvl,
      spentGold: 0,
      enchants: [],
      stats,
      sell: Math.round(160 * (1 + (Math.max(1, floor) - 1) * 0.09 + upgradeLvl * 0.18)),
      buyPrice: Math.round(2400 + Math.max(1, floor) * 135 + upgradeLvl * 450),
    };
  }

  if (slot === 'helmet') {
    stats = {
      def: Math.max(3, Math.round(1.65 * power)),
      mdef: Math.max(3, Math.round(1.65 * power)),
      atk: Math.max(2, Math.round(0.95 * power)),
      mag: Math.max(2, Math.round(0.95 * power)),
      maxHp: Math.round(7.5 * power),
      maxMp: Math.round(7.5 * power),
      crit: Number(Math.min(0.12, 0.03 + 0.007 * power).toFixed(2)),
      dodge: Number(Math.min(0.12, 0.03 + 0.007 * power).toFixed(2)),
    };
  } else if (slot === 'armor') {
    stats = {
      def: Math.max(4, Math.round(2.15 * power)),
      mdef: Math.max(4, Math.round(2.15 * power)),
      atk: Math.max(2, Math.round(1.05 * power)),
      mag: Math.max(2, Math.round(1.05 * power)),
      maxHp: Math.round(12.5 * power),
      maxMp: Math.round(8.0 * power),
      crit: Number(Math.min(0.12, 0.03 + 0.007 * power).toFixed(2)),
      dodge: Number(Math.min(0.12, 0.03 + 0.007 * power).toFixed(2)),
    };
  } else {
    stats = {
      atk: Math.max(3, Math.round(1.25 * power)),
      mag: Math.max(3, Math.round(1.25 * power)),
      def: Math.max(2, Math.round(1.05 * power)),
      mdef: Math.max(2, Math.round(1.05 * power)),
      maxHp: Math.round(8.5 * power),
      maxMp: Math.round(8.5 * power),
      crit: Number(Math.min(0.18, 0.05 + 0.013 * power).toFixed(2)),
      dodge: Number(Math.min(0.18, 0.05 + 0.013 * power).toFixed(2)),
    };
  }

  return {
    id: `cos_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
    slot,
    name: setObj.pieces[slot],
    rarity,
    dropFloor: floor,
    isCosmic: true,
    setId: 'cosmic',
    elementType: 'neutral',
    effectLabel: 'Cosmico | Omni-Atributos p/ qualquer build (Refina ate +5)',
    upgradeLvl,
    spentGold: 0,
    enchants: [],
    stats,
    sell: Math.round(160 * (1 + (Math.max(1, floor) - 1) * 0.09 + upgradeLvl * 0.18)),
    buyPrice: Math.round(2400 + Math.max(1, floor) * 135 + upgradeLvl * 450),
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
  { id: 'crys_fury', name: 'Pedra da Furia', kind: 'offensive', icon: 'enchants/pedra_furia', desc: '+3 ATQ Fisico e +3 MAG.', bonus: { atk: 3, mag: 3 }, tag: 'Furia', effect: null, sell: 32 },
  { id: 'crys_might', name: 'Pedra da Forca', kind: 'offensive', icon: 'enchants/pedra_forca', desc: '+5 ATQ Fisico.', bonus: { atk: 5 }, tag: 'Forca', effect: null, sell: 34 },
  { id: 'crys_wisdom', name: 'Pedra da Sabedoria', kind: 'offensive', icon: 'enchants/pedra_sabedoria', desc: '+5 MAG (Ataque Magico).', bonus: { mag: 5 }, tag: 'Sabedoria', effect: null, sell: 34 },
  { id: 'crys_blood', name: 'Pedra Sanguinaria', kind: 'offensive', icon: 'enchants/pedra_sanguinaria', desc: '+6% Critico e aplica Sangramento.', bonus: { crit: 0.06 }, tag: 'Sanguinario', effect: 'bleed', sell: 36 },
  { id: 'crys_arcane', name: 'Pedra Arcana', kind: 'offensive', icon: 'enchants/pedra_arcana', desc: '+14 MP Max, +2 MAG e +12% dano em habilidades.', bonus: { maxMp: 14, mag: 2, skillDmgPct: 0.12 }, tag: 'Arcano', effect: null, sell: 36 },
  { id: 'crys_wall', name: 'Pedra da Muralha', kind: 'defensive', icon: 'enchants/pedra_muralha', desc: '+3 DEF, +3 DEFM e +10 Barreira inicial.', bonus: { def: 3, mdef: 3, startShield: 10 }, tag: 'Muralha', effect: null, sell: 32 },
  { id: 'crys_iron', name: 'Pedra de Ferro', kind: 'defensive', icon: 'enchants/pedra_ferro', desc: '+5 DEF Fisica.', bonus: { def: 5 }, tag: 'Ferro', effect: null, sell: 34 },
  { id: 'crys_ward', name: 'Pedra do Aegis', kind: 'defensive', icon: 'enchants/pedra_aegis', desc: '+5 DEFM (Defesa Magica).', bonus: { mdef: 5 }, tag: 'Aegis', effect: null, sell: 34 },
  { id: 'crys_vital', name: 'Pedra Vital', kind: 'defensive', icon: 'enchants/pedra_vital', desc: '+22 HP Maximo e -6% dano recebido.', bonus: { maxHp: 22, dmgReduction: 0.06 }, tag: 'Vital', effect: null, sell: 36 },
  { id: 'crys_ghost', name: 'Pedra Espectral', kind: 'defensive', icon: 'enchants/pedra_espectral', desc: '+8% Esquiva.', bonus: { dodge: 0.08 }, tag: 'Espectral', effect: null, sell: 32 },
  { id: 'crys_vamp', name: 'Pedra da Graca', kind: 'defensive', icon: 'enchants/pedra_graca', desc: '+7% Roubo de Vida, +2 DEF e +2 DEFM.', bonus: { lifesteal: 0.07, def: 2, mdef: 2 }, tag: 'Vampirico', effect: null, sell: 38 },
];

// Poucas Pedras Raras de Imbuicao (apenas ~22% dos drops de pedra) que realmente mudam o TIPO do item!
export const TYPE_IMBUE_CRYSTALS = [
  { id: 'crys_imbue_fire', name: 'Pedra Elemental: Fogo', kind: 'offensive', icon: 'enchants/pedra_elemental_fogo', desc: 'RARA: muda o tipo da Arma/Armadura para FOGO + +2 ATQ/MAG e Queimadura.', bonus: { atk: 2, mag: 2 }, tag: 'Tipo: Fogo', effect: 'burn', setType: 'fire', sell: 46 },
  { id: 'crys_imbue_water', name: 'Pedra Elemental: Agua', kind: 'defensive', icon: 'enchants/pedra_elemental_agua', desc: 'RARA: muda o tipo da Arma/Armadura para AGUA + +14 MP Max e +2 DEFM.', bonus: { maxMp: 14, mdef: 2 }, tag: 'Tipo: Agua', effect: null, setType: 'water', sell: 46 },
  { id: 'crys_imbue_holy', name: 'Pedra Oculta: Sagrado', kind: 'defensive', icon: 'enchants/pedra_oculta_sagrado', desc: 'RARA: muda o tipo da Arma/Armadura para SAGRADO + +6% Roubo de Vida.', bonus: { lifesteal: 0.06 }, tag: 'Tipo: Sagrado', effect: 'holy', setType: 'holy', sell: 48 },
  { id: 'crys_imbue_poison', name: 'Pedra Oculta: Veneno', kind: 'offensive', icon: 'enchants/pedra_oculta_veneno', desc: 'RARA: muda o tipo da Arma/Armadura para VENENO + aplica Veneno.', bonus: { crit: 0.04 }, tag: 'Tipo: Veneno', effect: 'poison', setType: 'poison', sell: 46 },
];

const SET_PIECE_ICONS = {
  gargoyle: { helmet: 'sets/gargula_elmo', armor: 'sets/gargula_couraca', accessory: 'sets/gargula_colar' },
  phoenix: { helmet: 'sets/fenix_diadema', armor: 'sets/fenix_manto', accessory: 'sets/fenix_colar' },
  glacier: { helmet: 'sets/geleira_elmo', armor: 'sets/geleira_cota', accessory: 'sets/geleira_colar' },
  arcane: { helmet: 'sets/tempestade_tiara', armor: 'sets/tempestade_tunica', accessory: 'sets/tempestade_colar' },
  shadow: { helmet: 'sets/vibora_capuz', armor: 'sets/vibora_veste', accessory: 'sets/vibora_colar' },
  seraph: { helmet: 'sets/serafim_coroa', armor: 'sets/serafim_armadura', accessory: 'sets/serafim_colar' },
  skeleton: { helmet: 'sets/esqueleto_cranio', armor: 'sets/esqueleto_costelas', accessory: 'sets/esqueleto_colar' },
  gladiator: { helmet: 'sets/gladiador_elmo', armor: 'sets/gladiador_couraca', accessory: 'sets/gladiador_colar' },
  sentinel: { helmet: 'sets/sentinela_elmo', armor: 'sets/sentinela_armadura', accessory: 'sets/sentinela_medalhao' },
  wanderer: { helmet: 'sets/andarilho_capuz', armor: 'sets/andarilho_manto', accessory: 'sets/andarilho_amuleto' },
  cosmic: { weapon: 'sets/cosmico_arma', helmet: 'sets/cosmico_elmo', armor: 'sets/cosmico_manto', accessory: 'sets/cosmico_orbe' },
};

export function rollRandomCrystal() {
  const pool = Math.random() < 0.22 ? TYPE_IMBUE_CRYSTALS : ENCHANT_CRYSTALS;
  const base = pool[Math.floor(Math.random() * pool.length)];
  return { ...base, uid: `cry_${Date.now()}_${Math.floor(Math.random() * 9999)}`, itemKind: 'crystal' };
}

export function getEquipIconKey(item) {
  if (!item) return 'item_armor';
  if (item.setId && SET_PIECE_ICONS[item.setId] && SET_PIECE_ICONS[item.setId][item.slot]) {
    return SET_PIECE_ICONS[item.setId][item.slot];
  }
  if (item.slot === 'weapon') {
    const n = (item.name || '').toLowerCase();
    if (n.includes('alambique') || n.includes('frasco')) return 'item_pot_poison';
    if (n.includes('grimorio')) return 'item_grimoire';
    if (n.includes('varinha')) return 'item_wand';
    if (n.includes('besta')) return 'item_crossbow';
    if (n.includes('arco')) return 'item_bow';
    if (n.includes('machado') || n.includes('foice')) return 'item_axe';
    if (n.includes('lanca') || n.includes('forcado')) return 'item_spear';
    if (n.includes('katana')) return 'item_katana';
    if (n.includes('chicote')) return 'item_whip';
    if (n.includes('cajado') || n.includes('galho') || n.includes('totem') || n.includes('cetro') || n.includes('orbe') || n.includes('regua')) return 'item_staff';
    if (n.includes('adaga') || n.includes('pistola')) return 'item_dagger';
    if (n.includes('maca') || n.includes('clava') || n.includes('martelo') || n.includes('frigideira') || n.includes('chave') || n.includes('incensario') || n.includes('canhao')) return 'item_mace';
    return 'item_sword';
  }
  if (item.setId && SET_PIECE_ICONS[item.setId] && SET_PIECE_ICONS[item.setId][item.slot]) {
    return SET_PIECE_ICONS[item.setId][item.slot];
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

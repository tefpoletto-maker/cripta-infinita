// 5 Novas Classes Jogaveis (V8):
// - Bruxo (Familiar / Maldicao -> Necromante / Warlock)
// - Explorador (Armadilhas / Tiro Critico -> Cacador / Patrulheiro)
// - Druida (Natureza / Animismo -> Xama / Guardiao Espiritual)
// - Clerigo (Exorcista / Benzedeiro -> Sacerdote / Inquisidor)
// - Campones (Classe Desafio especial: 5 Oficios em escada Nv.1-5, 20 escolhas livres!)

export const EXTRA_HERO_CLASSES = [
  // ==========================================
  // CLASSE 4: BRUXO (Desbloqueavel)
  // ==========================================
  {
    id: 'bruxo',
    name: 'Bruxo',
    sprite: 'warlock_base',
    unlock: { mode: 'paid_or_souls', soulsCost: 450, priceLabel: 'R$ 6,90' },
    role: 'Pactos sombrios, familiares e maldicoes (tecnica)',
    stats: { hp: 56, mp: 48, atk: 5, mag: 10, def: 3, mdef: 4, crit: 0.09, dodge: 0.05 },
    levelGrowth: { maxHp: 3, maxMp: 2, magOdd: 1 },
    baseSkill: {
      id: 'bx_base', name: 'Seta Sombria', mp: 0, type: 'attack_regen', category: 'magic',
      attackType: 'weapon', targetMode: 'single', mult: 1.04, mpGain: 4,
      desc: 'Disparo oculto que restaura 4 MP. Usa o tipo da Arma equipada.',
    },
    baseDefenseSkill: {
      id: 'bx_def0', name: 'Manto Oculto', mp: 6, type: 'starter_defend', category: 'defense',
      attackType: 'cursed', targetMode: 'self', shieldBase: 14, guardPct: 0.30, isStarterDefense: true,
      desc: 'Defesa inicial: +14 Barreira e reduz 30% do dano recebido neste turno.',
    },
    branches: {
      A: {
        id: 'A', name: 'Evocacao (Familiar)', tag: 'Aliados Sombrios',
        desc: 'Invoca Familiares e mortos-vivos com barra de vida para lutar e absorver dano.',
        nodes: {
          1: {
            name: 'Invocar Diabrete', kind: 'active_passive',
            summary: 'Ativa (Evoca Diabrete de Fogo + pulso igneo) + Passiva (+15% HP em Evocacoes).',
            passiveBonus: { summonHpPct: 0.15 },
            skill: {
              id: 'bx_a1', name: 'Invocar Diabrete', mp: 14, type: 'summon_custom', category: 'magic',
              attackType: 'fire', targetMode: 'self', summonKind: 'imp', strikeMult: 1.08,
              desc: 'Invoca Diabrete de Fogo e dispara pulso igneo no alvo.',
            },
          },
          3: { name: 'Laco Sombrio', kind: 'passive', summary: 'Evocacoes +30% ATQ; com aliado vivo, sofre -12% dano e Seta Sombria ganha +38% dano perfurante e Dreno!', passiveBonus: { summonPower: 0.30 }, flag: 'bx_link' },
          5: {
            name: 'Erguer Esqueleto', kind: 'active',
            summary: 'Ativa (Evoca Esqueleto Maldito + +12 Barreira + pulso sombrio).',
            skill: {
              id: 'bx_a5', name: 'Erguer Esqueleto', mp: 15, type: 'summon_custom', category: 'magic',
              attackType: 'cursed', targetMode: 'self', summonKind: 'skeleton', shieldBase: 12, strikeMult: 1.14,
              desc: 'Invoca Esqueleto Maldito tanque (+12 Barreira) e golpeia o alvo.',
            },
          },
          7: { name: 'Pacto das Legioes', kind: 'passive', summary: 'Evocacoes ganham +35% HP Maximo e curam 10% do dano delas ao Bruxo.', passiveBonus: { summonHpPct: 0.35 }, flag: 'bx_summon_leech' },
          9: { name: 'Senhor dos Familiares', kind: 'capstone', summary: 'Estrela: +20 MP Max e evocacoes causam +35% dano.', passiveBonus: { maxMp: 20, summonPower: 0.35 } },
        },
      },
      B: {
        id: 'B', name: 'Maldicao (Debuffs)', tag: 'Pragas e Corrupcao',
        desc: 'Empilha Veneno, Queimadura, Sangramento e Gelo para corroer grupos inteiros.',
        nodes: {
          1: {
            name: 'Praga Maldita', kind: 'active_passive',
            summary: 'Ativa (Maldito, 2 Alvos + Veneno e Gelo) + Passiva (+25% dano de Veneno).',
            passiveBonus: { poisonPower: 0.25 },
            skill: {
              id: 'bx_b1', name: 'Praga Maldita', mp: 13, type: 'curse_wave', category: 'magic',
              attackType: 'cursed', targetMode: 'multi2', mult: 1.12,
              desc: 'Amaldicoa ate 2 inimigos aplicando Veneno e Congelamento.',
            },
          },
          3: { name: 'Agonia Persistente', kind: 'passive', summary: 'Queimadura, Veneno e Sangramento causam +35% dano.', passiveBonus: { poisonPower: 0.35, burnPower: 0.35, bleedPower: 0.35 } },
          5: {
            name: 'Detonar Maldicao', kind: 'active',
            summary: 'Ativa (Maldito, TODOS): causa dano extra para cada penalidade ativa nos alvos.',
            skill: {
              id: 'bx_b5', name: 'Detonar Maldicao', mp: 20, type: 'curse_detonate', category: 'magic',
              attackType: 'cursed', targetMode: 'all', mult: 1.05,
              desc: 'Atinge TODOS os inimigos com +40% dano por debuff ativo em cada um.',
            },
          },
          7: { name: 'Olho do Tormento', kind: 'passive', summary: 'Inimigos com 2+ penalidades sofrem +25% dano de todas as fontes.', flag: 'bx_torment' },
          9: { name: 'Maldicao Suprema', kind: 'capstone', summary: 'Estrela: +4 MAG e ataques basicos aplicam Veneno e Queimadura.', passiveBonus: { mag: 4 }, flag: 'bx_basic_curse' },
        },
      },
    },
    prestiges: {
      necromancer: {
        id: 'necromancer', name: 'Necromante', sprite: 'necromancer',
        tag: 'Esqueletos, Zumbis e Dreno de Vida',
        desc: 'Mestre dos mortos-vivos com alta sustentacao sugando vida e mantendo exercito de esqueletos e zumbis.',
        modSummary: 'Magias ganham [Dreno] (recuperam 10% do dano como Vida) e chance de erguer Zumbi.',
        passiveName: 'Colheita de Almas',
        passiveDesc: '+10% Roubo de Vida, +3 MAG, ignora 22% da defesa e +10 HP ao vencer combate.',
        passiveBonus: { lifesteal: 0.10, postCombatHeal: 10, maxHp: 18, mag: 3, armorPierce: 0.22 },
        skillMods: { magic: { tag: 'Dreno', minorHealPct: 0.10, necroRaise: true } },
        nodes: {
          11: {
            name: 'Sifao Necrotico', kind: 'active',
            summary: 'Ativa (Maldito, 2 Alvos): drena 35% do dano como Vida e evoca Zumbi resistente.',
            skill: {
              id: 'nc_11', name: 'Sifao Necrotico', mp: 22, cd: 1, type: 'necro_siphon', category: 'magic',
              attackType: 'cursed', targetMode: 'multi2', mult: 1.28, summonKind: 'zombie',
              desc: 'Suga vida de ate 2 alvos e ergue um Zumbi. Recarga: 1t.',
            },
          },
          13: { name: 'Ossos Reforcados', kind: 'passive', summary: 'Mortos-vivos ganham +40% HP e +25% ATQ.', passiveBonus: { summonHpPct: 0.40, summonPower: 0.25 } },
          15: { name: 'Pacto Funebre', kind: 'passive', summary: 'Ao receber cura, gera metade do valor em Barreira.', flag: 'nc_overheal_shield' },
          17: { name: 'Toque da Tumba', kind: 'passive', summary: '+18% dano em habilidades e +8% Roubo de Vida.', passiveBonus: { skillDmgPct: 0.18, lifesteal: 0.08 } },
          19: { name: 'Lorde Lich', kind: 'passive', summary: '+24 HP Max, +18 MP Max e +3 MP por turno.', passiveBonus: { maxHp: 24, maxMp: 18, turnMpRegen: 3 } },
          20: {
            name: 'Exercito dos Mortos', kind: 'ultimate',
            summary: 'ULTIMATE (Maldito, TODOS): ergue 2 Mortos-Vivos e drena vida de TODOS os inimigos!',
            ultimate: {
              id: 'nc_ult', name: 'Exercito dos Mortos', mp: 44, cooldown: 10, type: 'necro_ult', category: 'magic',
              attackType: 'cursed', targetMode: 'all', mult: 2.25,
              desc: 'Invoca Esqueleto + Zumbi e drena vida de TODOS os oponentes.',
            },
          },
        },
      },
      warlock: {
        id: 'warlock', name: 'Warlock', sprite: 'warlock',
        tag: 'Pacto de Sangue, Risco Alto e Sacrificio',
        desc: 'Paga propria vida e se deixa vulneravel para liberar poder brutal, e sacrifica evocacoes para explodir ou curar.',
        modSummary: 'Magias ganham [Pacto]: +25% dano e perfuracao, custando 4% de HP atual.',
        passiveName: 'Preco do Abismo',
        passiveDesc: '+24% dano bruto, +12% Critico e +6% Roubo de Vida. Quanto menor sua Vida, maior o dano.',
        passiveBonus: { skillDmgPct: 0.24, crit: 0.12, mag: 4, lifesteal: 0.06 },
        skillMods: { magic: { tag: 'Pacto', bloodPricePct: 0.04, bonusMult: 0.25, pierceBonus: 0.3 } },
        nodes: {
          11: {
            name: 'Sacrificio Infernal', kind: 'active',
            summary: 'Ativa (Fogo, TODOS, Recarga 1t): explode 1 evocacao viva causando dano massivo em TODOS.',
            skill: {
              id: 'wl_11', name: 'Sacrificio Infernal', mp: 20, cd: 1, type: 'warlock_explode', category: 'magic',
              attackType: 'fire', targetMode: 'all', mult: 2.0,
              desc: 'Sacrifica 1 evocacao para explodir TODOS com Fogo. Recarga: 1t.',
            },
          },
          13: {
            name: 'Devorar Familiar', kind: 'active',
            summary: 'Ativa (Proprio): sacrifica 1 evocacao para curar 45% HP + +20 MP e ganhar Furia.',
            skill: {
              id: 'wl_13', name: 'Devorar Familiar', mp: 10, type: 'warlock_consume', category: 'magic',
              attackType: 'cursed', targetMode: 'self',
              desc: 'Consome 1 evocacao viva para recuperar 45% HP, +20 MP e +30% ATQ no proximo golpe.',
            },
          },
          15: { name: 'Dor em Poder', kind: 'passive', summary: 'Pagar vida ou sofrer debuff concede +35% ATQ no proximo turno.', flag: 'wl_pain_power' },
          17: { name: 'Chama do Caos', kind: 'passive', summary: 'Aplica Queimadura em si (1t) ao usar Pacto, mas +40% dano critico.', passiveBonus: { critMultBonus: 0.40 }, flag: 'wl_chaos_burn' },
          19: { name: 'Avatar Abissal', kind: 'passive', summary: '+8 MAG, +15% Critico e +20 MP Maximo.', passiveBonus: { mag: 8, crit: 0.15, maxMp: 20 } },
          20: {
            name: 'Apocalipse de Sangue', kind: 'ultimate',
            summary: 'ULTIMATE (Fogo, TODOS): sacrifica 20% HP e todas evocacoes em explosao cataclismica!',
            ultimate: {
              id: 'wl_ult', name: 'Apocalipse de Sangue', mp: 41, cooldown: 10, type: 'warlock_ult', category: 'magic',
              attackType: 'fire', targetMode: 'all', mult: 3.2,
              desc: 'Paga sangue (e explode evocacoes extras) causando dano colossal em TODOS!',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 5: EXPLORADOR (Desbloqueavel)
  // ==========================================
  {
    id: 'ranger',
    name: 'Explorador',
    sprite: 'ranger',
    unlock: { mode: 'paid_or_souls', soulsCost: 450, priceLabel: 'R$ 6,90' },
    role: 'Armadilhas taticas, tiros multiplos e companheiro animal',
    stats: { hp: 56, mp: 42, atk: 10, mag: 6, def: 2, mdef: 2, crit: 0.14, dodge: 0.11 },
    levelGrowth: { maxHp: 3, maxMp: 2, atkOdd: 1, dodge: 0.01 },
    baseSkill: {
      id: 'rn_base', name: 'Disparo Preciso', mp: 0, type: 'attack_regen', category: 'physical',
      attackType: 'weapon', targetMode: 'single', mult: 1.0, mpGain: 3, bonusCrit: 0.08,
      desc: 'Flecha certeira sem custo que restaura 3 MP. Usa o tipo da Arma.',
    },
    baseDefenseSkill: {
      id: 'rn_def0', name: 'Rolamento Agil', mp: 5, type: 'starter_evade', category: 'defense',
      attackType: 'neutral', targetMode: 'self', dodgeBonus: 0.45, shieldBase: 6, isStarterDefense: true,
      desc: 'Evasao inicial: +45% Esquiva neste turno e +6 Barreira contra ataques pesados.',
    },
    branches: {
      A: {
        id: 'A', name: 'Armadilhas', tag: 'Debuff, Stun e Elemental',
        desc: 'Domina o terreno com armadilhas de Fogo, Gelo, Terra e atordoamento em area.',
        nodes: {
          1: {
            name: 'Armadilha de Espinhos', kind: 'active_passive',
            summary: 'Ativa (Terra, 2 Alvos + Stun/Sangra) + Passiva (+2 DEF, +10 MP Max).',
            passiveBonus: { def: 2, maxMp: 10 },
            skill: {
              id: 'rn_a1', name: 'Armadilha de Espinhos', mp: 13, cd: 1, type: 'heavy_stun', category: 'physical',
              attackType: 'earth', targetMode: 'multi2', mult: 1.10, stunChance: 0.35, applyBleed: 2,
              desc: 'Prende ate 2 inimigos com chance de Stun e Sangramento. Recarga: 1t.',
            },
          },
          3: { name: 'Mecanismo Elemental', kind: 'passive', summary: 'Armadilhas e habilidades causam +18% dano e aplicam Congelamento.', passiveBonus: { skillDmgPct: 0.18 }, flag: 'rn_trap_chill' },
          5: {
            name: 'Mina Elemental', kind: 'active',
            summary: 'Ativa (Fogo, TODOS, Recarga 1t): detona armadilha ignea queimando TODOS.',
            skill: {
              id: 'rn_a5', name: 'Mina Elemental', mp: 20, cd: 1, type: 'burn', category: 'physical',
              attackType: 'fire', targetMode: 'all', mult: 1.18,
              desc: 'Explode armadilha de Fogo em TODOS + Queimadura. Recarga: 1t.',
            },
          },
          7: { name: 'Campo Minado', kind: 'passive', summary: 'Comeca combate com +12 Barreira e +16% dano contra alvos com debuff.', passiveBonus: { startShield: 12, comboBonus: 0.16 } },
          9: { name: 'Engenheiro de Caca', kind: 'capstone', summary: 'Estrela: -1 custo de MP e +10% Esquiva.', passiveBonus: { mpDiscount: 1, dodge: 0.10 } },
        },
      },
      B: {
        id: 'B', name: 'Tiro Critico', tag: 'Sangramento e Multi-Ataques',
        desc: 'Rajadas de flechas no mesmo turno com sangramento e criticos letais.',
        nodes: {
          1: {
            name: 'Rajada Dupla', kind: 'active_passive',
            summary: 'Ativa (2 Flechas + Sangramento) + Passiva (+8% Critico).',
            passiveBonus: { crit: 0.08 },
            skill: {
              id: 'rn_b1', name: 'Rajada Dupla', mp: 12, type: 'multi', category: 'physical',
              attackType: 'weapon', targetMode: 'multi2', hits: 2, mult: 0.85, applyBleed: 2,
              desc: 'Dispara 2 flechas velozes que aplicam Sangramento.',
            },
          },
          3: { name: 'Flecha Farpada', kind: 'passive', summary: 'Sangramento causa +50% dano e +10% Critico.', passiveBonus: { bleedPower: 0.50, crit: 0.10 } },
          5: {
            name: 'Chuva de Flechas', kind: 'active',
            summary: 'Ativa (TODOS): 2 saraivadas de flechas atingindo todos os inimigos.',
            skill: {
              id: 'rn_b5', name: 'Chuva de Flechas', mp: 21, cd: 1, type: 'multi', category: 'physical',
              attackType: 'weapon', targetMode: 'all', hits: 2, mult: 0.65, bonusCrit: 0.12,
              desc: 'Saraivada critica que acerta TODOS os inimigos. Recarga: 1t.',
            },
          },
          7: { name: 'Olho de Falcao', kind: 'passive', summary: 'Multiplicador de critico +0.30x e perfura 28% da defesa.', passiveBonus: { critMultBonus: 0.30, armorPierce: 0.28 } },
          9: { name: 'Atirador Implacavel', kind: 'capstone', summary: 'Estrela: +12% Critico e criticos recuperam 4 MP (1x/turno).', passiveBonus: { crit: 0.12 }, flag: 'rg_crit_mp' },
        },
      },
    },
    prestiges: {
      hunter: {
        id: 'hunter', name: 'Cacador', sprite: 'hunter',
        tag: 'Municao Elemental Seletiva + Armadilhas + Lobo',
        desc: 'Alterna o tipo elemental das flechas (Fogo/Agua/Raio/Veneno) contra cada alvo, arma mais armadilhas e chama Lobo.',
        modSummary: 'Ataques usam a Municao Elemental selecionada e liberam Companheiro Lobo.',
        passiveName: 'Mestre da Caca',
        passiveDesc: 'Comeca todo combate com Lobo aliado e +20% dano em ataques Super Efetivos (1,25x).',
        passiveBonus: { atk: 3, crit: 0.08 },
        flag: 'hunter_start_wolf',
        skillMods: { attack: { tag: 'Municao', usesHunterAmmo: true } },
        nodes: {
          11: {
            name: 'Trocar Municao', kind: 'active',
            summary: 'Ativa (0 MP): alterna o tipo dos disparos entre Fogo, Agua, Raio e Veneno + dispara!',
            skill: {
              id: 'ht_11', name: 'Flecha Elemental', mp: 7, type: 'hunter_cycle_ammo', category: 'physical',
              attackType: 'fire', targetMode: 'single', mult: 1.35,
              desc: 'Gira sua municao (Fogo > Agua > Raio > Veneno) e atira no alvo selecionado!',
            },
          },
          13: { name: 'Armadilheiro Nato', kind: 'passive', summary: 'Habilidades aplicam Stun (18%) e +18% dano em armadilhas.', passiveBonus: { skillDmgPct: 0.18 }, flag: 'ht_trap_master' },
          15: {
            name: 'Rede de Armadilhas', kind: 'active',
            summary: 'Ativa (Terra, TODOS, Recarga 2t): atordoa, sangra e enfraquece TODOS.',
            skill: {
              id: 'ht_15', name: 'Rede de Armadilhas', mp: 22, cd: 2, type: 'heavy_stun', category: 'physical',
              attackType: 'earth', targetMode: 'all', mult: 1.15, stunChance: 0.35, applyBleed: 3,
              desc: 'Armadilhas em TODOS com chance de Stun e Sangramento. Recarga: 2t.',
            },
          },
          17: { name: 'Lobo Rastreador', kind: 'passive', summary: 'Companheiro animal ganha +30% HP e +25% ATQ.', passiveBonus: { summonHpPct: 0.30, summonPower: 0.25 } },
          19: { name: 'Presa Marcada', kind: 'passive', summary: '+6 ATQ e +12% Critico.', passiveBonus: { atk: 6, crit: 0.12 } },
          20: {
            name: 'Cacada Elemental', kind: 'ultimate',
            summary: 'ULTIMATE (TODOS): dispara flechas de Fogo, Agua, Raio e Veneno em TODOS os inimigos!',
            ultimate: {
              id: 'ht_ult', name: 'Cacada Elemental', mp: 41, cooldown: 10, type: 'hunter_ult', category: 'physical',
              attackType: 'lightning', targetMode: 'all', mult: 2.4,
              desc: 'Saraivada multielemental que aplica Queimadura, Gelo e Veneno em TODOS.',
            },
          },
        },
      },
      warden: {
        id: 'warden', name: 'Patrulheiro', sprite: 'warden',
        tag: 'Vinculo Animal Forte + Criticos Letais',
        desc: 'Luta em sincronia total com seu Lobo Companheiro, ampliando vida/ataque da fera e criticos.',
        modSummary: 'Ataques ganham [Matilha]: aumentam Critico e curam seu Companheiro Animal.',
        passiveName: 'Vinculo Selvagem',
        passiveDesc: 'Comeca todo combate com Lobo Alfa (+35% HP/ATQ) e +12% Critico.',
        passiveBonus: { crit: 0.12, summonHpPct: 0.35, summonPower: 0.35 },
        flag: 'hunter_start_wolf',
        skillMods: { attack: { tag: 'Matilha', bonusCrit: 0.10, healSummons: 10 } },
        nodes: {
          11: {
            name: 'Chamado da Matilha', kind: 'active',
            summary: 'Ativa (Evoca Lobo Alfa, Recarga 2t): invoca Lobo + Barreira.',
            skill: {
              id: 'wd_11', name: 'Chamado da Matilha', mp: 20, cd: 2, type: 'summon_custom', category: 'physical',
              attackType: 'earth', targetMode: 'self', summonKind: 'wolf', shieldBase: 14,
              desc: 'Evoca Lobo Alfa resistente e concede Barreira. Recarga: 2t.',
            },
          },
          13: { name: 'Instinto Sincronizado', kind: 'passive', summary: 'Companheiros atacam 2x se o alvo estiver sangrando ou com debuff.', flag: 'ev_double_strike' },
          15: { name: 'Presas Criticas', kind: 'passive', summary: '+0.35x multiplicador de critico e +8% Esquiva.', passiveBonus: { critMultBonus: 0.35, dodge: 0.08 } },
          17: { name: 'Guarda Fiel', kind: 'passive', summary: 'Enquanto houver Companheiro vivo, voce sofre 18% menos dano.', flag: 'ev_symbiotic' },
          19: { name: 'Lider da Floresta', kind: 'passive', summary: '+5 ATQ, +12% Critico e +30% ATQ das evocacoes.', passiveBonus: { atk: 5, crit: 0.12, summonPower: 0.30 } },
          20: {
            name: 'Furia da Matilha', kind: 'ultimate',
            summary: 'ULTIMATE (2 Alvos): invoca Lobo Alfa + 3 disparos criticos perfurantes!',
            ultimate: {
              id: 'wd_ult', name: 'Furia da Matilha', mp: 41, cooldown: 10, type: 'warden_ult', category: 'physical',
              attackType: 'weapon', targetMode: 'multi2', mult: 1.2,
              desc: 'Chama Lobo Alfa e desfere saraivada critica perfurante em ate 2 alvos.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 6: DRUIDA (Desbloqueavel)
  // ==========================================
  {
    id: 'druid',
    name: 'Druida',
    sprite: 'druid',
    unlock: { mode: 'paid_or_souls', soulsCost: 500, priceLabel: 'R$ 7,90' },
    role: 'Magia da natureza (Terra e cura) ou evocacao de animais',
    stats: { hp: 60, mp: 48, atk: 7, mag: 10, def: 3, mdef: 3, crit: 0.09, dodge: 0.07 },
    levelGrowth: { maxHp: 3, maxMp: 2, magOdd: 1 },
    baseSkill: {
      id: 'dr_base', name: 'Chicote de Vinha', mp: 0, type: 'attack_regen', category: 'magic',
      attackType: 'weapon', targetMode: 'single', mult: 1.02, mpGain: 4,
      desc: 'Golpe natural sem custo que restaura 4 MP. Usa o tipo do Cajado.',
    },
    baseDefenseSkill: {
      id: 'dr_def0', name: 'Casca de Carvalho', mp: 5, type: 'starter_defend', category: 'defense',
      attackType: 'earth', targetMode: 'self', shieldBase: 15, healBase: 6, guardPct: 0.25, isStarterDefense: true,
      desc: 'Defesa inicial: +15 Barreira, +6 HP e reduz 25% do dano recebido neste turno.',
    },
    branches: {
      A: {
        id: 'A', name: 'Magia da Natureza', tag: 'Terra e Cura',
        desc: 'Combina impactos de Terra com regeneracao natural e barreiras de casca.',
        nodes: {
          1: {
            name: 'Raizes Esmagadoras', kind: 'active_passive',
            summary: 'Ativa (Terra, 2 Alvos + cura leve) + Passiva (+16 HP Max, +2 DEF).',
            passiveBonus: { maxHp: 16, def: 2 },
            skill: {
              id: 'dr_a1', name: 'Raizes Esmagadoras', mp: 15, type: 'nature_strike', category: 'magic',
              attackType: 'earth', targetMode: 'multi2', mult: 1.32, healBase: 12,
              desc: 'Esmaga ate 2 inimigos com Terra e regenera sua Vida.',
            },
          },
          3: { name: 'Seiva Curativa', kind: 'passive', summary: 'Curas +20% mais fortes e recupera 8 HP ao vencer cada combate.', passiveBonus: { healPower: 0.20, postCombatHeal: 8 } },
          5: {
            name: 'Terremoto Vivo', kind: 'active',
            summary: 'Ativa (Terra, TODOS, Recarga 1t): abala todos os inimigos com perfuracao e chance de Stun.',
            skill: {
              id: 'dr_a5', name: 'Terremoto Vivo', mp: 21, cd: 1, type: 'heavy_stun', category: 'magic',
              attackType: 'earth', targetMode: 'all', mult: 1.28, stunChance: 0.42, pierceBonus: 0.20,
              desc: 'Onda sismica perfurante de Terra em TODOS com chance de Stun. Recarga: 1t.',
            },
          },
          7: { name: 'Pele de Carvalho', kind: 'passive', summary: '+4 DEF e +14 Barreira inicial todo combate.', passiveBonus: { def: 4, startShield: 14 } },
          9: { name: 'Bencao da Floresta', kind: 'capstone', summary: 'Estrela: +18 HP Max, +14 MP Max e +2 MP por turno.', passiveBonus: { maxHp: 18, maxMp: 14, turnMpRegen: 2 } },
        },
      },
      B: {
        id: 'B', name: 'Animismo', tag: 'Evocacao de Animais',
        desc: 'Evoca feras da floresta com barra de vida para lutar e proteger o Druida.',
        nodes: {
          1: {
            name: 'Invocar Lobo', kind: 'active_passive',
            summary: 'Ativa (Evoca Lobo de Terra) + Passiva (+20% HP em Evocacoes).',
            passiveBonus: { summonHpPct: 0.20 },
            skill: {
              id: 'dr_b1', name: 'Invocar Lobo', mp: 15, type: 'summon_custom', category: 'magic',
              attackType: 'earth', targetMode: 'self', summonKind: 'wolf', strikeMult: 1.05,
              desc: 'Evoca Lobo da floresta e ataca o alvo com raizes.',
            },
          },
          3: { name: 'Uivo da Selva', kind: 'passive', summary: 'Evocacoes ganham +35% ATQ e +15% HP Maximo.', passiveBonus: { summonPower: 0.35, summonHpPct: 0.15 } },
          5: {
            name: 'Invocar Espirito Guardiao', kind: 'active',
            summary: 'Ativa (Evoca Espirito de Agua + Barreira + pulso espiritual).',
            skill: {
              id: 'dr_b5', name: 'Espirito da Mata', mp: 18, type: 'summon_custom', category: 'magic',
              attackType: 'water', targetMode: 'self', summonKind: 'spirit', shieldBase: 14, strikeMult: 1.08,
              desc: 'Evoca Espirito Guardiao de Agua (+14 Barreira) e ataca o alvo.',
            },
          },
          7: { name: 'Comunhao Animal', kind: 'passive', summary: 'Enquanto houver evocacao viva, voce sofre 22% menos dano.', flag: 'ev_symbiotic' },
          9: { name: 'Alma Selvagem', kind: 'capstone', summary: 'Estrela: evocacoes atacam 2x em alvos com debuff e +30% ATQ.', passiveBonus: { summonPower: 0.30 }, flag: 'ev_double_strike' },
        },
      },
    },
    prestiges: {
      shaman: {
        id: 'shaman', name: 'Xama', sprite: 'shaman',
        tag: 'Magias Elementais + Transformacao em Fera',
        desc: 'Domina os 4 elementos e assume a Forma Bestial em combate com enorme forca fisica e resistencia.',
        modSummary: 'Magias ganham [Totem]: +25% dano elemental e fortalecem sua Forma Bestial.',
        passiveName: 'Totem dos Elementos',
        passiveDesc: '+25% dano em habilidades elementais e +18 HP Maximo.',
        passiveBonus: { skillDmgPct: 0.25, maxHp: 18, mag: 3, atk: 2 },
        skillMods: { magic: { tag: 'Totem', bonusMult: 0.22 } },
        nodes: {
          11: {
            name: 'Forma de Fera', kind: 'active',
            summary: 'Ativa (Terra, 1 Alvo + Transforma, Recarga 2t): vira Fera por 4t (+45% ATQ, +4 DEF, +24 ESC)!',
            skill: {
              id: 'sh_11', name: 'Forma de Fera', mp: 20, cd: 2, type: 'shaman_beast', category: 'magic',
              attackType: 'earth', targetMode: 'single', mult: 1.25, shieldBase: 24,
              desc: 'Ataca com Terra e assume Forma Bestial (4t): +45% ATQ, +4 DEF e +24 ESC. Recarga: 2t.',
            },
          },
          13: {
            name: 'Tempestade Elemental', kind: 'active',
            summary: 'Ativa (Raio, TODOS, Recarga 1t): choque elemental em todos os inimigos.',
            skill: {
              id: 'sh_13', name: 'Tempestade Elemental', mp: 22, cd: 1, type: 'pierce', category: 'magic',
              attackType: 'lightning', targetMode: 'all', mult: 1.55,
              desc: 'Descarga de Raio perfurante em TODOS. Recarga: 1t.',
            },
          },
          15: { name: 'Furia Bestial', kind: 'passive', summary: 'Em Forma de Fera, golpes curam 15% do dano e +15% Critico.', flag: 'sh_beast_fury' },
          17: { name: 'Harmonia Elemental', kind: 'passive', summary: '+18 MP Max e +2 MP por turno.', passiveBonus: { maxMp: 18, turnMpRegen: 2 } },
          19: { name: 'Xama Ancestral', kind: 'passive', summary: '+6 MAG e +22% dano em habilidades.', passiveBonus: { mag: 6, skillDmgPct: 0.22 } },
          20: {
            name: 'Cataclismo Primal', kind: 'ultimate',
            summary: 'ULTIMATE (Terra, TODOS): entra em Forma de Fera + esmaga TODOS com Terra e Raio!',
            ultimate: {
              id: 'sh_ult', name: 'Cataclismo Primal', mp: 44, cooldown: 10, type: 'shaman_ult', category: 'magic',
              attackType: 'earth', targetMode: 'all', mult: 2.55,
              desc: 'Ativa Forma Bestial (4t) e devasta TODOS os inimigos com forca primal.',
            },
          },
        },
      },
      spirit_guardian: {
        id: 'spirit_guardian', name: 'Guardiao Espiritual', sprite: 'spirit_guardian',
        tag: 'Evocacoes Poderosas e Sustentacao',
        desc: 'Amplia drasticamente vida e poder das evocacoes enquanto cura a si mesmo e seus espiritos.',
        modSummary: 'Magias ganham [Espiritual]: curam voce e todas evocacoes vivas em +14 HP.',
        passiveName: 'Santuario dos Espiritos',
        passiveDesc: '+55% HP e +48% ATQ em evocacoes, +3 MAG, ignora 22% da defesa e +25% cura.',
        passiveBonus: { summonHpPct: 0.55, summonPower: 0.48, healPower: 0.25, mag: 3, armorPierce: 0.22 },
        skillMods: { magic: { tag: 'Espiritual', healSummons: 14, minorHealPct: 0.12 } },
        nodes: {
          11: {
            name: 'Cura Ancestral', kind: 'active',
            summary: 'Ativa (Proprio): cura 35% do seu HP, cura TODAS evocacoes e gera +26 Barreira.',
            skill: {
              id: 'sg_11', name: 'Cura Ancestral', mp: 18, type: 'spirit_heal_all', category: 'defense',
              attackType: 'water', targetMode: 'self', shieldBase: 26,
              desc: 'Restaura voce e suas evocacoes, purifica debuffs e cria Barreira.',
            },
          },
          13: { name: 'Espiritos Imortais', kind: 'passive', summary: 'Evocacoes recebem +40% HP Max e +35% ATQ.', passiveBonus: { summonHpPct: 0.40, summonPower: 0.35 } },
          15: { name: 'Abrigo Natural', kind: 'passive', summary: '-16% dano recebido e +22 HP Maximo.', passiveBonus: { dmgReduction: 0.16, maxHp: 22 } },
          17: { name: 'Eco Vital', kind: 'passive', summary: '+18 MP Maximo e regenera +3 MP por turno.', passiveBonus: { maxMp: 18, turnMpRegen: 3 } },
          19: { name: 'Guardiao Supremo', kind: 'passive', summary: '+24 HP Maximo e +30% ATQ das evocacoes.', passiveBonus: { maxHp: 24, summonPower: 0.30 } },
          20: {
            name: 'Despertar da Floresta', kind: 'ultimate',
            summary: 'ULTIMATE (Agua, TODOS): invoca 2 Espiritos Ancestrais + cura 50% HP + atinge TODOS!',
            ultimate: {
              id: 'sg_ult', name: 'Despertar da Floresta', mp: 46, cooldown: 10, type: 'spirit_ult', category: 'magic',
              attackType: 'water', targetMode: 'all', mult: 2.05,
              desc: 'Enche o campo de Espiritos Guardioes, cura 50% HP e ataca TODOS.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 7: CLERIGO (Desbloqueavel)
  // ==========================================
  {
    id: 'cleric',
    name: 'Clerigo',
    sprite: 'cleric',
    unlock: { mode: 'paid_or_souls', soulsCost: 500, priceLabel: 'R$ 7,90' },
    role: 'Exorcismo sagrado contra Malditos ou curas e bencaos',
    stats: { hp: 66, mp: 50, atk: 9, mag: 10, def: 4, mdef: 4, crit: 0.08, dodge: 0.05 },
    levelGrowth: { maxHp: 3, maxMp: 2, atkOdd: 1, magOdd: 1 },
    baseSkill: {
      id: 'cl_base', name: 'Golpe Abencoado', mp: 0, type: 'attack_regen', category: 'magic',
      attackType: 'weapon', targetMode: 'single', mult: 1.04, mpGain: 4, adaptiveOff: true, holy: true,
      desc: 'Impacto abencoado sem custo que restaura 4 MP (usa o maior entre ATQ e MAG).',
    },
    baseDefenseSkill: {
      id: 'cl_def0', name: 'Escudo de Fe', mp: 5, type: 'starter_defend', category: 'defense',
      attackType: 'holy', targetMode: 'self', shieldBase: 16, healBase: 5, cleanse: true, isStarterDefense: true,
      desc: 'Defesa inicial: +16 Barreira, +5 HP e purifica penalidades.',
    },
    branches: {
      A: {
        id: 'A', name: 'Exorcista', tag: 'Bonus vs Maldito e Protecao',
        desc: 'Combate criaturas Malditas com dano Sagrado e escudos de fe que reduzem dano.',
        nodes: {
          1: {
            name: 'Luz Exorcista', kind: 'active_passive',
            summary: 'Ativa (Sagrado, 2 Alvos + Barreira) + Passiva (+30% dano vs Malditos).',
            passiveBonus: { holyVsEvil: 0.30 },
            skill: {
              id: 'cl_a1', name: 'Luz Exorcista', mp: 13, type: 'attack_shield', category: 'magic',
              attackType: 'holy', targetMode: 'multi2', mult: 1.38, pierceBonus: 0.22, shieldBase: 14, holy: true,
              desc: 'Luz Sagrada perfurante em ate 2 alvos (devastadora vs Malditos) + Barreira.',
            },
          },
          3: { name: 'Manto Consagrado', kind: 'passive', summary: '+3 DEF e reduz 15% de todo dano recebido.', passiveBonus: { def: 3, dmgReduction: 0.15 } },
          5: {
            name: 'Selo de Banimento', kind: 'active',
            summary: 'Ativa (Sagrado, TODOS, Recarga 1t): atinge TODOS com dano Sagrado perfurante e chance de Stun.',
            skill: {
              id: 'cl_a5', name: 'Selo de Banimento', mp: 21, cd: 1, type: 'heavy_stun', category: 'magic',
              attackType: 'holy', targetMode: 'all', mult: 1.36, pierceBonus: 0.20, stunChance: 0.38, holy: true,
              desc: 'Selo Sagrado perfurante em TODOS com chance de atordoar. Recarga: 1t.',
            },
          },
          7: { name: 'Furia Purificadora', kind: 'passive', summary: '+25% dano contra Malditos e +18% dano em habilidades.', passiveBonus: { holyVsEvil: 0.25, skillDmgPct: 0.18 } },
          9: { name: 'Egide Divina', kind: 'capstone', summary: 'Estrela: +24 Barreira inicial todo combate e +3 DEF.', passiveBonus: { startShield: 24, def: 3 } },
        },
      },
      B: {
        id: 'B', name: 'Benzedeiro', tag: 'Curas, Buffs e Purificacao',
        desc: 'Sustentacao suprema com curas fortes, remocao de penalidades e buffs de batalha.',
        nodes: {
          1: {
            name: 'Prece de Cura', kind: 'active_passive',
            summary: 'Ativa (Proprio: Cura + Barreira + Purifica) + Passiva (+20% poder de cura).',
            passiveBonus: { healPower: 0.20 },
            skill: {
              id: 'cl_b1', name: 'Prece de Cura', mp: 12, type: 'shield_heal', category: 'defense',
              attackType: 'holy', targetMode: 'self', healBase: 24, shieldBase: 12, cleanse: true,
              desc: 'Restaura Vida, cria Barreira e remove todas as penalidades.',
            },
          },
          3: { name: 'Ervas e Bencaos', kind: 'passive', summary: '+20 HP Max, +15 MP Max e +10 HP ao vencer cada combate.', passiveBonus: { maxHp: 20, maxMp: 15, postCombatHeal: 10 } },
          5: {
            name: 'Bencao de Coragem', kind: 'active',
            summary: 'Ativa (Sagrado, 1 Alvo): cura, purifica, da +25% ATQ no proximo turno e ataca!',
            skill: {
              id: 'cl_b5', name: 'Bencao de Coragem', mp: 16, type: 'cleric_bless', category: 'defense',
              attackType: 'holy', targetMode: 'single', mult: 1.45, pierceBonus: 0.22, healBase: 20, cleanse: true, holy: true,
              desc: 'Cura HP, purifica debuffs, da +25% ATQ e golpeia com luz Sagrada perfurante.',
            },
          },
          7: { name: 'Graca Infinita', kind: 'passive', summary: '+2 MP por turno e curas +20% mais fortes.', passiveBonus: { turnMpRegen: 2, healPower: 0.20 } },
          9: { name: 'Aura Imaculada', kind: 'capstone', summary: 'Estrela: +26 HP Max e -14% dano recebido.', passiveBonus: { maxHp: 26, dmgReduction: 0.14 } },
        },
      },
    },
    prestiges: {
      priest: {
        id: 'priest', name: 'Sacerdote', sprite: 'priest',
        tag: 'Protecao Suprema e Sustentacao',
        desc: 'Ergue barreiras invenciveis, purifica qualquer praga e mantem HP e MP sempre altos.',
        modSummary: 'Habilidades ganham [Divino]: +12 Barreira e purificacao automatica.',
        passiveName: 'Muralha da Fe',
        passiveDesc: '+30% poder de cura/barreira, +4 MAG, ignora 28% da defesa, +24 HP Max e -12% dano recebido.',
        passiveBonus: { healPower: 0.30, maxHp: 24, dmgReduction: 0.12, mag: 4, armorPierce: 0.28 },
        skillMods: {
          magic: { tag: 'Divino', cleanse: true, minorHealPct: 0.15 },
          defense: { tag: 'Divino', cleanse: true },
          attack: { tag: 'Divino', holy: true, minorHealPct: 0.15 },
        },
        nodes: {
          11: {
            name: 'Cupula Sagrada', kind: 'active',
            summary: 'Ativa (Sagrado, TODOS, Recarga 1t): +28 Barreira, cura 20 HP e onda Sagrada perfurante!',
            skill: {
              id: 'pr_11', name: 'Cupula Sagrada', mp: 22, cd: 1, type: 'priest_dome', category: 'defense',
              attackType: 'holy', targetMode: 'all', mult: 1.42, pierceBonus: 0.30, shieldBase: 28, healBase: 20, cleanse: true, holy: true,
              desc: 'Barreira divina, cura, purifica e dano Sagrado perfurante em TODOS. Recarga: 1t.',
            },
          },
          13: { name: 'Fe Inquebravel', kind: 'passive', summary: '+20 Barreira inicial todo combate e +4 DEF.', passiveBonus: { startShield: 20, def: 4 } },
          15: { name: 'Luz Perpetua', kind: 'passive', summary: 'Regenera +3 MP por turno e +20% cura.', passiveBonus: { turnMpRegen: 3, healPower: 0.20 } },
          17: { name: 'Escudo Espelhado', kind: 'passive', summary: '-12% dano recebido e +22 HP Max.', passiveBonus: { dmgReduction: 0.12, maxHp: 22 } },
          19: { name: 'Sumo Sacerdote', kind: 'passive', summary: '+28 HP Max, +18 MP Max e +16% dano Sagrado.', passiveBonus: { maxHp: 28, maxMp: 18, skillDmgPct: 0.16 } },
          20: {
            name: 'Milagre Solar', kind: 'ultimate',
            summary: 'ULTIMATE (Sagrado, TODOS): cura 50% HP, +40 Barreira e fulmina TODOS!',
            ultimate: {
              id: 'pr_ult', name: 'Milagre Solar', mp: 46, cooldown: 10, type: 'priest_ult', category: 'magic',
              attackType: 'holy', targetMode: 'all', mult: 2.15, holy: true, cleanse: true,
              desc: 'Cura 50% HP, gera 40 Barreira, purifica e castiga TODOS os inimigos.',
            },
          },
        },
      },
      inquisitor: {
        id: 'inquisitor', name: 'Inquisidor', sprite: 'inquisitor',
        tag: 'Combatente Sagrado de Dano Direto',
        desc: 'Troca a passividade pela espada ardente: dano direto alto, perfuracao e julgamento implacavel.',
        modSummary: 'Ataques ganham [Inquisicao]: viram tipo Sagrado, +16% dano e perfuram 35% da defesa.',
        passiveName: 'Lamina da Inquisicao',
        passiveDesc: '+3 ATQ, +3 MAG, +10% Critico e ataques ignoram 24% da defesa inimiga.',
        passiveBonus: { atk: 3, mag: 3, crit: 0.10, armorPierce: 0.24 },
        skillMods: {
          attack: { tag: 'Inquisicao', forceAttackType: 'holy', holy: true, bonusMult: 0.12, pierceBonus: 0.25 },
          magic: { tag: 'Inquisicao', forceAttackType: 'holy', holy: true, bonusMult: 0.12, pierceBonus: 0.25 },
        },
        nodes: {
          11: {
            name: 'Sentenca Flamejante', kind: 'active',
            summary: 'Ativa (Sagrado, 2 Alvos, Recarga 1t): golpe perfurante com Queimadura.',
            skill: {
              id: 'iq_11', name: 'Sentenca Flamejante', mp: 22, cd: 1, type: 'burn', category: 'physical',
              attackType: 'holy', targetMode: 'multi2', mult: 1.42, adaptiveOff: true, holy: true, pierceBonus: 0.30,
              desc: 'Ataque Sagrado perfurante em ate 2 alvos + Queimadura. Recarga: 1t.',
            },
          },
          13: { name: 'Zelo Implacavel', kind: 'passive', summary: '+14% dano em habilidades e +8% Critico.', passiveBonus: { skillDmgPct: 0.14, crit: 0.08 } },
          15: { name: 'Cacador de Hereges', kind: 'passive', summary: '+25% dano vs Malditos e +3 ATQ.', passiveBonus: { holyVsEvil: 0.25, atk: 3 } },
          17: { name: 'Fervor de Guerra', kind: 'passive', summary: 'Criticos recuperam 4 MP (1x/turno) e +8% Roubo de Vida.', passiveBonus: { lifesteal: 0.08 }, flag: 'rg_crit_mp' },
          19: { name: 'Carrasco Divino', kind: 'passive', summary: '+4 ATQ e +0.30x multiplicador de critico.', passiveBonus: { atk: 4, critMultBonus: 0.30 } },
          20: {
            name: 'Cruzada Final', kind: 'ultimate',
            summary: 'ULTIMATE (Sagrado, TODOS): execucao sagrada critica perfurante em TODOS!',
            ultimate: {
              id: 'iq_ult', name: 'Cruzada Final', mp: 44, cooldown: 10, type: 'paladin_ult', category: 'physical',
              attackType: 'holy', targetMode: 'all', mult: 2.65, adaptiveOff: true, holy: true, cleanse: true,
              desc: 'Dano Sagrado critico perfurante extremo em TODOS + cura.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 8: ARTIFICE (Desbloqueavel)
  // ==========================================
  {
    id: 'artificer',
    name: 'Artifice',
    sprite: 'artificer',
    unlock: { mode: 'paid_or_souls', soulsCost: 500, priceLabel: 'R$ 7,90' },
    role: 'Estudos quimicos (pocoes e acidos) ou mecanicos (bombas e robos)',
    stats: { hp: 68, mp: 48, atk: 9, mag: 10, def: 4, mdef: 4, crit: 0.10, dodge: 0.06 },
    levelGrowth: { maxHp: 3, maxMp: 2, atkOdd: 1, magOdd: 1 },
    baseSkill: {
      id: 'ar_base', name: 'Disparo de Chave', mp: 0, type: 'attack_regen', category: 'physical',
      attackType: 'weapon', targetMode: 'single', mult: 1.04, mpGain: 4, adaptiveOff: true,
      desc: 'Golpe preciso sem custo que restaura 4 MP (usa o maior entre ATQ e MAG).',
    },
    baseDefenseSkill: {
      id: 'ar_def0', name: 'Escudo de Vapor', mp: 5, type: 'starter_defend', category: 'defense',
      attackType: 'water', targetMode: 'self', shieldBase: 15, guardPct: 0.28, isStarterDefense: true,
      desc: 'Defesa inicial: +15 Barreira e reduz 28% do dano recebido neste turno.',
    },
    branches: {
      A: {
        id: 'A', name: 'Estudos Quimicos', tag: 'Acidos, Explosivos e Pocoes',
        desc: 'Amplifica pocoes, corrói defesas inimigas com acido e lanca frascos explosivos.',
        nodes: {
          1: {
            name: 'Frasco de Acido', kind: 'active_passive',
            summary: 'Ativa (Veneno/MAG, 1 Alvo + Acido -38% DEF/DEFM) + Passiva (+25% pocoes, +2 MAG).',
            passiveBonus: { potionPower: 0.25, mag: 2 },
            skill: {
              id: 'ar_a1', name: 'Frasco de Acido', mp: 12, type: 'acid_splash', category: 'magic',
              attackType: 'poison', targetMode: 'single', mult: 1.44, pierceBonus: 0.20, applyAcid: 3, applyPoison: 2,
              desc: 'Corroi 38% da DEF e DEFM do alvo por 3t e aplica Veneno.',
            },
          },
          3: { name: 'Alquimia Aprimorada', kind: 'passive', summary: 'Pocoes +35% mais fortes e 25% de chance de nao consumir a pocao ao usar.', passiveBonus: { potionPower: 0.35, potionSaveChance: 0.25 } },
          5: {
            name: 'Bomba Alquimica', kind: 'active',
            summary: 'Ativa (Fogo/MAG, 2 Alvos, Recarga 1t): explosao quimica com Queimadura e Veneno.',
            skill: {
              id: 'ar_a5', name: 'Bomba Alquimica', mp: 20, cd: 1, type: 'alch_bomb', category: 'magic',
              attackType: 'fire', targetMode: 'multi2', mult: 1.46, applyAcid: 2,
              desc: 'Explode reagentes em ate 2 alvos aplicando Queimadura, Veneno e Acido. Recarga: 1t.',
            },
          },
          7: { name: 'Reagente Volatil', kind: 'passive', summary: '+18% dano em habilidades e +20% dano contra alvos com Acido/Veneno/Queimadura.', passiveBonus: { skillDmgPct: 0.18, comboBonus: 0.20 } },
          9: { name: 'Elixir de Combate', kind: 'capstone', summary: 'Estrela: usar qualquer pocao em combate concede +25% ATQ/MAG no turno e +8 MP.', flag: 'ar_potion_surge', passiveBonus: { mag: 3, maxMp: 12 } },
        },
      },
      B: {
        id: 'B', name: 'Estudos Mecanicos', tag: 'Bombas, Engenhocas e Robos',
        desc: 'Constroi engenhocas explosivas e evoca Robos de Vapor resistentes para lutar junto.',
        nodes: {
          1: {
            name: 'Robo de Vapor', kind: 'active_passive',
            summary: 'Ativa (Evoca Robo de Vapor + impacto) + Passiva (+18% HP em Evocacoes e +2 DEF).',
            passiveBonus: { summonHpPct: 0.18, def: 2 },
            skill: {
              id: 'ar_b1', name: 'Robo de Vapor', mp: 14, type: 'summon_custom', category: 'physical',
              attackType: 'earth', targetMode: 'self', summonKind: 'steam_bot', shieldBase: 8, strikeMult: 1.05,
              desc: 'Evoca Robo de Vapor com barra de vida propria e dispara vapor no alvo.',
            },
          },
          3: { name: 'Engrenagens Reforcadas', kind: 'passive', summary: 'Evocacoes ganham +30% ATQ e voce comeca cada luta com +12 Barreira.', passiveBonus: { summonPower: 0.30, startShield: 12 } },
          5: {
            name: 'Granada de Estilhacos', kind: 'active',
            summary: 'Ativa (Terra/FIS, TODOS, Recarga 1t): explosao perfurante com Sangramento e chance de Stun.',
            skill: {
              id: 'ar_b5', name: 'Granada de Estilhacos', mp: 20, cd: 1, type: 'heavy_stun', category: 'physical',
              attackType: 'earth', targetMode: 'all', mult: 1.38, adaptiveOff: true, pierceBonus: 0.25, stunChance: 0.28, applyBleed: 2,
              desc: 'Estilhacos perfurantes em TODOS com Sangramento e chance de Stun. Recarga: 1t.',
            },
          },
          7: { name: 'Chave de Reparo', kind: 'passive', summary: '+22% HP em Evocacoes e habilidades reparam seus robos em +10 HP.', passiveBonus: { summonHpPct: 0.22 }, flag: 'ar_repair_on_skill' },
          9: { name: 'Caldeira Turbinada', kind: 'capstone', summary: 'Estrela: +3 ATQ, +14 MP Max e Robos atacam 2x em alvos com debuff.', passiveBonus: { atk: 3, maxMp: 14 }, flag: 'ev_double_strike' },
        },
      },
    },
    prestiges: {
      alchemist: {
        id: 'alchemist', name: 'Alquimista', sprite: 'alchemist',
        tag: 'Pocoes Amplificadas, Acidos e Explosivos',
        desc: 'Mestre das misturas instaveis: amplifica drasticamente todas as pocoes e derrete inimigos com acidos e explosivos.',
        modSummary: 'Habilidades ganham [Acido] (+15% dano e aplicam Acido -30% DEF/DEFM por 2t).',
        passiveName: 'Destilacao Mestra',
        passiveDesc: 'Pocoes +60% mais eficazes, +25% chance de poupar pocoes, ignora 20% da defesa e +4 MAG.',
        passiveBonus: { potionPower: 0.60, potionSaveChance: 0.25, mag: 4, maxMp: 14, armorPierce: 0.20 },
        skillMods: {
          magic: { tag: 'Acido', bonusMult: 0.15, applyAcid: 2 },
          attack: { tag: 'Acido', bonusMult: 0.15, applyAcid: 2 },
        },
        nodes: {
          11: {
            name: 'Chuva Acida', kind: 'active',
            summary: 'Ativa (Veneno/MAG, TODOS, Recarga 1t): corroi TODOS com Acido, Veneno e Queimadura.',
            skill: {
              id: 'al_11', name: 'Chuva Acida', mp: 22, cd: 1, type: 'alch_bomb', category: 'magic',
              attackType: 'poison', targetMode: 'all', mult: 1.38, applyAcid: 3,
              desc: 'Nuvem acida em TODOS aplicando Acido (-30% DEF/DEFM), Veneno e Queimadura. Recarga: 1t.',
            },
          },
          13: { name: 'Catalisador Supremo', kind: 'passive', summary: 'Pocoes ganham mais +50% efeito e +18 MP Maximo.', passiveBonus: { potionPower: 0.50, maxMp: 18 } },
          15: {
            name: 'Mina de Fosforo', kind: 'active',
            summary: 'Ativa (Fogo/MAG, 2 Alvos, Recarga 2t): detona Veneno/Queimadura/Acido causando dano explosivo!',
            skill: {
              id: 'al_15', name: 'Mina de Fosforo', mp: 23, cd: 2, type: 'curse_detonate', category: 'magic',
              attackType: 'fire', targetMode: 'multi2', mult: 1.35,
              desc: 'Explosao ignea em ate 2 alvos com +40% dano por debuff ativo em cada alvo. Recarga: 2t.',
            },
          },
          17: { name: 'Transmutacao', kind: 'passive', summary: '+10% Roubo de Vida, +18% dano de habilidades e +2 MP/turno.', passiveBonus: { lifesteal: 0.10, skillDmgPct: 0.18, turnMpRegen: 2 } },
          19: { name: 'Pedra Filosofal', kind: 'passive', summary: '+24 HP Max, +5 MAG e +12% Critico.', passiveBonus: { maxHp: 24, mag: 5, crit: 0.12 } },
          20: {
            name: 'Grande Obra Alquimica', kind: 'ultimate',
            summary: 'ULTIMATE (Veneno/MAG, TODOS): explosao acida perfurante em TODOS + cura 35% HP e Purifica!',
            ultimate: {
              id: 'al_ult', name: 'Grande Obra Alquimica', mp: 44, cooldown: 10, type: 'alchemist_ult', category: 'magic',
              attackType: 'poison', targetMode: 'all', mult: 2.55, cleanse: true,
              desc: 'Derrete TODOS com Acido/Veneno/Queimadura ignorando DEFM, cura 35% HP e purifica.',
            },
          },
        },
      },
      mechanic: {
        id: 'mechanic', name: 'Mecanico', sprite: 'mechanic',
        tag: 'Bombas, Engenhocas e Robos de Vapor',
        desc: 'Combate em armadura de bronze pesada usando canhoes de engrenagens, bombas e Robos de Vapor aliados.',
        modSummary: 'Habilidades ganham [Vapor] (+15% dano, perfuram 25% DEF e reparam Robos em +12 HP).',
        passiveName: 'Oficina de Guerra',
        passiveDesc: 'Comeca todo combate com 1 Robo de Vapor, +35% HP/ATQ em evocacoes, +4 ATQ e +3 DEF.',
        passiveBonus: { summonHpPct: 0.35, summonPower: 0.35, atk: 4, def: 3 },
        flag: 'mech_start_bot',
        skillMods: {
          attack: { tag: 'Vapor', bonusMult: 0.15, pierceBonus: 0.25, healSummons: 12 },
          magic: { tag: 'Vapor', bonusMult: 0.15, pierceBonus: 0.25, healSummons: 12 },
        },
        nodes: {
          11: {
            name: 'Mega Bomba de Vapor', kind: 'active',
            summary: 'Ativa (Fogo/FIS, TODOS, Recarga 1t): detonacao pesada com chance de Stun e reparo de Robos.',
            skill: {
              id: 'mc_11', name: 'Mega Bomba de Vapor', mp: 22, cd: 1, type: 'heavy_stun', category: 'physical',
              attackType: 'fire', targetMode: 'all', mult: 1.48, adaptiveOff: true, stunChance: 0.35, healSummons: 15,
              desc: 'Explosao de vapor em TODOS com Stun e repara seus Robos. Recarga: 1t.',
            },
          },
          13: { name: 'Blindagem de Bronze', kind: 'passive', summary: '+4 DEF, +4 DEFM e voce sofre 18% menos dano com Robo vivo.', passiveBonus: { def: 4, mdef: 4 }, flag: 'ev_symbiotic' },
          15: {
            name: 'Canhao de Engrenagens', kind: 'active',
            summary: 'Ativa (Raio/FIS, 2 Alvos, Recarga 1t): 2 disparos perfurantes de alta potencia.',
            skill: {
              id: 'mc_15', name: 'Canhao de Engrenagens', mp: 21, cd: 1, type: 'multi', category: 'physical',
              attackType: 'lightning', targetMode: 'multi2', hits: 2, mult: 1.05, adaptiveOff: true, pierceBonus: 0.35,
              desc: 'Dispara 2 engrenagens eletrificadas perfurantes. Recarga: 1t.',
            },
          },
          17: { name: 'Fabrica Portatil', kind: 'passive', summary: 'Robos ganham +40% HP e +30% ATQ; regenera +2 MP/turno.', passiveBonus: { summonHpPct: 0.40, summonPower: 0.30, turnMpRegen: 2 } },
          19: { name: 'Engenheiro Mestre', kind: 'passive', summary: '+5 ATQ, +12% Critico e +22 HP Max.', passiveBonus: { atk: 5, crit: 0.12, maxHp: 22 } },
          20: {
            name: 'Protocolo Tita a Vapor', kind: 'ultimate',
            summary: 'ULTIMATE (Raio/FIS, TODOS): evoca 2 Robos de Vapor, +35 Barreira e bombardeia TODOS!',
            ultimate: {
              id: 'mc_ult', name: 'Protocolo Tita a Vapor', mp: 44, cooldown: 10, type: 'mechanic_ult', category: 'physical',
              attackType: 'lightning', targetMode: 'all', mult: 2.35, adaptiveOff: true,
              desc: 'Invoca 2 Robos de Vapor, ergue +35 Barreira e dispara bombardeio perfurante em TODOS.',
            },
          },
        },
      },
    },
  },

  // ==========================================
  // CLASSE 9: CAMPONES (CLASSE DESAFIO ESPECIAL - ARVORE DE 5 OFICIOS EM ESCADA, SEM PRESTIGIO!)
  // ==========================================
  {
    id: 'peasant',
    name: 'Campones',
    sprite: 'peasant',
    isPeasant: true,
    unlock: {
      mode: 'challenge',
      tempBetaPriceLabel: 'R$ 100,00',
      desc: 'Desbloqueado ao concluir o 10o Andar com TODAS as outras 8 classes do jogo (ou temporariamente por R$ 100,00 no Beta).',
    },
    role: 'Desafio sem prestigio: 5 Oficios em escada livre ate Nv.20',
    stats: { hp: 52, mp: 34, atk: 8, mag: 7, def: 2, mdef: 2, crit: 0.07, dodge: 0.07 },
    levelGrowth: { maxHp: 3, maxMp: 1, atkOdd: 1, magEven: 1 },
    baseSkill: {
      id: 'ps_base', name: 'Golpe de Forcado', mp: 0, type: 'attack_regen', category: 'physical',
      attackType: 'weapon', targetMode: 'single', mult: 1.00, mpGain: 4, adaptiveOff: true,
      desc: 'Estocada de forcado sem custo que restaura 4 MP (usa o maior entre ATQ e MAG).',
    },
    baseDefenseSkill: {
      id: 'ps_def0', name: 'Abaixar e Cobrir', mp: 0, type: 'starter_evade', category: 'defense',
      attackType: 'neutral', targetMode: 'self', dodgeBonus: 0.35, shieldBase: 10, guardPct: 0.25, isStarterDefense: true,
      desc: 'Evasao inicial (0 MP): +35% Esquiva, +10 Barreira e -25% dano neste turno.',
    },
    branches: {},
    prestiges: {},
    // 5 Oficios em escada linear (Nv.1 -> Nv.5★ em cada ramo; 20 escolhas livres sem pular degraus!)
    crafts: {
      cook: {
        id: 'cook', name: 'Cozinheiro', short: 'Cozinh.', color: '#ff944d',
        desc: 'Prepara comidas curativas e explode Panelas de Pressao nos inimigos.',
        steps: {
          1: {
            name: 'Marmita Caseira', summary: 'Ativa: prepara comida quente que cura HP e MP como pocao!',
            skill: {
              id: 'ck_1', name: 'Marmita Caseira', mp: 7, type: 'shield_heal', category: 'defense',
              attackType: 'fire', targetMode: 'self', healBase: 22, shieldBase: 8,
              desc: 'Comida caseira reconfortante que recupera HP e da Barreira.',
            },
          },
          2: { name: 'Tempero Forte', summary: 'Passiva: +16 HP Maximo e comidas/curas +35% mais fortes.', passiveBonus: { maxHp: 16, healPower: 0.35 } },
          3: {
            name: 'Panela de Pressao', summary: 'Ativa (Fogo, TODOS, Recarga 1t): explode a panela + Queimadura!',
            skill: {
              id: 'ck_3', name: 'Panela de Pressao', mp: 20, cd: 1, type: 'burn', category: 'physical',
              attackType: 'fire', targetMode: 'all', mult: 1.65,
              desc: 'Explosao de Fogo em TODOS + Queimadura. Recarga: 1t.',
            },
          },
          4: { name: 'Banquete de Campanha', summary: 'Passiva: cura 12 HP apos cada combate e +22 HP Maximo.', passiveBonus: { postCombatHeal: 12, maxHp: 22 } },
          5: {
            name: 'Caldeirao Supremo ★', summary: 'Estrela (Fogo, TODOS, Recarga 2t): super explosao + cura 30% HP + Purifica!',
            skill: {
              id: 'ck_5', name: 'Caldeirao Supremo', mp: 27, cd: 2, type: 'peasant_cauldron', category: 'physical',
              attackType: 'fire', targetMode: 'all', mult: 2.25, cleanse: true,
              desc: 'Explode o Caldeirao em TODOS, cura 30% HP e purifica. Recarga: 2t.',
            },
          },
        },
      },
      smith: {
        id: 'smith', name: 'Ferreiro', short: 'Ferreiro', color: '#deb887',
        desc: 'Refina os proprios equipamentos sozinho na mochila e golpeia com bigorna.',
        steps: {
          1: {
            name: 'Martelo de Bigorna', summary: 'Ativa (Terra, 1 Alvo) + libera Refino Proprio ate +1 direto no EQP!',
            flag: 'peasant_smith_1',
            skill: {
              id: 'sm_1', name: 'Martelo de Bigorna', mp: 10, type: 'heavy_stun', category: 'physical',
              attackType: 'earth', targetMode: 'single', mult: 1.32, stunChance: 0.45,
              desc: 'Martelada de Terra com chance de Stun.',
            },
          },
          2: { name: 'Tempera Caseira', summary: 'Passiva: +3 ATQ, +2 DEF e libera Refino Proprio ate +2 (-25% ouro)!', passiveBonus: { atk: 3, def: 2 }, flag: 'peasant_smith_2' },
          3: {
            name: 'Golpe Incandescente', summary: 'Ativa (Fogo, 2 Alvos): forja em brasa que acerta 2 inimigos e gera Barreira.',
            skill: {
              id: 'sm_3', name: 'Golpe Incandescente', mp: 16, type: 'attack_shield', category: 'physical',
              attackType: 'fire', targetMode: 'multi2', mult: 1.4, shieldBase: 18,
              desc: 'Ataque de Fogo em ate 2 inimigos gerando Barreira de aco.',
            },
          },
          4: { name: 'Mestre da Bigorna', summary: 'Passiva: libera Refino Proprio ate +3 (-40% ouro) e +18 Barreira inicial!', passiveBonus: { startShield: 18 }, flag: 'peasant_smith_3' },
          5: { name: 'Forja Viva ★', summary: 'Estrela: +6 ATQ, +4 DEF e +28% dano em todas as habilidades!', passiveBonus: { atk: 6, def: 4, skillDmgPct: 0.28 } },
        },
      },
      locksmith: {
        id: 'locksmith', name: 'Chaveiro', short: 'Chaveiro', color: '#f7d547',
        desc: 'Escapa de armadilhas facilmente e consegue itens muito melhores em baus.',
        steps: {
          1: { name: 'Gazua Agil', summary: 'Passiva: 100% de sucesso em Armadilhas + +8% Esquiva!', passiveBonus: { dodge: 0.08 }, flag: 'peasant_trap_immune' },
          2: { name: 'Olho de Bau', summary: 'Passiva: Baus garantem +1 raridade nos itens e +30% Ouro coletado!', passiveBonus: { goldPct: 0.30 }, flag: 'peasant_chest_luck' },
          3: {
            name: 'Chave Mestra', summary: 'Ativa (Neutro, 1 Alvo): ataque perfurante que rouba Ouro e pode dar Stun!',
            skill: {
              id: 'lk_3', name: 'Chave Mestra', mp: 12, type: 'peasant_steal', category: 'physical',
              attackType: 'neutral', targetMode: 'single', mult: 1.45, stunChance: 0.5,
              desc: 'Perfura armadura, rouba Ouro direto do alvo e pode atordoar.',
            },
          },
          4: { name: 'Saqueador de Cofres', summary: 'Passiva: +14% Critico e 3x mais chance de Pedra de Encantamento em baus!', passiveBonus: { crit: 0.14 }, flag: 'peasant_chest_stone' },
          5: { name: 'Mestre das Fechaduras ★', summary: 'Estrela: revela o mapa do andar inteiro + +14% Esquiva + +14% Critico!', passiveBonus: { dodge: 0.14, crit: 0.14 }, flag: 'peasant_map_vision' },
        },
      },
      petdad: {
        id: 'petdad', name: 'Pai de Pet', short: 'Pai Pet', color: '#8ae8ff',
        desc: 'Evoca caes e gatos valentes com barra de vida para lutar ao seu lado!',
        steps: {
          1: {
            name: 'Chamar Caramelo', summary: 'Ativa (Evoca Cao Caramelo tanque com barra de vida que ataca e protege!)',
            skill: {
              id: 'pd_1', name: 'Chamar Caramelo', mp: 12, type: 'summon_custom', category: 'physical',
              attackType: 'earth', targetMode: 'self', summonKind: 'dog',
              desc: 'Invoca o fiel Cao Caramelo com barra de vida e alta chance de proteger o dono!',
            },
          },
          2: {
            name: 'Chamar Gatito', summary: 'Ativa (Evoca Gato Laranja veloz de Raio; lute com Cao + Gato juntos!)',
            skill: {
              id: 'pd_2', name: 'Chamar Gatito', mp: 12, type: 'summon_custom', category: 'physical',
              attackType: 'lightning', targetMode: 'self', summonKind: 'cat',
              desc: 'Invoca Gato Arranhador de Raio de alto dano (ate 2 pets juntos!).',
            },
          },
          3: { name: 'Racao Premium', summary: 'Passiva: seus pets ganham +50% HP Maximo e +45% Ataque!', passiveBonus: { summonHpPct: 0.50, summonPower: 0.45 } },
          4: {
            name: 'Passeio no Parque', summary: 'Ativa (Proprio): cura voce e TODOS seus pets vivos + +20 Barreira!',
            skill: {
              id: 'pd_4', name: 'Passeio no Parque', mp: 15, type: 'spirit_heal_all', category: 'defense',
              attackType: 'water', targetMode: 'self', shieldBase: 20,
              desc: 'Cura voce e seus pets, limpa penalidades e ergue Barreira.',
            },
          },
          5: { name: 'Matilha do Amor ★', summary: 'Estrela: pets atacam 2x em alvos com debuff e voce sofre 25% menos dano com pet vivo!', flag: 'peasant_pack_love', passiveBonus: { summonPower: 0.35 } },
        },
      },
      teacher: {
        id: 'teacher', name: 'Professor', short: 'Prof.', color: '#c77dff',
        desc: 'Aprende magias basicas e encanta seus proprios equipamentos sozinho!',
        steps: {
          1: {
            name: 'Raio de Giz', summary: 'Ativa (Raio, 1 Alvo + recupera 7 MP) + Passiva (+16 MP Max)!',
            passiveBonus: { maxMp: 16 },
            skill: {
              id: 'tc_1', name: 'Raio de Giz', mp: 5, type: 'attack_regen', category: 'magic',
              attackType: 'lightning', targetMode: 'single', mult: 1.22, mpGain: 7,
              desc: 'Magia basica precisa de Raio que ainda devolve 7 MP!',
            },
          },
          2: { name: 'Mestre das Pedras', summary: 'Passiva: +3 MAG, +3 DEFM e 2x mais chance de achar Pedras de Encantamento!', passiveBonus: { mag: 3, mdef: 3 }, flag: 'peasant_stone_find' },
          3: {
            name: 'Aula de Quimica', summary: 'Ativa (Veneno, 2 Alvos): mistura quimica que envenena e congela 2 alvos + +25% XP!',
            passiveBonus: { xpPct: 0.25 },
            skill: {
              id: 'tc_3', name: 'Aula de Quimica', mp: 15, type: 'poison_chill', category: 'magic',
              attackType: 'poison', targetMode: 'multi2', mult: 1.25, applyPoison: 3,
              desc: 'Reacao quimica em ate 2 inimigos aplicando Veneno e Gelo.',
            },
          },
          4: { name: 'Didatica Arcana', summary: 'Passiva: -2 custo de MP, +22% dano de habilidades e +1 slot de encantamento em equipamentos!', passiveBonus: { mpDiscount: 2, skillDmgPct: 0.22 }, flag: 'peasant_extra_enchant' },
          5: {
            name: 'Prova Final ★', summary: 'Estrela (Agua, TODOS, Recarga 2t): magia suprema em TODOS + +24 MP Max!',
            passiveBonus: { maxMp: 24, turnMpRegen: 3 },
            skill: {
              id: 'tc_5', name: 'Prova Final', mp: 24, cd: 2, type: 'pierce', category: 'magic',
              attackType: 'water', targetMode: 'all', mult: 1.95,
              desc: 'Magia perfurante de Agua em TODOS. Recarga: 2t.',
            },
          },
        },
      },
    },
  },
];

export const EXTRA_WEAPON_TEMPLATES = {
  bruxo: [
    { name: 'Grimorio Maldito', attackType: 'cursed', effect: 'bleed', effectLabel: 'Maldito | Aplica Sangramento', build: (p) => ({ mag: Math.max(2, Math.round(2.7 * p)), maxMp: Math.round(6 * p) }) },
    { name: 'Cajado de Ossos', attackType: 'cursed', effect: 'vamp', effectLabel: 'Maldito | Roubo de Vida', build: (p) => ({ mag: Math.max(2, Math.round(2.4 * p)), lifesteal: 0.1, maxHp: Math.round(5 * p) }) },
    { name: 'Varinha Venenosa', attackType: 'poison', effect: 'poison', effectLabel: 'Veneno | Aplica Veneno', build: (p) => ({ mag: Math.max(2, Math.round(2.4 * p)), maxMp: Math.round(8 * p) }) },
    { name: 'Orbe Infernal', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ mag: Math.max(3, Math.round(2.9 * p)), crit: 0.06 }) },
    { name: 'Foice Sombria', attackType: 'cursed', effect: 'pierce', effectLabel: 'Maldito | Perfura 30% defesa', build: (p) => ({ mag: Math.max(2, Math.round(2.8 * p)), atk: Math.max(1, Math.round(1.0 * p)) }) },
  ],
  ranger: [
    { name: 'Arco Longo de Aco', attackType: 'neutral', effect: 'crit', effectLabel: 'Neutro | Critico elevado', build: (p) => ({ atk: Math.max(2, Math.round(2.6 * p)), crit: Number(Math.min(0.22, 0.07 + 0.03 * p).toFixed(2)) }) },
    { name: 'Arco Venenoso', attackType: 'poison', effect: 'poison', effectLabel: 'Veneno | Aplica Veneno', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), crit: 0.05 }) },
    { name: 'Besta de Fogo', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ atk: Math.max(3, Math.round(2.8 * p)) }) },
    { name: 'Arco Glacial', attackType: 'water', effect: 'chill', effectLabel: 'Agua | Congelamento', build: (p) => ({ atk: Math.max(2, Math.round(2.5 * p)), dodge: 0.06 }) },
    { name: 'Arco Serrilhado', attackType: 'earth', effect: 'bleed', effectLabel: 'Terra | Aplica Sangramento', build: (p) => ({ atk: Math.max(2, Math.round(2.6 * p)), crit: 0.05 }) },
  ],
  druid: [
    { name: 'Cajado de Raizes', attackType: 'earth', effect: 'earth', effectLabel: 'Terra | +6 Barreira ao atacar', build: (p) => ({ mag: Math.max(2, Math.round(2.3 * p)), def: Math.max(1, Math.round(1.2 * p)), mdef: Math.max(1, Math.round(1.2 * p)), maxHp: Math.round(7 * p) }) },
    { name: 'Totem da Tempestade', attackType: 'lightning', effect: 'lightning', effectLabel: 'Raio | Perfurante + Critico', build: (p) => ({ mag: Math.max(2, Math.round(2.6 * p)), crit: 0.08 }) },
    { name: 'Cajado da Mare', attackType: 'water', effect: 'chill', effectLabel: 'Agua | Congela alvo', build: (p) => ({ mag: Math.max(2, Math.round(2.4 * p)), maxMp: Math.round(9 * p) }) },
    { name: 'Galho Incandescente', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ mag: Math.max(3, Math.round(2.8 * p)), maxMp: Math.round(5 * p) }) },
    { name: 'Cajado da Vida', attackType: 'earth', effect: 'vamp', effectLabel: 'Terra | Roubo de Vida', build: (p) => ({ mag: Math.max(2, Math.round(2.3 * p)), lifesteal: 0.1, maxHp: Math.round(6 * p) }) },
  ],
  cleric: [
    { name: 'Maca Sagrada', attackType: 'holy', effect: 'stun', effectLabel: 'Sagrado | 28% chance Stun', build: (p) => ({ atk: Math.max(2, Math.round(2.2 * p)), mag: Math.max(2, Math.round(2.2 * p)), def: Math.max(1, Math.round(1.0 * p)) }) },
    { name: 'Cetro da Aurora', attackType: 'holy', effect: 'vamp', effectLabel: 'Sagrado | Roubo de Vida', build: (p) => ({ mag: Math.max(2, Math.round(2.5 * p)), lifesteal: 0.1, maxMp: Math.round(8 * p) }) },
    { name: 'Martelo Inquisidor', attackType: 'holy', effect: 'heavy', effectLabel: 'Sagrado | Alto dano bruto', build: (p) => ({ atk: Math.max(3, Math.round(3.0 * p)), mag: Math.max(1, Math.round(1.4 * p)) }) },
    { name: 'Incensario Igneo', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ mag: Math.max(2, Math.round(2.6 * p)), maxMp: Math.round(6 * p) }) },
    { name: 'Lanca Consagrada', attackType: 'holy', effect: 'pierce', effectLabel: 'Sagrado | Perfura 30% defesa', build: (p) => ({ atk: Math.max(2, Math.round(2.5 * p)), mag: Math.max(1, Math.round(1.5 * p)), maxHp: Math.round(6 * p) }) },
  ],
  artificer: [
    { name: 'Chave de Vapor', attackType: 'earth', effect: 'stun', effectLabel: 'Terra | 28% chance Stun', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), mag: Math.max(1, Math.round(1.4 * p)), def: Math.max(1, Math.round(1.0 * p)) }) },
    { name: 'Alambique Volatil', attackType: 'poison', effect: 'poison', effectLabel: 'Veneno | Aplica Veneno', build: (p) => ({ mag: Math.max(2, Math.round(2.7 * p)), maxMp: Math.round(8 * p) }) },
    { name: 'Canhao de Bronze', attackType: 'fire', effect: 'burn', effectLabel: 'Fogo | Aplica Queimadura', build: (p) => ({ atk: Math.max(3, Math.round(2.8 * p)), crit: 0.06 }) },
    { name: 'Pistola de Bobina', attackType: 'lightning', effect: 'lightning', effectLabel: 'Raio | Perfurante + Critico', build: (p) => ({ atk: Math.max(2, Math.round(2.2 * p)), mag: Math.max(2, Math.round(2.2 * p)), crit: 0.07 }) },
    { name: 'Frasco Criogenico', attackType: 'water', effect: 'chill', effectLabel: 'Agua | Congela alvo', build: (p) => ({ mag: Math.max(2, Math.round(2.5 * p)), mdef: Math.max(1, Math.round(1.2 * p)), maxMp: Math.round(6 * p) }) },
  ],
  peasant: [
    { name: 'Forcado Reforcado', attackType: 'neutral', effect: 'heavy', effectLabel: 'Neutro | Impacto rural', build: (p) => ({ atk: Math.max(2, Math.round(2.7 * p)) }) },
    { name: 'Frigideira Quente', attackType: 'fire', effect: 'stun', effectLabel: 'Fogo | 28% chance Stun', build: (p) => ({ atk: Math.max(2, Math.round(2.3 * p)), def: Math.max(1, Math.round(0.9 * p)) }) },
    { name: 'Martelo de Obra', attackType: 'earth', effect: 'earth', effectLabel: 'Terra | +6 Barreira ao atacar', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), maxHp: Math.round(6 * p) }) },
    { name: 'Chave Inglesa', attackType: 'lightning', effect: 'pierce', effectLabel: 'Raio | Perfura 30% defesa', build: (p) => ({ atk: Math.max(2, Math.round(2.4 * p)), crit: 0.07 }) },
    { name: 'Regua Encantada', attackType: 'water', effect: 'arcane', effectLabel: 'Agua | +MP e +3 MP/turno', build: (p) => ({ mag: Math.max(2, Math.round(2.4 * p)), maxMp: Math.round(10 * p) }) },
  ],
};

export const EXTRA_STARTER_GEAR = {
  bruxo: {
    weapon: { id: 'st_bx', slot: 'weapon', name: 'Grimorio Rasgado', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Grimorio inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mag: 1, maxMp: 4 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_bxa', slot: 'armor', name: 'Manto Sombrio', rarity: 0, setId: 'skeleton', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mdef: 1, maxMp: 3 }, sell: 6 },
    accessory: null,
  },
  ranger: {
    weapon: { id: 'st_rn', slot: 'weapon', name: 'Arco de Madeira', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Arco inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1, crit: 0.02 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_rna', slot: 'armor', name: 'Capa de Couro', rarity: 0, setId: 'shadow', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 1, dodge: 0.02 }, sell: 6 },
    accessory: null,
  },
  druid: {
    weapon: { id: 'st_dr', slot: 'weapon', name: 'Galho Simples', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Cajado inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { mag: 1, maxHp: 4 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_dra', slot: 'armor', name: 'Tunica de Musgo', rarity: 0, setId: 'gargoyle', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 1, maxHp: 4 }, sell: 6 },
    accessory: null,
  },
  cleric: {
    weapon: { id: 'st_cl', slot: 'weapon', name: 'Maca Simples', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Maca inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1, mag: 1, maxHp: 3 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_cla', slot: 'armor', name: 'Veste de Novico', rarity: 0, setId: 'seraph', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 1, maxMp: 3 }, sell: 6 },
    accessory: null,
  },
  artificer: {
    weapon: { id: 'st_ar', slot: 'weapon', name: 'Chave de Latao', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Ferramenta inicial', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1, mag: 1 }, sell: 6 },
    helmet: null,
    armor: { id: 'st_ara', slot: 'armor', name: 'Avental de Oficina', rarity: 0, setId: 'gargoyle', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { def: 1, mdef: 1, maxHp: 3 }, sell: 6 },
    accessory: null,
  },
  peasant: {
    weapon: { id: 'st_ps', slot: 'weapon', name: 'Forcado Velho', rarity: 0, attackType: 'neutral', weaponEffect: null, effectLabel: 'Neutro | Ferramenta rural', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { atk: 1 }, sell: 4 },
    helmet: null,
    armor: { id: 'st_psa', slot: 'armor', name: 'Camisa de Algodao', rarity: 0, setId: 'gargoyle', elementType: 'neutral', upgradeLvl: 0, spentGold: 0, enchants: [], stats: { maxHp: 3 }, sell: 4 },
    accessory: null,
  },
};

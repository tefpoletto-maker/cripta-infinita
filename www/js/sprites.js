// Motor Grafico 16-bit SNES/GBA (64x64 RGBA) com:
// - 52 sprites reais, 4 biomas arquitetonicos, variantes visuais e frames de acao
// - Arena multi-inimigos (1 a 3 oponentes simultaneos com mira dourada de selecao)
// - Ate 2 evocacoes independentes com barra de vida propria na arena

import { getAttackSpriteCanvas } from './vfx.js?v=143';

const SPRITE_KEYS = [
  'warrior', 'mage', 'rogue',
  'warlock_base', 'ranger', 'druid', 'cleric', 'artificer', 'barbarian', 'peasant', 'beast_form',
  'paladin', 'mercenary', 'archmage', 'evoker', 'assassin', 'trickster',
  'necromancer', 'warlock', 'hunter', 'warden', 'shaman', 'spirit_guardian', 'priest', 'inquisitor',
  'alchemist', 'mechanic', 'berzerker', 'totemic',
  'elem_fire', 'elem_ice', 'elem_earth', 'elem_lightning', 'elem_avatar',
  'elem_cursed', 'elem_holy', 'elem_poison',
  'pet_dog', 'pet_cat', 'pet_wolf', 'pet_spirit', 'pet_steam_bot', 'pet_med_bot',
  'totem_animal', 'totem_war',
  'summon_zombie', 'summon_imp', 'summon_skeleton',
  'slime_acid', 'slime_frost', 'slime_magma',
  'goblin_raider', 'goblin_shaman', 'goblin_berserker',
  'skeleton_warrior', 'skeleton_cursed',
  'orc_brute', 'orc_armored',
  'cultist_shadow', 'cultist_blood',
  'mimic', 'mummy', 'spider', 'rat', 'bat',
  'demon_imp', 'demon_abyss',
  'knight_dark', 'knight_spectral',
  'monster_animated_armor', 'monster_siphon_wraith', 'monster_stone_golem', 'monster_radiant_sentinel',
  'elite_minotaur', 'elite_goblin_champ', 'elite_shadow_wraith', 'elite_demon_lord',
  'boss_goblin', 'boss_lich', 'boss_minotaur', 'boss_golem', 'boss_dragon', 'boss_dragon_phase2', 'boss_abyss',
  'chest', 'chest_closed', 'campfire', 'blacksmith', 'trap', 'altar', 'merchant', 'fountain', 'portal',
  'torch', 'banner_red', 'banner_blue', 'banner_purple', 'crown_master', 'respec_master',
];

const EXTRA_SPRITE_KEYS = [
  'bat_cursed', 'bat_earth', 'bat_fire', 'bat_frost', 'bat_lightning', 'bat_neutral', 'bat_poison',
  'goblin_cursed', 'goblin_earth', 'goblin_fire', 'goblin_frost', 'goblin_lightning', 'goblin_neutral', 'goblin_poison',
  'skeleton_cursed_exp', 'skeleton_earth', 'skeleton_fire', 'skeleton_frost', 'skeleton_lightning', 'skeleton_neutral', 'skeleton_poison',
  'slime_cursed', 'slime_earth', 'slime_fire', 'slime_ice', 'slime_lightning', 'slime_neutral', 'slime_poison',
  'boitata', 'capelobo', 'chupa_cu_goianinha', 'cuca', 'curupira', 'et_varginha', 'iara', 'javali',
  'lobisomem', 'mapinguari', 'mula_sem_cabeca', 'pisadeira', 'saci', 'vitoria_regia_guardia',
  'anubis', 'basilisk', 'centaur', 'cerberus', 'chimera', 'chupacabra', 'cubo_gelatinoso', 'cyclops',
  'doge_samurai', 'draugr', 'fenrir', 'flesh_golem', 'floating_eye', 'frog_wizard', 'gelatinous_cube',
  'gnoll', 'griffin', 'harpy', 'hydra', 'impostor', 'jackalope', 'kitsune', 'kobold', 'kraken',
  'lizardfolk', 'manticore', 'medusa', 'mind_flayer', 'mothman', 'nyan_cat', 'oni', 'owlbear', 'phoenix',
  'scp_049_plague_doctor', 'scp_087_ghost', 'scp_096_shy_guy', 'scp_106_old_man', 'scp_173_statue',
  'scp_682_reptile', 'scp_939_dog', 'scp_999_blob', 'siren_head', 'snake_person', 'sphinx', 'tengu',
  'trollface_goblin', 'valkyrie', 'vampire',
];

const BIOME_KEYS = [
  'biome_stone', 'biome_desert', 'biome_jungle', 'biome_lava',
  'biome_sewers', 'biome_frozen_crypt', 'biome_mushroom_forest', 'biome_crystal_mine',
  'biome_cemetery', 'biome_arcane_library', 'biome_sunken_temple', 'biome_clock_tower',
];

const PORTRAIT_KEYS = [
  'warrior', 'mage', 'rogue',
  'warlock_base', 'ranger', 'druid', 'cleric', 'artificer', 'barbarian', 'peasant', 'beast_form',
  'paladin', 'mercenary', 'archmage', 'evoker', 'assassin', 'trickster',
  'necromancer', 'warlock', 'hunter', 'warden', 'shaman', 'spirit_guardian', 'priest', 'inquisitor',
  'alchemist', 'mechanic', 'berzerker', 'totemic',
];

const ART_VER = '136';
const rawImages = new Map();
const loadingSprites = new Set();
const portraitImages = new Map();
const portraitCache = new Map();
const biomeImages = new Map();
const variantCache = new Map();
const whiteCache = new Map();

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function resolveHeroArtKey(key, gender = 'm') {
  if (!key) return key;
  if (gender === 'f') {
    const fKey = `${key}__f`;
    if (rawImages.has(fKey) || portraitImages.has(fKey) || PORTRAIT_KEYS.includes(key)) return fKey;
  }
  return key;
}

export async function preloadAllSprites() {
  const spTasks = SPRITE_KEYS.map(async (k) => {
    const img = await loadImage(`assets/sprites/${k}.png?v=${ART_VER}`);
    if (img) rawImages.set(k, img);
  });
  const spfTasks = PORTRAIT_KEYS.map(async (k) => {
    const img = await loadImage(`assets/sprites_f/${k}.png?v=${ART_VER}`);
    if (img) rawImages.set(`${k}__f`, img);
  });
  const ptTasks = PORTRAIT_KEYS.map(async (k) => {
    const img = await loadImage(`assets/portraits/${k}.png?v=${ART_VER}`);
    if (img) portraitImages.set(k, img);
  });
  const ptfTasks = PORTRAIT_KEYS.map(async (k) => {
    const img = await loadImage(`assets/portraits_f/${k}.png?v=${ART_VER}`);
    if (img) portraitImages.set(`${k}__f`, img);
  });
  const bmTasks = BIOME_KEYS.map(async (k) => {
    const img = await loadImage(`assets/biomes/${k}.png?v=${ART_VER}`);
    if (img) biomeImages.set(k, img);
  });
  await Promise.all([...spTasks, ...spfTasks, ...ptTasks, ...ptfTasks, ...bmTasks]);

  // Pre-carregamento nao bloqueante dos 90 monstros de expansao/folclore/raros em segundo plano
  Promise.all(EXTRA_SPRITE_KEYS.map(async (k) => {
    if (rawImages.has(k) || loadingSprites.has(k)) return;
    loadingSprites.add(k);
    const img = await loadImage(`assets/sprites/${k}.png?v=${ART_VER}`);
    if (img) rawImages.set(k, img);
  })).catch(() => {});
}

export function getPortraitCanvas(key) {
  if (portraitCache.has(key)) return portraitCache.get(key);
  let img = portraitImages.get(key);
  if (!img && key && key.endsWith('__f')) img = portraitImages.get(key.slice(0, -3));
  if (!img) return getSpriteCanvas(key);
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, 64, 64);
  portraitCache.set(key, c);
  return c;
}

let cachedFallback64 = null;
function makeFallback64() {
  if (cachedFallback64) return cachedFallback64;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5e3c85';
  ctx.fillRect(16, 16, 32, 32);
  cachedFallback64 = c;
  return c;
}

export function getSpriteCanvas(key, variant = 0, isElite = false) {
  const cacheKey = `${key}_v${variant}_${isElite ? 'e' : 'n'}`;
  if (variantCache.has(cacheKey)) return variantCache.get(cacheKey);

  let img = rawImages.get(key);
  if (!img && key && key.endsWith('__f')) img = rawImages.get(key.slice(0, -3));
  if (!img) {
    if (key && !key.endsWith('__f') && !loadingSprites.has(key)) {
      loadingSprites.add(key);
      loadImage(`assets/sprites/${key}.png?v=${ART_VER}`).then((loaded) => {
        if (loaded) {
          rawImages.set(key, loaded);
          for (const ck of [...variantCache.keys()]) {
            if (ck.startsWith(`${key}_`)) variantCache.delete(ck);
          }
          for (const wk of [...whiteCache.keys()]) {
            if (wk.startsWith(`${key}_`) || wk === key) whiteCache.delete(wk);
          }
        }
      });
    }
    return makeFallback64();
  }

  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, 64, 64);

  if (variant > 0 || isElite) {
    const data = ctx.getImageData(0, 0, 64, 64);
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 20) continue;
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (r < 28 && g < 28 && b < 28) continue;

      if (variant === 1) {
        r = Math.min(255, Math.round(r * 1.18 + 12));
        g = Math.min(255, Math.round(g * 0.96));
        b = Math.min(255, Math.round(b * 0.84));
      } else if (variant === 2) {
        r = Math.min(255, Math.round(r * 0.88));
        g = Math.min(255, Math.round(g * 1.02 + 8));
        b = Math.min(255, Math.round(b * 1.24 + 14));
      } else if (variant === 3) {
        r = Math.min(255, Math.round(r * 1.06 + 10));
        g = Math.min(255, Math.round(g * 0.72));
        b = Math.min(255, Math.round(b * 1.32 + 18));
      }
      d[i] = r; d[i + 1] = g; d[i + 2] = b;
    }
    ctx.putImageData(data, 0, 0);

    if (variant === 2) {
      ctx.fillStyle = '#120e1a'; ctx.fillRect(3, 30, 12, 16);
      ctx.fillStyle = '#8fa3bf'; ctx.fillRect(4, 31, 10, 14);
      ctx.fillStyle = '#3b4f6e'; ctx.fillRect(5, 32, 8, 12);
      ctx.fillStyle = '#f7d547'; ctx.fillRect(8, 34, 2, 8);
    }
    if (isElite) {
      ctx.fillStyle = '#120e1a'; ctx.fillRect(21, 1, 22, 6);
      ctx.fillStyle = '#f7b731'; ctx.fillRect(22, 2, 20, 4);
      ctx.fillStyle = '#fff5a8'; ctx.fillRect(23, 0, 3, 3);
      ctx.fillStyle = '#ff2e63'; ctx.fillRect(30, 0, 4, 4);
      ctx.fillStyle = '#fff5a8'; ctx.fillRect(38, 0, 3, 3);
    }
  }

  variantCache.set(cacheKey, c);
  return c;
}

function getWhiteFlashCanvas(srcCanvas, cacheKey) {
  if (whiteCache.has(cacheKey)) return whiteCache.get(cacheKey);
  const c = document.createElement('canvas');
  c.width = srcCanvas.width;
  c.height = srcCanvas.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(srcCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  whiteCache.set(cacheKey, c);
  return c;
}

// Posicoes canonicas de 1, 2 ou 3 inimigos na arena 480x300 (calibradas acima da hero-plate compacta para ZERO oclusao!)
export function getEnemySlotCoords(count, idx) {
  if (count <= 1) return { x: 370, y: 170, size: 118 };
  if (count === 2) {
    const slots = [
      { x: 300, y: 168, size: 88 },
      { x: 408, y: 176, size: 88 },
    ];
    return slots[idx] || slots[0];
  }
  const slots = [
    { x: 264, y: 160, size: 78 },
    { x: 348, y: 170, size: 80 },
    { x: 428, y: 180, size: 80 },
  ];
  return slots[idx] || slots[0];
}

// Posicoes canonicas de ate 2 evocacoes aliadas na arena 480x300
export function getSummonSlotCoords(idx) {
  const slots = [
    { x: 180, y: 218, size: 60 },
    { x: 190, y: 274, size: 60 },
  ];
  return slots[idx] || slots[0];
}

// Simbolo do balao de pensamento de cada monstro (intencao clara na arena)
export function getEnemyIntentBubbleInfo(en) {
  if (!en) return { emoji: '🗡️', spriteKey: 'sword', border: '#ff6b7a', bg: '#1e192b', fg: '#fff3d6' };
  if ((en.stun || 0) > 0) return { emoji: '💫', spriteKey: 'stun_star', border: '#f7d547', bg: '#2c2410', fg: '#fff2a6' };
  const intent = en.intent || { type: 'attack', style: 'physical' };
  switch (intent.type) {
    case 'charge_1':
    case 'charge_2':
      return { emoji: '⏳', spriteKey: 'hourglass', border: '#ffb703', bg: '#2e220c', fg: '#ffe599' };
    case 'regen_blast':
      return { emoji: '🧪', spriteKey: 'potion', badgeKey: 'bomb', border: '#ff2e63', bg: '#331222', fg: '#ffc4d6', badge: '💣' };
    case 'heal':
      return { emoji: '🧪', spriteKey: 'potion', border: '#45cc6a', bg: '#122e1d', fg: '#b8ffd0' };
    case 'summon_minion':
      return { emoji: '🌀', spriteKey: 'vortex', border: '#c77dff', bg: '#26143b', fg: '#ebd1ff' };
    case 'defend':
      return { emoji: '🛡️', spriteKey: 'shield_bash', border: '#59a6ff', bg: '#13253d', fg: '#c9e4ff' };
    case 'heavy':
      return intent.style === 'magic'
        ? { emoji: '💣', spriteKey: 'bomb', border: '#ff5978', bg: '#36131f', fg: '#ffd0da' }
        : { emoji: '⚔️', spriteKey: 'twin_blades', border: '#ff5978', bg: '#36131f', fg: '#ffd0da' };
    case 'multi':
      return { emoji: '⚔️', spriteKey: 'twin_blades', border: '#ff7b54', bg: '#361b14', fg: '#ffd8c4' };
    case 'debuff':
      return { emoji: '☠️', spriteKey: 'skull', border: '#80ed99', bg: '#142e1f', fg: '#caffd8' };
    case 'drain_mp':
      return { emoji: '🔮', spriteKey: 'mp_orb', border: '#9b87ff', bg: '#1e183b', fg: '#dcd4ff' };
    case 'fury':
      return { emoji: '🔥', spriteKey: 'fireball', border: '#ff9f1c', bg: '#331e0c', fg: '#ffe0b5' };
    default:
      return { emoji: '🗡️', spriteKey: 'sword', border: '#d99b52', bg: '#241e30', fg: '#fff4dc' };
  }
}

// Retangulos clicaveis dos baloes de pensamento na arena 480x300
export function getEnemyBubbleRects(enemies = []) {
  const totalCount = enemies.length;
  const rects = [];
  enemies.forEach((en, idx) => {
    if (!en || en.hp <= 0) return;
    const slot = getEnemySlotCoords(totalCount, idx);
    const isBoss = Boolean(en.isBoss);
    const size = isBoss && totalCount === 1 ? 136 : (isBoss ? Math.round(slot.size * 1.15) : slot.size);
    const hasDmg = en.intent && en.intent.dmg > 0 && (en.stun || 0) <= 0;
    const dmgTxt = hasDmg ? (en.intent.hits > 1 ? `${en.intent.dmg}x${en.intent.hits}` : `${en.intent.dmg}`) : '';
    const bw = hasDmg ? Math.max(44, 28 + dmgTxt.length * 8) : 34;
    const bh = 28;
    const minTop = totalCount > 1 ? 104 : 22;
    const cx = Math.max(198, Math.min(452, Math.round(slot.x - size * 0.36)));
    const cy = Math.max(minTop + bh / 2, Math.round(slot.y - size * 0.78));
    rects.push({ idx, cx, cy, x: Math.round(cx - bw / 2), y: Math.round(cy - bh / 2), w: bw, h: bh, headX: slot.x - Math.round(size * 0.14), headY: slot.y - Math.round(size * 0.64) });
  });
  return rects;
}

function drawAnimatedActor(ctx, spriteImg, cacheKey, cx, baseY, size, anim, facingDir, animTick) {
  const action = anim ? anim.state : 'idle';
  const p = anim && anim.duration > 0 ? Math.min(1, 1 - anim.timer / anim.duration) : 0;

  let dx = 0;
  let dy = 0;
  let sx = 1;
  let sy = 1;
  let rot = 0;
  let useWhiteFlash = false;

  if (action === 'idle') {
    const breath = Math.sin(animTick * 0.11 + (facingDir < 0 ? 1.6 : 0) + cx * 0.03);
    sy = breath > 0 ? 1.02 : 0.97;
    sx = breath > 0 ? 0.99 : 1.02;
    dy = breath > 0 ? -2 : 1;
  } else if (action === 'attack') {
    if (p < 0.3) {
      const k = p / 0.3;
      dx = -facingDir * 12 * k;
      rot = -facingDir * 0.12 * k;
      sx = 0.93; sy = 1.06;
    } else if (p < 0.72) {
      const k = Math.sin(((p - 0.3) / 0.42) * Math.PI);
      dx = facingDir * 44 * k;
      dy = -8 * k;
      rot = facingDir * 0.15 * k;
      sx = 1.08; sy = 0.93;
    } else {
      const k = 1 - (p - 0.72) / 0.28;
      dx = facingDir * 12 * k;
      rot = facingDir * 0.04 * k;
    }
  } else if (action === 'heavy') {
    if (p < 0.36) {
      const k = p / 0.36;
      dx = -facingDir * 18 * k;
      dy = -10 * k;
      rot = -facingDir * 0.22 * k;
      sx = 0.92; sy = 1.10;
    } else if (p < 0.75) {
      const k = Math.sin(((p - 0.36) / 0.39) * Math.PI);
      dx = facingDir * 52 * k;
      dy = 4 * k;
      rot = facingDir * 0.24 * k;
      sx = 1.14; sy = 0.88;
    } else {
      const k = 1 - (p - 0.75) / 0.25;
      dx = facingDir * 14 * k;
    }
  } else if (action === 'shoot') {
    if (p < 0.35) {
      const k = p / 0.35;
      dx = -facingDir * 10 * k;
      sx = 0.95; sy = 1.04;
    } else {
      const k = Math.sin(((p - 0.35) / 0.65) * Math.PI);
      dx = -facingDir * 16 * k;
      dy = -4 * k;
      rot = -facingDir * 0.09 * k;
    }
  } else if (action === 'guard') {
    const pulse = Math.sin(p * Math.PI);
    sx = 1.08 * pulse + (1 - pulse);
    sy = 0.91 * pulse + (1 - pulse);
    dy = 3 * pulse;
    ctx.save();
    ctx.strokeStyle = 'rgba(79, 209, 232, 0.88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx + facingDir * 10, baseY - size * 0.48, size * 0.42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (action === 'roar') {
    const pulse = Math.sin(p * Math.PI);
    const tremor = Math.sin(animTick * 2.2) * 3 * pulse;
    dx = tremor;
    dy = -8 * pulse;
    sx = 1 + 0.11 * pulse;
    sy = 1 + 0.09 * pulse;
  } else if (action === 'spin') {
    const pulse = Math.sin(p * Math.PI);
    dx = facingDir * 36 * pulse;
    dy = -6 * pulse;
    sx = Math.cos(p * Math.PI * 2) >= 0 ? 1.06 : -1.06;
    sy = 0.96;
  } else if (action === 'cast') {
    const pulse = Math.sin(p * Math.PI);
    dy = -12 * pulse;
    sx = 1 + 0.06 * pulse;
    sy = 1 + 0.07 * pulse;
    ctx.save();
    ctx.strokeStyle = 'rgba(247, 213, 71, 0.88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 2, size * 0.42 * (0.7 + pulse * 0.3), 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (action === 'dodge') {
    const k = Math.sin(p * Math.PI);
    dx = -facingDir * 40 * k;
    dy = -8 * k;
    rot = -facingDir * 0.2 * k;
    ctx.save();
    [0.32, 0.62].forEach((trail, idx) => {
      ctx.globalAlpha = 0.24 + idx * 0.14;
      ctx.drawImage(spriteImg, cx - size / 2 + dx * trail, baseY - size + dy * trail, size, size);
    });
    ctx.globalAlpha = 0.75 * k;
    ctx.fillStyle = '#99f3ff';
    ctx.fillRect(cx + facingDir * 14, baseY - size * 0.65, 20, 3);
    ctx.fillRect(cx + facingDir * 22, baseY - size * 0.42, 16, 3);
    ctx.restore();
  } else if (action === 'hurt') {
    const k = 1 - p;
    const jitter = Math.sin(animTick * 1.9) * 5 * k;
    dx = -facingDir * 16 * k + jitter;
    dy = -5 * Math.sin(p * Math.PI);
    rot = -facingDir * 0.18 * k;
    sx = 1.06; sy = 0.92;
    useWhiteFlash = p < 0.35 || (p < 0.65 && Math.floor(animTick / 2) % 2 === 0);
  }

  ctx.save();
  ctx.translate(Math.round(cx + dx), Math.round(baseY + dy));
  if (rot !== 0) ctx.rotate(rot);
  ctx.scale(sx, sy);
  const imgToDraw = useWhiteFlash ? getWhiteFlashCanvas(spriteImg, cacheKey) : spriteImg;
  ctx.drawImage(imgToDraw, Math.round(-size / 2), Math.round(-size), size, size);
  ctx.restore();
}

function drawBiomeBackdrop(ctx, W, H, theme, animTick, wallHeight) {
  const bImg = biomeImages.get(theme.biomeKey);
  if (bImg) {
    const tileW = 160;
    for (let x = -16; x < W + 16; x += tileW) {
      ctx.drawImage(bImg, 0, 0, bImg.width, Math.floor(bImg.height * 0.62), x, -6, tileW, wallHeight + 8);
    }
    const dim = ctx.createLinearGradient(0, 0, 0, wallHeight);
    dim.addColorStop(0, 'rgba(8, 7, 14, 0.32)');
    dim.addColorStop(1, 'rgba(8, 7, 14, 0.56)');
    ctx.fillStyle = dim;
    ctx.fillRect(-16, -16, W + 32, wallHeight + 18);
  } else {
    ctx.fillStyle = theme.wall;
    ctx.fillRect(-16, -16, W + 32, wallHeight + 18);
  }

  ctx.fillStyle = '#0d0b14';
  ctx.fillRect(-16, wallHeight - 3, W + 32, 6);
  ctx.fillStyle = theme.trim || '#5c5347';
  ctx.fillRect(-16, wallHeight - 1, W + 32, 2);

  const floorGrad = ctx.createLinearGradient(0, wallHeight, 0, H);
  floorGrad.addColorStop(0, theme.floor);
  floorGrad.addColorStop(1, theme.floorDark || '#15131f');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(-16, wallHeight + 3, W + 32, H - wallHeight + 16);

  const step = 32;
  for (let y = wallHeight + 6; y < H + 8; y += step) {
    for (let x = -8; x < W + 8; x += step) {
      const alt = ((Math.floor(x / step) + Math.floor(y / step)) % 2) === 0;
      ctx.fillStyle = alt ? theme.floorAccent : 'rgba(0,0,0,0.16)';
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(x + 2, y + 2, step - 4, 2);
    }
  }

  const bannerKey = theme.banner || 'banner_red';
  const bannerImg = rawImages.get(bannerKey);
  if (bannerImg) {
    ctx.drawImage(bannerImg, 108, 18, 34, 58);
    ctx.drawImage(bannerImg, W - 142, 18, 34, 58);
  }

  const torchImg = rawImages.get('torch');
  const flicker = Math.sin(animTick * 0.22) * 5;
  [36, W - 70].forEach((tx) => {
    const cx = tx + 17;
    const cy = 36;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 62 + flicker);
    grad.addColorStop(0, 'rgba(255, 194, 71, 0.36)');
    grad.addColorStop(0.5, 'rgba(240, 104, 34, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 62 + flicker, 0, Math.PI * 2);
    ctx.fill();
    if (torchImg) {
      const bobF = flicker > 0 ? -1 : 0;
      ctx.drawImage(torchImg, tx, 20 + bobF, 34, 56);
    }
  });
}

export function getExploreExitButtons(W = 480, H = 300) {
  const s = 56;
  return [
    { dir: 'N', x: Math.round(W / 2 - s / 2), y: 44, w: s, h: s },
    { dir: 'S', x: Math.round(W / 2 - s / 2), y: H - s - 6, w: s, h: s },
    { dir: 'W', x: 8, y: Math.round(H / 2 - s / 2), w: s, h: s },
    { dir: 'E', x: W - s - 8, y: Math.round(H / 2 - s / 2), w: s, h: s },
  ];
}

export function drawExploreScene(canvas, state, animTick) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const W = canvas.width;
  const H = canvas.height;
  const theme = state.theme;
  const shake = state.vfx ? state.vfx.getShakeOffset() : { x: 0, y: 0 };

  ctx.save();
  ctx.translate(shake.x, shake.y);
  drawBiomeBackdrop(ctx, W, H, theme, animTick, 118);

  const room = state.room;
  if (room) {
    const drawExitArrowBtn = (btn, isBossGate = false) => {
      const { dir, x, y, w, h } = btn;
      const cx = x + w / 2;
      const cy = y + h / 2;
      const pulse = Math.sin(animTick * 0.16) * 0.22;

      if (isBossGate) {
        ctx.fillStyle = `rgba(255, 46, 99, ${0.42 + pulse})`;
        ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
      }
      // Sombra e moldura quadrada uniforme (38x38)
      ctx.fillStyle = '#090a12';
      ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
      ctx.fillStyle = isBossGate ? '#ff2e63' : '#d9a53b';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = isBossGate ? '#4a0d1e' : '#1b2036';
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = isBossGate ? '#6b142c' : '#283050';
      ctx.fillRect(x + 2, y + 2, w - 4, 3);

      // Seta pixelada centralizada apontando para a direcao da sala
      ctx.fillStyle = isBossGate ? '#fff2a6' : '#f7d547';
      ctx.beginPath();
      const r = 8;
      if (dir === 'N') {
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r, cy + r - 2);
        ctx.lineTo(cx - r, cy + r - 2);
      } else if (dir === 'S') {
        ctx.moveTo(cx, cy + r);
        ctx.lineTo(cx + r, cy - r + 2);
        ctx.lineTo(cx - r, cy - r + 2);
      } else if (dir === 'W') {
        ctx.moveTo(cx - r, cy);
        ctx.lineTo(cx + r - 2, cy - r);
        ctx.lineTo(cx + r - 2, cy + r);
      } else {
        ctx.moveTo(cx + r, cy);
        ctx.lineTo(cx - r + 2, cy - r);
        ctx.lineTo(cx - r + 2, cy + r);
      }
      ctx.closePath();
      ctx.fill();
    };
    const bDir = room.isBossAntechamber ? room.bossDir : null;
    getExploreExitButtons(W, H).forEach((btn) => {
      if (room.exits[btn.dir]) drawExitArrowBtn(btn, bDir === btn.dir);
    });
  }

  const hero = getSpriteCanvas(state.heroSprite);
  const hCx = 132;
  const hBaseY = Math.floor(H * 0.86);
  ctx.fillStyle = 'rgba(0,0,0,0.52)';
  ctx.beginPath();
  ctx.ellipse(hCx, hBaseY - 4, 42, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  drawAnimatedActor(ctx, hero, state.heroSprite, hCx, hBaseY, 128, state.heroAnim, 1, animTick);

  if (state.entitySprite) {
    const ent = getSpriteCanvas(state.entitySprite);
    const eCx = W - 132;
    const eBaseY = Math.floor(H * 0.86);
    if (room && room.isBossAntechamber && state.entitySprite === 'campfire') {
      const pulse = 56 + Math.sin(animTick * 0.14) * 8;
      const aura = ctx.createRadialGradient(eCx, eBaseY - 42, 8, eCx, eBaseY - 42, pulse);
      aura.addColorStop(0, 'rgba(255, 213, 71, 0.45)');
      aura.addColorStop(0.55, 'rgba(255, 64, 96, 0.22)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(eCx, eBaseY - 42, pulse, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.52)';
    ctx.beginPath();
    ctx.ellipse(eCx, eBaseY - 4, 42, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    drawAnimatedActor(ctx, ent, state.entitySprite, eCx, eBaseY, 128, { state: 'idle', timer: 0, duration: 1 }, -1, animTick);
  }

  if (state.vfx) state.vfx.draw(ctx, W, H);
  if (state.isDistorted) {
    ctx.fillStyle = `rgba(148, 52, 235, ${0.14 + Math.sin(animTick * 0.12) * 0.05})`;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) {
      const gx = (Math.sin(animTick * 0.07 + i * 2.1) * 0.5 + 0.5) * W;
      const gy = ((animTick * 1.1 + i * 41) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(220, 140, 255, 0.55)' : 'rgba(92, 225, 255, 0.45)';
      ctx.fillRect(Math.round(gx), Math.round(gy), 4, 2);
    }
  }
  ctx.restore();
}

// Mini barra de HP pixel art desenhada na arena (para Evocacoes e inimigos secundarios)
function drawCanvasHpBar(ctx, cx, y, width, hp, maxHp, barColor = '#45cc6a') {
  const x = Math.round(cx - width / 2);
  const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
  ctx.fillStyle = '#090a10';
  ctx.fillRect(x - 1, y - 1, width + 2, 7);
  ctx.fillStyle = '#23273b';
  ctx.fillRect(x, y, width, 5);
  ctx.fillStyle = pct <= 0.28 ? '#e33b4f' : (pct <= 0.55 ? '#f0b429' : barColor);
  ctx.fillRect(x, y, Math.round(width * pct), 5);
}

// ==========================================
// ARENA 16-BIT MULTI-INIMIGOS (1-3) + ATE 2 EVOCACOES COM HP
// ==========================================
export function drawBattleScene(canvas, state, animTick) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const W = canvas.width;
  const H = canvas.height;
  const theme = state.theme;
  const shake = state.vfx ? state.vfx.getShakeOffset() : { x: 0, y: 0 };

  ctx.save();
  ctx.translate(shake.x, shake.y);

  drawBiomeBackdrop(ctx, W, H, theme, animTick, 126);

  // Plataforma Inferior Esquerda (Heroi)
  const hPlatX = 94;
  const hPlatY = H - 22;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
  ctx.beginPath();
  ctx.ellipse(hPlatX, hPlatY + 6, 70, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.platform || '#38364a';
  ctx.beginPath();
  ctx.ellipse(hPlatX, hPlatY, 66, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(247, 213, 71, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inimigos (1, 2 ou 3) em formacao escalonada
  const enemies = state.enemies || [];
  const totalCount = enemies.length;
  enemies.forEach((en, idx) => {
    if (!en || en.hp <= 0) return;
    const slot = getEnemySlotCoords(totalCount, idx);
    const isSelected = idx === state.selectedEnemyIdx;
    const isBoss = Boolean(en.isBoss);
    const isElite = Boolean(en.isElite);
    const size = isBoss && totalCount === 1 ? 136 : (isBoss ? Math.round(slot.size * 1.15) : slot.size);

    // Plataforma individual do inimigo
    const radX = Math.round(size * 0.48);
    const radY = Math.round(size * 0.13);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.54)';
    ctx.beginPath();
    ctx.ellipse(slot.x, slot.y + 5, radX + 4, radY + 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.platform || '#38364a';
    ctx.beginPath();
    ctx.ellipse(slot.x, slot.y, radX, radY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#f7d547' : 'rgba(217, 165, 59, 0.35)';
    ctx.lineWidth = isSelected ? 3 : 1.5;
    ctx.stroke();

    // Aura para Boss (Fase 1 / Fase 2 Desperta), Elite ou Encontro Especial Raro
    const isRare = Boolean(en.isRare);
    if (isBoss || isElite || isRare) {
      const isPhase2 = Boolean(en.phase && en.phase >= 2);
      const isCharging = Boolean(en.chargeStage && en.chargeStage > 0);
      const pulse = Math.round(size * (isPhase2 ? 0.66 : 0.56)) + Math.sin(animTick * (isPhase2 || isCharging || isRare ? 0.24 : 0.14)) * 7;
      const aura = ctx.createRadialGradient(slot.x, slot.y - size * 0.45, 8, slot.x, slot.y - size * 0.45, pulse);
      if (isCharging) {
        aura.addColorStop(0, 'rgba(102, 255, 168, 0.56)');
        aura.addColorStop(0.55, 'rgba(255, 196, 46, 0.34)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (isPhase2) {
        aura.addColorStop(0, 'rgba(255, 224, 92, 0.58)');
        aura.addColorStop(0.5, 'rgba(255, 48, 88, 0.38)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (isRare) {
        aura.addColorStop(0, 'rgba(255, 232, 110, 0.56)');
        aura.addColorStop(0.52, 'rgba(182, 102, 255, 0.34)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        aura.addColorStop(0, isBoss ? 'rgba(232, 76, 136, 0.44)' : 'rgba(255, 165, 34, 0.38)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(slot.x, slot.y - size * 0.45, pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    const variant = en.visualVariant || 0;
    const eKey = `${en.sprite}_v${variant}_${isElite ? 'e' : 'n'}`;
    const eImg = getSpriteCanvas(en.sprite, variant, isElite);
    const animObj = (state.enemyAnims && state.enemyAnims[idx]) || { state: 'idle', timer: 0, duration: 1 };
    drawAnimatedActor(ctx, eImg, eKey, slot.x, slot.y + 6, size, animObj, -1, animTick);

    // Mini barra HP sob inimigos em batalhas multiplas
    if (totalCount > 1) {
      drawCanvasHpBar(ctx, slot.x, slot.y + 8, 54, en.hp, en.maxHp, '#45cc6a');
    }

    // Balao de pensamento com emoji simbolizando a intencao do monstro!
    const bInfo = getEnemyIntentBubbleInfo(en);
    const bList = getEnemyBubbleRects(enemies);
    const bRect = bList.find((b) => b.idx === idx);
    if (bRect) {
      const bobB = Math.round(Math.sin(animTick * 0.14 + idx * 1.3) * 2.5);
      const bx = bRect.x;
      const by = bRect.y + bobB;
      const bw = bRect.w;
      const bh = bRect.h;

      // Bolinhas do pensamento ligando a cabeca do monstro ao balao
      const d1x = Math.round(bRect.cx + (bRect.headX - bRect.cx) * 0.45);
      const d1y = Math.round((by + bh) + (bRect.headY - (by + bh)) * 0.36);
      const d2x = Math.round(bRect.cx + (bRect.headX - bRect.cx) * 0.76);
      const d2y = Math.round((by + bh) + (bRect.headY - (by + bh)) * 0.74);
      ctx.fillStyle = '#0d0a14';
      ctx.beginPath(); ctx.arc(d1x, d1y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(d2x, d2y, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = bInfo.bg;
      ctx.beginPath(); ctx.arc(d1x, d1y, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(d2x, d2y, 1.7, 0, Math.PI * 2); ctx.fill();

      // Nuvem/caixa arredondada pixel-art do balao de pensamento
      ctx.fillStyle = '#0d0a14';
      ctx.fillRect(bx - 2, by, bw + 4, bh);
      ctx.fillRect(bx, by - 2, bw, bh + 4);
      ctx.fillStyle = bInfo.border;
      ctx.fillRect(bx - 1, by + 1, bw + 2, bh - 2);
      ctx.fillRect(bx + 1, by - 1, bw - 2, bh + 2);
      ctx.fillStyle = bInfo.bg;
      ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);

      // Icone 16x16 pixel-art autentico + numero de dano previsto nitido no balao!
      const iconCanvas = getAttackSpriteCanvas(bInfo.spriteKey || 'sword');
      const hasDmg = en.intent && en.intent.dmg > 0 && (en.stun || 0) <= 0;
      if (hasDmg) {
        ctx.drawImage(iconCanvas, Math.round(bx + 4), Math.round(by + (bh - 16) / 2), 16, 16);
        const dmgTxt = en.intent.hits > 1 ? `${en.intent.dmg}x${en.intent.hits}` : `${en.intent.dmg}`;
        ctx.font = 'bold 12px Consolas, "Trebuchet MS", sans-serif';
        ctx.fillStyle = bInfo.fg || '#fff4dc';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(dmgTxt, Math.round(bx + 22), Math.round(by + bh / 2 + 0.5));
      } else {
        ctx.drawImage(iconCanvas, Math.round(bx + (bw - 18) / 2), Math.round(by + (bh - 18) / 2), 18, 18);
      }
      ctx.textBaseline = 'alphabetic';
    }

    // Mira dourada pulsante acima do alvo selecionado!
    if (isSelected && totalCount > 1) {
      const bob = Math.sin(animTick * 0.2) * 3;
      const ay = slot.y - size - 8 + bob;
      ctx.fillStyle = '#090a10';
      ctx.beginPath();
      ctx.moveTo(slot.x, ay + 11);
      ctx.lineTo(slot.x - 9, ay - 2);
      ctx.lineTo(slot.x + 9, ay - 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f7d547';
      ctx.beginPath();
      ctx.moveTo(slot.x, ay + 8);
      ctx.lineTo(slot.x - 6, ay);
      ctx.lineTo(slot.x + 6, ay);
      ctx.closePath();
      ctx.fill();
    }
  });

  // Clones Ilusorios (Trapaceiro Arcano)
  if (state.illusions > 0) {
    const heroImg = getSpriteCanvas(state.heroSprite);
    const sway = Math.sin(animTick * 0.15) * 4;
    ctx.globalAlpha = 0.34;
    ctx.drawImage(heroImg, hPlatX - 78, hPlatY - 108 + sway, 108, 108);
    if (state.illusions > 1) {
      ctx.drawImage(heroImg, hPlatX - 18, hPlatY - 108 - sway, 108, 108);
    }
    ctx.globalAlpha = 1;
  }

  // Aura Dourada da Ultimate pronta (10/10 turnos carregados: toque no Heroi para ativar!)
  if (state.ultReady) {
    const auraCy = hPlatY - 52;
    const pulseR = 64 + Math.sin(animTick * 0.18) * 7;
    const goldAura = ctx.createRadialGradient(hPlatX, auraCy, 12, hPlatX, auraCy, pulseR);
    goldAura.addColorStop(0, 'rgba(255, 245, 165, 0.62)');
    goldAura.addColorStop(0.52, 'rgba(247, 200, 52, 0.34)');
    goldAura.addColorStop(1, 'rgba(247, 170, 20, 0)');
    ctx.fillStyle = goldAura;
    ctx.beginPath();
    ctx.arc(hPlatX, auraCy, pulseR, 0, Math.PI * 2);
    ctx.fill();

    // Anel dourado pulsante na base
    ctx.strokeStyle = `rgba(255, 232, 110, ${0.55 + Math.sin(animTick * 0.22) * 0.3})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(hPlatX, hPlatY, 70 + Math.sin(animTick * 0.16) * 3, 17, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Faiscas douradas subindo ao redor do Heroi
    for (let i = 0; i < 6; i++) {
      const phase = ((animTick * 0.04 + i * 0.17) % 1);
      const sx = hPlatX + Math.sin(animTick * 0.09 + i * 1.4) * 40;
      const sy = hPlatY - 6 - phase * 102;
      const sz = phase < 0.5 ? 4 : 3;
      ctx.fillStyle = i % 2 === 0 ? '#fff5b8' : '#f7d547';
      ctx.globalAlpha = Math.sin(phase * Math.PI);
      ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
    }
    ctx.globalAlpha = 1;
  }

  // Heroi 64x64 animado
  const heroImg = getSpriteCanvas(state.heroSprite);
  drawAnimatedActor(ctx, heroImg, state.heroSprite, hPlatX, hPlatY + 6, 118, state.heroAnim, 1, animTick);

  // Indicador clicavel acima do Heroi quando a Ultimate esta pronta (icone pixel-art 16x16 nitido!)
  if (state.ultReady) {
    const bob = state.reducedMotion ? 0 : Math.sin(animTick * 0.2) * 3;
    const bx = hPlatX;
    const by = hPlatY - 122 + bob;
    ctx.fillStyle = 'rgba(18, 12, 26, 0.94)';
    ctx.fillRect(bx - 46, by - 12, 92, 16);
    ctx.strokeStyle = '#f7d547';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx - 46, by - 12, 92, 16);
    const starC = getAttackSpriteCanvas('star_gold');
    ctx.drawImage(starC, bx - 42, by - 10, 12, 12);
    ctx.font = 'bold 10px Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fff5b8';
    ctx.fillText('ULT PRONTA', bx - 27, by);
  }

  // Ate 2 Evocacoes Independentes com Barra de Vida propria!
  const summons = state.summons || [];
  summons.forEach((sm, idx) => {
    if (!sm || sm.hp <= 0) return;
    const sSlot = getSummonSlotCoords(idx);
    const hoverY = Math.sin(animTick * 0.16 + idx * 1.9) * 3;
    const smImg = getSpriteCanvas(sm.sprite);
    const sAnim = (state.summonAnims && state.summonAnims[idx]) || { state: 'idle', timer: 0, duration: 1 };

    // Sombra + plataforma menor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(sSlot.x, sSlot.y + 2, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    drawAnimatedActor(ctx, smImg, sm.sprite, sSlot.x, sSlot.y + hoverY, sSlot.size, sAnim, 1, animTick);
    drawCanvasHpBar(ctx, sSlot.x, sSlot.y + 4, 46, sm.hp, sm.maxHp, '#4fd1e8');
  });

  if (state.vfx) state.vfx.draw(ctx, W, H);

  if (state.isDistorted) {
    ctx.fillStyle = `rgba(138, 42, 226, ${0.13 + Math.sin(animTick * 0.14) * 0.05})`;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = `rgba(216, 112, 255, ${0.38 + Math.sin(animTick * 0.18) * 0.16})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
    for (let i = 0; i < 10; i++) {
      const gx = (Math.sin(animTick * 0.08 + i * 1.7) * 0.5 + 0.5) * W;
      const gy = ((animTick * 1.4 + i * 33) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(232, 160, 255, 0.62)' : 'rgba(110, 238, 255, 0.52)';
      ctx.fillRect(Math.round(gx), Math.round(gy), 5, 2);
    }
  }

  if (state.lowHp) {
    const alpha = state.reducedMotion ? 0.16 : (0.18 + Math.sin(animTick * 0.16) * 0.08);
    ctx.strokeStyle = `rgba(227, 59, 79, ${alpha})`;
    ctx.lineWidth = 12;
    ctx.strokeRect(0, 0, W, H);
  }

  ctx.restore();
}

import { SoundEngine } from './audio.js?v=133';
import { AdMobBridge } from './admob.js?v=119';
import { VfxEngine, getPixelIconDataUrl } from './vfx.js?v=143';
import {
  preloadAllSprites,
  getSpriteCanvas,
  getPortraitCanvas,
  resolveHeroArtKey,
  getExploreExitButtons,
  drawExploreScene,
  drawBattleScene,
  getEnemySlotCoords,
  getSummonSlotCoords,
  getEnemyIntentBubbleInfo,
  getEnemyBubbleRects,
} from './sprites.js?v=143';
import {
  FLOOR_THEMES,
  FLOOR_MODIFIERS,
  COMBAT_TYPES,
  normalizeType,
  getTypeMultiplier,
  STATUS_TOOLTIPS,
  TARGET_LABELS,
  HERO_CLASSES,
  PERMANENT_RELICS,
  MONSTERS,
  EXPANSION_MONSTERS,
  RARE_ENCOUNTERS,
  ELITES,
  MILESTONE_BOSSES,
  BOSS_BLOCKS,
  BOSSES,
  SECRET_BOSSES,
  RIDDLES,
  TRAPS,
  xpRequiredForLevel,
  getFloorExpectedLevel,
  calcBulbapediaScaledXp,
  getBulbapediaStatStageMult,
  getBulbapediaAccEvaMult,
  calcBulbapediaCritChance,
  rollBulbapediaRandom,
  calcBulbapediaDamage,
  MAX_UPGRADE_LVL,
  COSMIC_MAX_UPGRADE_LVL,
  isCosmicEquip,
  getItemMaxUpgrade,
  getMaxEnchants,
  EQUIP_SLOTS,
  EQUIP_RARITIES,
  ARMOR_SETS,
  STARTER_GEAR,
  rollRandomCrystal,
  getEquipIconKey,
  generateEquipment,
  generateCosmicEquipment,
  formatEquipStats,
} from './data.js?v=143';
import {
  ROOM_TYPES,
  ROOM_META,
  generateFloorMaze,
  revealNeighbors,
  getAdjacentRoom,
} from './dungeon.js?v=143';

function pxIconHtml(key, extraCls = '') {
  return `<img class="px-ico${extraCls ? ` ${extraCls}` : ''}" src="${getPixelIconDataUrl(key)}" alt="">`;
}

const EMOJI_TO_PX_KEY = {
  '🗡️': 'sword', '⚔️': 'twin_blades', '🛡️': 'shield_bash', '💣': 'bomb',
  '🧪': 'potion', '🌀': 'vortex', '⏳': 'hourglass', '☠️': 'skull',
  '🔮': 'mp_orb', '🔥': 'fireball', '💫': 'stun_star', '🐾': 'paw',
  '🗿': 'totem', '🪞': 'mirror', '💨': 'twin_blades', '🪓': 'axe',
  '📯': 'horn', '⚙️': 'gear', '🍲': 'cauldron', '🏹': 'arrow',
  '🪤': 'bear_trap', '🐺': 'paw', '✨': 'chalice', '✝️': 'cross',
  '⚰️': 'scythe', '💀': 'skull', '💧': 'ice_shard', '⚡': 'thunder',
  '🪨': 'boulder', '👁️': 'eye_curse',
};

let activeSkillFilter = 'all';
let hoveredPreviewSkillId = null;

const SAVE_KEY = 'cripta_infinita_save_v4';
const RUN_SAVE_KEY = 'cripta_infinita_run_v1';
const GAME_VERSION = 'v1.0.3 Beta (?v=143)';
const FEEDBACK_REPO = 'https://github.com/tefpoletto-maker/cripta-infinita';
const FEEDBACK_EMAIL = 'tefpoletto@gmail.com';
const MAX_BACKPACK = 10;
const MAX_CONSUMABLE_STACK = 5;
const MAX_ACTIVE_SKILLS = 4;
const MAX_SUMMONS = 2;
const MAX_RUN_SOULS = 200;
const MAX_ULT_CHARGE = 10;
const MAX_COMBAT_TURNS = 40;
const MAX_CAMPFIRE_ADS_PER_RUN = 2;
const FIRST_RUN_SOUL_BONUS = 12;

function combatMs(ms) {
  return (state && state.meta && state.meta.combatSpeed === 2)
    ? Math.max(90, Math.round(ms * 0.48))
    : ms;
}

function getCombatOvertimeMult(r) {
  const rd = (r && r.combatRound) || 1;
  if (rd <= 22) return 1.0;
  if (rd <= 34) return 1 + (rd - 22) * 0.14;
  return 2.68 + (rd - 34) * 0.55;
}

function getFloorSoulCap(floor) {
  // Media de ate 15 almas no 1o andar, decaindo suavemente (~196 almas somadas ate o andar 30, teto 200/run)
  return Math.max(2, Math.round(15 / (1 + (Math.max(1, floor) - 1) * 0.12)));
}

function grantRunSouls(rawAmount, { ignoreFloorCap = false } = {}) {
  const r = state.run;
  if (!r || rawAmount <= 0) return 0;
  const runLeft = Math.max(0, MAX_RUN_SOULS - (r.soulsEarned || 0));
  if (runLeft <= 0) return 0;
  let cap = runLeft;
  if (!ignoreFloorCap) {
    const floorCap = getFloorSoulCap(r.floor);
    const floorLeft = Math.max(0, floorCap - (r.floorSoulsEarned || 0));
    cap = Math.min(cap, floorLeft);
  }
  const gained = Math.max(0, Math.min(Math.round(rawAmount), cap));
  r.soulsEarned = (r.soulsEarned || 0) + gained;
  if (!ignoreFloorCap) r.floorSoulsEarned = (r.floorSoulsEarned || 0) + gained;
  return gained;
}

const sfx = new SoundEngine();
const ads = new AdMobBridge();
const vfx = new VfxEngine();
let combatSeq = 0;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem('cripta_infinita_save_v3');
    if (raw) {
      const parsed = JSON.parse(raw);
      const validIds = HERO_CLASSES.map((c) => c.id);
      if (!validIds.includes(parsed.selectedClassId)) parsed.selectedClassId = 'warrior';
      const bestByCls = parsed.bestFloorByClass ?? {};
      const migratedF10 = Array.isArray(parsed.clearedFloor10Classes)
        ? parsed.clearedFloor10Classes
        : Object.entries(bestByCls).filter(([cid, fl]) => cid !== 'peasant' && fl >= 11).map(([cid]) => cid);
      const migratedF30 = Array.isArray(parsed.conqueredFloor30Classes)
        ? parsed.conqueredFloor30Classes
        : Object.entries(bestByCls).filter(([, fl]) => fl >= 31).map(([cid]) => cid);
      return {
        souls: parsed.souls ?? 10,
        bestFloor: parsed.bestFloor ?? 1,
        highestClearedFloor: Math.max(parsed.highestClearedFloor ?? 0, Math.max(0, (parsed.bestFloor ?? 1) - 1)),
        bestFloorByClass: bestByCls,
        ownedRelics: parsed.ownedRelics ?? [],
        equippedRelics: parsed.equippedRelics ?? [],
        relicLevels: parsed.relicLevels ?? {},
        unlockedClasses: parsed.unlockedClasses ?? ['warrior', 'mage', 'rogue'],
        clearedClasses: parsed.clearedClasses ?? [],
        clearedFloor10Classes: migratedF10,
        conqueredFloor30Classes: migratedF30,
        adSoulDate: parsed.adSoulDate || '',
        adSoulCount: parsed.adSoulCount ?? 0,
        selectedClassId: parsed.selectedClassId || 'warrior',
        classGender: parsed.classGender ?? {},
        combatSpeed: parsed.combatSpeed === 2 ? 2 : 1,
        reducedMotion: parsed.reducedMotion ?? Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
        firstRunBonusClaimed: Boolean(parsed.firstRunBonusClaimed),
      };
    }
  } catch (e) {
    console.warn('Falha ao carregar save:', e);
  }
  const sysRedMotion = Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  return {
    souls: 10,
    bestFloor: 1,
    highestClearedFloor: 0,
    bestFloorByClass: {},
    ownedRelics: [],
    equippedRelics: [],
    relicLevels: {},
    unlockedClasses: ['warrior', 'mage', 'rogue'],
    clearedClasses: [],
    clearedFloor10Classes: [],
    conqueredFloor30Classes: [],
    adSoulDate: '',
    adSoulCount: 0,
    selectedClassId: 'warrior',
    classGender: {},
    combatSpeed: 1,
    reducedMotion: sysRedMotion,
    firstRunBonusClaimed: false,
  };
}

const MAX_DAILY_SOUL_ADS = 3;

function getLocalDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getDailySoulAdsRemaining() {
  const today = getLocalDateKey();
  if (state.meta.adSoulDate !== today) {
    state.meta.adSoulDate = today;
    state.meta.adSoulCount = 0;
  }
  return Math.max(0, MAX_DAILY_SOUL_ADS - (state.meta.adSoulCount || 0));
}

function writeSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Falha ao salvar:', e);
  }
}

// ==========================================
// SALVAMENTO AUTOMATICO NO MEIO DA PARTIDA (RETOMAR RUN)
// ==========================================
function saveActiveRun() {
  const r = state.run;
  if (!r || !r.cls || !r.maze || r.hp <= 0) return;
  try {
    const serialized = {
      ...r,
      clsId: r.cls.id,
      cls: undefined,
      flags: Array.from(r.flags || []),
      postLevelCallback: null,
      turnLock: false,
      maze: {
        ...r.maze,
        rooms: Array.from(r.maze.rooms.entries()),
      },
    };
    localStorage.setItem(RUN_SAVE_KEY, JSON.stringify(serialized));
  } catch (e) {
    console.warn('Falha ao salvar partida em andamento:', e);
  }
}

function clearSavedRun() {
  try {
    localStorage.removeItem(RUN_SAVE_KEY);
  } catch (e) {
    console.warn('Falha ao limpar partida salva:', e);
  }
}

function loadSavedRunRaw() {
  try {
    const raw = localStorage.getItem(RUN_SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.clsId || !parsed.maze || !Array.isArray(parsed.maze.rooms) || parsed.hp <= 0) return null;
    const cls = HERO_CLASSES.find((c) => c.id === parsed.clsId);
    if (!cls) return null;
    return { parsed, cls };
  } catch (_) {
    return null;
  }
}

function resumeSavedRun() {
  const loaded = loadSavedRunRaw();
  if (!loaded) {
    renderMenu();
    return;
  }
  const { parsed, cls } = loaded;
  const mergedSkills = Array.isArray(parsed.skills) ? [...parsed.skills] : [];
  if (Array.isArray(parsed.pendingSkills) && parsed.pendingSkills.length > 0) {
    parsed.pendingSkills.forEach((psk) => {
      if (psk && !mergedSkills.some((s) => s.id === psk.id || s.name === psk.name)) {
        mergedSkills.push(psk);
      }
    });
  }
  const restored = {
    ...parsed,
    skills: mergedSkills,
    cls,
    flags: new Set(parsed.flags || []),
    pendingSkills: [],
    levelQueue: parsed.levelQueue || [],
    skillCds: parsed.skillCds || {},
    heroDebuffs: { poison: 0, burn: 0, bleed: 0, chill: 0, ...(parsed.heroDebuffs || {}) },
    summons: Array.isArray(parsed.summons) ? parsed.summons : [],
    peasantCrafts: parsed.peasantCrafts || {},
    branchChoices: parsed.branchChoices || {},
    guardDmgReduction: parsed.guardDmgReduction || 0,
    evadeBonusTurn: parsed.evadeBonusTurn || 0,
    combatArmorBonus: parsed.combatArmorBonus || 0,
    beastTurns: parsed.beastTurns || 0,
    hunterAmmo: parsed.hunterAmmo || 'fire',
    merchantConsumables: Array.isArray(parsed.merchantConsumables) ? parsed.merchantConsumables : [],
    biomeOrder: Array.isArray(parsed.biomeOrder) && parsed.biomeOrder.length ? parsed.biomeOrder : buildSemiScriptedBiomeOrder(),
    blockBossSchedule: parsed.blockBossSchedule || buildSemiScriptedBossSchedule(),
    usedBlockBossSprites: parsed.usedBlockBossSprites || {},
    firstCombatDone: parsed.firstCombatDone ?? ((parsed.level || 0) > 0 || (parsed.floor || 1) > 1),
    adReviveUsedInRun: Boolean(parsed.adReviveUsedInRun || parsed.adReviveUsedThisFloor),
    adCampfireUsed: parsed.adCampfireUsed || 0,
    respecCount: parsed.respecCount || 0,
    guaranteedRespecSpawned: Boolean(parsed.guaranteedRespecSpawned),
    runExtraSprites: Array.isArray(parsed.runExtraSprites) ? parsed.runExtraSprites : [],
    pendingReward: parsed.pendingReward || null,
    floorMod: parsed.floorMod || FLOOR_MODIFIERS[0],
    floorSoulsEarned: parsed.floorSoulsEarned || 0,
    soulsEarned: Math.min(MAX_RUN_SOULS, parsed.soulsEarned || 0),
    baseMag: parsed.baseMag ?? (cls.stats.mag ?? parsed.baseAtk ?? 8),
    baseMdef: parsed.baseMdef ?? (cls.stats.mdef ?? parsed.baseDef ?? 2),
    ultCharge: parsed.ultCharge ?? (parsed.ultimate ? MAX_ULT_CHARGE : 0),
    combatRound: parsed.combatRound || 1,
    passives: {
      dmgReduction: 0,
      healPower: 0,
      lifesteal: 0,
      armorPierce: 0,
      skillDmgPct: 0,
      critMultBonus: 0,
      holyVsEvil: 0,
      poisonPower: 0,
      burnPower: 0,
      bleedPower: 0,
      comboBonus: 0,
      elementalBonus: 0,
      summonPower: 0,
      summonHpPct: 0,
      postCombatHeal: 0,
      startShield: 0,
      startIllusions: 0,
      turnMpRegen: 0,
      goldPct: 0,
      xpPct: 0,
      potionPower: 0,
      potionSaveChance: 0,
      ...(parsed.passives || {}),
    },
    turnMpFlags: { crit: false, combo: false, illus: false },
    postLevelCallback: null,
    turnLock: false,
    pkmnSubmenu: 'root',
    maze: {
      ...parsed.maze,
      rooms: new Map(parsed.maze.rooms),
    },
  };
  (restored.enemies || []).forEach((en) => {
    if (!en) return;
    if (en.mag === undefined) en.mag = en.atk || 10;
    if (en.mdef === undefined) en.mdef = en.def || 2;
    if (!en.atkStyle) en.atkStyle = 'physical';
    if (en.acid === undefined) en.acid = 0;
    if (en.chargeStage === undefined) en.chargeStage = 0;
    if (en.phase === undefined) en.phase = 1;
    if (en.bossScaleStacks === undefined) en.bossScaleStacks = 0;
    if (en.basePhase1MaxHp === undefined) en.basePhase1MaxHp = en.maxHp;
    if (en.canHeal === undefined) {
      const refBoss = [...BOSSES, ...SECRET_BOSSES].find((b) => b && b.sprite === en.sprite);
      en.canHeal = Boolean(en.isBoss && refBoss && refBoss.canHeal);
    }
    if (en.healsUsed === undefined) en.healsUsed = 0;
    if (en.maxHeals === undefined) en.maxHeals = en.canHeal ? ((restored.floor || 1) <= 9 ? 1 : 2) : 0;
    if (en.lastHealTurn === undefined) en.lastHealTurn = -99;
    if (!en.canHeal && en.chargeStage > 0) en.chargeStage = 0;
  });
  // Sincroniza custos/recargas atualizadas de habilidades em saves antigos
  const skillIndex = new Map();
  if (cls.baseSkill) skillIndex.set(cls.baseSkill.id, cls.baseSkill);
  if (cls.baseDefenseSkill) skillIndex.set(cls.baseDefenseSkill.id, cls.baseDefenseSkill);
  Object.values(cls.branches || {}).forEach((b) => Object.values(b.nodes || {}).forEach((n) => { if (n.skill) skillIndex.set(n.skill.id, n.skill); }));
  Object.values(cls.prestiges || {}).forEach((p) => {
    Object.values(p.branches || {}).forEach((b) => {
      Object.values(b.nodes || {}).forEach((n) => {
        if (n.skill) skillIndex.set(n.skill.id, n.skill);
      });
    });
    if (p.ultimate && p.ultimate.ultimate) {
      skillIndex.set(p.ultimate.ultimate.id, p.ultimate.ultimate);
    }
  });
  if (restored.prestigeId && !cls.isPeasant) {
    [11, 13, 15, 17, 19].forEach((lv) => {
      if ((restored.level || 0) >= lv && !restored.branchChoices[lv]) {
        restored.branchChoices[lv] = 'A';
      }
    });
  }
  Object.values(cls.crafts || {}).forEach((c) => Object.values(c.steps || {}).forEach((s) => { if (s.skill) skillIndex.set(s.skill.id, s.skill); }));
  (restored.skills || []).forEach((sk) => {
    const fresh = skillIndex.get(sk.id);
    if (!fresh) return;
    sk.mp = fresh.mp;
    if (fresh.cd) sk.cd = fresh.cd;
    else delete sk.cd;
    if (fresh.mpGain !== undefined) sk.mpGain = fresh.mpGain;
    if (fresh.mult !== undefined) sk.mult = fresh.mult;
    if (fresh.type) sk.type = fresh.type;
    if (fresh.category) sk.category = fresh.category;
    if (fresh.adaptiveOff !== undefined) sk.adaptiveOff = fresh.adaptiveOff;
    if (fresh.defScaling !== undefined) sk.defScaling = fresh.defScaling;
    if (fresh.strikeMult !== undefined) sk.strikeMult = fresh.strikeMult;
    if (fresh.summonsElemental !== undefined) sk.summonsElemental = fresh.summonsElemental;
    if (fresh.holy !== undefined) sk.holy = fresh.holy;
    if (fresh.healBase !== undefined) sk.healBase = fresh.healBase;
    if (fresh.shieldBase !== undefined) sk.shieldBase = fresh.shieldBase;
    if (fresh.stunChance !== undefined) sk.stunChance = fresh.stunChance;
    if (fresh.desc) sk.desc = fresh.desc;
    delete sk.modTag;
    if (fresh.mult !== undefined) sk.mult = fresh.mult;
    if (fresh.pierceBonus !== undefined) sk.pierceBonus = fresh.pierceBonus;
  });
  if (restored.ultimate) {
    restored.ultimate.mp = 0;
    if (skillIndex.has(restored.ultimate.id)) {
      const fu = skillIndex.get(restored.ultimate.id);
      restored.ultimate.mult = fu.mult;
      restored.ultimate.desc = fu.desc;
      if (fu.adaptiveOff !== undefined) restored.ultimate.adaptiveOff = fu.adaptiveOff;
    }
  }
  state.run = restored;
  compactConsumableStacks(state.run);
  syncHeroCaps(state.run);
  state.enemyAnims = (state.run.enemies || []).map(() => makeAnimState());
  state.summonAnims = [makeAnimState(), makeAnimState()];
  showScreen('game');
  sfx.levelUp();

  const currRoom = state.run.maze.rooms.get(state.run.maze.currentKey);
  if (state.run.mode === 'combat' && state.run.enemies && state.run.enemies.some((e) => e && e.hp > 0)) {
    setLog(`Partida retomada! Combate em andamento no Andar ${state.run.floor}.`);
    updateGameUI();
  } else if (state.run.mode === 'event' && currRoom) {
    // Reconstroi botoes interativos do evento da sala atual
    if (currRoom.type === ROOM_TYPES.BOSS && currRoom.cleared) openPortalEvent();
    else if (currRoom.type === ROOM_TYPES.MERCHANT) triggerMerchantEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.BLACKSMITH) triggerBlacksmithEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.RESPEC) triggerRespecEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.REST && !currRoom.cleared) triggerRestEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.TRAP && !currRoom.cleared) triggerTrapEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.TREASURE && !currRoom.cleared) triggerTreasureEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.ALTAR && !currRoom.cleared) triggerAltarEvent(currRoom);
    else if (currRoom.type === ROOM_TYPES.FOUNTAIN && !currRoom.cleared) triggerFountainEvent(currRoom);
    else {
      state.run.mode = 'explore';
      setLog(`Partida retomada no Andar ${state.run.floor}!`);
      updateGameUI();
    }
  } else {
    state.run.mode = 'explore';
    setLog(`Partida retomada no Andar ${state.run.floor}!`);
    updateGameUI();
  }

  if (state.run.levelQueue.length > 0 || state.run.pendingSkills.length > 0) {
    processNextLevelUp();
  } else if (state.run.pendingReward) {
    dispatchPendingReward();
  }
}

function makeAnimState() {
  return { state: 'idle', timer: 0, duration: 1 };
}

const state = {
  meta: loadSave(),
  run: null,
  animTick: 0,
  heroAnim: makeAnimState(),
  enemyAnims: [makeAnimState(), makeAnimState(), makeAnimState()],
  summonAnims: [makeAnimState(), makeAnimState()],
  pinnedTooltipEl: null,
};

const $ = (id) => document.getElementById(id);
const screens = {
  menu: $('screen-menu'),
  forge: $('screen-forge'),
  game: $('screen-game'),
};

function syncMusicTrack() {
  if (!state.run || !screens.game.classList.contains('active')) {
    sfx.setMusicTrack('menu');
    return;
  }
  const r = state.run;
  const activeBoss = r.mode === 'combat' && Array.isArray(r.enemies)
    ? r.enemies.find((e) => e && e.hp > 0 && e.isBoss)
    : null;
  if (activeBoss) {
    sfx.setMusicTrack((activeBoss.phase >= 2 || r.isSecretBoss) ? 'boss_phase2' : 'boss');
    return;
  }
  const theme = getTheme(r.floor);
  sfx.setMusicTrack((theme && theme.biomeKey) || 'biome_stone');
}

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove('active'));
  screens[name].classList.add('active');
  hideTooltip();
  syncMusicTrack();
}

function setLog(msg) {
  $('combat-log').textContent = msg;
}

function getHeroPoint() {
  const isBattle = state.run && state.run.mode === 'combat';
  return isBattle ? { x: 94, y: 218 } : { x: 132, y: 174 };
}

function getEnemyPoint(idx = 0) {
  const r = state.run;
  if (!r || r.mode !== 'combat' || !r.enemies || r.enemies.length === 0) return { x: 352, y: 170 };
  const slot = getEnemySlotCoords(r.enemies.length, idx);
  return { x: slot.x, y: slot.y - Math.round(slot.size * 0.48) };
}

function getSummonPoint(idx = 0) {
  const slot = getSummonSlotCoords(idx);
  return { x: slot.x, y: slot.y - Math.round(slot.size * 0.45) };
}

function playHeroAnim(action, dur = 22) {
  state.heroAnim.state = action;
  state.heroAnim.timer = dur;
  state.heroAnim.duration = dur;
}

function playEnemyAnim(idx, action, dur = 20) {
  if (!state.enemyAnims[idx]) state.enemyAnims[idx] = makeAnimState();
  state.enemyAnims[idx].state = action;
  state.enemyAnims[idx].timer = dur;
  state.enemyAnims[idx].duration = dur;
}

function playSummonAnim(idx, action, dur = 20) {
  if (!state.summonAnims[idx]) state.summonAnims[idx] = makeAnimState();
  state.summonAnims[idx].state = action;
  state.summonAnims[idx].timer = dur;
  state.summonAnims[idx].duration = dur;
}

function pulseUi(id, cls) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('ui-hit-pulse', 'ui-heal-pulse');
  void el.offsetWidth;
  el.classList.add(cls);
}

function addFloaterAt(text, color, x, y, big = false) {
  vfx.addFloater(text, color, x, y - 24, big);
}

function itemIconImg(key, extraCls = '') {
  return `<img class="item-icon${extraCls ? ` ${extraCls}` : ''}" src="assets/items/${key}.png?v=136" alt="" onerror="this.onerror=null;this.src='assets/items/item_armor.png'">`;
}

let itemToastTimer = null;
function showItemToast(item, sourceLabel = 'Saque') {
  if (!item) return;
  const r = state.run;
  const isEq = item.itemKind === 'equip' || Boolean(item.slot);
  const isCrys = item.itemKind === 'crystal';
  const iconKey = isEq ? getEquipIconKey(item) : (item.icon || 'item_backpack');
  const rarObj = isEq ? (EQUIP_RARITIES[item.rarity || 0] || EQUIP_RARITIES[0]) : null;
  const isCos = isEq && isCosmicEquip(item);
  const borderCol = isCos ? '#d870ff' : (rarObj ? rarObj.color : (isCrys ? '#c77dff' : '#66e693'));
  const tierSound = isCos ? 4 : (rarObj ? (item.rarity || 0) : (isCrys ? 2 : 1));
  sfx.itemAcquire(tierSound);
  if (r) {
    const hPt = getHeroPoint();
    vfx.spawnEffect(isCrys || isCos ? 'holy' : 'coin_burst', hPt.x, hPt.y, hPt.x, hPt.y);
  }
  const el = $('item-toast');
  if (!el) return;
  if (itemToastTimer) clearTimeout(itemToastTimer);
  el.style.borderColor = borderCol;
  el.innerHTML = `
    ${itemIconImg(iconKey)}
    <div class="item-toast-text">
      <strong style="color:${borderCol}">${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}</strong>
      <span style="color:#cfd8ef">${sourceLabel} (guardado na mochila)</span>
    </div>
  `;
  el.classList.remove('hidden');
  itemToastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 2300);
}

function getEquipSetBadgeHtml(item, runObj = state.run) {
  if (!item || item.itemKind === 'crystal') return '';
  if (item.setId && ARMOR_SETS[item.setId]) {
    const s = ARMOR_SETS[item.setId];
    const maxPcs = s.maxPieces || 3;
    let worn = 0;
    let isThisEquipped = false;
    if (runObj && runObj.equipment) {
      Object.values(runObj.equipment).forEach((eqIt) => {
        if (!eqIt) return;
        if (eqIt.setId === item.setId) worn += 1;
        if (eqIt === item || (item.id && eqIt.id === item.id)) isThisEquipped = true;
      });
    }
    if (isThisEquipped) {
      return `<span class="equip-set-badge">Set: <span style="color:${s.color}">Conjunto ${s.name}</span> (${worn}/${maxPcs} equip.)</span>`;
    }
    const currInSlot = (runObj && runObj.equipment && item.slot) ? runObj.equipment[item.slot] : null;
    const replacesSameSet = Boolean(currInSlot && currInSlot.setId === item.setId);
    const nextWorn = Math.min(maxPcs, worn + (replacesSameSet ? 0 : 1));
    const countNote = replacesSameSet
      ? `(mantem ${worn}/${maxPcs})`
      : `(fica ${nextWorn}/${maxPcs} ao equipar)`;
    return `<span class="equip-set-badge">Set: <span style="color:${s.color}">Conjunto ${s.name}</span> ${countNote}</span>`;
  }
  return '<span class="equip-set-badge" style="color:#96a0bf">Set: Sem Conjunto (Arma)</span>';
}

let actionBannerTimer = null;
function showCombatActionBanner(emojiOrKey, actorName, moveName, desc = '', tone = 'hero', holdMs = 1550) {
  const el = $('combat-action-banner');
  if (!el) return;
  if (actionBannerTimer) clearTimeout(actionBannerTimer);
  el.className = `combat-action-banner ${tone}-tone`;
  const cleanDesc = String(desc || '').trim();
  const pxKey = EMOJI_TO_PX_KEY[emojiOrKey] || emojiOrKey || 'sword';
  el.innerHTML = `
    <div class="cab-head">${pxIconHtml(pxKey)} <span>${actorName}: ${moveName}</span></div>
    ${cleanDesc ? `<div class="cab-desc">${cleanDesc}</div>` : ''}
  `;
  actionBannerTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, holdMs);
}

function hideCombatActionBanner() {
  const el = $('combat-action-banner');
  if (actionBannerTimer) {
    clearTimeout(actionBannerTimer);
    actionBannerTimer = null;
  }
  if (el) el.classList.add('hidden');
}

// Assinatura visual e sonora individualizada para TODA habilidade do Heroi!
function resolveHeroSkillPresentation(skill, atkType, r) {
  const id = String((skill && skill.id) || '').toLowerCase();
  const tp = String((skill && skill.type) || 'attack').toLowerCase();
  const nm = String((skill && skill.name) || 'Golpe').toLowerCase();
  const clsId = (r && r.cls && r.cls.id) || 'warrior';
  const prestId = (r && r.prestigeId) || '';

  const accentByType = {
    fire: '#ff9248',
    water: '#7ce8ff',
    earth: '#d4a373',
    lightning: '#ffe66d',
    poison: '#72ef8a',
    holy: '#fff3a8',
    cursed: '#cf8aff',
    neutral: '#f0eadc',
  };
  const accent = accentByType[atkType] || '#fff3a8';

  // Mapeamento especifico por tipo/familia/nome/classe para garantir sprite + animacao + som coerentes
  if (tp === 'totem_slam' || tp === 'totemic_ult' || id.includes('tot_') || nm.includes('totem')) {
    return { spriteKey: 'totem', motion: 'rising', actorAnim: 'roar', emoji: '🗿', accent };
  }
  if (tp.includes('berzerk') || clsId === 'barbarian' && (tp === 'attack' || tp === 'multi' || tp === 'pierce_bleed' || nm.includes('machad') || nm.includes('giro') || nm.includes('carnic'))) {
    const isSpin = tp === 'multi' || skill.targetMode === 'all';
    return { spriteKey: 'axe', motion: isSpin ? 'cleave' : 'slam', actorAnim: isSpin ? 'spin' : 'heavy', emoji: '🪓', accent: '#ff5c72' };
  }
  if (tp === 'barb_brace' || tp === 'barb_retaliate' || nm.includes('rugido') || nm.includes('desafio')) {
    return { spriteKey: 'horn', motion: 'rising', actorAnim: 'roar', emoji: '📯', accent: '#ff8552' };
  }
  if (tp === 'alch_bomb' || tp === 'alchemist_ult' || nm.includes('bomba') || nm.includes('explos') || nm.includes('granada') || nm.includes('polvora')) {
    return { spriteKey: 'bomb', motion: 'arc_toss', actorAnim: 'shoot', emoji: '💣', accent: '#ff9248' };
  }
  if (tp === 'acid_splash' || prestId === 'alchemist' || clsId === 'artificer' && (atkType === 'poison' || nm.includes('frasco') || nm.includes('acido') || nm.includes('quimic') || nm.includes('formula'))) {
    return { spriteKey: 'flask_acid', motion: 'arc_toss', actorAnim: 'shoot', emoji: '🧪', accent: '#72ef8a' };
  }
  if (prestId === 'mechanic' || clsId === 'artificer' && (nm.includes('vapor') || nm.includes('engren') || nm.includes('robo') || nm.includes('torreta') || nm.includes('chave') || nm.includes('maquin'))) {
    return { spriteKey: 'gear', motion: skill.targetMode === 'self' ? 'rising' : 'projectile', actorAnim: 'shoot', emoji: '⚙️', accent: '#ffd166' };
  }
  if (tp === 'peasant_cauldron' || nm.includes('caldeirao') || nm.includes('ensopado') || nm.includes('sopa')) {
    return { spriteKey: 'cauldron', motion: 'rising', actorAnim: 'cast', emoji: '🍲', accent: '#72ef8a' };
  }
  if (nm.includes('prata') || (prestId === 'inquisitor' && (tp === 'pierce' || tp === 'ambush' || nm.includes('executor') || nm.includes('flecha')))) {
    return { spriteKey: 'silver_arrow', motion: 'projectile', actorAnim: 'shoot', emoji: '🏹', accent: '#fff6b8' };
  }
  if (clsId === 'ranger' && (nm.includes('armadilha') || nm.includes('estrepe') || nm.includes('rede'))) {
    return { spriteKey: 'bear_trap', motion: 'slam', actorAnim: 'shoot', emoji: '🪤', accent: '#cfd8e8' };
  }
  if (tp === 'warden_pack_call' || (clsId === 'ranger' && (tp === 'summon_custom' || nm.includes('lobo') || nm.includes('matilha') || nm.includes('companheir')))) {
    return { spriteKey: 'paw', motion: 'rising', actorAnim: 'roar', emoji: '🐾', accent: '#7ce8ff' };
  }
  if (clsId === 'ranger' || nm.includes('flecha') || nm.includes('disparo') || nm.includes('tiro') || nm.includes('aljava') || nm.includes('aguia')) {
    return { spriteKey: 'arrow', motion: 'projectile', actorAnim: 'shoot', emoji: '🏹', accent };
  }
  if (tp === 'feral_pounce' || tp === 'shaman_beast' || r.beastTurns > 0 || nm.includes('feral') || nm.includes('garra') || nm.includes('fera')) {
    return { spriteKey: 'claw', motion: 'thrust', actorAnim: 'heavy', emoji: '🐾', accent: '#ff9f1c' };
  }
  if (prestId === 'spirit_guardian' || (clsId === 'druid' && (tp === 'summon_custom' || tp === 'spirit_heal_all' || tp === 'spirit_ult' || nm.includes('espirit')))) {
    return { spriteKey: 'paw', motion: skill.targetMode === 'self' ? 'orbit' : 'projectile', actorAnim: 'cast', emoji: '🐺', accent: '#80ffdb' };
  }
  if (tp === 'illusion_mirror' || tp === 'trickster_clone_strike' || tp === 'trickster_ult' || nm.includes('ilus') || nm.includes('espelho') || nm.includes('vulto')) {
    return { spriteKey: 'mirror', motion: skill.targetMode === 'self' ? 'orbit' : 'thrust', actorAnim: 'dodge', emoji: '🪞', accent: '#c77dff' };
  }
  if (tp === 'starter_evade' || tp === 'dodge_strike' || tp === 'merc_riposte') {
    return { spriteKey: 'twin_blades', motion: skill.targetMode === 'self' ? 'orbit' : 'cleave', actorAnim: skill.targetMode === 'self' ? 'dodge' : 'spin', emoji: '💨', accent: '#99f3ff' };
  }
  if (tp === 'starter_defend' || tp === 'attack_shield' || tp === 'shield_heal' || tp === 'paladin_aegis' || tp === 'priest_dome' || nm.includes('escudo') || nm.includes('basti') || nm.includes('egide')) {
    return { spriteKey: 'shield_bash', motion: skill.targetMode === 'self' ? 'orbit' : 'slam', actorAnim: 'guard', emoji: '🛡️', accent: '#69b8ff' };
  }
  if (tp === 'cleric_bless' || (skill.targetMode === 'self' && (skill.healBase || tp.includes('heal')))) {
    return { spriteKey: 'chalice', motion: 'rising', actorAnim: 'cast', emoji: '✨', accent: '#80ed99' };
  }
  if (tp === 'holy_cleanse' || tp === 'holy_purge' || tp === 'paladin_ult' || tp === 'priest_ult' || tp === 'inquisitor_accuse' || atkType === 'holy') {
    const useHammer = clsId === 'warrior' || nm.includes('martelo');
    return { spriteKey: useHammer ? 'hammer' : 'cross', motion: useHammer ? 'slam' : 'sky_drop', actorAnim: useHammer ? 'heavy' : 'cast', emoji: '✝️', accent: '#fff3a8' };
  }
  if (tp === 'warlock_consume' || tp === 'warlock_explode' || tp === 'warlock_ult' || nm.includes('ceifa') || nm.includes('sacrif') || nm.includes('foice')) {
    return { spriteKey: 'scythe', motion: 'cleave', actorAnim: 'heavy', emoji: '⚰️', accent: '#d870ff' };
  }
  if (tp.startsWith('necro_') || nm.includes('dren') || nm.includes('vampir') || nm.includes('sangue') && clsId === 'bruxo') {
    const isFang = nm.includes('dren') || nm.includes('sifao') || nm.includes('sangue');
    return { spriteKey: isFang ? 'fang' : 'skull', motion: isFang ? 'thrust' : 'projectile', actorAnim: 'cast', emoji: '💀', accent: '#c77dff' };
  }
  if (tp === 'summon_custom' || tp === 'summon_golem' || tp === 'evoker_occult_summon' || tp === 'summon_command_strike') {
    return { spriteKey: 'horn', motion: 'rising', actorAnim: 'cast', emoji: '🌀', accent: '#7ce8ff' };
  }
  if (clsId === 'rogue' || tp === 'ambush' || tp === 'assassin_ult' || tp === 'peasant_steal' || nm.includes('adaga') || nm.includes('furtiv') || nm.includes('cirurg')) {
    const isTwin = tp === 'multi' || tp === 'assassin_ult';
    return { spriteKey: isTwin ? 'twin_blades' : 'dagger', motion: isTwin ? 'cleave' : 'thrust', actorAnim: isTwin ? 'spin' : 'attack', emoji: '🗡️', accent: atkType === 'poison' ? '#72ef8a' : '#e0b8ff' };
  }
  if (atkType === 'fire' || tp === 'burn' || tp === 'archmage_ult') {
    return { spriteKey: 'fireball', motion: tp === 'archmage_ult' ? 'sky_drop' : 'projectile', actorAnim: 'cast', emoji: '🔥', accent: '#ff9248' };
  }
  if (atkType === 'water' || tp === 'chill') {
    return { spriteKey: 'ice_shard', motion: 'projectile', actorAnim: 'cast', emoji: '💧', accent: '#7ce8ff' };
  }
  if (atkType === 'lightning' || tp === 'evoker_ult') {
    return { spriteKey: 'thunder', motion: 'sky_drop', actorAnim: 'cast', emoji: '⚡', accent: '#ffe66d' };
  }
  if (atkType === 'earth' || tp === 'heavy_stun' || tp === 'nature_strike') {
    const useHammer = clsId === 'warrior' || clsId === 'barbarian' || nm.includes('quebra');
    return { spriteKey: useHammer ? 'hammer' : 'boulder', motion: 'slam', actorAnim: useHammer ? 'heavy' : 'cast', emoji: '🪨', accent: '#d4a373' };
  }
  if (atkType === 'poison' || tp === 'poison' || tp === 'poison_chill') {
    return { spriteKey: 'flask_acid', motion: 'arc_toss', actorAnim: 'shoot', emoji: '☠️', accent: '#72ef8a' };
  }
  if (atkType === 'cursed' || tp === 'curse_wave' || tp === 'curse_detonate') {
    return { spriteKey: 'eye_curse', motion: 'projectile', actorAnim: 'cast', emoji: '👁️', accent: '#cf8aff' };
  }
  if (tp === 'multi') {
    return { spriteKey: 'twin_blades', motion: 'cleave', actorAnim: 'spin', emoji: '⚔️', accent };
  }
  return { spriteKey: 'sword', motion: 'cleave', actorAnim: 'attack', emoji: '⚔️', accent };
}

// Nome proprio, animacao, Sprite de ataque e descricao detalhada de CADA habilidade dos monstros!
function getMonsterMoveName(e, intent) {
  if (!e || !intent) return 'Ataque';
  const tInfo = COMBAT_TYPES[normalizeType(e.attackType)] || COMBAT_TYPES.neutral;
  switch (intent.type) {
    case 'charge_1': return 'Concentrar Poder (1/2)';
    case 'charge_2': return 'Sobrecarga Vital (2/2)';
    case 'regen_blast': return e.special ? `${e.special} Regenerativo` : 'Explosao Vampirica';
    case 'summon_minion': return 'Chamado das Profundezas';
    case 'fury': return 'Rugido de Furia';
    case 'defend': return 'Postura Blindada';
    case 'drain_mp': return 'Sifao de Mana';
    case 'heavy': return e.special || `Golpe Brutal de ${tInfo.name}`;
    case 'multi': return e.special || 'Assalto Duplo';
    case 'debuff': {
      const debNames = { poison: 'Peconha', burn: 'Chama Maldita', bleed: 'Corte Lacerante', chill: 'Sopro Gelido' };
      return e.special || debNames[e.trait] || 'Maldicao Sombria';
    }
    default: {
      if (intent.style === 'magic') {
        const magNames = {
          fire: 'Brasa Arcana',
          water: 'Jato Glacial',
          earth: 'Estilhaco Rochoso',
          lightning: 'Faisca Condutora',
          poison: 'Nuvem Venenosa',
          holy: 'Feixe Radiante',
          cursed: 'Orbe Sombrio',
          neutral: 'Pulso Arcano',
        };
        return magNames[tInfo.id] || 'Disparo Magico';
      }
      const sp = String(e.sprite || '');
      if (sp.includes('bat') || sp.includes('wolf') || sp.includes('dog') || sp.includes('spider') || sp.includes('rat') || sp.includes('snake') || sp.includes('hydra')) return 'Presas Ferais';
      if (sp.includes('knight') || sp.includes('skeleton') || sp.includes('goblin') || sp.includes('doge')) return 'Golpe de Lamina';
      if (sp.includes('orc') || sp.includes('minotaur') || sp.includes('golem') || sp.includes('cyclops')) return 'Pancada Colossal';
      return 'Investida Hostil';
    }
  }
}

function resolveMonsterPresentation(e, intent) {
  const bInfo = getEnemyIntentBubbleInfo(e);
  const atkType = normalizeType((e && e.attackType) || 'neutral');
  const sp = String((e && e.sprite) || '');
  const accentByType = {
    fire: '#ff9248',
    water: '#7ce8ff',
    earth: '#d4a373',
    lightning: '#ffe66d',
    poison: '#72ef8a',
    holy: '#fff3a8',
    cursed: '#cf8aff',
    neutral: '#ff6b7a',
  };
  const accent = accentByType[atkType] || '#ff6b7a';

  if (!intent) return { spriteKey: 'claw', motion: 'cleave', actorAnim: 'attack', emoji: bInfo.emoji, accent };
  if (intent.type === 'charge_1' || intent.type === 'charge_2') {
    return { spriteKey: 'hourglass', motion: 'rising', actorAnim: 'cast', emoji: '⏳', accent: '#ffcf4d' };
  }
  if (intent.type === 'summon_minion') {
    return { spriteKey: 'horn', motion: 'rising', actorAnim: 'cast', emoji: '🌀', accent: '#c77dff' };
  }
  if (intent.type === 'fury') {
    return { spriteKey: 'axe', motion: 'rising', actorAnim: 'roar', emoji: '🔥', accent: '#ff9f1c' };
  }
  if (intent.type === 'defend') {
    return { spriteKey: 'shield_bash', motion: 'slam', actorAnim: 'guard', emoji: '🛡️', accent: '#69b8ff' };
  }
  if (intent.type === 'regen_blast') {
    return { spriteKey: 'chalice', motion: 'projectile', actorAnim: 'heavy', emoji: '🧪', accent: '#ff2e63' };
  }
  if (intent.type === 'drain_mp') {
    return { spriteKey: 'eye_curse', motion: 'projectile', actorAnim: 'cast', emoji: '🔮', accent: '#9b87ff' };
  }
  if (intent.type === 'debuff') {
    const sk = e.trait === 'burn' ? 'fireball' : (e.trait === 'chill' ? 'ice_shard' : (e.trait === 'bleed' ? 'fang' : 'flask_acid'));
    return { spriteKey: sk, motion: 'arc_toss', actorAnim: 'cast', emoji: '☠️', accent };
  }
  if (intent.type === 'multi') {
    return { spriteKey: 'twin_blades', motion: 'cleave', actorAnim: 'spin', emoji: '⚔️', accent };
  }
  if (intent.type === 'heavy') {
    if (intent.style === 'magic') {
      const mMap = { fire: 'bomb', water: 'ice_shard', earth: 'boulder', lightning: 'thunder', poison: 'flask_acid', holy: 'cross', cursed: 'skull' };
      return { spriteKey: mMap[atkType] || 'bomb', motion: 'arc_toss', actorAnim: 'cast', emoji: '💣', accent };
    }
    const pKey = (sp.includes('orc') || sp.includes('golem') || sp.includes('minotaur')) ? 'hammer' : 'twin_blades';
    return { spriteKey: pKey, motion: 'slam', actorAnim: 'heavy', emoji: '⚔️', accent };
  }
  // Ataque comum do monstro
  if (intent.style === 'magic') {
    const mMap = { fire: 'fireball', water: 'ice_shard', earth: 'boulder', lightning: 'thunder', poison: 'flask_acid', holy: 'cross', cursed: 'skull' };
    return { spriteKey: mMap[atkType] || 'skull', motion: 'projectile', actorAnim: 'shoot', emoji: '🗡️', accent };
  }
  if (sp.includes('bat') || sp.includes('spider') || sp.includes('snake') || sp.includes('vampire') || sp.includes('chupa')) {
    return { spriteKey: 'fang', motion: 'thrust', actorAnim: 'attack', emoji: '🗡️', accent };
  }
  if (sp.includes('knight') || sp.includes('skeleton') || sp.includes('goblin') || sp.includes('doge')) {
    return { spriteKey: 'sword', motion: 'cleave', actorAnim: 'attack', emoji: '🗡️', accent };
  }
  if (sp.includes('orc') || sp.includes('minotaur') || sp.includes('golem')) {
    return { spriteKey: 'axe', motion: 'slam', actorAnim: 'heavy', emoji: '🗡️', accent };
  }
  return { spriteKey: 'claw', motion: 'cleave', actorAnim: 'attack', emoji: '🗡️', accent };
}

function describeEnemyIntentPlain(e) {
  if (!e || e.hp <= 0) return { emoji: '💀', moveName: 'Derrotado', shortDesc: 'Inimigo derrotado.', fullDesc: 'Este oponente ja foi derrotado.' };
  const bInfo = getEnemyIntentBubbleInfo(e);
  if ((e.stun || 0) > 0) {
    return {
      emoji: '💫',
      moveName: 'Atordoado',
      shortDesc: 'Atordoado: vai perder a proxima acao!',
      fullDesc: 'Esta atordoado neste turno e nao conseguira realizar nenhuma acao.',
    };
  }
  const intent = e.intent || computeEnemyIntent(e);
  const moveName = getMonsterMoveName(e, intent);
  const tInfo = COMBAT_TYPES[normalizeType(e.attackType)] || COMBAT_TYPES.neutral;
  const stWord = intent.style === 'magic' ? 'Magico' : 'Fisico';

  switch (intent.type) {
    case 'charge_1':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: ganha +${intent.shield || 10} ESC e inicia carga (1/2).`,
        fullDesc: `Vai erguer +${intent.shield || 10} de Barreira e iniciar um carregamento de 2 turnos. Atordoar interrompe a carga!`,
      };
    case 'charge_2':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: concluindo carga (2/2)! Proximo turno: golpe + cura!`,
        fullDesc: `Ultimo turno de preparacao (2/2)! No turno seguinte disparara um ataque massivo que regenera a propria Vida.`,
      };
    case 'regen_blast': {
      const pct = Math.round((intent.healPct || 0.15) * 100);
      return {
        emoji: `${bInfo.emoji}💣`,
        moveName,
        shortDesc: `${moveName}: golpe ${stWord} ${tInfo.name} (${intent.dmg} base) e cura ${pct}% HP!`,
        fullDesc: `Ataque Especial Carregado (${stWord}, tipo ${tInfo.name}): causa ${intent.dmg} de poder base e regenera ${pct}% da Vida Maxima do chefe!`,
      };
    }
    case 'summon_minion':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: vai invocar um lacaio aliado para o campo!`,
        fullDesc: `Vai chamar um lacaio reforco para lutar ao lado dele na arena.`,
      };
    case 'fury':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: aumenta o proprio ATQ e MAG em +${intent.atkGain}!`,
        fullDesc: `Nao ataca neste turno, mas eleva permanentemente seu Ataque Fisico e Magico em +${intent.atkGain} ate o fim da luta.`,
      };
    case 'defend':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: ganha +${intent.shield} ESC e ataca (${intent.dmg} ${stWord} ${tInfo.name}).`,
        fullDesc: `Ergue +${intent.shield} de Barreira defensiva e desfere um golpe cauteloso ${stWord} de ${tInfo.name} (${intent.dmg} de poder base).`,
      };
    case 'drain_mp':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: ${intent.dmg} Magico (${tInfo.name}) e drena ${intent.mpDrain} MP!`,
        fullDesc: `Ataque espiritual Magico de ${tInfo.name} (${intent.dmg} base) que tambem rouba ate ${intent.mpDrain} de Mana do seu personagem.`,
      };
    case 'debuff': {
      const debLabel = { poison: 'Veneno', burn: 'Queimadura', bleed: 'Sangramento', chill: 'Congelamento (-20% ATQ)' }[e.trait] || 'Penalidade';
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: ${intent.dmg} ${stWord} (${tInfo.name}) + aplica ${debLabel}!`,
        fullDesc: `Golpe debilitante ${stWord} de ${tInfo.name} (${intent.dmg} base) que aplica ${debLabel} por 2 turnos se atingir.`,
      };
    }
    case 'multi':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: 2 golpes ${stWord}s de ${tInfo.name} (~${intent.dmg} x 2)!`,
        fullDesc: `Ataque Especial Duplo (${stWord}, tipo ${tInfo.name}, Poder ${intent.power || 35}x2, Precisao ${Math.round((intent.acc || 0.96) * 100)}%): golpeia 2 vezes seguidas (~${intent.dmg} por acerto).`,
      };
    case 'heavy':
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: Especial ${stWord} de ${tInfo.name} (~${intent.dmg} dano)!`,
        fullDesc: `Ataque Especial Poderoso (${stWord}, tipo ${tInfo.name}, Poder ${intent.power || 82}, Precisao ${Math.round((intent.acc || 0.93) * 100)}%): estimado em ~${intent.dmg} de dano contra sua ${intent.style === 'magic' ? 'DEF Magica' : 'DEF Fisica'}.`,
      };
    default:
      return {
        emoji: bInfo.emoji,
        moveName,
        shortDesc: `${moveName}: Ataque ${stWord} de ${tInfo.name} (~${intent.dmg} dano).`,
        fullDesc: `Ataque padrao (${stWord}, tipo ${tInfo.name}, Poder ${intent.power || 58}, Precisao 100%): estimado em ~${intent.dmg} de dano contra sua ${intent.style === 'magic' ? 'DEF Magica' : 'DEF Fisica'}.`,
      };
  }
}

function openEnemyIntentModal() {
  const r = state.run;
  if (!r || r.mode !== 'combat' || !r.enemies || r.enemies.length === 0) return;
  sfx.click();
  const cardsHtml = r.enemies.map((e, idx) => {
    if (!e || e.hp <= 0) return '';
    const info = describeEnemyIntentPlain(e);
    const bInfo = getEnemyIntentBubbleInfo(e);
    const typesHtml = (e.types || ['neutral']).map((t) => renderTypeBadge(t)).join(' ');
    const weakList = Object.keys(COMBAT_TYPES).filter((tk) => tk !== 'neutral' && getEffectiveTypeMatch(tk, e.types).mult > 1.05);
    const resList = Object.keys(COMBAT_TYPES).filter((tk) => tk !== 'neutral' && getEffectiveTypeMatch(tk, e.types).mult < 0.95);
    return `
      <div class="choice-card" style="border-color:${idx === r.selectedEnemyIdx ? 'var(--gold)' : bInfo.border}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <strong>${pxIconHtml(bInfo.spriteKey || 'sword')} ${e.name} Nv.${e.level || getFloorExpectedLevel(r.floor)} (${e.hp}/${e.maxHp} HP)</strong>
          <div>${typesHtml}</div>
        </div>
        <p style="color:#fff2a6"><strong>Proxima Acao (${info.moveName}):</strong> ${info.fullDesc}</p>
        <p style="font-size:11px;color:#cfd6f0">Atributos: ATQ ${e.atk} | MAG ${e.mag ?? e.atk} | DEF ${e.def} | DEFM ${e.mdef ?? e.def}${e.shield > 0 ? ` | ESC ${e.shield}` : ''}</p>
        ${weakList.length > 0 ? `<p style="font-size:11px">Fraqueza (1,25x): ${weakList.map((t) => renderTypeBadge(t)).join(' ')}${resList.length > 0 ? ` | Resiste (0,75x): ${resList.map((t) => renderTypeBadge(t)).join(' ')}` : ''}</p>` : ''}
      </div>
    `;
  }).filter(Boolean).join('');

  const legendHtml = `
    <div class="choice-mod" style="color:#f0eadc;background:#19162b;border-color:#5a4b8c">
      <strong>Legenda dos Baloes de Pensamento:</strong><br>
      🗡️ Ataque comum | 🛡️ Defesa/Escudo | ⚔️ Especial Fisico/Duplo | 💣 Especial Magico/Bomba | 🧪 Cura/Regeneracao | 🌀 Invocacao | ⏳ Carregando | ☠️ Penalidade | 🔮 Drenar MP | 🔥 Furia | 💫 Atordoado
    </div>
  `;

  openModal('Intencoes e Detalhes dos Monstros', `${cardsHtml}${legendHtml}`, [
    { label: 'Voltar ao Combate', cls: 'btn-primary', onClick: closeModal },
  ]);
}

// Popup visual com o Sprite grande do item recebido em batalha ou evento + som de raridade!
function showItemReceivedModal(item, sourceLabel = 'Recompensa', afterCb = null) {
  if (!item) {
    if (afterCb) afterCb();
    return;
  }
  const r = state.run;
  const isEq = item.itemKind === 'equip' || Boolean(item.slot);
  const isCrys = item.itemKind === 'crystal';
  const iconKey = isEq ? getEquipIconKey(item) : (item.icon || 'item_backpack');
  const rarObj = isEq ? (EQUIP_RARITIES[item.rarity || 0] || EQUIP_RARITIES[0]) : null;
  const isCos = isEq && isCosmicEquip(item);
  const borderCol = isCos ? '#d870ff' : (rarObj ? rarObj.color : (isCrys ? '#c77dff' : '#66e693'));
  const titleColor = borderCol;
  const tierSound = isCos ? 4 : (rarObj ? (item.rarity || 0) : (isCrys ? 2 : 1));

  sfx.itemAcquire(tierSound);
  if (r) {
    const hPt = getHeroPoint();
    vfx.spawnEffect(isCrys || isCos ? 'holy' : 'coin_burst', hPt.x, hPt.y, hPt.x, hPt.y);
  }

  const subStats = isEq
    ? formatEquipStats(getItemScaledStats(item))
    : (item.desc || '');
  const typeAndSetHtml = isEq
    ? `<div style="margin-top:2px">${getEquipTypeTagHtml(item)}</div><div>${getEquipSetBadgeHtml(item, r)}</div>`
    : (item.attackType ? `<div style="margin-top:2px">${renderTypeBadge(item.attackType)}</div>` : '');
  const catLabel = isEq
    ? `${(EQUIP_SLOTS.find((s) => s.id === item.slot) || { label: 'Equipamento' }).label} ${rarObj.label}`
    : (isCrys ? 'Pedra de Encantamento' : 'Item Consumivel');

  const html = `
    <div class="item-showcase-box${isCos ? ' cosmic-aura-card' : ''}" style="border-color:${borderCol}">
      <span class="equip-slot-lbl">${sourceLabel} | ${catLabel}</span>
      <img class="item-showcase-sprite" style="border-color:${borderCol}" src="assets/items/${iconKey}.png?v=136" alt="${item.name}" onerror="this.onerror=null;this.src='assets/items/item_armor.png'">
      <strong style="font-size:13px;color:${titleColor}">${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}</strong>
      <span class="equip-item-stats" style="font-size:10px">${subStats}</span>
      ${typeAndSetHtml}
      ${item.effectLabel ? `<span class="equip-slot-lbl" style="color:#ffd085">${item.effectLabel}</span>` : ''}
    </div>
  `;

  openModal('Item Recebido!', html, [
    {
      label: 'Confirmar',
      cls: isCos || (item.rarity || 0) >= 2 ? 'btn-gold' : 'btn-primary',
      onClick: () => {
        sfx.click();
        closeModal();
        updateGameUI();
        if (afterCb) afterCb();
      },
    },
  ]);
}

function renderTypeBadge(typeId, extraAttrs = '') {
  const t = COMBAT_TYPES[normalizeType(typeId)] || COMBAT_TYPES.neutral;
  return `<span class="type-pill tt-trigger" data-tt-kind="type" data-tt-key="${t.id}" style="background:${t.bg};color:${t.color}" ${extraAttrs}>${t.short}</span>`;
}

function renderStatusBadge(key, label, detail = '') {
  const safeDetail = String(detail).replace(/"/g, '&quot;');
  return `<span class="s-pill ${key} tt-trigger" data-tt-kind="status" data-tt-key="${key}" data-tt-detail="${safeDetail}">${label}</span>`;
}

// ==========================================
// TOOLTIPS FLUTUANTES (HOVER NO DESKTOP + TOQUE/PRESSIONAR NO CELULAR)
// ==========================================
function showTooltipFor(el) {
  const tt = $('combat-tooltip');
  const shell = $('app');
  if (!el || !tt || !shell) return;

  const kind = el.dataset.ttKind;
  const key = el.dataset.ttKey;
  const detail = el.dataset.ttDetail || '';
  let title = '';
  let desc = '';

  if (kind === 'status') {
    const info = STATUS_TOOLTIPS[key];
    if (!info) return;
    title = info.title;
    desc = detail ? `${detail} ${info.desc}` : info.desc;
  } else if (kind === 'type') {
    const t = COMBAT_TYPES[key] || COMBAT_TYPES.neutral;
    title = `Tipo: ${t.name}`;
    desc = t.desc + (detail ? ` ${detail}` : '');
  } else if (kind === 'summon') {
    title = el.dataset.ttTitle || 'Evocacao';
    desc = detail;
  } else {
    return;
  }

  $('tt-title').textContent = title;
  $('tt-desc').textContent = desc;
  tt.classList.remove('hidden');

  const shellRect = shell.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  const ttRect = tt.getBoundingClientRect();

  let left = elRect.left - shellRect.left + elRect.width / 2 - ttRect.width / 2;
  left = Math.max(8, Math.min(shellRect.width - ttRect.width - 8, left));

  let top = elRect.bottom - shellRect.top + 6;
  if (top + ttRect.height > shellRect.height - 8) {
    top = elRect.top - shellRect.top - ttRect.height - 6;
  }
  top = Math.max(8, top);

  tt.style.left = `${Math.round(left)}px`;
  tt.style.top = `${Math.round(top)}px`;
}

function hideTooltip() {
  state.pinnedTooltipEl = null;
  const tt = $('combat-tooltip');
  if (tt) tt.classList.add('hidden');
}

// ==========================================
// MOCHILA UNIFICADA (LIMITE DE 10 ITENS: EQUIPS, POCOES, PERGAMINHOS E CRISTAIS)
// ==========================================
const SCROLL_SPELL_POOL = [
  { id: 'sp_fireball', name: 'Bola de Fogo', className: 'Mago', attackType: 'fire', targetMode: 'multi2', mult: 1.42, burn: 3, desc: 'Fogo em 2 Alvos + Queimadura (3t)' },
  { id: 'sp_icelance', name: 'Lanca de Gelo', className: 'Mago', attackType: 'water', targetMode: 'single', mult: 1.55, chill: 2, desc: 'Agua em 1 Alvo + Congela (2t)' },
  { id: 'sp_lightning', name: 'Relampago', className: 'Mago', attackType: 'lightning', targetMode: 'all', mult: 1.38, fullPierce: true, desc: 'Raio perfurante em TODOS os inimigos' },
  { id: 'sp_stoneprison', name: 'Prisao de Pedra', className: 'Mago', attackType: 'earth', targetMode: 'multi2', mult: 1.35, stunChance: 0.72, desc: 'Terra em 2 Alvos + chance alta de Stun' },
  { id: 'sp_holymartelo', name: 'Martelo Purificador', className: 'Paladino', attackType: 'holy', targetMode: 'multi2', mult: 1.45, healPct: 0.20, cleanse: true, desc: 'Sagrado em 2 Alvos + cura 20% HP + Purifica' },
  { id: 'sp_plagueflask', name: 'Frasco de Praga', className: 'Ladino', attackType: 'poison', targetMode: 'all', mult: 1.05, poison: 4, chill: 2, desc: 'Veneno + Congela em TODOS os inimigos' },
  { id: 'sp_cursewave', name: 'Praga Maldita', className: 'Bruxo', attackType: 'cursed', targetMode: 'multi2', mult: 1.25, poison: 3, chill: 2, desc: 'Maldito em 2 Alvos + Veneno e Congela' },
  { id: 'sp_firemine', name: 'Mina Incendiaria', className: 'Explorador', attackType: 'fire', targetMode: 'all', mult: 1.30, burn: 3, desc: 'Fogo em TODOS + Queimadura (3t)' },
  { id: 'sp_earthquake', name: 'Terremoto Vivo', className: 'Druida', attackType: 'earth', targetMode: 'all', mult: 1.28, stunChance: 0.55, desc: 'Terra em TODOS + chance de Stun' },
  { id: 'sp_banish', name: 'Selo de Banimento', className: 'Clerigo', attackType: 'holy', targetMode: 'all', mult: 1.30, stunChance: 0.50, desc: 'Sagrado em TODOS + chance de Stun' },
  { id: 'sp_pressurepot', name: 'Panela de Pressao', className: 'Campones', attackType: 'fire', targetMode: 'all', mult: 1.50, burn: 3, desc: 'Explosao de Fogo em TODOS + Queimadura!' },
  { id: 'sp_starburst', name: 'Explosao Estelar', className: 'Arquimago', attackType: 'neutral', targetMode: 'all', mult: 1.55, fullPierce: true, desc: 'Dano arcano puro perfurante em TODOS' },
];

const CREATURE_SCROLL_POOL = [
  { kind: 'wolf', name: 'Lobo Aliado', element: 'earth', desc: 'Invoca Lobo de Terra (HP proprio + ataque/turno)' },
  { kind: 'skeleton', name: 'Esqueleto', element: 'cursed', desc: 'Invoca Esqueleto Maldito tanque (+Barreira)' },
  { kind: 'imp', name: 'Diabrete', element: 'fire', desc: 'Invoca Diabrete de Fogo ofensivo' },
  { kind: 'spirit', name: 'Espirito Guardiao', element: 'water', desc: 'Invoca Espirito de Agua (+Barreira)' },
  { kind: 'dog', name: 'Cao Caramelo', element: 'earth', desc: 'Invoca Cao Caramelo leal (alta chance de proteger)' },
  { kind: 'cat', name: 'Gato Laranja', element: 'lightning', desc: 'Invoca Gato Laranja eletrico veloz' },
];

const OUT_OF_COMBAT_USABLE = new Set(['potion_hp', 'potion_hp_major', 'potion_elixir', 'potion_mp']);

function makeConsumable(kind, opts = {}) {
  const uid = `con_${Date.now()}_${Math.floor(Math.random() * 99999)}`;
  const qty = Math.max(1, Math.min(MAX_CONSUMABLE_STACK, Number(opts.qty) || 1));
  if (kind === 'spell_scroll') {
    const sp = opts.scrollSpell || SCROLL_SPELL_POOL[Math.floor(Math.random() * SCROLL_SPELL_POOL.length)];
    return {
      itemKind: 'spell_scroll',
      name: `Perg.: ${sp.name}`,
      icon: 'item_scroll_spell',
      attackType: sp.attackType,
      scrollSpell: { ...sp },
      desc: `[${sp.className}] ${sp.desc}`,
      sell: 20,
      price: 46,
      qty,
      uid,
    };
  }
  if (kind === 'creature_scroll') {
    const cr = opts.creature || CREATURE_SCROLL_POOL[Math.floor(Math.random() * CREATURE_SCROLL_POOL.length)];
    return {
      itemKind: 'creature_scroll',
      name: `Perg.: ${cr.name}`,
      icon: 'item_scroll_creature',
      attackType: cr.element,
      creatureKind: cr.kind,
      creatureName: cr.name,
      desc: cr.desc,
      sell: 18,
      price: 42,
      qty,
      uid,
    };
  }

  const map = {
    potion_hp: { itemKind: 'potion_hp', name: 'Pocao de Vida', icon: 'item_pot_hp', desc: 'Recupera 35% de Vida', sell: 10, price: 26 },
    potion_hp_major: { itemKind: 'potion_hp_major', name: 'Pocao Vida Maior', icon: 'item_pot_hp_major', desc: 'Recupera 65% de Vida', sell: 18, price: 46 },
    potion_elixir: { itemKind: 'potion_elixir', name: 'Elixir Supremo', icon: 'item_pot_elixir', desc: '100% HP, +50% MP e Purifica', sell: 28, price: 72 },
    potion_mp: { itemKind: 'potion_mp', name: 'Pocao de Mana', icon: 'item_pot_mp', desc: 'Recupera 50% de Mana', sell: 10, price: 24 },
    potion_armor: { itemKind: 'potion_armor', name: 'Pocao de Armadura', icon: 'item_pot_armor', desc: 'Barreira forte + DEF extra na luta', sell: 14, price: 32 },
    potion_fire: { itemKind: 'potion_fire', name: 'Pocao de Fogo', icon: 'item_pot_fire', attackType: 'fire', desc: 'Fogo em 2 Alvos + Queimadura (3t)', sell: 14, price: 34 },
    potion_water: { itemKind: 'potion_water', name: 'Pocao de Agua', icon: 'item_pot_water', attackType: 'water', desc: 'Agua em 2 Alvos + Congela (2t)', sell: 14, price: 34 },
    potion_poison: { itemKind: 'potion_poison', name: 'Pocao de Veneno', icon: 'item_pot_poison', attackType: 'poison', desc: 'Veneno em TODOS + Veneno (3t)', sell: 14, price: 34 },
    potion_cursed: { itemKind: 'potion_cursed', name: 'Pocao Maldita', icon: 'item_pot_cursed', attackType: 'cursed', desc: 'Maldito em 2 Alvos + Ven/Sang/Gelo', sell: 16, price: 38 },
    bomb: { itemKind: 'bomb', name: 'Bomba de Fogo', icon: 'item_bomb', attackType: 'fire', desc: 'Dano de Fogo em TODOS + Queimadura', sell: 14, price: 32 },
    summon_scroll: { itemKind: 'summon_scroll', name: 'Pergaminho Elemental', icon: 'crystal_arcane', desc: 'Invoca Elemental aliado (HP proprio)', sell: 18, price: 36 },
  };
  return { ...(map[kind] || map.potion_hp), qty, uid };
}

function rollRandomConsumable(floor = 1, highTier = false) {
  const pool = highTier
    ? [
      'potion_hp_major', 'potion_hp_major', 'potion_elixir',
      'potion_armor', 'potion_fire', 'potion_water', 'potion_poison', 'potion_cursed',
      'spell_scroll', 'spell_scroll', 'creature_scroll', 'creature_scroll', 'summon_scroll',
    ]
    : [
      'potion_hp', 'potion_hp', 'potion_mp', 'potion_armor',
      'potion_fire', 'potion_water', 'potion_poison', 'potion_cursed',
      'spell_scroll', 'creature_scroll', 'summon_scroll',
      ...(floor >= 2 ? ['potion_hp_major', 'potion_hp_major'] : ['potion_hp_major']),
      ...(floor >= 3 ? ['potion_elixir'] : []),
    ];
  return makeConsumable(pool[Math.floor(Math.random() * pool.length)]);
}

function isStackableConsumable(item) {
  return !!(item && item.itemKind && item.itemKind !== 'equip' && item.itemKind !== 'crystal');
}

function getConsumableStackKey(item) {
  return `${item.itemKind}:${item.scrollSpell ? item.scrollSpell.id : (item.creatureKind || '')}`;
}

function getItemQty(item) {
  if (!isStackableConsumable(item)) return 1;
  return Math.max(1, Number(item.qty) || 1);
}

function canFitInBackpack(r, item) {
  if (!item) return false;
  if (!isStackableConsumable(item)) return r.backpack.length < MAX_BACKPACK;
  const need = getItemQty(item);
  const key = getConsumableStackKey(item);
  let room = (MAX_BACKPACK - r.backpack.length) * MAX_CONSUMABLE_STACK;
  for (const slot of r.backpack) {
    if (isStackableConsumable(slot) && getConsumableStackKey(slot) === key) {
      room += Math.max(0, MAX_CONSUMABLE_STACK - getItemQty(slot));
    }
  }
  return room >= need;
}

function countBackpackKind(r, kind) {
  return r.backpack.filter((i) => i.itemKind === kind).reduce((acc, i) => acc + getItemQty(i), 0);
}

function addToBackpack(r, item) {
  if (!canFitInBackpack(r, item)) return false;
  if (!isStackableConsumable(item)) {
    r.backpack.push(item);
    return true;
  }
  let rem = getItemQty(item);
  const key = getConsumableStackKey(item);
  for (const slot of r.backpack) {
    if (rem <= 0) break;
    if (isStackableConsumable(slot) && getConsumableStackKey(slot) === key) {
      const cur = getItemQty(slot);
      const space = MAX_CONSUMABLE_STACK - cur;
      if (space > 0) {
        const add = Math.min(space, rem);
        slot.qty = cur + add;
        rem -= add;
      }
    }
  }
  while (rem > 0 && r.backpack.length < MAX_BACKPACK) {
    const add = Math.min(MAX_CONSUMABLE_STACK, rem);
    r.backpack.push({ ...item, qty: add });
    rem -= add;
  }
  return rem <= 0;
}

function compactConsumableStacks(r) {
  if (!r || !Array.isArray(r.backpack)) return;
  const old = r.backpack;
  r.backpack = [];
  for (const it of old) {
    if (!it) continue;
    if (!addToBackpack(r, it) && r.backpack.length < MAX_BACKPACK) {
      r.backpack.push(it);
    }
  }
}

function removeOneFromBackpack(r, idx) {
  const item = r.backpack[idx];
  if (!item) return null;
  if (isStackableConsumable(item) && getItemQty(item) > 1) {
    item.qty = getItemQty(item) - 1;
  } else {
    r.backpack.splice(idx, 1);
  }
  return item;
}

function consumeFromBackpack(r, kind) {
  const idx = r.backpack.findIndex((i) => i.itemKind === kind);
  if (idx < 0) return false;
  removeOneFromBackpack(r, idx);
  return true;
}

function getRelicLevel(id) {
  if (!state.meta.ownedRelics.includes(id)) return 0;
  const rel = PERMANENT_RELICS.find((r) => r.id === id);
  const cap = (rel && rel.maxLvl) || 1;
  return Math.min(cap, Math.max(1, (state.meta.relicLevels && state.meta.relicLevels[id]) || 1));
}

function getRelicUpgradeCost(rel, curLvl) {
  return Math.round(rel.cost * (1 + curLvl * 0.55));
}

function describeRelicFixedEffectAtLevel(rel, lvl) {
  const L = Math.max(1, lvl || 1);
  switch (rel.id) {
    case 'ruby_ring':
      return `+${8 * L}% Vida Maxima e +${2 * L} Barreira inicial fixos`;
    case 'sapphire_amulet':
      return `+${8 * L}% Mana Maxima e +${Math.ceil(L / 2)} MP por sala fixos`;
    case 'iron_buckler':
      return `+${L} DEF Fisica e +${L} DEF Magica fixos`;
    case 'fortune_coin':
      return `+${5 * L}% Ouro ganho fixo`;
    case 'sage_tome':
      return `+${5 * L}% XP ganho fixo`;
    case 'runic_blade':
      return `+${L} ATQ Fisico e +${L} ATQ Magico fixos`;
    case 'shadow_cloak':
      return `+${2 * L}% Esquiva e +${2 * L}% Critico fixos`;
    case 'dragon_tooth':
      return `+${4 * L}% dano de habilidades fixo`;
    case 'vampire_fang':
      return `+${2 * L}% Roubo de Vida e +${L}% Cura pos-luta fixos`;
    default:
      return rel.desc;
  }
}

function getRelicNextLevelGateFloor(rel, nextLvl) {
  if (!rel || !rel.tierFloorGates) return 0;
  let req = 0;
  for (const [lvKey, flReq] of Object.entries(rel.tierFloorGates)) {
    if (nextLvl >= Number(lvKey)) req = Math.max(req, Number(flReq) || 0);
  }
  return req;
}

function formatRelicForgeDesc(rel, owned, lvl) {
  const maxLvl = rel.maxLvl || 1;
  if (maxLvl <= 1) return rel.desc;
  if (!owned) {
    return `Bonus fixo no Nv.1: ${describeRelicFixedEffectAtLevel(rel, 1)} (melhora na Forja ate Nv.${maxLvl}: ${describeRelicFixedEffectAtLevel(rel, maxLvl)}).`;
  }
  if (lvl >= maxLvl) {
    return `Bonus fixo ativo (Nv.${lvl}/${maxLvl} MAX): ${describeRelicFixedEffectAtLevel(rel, lvl)}.`;
  }
  return `Bonus fixo ativo (Nv.${lvl}/${maxLvl}): ${describeRelicFixedEffectAtLevel(rel, lvl)}. Proximo Nv.${lvl + 1}: ${describeRelicFixedEffectAtLevel(rel, lvl + 1)}.`;
}

function getRelicBonuses() {
  sanitizeEquippedRelics();
  const b = {
    hpPct: 0, mpPct: 0, roomMp: 0, atkFlat: 0, magFlat: 0, defFlat: 0, mdefFlat: 0,
    skillDmgPct: 0, dodge: 0, crit: 0, goldPct: 0, xpPct: 0,
    autoRevive: 0, lifesteal: 0, revealAdjacent: 0, startShield: 0, postCombatHealPct: 0,
  };
  const activeIds = new Set(state.meta.equippedRelics || []);
  for (const rel of PERMANENT_RELICS) {
    if (rel.passiveAccount && (state.meta.ownedRelics || []).includes(rel.id) && isRelicUnlocked(rel)) {
      activeIds.add(rel.id);
    }
  }
  for (const id of activeIds) {
    const rel = PERMANENT_RELICS.find((r) => r.id === id);
    if (!rel || !isRelicUnlocked(rel)) continue;
    const lvl = getRelicLevel(id);
    for (const [k, v] of Object.entries(rel.bonus)) {
      if (k === 'roomMpHalf') {
        b.roomMp += Math.ceil(lvl / 2) * v;
        continue;
      }
      const mult = (k === 'autoRevive' || k === 'revealAdjacent') ? 1 : lvl;
      b[k] = (b[k] || 0) + v * mult;
    }
  }
  return b;
}

// ==========================================
// EQUIPAMENTOS, 7 CONJUNTOS DE ARMADURA, TIPAGEM DO JOGADOR E CRISTAIS
// ==========================================
function getActiveArmorSets(equipment) {
  const counts = {};
  ['helmet', 'armor', 'accessory'].forEach((slot) => {
    const item = equipment[slot];
    if (item && item.setId) counts[item.setId] = (counts[item.setId] || 0) + 1;
  });
  // O Conjunto Cosmico exclusivo inclui tambem a Arma Cosmica (ate 4/4 pecas!)
  if (equipment.weapon && equipment.weapon.setId === 'cosmic') {
    counts.cosmic = (counts.cosmic || 0) + 1;
  }
  return counts;
}

// Tipos defensivos do jogador definidos por Capacete + Armadura (maioria Neutro; so itens tipados ou imbuidos alteram!)
function getPlayerDefensiveTypes(equipment) {
  const types = [];
  ['helmet', 'armor'].forEach((slot) => {
    const it = equipment[slot];
    if (!it) return;
    const t = it.elementType || 'neutral';
    if (t && t !== 'neutral' && !types.includes(t)) types.push(t);
  });
  return types.length > 0 ? types : ['neutral'];
}

function getEffectiveStats(r) {
  const eq = {
    atk: 0, mag: 0, def: 0, mdef: 0, maxHp: 0, maxMp: 0, crit: 0, dodge: 0,
    startShield: 0, lifesteal: 0, revealAdjacent: 0, turnMpRegen: 0,
    skillDmgPct: 0, postCombatHealPct: 0, dmgReduction: 0, reflectPct: 0,
    mpDiscount: 0, startIllusions: 0, armorPierce: 0, healPower: 0,
    potionPower: 0, potionSaveChance: 0, critMultAdd: 0, comboAdd: 0,
    skeletonRevive: false, phoenixBurn: false, glacierChill: false, seraphPurify: false,
    weaponEffect: null, weaponType: 'neutral', enchantEffects: new Set(),
  };

  Object.values(r.equipment).forEach((item) => {
    if (!item) return;
    const upgLvl = item.upgradeLvl || 0;
    const upgMult = 1 + upgLvl * 0.25;
    const cosmicRefBonus = isCosmicEquip(item) ? upgLvl * 0.01 : 0;
    if (item.stats) {
      for (const [k, v] of Object.entries(item.stats)) {
        if (k === 'revealAdjacent') eq.revealAdjacent += v;
        else if (k === 'crit' || k === 'dodge') eq[k] += v + cosmicRefBonus;
        else if (k === 'lifesteal') eq[k] += v;
        else eq[k] += Math.round(v * upgMult);
      }
    }
    if (item.slot === 'weapon') {
      eq.weaponType = normalizeType(item.attackType || 'neutral');
      if (item.weaponEffect) {
        eq.weaponEffect = item.weaponEffect;
        if (item.weaponEffect === 'pierce') eq.armorPierce += 0.30;
        if (item.weaponEffect === 'arcane') eq.turnMpRegen += 3;
        if (item.weaponEffect === 'crit') eq.critMultAdd += 0.20;
        if (item.weaponEffect === 'heavy') eq.skillDmgPct += 0.20;
        if (item.weaponEffect === 'holy') eq.startShield += 8 + Math.max(1, r.floor || 1) * 2;
      }
    }
    const enchList = getItemEnchants(item);
    enchList.forEach((ench) => {
      for (const [k, v] of Object.entries(ench.bonus || {})) {
        eq[k] = (eq[k] || 0) + v;
      }
      if (ench.effect) eq.enchantEffects.add(ench.effect);
    });
  });

  const sets = getActiveArmorSets(r.equipment);
  const curFl = Math.max(1, r.floor || 1);
  if ((sets.gargoyle || 0) >= 2) { eq.startShield += 16; eq.def += 3; }
  if ((sets.gargoyle || 0) >= 3) { eq.dmgReduction += 0.20; eq.reflectPct += 0.45; eq.startShield += curFl * 3; }

  if ((sets.skeleton || 0) >= 2) { eq.crit += 0.10; eq.dodge += 0.08; }
  if ((sets.skeleton || 0) >= 3) { eq.skeletonRevive = true; eq.armorPierce += 0.15; }

  if ((sets.phoenix || 0) >= 2) { eq.skillDmgPct += 0.14; eq.maxHp += 20; }
  if ((sets.phoenix || 0) >= 3) { eq.phoenixBurn = true; eq.postCombatHealPct += 0.07; }

  if ((sets.glacier || 0) >= 2) { eq.maxHp += 16; eq.maxMp += 18; }
  if ((sets.glacier || 0) >= 3) { eq.dmgReduction += 0.15; eq.glacierChill = true; }

  if ((sets.shadow || 0) >= 2) { eq.dodge += 0.12; eq.maxMp += 15; }
  if ((sets.shadow || 0) >= 3) { eq.startIllusions += 1; eq.comboAdd += 0.18; eq.dmgReduction += 0.08; }

  if ((sets.seraph || 0) >= 2) { eq.maxHp += 22; eq.lifesteal += 0.09; eq.mdef += 2; }
  if ((sets.seraph || 0) >= 3) { eq.seraphPurify = true; eq.healPower += 0.25; eq.dmgReduction += 0.10; }

  if ((sets.arcane || 0) >= 2) { eq.maxMp += 22; eq.turnMpRegen += 4; eq.mdef += 2; }
  if ((sets.arcane || 0) >= 3) { eq.mpDiscount += 2; eq.skillDmgPct += 0.15; }

  if ((sets.gladiator || 0) >= 2) { eq.atk += 4; eq.crit += 0.10; }
  if ((sets.gladiator || 0) >= 3) { eq.armorPierce += 0.22; eq.lifesteal += 0.12; }

  if ((sets.sentinel || 0) >= 2) { eq.def += 4; eq.mdef += 4; eq.maxHp += 18; }
  if ((sets.sentinel || 0) >= 3) { eq.startShield += 24; eq.dmgReduction += 0.14; }

  if ((sets.wanderer || 0) >= 2) { eq.dodge += 0.10; eq.potionPower += 0.15; eq.maxMp += 14; }
  if ((sets.wanderer || 0) >= 3) { eq.potionSaveChance += 0.25; eq.postCombatHealPct += 0.07; eq.turnMpRegen += 4; }

  if ((sets.cosmic || 0) >= 2) {
    eq.atk += 5; eq.mag += 5; eq.def += 4; eq.mdef += 4; eq.maxHp += 24; eq.maxMp += 24;
  }
  if ((sets.cosmic || 0) >= 3) {
    eq.skillDmgPct += 0.18; eq.lifesteal += 0.08; eq.dmgReduction += 0.12; eq.turnMpRegen += 4;
  }
  if ((sets.cosmic || 0) >= 4) {
    eq.crit += 0.10; eq.dodge += 0.10; eq.armorPierce += 0.20; eq.startShield += 25;
  }

  const maxHp = r.baseMaxHp + eq.maxHp;
  const maxMp = r.baseMaxMp + eq.maxMp;
  const baseMagVal = r.baseMag ?? r.baseAtk;
  const baseMdefVal = r.baseMdef ?? r.baseDef;
  const summonsArr = Array.isArray(r.summons) ? r.summons : [];
  const hasTotemAnimal = summonsArr.some((s) => s && s.hp > 0 && s.kind === 'totem_animal');
  const hasTotemWar = summonsArr.some((s) => s && s.hp > 0 && s.kind === 'totem_war');
  const hasAnyTotem = hasTotemAnimal || hasTotemWar;
  const distinctSummonTypes = new Set(summonsArr.filter((s) => s && s.hp > 0).map((s) => s.element)).size;

  const beastAtk = r.beastTurns > 0 ? Math.round((r.baseAtk + eq.atk) * 0.55) : 0;
  const beastMag = r.beastTurns > 0 ? Math.round((baseMagVal + eq.mag) * 0.45) : 0;
  const beastDef = r.beastTurns > 0 ? 5 : 0;
  const beastCrit = (r.beastTurns > 0 && r.flags.has('sh_beast_fury')) ? 0.15 : 0;

  const heroPeopleMult = r.flags.has('peasant_hero_of_people') ? 1.35 : 1.0;
  const totemDefAdd = hasTotemAnimal ? 4 : 0;
  const rawDef = Math.max(0, Math.round((r.baseDef + eq.def + beastDef + totemDefAdd + (r.combatArmorBonus || 0)) * heroPeopleMult));
  const rawMdef = Math.max(0, Math.round((baseMdefVal + eq.mdef + beastDef + totemDefAdd + (r.combatArmorBonus || 0)) * heroPeopleMult));

  const rageMult = (r.barbRageStacks || 0) > 0 ? (1 + Math.min(5, r.barbRageStacks) * 0.06) : 1;
  const warTotemMult = hasTotemWar ? 1.32 : 1;
  const activeShieldConv = (r.shield || 0) > 0 ? Math.min(26, Math.round(r.shield * 0.20)) : 0;
  const shieldOffBonus = activeShieldConv + ((r.flags.has('am_shield_to_mag') && (r.shield || 0) > 0) ? Math.round(r.shield * 0.22) : 0);
  const univBastionConv = Math.max(0, Math.round((rawDef + rawMdef - (16 + curFl * 1.85)) * 0.38));
  const sentinelConv = (sets.sentinel || 0) >= 3 ? Math.round(rawDef * 0.30) : 0;
  const defToAtkConv = ((r.flags.has('w_def_to_atk') || r.prestigeId === 'paladin') ? Math.round(rawDef * 0.34) : 0) + sentinelConv + univBastionConv;
  const mdefToMagConv = ((r.flags.has('mg_defm_to_mag') || r.flags.has('cl_mdef_to_mag') || r.prestigeId === 'priest') ? Math.round(rawMdef * 0.34) : 0) + sentinelConv + univBastionConv;
  const totemDefToAtk = (hasAnyTotem && r.flags.has('tot_def_to_atk')) ? Math.round(rawDef * 0.50) : 0;
  const finalAtk = Math.round((r.baseAtk + eq.atk + beastAtk + totemDefToAtk + defToAtkConv + shieldOffBonus) * rageMult * warTotemMult * heroPeopleMult);
  const finalMag = Math.round((baseMagVal + eq.mag + beastMag + mdefToMagConv + shieldOffBonus) * heroPeopleMult);
  const rawDodge = (r.exposedTurns || 0) > 0 ? 0 : Math.min(0.70, r.baseDodge + eq.dodge);
  const lowHpActive = (r.hp || maxHp) <= maxHp * 0.50;
  const extraLifesteal = (lowHpActive && r.flags.has('bz_low_hp_vamp') ? 0.22 : 0) + ((r.undyingVampTurns || 0) > 0 ? 0.35 : 0);
  const extraPierce = (hasTotemWar ? 0.25 : 0) + (lowHpActive && r.flags.has('bz_low_hp_vamp') ? 0.25 : 0);
  const extraSkillDmg = (r.flags.has('as_dodge_scales_dmg') ? rawDodge : 0) + (distinctSummonTypes >= 2 && r.flags.has('ev_diverse_choir') ? 0.16 : 0);
  const extraMpRegen = (hasTotemWar && r.flags.has('tot_war_drums')) ? 3 : 0;

  return {
    maxHp,
    maxMp,
    atk: finalAtk,
    mag: finalMag,
    def: rawDef,
    mdef: rawMdef,
    crit: Math.min(0.90, r.baseCrit + eq.crit + beastCrit + (hasTotemWar ? 0.15 : 0)),
    dodge: rawDodge,
    startShield: (r.passives.startShield || 0) + (r.bonus.startShield || 0) + eq.startShield,
    lifesteal: (r.passives.lifesteal || 0) + eq.lifesteal + extraLifesteal,
    turnMpRegen: (r.passives.turnMpRegen || 0) + eq.turnMpRegen + extraMpRegen,
    skillDmgPct: (r.passives.skillDmgPct || 0) + eq.skillDmgPct + extraSkillDmg,
    dmgReduction: (r.passives.dmgReduction || 0) + eq.dmgReduction,
    armorPierce: (r.passives.armorPierce || 0) + eq.armorPierce + extraPierce,
    mpDiscount: (r.passives.mpDiscount || 0) + eq.mpDiscount,
    startIllusions: (r.passives.startIllusions || 0) + eq.startIllusions,
    healPower: (r.passives.healPower || 0) + eq.healPower,
    potionPower: (r.passives.potionPower || 0) + eq.potionPower,
    potionSaveChance: Math.min(0.60, (r.passives.potionSaveChance || 0) + eq.potionSaveChance),
    critMultAdd: eq.critMultAdd || 0,
    comboAdd: eq.comboAdd || 0,
    revealAdjacent: (r.bonus.revealAdjacent || 0) + eq.revealAdjacent + (r.flags.has('peasant_map_vision') ? 1 : 0),
    postCombatHealPct: (r.bonus.postCombatHealPct || 0) + eq.postCombatHealPct,
    reflectPct: eq.reflectPct,
    skeletonRevive: eq.skeletonRevive,
    phoenixBurn: eq.phoenixBurn,
    glacierChill: eq.glacierChill,
    seraphPurify: eq.seraphPurify,
    weaponEffect: eq.weaponEffect,
    weaponType: eq.weaponType,
    playerTypes: getPlayerDefensiveTypes(r.equipment),
    enchantEffects: eq.enchantEffects,
    sets,
  };
}

function syncHeroCaps(r) {
  const st = getEffectiveStats(r);
  r.maxHp = st.maxHp;
  r.maxMp = st.maxMp;
  r.hp = Math.min(r.hp, r.maxHp);
  r.mp = Math.min(r.mp, r.maxMp);
}

// ==========================================
// DESBLOQUEIO DE CLASSES, MENU PRINCIPAL E FORJA DE RELIQUIAS
// ==========================================
function getHighestClearedFloor() {
  return Math.max(state.meta.highestClearedFloor || 0, Math.max(0, (state.meta.bestFloor || 1) - 1));
}

function isRelicUnlocked(rel) {
  if (!rel) return false;
  const req = rel.unlockFloor || 0;
  return req <= 0 || getHighestClearedFloor() >= req;
}

function sanitizeEquippedRelics() {
  if (!state.meta) return;
  let dirty = false;
  if (Array.isArray(state.meta.ownedRelics)) {
    const keptOwned = [];
    for (const id of state.meta.ownedRelics) {
      const rel = PERMANENT_RELICS.find((r) => r.id === id);
      if (rel && !isRelicUnlocked(rel)) {
        const lvl = Math.max(1, (state.meta.relicLevels && state.meta.relicLevels[id]) || 1);
        let refund = rel.cost;
        for (let k = 1; k < lvl; k++) refund += getRelicUpgradeCost(rel, k);
        state.meta.souls = (state.meta.souls || 0) + refund;
        if (state.meta.relicLevels) delete state.meta.relicLevels[id];
        dirty = true;
      } else {
        const baseMaxL = (rel && rel.maxLvl) || 1;
        let maxL = baseMaxL;
        if (rel && rel.tierFloorGates) {
          for (const [lvKey, flReq] of Object.entries(rel.tierFloorGates)) {
            if (getHighestClearedFloor() < Number(flReq)) {
              maxL = Math.min(maxL, Math.max(1, Number(lvKey) - 1));
            }
          }
        }
        const rawL = Math.max(1, (state.meta.relicLevels && state.meta.relicLevels[id]) || 1);
        if (rel && rawL > maxL) {
          let refund = 0;
          for (let k = maxL; k < rawL; k++) refund += getRelicUpgradeCost(rel, k);
          state.meta.souls = (state.meta.souls || 0) + refund;
          state.meta.relicLevels[id] = maxL;
          dirty = true;
        }
        keptOwned.push(id);
      }
    }
    if (dirty) state.meta.ownedRelics = keptOwned;
  }
  if (Array.isArray(state.meta.equippedRelics)) {
    const filtered = state.meta.equippedRelics.filter((id) => {
      const rel = PERMANENT_RELICS.find((r) => r.id === id);
      return Boolean(rel && !rel.passiveAccount && isRelicUnlocked(rel) && (state.meta.ownedRelics || []).includes(id));
    });
    if (filtered.length !== state.meta.equippedRelics.length) {
      state.meta.equippedRelics = filtered;
      dirty = true;
    }
  }
  if (dirty) writeSave(state.meta);
}

function hasMasterCrown() {
  const conq = state.meta.conqueredFloor30Classes || [];
  const regularClasses = HERO_CLASSES.filter((c) => !c.isPeasant);
  return regularClasses.length > 0 && regularClasses.every((c) => conq.includes(c.id));
}

function hasSupremeMasterCrown() {
  const conq = state.meta.conqueredFloor30Classes || [];
  return HERO_CLASSES.length > 0 && HERO_CLASSES.every((c) => conq.includes(c.id));
}

function openClassPreviewTreeModal(cls) {
  if (!cls) return;
  sfx.click();
  if (cls.isPeasant) {
    const crafts = Object.values(cls.crafts || {});
    const colsHtml = crafts.map((cr) => {
      const stepsHtml = [1, 2, 3, 4, 5].map((n) => {
        const st = cr.steps[n];
        return `<div class="peasant-step ${n === 5 ? 'next-avail' : ''}" title="${st.summary}">
          ${n === 5 ? 'N5' : `N${n}`}<br>${st.name.split(' ')[0]}
        </div>`;
      }).join('');
      return `<div class="peasant-col">
        <div class="peasant-col-head" style="color:${cr.color}">${cr.short}</div>
        ${stepsHtml}
      </div>`;
    }).join('');
    const detailsHtml = crafts.map((cr) => {
      const s1 = cr.steps[1];
      const s5 = cr.steps[5];
      return `<div class="tree-node">
        <strong style="color:${cr.color}">${cr.name}:</strong> ${cr.desc}<br>
        <small>Nv.1: ${s1.name} | Nv.5: ${s5.name}</small>
      </div>`;
    }).join('');
    const trHtml = cls.transcendence
      ? `<div class="tree-node unlocked star"><strong>Nv.20 Transcendencia (${cls.transcendence.name}):</strong> ${cls.transcendence.summary}</div>`
      : '';
    openModal(
      `Arvore da Classe: ${cls.name}`,
      `<div class="tree-root-box">
        <strong>Base: ${cls.baseSkill.name}</strong> (${cls.baseSkill.desc})<br>
        <small>Defesa Inicial: <strong>${cls.baseDefenseSkill.name}</strong> (${cls.baseDefenseSkill.desc})</small>
      </div>
      <div class="peasant-grid">${colsHtml}</div>
      ${detailsHtml}
      ${trHtml}`,
      [{ label: 'Fechar', cls: 'btn-primary', onClick: closeModal }],
      { isDismissible: true }
    );
    return;
  }

  const bA = cls.branches.A;
  const bB = cls.branches.B;
  const [pA, pB] = Object.values(cls.prestiges);
  const renderNodes = (nodesObj) => [1, 3, 5, 7, 9].map((i) => {
    const n = nodesObj[i];
    const isStar = i === 9;
    return `<div class="tree-node ${isStar ? 'star' : ''}">
      <strong>Nv.${i}${isStar ? ' (Topo)' : ''}: ${n.name}</strong><br>${n.summary}
    </div>`;
  }).join('');

  // Diretriz de Design: na classe base mostra os ramos atuais (Nv.1 a 9) e os nomes das duas classes de Prestigio (Nv.10)
  const html = `
    <div class="tree-root-box">
      <strong>Nv.0 (${cls.name}): ${cls.baseSkill.name}</strong><br>
      <small>${cls.baseSkill.desc}</small><br>
      <small style="color:#9ed6ff">Defesa Inicial: <strong>${cls.baseDefenseSkill.name}</strong> (${cls.baseDefenseSkill.mp} MP)</small>
    </div>
    <div class="tree-cols">
      <div class="tree-col">
        <div class="tree-col-head">${bA.name}<br><small>${bA.tag}</small></div>
        ${renderNodes(bA.nodes)}
      </div>
      <div class="tree-col">
        <div class="tree-col-head">${bB.name}<br><small>${bB.tag}</small></div>
        ${renderNodes(bB.nodes)}
      </div>
    </div>
    <div class="tree-divider">Nv.10: Evolucao de Classe de Prestigio</div>
    <div class="tree-cols">
      <div class="tree-col">
        <div class="tree-col-head">${pA.name}<br><small>${pA.branches.A.name} / ${pA.branches.B.name}</small></div>
      </div>
      <div class="tree-col">
        <div class="tree-col-head">${pB.name}<br><small>${pB.branches.A.name} / ${pB.branches.B.name}</small></div>
      </div>
    </div>
  `;
  openModal(
    `Arvore da Classe: ${cls.name}`,
    html,
    [{ label: 'Fechar', cls: 'btn-primary', onClick: closeModal }],
    { isDismissible: true }
  );
}

function isClassUnlocked(cls) {
  if (!cls.unlock || cls.unlock.mode === 'free') return true;
  const unlocked = state.meta.unlockedClasses || ['warrior', 'mage', 'rogue'];
  if (cls.unlock.mode === 'challenge') {
    if (unlocked.includes(cls.id)) return true;
    const allOtherIds = HERO_CLASSES.filter((c) => !c.isPeasant).map((c) => c.id);
    const cleared10 = state.meta.clearedFloor10Classes || [];
    return allOtherIds.length > 0 && allOtherIds.every((id) => cleared10.includes(id));
  }
  return unlocked.includes(cls.id);
}

function openClassUnlockModal(cls) {
  if (cls.unlock.mode === 'challenge') {
    const reqClasses = HERO_CLASSES.filter((c) => !c.isPeasant);
    const cleared10 = state.meta.clearedFloor10Classes || [];
    const checklistHtml = reqClasses.map((c) => {
      const ok = cleared10.includes(c.id);
      const owned = isClassUnlocked(c);
      return `<div class="tree-node ${ok ? 'unlocked' : ''}">${ok ? '[OK]' : '[ ]'} <strong>${c.name}</strong> ${owned ? '(Superar 10o Andar)' : '(Bloqueada | Superar 10o Andar)'}</div>`;
    }).join('');
    const doneCount = reqClasses.filter((c) => cleared10.includes(c.id)).length;
    const actions = [];
    if (cls.unlock.tempBetaPriceLabel) {
      actions.push({
        label: `Comprar com Dinheiro Real (${cls.unlock.tempBetaPriceLabel} | Play Store)`,
        cls: 'btn-gold',
        onClick: () => {
          state.meta.unlockedClasses = [...new Set([...(state.meta.unlockedClasses || []), cls.id])];
          state.meta.selectedClassId = cls.id;
          writeSave(state.meta);
          sfx.treasure();
          closeModal();
          renderMenu();
        },
      });
    }
    actions.unshift({
      label: 'Ver Arvore Completa (5 Oficios)',
      cls: 'btn-secondary',
      onClick: () => openClassPreviewTreeModal(cls),
    });
    actions.push({
      label: cls.unlock.tempBetaPriceLabel ? 'Fechar' : 'Entendi',
      cls: cls.unlock.tempBetaPriceLabel ? 'btn-secondary' : 'btn-primary',
      onClick: closeModal,
    });
    openModal(
      `Classe Desafio: ${cls.name}`,
      `<p>${cls.unlock.desc}</p>
       <p><strong>Progresso:</strong> ${doneCount}/${reqClasses.length} classes concluidas no 10o Andar:</p>
       ${checklistHtml}
       <p>O Campones evolui em uma <strong>Arvore de 5 Oficios em Escada</strong> e desperta a Transcendencia <strong>Heroi do Povo</strong> no Nv.20.</p>`,
      actions,
      { isDismissible: true }
    );
    return;
  }

  const cost = cls.unlock.soulsCost || 450;
  const prestNames = Object.values(cls.prestiges).map((p) => p.name).join(' / ');
  openModal(
    `Desbloquear Classe: ${cls.name}`,
    `<p><strong>${cls.name}</strong>: ${cls.role}</p>
     <p>Ramos: <strong>${cls.branches.A.name}</strong> e <strong>${cls.branches.B.name}</strong> | Prestigios Nv.10: <strong>${prestNames}</strong>.</p>
     <p>Almas disponiveis: <strong>${state.meta.souls}</strong></p>`,
    [
      {
        label: `Desbloquear com ${cost} Almas`,
        cls: 'btn-gold',
        disabled: state.meta.souls < cost,
        onClick: () => {
          state.meta.souls -= cost;
          state.meta.unlockedClasses = [...new Set([...(state.meta.unlockedClasses || []), cls.id])];
          state.meta.selectedClassId = cls.id;
          writeSave(state.meta);
          sfx.levelUp();
          closeModal();
          renderMenu();
        },
      },
      {
        label: `Comprar com Dinheiro Real (${cls.unlock.priceLabel} | Play Store)`,
        cls: 'btn-primary',
        onClick: () => {
          state.meta.unlockedClasses = [...new Set([...(state.meta.unlockedClasses || []), cls.id])];
          state.meta.selectedClassId = cls.id;
          writeSave(state.meta);
          sfx.treasure();
          closeModal();
          renderMenu();
        },
      },
      {
        label: `Inspecionar Arvore de ${cls.name}`,
        cls: 'btn-secondary',
        onClick: () => openClassPreviewTreeModal(cls),
      },
      { label: 'Fechar', cls: 'btn-secondary', onClick: closeModal },
    ],
    { isDismissible: true }
  );
}

function renderMenu() {
  sanitizeEquippedRelics();
  $('meta-souls').textContent = state.meta.souls;
  $('meta-best').textContent = state.meta.bestFloor;
  if ($('btn-sound-menu')) $('btn-sound-menu').textContent = `SOM: ${sfx.enabled ? 'ON' : 'OFF'}`;

  const crownBox = $('master-crown-box');
  if (crownBox) {
    const showCrown = hasMasterCrown();
    crownBox.classList.toggle('hidden', !showCrown);
    const lblEl = crownBox.querySelector('.master-crown-label');
    if (lblEl) {
      lblEl.textContent = hasSupremeMasterCrown() ? 'COROA SOBERANA SUPREMA (10/10)' : 'COROA SOBERANA (9/9)';
    }
  }
  const conqAll = state.meta.conqueredFloor30Classes || [];
  const sealsCount = HERO_CLASSES.filter((c) => conqAll.includes(c.id)).length;
  const sealsPill = $('meta-seals-pill');
  const sealsTxt = $('meta-seals');
  if (sealsPill && sealsTxt) {
    sealsTxt.textContent = `${sealsCount}/${HERO_CLASSES.length}`;
    sealsPill.classList.toggle('hidden', sealsCount <= 0);
  }

  const curSel = HERO_CLASSES.find((c) => c.id === state.meta.selectedClassId);
  if (!curSel || !isClassUnlocked(curSel)) state.meta.selectedClassId = 'warrior';

  const list = $('class-list');
  list.innerHTML = '';
  HERO_CLASSES.forEach((cls) => {
    const unlocked = isClassUnlocked(cls);
    const cleared10 = (state.meta.clearedFloor10Classes || []).includes(cls.id);
    const conquered30 = (state.meta.conqueredFloor30Classes || []).includes(cls.id);
    const gender = (state.meta.classGender && state.meta.classGender[cls.id]) || 'm';
    const card = document.createElement('div');
    card.className = `class-card ${state.meta.selectedClassId === cls.id ? 'selected' : ''} ${unlocked ? '' : 'locked'}`;

    const spriteWrap = document.createElement('div');
    spriteWrap.className = `class-sprite-wrap ${conquered30 ? 'conquered-30' : ''}`;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    c.getContext('2d').drawImage(getSpriteCanvas(resolveHeroArtKey(cls.sprite, gender)), 0, 0);
    spriteWrap.appendChild(c);

    if (conquered30) {
      const seal = document.createElement('span');
      seal.className = 'class-conquest-seal';
      seal.title = `Selo de Conquista: ${cls.name} venceu o Andar 30!`;
      seal.setAttribute('aria-label', `Selo de Conquista Andar 30 de ${cls.name}`);
      seal.innerHTML = pxIconHtml('star_gold');
      spriteWrap.appendChild(seal);
    }

    const gBtn = document.createElement('button');
    gBtn.type = 'button';
    gBtn.className = `gender-swap-btn ${gender === 'f' ? 'is-f' : ''}`;
    gBtn.title = 'Trocar visual Masculino / Feminino (apenas estetico)';
    gBtn.setAttribute('aria-label', `Trocar visual de ${cls.name}`);
    gBtn.innerHTML = pxIconHtml(gender === 'f' ? 'female_icon' : 'male_icon');
    gBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      sfx.click();
      state.meta.classGender = state.meta.classGender || {};
      state.meta.classGender[cls.id] = gender === 'f' ? 'm' : 'f';
      writeSave(state.meta);
      renderMenu();
    });
    spriteWrap.appendChild(gBtn);

    const pathsTxt = cls.isPeasant
      ? '5 Oficios livres: Cozinheiro, Ferreiro, Chaveiro, Pai de Pet e Prof.'
      : `Ramos: ${cls.branches.A.name} / ${cls.branches.B.name} | Evolui: ${Object.values(cls.prestiges).map((p) => p.name).join(' / ')}`;
    const clsBestRaw = (state.meta.bestFloorByClass && state.meta.bestFloorByClass[cls.id]) || 0;
    const clsBest = Math.max(clsBestRaw, conquered30 ? 30 : (cleared10 ? 10 : 0));
    const recTag = unlocked
      ? (clsBest > 0
        ? `<span class="class-badge-record">Recorde: Andar ${clsBest}</span>`
        : '<span class="class-badge-record muted">Sem recorde</span>')
      : '';
    const lockTag = !unlocked
      ? (cls.unlock.mode === 'challenge'
        ? `<span class="class-badge-lock">DESAFIO (Andar 10 c/ ${HERO_CLASSES.filter((c) => !c.isPeasant).length} classes${cls.unlock.tempBetaPriceLabel ? ` ou ${cls.unlock.tempBetaPriceLabel}` : ''})</span>`
        : `<span class="class-badge-lock">BLOQUEADA (${cls.unlock.soulsCost} Almas ou ${cls.unlock.priceLabel})</span>`)
      : (conquered30
        ? '<span class="class-badge-clear">★ ANDAR 30</span>'
        : (cleared10 ? '<span class="class-badge-clear">10o ANDAR OK</span>' : ''));

    const info = document.createElement('div');
    info.className = 'class-info';
    info.innerHTML = `
      <div class="class-name">${cls.name} ${recTag} ${lockTag}</div>
      <div class="class-role">${cls.role}</div>
      <div class="class-paths">${pathsTxt}</div>
      <div class="class-stats">HP ${cls.stats.hp} | MP ${cls.stats.mp} | ATQ ${cls.stats.atk}/MAG ${cls.stats.mag ?? cls.stats.atk} | DEF ${cls.stats.def}/DEFM ${cls.stats.mdef ?? cls.stats.def}</div>
    `;
    const treeBtn = document.createElement('button');
    treeBtn.type = 'button';
    treeBtn.className = 'class-tree-peek-btn';
    treeBtn.title = `Ver Arvore de Habilidades de ${cls.name}`;
    treeBtn.setAttribute('aria-label', `Ver Arvore de ${cls.name}`);
    treeBtn.innerHTML = `${pxIconHtml('tree_icon')}<span>ARVORE</span>`;
    treeBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      openClassPreviewTreeModal(cls);
    });

    card.appendChild(spriteWrap);
    card.appendChild(info);
    card.appendChild(treeBtn);

    card.addEventListener('click', () => {
      sfx.click();
      if (!unlocked) {
        openClassUnlockModal(cls);
        return;
      }
      state.meta.selectedClassId = cls.id;
      writeSave(state.meta);
      renderMenu();
    });
    list.appendChild(card);
  });

  $('equipped-count').textContent = state.meta.equippedRelics.length;
  const eq = $('equipped-preview');
  eq.innerHTML = '';
  const passiveOwned = PERMANENT_RELICS.filter((r) => r.passiveAccount && (state.meta.ownedRelics || []).includes(r.id) && isRelicUnlocked(r));
  if (state.meta.equippedRelics.length === 0 && passiveOwned.length === 0) {
    eq.innerHTML = '<span class="hint-text" style="font-size:11px">Toque aqui para abrir a Forja Eterna</span>';
  } else {
    state.meta.equippedRelics.forEach((id) => {
      const rel = PERMANENT_RELICS.find((r) => r.id === id);
      if (rel) {
        const lvl = getRelicLevel(id);
        const chip = document.createElement('span');
        chip.className = 'relic-chip';
        const lbl = (rel.maxLvl || 1) > 1 ? `${rel.name} Nv.${lvl}` : rel.name;
        chip.innerHTML = `<img class="relic-chip-icon" src="assets/relics/${rel.id}.png?v=110" alt=""><span>${lbl}</span>`;
        eq.appendChild(chip);
      }
    });
    passiveOwned.forEach((rel) => {
      const chip = document.createElement('span');
      chip.className = 'relic-chip passive-chip';
      const pLbl = (rel.maxLvl || 1) > 1 ? `${rel.name} Nv.${getRelicLevel(rel.id)}` : rel.name;
      chip.innerHTML = `<img class="relic-chip-icon" src="assets/relics/${rel.id}.png?v=110" alt=""><span>${pLbl} (Passiva)</span>`;
      eq.appendChild(chip);
    });
  }
  const remAds = getDailySoulAdsRemaining();
  const adBtn = $('btn-ad-chest');
  if (adBtn) {
    adBtn.disabled = remAds <= 0;
    adBtn.textContent = remAds > 0 ? `Bau Almas (Ad ${remAds}/${MAX_DAILY_SOUL_ADS})` : `Bau Almas (0/${MAX_DAILY_SOUL_ADS} Hoje)`;
  }

  const resBtn = $('btn-resume-run');
  if (resBtn) {
    const saved = loadSavedRunRaw();
    if (saved) {
      const p = saved.parsed;
      const heroLabel = p.prestigeId && saved.cls.prestiges && saved.cls.prestiges[p.prestigeId]
        ? saved.cls.prestiges[p.prestigeId].name
        : saved.cls.name;
      resBtn.classList.remove('hidden');
      resBtn.textContent = `CONTINUAR: ${heroLabel} Nv.${p.level} (Andar ${p.floor} | ${p.hp}/${p.maxHp} HP)`;
    } else {
      resBtn.classList.add('hidden');
    }
  }
}

let forgeNoticeMsg = '';
function renderForge() {
  sanitizeEquippedRelics();
  $('forge-souls').textContent = state.meta.souls;
  const eqCount = state.meta.equippedRelics.length;
  if ($('forge-eq-cnt')) $('forge-eq-cnt').textContent = `${eqCount}/3`;
  const hintEl = $('forge-hint-bar');
  if (hintEl) {
    if (forgeNoticeMsg) {
      hintEl.textContent = forgeNoticeMsg;
      hintEl.classList.add('forged-ok');
    } else {
      hintEl.textContent = `Reliquias ativas: ${eqCount}/3 slots equipados. Forje e toque em Equipar para ativar.`;
      hintEl.classList.remove('forged-ok');
    }
  }
  const list = $('relic-list');
  list.innerHTML = '';

  const forgeGroups = [
    { title: 'Passivas Permanentes da Conta (0 Slots)', items: PERMANENT_RELICS.filter((r) => r.passiveAccount) },
    { title: 'Reliquias de Combate: Iniciais', items: PERMANENT_RELICS.filter((r) => !r.passiveAccount && (r.unlockFloor || 0) === 0) },
    { title: 'Marco de Desbloqueio: Andar 10+', items: PERMANENT_RELICS.filter((r) => !r.passiveAccount && r.unlockFloor === 10) },
    { title: 'Marco de Desbloqueio: Andar 15+', items: PERMANENT_RELICS.filter((r) => !r.passiveAccount && r.unlockFloor === 15) },
    { title: 'Marco de Desbloqueio: Andar 20+', items: PERMANENT_RELICS.filter((r) => !r.passiveAccount && r.unlockFloor === 20) },
  ];

  forgeGroups.forEach((grp) => {
    if (!grp.items.length) return;
    const div = document.createElement('div');
    div.className = 'forge-tier-divider';
    div.textContent = grp.title;
    list.appendChild(div);

    grp.items.forEach((rel) => {
    const owned = state.meta.ownedRelics.includes(rel.id);
    const unlocked = isRelicUnlocked(rel);
    const isPassiveAcc = Boolean(rel.passiveAccount);
    const equipped = unlocked && !isPassiveAcc && state.meta.equippedRelics.includes(rel.id);
    const passiveOn = unlocked && isPassiveAcc && owned;
    const lvl = getRelicLevel(rel.id);
    const maxLvl = rel.maxLvl || 1;
    const nextGateFl = owned && lvl < maxLvl ? getRelicNextLevelGateFloor(rel, lvl + 1) : 0;
    const nextGateLocked = nextGateFl > 0 && getHighestClearedFloor() < nextGateFl;
    const dynDesc = formatRelicForgeDesc(rel, owned, lvl);
    let segBarHtml = '';
    if (maxLvl > 1) {
      const segs = [];
      for (let s = 1; s <= maxLvl; s++) {
        const gReq = getRelicNextLevelGateFloor(rel, s);
        const isGated = gReq > 0 && getHighestClearedFloor() < gReq;
        segs.push(`<span class="relic-lvl-seg ${owned && s <= lvl ? 'filled' : (isGated ? 'gated' : '')}"></span>`);
      }
      segBarHtml = `<div class="relic-lvl-bar" aria-hidden="true">${segs.join('')}</div>`;
    }
    const lockNote = !unlocked
      ? `<span class="relic-lock-pill">Supere o Andar ${rel.unlockFloor} p/ liberar compra (${rel.cost} Almas)</span>`
      : (nextGateLocked
        ? `<span class="relic-lock-pill">Supere o Andar ${nextGateFl} p/ liberar Nv.${lvl + 1} a Nv.${maxLvl}</span>`
        : (isPassiveAcc
          ? `<span class="relic-passive-pill">${passiveOn ? 'PASSIVA ATIVA (Nao ocupa slot!)' : 'Passiva Permanente: 0 slots'}</span>`
          : ''));
    const card = document.createElement('div');
    card.className = `relic-card ${equipped ? 'equipped' : ''} ${passiveOn ? 'passive-active' : ''} ${unlocked ? '' : 'locked-relic'}`;
    card.innerHTML = `
      <div class="relic-card-main">
        <img class="relic-icon" src="assets/relics/${rel.id}.png?v=110" alt="${rel.name}">
        <div class="relic-card-text">
          <h4>${rel.name}${owned && maxLvl > 1 ? ` (Nv.${lvl}/${maxLvl})` : ''} ${equipped ? '[EQUIPADA]' : (passiveOn ? '[SEMPRE ATIVA]' : '')}</h4>
          ${segBarHtml}
          <p>${dynDesc}</p>
          ${lockNote}
        </div>
      </div>
    `;
    const btnBox = document.createElement('div');
    btnBox.style.display = 'flex';
    btnBox.style.flexDirection = 'column';
    btnBox.style.gap = '4px';

    if (!unlocked) {
      const lockBtn = document.createElement('button');
      lockBtn.className = 'btn btn-sm btn-secondary';
      lockBtn.textContent = `Andar ${rel.unlockFloor}+`;
      lockBtn.disabled = true;
      btnBox.appendChild(lockBtn);
    } else if (!owned) {
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-gold';
      btn.textContent = `Forjar (${rel.cost})`;
      btn.disabled = state.meta.souls < rel.cost;
      btn.addEventListener('click', () => {
        if (!isRelicUnlocked(rel) || state.meta.souls < rel.cost) return;
        state.meta.souls -= rel.cost;
        state.meta.ownedRelics.push(rel.id);
        state.meta.relicLevels = state.meta.relicLevels || {};
        state.meta.relicLevels[rel.id] = 1;
        writeSave(state.meta);
        sfx.treasure();
        if (rel.passiveAccount) {
          forgeNoticeMsg = `Reliquia ${rel.name} forjada! Passiva permanente ativada (0 slots).`;
        } else {
          const slotsNow = state.meta.equippedRelics.length;
          forgeNoticeMsg = slotsNow < 3
            ? `Reliquia ${rel.name} (Nv.1) forjada! Toque em Equipar para usa-la (Slots ${slotsNow}/3).`
            : `Reliquia ${rel.name} (Nv.1) forjada! Desequipe uma ativa se quiser usa-la (Slots 3/3).`;
        }
        renderForge();
      });
      btnBox.appendChild(btn);
    } else {
      if (lvl < maxLvl) {
        const upgCost = getRelicUpgradeCost(rel, lvl);
        const upgBtn = document.createElement('button');
        upgBtn.className = 'btn btn-sm btn-gold';
        upgBtn.textContent = nextGateLocked ? `Nv.${lvl + 1} (Andar ${nextGateFl}+)` : `Melhorar Nv.${lvl + 1} (${upgCost})`;
        upgBtn.disabled = nextGateLocked || state.meta.souls < upgCost;
        upgBtn.addEventListener('click', () => {
          if (nextGateLocked || state.meta.souls < upgCost) return;
          state.meta.souls -= upgCost;
          state.meta.relicLevels = state.meta.relicLevels || {};
          state.meta.relicLevels[rel.id] = lvl + 1;
          writeSave(state.meta);
          sfx.upgrade();
          forgeNoticeMsg = `${rel.name} aprimorada para Nv.${lvl + 1} (${describeRelicFixedEffectAtLevel(rel, lvl + 1)})!`;
          renderForge();
        });
        btnBox.appendChild(upgBtn);
      }

      if (rel.passiveAccount) {
        const pBtn = document.createElement('button');
        pBtn.className = 'btn btn-sm btn-mp';
        pBtn.textContent = 'Ativa (0 Slots)';
        pBtn.disabled = true;
        btnBox.appendChild(pBtn);
      } else {
        const eqBtn = document.createElement('button');
        eqBtn.className = `btn btn-sm ${equipped ? 'btn-secondary' : 'btn-primary'}`;
        if (equipped) {
          eqBtn.textContent = `Desequipar (${eqCount}/3)`;
        } else if (eqCount >= 3) {
          eqBtn.textContent = 'Slots 3/3';
          eqBtn.disabled = true;
        } else {
          eqBtn.textContent = `Equipar (${eqCount}/3)`;
        }
        eqBtn.addEventListener('click', () => {
          if (equipped) {
            state.meta.equippedRelics = state.meta.equippedRelics.filter((id) => id !== rel.id);
            forgeNoticeMsg = `${rel.name} removida (Slots ${state.meta.equippedRelics.length}/3).`;
          } else if (state.meta.equippedRelics.length < 3) {
            state.meta.equippedRelics.push(rel.id);
            forgeNoticeMsg = `${rel.name} equipada (Slots ${state.meta.equippedRelics.length}/3)!`;
          }
          writeSave(state.meta);
          sfx.click();
          renderForge();
        });
        btnBox.appendChild(eqBtn);
      }
    }
    card.appendChild(btnBox);
    list.appendChild(card);
    });
  });
}

// ==========================================
// INICIO DE RUN
// ==========================================
function getItemEnchants(item) {
  if (!item) return [];
  if (Array.isArray(item.enchants)) return item.enchants;
  return item.enchant ? [item.enchant] : [];
}

function cloneStarterGear(clsId) {
  const base = STARTER_GEAR[clsId] || STARTER_GEAR.warrior;
  return {
    weapon: base.weapon ? { ...base.weapon, enchants: [], stats: { ...base.weapon.stats } } : null,
    helmet: base.helmet ? { ...base.helmet, enchants: [], stats: { ...base.helmet.stats } } : null,
    armor: base.armor ? { ...base.armor, enchants: [], stats: { ...base.armor.stats } } : null,
    accessory: base.accessory ? { ...base.accessory, enchants: [], stats: { ...base.accessory.stats } } : null,
  };
}

function shuffleCopy(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

// Agenda semiscriptada de biomas em 6 Atos (Andares 1 a 30), alinhando cada Chefe Fixo multiplo de 5 ao seu bioma!
function buildSemiScriptedBiomeOrder() {
  const act1Mid = shuffleCopy([4, 6, 7, 2]).slice(0, 3); // A2..A4: Esgotos, Cogumelos, Cristais, Selva
  const act2Mid = shuffleCopy([2, 5, 8, 9]);             // A6..A9 -> A10: Tumba do Deserto (Anubis)
  const act3Mid = shuffleCopy([4, 6, 8, 5]);             // A11..A14 -> A15: Templo Submerso (Kraken)
  const act4Mid = shuffleCopy([9, 11, 7, 2]);            // A16..A19 -> A20: Forja Infernal (Fenix)
  const act5Mid = shuffleCopy([7, 5, 10, 8]);            // A21..A24 -> A25: Torre do Relogio (Siren Head)
  const act6Mid = shuffleCopy([8, 9, 5, 3]);             // A26..A29 -> A30: Catacumbas de Pedra (Olho do Abismo)
  return [
    0, ...act1Mid, 3,
    ...act2Mid, 1,
    ...act3Mid, 10,
    ...act4Mid, 3,
    ...act5Mid, 11,
    ...act6Mid, 0,
  ];
}

// Agenda semiscriptada de Chefes (Andares 1 a 30):
// Multiplos de 5 fixos; cada bloco intermediario de 4 andares sorteia 4 de 6 opcoes sem repeticao!
function buildSemiScriptedBossSchedule() {
  const schedule = {};
  for (let b = 0; b < 6; b++) {
    const pool = BOSS_BLOCKS[b] || BOSS_BLOCKS[0];
    const picks = shuffleCopy(pool).slice(0, 4);
    for (let k = 0; k < 4; k++) {
      const floorNum = b * 5 + 1 + k;
      schedule[floorNum] = picks[k].sprite;
    }
    const milestoneFloor = (b + 1) * 5;
    if (MILESTONE_BOSSES[milestoneFloor]) {
      schedule[milestoneFloor] = MILESTONE_BOSSES[milestoneFloor].sprite;
    }
  }
  return schedule;
}

function pickSemiScriptedFloorMod(floorNum, infiniteMode = false) {
  if (infiniteMode || floorNum > 30) {
    return FLOOR_MODIFIERS[Math.floor(Math.random() * FLOOR_MODIFIERS.length)];
  }
  if (floorNum <= 1) return FLOOR_MODIFIERS[0];
  let allowedIds = null;
  if (floorNum <= 4) allowedIds = ['stable', 'explorer_blessing', 'fortune_vault', 'stone_shell'];
  else if (floorNum === 5) allowedIds = ['stable', 'elemental_echo', 'blood_fury', 'fortune_vault'];
  else if (floorNum <= 14) allowedIds = null;
  else if (floorNum <= 25) allowedIds = ['blood_fury', 'stone_shell', 'arcane_fog', 'elemental_echo', 'fortune_vault', 'toxic_miasma', 'explorer_blessing'];
  else if (floorNum <= 29) allowedIds = ['blood_fury', 'stone_shell', 'arcane_fog', 'elemental_echo', 'fortune_vault', 'toxic_miasma'];
  else allowedIds = ['blood_fury', 'stone_shell', 'arcane_fog', 'elemental_echo', 'toxic_miasma'];
  const pool = allowedIds ? FLOOR_MODIFIERS.filter((m) => allowedIds.includes(m.id)) : FLOOR_MODIFIERS;
  return pool[Math.floor(Math.random() * pool.length)] || FLOOR_MODIFIERS[0];
}

function startRun(bonusAdItem = null) {
  combatSeq += 1;
  vfx.clear();
  clearSavedRun();
  const cls = HERO_CLASSES.find((c) => c.id === state.meta.selectedClassId) || HERO_CLASSES[0];
  const bonus = getRelicBonuses();
  const baseMaxHp = Math.round(cls.stats.hp * (1 + bonus.hpPct));
  const baseMaxMp = Math.round(cls.stats.mp * (1 + bonus.mpPct));

  const equip = cloneStarterGear(cls.id);
  if (bonusAdItem) equip[bonusAdItem.slot] = bonusAdItem;

  // Rotacao semiscriptada em 6 Atos (Andares 1 a 30) + 6 opcoes de Boss por bloco sem repeticao!
  const biomeOrder = buildSemiScriptedBiomeOrder();
  const blockBossSchedule = buildSemiScriptedBossSchedule();
  // Selecao curada por run: nem todo monstro aparece em todas as runs (16 da expansao por run + base!)
  const runExtraSprites = [...EXPANSION_MONSTERS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 16)
    .map((m) => m.sprite);
  const gender = (state.meta.classGender && state.meta.classGender[cls.id]) || 'm';

  state.run = {
    cls,
    bonus,
    gender,
    heroSprite: cls.sprite,
    biomeOrder,
    blockBossSchedule,
    usedBlockBossSprites: {},
    firstCombatDone: false,
    respecCount: 0,
    guaranteedRespecSpawned: false,
    runExtraSprites,
    rareSpawnsThisRun: 0,
    rareDefeatedCount: 0,
    distortionsCleared: 0,
    seenRareSprites: [],
    seenSecretBosses: [],
    isRareEncounter: false,
    isSecretBoss: false,
    isDistorted: false,
    level: 0,
    xp: 0,
    xpNext: xpRequiredForLevel(0),
    branchChoices: {},
    peasantCrafts: { cook: 0, smith: 0, locksmith: 0, petdad: 0, teacher: 0 },
    prestigeId: null,
    unlockedNodes: [],
    flags: new Set(),
    passives: {
      dmgReduction: 0, postCombatHeal: 0, startShield: 0, holyVsEvil: 0,
      lifesteal: bonus.lifesteal || 0, healPower: 0, armorPierce: 0,
      bleedPower: 0, burnPower: 0, poisonPower: 0, mpDiscount: 0,
      turnMpRegen: 0, summonHpPct: 0, summonPower: 0, critMultBonus: 0,
      comboBonus: 0, elementalBonus: 0, startIllusions: 0,
      potionPower: 0, potionSaveChance: 0,
      skillDmgPct: bonus.skillDmgPct || 0, goldPct: 0, xpPct: 0,
    },
    equipment: equip,
    backpack: [makeConsumable('potion_hp')],
    skills: cls.baseDefenseSkill ? [{ ...cls.baseSkill }, { ...cls.baseDefenseSkill }] : [{ ...cls.baseSkill }],
    pendingSkills: [],
    ultimate: null,
    ultCharge: 0,
    baseMaxHp,
    baseMaxMp,
    baseAtk: cls.stats.atk + bonus.atkFlat,
    baseMag: (cls.stats.mag ?? cls.stats.atk) + (bonus.magFlat || 0),
    baseDef: cls.stats.def + bonus.defFlat,
    baseMdef: (cls.stats.mdef ?? cls.stats.def) + (bonus.mdefFlat || 0),
    baseCrit: cls.stats.crit + bonus.crit,
    baseDodge: cls.stats.dodge + bonus.dodge,
    hp: baseMaxHp,
    maxHp: baseMaxHp,
    mp: baseMaxMp,
    maxMp: baseMaxMp,
    shield: 0,
    combatArmorBonus: 0,
    guardDmgReduction: 0,
    evadeBonusTurn: 0,
    illusions: 0,
    summons: [],
    beastTurns: 0,
    hunterAmmo: 'fire',
    heroDebuffs: { poison: 0, burn: 0, bleed: 0, chill: 0 },
    dodgeFury: 0,
    evasiveTurn: 0,
    nextCritGuaranteed: false,
    magicCastCount: 0,
    gold: 0,
    soulsEarned: 0,
    floorSoulsEarned: 0,
    autoRevivesLeft: bonus.autoRevive,
    skeletonReviveUsed: false,
    adReviveUsedInRun: false,
    adCampfireUsed: 0,
    floor: 1,
    floorMod: FLOOR_MODIFIERS[0],
    floorLongRests: 0,
    floorRefines: 0,
    lastRoomKey: null,
    floorRevealMap: false,
    merchantStock: [],
    maze: null,
    mode: 'explore',
    pkmnSubmenu: 'root',
    enemies: [],
    selectedEnemyIdx: 0,
    skillCds: {},
    turnMpFlags: { crit: false, combo: false, illus: false },
    turnLock: false,
    usedItemThisTurn: false,
    isAmbush: false,
    entitySprite: null,
    isBoss: false,
    levelQueue: [],
    postLevelCallback: null,
  };

  syncHeroCaps(state.run);
  state.run.hp = state.run.maxHp;
  state.run.mp = state.run.maxMp;

  loadFloor(1);
  showScreen('game');
  sfx.levelUp();
  if (bonusAdItem) {
    setLog(`Bonus de Propaganda! Voce comecou equipado com ${bonusAdItem.name}!`);
    showItemReceivedModal(bonusAdItem, 'Bonus Inicial Equipado');
  }
}

function loadFloor(floorNum) {
  combatSeq += 1;
  vfx.clear();
  resetMinimapView();
  const r = state.run;
  r.floor = floorNum;
  if (floorNum > 30) {
    r.infiniteMode = true;
    r.infiniteBiomeIdx = Math.floor(Math.random() * FLOOR_THEMES.length);
  }
  r.floorSoulsEarned = 0;
  if (floorNum === 1) {
    r.floor1HasDuo = Math.random() < 0.05; // 5% das partidas tem 1 encontro duplo no 1o andar
    r.floor1DuoSpawned = false;
  }
  r.floorMod = pickSemiScriptedFloorMod(floorNum, Boolean(r.infiniteMode));
  r.floorLongRests = 0;
  r.floorRefines = 0;
  r.floorRevealMap = false;
  r.skeletonReviveUsed = false;
  r.floorUndyingUsed = false;
  // Chance ultra rara (<1%: 0,6% a partir do Andar 10) de o Mercador oferecer 1 Equipamento Cosmico carissimo!
  const rareCosmicShop = floorNum >= 10 && Math.random() < 0.006;
  r.merchantStock = [
    rareCosmicShop ? generateCosmicEquipment(floorNum) : generateEquipment(floorNum, floorNum >= 3 ? 1 : 0, null, r.cls.id),
    generateEquipment(floorNum, floorNum >= 2 ? 1 : 0, null, r.cls.id),
  ];
  const healPick = floorNum >= 3 && Math.random() < 0.45
    ? 'potion_elixir'
    : (floorNum >= 2 && Math.random() < 0.55 ? 'potion_hp_major' : 'potion_hp');
  const tactPool = ['potion_mp', 'potion_armor', 'potion_fire', 'potion_water', 'potion_poison', 'potion_cursed'];
  const tactPick = tactPool[Math.floor(Math.random() * tactPool.length)];
  const scrollPick = Math.random() < 0.5 ? 'spell_scroll' : 'creature_scroll';
  r.merchantHasCrystal = Math.random() < 0.2; // Raro encontrar Pedra de Encantamento na loja (20%)
  // Maximo estrito de 6 itens totais no Mercador (2 equips + 3 consumiveis + 1 vaga rara/extra)
  r.merchantConsumables = [
    makeConsumable(healPick),
    makeConsumable(tactPick),
    makeConsumable(scrollPick),
    ...(r.merchantHasCrystal ? [] : [makeConsumable(healPick === 'potion_hp' ? 'potion_mp' : 'potion_hp')]),
  ];
  // Sala do Resetador: muito rara! 1 aparicao garantida apenas quando o jogador ja estiver no Nivel 20+, e so 10% nos andares seguintes!
  let spawnRespecThisFloor = false;
  if ((r.level || 0) >= 20) {
    if (!r.guaranteedRespecSpawned) {
      spawnRespecThisFloor = true;
      r.guaranteedRespecSpawned = true;
    } else {
      spawnRespecThisFloor = Math.random() < 0.10;
    }
  }
  r.maze = generateFloorMaze(floorNum, Boolean(r.floorMod && r.floorMod.extraTreasure), Boolean(r.infiniteMode), spawnRespecThisFloor);
  if (r.flags && r.flags.has('peasant_map_vision')) {
    r.maze.rooms.forEach((rm) => { rm.discovered = true; });
  }
  if (r.floorMod && r.floorMod.extraTreasure) {
    r.hp = Math.min(r.maxHp, r.hp + Math.round(r.maxHp * 0.10));
    r.mp = Math.min(r.maxMp, r.mp + Math.round(r.maxMp * 0.10));
  }
  r.mode = 'explore';
  r.enemies = [];
  r.selectedEnemyIdx = 0;
  r.summons = [];
  r.entitySprite = null;
  r.isBoss = false;
  let metaChanged = false;
  if (floorNum > state.meta.bestFloor) {
    state.meta.bestFloor = floorNum;
    metaChanged = true;
  }
  state.meta.bestFloorByClass = state.meta.bestFloorByClass || {};
  if (floorNum > (state.meta.bestFloorByClass[r.cls.id] || 0)) {
    state.meta.bestFloorByClass[r.cls.id] = floorNum;
    metaChanged = true;
  }
  if (metaChanged) writeSave(state.meta);
  const theme = getTheme(floorNum);
  const modNote = r.floorMod && r.floorMod.id !== 'stable' ? ` [${r.floorMod.name}: ${r.floorMod.desc}]` : '';
  setLog(`Andar ${floorNum}: ${theme.name} (${r.maze.rooms.size} salas).${modNote}`);
  updateGameUI();
}

function getTheme(floorNum) {
  if (floorNum > 30 && state.run && Number.isInteger(state.run.infiniteBiomeIdx)) {
    return FLOOR_THEMES[state.run.infiniteBiomeIdx % FLOOR_THEMES.length] || FLOOR_THEMES[0];
  }
  const order = state.run && Array.isArray(state.run.biomeOrder) && state.run.biomeOrder.length
    ? state.run.biomeOrder
    : null;
  if (order) return FLOOR_THEMES[order[(floorNum - 1) % order.length]] || FLOOR_THEMES[0];
  return FLOOR_THEMES[(floorNum - 1) % FLOOR_THEMES.length];
}

function getHeroDisplayName() {
  const r = state.run;
  if (!r) return '';
  if (r.prestigeId) return r.cls.prestiges[r.prestigeId].name;
  return r.cls.name;
}

// ==========================================
// MODAL DA TABELA DE TIPOS (2 CONJUNTOS PEDRA-PAPEL-TESOURA)
// ==========================================
function openTypeChartModal() {
  const r = state.run;
  const eff = r ? getEffectiveStats(r) : null;
  const pTypesHtml = eff ? eff.playerTypes.map((t) => renderTypeBadge(t)).join(' ') : '';
  const wTypeHtml = eff ? renderTypeBadge(eff.weaponType) : '';

  const html = `
    ${eff ? `<div class="choice-card">
      <strong>Seu Perfil Atual</strong>
      <p>Tipo Defensivo (Capacete + Armadura): ${pTypesHtml}</p>
      <p>Tipo do Ataque Basico (Arma): ${wTypeHtml}</p>
    </div>` : ''}
    <div class="choice-card">
      <strong>Conjunto 1: Ciclo Elemental (1,25x dano / 0,75x recebido)</strong>
      <p>${renderTypeBadge('water')} Agua <strong>&gt;</strong> ${renderTypeBadge('fire')} Fogo <strong>&gt;</strong> ${renderTypeBadge('earth')} Terra <strong>&gt;</strong> ${renderTypeBadge('lightning')} Raio <strong>&gt;</strong> ${renderTypeBadge('water')} Agua</p>
    </div>
    <div class="choice-card">
      <strong>Conjunto 2: Triangulo Oculto (1,25x dano / 0,75x recebido)</strong>
      <p>${renderTypeBadge('poison')} Veneno <strong>&gt;</strong> ${renderTypeBadge('holy')} Sagrado <strong>&gt;</strong> ${renderTypeBadge('cursed')} Maldito <strong>&gt;</strong> ${renderTypeBadge('poison')} Veneno</p>
    </div>
    <div class="choice-card">
      <strong>Neutro e Tipos Duplos</strong>
      <p>${renderTypeBadge('neutral')} Neutro e cruzamentos fora desses ciclos causam <strong>1,0x</strong>.</p>
      <p>Criaturas com <strong>2 tipos</strong> somam vantagens e resistencias: ex. ${renderTypeBadge('fire')}+${renderTypeBadge('lightning')} leva <strong>1,0x Neutro</strong> de Agua e de Terra (+1 e -1 se anulam).</p>
    </div>
  `;

  openModal('Tabela de Tipos e Vantagens', html, [
    { label: 'Entendi', cls: 'btn-primary', onClick: closeModal },
  ]);
}

// ==========================================
// PROGRESSAO NV.0 A NV.20
// ==========================================
function applyPassiveBonus(pb) {
  const r = state.run;
  if (!pb) return;
  if (pb.maxHp) { r.baseMaxHp += pb.maxHp; r.hp += pb.maxHp; }
  if (pb.maxMp) { r.baseMaxMp += pb.maxMp; r.mp += pb.maxMp; }
  if (pb.atk) r.baseAtk += pb.atk;
  if (pb.mag) r.baseMag = (r.baseMag ?? r.baseAtk) + pb.mag;
  if (pb.def) r.baseDef += pb.def;
  if (pb.mdef) r.baseMdef = (r.baseMdef ?? r.baseDef) + pb.mdef;
  if (pb.crit) r.baseCrit += pb.crit;
  if (pb.dodge) r.baseDodge += pb.dodge;
  for (const [k, v] of Object.entries(pb)) {
    if (k in r.passives) r.passives[k] += v;
  }
  syncHeroCaps(r);
}

function applyPrestigeModifications(prestige) {
  const r = state.run;
  r.heroSprite = prestige.sprite;
  applyPassiveBonus(prestige.passiveBonus);
  if (prestige.flag) r.flags.add(prestige.flag);
}

function formatGrowthText(g) {
  if (!g) return '+2 HP, +1 MP';
  const parts = [];
  if (g.maxHp) parts.push(`+${g.maxHp} HP Max`);
  if (g.maxMp) parts.push(`+${g.maxMp} MP Max`);
  if (g.atk) parts.push(`+${g.atk} ATQ`);
  if (g.mag) parts.push(`+${g.mag} MAG`);
  if (g.atkOdd) parts.push(`+${g.atkOdd} ATQ (impares)`);
  if (g.magOdd) parts.push(`+${g.magOdd} MAG (impares)`);
  if (g.magEven) parts.push(`+${g.magEven} MAG (pares)`);
  if (g.def) parts.push(`+${g.def} DEF`);
  if (g.mdef) parts.push(`+${g.mdef} DEFM`);
  if (g.crit) parts.push(`+${Math.round(g.crit * 100)}% CRIT`);
  if (g.dodge) parts.push(`+${Math.round(g.dodge * 100)}% ESQ`);
  return parts.join(', ');
}

function gainXp(amount, afterCallback = null) {
  const r = state.run;
  r.xp += amount;
  while (r.xp >= r.xpNext) {
    r.xp -= r.xpNext;
    r.level += 1;
    r.xpNext = xpRequiredForLevel(r.level);
    const growth = r.cls.levelGrowth || { maxHp: 2, maxMp: 1 };
    applyPassiveBonus(growth);
    if (growth.atkOdd && r.level % 2 === 1) r.baseAtk += growth.atkOdd;
    if (growth.magOdd && r.level % 2 === 1) r.baseMag = (r.baseMag ?? r.baseAtk) + growth.magOdd;
    if (growth.magEven && r.level % 2 === 0) r.baseMag = (r.baseMag ?? r.baseAtk) + growth.magEven;
    r.hp = Math.min(r.maxHp, r.hp + 3);
    r.mp = Math.min(r.maxMp, r.mp + 2);
    r.levelQueue.push(r.level);
  }
  r.postLevelCallback = afterCallback;
  processNextLevelUp();
}

function renderCurrentAttributesSecondaryWindow(r) {
  const secCard = $('modal-secondary-card');
  const secTitle = $('modal-sec-title');
  const secBody = $('modal-sec-body');
  if (!secCard || !secTitle || !secBody || !r) return;
  const eff = getEffectiveStats(r);
  secTitle.textContent = `Atributos Atuais: ${getHeroDisplayName()} (Nv.${r.level})`;
  const extraPills = [];
  if ((eff.armorPierce || 0) > 0) extraPills.push(`<div class="curr-stat-pill"><span>Perfura</span><strong>${Math.round(eff.armorPierce * 100)}%</strong></div>`);
  if ((eff.lifesteal || 0) > 0) extraPills.push(`<div class="curr-stat-pill"><span>Vampir.</span><strong>${Math.round(eff.lifesteal * 100)}%</strong></div>`);
  if ((eff.dmgReduction || 0) > 0) extraPills.push(`<div class="curr-stat-pill"><span>Red.Dano</span><strong>${Math.round(eff.dmgReduction * 100)}%</strong></div>`);
  if ((eff.healPower || 0) > 0) extraPills.push(`<div class="curr-stat-pill"><span>Cura/ESC</span><strong>+${Math.round(eff.healPower * 100)}%</strong></div>`);

  secBody.innerHTML = `
    <div class="curr-stats-head">
      <canvas id="sec-attr-portrait" width="64" height="64"></canvas>
      <div>
        <strong style="color:#fff2a6">${getHeroDisplayName()}</strong> | Andar ${r.floor}<br>
        <span style="color:#9cb8db">HP ${r.hp}/${r.maxHp} | MP ${r.mp}/${r.maxMp} | Ouro ${r.gold}g</span>
      </div>
    </div>
    <div class="curr-stats-grid">
      <div class="curr-stat-pill"><span>HP Max</span><strong>${r.maxHp}</strong></div>
      <div class="curr-stat-pill"><span>MP Max</span><strong>${r.maxMp}</strong></div>
      <div class="curr-stat-pill"><span>ATQ Fis</span><strong>${eff.atk}</strong></div>
      <div class="curr-stat-pill"><span>ATQ Mag</span><strong>${eff.mag}</strong></div>
      <div class="curr-stat-pill"><span>DEF Fis</span><strong>${eff.def}</strong></div>
      <div class="curr-stat-pill"><span>DEF Mag</span><strong>${eff.mdef}</strong></div>
      <div class="curr-stat-pill"><span>Critico</span><strong>${Math.round(eff.crit * 100)}%</strong></div>
      <div class="curr-stat-pill"><span>Esquiva</span><strong>${Math.round(Math.min(0.70, eff.dodge) * 100)}%</strong></div>
      ${extraPills.join('')}
    </div>
  `;
  secCard.classList.remove('hidden');
  const pCanvas = $('sec-attr-portrait');
  if (pCanvas) {
    const pKey = resolveHeroArtKey(r.beastTurns > 0 ? 'beast_form' : r.heroSprite, r.gender || 'm');
    pCanvas.getContext('2d').drawImage(getPortraitCanvas(pKey), 0, 0, 64, 64);
  }
}

function openAttributeLevelModal(lvl) {
  const r = state.run;
  const gText = formatGrowthText(r.cls.levelGrowth);
  const picks = [
    { key: 'hp', title: '+8 HP Max', sub: 'Vida Maxima', buff: { maxHp: 8 } },
    { key: 'mp', title: '+6 MP Max', sub: 'Mana Maxima', buff: { maxMp: 6 } },
    { key: 'atk', title: '+1 ATQ Fisico', sub: 'Golpes [FIS]', buff: { atk: 1 } },
    { key: 'mag', title: '+1 ATQ Magico', sub: 'Magias [MAG]', buff: { mag: 1 } },
    { key: 'def', title: '+1 DEF Fisica', sub: 'Resiste [FIS]', buff: { def: 1 } },
    { key: 'mdef', title: '+1 DEF Magica', sub: 'Resiste [MAG]', buff: { mdef: 1 } },
    { key: 'crit', title: '+3% Critico', sub: 'Chance Critica', buff: { crit: 0.03 } },
    { key: 'dodge', title: '+2% Esquiva', sub: 'Limite 70%', buff: { dodge: 0.02 } },
  ];
  const gridHtml = `<div class="attr-choice-grid">${picks.map((p) => `
    <div class="attr-choice-card" data-attr-pick="${p.key}">
      <strong>${p.title}</strong>
      <span>${p.sub}</span>
    </div>
  `).join('')}</div>`;
  openModal(
    `Nivel ${lvl}: Evolucao de Atributos`,
    `<div class="choice-mod"><strong>Crescimento padrao (${r.cls.name}):</strong> ${gText}</div>
     <p>Toque na caixa do atributo extra que deseja elevar:</p>${gridHtml}`,
    []
  );
  renderCurrentAttributesSecondaryWindow(r);
  document.querySelectorAll('#modal-body [data-attr-pick]').forEach((card) => {
    card.addEventListener('click', () => {
      const p = picks.find((x) => x.key === card.dataset.attrPick);
      if (p) pickAttrBuff(p.buff, p.title);
    });
  });
}

// Escolha em escada para o CAMPONES (clicando diretamente na caixa do oficio!)
function openPeasantCraftLevelModal(lvl) {
  const r = state.run;
  const crafts = Object.values(r.cls.crafts);
  const cardsHtml = crafts.map((cr) => {
    const cur = r.peasantCrafts[cr.id] || 0;
    const nextLvl = cur + 1;
    const step = cr.steps[nextLvl];
    if (!step) {
      return `<div class="choice-card" style="opacity:0.48"><strong style="color:${cr.color}">${cr.name} (MAX 5/5)</strong><p>Oficio dominado por completo!</p></div>`;
    }
    return `<div class="choice-card clickable" data-craft-pick="${cr.id}" style="border-color:${cr.color}">
      <strong style="color:${cr.color}">${cr.name} Nv.${nextLvl}/5: ${step.name}</strong>
      <p>${step.summary}</p>
      <span class="choice-tap-hint">TOQUE PARA EVOLUIR</span>
    </div>`;
  }).join('');

  const gText = formatGrowthText(r.cls.levelGrowth);
  openModal(
    `Campones Nv.${lvl}/20: Escolha um Oficio`,
    `<div class="choice-mod"><strong>Crescimento padrao (Campones):</strong> ${gText}</div>
     <p>Toque na caixa do oficio para avancar:</p>${cardsHtml}`,
    []
  );
  document.querySelectorAll('#modal-body [data-craft-pick]').forEach((card) => {
    card.addEventListener('click', () => {
      const cr = r.cls.crafts[card.dataset.craftPick];
      if (!cr) return;
      const nextLvl = (r.peasantCrafts[cr.id] || 0) + 1;
      const step = cr.steps[nextLvl];
      if (!step) return;
      r.peasantCrafts[cr.id] = nextLvl;
      unlockTreeNode(lvl, step);
      let trNote = '';
      if (r.level >= 20 && r.cls.transcendence && !r.flags.has('peasant_hero_of_people')) {
        if (r.cls.transcendence.passiveBonus) applyPassiveBonusToRun(r, r.cls.transcendence.passiveBonus);
        r.flags.add('peasant_hero_of_people');
        if (r.cls.transcendence.ultimate) {
          r.ultimate = { ...r.cls.transcendence.ultimate };
          r.ultCharge = MAX_ULT_CHARGE;
        }
        syncHeroCaps(r);
        trNote = ' Transcendencia HEROI DO POVO + Ultimate Revolta da Aldeia desbloqueadas!';
      }
      sfx.levelUp();
      closeModal();
      setLog(`Campones Nv.${lvl}: ${cr.name} Nv.${nextLvl} (${step.name}) aprendido!${trNote}`);
      processNextLevelUp();
    });
  });
}

// Escolha livre modular entre Ramo A ou Ramo B (tanto na Classe Base Nv.1..9 quanto no Prestigio Nv.11..19!)
function openFreeBranchStepModal(lvl, isPrestige = false) {
  const r = state.run;
  const prest = isPrestige && r.prestigeId ? r.cls.prestiges[r.prestigeId] : null;
  const branchesObj = isPrestige && prest ? prest.branches : r.cls.branches;
  const titleOwner = isPrestige && prest ? prest.name : r.cls.name;
  const bA = branchesObj.A;
  const bB = branchesObj.B;
  const nA = bA.nodes[lvl];
  const nB = bB.nodes[lvl];
  const star = (lvl === 9 || lvl === 19) ? ' ★' : '';

  const gText = formatGrowthText(r.cls.levelGrowth);
  const html = `
    <div class="choice-mod"><strong>Crescimento padrao (${r.cls.name}):</strong> ${gText}</div>
    <p>Toque na caixa desejada para o <strong>Nivel ${lvl}${star} (${titleOwner})</strong>:</p>
    <div class="choice-card clickable" data-branch-pick="A">
      <strong>Ramo A (${bA.name}): ${nA.name}</strong>
      <p>${nA.summary}</p>
      <span class="choice-tap-hint">TOQUE PARA ESCOLHER</span>
    </div>
    <div class="choice-card clickable" data-branch-pick="B" style="border-color:var(--border-gold)">
      <strong>Ramo B (${bB.name}): ${nB.name}</strong>
      <p>${nB.summary}</p>
      <span class="choice-tap-hint">TOQUE PARA ESCOLHER</span>
    </div>
  `;

  openModal(`Nivel ${lvl}${star}: Escolha Livre (${titleOwner})`, html, []);
  document.querySelectorAll('#modal-body [data-branch-pick]').forEach((card) => {
    card.addEventListener('click', () => {
      const pick = card.dataset.branchPick;
      const br = pick === 'A' ? bA : bB;
      const nd = pick === 'A' ? nA : nB;
      r.branchChoices[lvl] = pick;
      unlockTreeNode(lvl, nd);
      sfx.levelUp();
      closeModal();
      setLog(`Nv.${lvl} (${titleOwner}): aprendeu ${nd.name} (${br.name})!`);
      processNextLevelUp();
    });
  });
}

function openReplaceSkillModal(newSkill, onDone) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  const newType = getSkillAttackType(newSkill, eff);
  const newHtml = `
    <p>Voce ja possui <strong>${MAX_ACTIVE_SKILLS} habilidades ativas</strong>! Escolha qual habilidade substituir pela nova (voce pode substituir sua defesa/evasao inicial):</p>
    <div class="choice-card" style="border-color:#f7d547">
      <strong>NOVA: ${newSkill.name} (${newSkill.mp > 0 ? `${newSkill.mp} MP` : '0 MP'}) ${renderTypeBadge(newType)}</strong>
      <p>${newSkill.desc}</p>
    </div>
  `;

  const actions = r.skills.map((sk, idx) => {
    if (idx === 0) return null; // protege o ataque basico 0 MP
    const initTag = sk.isStarterDefense ? ' [Defesa/Evasao Inicial]' : '';
    return {
      label: `Substituir: ${sk.name}${initTag}`,
      cls: sk.isStarterDefense ? 'btn-gold' : 'btn-primary',
      onClick: () => {
        const oldName = sk.name;
        r.skills[idx] = { ...newSkill };
        sfx.levelUp();
        closeModal();
        setLog(`Substituiu ${oldName} por ${newSkill.name}!`);
        updateGameUI();
        if (onDone) onDone();
      },
    };
  }).filter(Boolean);

  actions.push({
    label: 'Manter Atuais',
    cls: 'btn-secondary',
    onClick: () => {
      sfx.click();
      closeModal();
      setLog(`Manteve suas ${MAX_ACTIVE_SKILLS} habilidades atuais.`);
      updateGameUI();
      if (onDone) onDone();
    },
  });

  openModal(`Limite de ${MAX_ACTIVE_SKILLS} Habilidades: Substituir?`, newHtml, actions);
}

function dispatchPendingReward() {
  const r = state.run;
  if (!r || !r.pendingReward) return false;
  const pr = r.pendingReward;
  r.pendingReward = null;
  if (pr.kind === 'boss_chest') {
    openBossChestModal(pr.souls || 0);
    return true;
  }
  if (pr.kind === 'secret_boss_loot') {
    const lbl = isCosmicEquip(pr.leg) ? 'CHEFE SECRETO (COSMICO)' : 'CHEFE SECRETO (LENDARIO)';
    offerEquipmentDrop(pr.leg, lbl, () => {
      if (!pr.addedCrys && pr.crys) openBackpackFullSwapModal(pr.crys, 'Pedra do Chefe Secreto', () => openPortalEvent());
      else openPortalEvent();
    }, { extraItem: pr.crys, extraAdded: pr.addedCrys });
    return true;
  }
  return false;
}

function processNextLevelUp() {
  const r = state.run;
  if (r.pendingSkills && r.pendingSkills.length > 0) {
    while (r.pendingSkills.length > 0) {
      const nextSkill = r.pendingSkills.shift();
      if (nextSkill && !r.skills.some((s) => s.id === nextSkill.id || s.name === nextSkill.name)) {
        r.skills.push(nextSkill);
      }
    }
  }
  if (r.levelQueue.length === 0) {
    const cb = r.postLevelCallback;
    r.postLevelCallback = null;
    updateGameUI();
    if (cb) {
      r.pendingReward = null;
      cb();
    } else if (r.pendingReward) {
      dispatchPendingReward();
    }
    return;
  }

  const lvl = r.levelQueue.shift();
  sfx.levelUp();
  const hPtLv = getHeroPoint();
  vfx.spawnEffect('holy', hPtLv.x, hPtLv.y, hPtLv.x, hPtLv.y);
  addFloaterAt(`NIVEL ${lvl}!`, '#f7d547', hPtLv.x, hPtLv.y - 10, true);

  // CAMPONES: sem evolucao de prestigio; 20 escolhas livres nos 5 oficios em escada!
  if (r.cls.isPeasant) {
    if (lvl <= 20) {
      openPeasantCraftLevelModal(lvl);
    } else {
      openAttributeLevelModal(lvl);
    }
    return;
  }

  // Niveis pares (exceto 10 e 20) ou 21+: Bonus de Atributos
  if ((lvl % 2 === 0 && lvl !== 10 && lvl !== 20) || lvl > 20) {
    openAttributeLevelModal(lvl);
    return;
  }

  // Niveis impares antes do Prestigio (1, 3, 5, 7, 9): escolha livre entre Ramo A e Ramo B deste degrau!
  if (lvl >= 1 && lvl <= 9 && lvl % 2 === 1) {
    openFreeBranchStepModal(lvl);
    return;
  }

  if (lvl === 10) {
    const prestList = Object.values(r.cls.prestiges);
    const cardsHtml = prestList.map((p, idx) => `
      <div class="choice-card clickable" data-prestige-pick="${p.id}" style="border-color:${idx === 0 ? 'var(--border-gold)' : 'var(--border)'}">
        <div class="choice-card-head">
          <canvas data-sprite="${p.sprite}" width="64" height="64"></canvas>
          <div><strong>${p.name}</strong><p>${p.tag}</p></div>
        </div>
        <p>${p.desc}</p>
        <p><strong>Passiva Base:</strong> ${p.passiveName} (${p.passiveDesc})</p>
        <div class="choice-mod"><strong>2 Ramos Modulares (Nv.11 a 19):</strong> ${p.branches.A.name} (${p.branches.A.tag}) / ${p.branches.B.name} (${p.branches.B.tag})</div>
        <span class="choice-tap-hint">TOQUE PARA EVOLUIR</span>
      </div>
    `).join('');

    openModal(
      `Nivel 10: Evolucao de Classe de Prestigio!`,
      `<p>Toque na caixa da Classe de Prestigio que deseja assumir:</p>${cardsHtml}`,
      []
    );
    document.querySelectorAll('#modal-body canvas[data-sprite]').forEach((c) => {
      c.getContext('2d').drawImage(getSpriteCanvas(resolveHeroArtKey(c.dataset.sprite, r.gender || 'm')), 0, 0);
    });
    document.querySelectorAll('#modal-body [data-prestige-pick]').forEach((card) => {
      card.addEventListener('click', () => pickPrestige(card.dataset.prestigePick));
    });
    return;
  }

  if (lvl >= 11 && lvl <= 19 && lvl % 2 === 1) {
    openFreeBranchStepModal(lvl, true);
    return;
  }

  if (lvl === 20) {
    const prest = r.cls.prestiges[r.prestigeId];
    const ultNode = prest.ultimate;
    r.ultimate = { ...ultNode.ultimate };
    r.ultCharge = MAX_ULT_CHARGE;
    r.unlockedNodes.push({ lvl: 20, name: ultNode.name });
    openModal(
      `NIVEL 20: ULTIMATE DESBLOQUEADA!`,
      `<div class="choice-card" style="border-color:var(--border-gold)"><strong>${ultNode.ultimate.name} (Sem custo de MP)</strong><p>${ultNode.summary}</p><p>Carrega em 10 turnos (persiste entre lutas) e nao consome MP. Quando a aura dourada brilhar, toque no Heroi para ativar!</p></div>`,
      [{ label: 'Empunhar Ultimate!', cls: 'btn-gold', onClick: () => { closeModal(); processNextLevelUp(); } }]
    );
  }
}

function pickBranch(branchKey) {
  const r = state.run;
  r.branchId = branchKey;
  const node1 = r.cls.branches[branchKey].nodes[1];
  unlockTreeNode(1, node1);
  closeModal();
  setLog(`Caminho ${r.cls.branches[branchKey].name} escolhido! ${node1.skill.name} liberada.`);
  processNextLevelUp();
}

function pickPrestige(prestigeId) {
  const r = state.run;
  r.prestigeId = prestigeId;
  const prest = r.cls.prestiges[prestigeId];
  applyPrestigeModifications(prest);
  sfx.levelUp();
  closeModal();
  setLog(`EVOLUCAO NV.10! Voce se tornou ${prest.name}!`);
  processNextLevelUp();
}

function unlockTreeNode(lvl, node) {
  const r = state.run;
  r.unlockedNodes.push({ lvl, name: node.name });
  if (node.passiveBonus) applyPassiveBonus(node.passiveBonus);
  if (node.flag) {
    r.flags.add(node.flag);
    if (node.flag === 'peasant_map_vision' && r.maze && r.maze.rooms) {
      r.maze.rooms.forEach((rm) => { rm.discovered = true; });
    }
  }
  if (node.skill) {
    const newSk = { ...node.skill };
    const existingIdx = r.skills.findIndex((s) => s.id === newSk.id || s.name === newSk.name);
    if (existingIdx >= 0) r.skills[existingIdx] = newSk;
    else r.skills.push(newSk);
  }
}

function pickAttrBuff(buff, label) {
  applyPassiveBonus(buff);
  sfx.heal();
  closeModal();
  setLog(`Bonus de Atributo aplicado: ${label}!`);
  processNextLevelUp();
}

function openTreeModal() {
  const r = state.run;
  if (!r) return;
  const cls = r.cls;

  // Grade 5x5 de Oficios em escada para o Campones!
  if (cls.isPeasant) {
    const crafts = Object.values(cls.crafts);
    const colsHtml = crafts.map((cr) => {
      const cur = r.peasantCrafts[cr.id] || 0;
      const stepsHtml = [1, 2, 3, 4, 5].map((n) => {
        const st = cr.steps[n];
        const isDone = cur >= n;
        const isNext = cur + 1 === n;
        return `<div class="peasant-step ${isDone ? 'unlocked' : (isNext ? 'next-avail' : '')}" title="${st.summary}">
          ${n === 5 ? '★' : `N${n}`}<br>${st.name.split(' ')[0]}
        </div>`;
      }).join('');
      return `<div class="peasant-col">
        <div class="peasant-col-head" style="color:${cr.color}">${cr.short}<br>${cur}/5</div>
        ${stepsHtml}
      </div>`;
    }).join('');

    const detailsHtml = crafts.map((cr) => {
      const cur = r.peasantCrafts[cr.id] || 0;
      const nextStep = cr.steps[cur + 1];
      return `<div class="tree-node ${cur > 0 ? 'unlocked' : ''}">
        <strong style="color:${cr.color}">${cr.name} (${cur}/5):</strong> ${cr.desc}<br>
        ${nextStep ? `<small>Proximo (Nv.${cur + 1}): ${nextStep.name} (${nextStep.summary})</small>` : '<small>MAXIMO ALCANÇADO ★</small>'}
      </div>`;
    }).join('');

    openModal(
      `Oficios do Campones (Nv.${r.level}/20)`,
      `<div class="tree-root-box"><strong>Nv.0: ${cls.baseSkill.name}</strong><br><small>20 escolhas livres em escada nos 5 oficios + Transcendencia Nv.20!</small></div>
       <div class="peasant-grid">${colsHtml}</div>
       ${detailsHtml}
       ${cls.transcendence ? `<div class="tree-node ${r.flags.has('peasant_hero_of_people') ? 'unlocked' : ''} star"><strong>Nv.20 (${cls.transcendence.name}):</strong> ${cls.transcendence.summary}</div>` : ''}`,
      [{ label: 'Fechar', cls: 'btn-primary', onClick: closeModal }],
      { isDismissible: true }
    );
    return;
  }

  const bA = cls.branches.A;
  const bB = cls.branches.B;
  const [pA, pB] = Object.values(cls.prestiges);

  const renderFreeBaseNodes = (nodesObj, colKey) => [1, 3, 5, 7, 9].map((i) => {
    const n = nodesObj[i];
    const unlocked = r.branchChoices[i] === colKey;
    const isStar = i === 9;
    return `<div class="tree-node ${unlocked ? 'unlocked' : ''} ${isStar ? 'star' : ''}">
      <strong>Nv.${i}${isStar ? ' ★' : ''}: ${n.name}</strong><br>${n.summary}
    </div>`;
  }).join('');

  const renderFreePrestigeNodes = (nodesObj, colKey) => [11, 13, 15, 17, 19].map((i) => {
    const n = nodesObj[i];
    const unlocked = r.branchChoices[i] === colKey;
    const isStar = i === 19;
    return `<div class="tree-node ${unlocked ? 'unlocked' : ''} ${isStar ? 'star' : ''}">
      <strong>Nv.${i}${isStar ? ' ★' : ''}: ${n.name}</strong><br>${n.summary}
    </div>`;
  }).join('');

  let prestigeSectionHtml = '';
  if (!r.prestigeId) {
    prestigeSectionHtml = `
      <div class="tree-divider">Nv.10: Evolucao de Classe de Prestigio</div>
      <div class="tree-cols">
        <div class="tree-col">
          <div class="tree-col-head">${pA.name}<br><small>${pA.branches.A.name} / ${pA.branches.B.name}</small></div>
        </div>
        <div class="tree-col">
          <div class="tree-col-head">${pB.name}<br><small>${pB.branches.A.name} / ${pB.branches.B.name}</small></div>
        </div>
      </div>
    `;
  } else {
    const prest = cls.prestiges[r.prestigeId];
    const pbA = prest.branches.A;
    const pbB = prest.branches.B;
    const ult = prest.ultimate;
    const ultUnlocked = r.level >= 20 || Boolean(r.ultimate);
    prestigeSectionHtml = `
      <div class="tree-divider">Nv.10: ${prest.name} (Escolha Livre Nv.11, 13, 15, 17, 19)</div>
      <div class="tree-root-box"><strong>Passiva Base (${prest.passiveName}):</strong> ${prest.passiveDesc}</div>
      <div class="tree-cols">
        <div class="tree-col">
          <div class="tree-col-head">${pbA.name}<br><small>${pbA.tag}</small></div>
          ${renderFreePrestigeNodes(pbA.nodes, 'A')}
        </div>
        <div class="tree-col">
          <div class="tree-col-head">${pbB.name}<br><small>${pbB.tag}</small></div>
          ${renderFreePrestigeNodes(pbB.nodes, 'B')}
        </div>
      </div>
      <div class="tree-node ${ultUnlocked ? 'unlocked' : ''} star" style="margin-top:6px">
        <strong>Nv.20 ★ ULTIMATE: ${ult.name}</strong><br>${ult.summary}
      </div>
    `;
  }

  const bodyHtml = `
    <div class="tree-root-box">
      <strong>Nv.0 (${cls.name}): ${cls.baseSkill.name}</strong><br>
      <small>Escolha livre entre os 2 ramos nos niveis impares (Nv.1, 3, 5, 7, 9). Niveis pares = Atributos.</small>
    </div>
    <div class="tree-cols">
      <div class="tree-col">
        <div class="tree-col-head">${bA.name}<br><small>${bA.tag}</small></div>
        ${renderFreeBaseNodes(bA.nodes, 'A')}
      </div>
      <div class="tree-col">
        <div class="tree-col-head">${bB.name}<br><small>${bB.tag}</small></div>
        ${renderFreeBaseNodes(bB.nodes, 'B')}
      </div>
    </div>
    ${prestigeSectionHtml}
  `;

  openModal(`Arvore de Habilidades: ${getHeroDisplayName()} (Nv.${r.level})`, bodyHtml, [
    { label: 'Fechar', cls: 'btn-primary', onClick: closeModal },
  ]);
}

// ==========================================
// EQUIPAMENTOS, MOCHILA (SEM RECICLAGEM INSTANTANEA), FERREIRO, ENCANTADOR E VENDA NO MERCADOR
// ==========================================
function getFloorRefineMult() {
  const used = (state.run && state.run.floorRefines) || 0;
  return Number((1 + used * 0.6).toFixed(2));
}

function getUpgradeCost(item) {
  if (isCosmicEquip(item)) {
    const cosmicSteps = [750, 1250, 1850, 2600, 3500];
    const stepBase = cosmicSteps[Math.min(cosmicSteps.length - 1, item.upgradeLvl || 0)];
    return Math.round(stepBase * getFloorRefineMult());
  }
  const curFloor = (state.run && state.run.floor) || 1;
  const itemFloor = Math.max(item.dropFloor || 1, curFloor);
  const floorUpgMult = 1 + (itemFloor - 1) * 0.13 + Math.max(0, itemFloor - 10) * 0.09;
  const base = (30 + (item.rarity || 0) * 20) * ((item.upgradeLvl || 0) + 1) * floorUpgMult;
  return Math.round(base * getFloorRefineMult());
}

function getItemScaledStats(item) {
  if (!item) return null;
  const upgLvl = item.upgradeLvl || 0;
  const mult = 1 + upgLvl * 0.25;
  const cosmicRefBonus = isCosmicEquip(item) ? upgLvl * 0.01 : 0;
  const out = {};
  for (const [k, v] of Object.entries(item.stats || {})) {
    if (k === 'crit' || k === 'dodge') out[k] = Number((v + cosmicRefBonus).toFixed(2));
    else if (k === 'lifesteal' || k === 'revealAdjacent') out[k] = v;
    else out[k] = Math.round(v * mult);
  }
  return out;
}

function getEquipTypeTagHtml(item) {
  if (!item) return '';
  if (item.slot === 'weapon') return `Atq: ${renderTypeBadge(item.attackType || 'neutral')}`;
  if (item.slot === 'helmet' || item.slot === 'armor') {
    const t = item.elementType || 'neutral';
    return `Def: ${renderTypeBadge(t)}`;
  }
  return '';
}

function openEquipModal() {
  const r = state.run;
  if (!r) return;
  const eff = getEffectiveStats(r);

  const slotsHtml = EQUIP_SLOTS.map((slot) => {
    const item = r.equipment[slot.id];
    if (!item) {
      return `
        <div class="equip-slot-card">
          <span class="equip-slot-lbl">${slot.label}</span>
          <span class="equip-item-name" style="color:#776c91">Slot Vazio</span>
          <span class="equip-item-stats">Encontre em Baus ou Elites</span>
        </div>`;
    }
    const rar = EQUIP_RARITIES[item.rarity || 0] || EQUIP_RARITIES[0];
    const cosmicCls = isCosmicEquip(item) ? ' cosmic-aura-card' : '';
    const setObj = item.setId ? ARMOR_SETS[item.setId] : null;
    const icon = getEquipIconKey(item);
    const enchList = getItemEnchants(item);
    const maxEnch = getMaxEnchants(item) + (r.flags.has('peasant_extra_enchant') ? 1 : 0);
    return `
      <div class="equip-slot-card${cosmicCls}" style="border-color:${rar.color}">
        <div class="equip-top-row">
          ${itemIconImg(icon)}
          <div>
            <span class="equip-slot-lbl">${slot.label} | <span style="color:${rar.color}">${rar.label}</span></span>
            <div class="equip-item-name" style="color:${rar.color}">${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}</div>
          </div>
        </div>
        <span class="equip-item-stats">${formatEquipStats(getItemScaledStats(item))}</span>
        <span class="equip-slot-lbl">${getEquipTypeTagHtml(item)}${setObj ? ` | Set <span style="color:${setObj.color}">${setObj.name}</span>` : ''}</span>
        ${item.effectLabel ? `<span class="equip-slot-lbl" style="color:#ffd085">${item.effectLabel}</span>` : ''}
        <span class="equip-slot-lbl">Encantamentos: ${enchList.length}/${maxEnch}</span>
        ${enchList.length > 0 ? `<div class="skill-tags-row">${enchList.map((e) => `<span class="equip-ench-tag">${e.tag}</span>`).join('')}</div>` : ''}
      </div>`;
  }).join('');

  const setsHtml = Object.entries(eff.sets)
    .filter(([, count]) => count >= 1)
    .map(([setId, count]) => {
      const s = ARMOR_SETS[setId];
      const maxPcs = s.maxPieces || 3;
      const b4Html = s.bonus4 ? `<br>[4p] ${s.bonus4}` : '';
      return `<div class="tree-node ${count >= 2 ? 'unlocked' : ''}${s.isCosmicSet ? ' cosmic-aura-card' : ''}">
        <strong style="color:${s.color}">Conjunto ${s.name} (${count}/${maxPcs} pecas)</strong> ${renderTypeBadge(s.elementType)}<br>
        [2p] ${s.bonus2}<br>[3p] ${s.bonus3}${b4Html}
      </div>`;
    }).join('') || '<p class="hint-text">Nenhum conjunto ativo.</p>';

  // Mochila em caixas e 2 colunas (10 slots visuais, estilo grade de inventario)
  const bpCards = [];
  for (let idx = 0; idx < MAX_BACKPACK; idx++) {
    const it = r.backpack[idx];
    if (!it) {
      bpCards.push('<div class="bp-card empty">Vazio</div>');
      continue;
    }
    if (it.itemKind === 'equip') {
      const rar = EQUIP_RARITIES[it.rarity || 0] || EQUIP_RARITIES[0];
      const cosmicCls = isCosmicEquip(it) ? ' cosmic-aura-card' : '';
      bpCards.push(`<div class="bp-card${cosmicCls}" style="border-color:${rar.color}">
        <div class="bp-card-top">
          ${itemIconImg(getEquipIconKey(it))}
          <div class="bp-card-meta">
            <span class="equip-item-name" style="color:${rar.color}">${it.name}${it.upgradeLvl ? ` +${it.upgradeLvl}` : ''}</span>
            <span class="equip-item-stats">${formatEquipStats(getItemScaledStats(it))}</span>
            ${getEquipSetBadgeHtml(it, r)}
            <span class="equip-slot-lbl">${getEquipTypeTagHtml(it)}</span>
          </div>
        </div>
        <div class="bp-card-acts">
          <button class="icon-btn gold-btn bp-equip-btn" data-idx="${idx}" ${r.mode === 'combat' ? 'disabled' : ''}>EQUIP</button>
          <button class="icon-btn bp-drop-btn" data-idx="${idx}">LIXO</button>
        </div>
      </div>`);
    } else if (it.itemKind === 'crystal') {
      bpCards.push(`<div class="bp-card" style="border-color:#c77dff">
        <div class="bp-card-top">
          ${itemIconImg(it.icon)}
          <div class="bp-card-meta">
            <span class="equip-item-name" style="color:#e0b8ff">${it.name}</span>
            <span class="equip-slot-lbl">${it.desc}</span>
          </div>
        </div>
        <div class="bp-card-acts">
          <button class="icon-btn gold-btn bp-enchant-btn" data-idx="${idx}">ENCANTAR</button>
          <button class="icon-btn bp-drop-btn" data-idx="${idx}">LIXO</button>
        </div>
      </div>`);
    } else {
      const qty = getItemQty(it);
      const canUseHere = r.mode === 'combat'
        ? !r.usedItemThisTurn
        : OUT_OF_COMBAT_USABLE.has(it.itemKind);
      const showUseBtn = r.mode === 'combat' || OUT_OF_COMBAT_USABLE.has(it.itemKind);
      bpCards.push(`<div class="bp-card">
        <div class="bp-card-top">
          ${itemIconImg(it.icon)}
          <div class="bp-card-meta">
            <span class="equip-item-name">${it.name} <span class="stack-badge">x${qty}/${MAX_CONSUMABLE_STACK}</span> ${it.attackType ? renderTypeBadge(it.attackType) : ''}</span>
            <span class="equip-slot-lbl">${it.desc}</span>
          </div>
        </div>
        <div class="bp-card-acts">
          ${showUseBtn ? `<button class="icon-btn gold-btn bp-use-btn" data-idx="${idx}" ${canUseHere ? '' : 'disabled'}>USAR</button>` : ''}
          <button class="icon-btn bp-drop-btn" data-idx="${idx}">${qty > 1 ? 'LIXO -1' : 'LIXO'}</button>
        </div>
      </div>`);
    }
  }
  const bpHtml = `<div class="backpack-grid">${bpCards.join('')}</div>`;

  const pTypes = eff.playerTypes.map((t) => renderTypeBadge(t)).join(' ');
  const bodyHtml = `
    <p><strong>Atributos:</strong> ATQ ${eff.atk} | MAG ${eff.mag} | DEF ${eff.def} | DEFM ${eff.mdef} | CRIT ${Math.round(eff.crit * 100)}% | ESQ ${Math.round(eff.dodge * 100)}% | Ouro: <strong>${r.gold}</strong></p>
    <p><strong>Seus Tipos:</strong> Defesa ${pTypes} | Ataque Basico ${renderTypeBadge(eff.weaponType)}</p>
    <div class="equip-grid">${slotsHtml}</div>
    <div class="tree-divider">Mochila (${r.backpack.length}/${MAX_BACKPACK} espacos)</div>
    ${bpHtml}
    <div class="tree-divider">Conjuntos de Armadura</div>
    ${setsHtml}
  `;

  const modalActs = [];
  const crysCount = countBackpackKind(r, 'crystal');
  if (crysCount > 0) {
    modalActs.push({
      label: `Aplicar Encantamento (${crysCount} ${crysCount === 1 ? 'pedra' : 'pedras'})`,
      cls: 'btn-primary',
      onClick: () => openEnchanterModal(() => openEquipModal(), 0),
    });
  }
  const smithCap = r.flags.has('peasant_smith_3') ? 3 : (r.flags.has('peasant_smith_2') ? 2 : (r.flags.has('peasant_smith_1') ? 1 : 0));
  if (smithCap > 0 && r.mode !== 'combat') {
    const disc = smithCap >= 3 ? 0.4 : (smithCap >= 2 ? 0.25 : 0);
    modalActs.push({
      label: `Oficio Ferreiro: Refinar Proprio (ate +${smithCap})`,
      cls: 'btn-gold',
      onClick: () => openBlacksmithModal(() => openEquipModal(), smithCap, disc),
    });
  }
  modalActs.push({ label: 'Fechar', cls: 'btn-secondary', onClick: closeModal });

  openModal(`Equipamentos e Mochila (${r.backpack.length}/${MAX_BACKPACK})`, bodyHtml, modalActs);

  document.querySelectorAll('.bp-enchant-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const item = r.backpack[idx];
      if (!item || item.itemKind !== 'crystal') return;
      sfx.click();
      openEnchanterModal(() => openEquipModal(), 0, idx);
    });
  });

  document.querySelectorAll('.bp-equip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const item = r.backpack[idx];
      if (!item || item.itemKind !== 'equip') return;
      const old = r.equipment[item.slot];
      r.backpack.splice(idx, 1);
      if (old) r.backpack.push({ ...old, itemKind: 'equip' });
      r.equipment[item.slot] = item;
      syncHeroCaps(r);
      sfx.equip();
      updateGameUI();
      openEquipModal();
    });
  });

  document.querySelectorAll('.bp-use-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const item = r.backpack[idx];
      if (!item) return;
      closeModal();
      useConsumableByIndex(idx, r.mode === 'combat');
    });
  });

  if (isModalPeekActive()) {
    document.querySelectorAll('#modal-body .bp-equip-btn, #modal-body .bp-use-btn, #modal-body .bp-drop-btn, #modal-body .bp-enchant-btn').forEach((b) => {
      b.disabled = true;
    });
  }

  document.querySelectorAll('.bp-drop-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isModalPeekActive()) return;
      const idx = Number(btn.dataset.idx);
      const item = r.backpack[idx];
      if (!item) return;
      const needsConfirm = (item.itemKind === 'equip' && (item.rarity || 0) >= 2) || item.itemKind === 'crystal';
      const doTrash = () => {
        const hadQty = getItemQty(item);
        removeOneFromBackpack(r, idx);
        sfx.click();
        setLog(`Descartou ${hadQty > 1 ? '1x ' : ''}${item.name} da mochila.`);
        updateGameUI();
        openEquipModal();
      };
      if (needsConfirm) {
        openModal(
          'Confirmar Descarte Permanente',
          `<p>Tem certeza que deseja descartar permanentemente <strong>${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}</strong>?</p>`,
          [
            { label: 'Descartar Item', cls: 'btn-primary', onClick: () => { closeModal(); doTrash(); } },
            { label: 'Cancelar', cls: 'btn-secondary', onClick: () => { closeModal(); openEquipModal(); } },
          ],
          { isDismissible: true }
        );
        return;
      }
      doTrash();
    });
  });
}

// Modal de VENDA NO MERCADOR em caixas e 2 colunas
function openMerchantSellModal(afterClose = null) {
  const r = state.run;
  const rows = r.backpack.length === 0
    ? '<p>Sua mochila esta vazia. Nao ha itens para vender.</p>'
    : `<div class="backpack-grid">${r.backpack.map((it, idx) => {
        const val = (it.sell || 10) + Math.round((it.spentGold || 0) * 0.20);
        const icon = it.itemKind === 'equip' ? getEquipIconKey(it) : it.icon;
        const rarColor = it.itemKind === 'equip' ? (EQUIP_RARITIES[it.rarity || 0] || EQUIP_RARITIES[0]).color : '#f7f2e4';
        const cosmicCls = it.itemKind === 'equip' && isCosmicEquip(it) ? ' cosmic-aura-card' : '';
        const stackable = isStackableConsumable(it);
        const qty = getItemQty(it);
        return `<div class="bp-card${cosmicCls}" style="border-color:${it.itemKind === 'equip' ? rarColor : 'var(--border)'}">
          <div class="bp-card-top">
            ${itemIconImg(icon)}
            <div class="bp-card-meta">
              <span class="equip-item-name" style="color:${rarColor}">${it.name}${it.upgradeLvl ? ` +${it.upgradeLvl}` : ''}${stackable ? ` <span class="stack-badge">x${qty}/${MAX_CONSUMABLE_STACK}</span>` : ''}</span>
              <span class="equip-slot-lbl">${it.itemKind === 'equip' ? formatEquipStats(getItemScaledStats(it)) : (it.desc || '')}</span>
              ${it.itemKind === 'equip' ? getEquipSetBadgeHtml(it, r) : ''}
            </div>
          </div>
          <div class="bp-card-acts">
            <button class="btn btn-sm btn-gold m-sell-btn" data-idx="${idx}">${qty > 1 ? `Vender 1 (+${val}g)` : `Vender (+${val}g)`}</button>
          </div>
        </div>`;
      }).join('')}</div>`;

  openModal(
    `Vender ao Mercador (Ouro: ${r.gold}g)`,
    rows,
    [{ label: 'Voltar a Loja', cls: 'btn-primary', onClick: () => { closeModal(); if (afterClose) afterClose(); } }]
  );

  document.querySelectorAll('.m-sell-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const it = r.backpack[idx];
      if (!it) return;
      const val = (it.sell || 10) + Math.round((it.spentGold || 0) * 0.20);
      r.gold += val;
      removeOneFromBackpack(r, idx);
      sfx.treasure();
      updateGameUI();
      openMerchantSellModal(afterClose);
    });
  });
}

function openBlacksmithModal(afterClose = null, maxCap = null, discountPct = 0) {
  const r = state.run;
  const rows = EQUIP_SLOTS.map((slot) => {
    const item = r.equipment[slot.id];
    if (!item) return `<div class="bp-row"><span class="equip-slot-lbl">${slot.label}: Vazio</span></div>`;
    const rar = EQUIP_RARITIES[item.rarity || 0] || EQUIP_RARITIES[0];
    const cosmicCls = isCosmicEquip(item) ? ' cosmic-aura-card' : '';
    const slotCap = maxCap !== null ? maxCap : getItemMaxUpgrade(item);
    const cost = Math.max(5, Math.round(getUpgradeCost(item) * (1 - discountPct)));
    const maxed = (item.upgradeLvl || 0) >= slotCap;
    const can = !maxed && r.gold >= cost;
    return `<div class="bp-row${cosmicCls}" style="border-color:${rar.color}">
      <div class="bp-info">
        ${itemIconImg(getEquipIconKey(item))}
        <div class="bp-text">
          <span class="equip-item-name" style="color:${rar.color}">${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}</span>
          <span class="equip-item-stats">${formatEquipStats(getItemScaledStats(item))}</span>
          ${getEquipSetBadgeHtml(item, r)}
        </div>
      </div>
      ${maxed
        ? `<span class="equip-slot-lbl" style="color:${isCosmicEquip(item) ? '#e8b3ff' : '#f7d547'}">MAX +${slotCap}</span>`
        : `<button class="btn btn-sm btn-gold bs-upg-btn" data-slot="${slot.id}" ${can ? '' : 'disabled'}>Forjar (${cost}g)</button>`}
    </div>`;
  }).join('');

  const usedRefines = r.floorRefines || 0;
  const multPct = Math.round(getFloorRefineMult() * 100);
  const capText = maxCap !== null
    ? `ate +${maxCap}`
    : `ate +${MAX_UPGRADE_LVL} (Cosmicos ate +${COSMIC_MAX_UPGRADE_LVL})`;
  openModal(
    `Ferreiro (Ouro: ${r.gold}g)`,
    `<p>Refina equipamentos equipados (+25% por nivel, ${capText}${discountPct > 0 ? `, -${Math.round(discountPct * 100)}% ouro` : ''}).</p>
     <div class="choice-mod"><strong>Refinos no Andar ${r.floor}:</strong> ${usedRefines} | <strong>Preco:</strong> ${multPct}%</div>
     <div class="backpack-list">${rows}</div>`,
    [{ label: 'Concluir', cls: 'btn-primary', onClick: () => { closeModal(); if (afterClose) afterClose(); } }]
  );

  document.querySelectorAll('.bs-upg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = r.equipment[btn.dataset.slot];
      if (!item) return;
      const slotCap = maxCap !== null ? maxCap : getItemMaxUpgrade(item);
      const cost = Math.max(5, Math.round(getUpgradeCost(item) * (1 - discountPct)));
      if (r.gold < cost || (item.upgradeLvl || 0) >= slotCap) return;
      r.gold -= cost;
      r.floorRefines = (r.floorRefines || 0) + 1;
      item.upgradeLvl = (item.upgradeLvl || 0) + 1;
      item.spentGold = (item.spentGold || 0) + cost;
      syncHeroCaps(r);
      sfx.upgrade();
      const hPt = getHeroPoint();
      vfx.spawnEffect('coin_burst', hPt.x, hPt.y, hPt.x, hPt.y);
      updateGameUI();
      openBlacksmithModal(afterClose, maxCap, discountPct);
    });
  });
}

function openEnchanterModal(afterClose = null, feeOverride = 0, crystalIdx = null) {
  const r = state.run;
  const crystals = r.backpack.map((it, idx) => ({ it, idx })).filter((x) => x.it.itemKind === 'crystal');
  const fee = feeOverride;

  if (crystals.length === 0) {
    openModal(
      'Aplicar Encantamento',
      '<p>Sem <strong>Pedras de Encantamento</strong> na mochila.</p>',
      [{ label: 'Voltar', cls: 'btn-secondary', onClick: () => { closeModal(); if (afterClose) afterClose(); } }]
    );
    return;
  }

  const c = (crystalIdx !== null && r.backpack[crystalIdx] && r.backpack[crystalIdx].itemKind === 'crystal')
    ? { it: r.backpack[crystalIdx], idx: crystalIdx }
    : crystals[0];
  const extraSlot = r.flags.has('peasant_extra_enchant') ? 1 : 0;
  const slotBtns = EQUIP_SLOTS.map((slot) => {
    const item = r.equipment[slot.id];
    if (!item) return null;
    const enchList = getItemEnchants(item);
    const maxSlots = getMaxEnchants(item) + extraSlot;
    const isFull = enchList.length >= maxSlots;
    const hasSame = enchList.some((e) => e.tag === c.it.tag);
    const costTag = fee > 0 ? ` | ${fee}g` : '';
    const statusTxt = isFull ? `CHEIO ${enchList.length}/${maxSlots}` : (hasSame ? 'JA POSSUI' : `${enchList.length}/${maxSlots}${costTag}`);
    return {
      label: `${slot.label}: ${item.name} (${statusTxt})`,
      cls: isFull || hasSame ? 'btn-secondary' : 'btn-primary',
      disabled: r.gold < fee || isFull || hasSame,
      onClick: () => {
        r.gold -= fee;
        if (!Array.isArray(item.enchants)) item.enchants = getItemEnchants(item);
        item.enchants.push({ name: c.it.name, tag: c.it.tag, bonus: c.it.bonus, effect: c.it.effect, setType: c.it.setType || null });
        let typeNote = '';
        if (c.it.setType) {
          if (item.slot === 'weapon') {
            item.attackType = c.it.setType;
            typeNote = ` Tipo da Arma alterado para ${COMBAT_TYPES[c.it.setType].name}!`;
          } else if (item.slot === 'helmet' || item.slot === 'armor') {
            item.elementType = c.it.setType;
            typeNote = ` Tipo defensivo alterado para ${COMBAT_TYPES[c.it.setType].name}!`;
          }
        }
        r.backpack.splice(c.idx, 1);
        syncHeroCaps(r);
        sfx.holy();
        const hPt = getHeroPoint();
        vfx.spawnEffect('summon', hPt.x, hPt.y, hPt.x, hPt.y);
        updateGameUI();
        setLog(`${item.name} recebeu [${c.it.tag}] (${item.enchants.length}/${maxSlots})!${typeNote}`);
        if (r.backpack.some((x) => x && x.itemKind === 'crystal')) {
          openEnchanterModal(afterClose, feeOverride, null);
        } else {
          closeModal();
          if (afterClose) afterClose();
        }
      },
    };
  }).filter(Boolean);

  slotBtns.push({ label: 'Voltar', cls: 'btn-secondary', onClick: () => { closeModal(); if (afterClose) afterClose(); } });

  openModal(
    'Aplicar Encantamento',
    `<div class="bp-row" style="border-color:#c77dff">
       <div class="bp-info">
         ${itemIconImg(c.it.icon)}
         <div class="bp-text">
           <span class="equip-item-name" style="color:#e0b8ff">${c.it.name} (${c.it.kind === 'offensive' ? 'Ofensiva' : 'Defensiva'})</span>
           <span class="equip-item-stats">${c.it.desc}</span>
         </div>
       </div>
     </div>
     <p>Escolha o equipamento para encantar${fee > 0 ? ` (taxa: ${fee}g)` : ''}:</p>`,
    slotBtns
  );
}

// Modal de troca quando a Mochila esta cheia (10/10): permite descartar outro item da mochila no lugar do item novo!
function openBackpackFullSwapModal(incomingItem, reasonLabel, onDone = null, opts = {}) {
  const r = state.run;
  const incIcon = incomingItem.itemKind === 'equip' ? getEquipIconKey(incomingItem) : incomingItem.icon;
  const incColor = incomingItem.itemKind === 'equip' ? (EQUIP_RARITIES[incomingItem.rarity || 0] || EQUIP_RARITIES[0]).color : '#e0b8ff';
  const incCosmicCls = incomingItem.itemKind === 'equip' && isCosmicEquip(incomingItem) ? ' cosmic-aura-card' : '';
  const incStats = incomingItem.itemKind === 'equip'
    ? `${formatEquipStats(getItemScaledStats(incomingItem))} | ${getEquipTypeTagHtml(incomingItem)}<br>${getEquipSetBadgeHtml(incomingItem, r)}`
    : (incomingItem.desc || '');

  const rows = r.backpack.map((it, idx) => {
    const icon = it.itemKind === 'equip' ? getEquipIconKey(it) : it.icon;
    const col = it.itemKind === 'equip' ? (EQUIP_RARITIES[it.rarity || 0] || EQUIP_RARITIES[0]).color : '#f7f2e4';
    const sub = it.itemKind === 'equip' ? formatEquipStats(getItemScaledStats(it)) : (it.desc || '');
    const setLine = it.itemKind === 'equip' ? getEquipSetBadgeHtml(it, r) : '';
    const qtyTag = isStackableConsumable(it) ? ` <span class="stack-badge">x${getItemQty(it)}/${MAX_CONSUMABLE_STACK}</span>` : '';
    const rowCosCls = it.itemKind === 'equip' && isCosmicEquip(it) ? ' cosmic-aura-card' : '';
    return `<div class="bp-row${rowCosCls}">
      <div class="bp-info">
        ${itemIconImg(icon)}
        <div class="bp-text">
          <span class="equip-item-name" style="color:${col}">${it.name}${it.upgradeLvl ? ` +${it.upgradeLvl}` : ''}${qtyTag}</span>
          <span class="equip-slot-lbl">${sub}</span>
          ${setLine}
        </div>
      </div>
      <button class="btn btn-sm btn-primary bp-swap-btn" data-idx="${idx}">Trocar</button>
    </div>`;
  }).join('');

  openModal(
    `Mochila Cheia (${r.backpack.length}/${MAX_BACKPACK})`,
    `<p>${reasonLabel}: escolha qual item substituir:</p>
     <div class="bp-row${incCosmicCls}" style="border-color:${incColor}">
       <div class="bp-info">
         ${itemIconImg(incIcon)}
         <div class="bp-text">
           <span class="equip-item-name" style="color:${incColor}">NOVO: ${incomingItem.name}${incomingItem.upgradeLvl ? ` +${incomingItem.upgradeLvl}` : ''}</span>
           <span class="equip-item-stats">${incStats}</span>
         </div>
       </div>
     </div>
     <div class="tree-divider">Mochila Atual</div>
     <div class="backpack-list">${rows}</div>`,
    [
      {
        label: opts.cancelLabel || `Descartar ${incomingItem.name}`,
        cls: 'btn-secondary',
        onClick: () => {
          sfx.click();
          closeModal();
          setLog(opts.cancelLog || `Mochila cheia: voce descartou ${incomingItem.name}.`);
          updateGameUI();
          if (opts.onCancel) opts.onCancel();
          else if (onDone) onDone();
        },
      },
    ]
  );

  document.querySelectorAll('.bp-swap-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const removed = r.backpack[idx];
      if (!removed) return;
      if (opts.onSwapConfirmed && opts.onSwapConfirmed() === false) return;
      r.backpack.splice(idx, 1, incomingItem);
      sfx.equip();
      closeModal();
      setLog(`Substituiu ${removed.name} por ${incomingItem.name} na mochila!`);
      updateGameUI();
      if (onDone) onDone();
    });
  });
}

// Tenta guardar um item extra (pedra/pocao/pergaminho) na mochila; se estiver cheia, abre opcao de trocar!
function lootOrSwapItem(item, sourceLabel, afterCb = null) {
  const r = state.run;
  if (addToBackpack(r, item)) {
    updateGameUI();
    if (item.itemKind === 'crystal' || afterCb) {
      showItemReceivedModal(item, sourceLabel, afterCb);
    } else {
      showItemToast(item, sourceLabel);
    }
    return true;
  }
  sfx.itemAcquire(item.itemKind === 'crystal' ? 2 : 1);
  openBackpackFullSwapModal(item, `Encontrou ${item.name} (${sourceLabel})`, afterCb);
  return false;
}

// Cartao Unificado de Saque (consolida Equipamento + Item Extra + Recompensas / Bau do Chefe em UM unico modal!)
function offerEquipmentDrop(newItem, sourceLabel, afterCb = null, opts = {}) {
  const r = state.run;
  const curr = r.equipment[newItem.slot];
  const slotObj = EQUIP_SLOTS.find((s) => s.id === newItem.slot);
  const newRar = EQUIP_RARITIES[newItem.rarity || 0] || EQUIP_RARITIES[0];
  const newCosCls = isCosmicEquip(newItem) ? ' cosmic-aura-card' : '';
  const bagHasRoom = r.backpack.length < MAX_BACKPACK;

  const currRar = curr ? (EQUIP_RARITIES[curr.rarity || 0] || EQUIP_RARITIES[0]) : null;
  const currCosCls = curr && isCosmicEquip(curr) ? ' cosmic-aura-card' : '';
  const currHtml = curr
    ? `<div class="equip-slot-card${currCosCls}" style="border-color:${currRar.color}">
         <div class="equip-top-row">${itemIconImg(getEquipIconKey(curr))}<div>
           <span class="equip-slot-lbl">ATUAL (${slotObj.label})</span>
           <div class="equip-item-name" style="color:${currRar.color}">${curr.name}${curr.upgradeLvl ? ` +${curr.upgradeLvl}` : ''}</div>
         </div></div>
         <span class="equip-item-stats">${formatEquipStats(getItemScaledStats(curr))}</span>
         ${getEquipSetBadgeHtml(curr, r)}
         <span class="equip-slot-lbl">${getEquipTypeTagHtml(curr)}</span>
         ${curr.effectLabel ? `<span class="equip-slot-lbl">${curr.effectLabel}</span>` : ''}
       </div>`
    : `<div class="equip-slot-card"><span class="equip-slot-lbl">ATUAL (${slotObj.label})</span><span class="equip-item-name" style="color:#776c91">Slot Vazio</span></div>`;

  const showcaseIcon = getEquipIconKey(newItem);
  const newHtml = `
    <div class="equip-slot-card${newCosCls}" style="border-color:${newRar.color}">
      <div class="equip-top-row">
        <img class="item-icon" style="width:42px;height:42px;border-color:${newRar.color}" src="assets/items/${showcaseIcon}.png?v=136" alt="${newItem.name}" onerror="this.onerror=null;this.src='assets/items/item_armor.png'">
        <div>
          <span class="equip-slot-lbl">NOVO (${newRar.label} | ${getMaxEnchants(newItem)} enc.)</span>
          <div class="equip-item-name" style="color:${newRar.color}">${newItem.name}${newItem.upgradeLvl ? ` +${newItem.upgradeLvl}` : ''}</div>
        </div>
      </div>
      <span class="equip-item-stats">${formatEquipStats(getItemScaledStats(newItem))}</span>
      ${getEquipSetBadgeHtml(newItem, r)}
      <span class="equip-slot-lbl">${getEquipTypeTagHtml(newItem)}</span>
      ${newItem.effectLabel ? `<span class="equip-slot-lbl" style="color:#ffd085">${newItem.effectLabel}</span>` : ''}
    </div>`;

  const actions = [];
  if (Array.isArray(opts.topActions)) {
    opts.topActions.forEach((act) => actions.push(act));
  }
  actions.push(
    {
      label: 'Equipar',
      cls: 'btn-gold',
      onClick: () => {
        r.equipment[newItem.slot] = newItem;
        syncHeroCaps(r);
        sfx.equip();
        const hpPt = getHeroPoint();
        vfx.spawnEffect('coin_burst', hpPt.x, hpPt.y, hpPt.x, hpPt.y);
        playHeroAnim('cast', 20);
        closeModal();
        if (curr) {
          const oldAsBag = { ...curr, itemKind: 'equip' };
          if (addToBackpack(r, oldAsBag)) {
            setLog(`Equipou ${newItem.name} (${slotObj.label})! ${curr.name} foi guardado na mochila.`);
            updateGameUI();
            if (afterCb) afterCb();
          } else {
            setLog(`Equipou ${newItem.name}! Escolha o que fazer com ${curr.name}.`);
            updateGameUI();
            openBackpackFullSwapModal(oldAsBag, `Trocou equipamento por ${newItem.name}`, afterCb);
          }
        } else {
          setLog(`Equipou ${newItem.name} (${slotObj.label})!`);
          updateGameUI();
          if (afterCb) afterCb();
        }
      },
    },
    {
      label: bagHasRoom
        ? `Guardar na Mochila (${r.backpack.length}/${MAX_BACKPACK})`
        : 'Guardar na Mochila (10/10: Trocar)',
      cls: 'btn-primary',
      onClick: () => {
        const asBag = { ...newItem, itemKind: 'equip' };
        if (addToBackpack(r, asBag)) {
          sfx.click();
          closeModal();
          setLog(`${newItem.name} guardado na mochila (${r.backpack.length}/${MAX_BACKPACK}).`);
          updateGameUI();
          if (afterCb) afterCb();
        } else {
          sfx.click();
          openBackpackFullSwapModal(asBag, `Guardar ${newItem.name} (${sourceLabel})`, afterCb);
        }
      },
    },
    {
      label: 'Descartar',
      cls: 'btn-secondary',
      onClick: () => {
        sfx.click();
        closeModal();
        setLog(`Voce descartou ${newItem.name}.`);
        updateGameUI();
        if (afterCb) afterCb();
      },
    }
  );

  const tierSnd = isCosmicEquip(newItem) ? 4 : (newItem.rarity || 0);
  sfx.itemAcquire(tierSnd);
  const hPtDrop = getHeroPoint();
  vfx.spawnEffect(tierSnd >= 2 ? 'holy' : 'coin_burst', hPtDrop.x, hPtDrop.y, hPtDrop.x, hPtDrop.y);

  const summaryBanner = opts.rewardSummary
    ? `<div class="unified-loot-pill">${opts.rewardSummary}</div>`
    : '';
  let extraStrip = '';
  if (opts.extraItem) {
    const ex = opts.extraItem;
    const exIcon = ex.itemKind === 'equip' ? getEquipIconKey(ex) : (ex.icon || 'item_backpack');
    const exCol = ex.itemKind === 'crystal' ? '#c77dff' : '#66e693';
    const exStatus = opts.extraAdded
      ? 'ja guardado na mochila!'
      : 'mochila 10/10 (escolher troca ao confirmar)';
    extraStrip = `
      <div class="unified-extra-strip" style="border-color:${exCol}">
        ${itemIconImg(exIcon)}
        <div style="min-width:0;flex:1">
          <strong style="font-size:11px;color:${exCol}">+ ${ex.name}</strong>
          <div style="font-size:10px;color:#d6def2">${ex.desc || ''} (${exStatus})</div>
        </div>
      </div>
    `;
  }
  const deltaPills = [];
  const oldSt = curr ? getItemScaledStats(curr) : {};
  const newSt = getItemScaledStats(newItem) || {};
  const statMeta = [
    ['atk', 'ATQ', false], ['mag', 'MAG', false], ['def', 'DEF', false], ['mdef', 'DEFM', false],
    ['maxHp', 'HP', false], ['maxMp', 'MP', false], ['startShield', 'ESC', false],
    ['crit', 'CRIT', true], ['dodge', 'ESQ', true], ['lifesteal', 'VAMP', true],
  ];
  for (const [sk, lbl, isPct] of statMeta) {
    const diff = (newSt[sk] || 0) - (oldSt[sk] || 0);
    if (Math.abs(diff) < (isPct ? 0.005 : 1)) continue;
    const sign = diff > 0 ? '+' : '';
    const valTxt = isPct ? `${sign}${Math.round(diff * 100)}%` : `${sign}${Math.round(diff)}`;
    deltaPills.push(`<span class="delta-pill ${diff > 0 ? 'pos' : 'neg'}">${valTxt} ${lbl}</span>`);
  }
  if (curr && curr.setId && curr.setId !== newItem.setId && ARMOR_SETS[curr.setId]) {
    const curSets = getActiveArmorSets(r.equipment);
    const prevCnt = curSets[curr.setId] || 0;
    if (prevCnt >= 2) {
      deltaPills.push(`<span class="delta-pill neg">Set ${ARMOR_SETS[curr.setId].name}: ${prevCnt}p p/ ${prevCnt - 1}p</span>`);
    }
  }
  if (newItem.setId && (!curr || curr.setId !== newItem.setId) && ARMOR_SETS[newItem.setId]) {
    const curSets = getActiveArmorSets(r.equipment);
    const nextCnt = (curSets[newItem.setId] || 0) + 1;
    if (nextCnt >= 2) {
      deltaPills.push(`<span class="delta-pill pos">Ativa Set ${ARMOR_SETS[newItem.setId].name} (${nextCnt}p)!</span>`);
    }
  }
  if (deltaPills.length === 0) {
    deltaPills.push('<span class="delta-pill neu">Mesmos atributos base</span>');
  }
  const deltaBoxHtml = `<div class="equip-delta-box"><span class="equip-delta-title">Impacto ao Equipar</span><div class="equip-delta-pills">${deltaPills.join('')}</div></div>`;
  const titleTxt = opts.modalTitle || `Saque: ${sourceLabel}`;
  openModal(titleTxt, `${summaryBanner}${extraStrip}<div class="equip-compare">${currHtml}${newHtml}</div>${deltaBoxHtml}`, actions);
}

// ==========================================
// EXPLORACAO DO MAPA ESTILO ISAAC
// ==========================================
function moveDir(dirKey) {
  const r = state.run;
  if (!r || r.mode !== 'explore') return;
  const next = getAdjacentRoom(r.maze, dirKey);
  if (!next) return;
  enterRoom(next);
}

function enterRoom(room, { isTeleport = false } = {}) {
  const r = state.run;
  if (isTeleport) {
    sfx.portal();
    vfx.flash('#9c4ce8', 0.22);
  } else {
    sfx.step();
  }
  hideTooltip();
  if (r.maze.currentKey && r.maze.currentKey !== room.key) {
    r.lastRoomKey = r.maze.currentKey;
  }
  r.maze.currentKey = room.key;
  revealNeighbors(r.maze.rooms, room);

  if (!isTeleport) {
    const mpGain = 1 + (r.bonus.roomMp || 0);
    r.mp = Math.min(r.maxMp, r.mp + mpGain);
  }
  r.shield = 0;

  if (room.cleared) {
    r.mode = 'explore';
    r.enemies = [];
    r.isBoss = false;
    r.entitySprite = room.type === ROOM_TYPES.BOSS ? 'portal' : (room.isBossAntechamber ? 'campfire' : (room.type === ROOM_TYPES.TREASURE ? 'chest' : null));
    if (room.type === ROOM_TYPES.BOSS) openPortalEvent();
    else if (room.type === ROOM_TYPES.BLACKSMITH) triggerBlacksmithEvent(room);
    else if (room.type === ROOM_TYPES.MERCHANT) triggerMerchantEvent(room);
    else if (room.type === ROOM_TYPES.RESPEC) triggerRespecEvent(room);
    else if (room.isBossAntechamber) {
      const dirNames = { N: 'Norte (▲)', S: 'Sul (▼)', E: 'Leste (▶)', W: 'Oeste (◀)' };
      setLog(`${isTeleport ? 'Teleportou para a ' : ''}Antecamara do Chefe: porta rubra ao ${dirNames[room.bossDir] || 'lado'}.`);
      updateGameUI();
    } else {
      setLog(isTeleport
        ? `Teleportou para ${ROOM_META[room.type].label} (${room.x + 1},${room.y + 1}).`
        : `Sala de ${ROOM_META[room.type].label} ja explorada.`);
      updateGameUI();
    }
    return;
  }

  // Seguranca extra no Andar 1: nunca permite que o 1o monstro enfrentado na run seja um Elite
  if (r.floor === 1 && !r.firstCombatDone && room.type === ROOM_TYPES.ELITE) {
    const swapTarget = [...r.maze.rooms.values()].find(
      (cand) => cand.key !== room.key && !cand.visited && !cand.cleared && cand.type === ROOM_TYPES.COMBAT && cand.dist >= 2
    ) || [...r.maze.rooms.values()].find(
      (cand) => cand.key !== room.key && !cand.visited && !cand.cleared && cand.type === ROOM_TYPES.COMBAT
    );
    room.type = ROOM_TYPES.COMBAT;
    if (swapTarget) swapTarget.type = ROOM_TYPES.ELITE;
  }

  const hPtRoom = getHeroPoint();
  switch (room.type) {
    case ROOM_TYPES.COMBAT: startCombat(room, 'normal'); break;
    case ROOM_TYPES.ELITE: startCombat(room, 'elite'); break;
    case ROOM_TYPES.DISTORTION: startCombat(room, 'distortion'); break;
    case ROOM_TYPES.BOSS: startCombat(room, 'boss'); break;
    case ROOM_TYPES.BLACKSMITH: sfx.upgrade(); vfx.spawnEffect('coin_burst', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerBlacksmithEvent(room); break;
    case ROOM_TYPES.ENCHANTER: room.cleared = true; setLog('Sala vazia.'); updateGameUI(); break;
    case ROOM_TYPES.TRAP: sfx.trapSpring(); vfx.addTrauma(0.22); triggerTrapEvent(room); break;
    case ROOM_TYPES.TREASURE: sfx.treasure(); vfx.spawnEffect('coin_burst', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerTreasureEvent(room); break;
    case ROOM_TYPES.RIDDLE: sfx.magic(); vfx.spawnEffect('prismatic', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerRiddleEvent(room); break;
    case ROOM_TYPES.REST: sfx.heal(); vfx.spawnEffect('heal', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerRestEvent(room); break;
    case ROOM_TYPES.ALTAR: sfx.playSkillSound('altar_enter', 'skull'); vfx.spawnEffect('shadow_combo', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerAltarEvent(room); break;
    case ROOM_TYPES.MERCHANT: sfx.treasure(); vfx.spawnEffect('coin_burst', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerMerchantEvent(room); break;
    case ROOM_TYPES.FOUNTAIN: sfx.mana(); vfx.spawnEffect('mana', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerFountainEvent(room); break;
    case ROOM_TYPES.RESPEC: sfx.portal(); vfx.spawnEffect('prismatic', hPtRoom.x, hPtRoom.y, hPtRoom.x, hPtRoom.y); triggerRespecEvent(room); break;
    default: room.cleared = true; updateGameUI();
  }
}

// ==========================================
// COMBATE EM GRUPO (1 A 3 INIMIGOS) + 2 EVOCACOES C/ BARRA DE VIDA + FISICO vs MAGICO + BOSS FASE 2
// ==========================================
function getEnemyMoveStyle(e, type) {
  if (type === 'drain_mp') return 'magic';
  if (e.atkStyle === 'magic') return 'magic';
  if (e.atkStyle === 'hybrid') return (e.turnCount % 2 === 1 || type === 'debuff' || type === 'regen_blast') ? 'magic' : 'physical';
  return 'physical';
}

// Helpers matematicos Bulbapedia para Status Proporcionais (1/16, 1/12, N/16 progressivo), STAB e Estimativa Inimiga
function calcEnemyDotTick(e, kind, r, nextBleedStage = null) {
  if (!e || !r) return 0;
  const fl = r.floor || 1;
  const mHp = Math.max(20, e.maxHp || 40);
  if (kind === 'burn') {
    const raw = Math.max(4, Math.round(mHp / 16));
    const capped = e.isBoss ? Math.min(raw, Math.round(16 + fl * 5.5)) : raw;
    return Math.max(3, Math.round(capped * (1 + (r.passives.burnPower || 0))));
  }
  if (kind === 'poison') {
    const raw = Math.max(4, Math.round(mHp / 12));
    const capped = e.isBoss ? Math.min(raw, Math.round(20 + fl * 6.5)) : raw;
    return Math.max(3, Math.round(capped * (1 + (r.passives.poisonPower || 0))));
  }
  if (kind === 'bleed') {
    const stg = nextBleedStage !== null ? nextBleedStage : Math.min(3, (e.bleedTicks || 0) + 1);
    const raw = Math.max(4, Math.round((mHp * stg) / 16));
    const capped = e.isBoss ? Math.min(raw, Math.round((14 + fl * 5) * stg)) : raw;
    return Math.max(4, Math.round(capped * (1 + (r.passives.bleedPower || 0))));
  }
  if (kind === 'acid') {
    const raw = Math.max(3, Math.round(mHp / 20));
    const capped = e.isBoss ? Math.min(raw, Math.round(14 + fl * 4.5)) : raw;
    return Math.max(2, Math.round(capped * (1 + (r.passives.poisonPower || 0) * 0.5)));
  }
  return 0;
}

function calcHeroDotTick(r, kind, nextBleedStage = null) {
  if (!r) return 0;
  const eff = getEffectiveStats(r);
  const mHp = Math.max(40, eff.maxHp || r.maxHp || 80);
  let val = 0;
  if (kind === 'burn') val = Math.max(3, Math.round(mHp / 16));
  else if (kind === 'poison') val = Math.max(4, Math.round(mHp / 13));
  else if (kind === 'bleed') {
    const stg = nextBleedStage !== null ? nextBleedStage : Math.min(3, (r.heroBleedTicks || 0) + 1);
    val = Math.max(4, Math.round((mHp * stg) / 20));
  }
  if (val > 0) {
    const defMit = 28 / (28 + ((eff.def || 0) + (eff.mdef || 0)) * 0.55);
    const redMit = 1 - Math.min(0.45, (eff.dmgReduction || 0) * 0.75);
    val = Math.max(2, Math.round(val * defMit * redMit));
    if (r.flags && r.flags.has('bz_undying_rage')) {
      val = Math.max(1, Math.round(val * 0.50));
    }
  }
  return val;
}

function getHeroStabMult(atkType, eff) {
  const norm = normalizeType(atkType);
  if (!norm || norm === 'neutral' || !eff || !Array.isArray(eff.playerTypes)) return 1.0;
  const matchCount = eff.playerTypes.filter((t) => normalizeType(t) === norm).length;
  if (matchCount >= 2) return 1.18;
  if (matchCount === 1) return 1.12;
  return 1.0;
}

function getEnemyMoveStatusMult(e, style) {
  if (!e) return 1.0;
  let m = 1.0;
  // Bulbapedia Burn (reduz dano Fisico) + Frostbite/Chill (reduz dano Magico)
  if ((e.burn || 0) > 0 && style === 'physical') m *= 0.78;
  if ((e.chill || 0) > 0) m *= (style === 'magic' ? 0.78 : 0.88);
  return m;
}

function estimateEnemyMoveVsHero(e, power, style) {
  const r = state.run;
  const eLv = 10 + (e.level || getFloorExpectedLevel(r ? r.floor : 1));
  const rawOff = style === 'magic' ? (e.mag ?? e.atk) : e.atk;
  const stab = (e.attackType && normalizeType(e.attackType) !== 'neutral' && (e.types || []).includes(normalizeType(e.attackType))) ? 1.08 : 1.0;
  const statusMult = getEnemyMoveStatusMult(e, style);
  let heroDef = 3;
  let tmMult = 1.0;
  if (r && r.cls) {
    const eff = getEffectiveStats(r);
    heroDef = style === 'magic' ? eff.mdef : eff.def;
    tmMult = getEffectiveTypeMatch(e.attackType, eff.playerTypes).mult;
  }
  return calcBulbapediaDamage({
    attackerLevel: eLv,
    power,
    atkStat: rawOff,
    defStat: heroDef,
    stabMult: stab,
    typeMult: tmMult,
    statusAtkMult: statusMult,
    otherMult: getCombatOvertimeMult(r),
    randomMult: 0.925,
  });
}

function computeEnemyIntent(e) {
  const atkTypeInfo = COMBAT_TYPES[normalizeType(e.attackType)] || COMBAT_TYPES.neutral;
  const tShort = atkTypeInfo.id !== 'neutral' ? `[${atkTypeInfo.short}] ` : '';
  const curRound = (state.run && state.run.combatRound) || 1;
  if (!e.canHeal && e.chargeStage > 0) e.chargeStage = 0;

  // Ciclo de carga de 2 turnos exclusivo dos Chefes mais frageis com magia vital/sagrada!
  if (e.canHeal && e.chargeStage === 1) {
    return { type: 'charge_2', style: 'magic', label: 'CARREGANDO 2/2! (CUIDADO)', cls: 'buff', dmg: 0 };
  }
  if (e.canHeal && e.chargeStage === 2) {
    const style = e.atkStyle === 'physical' ? 'physical' : 'magic';
    const power = 92;
    const val = estimateEnemyMoveVsHero(e, power, style);
    const curFl = state.run ? state.run.floor : 6;
    const healPct = curFl <= 5 ? 0.07 : (e.phase >= 2 ? 0.08 : 0.10);
    const stTag = style === 'magic' ? 'MAG' : 'FIS';
    return { type: 'regen_blast', style, power, acc: 0.95, label: `[${stTag}] ${tShort}EXPLOSAO+CURA (~${val})`, cls: '', dmg: val, healPct };
  }

  const pattern = e.pattern || ['attack', 'heavy', 'defend'];
  let type = pattern[e.turnCount % pattern.length];
  if (type === 'summon_minion') {
    const livingCnt = state.run && state.run.enemies ? state.run.enemies.filter((x) => x && x.hp > 0).length : 1;
    const capReached = (e.summonsUsed || 0) >= (e.maxSummons ?? 3);
    if (livingCnt >= 3 || capReached || curRound >= 30) type = 'attack';
  }
  if (type === 'charge_1') {
    const canStartHeal = Boolean(e.canHeal)
      && curRound < 30
      && e.hp <= Math.round(e.maxHp * 0.72)
      && (e.healsUsed || 0) < (e.maxHeals || 0)
      && (e.turnCount - (e.lastHealTurn ?? -99)) >= 8;
    if (!canStartHeal) {
      type = e.atkStyle === 'magic' ? (e.trait ? 'debuff' : 'attack') : 'attack';
    }
  }
  if (type === 'defend' && curRound >= 30) {
    type = 'attack';
  }

  const style = getEnemyMoveStyle(e, type);
  const stTag = style === 'magic' ? 'MAG' : 'FIS';

  if (type === 'charge_1') {
    return { type: 'charge_1', style: 'magic', power: 0, acc: 1.0, label: 'CARREGANDO 1/2 (+ESC)', cls: 'buff', dmg: 0, shield: Math.round(6 + e.def * 0.85) };
  }
  if (type === 'summon_minion') {
    return { type: 'summon_minion', style: 'magic', power: 0, acc: 1.0, label: 'INVOCAR LACAIO!', cls: 'buff', dmg: 0 };
  }
  if (type === 'drain_mp') {
    const power = 50;
    const val = estimateEnemyMoveVsHero(e, power, 'magic');
    const mpDrain = Math.min(18, 7 + Math.round((state.run ? state.run.floor : 1) * 1.1));
    return { type: 'drain_mp', style: 'magic', power, acc: 1.0, label: `[MAG] SIFAO (~${val} / -${mpDrain}MP)`, cls: 'buff', dmg: val, mpDrain };
  }
  if (type === 'heavy') {
    const power = 89;
    const val = estimateEnemyMoveVsHero(e, power, style);
    return { type, style, power, acc: 0.93, label: `[${stTag}] ${tShort}PESADO (~${val})`, cls: '', dmg: val };
  }
  if (type === 'multi') {
    const power = 38;
    const per = estimateEnemyMoveVsHero(e, power, style);
    return { type, style, power, acc: 0.96, label: `[${stTag}] ${tShort}DUPLO (~${per}x2)`, cls: '', dmg: per, hits: 2 };
  }
  if (type === 'defend') {
    const power = 45;
    const sh = Math.round(8 + Math.max(e.def, e.mdef ?? e.def) * 1.8);
    const val = estimateEnemyMoveVsHero(e, power, style);
    return { type, style, power, acc: 1.0, label: `[${stTag}] ${tShort}ESC+${sh} / Atq(~${val})`, cls: 'def', dmg: val, shield: sh };
  }
  if (type === 'debuff') {
    const power = 56;
    const val = estimateEnemyMoveVsHero(e, power, style);
    const tName = { poison: 'Veneno', burn: 'Queima', bleed: 'Sangra', chill: 'Gelo' }[e.trait] || 'Penal.';
    return { type, style, power, acc: 0.96, label: `[${stTag}] ${tShort}${tName} (~${val})`, cls: 'buff', dmg: val };
  }
  if (type === 'fury') {
    if ((e.furyCount || 0) >= 3) {
      const power = 63;
      const val = estimateEnemyMoveVsHero(e, power, style);
      return { type: 'attack', style, power, acc: 1.0, label: `[${stTag}] ${tShort}Ataque (~${val})`, cls: '', dmg: val };
    }
    const gain = Math.max(2, Math.round(Math.max(e.atk, e.mag ?? e.atk) * 0.16));
    return { type, style, power: 0, acc: 1.0, label: `FURIA (+${gain} ATQ/MAG)`, cls: 'buff', atkGain: gain };
  }
  const power = 63;
  const val = estimateEnemyMoveVsHero(e, power, style);
  return { type: 'attack', style, power, acc: 1.0, label: `[${stTag}] ${tShort}Ataque (~${val})`, cls: '', dmg: val };
}

function makeEnemyInstance(base, floor, tier, groupCount) {
  // Curva V1.0.0 calibrada sob a Matematica da Bulbapedia: Andares 1 a 10 equilibrados; pos-Andar 10 aceleracao exponencial
  // (~1% vitoria no Andar 30 mesmo com build maxima Nv.7 Reliquias + Lendario +3, e 0% apos Andar 30!)
  const fMod = (state.run && state.run.floorMod) || FLOOR_MODIFIERS[0];
  const over10 = Math.max(0, floor - 10);
  const over30 = Math.max(0, floor - 30);
  const earlyQuad = Math.min(7, Math.max(0, floor - 3));
  const capped10 = Math.min(20, over10);
  const lateHpMult = (capped10 > 0 ? Math.pow(1.106, capped10) : 1.0) * (over30 > 0 ? Math.pow(1.18, over30) : 1.0);
  const lateAtkMult = (capped10 > 0 ? Math.pow(1.091, capped10) : 1.0) * (over30 > 0 ? Math.pow(1.18, over30) : 1.0);
  const lateDefAdd = (capped10 > 0 ? Math.round(capped10 * 1.92) : 0) + (over30 > 0 ? over30 * 5 : 0);

  const hpScale = (0.94 + (floor - 1) * 0.33 + earlyQuad * earlyQuad * 0.045) * lateHpMult;
  const atkScale = (0.90 + (floor - 1) * 0.24 + earlyQuad * earlyQuad * 0.028) * lateAtkMult;
  // Recompensas concentradas para andares enxutos e densos de 8 a 13 salas (mesma curva de nivel e ouro sem grind!)
  const xpScale = (0.92 + (floor - 1) * 0.14 + Math.max(0, floor - 10) * 0.03) * 1.65;
  const goldScale = (0.44 + Math.pow(Math.max(0, floor - 1), 0.62) * 0.12) * 1.52;

  const hpGrp = groupCount === 1 ? 1.0 : (groupCount === 2 ? 0.70 : 0.54);
  const atkGrp = groupCount === 1 ? 1.0 : (groupCount === 2 ? 0.70 : 0.56);
  const rewardGrp = groupCount === 1 ? 1.0 : (groupCount === 2 ? 0.64 : 0.46);

  const isBoss = tier === 'boss' || tier === 'secret_boss';
  const isSecretBoss = tier === 'secret_boss';
  const isElite = tier === 'elite';
  const isRare = tier === 'rare' || tier === 'distortion' || isSecretBoss;
  const visualVariant = (isBoss || isRare) ? 0 : Math.floor(Math.random() * 4);
  const variantTitles = ['', ' Vet.', ' Blind.', ' Somb.'];
  const displayName = tier === 'normal' && visualVariant > 0 ? `${base.name}${variantTitles[visualVariant]}` : base.name;

  const rngHp = (0.92 + Math.random() * 0.16) * (fMod.enemyHp || 1);
  const rngAtk = (0.92 + Math.random() * 0.16) * (fMod.enemyAtk || 1);
  const varHpMult = tier === 'normal' && visualVariant === 2 ? 1.12 : (tier === 'normal' && visualVariant === 3 ? 0.92 : 1.0);
  const varAtkMult = tier === 'normal' && visualVariant === 1 ? 1.08 : (tier === 'normal' && visualVariant === 3 ? 1.10 : 1.0);
  const varDefAdd = (tier === 'normal' && visualVariant === 2 ? 2 : 0) + (fMod.enemyDefAdd || 0) + lateDefAdd;

  // Normaliza os 6 Bosses do Bloco 1 (Andares 1..4) para que qualquer um sorteado no Andar 1..4 tenha dificuldade justa!
  const isEarlyBlockBoss = isBoss && !isSecretBoss && floor >= 1 && floor <= 4;
  const earlyBossHp = isEarlyBlockBoss ? [0.55, 0.72, 0.88, 1.00][floor - 1] : 1.0;
  const earlyBossAtk = isEarlyBlockBoss ? [0.64, 0.78, 0.90, 1.00][floor - 1] : 1.0;
  const earlyBossDef = isEarlyBlockBoss ? [0.58, 0.74, 0.88, 0.96][floor - 1] : 1.0;

  const hpVal = Math.max(18, Math.round(base.hp * hpScale * hpGrp * rngHp * varHpMult * earlyBossHp));
  const atkVal = Math.max(5, Math.round(base.atk * atkScale * atkGrp * rngAtk * varAtkMult * earlyBossAtk));
  const magVal = Math.max(5, Math.round((base.mag ?? base.atk) * atkScale * atkGrp * rngAtk * varAtkMult * earlyBossAtk));
  const defScale = 1 + (floor - 1) * 0.17;
  const defVal = Math.round(base.def * defScale * earlyBossDef) + varDefAdd;
  const mdefVal = Math.round((base.mdef ?? base.def) * defScale * earlyBossDef) + varDefAdd;

  const inst = {
    name: displayName,
    level: getFloorExpectedLevel(floor, tier),
    sprite: base.sprite,
    phase2Sprite: base.phase2Sprite || base.sprite,
    hasPhase2: Boolean(base.hasPhase2 || (isBoss && floor % 5 === 0)),
    phase: 1,
    minionPool: base.minionPool || null,
    types: base.types ? [...base.types] : ['neutral'],
    attackType: base.attackType || (base.types && base.types[0]) || 'neutral',
    atkStyle: base.atkStyle || 'physical',
    visualVariant,
    isElite,
    isBoss,
    isRare,
    isSecretBoss,
    rareTag: base.secretTag || base.rareTag || (isRare ? 'RARO' : null),
    evil: Boolean(base.evil || (base.types && base.types.includes('cursed'))),
    trait: base.trait || null,
    pattern: base.pattern || ['attack', 'heavy', 'defend'],
    hp: hpVal,
    maxHp: hpVal,
    basePhase1MaxHp: hpVal,
    canHeal: Boolean(isBoss && base.canHeal),
    healsUsed: 0,
    maxHeals: (isBoss && base.canHeal) ? (floor <= 9 ? 1 : 2) : 0,
    lastHealTurn: -99,
    atk: atkVal,
    mag: magVal,
    def: defVal,
    mdef: mdefVal,
    shield: 0,
    furyStacks: 0,
    furyCount: 0,
    bossScaleStacks: 0,
    chargeStage: 0,
    summonsUsed: 0,
    maxSummons: isBoss ? (floor <= 2 ? 2 : 3) : 99,
    xp: Math.round((isBoss ? 88 : base.xp) * xpScale * rewardGrp * (fMod.xpMult || 1)),
    gold: Math.round((isBoss ? 48 : base.gold) * goldScale * rewardGrp * (fMod.goldMult || 1)),
    souls: isBoss
      ? Math.max(2, Math.round(getFloorSoulCap(floor) * 0.42))
      : (isElite ? Math.max(1, Math.round(getFloorSoulCap(floor) * 0.22)) : Math.max(1, Math.round(getFloorSoulCap(floor) * 0.10))),
    special: base.special || 'Golpe Mortal',
    turnCount: isBoss ? 0 : Math.floor(Math.random() * 2),
    poison: 0, burn: 0, bleed: 0, bleedTicks: 0, chill: 0, acid: 0, stun: 0, stunImmune: 0,
    intent: null,
  };
  inst.intent = computeEnemyIntent(inst);
  return inst;
}

function startCombat(room, tier) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  r.mode = 'combat';
  r.pkmnSubmenu = 'moves';
  activeSkillFilter = 'all';
  hoveredPreviewSkillId = null;
  r.isBoss = tier === 'boss';
  r.isAmbush = tier === 'ambush';
  r.isDistorted = tier === 'distortion';
  r.isRareEncounter = tier === 'distortion';
  r.isSecretBoss = false;
  r.turnLock = false;
  r.usedItemThisTurn = false;
  r.combatRound = 1;
  r.shield = eff.startShield;
  r.combatArmorBonus = 0;
  r.guardDmgReduction = 0;
  r.evadeBonusTurn = 0;
  combatSeq += 1;
  r.illusions = eff.startIllusions;
  r.summons = [];
  state.summonAnims = [makeAnimState(), makeAnimState()];
  r.beastTurns = 0;
  r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
  r.dodgeFury = 0;
  r.evasiveTurn = 0;
  r.nextCritGuaranteed = false;
  r.magicCastCount = 0;
  r.skillCds = {};
  r.turnMpFlags = { crit: false, combo: false, illus: false };
  r.barbRageStacks = 0;
  r.exposedTurns = 0;
  r.retaliateMult = 0;
  r.undyingUsed = false;
  r.martyrUsed = false;
  r.undyingVampTurns = 0;
  if (r.flags.has('wd_start_pack')) { summonCustomCreature('wolf'); summonCustomCreature('cat'); }
  else if (r.flags.has('hunter_start_wolf')) summonCustomCreature('wolf');
  if (r.flags.has('mech_start_bot')) summonCustomCreature('steam_bot');
  if (r.flags.has('mech_start_medbot')) summonCustomCreature('med_bot');
  if (r.flags.has('wl_start_imp')) summonCustomCreature('imp');
  if (r.flags.has('sg_start_spirit')) summonCustomCreature('spirit');
  if (r.flags.has('nc_start_army')) { summonCustomCreature('skeleton'); summonCustomCreature('zombie'); }
  if (r.flags.has('ev_start_occult')) {
    const occ = [['cursed', 'fire'], ['holy', 'lightning'], ['poison', 'water']][Math.floor(Math.random() * 3)];
    summonElementalFor(occ[0], false, occ[1]);
  }
  if (r.flags.has('tot_start_animal')) summonCustomCreature('totem_animal');
  if (r.flags.has('tot_start_war')) summonCustomCreature('totem_war');

  const curBiome = getTheme(r.floor).biomeKey;
  const runExtraSet = new Set(r.runExtraSprites || []);
  const activeExp = EXPANSION_MONSTERS.filter((m) => m.minFloor <= r.floor && (runExtraSet.size === 0 || runExtraSet.has(m.sprite) || (m.biomes && m.biomes.includes(curBiome))));
  const basePool = MONSTERS.filter((m) => m.minFloor <= r.floor);
  const weightedPool = [];
  basePool.forEach((m) => weightedPool.push(m));
  activeExp.forEach((m) => {
    weightedPool.push(m);
    if (m.biomes && m.biomes.includes(curBiome)) {
      weightedPool.push(m, m); // 3x afinidade com o bioma atual!
    }
  });
  const pickNormal = () => weightedPool[Math.floor(Math.random() * weightedPool.length)] || basePool[0];
  const pickRareFromPool = () => {
    const seen = new Set(r.seenRareSprites || []);
    let rPool = RARE_ENCOUNTERS.filter((m) => m.minFloor <= r.floor && !seen.has(m.sprite));
    if (rPool.length === 0) rPool = RARE_ENCOUNTERS.filter((m) => m.minFloor <= r.floor);
    if (rPool.length === 0) rPool = RARE_ENCOUNTERS;
    const chosen = rPool[Math.floor(Math.random() * rPool.length)];
    r.seenRareSprites = [...(r.seenRareSprites || []), chosen.sprite];
    return chosen;
  };
  const enemies = [];

  if (tier === 'boss') {
    let bossBase = null;
    let bossTier = 'boss';
    if (r.floor > 30 || r.infiniteMode) {
      // Modo Infinito (Andar 31+): chefe 100% randomizado entre TODOS os 42 chefes + 7 chefes secretos!
      const allBossPool = [...BOSSES, ...SECRET_BOSSES];
      bossBase = { ...allBossPool[Math.floor(Math.random() * allBossPool.length)] };
      if (!bossBase.hasPhase2 && Math.random() < 0.50) bossBase.hasPhase2 = true;
      if (bossBase.secretTag) {
        bossTier = 'secret_boss';
        r.isSecretBoss = true;
        r.isDistorted = true;
      }
    } else if (r.floor % 5 === 0 && MILESTONE_BOSSES[r.floor]) {
      // Andares multiplos de 5 (5, 10, 15, 20, 25, 30): Chefes Fixos de Marco com Fase 2!
      bossBase = MILESTONE_BOSSES[r.floor];
    } else {
      // Blocos intermediarios (1..4, 6..9, 11..14, 16..19, 21..24, 26..29):
      // 6 opcoes de Boss por bloco, sem nunca repetir o mesmo Boss dentro do mesmo bloco!
      const bIdx = Math.min(5, Math.max(0, Math.floor((r.floor - 1) / 5)));
      const blockPool = BOSS_BLOCKS[bIdx] || BOSS_BLOCKS[0];
      r.usedBlockBossSprites = r.usedBlockBossSprites || {};
      const usedInBlock = Array.isArray(r.usedBlockBossSprites[bIdx]) ? r.usedBlockBossSprites[bIdx] : [];
      if (!r.blockBossSchedule) r.blockBossSchedule = buildSemiScriptedBossSchedule();
      const schedSprite = r.blockBossSchedule[r.floor];
      let candidate = blockPool.find((b) => b.sprite === schedSprite && !usedInBlock.includes(b.sprite));
      if (!candidate) {
        const avail = blockPool.filter((b) => !usedInBlock.includes(b.sprite));
        const src = avail.length > 0 ? avail : blockPool;
        candidate = src[Math.floor(Math.random() * src.length)];
      }
      bossBase = candidate;
      r.usedBlockBossSprites[bIdx] = [...usedInBlock, candidate.sprite];

      // Chefes Secretos ocultos (Andar 6 a 29, nao multiplos de 5) quando o jogador explora Salas Distorcidas/Raros
      if (r.floor >= 6 && ((r.distortionsCleared || 0) > 0 || (r.rareDefeatedCount || 0) > 0 || r.cls.isPeasant)) {
        const seenSec = new Set(r.seenSecretBosses || []);
        const secPool = SECRET_BOSSES.filter((b) => b.minFloor <= r.floor && !seenSec.has(b.sprite));
        if (secPool.length > 0) {
          const secChance = Math.min(0.58, (r.distortionsCleared || 0) * 0.20 + (r.rareDefeatedCount || 0) * 0.12 + (r.cls.isPeasant ? 0.20 : 0));
          if (Math.random() < secChance) {
            const boosted = r.cls.isPeasant ? secPool.filter((b) => b.peasantBoost) : [];
            bossBase = (boosted.length && Math.random() < 0.6)
              ? boosted[Math.floor(Math.random() * boosted.length)]
              : secPool[Math.floor(Math.random() * secPool.length)];
            bossTier = 'secret_boss';
            r.isSecretBoss = true;
            r.isDistorted = true;
            r.seenSecretBosses = [...(r.seenSecretBosses || []), bossBase.sprite];
          }
        }
      }
    }
    if (r.floor >= 3) {
      // Boss acompanhado de 1 lacaio inicial a partir do Andar 3 (Andares 1 e 2 comecam solo e invocam no max 3!)
      enemies.push(makeEnemyInstance(bossBase, r.floor, bossTier, 1));
      const minion = makeEnemyInstance(pickNormal(), r.floor, 'normal', 2);
      enemies.push(minion);
    } else {
      enemies.push(makeEnemyInstance(bossBase, r.floor, bossTier, 1));
    }
  } else if (tier === 'distortion') {
    // Sala Distorcida (Andares 6+): 1 ou 2 criaturas anomalas/raras das fendas dimensionais!
    const distCount = (r.floor >= 10 && Math.random() < 0.45) ? 2 : 1;
    for (let i = 0; i < distCount; i++) {
      enemies.push(makeEnemyInstance(pickRareFromPool(), r.floor, 'distortion', distCount));
    }
  } else if (tier === 'elite') {
    const ePool = ELITES.filter((m) => m.minFloor <= r.floor);
    const biomeElites = ePool.filter((m) => m.biomes && m.biomes.includes(curBiome));
    const chosenPool = (biomeElites.length > 0 && Math.random() < 0.65) ? biomeElites : ePool;
    const eBase = chosenPool[Math.floor(Math.random() * chosenPool.length)] || ELITES[0];
    if (r.floor >= 2) {
      enemies.push(makeEnemyInstance(eBase, r.floor, 'elite', 1));
      enemies.push(makeEnemyInstance(pickNormal(), r.floor, 'normal', 2));
    } else {
      enemies.push(makeEnemyInstance(eBase, r.floor, 'elite', 1));
    }
  } else if (tier === 'ambush') {
    const escalated = (r.floorLongRests || 0) >= 2;
    const count = escalated && r.floor >= 2 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const amb = makeEnemyInstance(pickNormal(), r.floor, 'normal', count);
      amb.xp = 0;
      amb.gold = 0;
      amb.souls = 0;
      if (escalated) {
        const bonusAtk = Math.max(2, Math.round(amb.atk * (r.floor === 1 ? 0.25 : 0.20)));
        amb.atk += bonusAtk;
        amb.furyStacks = bonusAtk;
        if (r.floor === 1) {
          amb.maxHp = Math.round(amb.maxHp * 1.2);
          amb.hp = amb.maxHp;
        }
        amb.name = `${amb.name} Fur.`;
        amb.intent = computeEnemyIntent(amb);
      }
      enemies.push(amb);
    }
  } else {
    // Chance rara (5% a partir do Andar 3, max 2/run) de um Encontro Especial Raro fora das Salas Distorcidas!
    if (r.floor >= 3 && (r.rareSpawnsThisRun || 0) < 2 && Math.random() < 0.05) {
      r.rareSpawnsThisRun = (r.rareSpawnsThisRun || 0) + 1;
      r.isRareEncounter = true;
      enemies.push(makeEnemyInstance(pickRareFromPool(), r.floor, 'rare', 1));
    } else {
      // 1o combate da run: sempre 1x1 facilitado com criatura leve de aquecimento (sem variantes, sem DOT e sem dupla surpresa!)
      const isFirstRunCombat = r.floor === 1 && !r.firstCombatDone;
      if (isFirstRunCombat) {
        r.firstCombatDone = true;
        const starterPool = weightedPool.filter(
          (m) => m.hp <= 46 && Math.max(m.atk, m.mag ?? m.atk) <= 12 && (m.def || 0) <= 3 && (m.mdef || 0) <= 4
        );
        const sBase = starterPool.length > 0
          ? starterPool[Math.floor(Math.random() * starterPool.length)]
          : (basePool[0] || pickNormal());
        const opener = makeEnemyInstance(sBase, 1, 'normal', 1);
        opener.visualVariant = 0;
        opener.name = sBase.name;
        opener.maxHp = Math.max(22, Math.round(sBase.hp * 0.72));
        opener.hp = opener.maxHp;
        opener.atk = Math.max(5, Math.round(sBase.atk * 0.74));
        opener.mag = Math.max(5, Math.round((sBase.mag ?? sBase.atk) * 0.74));
        opener.def = Math.min(2, opener.def);
        opener.mdef = Math.min(2, opener.mdef);
        opener.trait = null;
        opener.pattern = ['attack', 'attack', 'defend'];
        opener.turnCount = 0;
        opener.intent = computeEnemyIntent(opener);
        enemies.push(opener);
      } else {
        // Progressao semiscriptada de grupos (Andares 1..30) e 100% randomizada no Modo Infinito (31+)
        const roll = Math.random();
        let count = 1;
        if (r.floor > 30 || r.infiniteMode) {
          count = 1 + Math.floor(Math.random() * 3);
        } else if (r.floor === 1) {
          if (r.floor1HasDuo && !r.floor1DuoSpawned) {
            count = 2;
            r.floor1DuoSpawned = true;
          } else {
            count = 1;
          }
        } else if (r.floor === 2) count = roll < 0.40 ? 1 : 2;
        else if (r.floor <= 5) count = roll < 0.25 ? 1 : (roll < 0.75 ? 2 : 3);
        else if (r.floor <= 15) count = roll < 0.16 ? 1 : (roll < 0.60 ? 2 : 3);
        else count = roll < 0.10 ? 1 : (roll < 0.45 ? 2 : 3);
        for (let i = 0; i < count; i++) {
          enemies.push(makeEnemyInstance(pickNormal(), r.floor, 'normal', count));
        }
      }
    }
  }

  r.enemies = enemies;
  r.selectedEnemyIdx = 0;
  state.enemyAnims = enemies.map(() => makeAnimState());
  r.entitySprite = enemies[0].sprite;

  if (tier === 'boss') {
    sfx.bossRoar();
    if (r.isSecretBoss) {
      setLog(`★ CHEFE SECRETO [${enemies[0].rareTag || 'SECRETO'}]: ${enemies[0].name} rasgou a realidade! Recompensa Lendaria garantida!`);
    } else {
      setLog(`CHEFE DO ANDAR ${r.floor}: ${enemies[0].name}${enemies.length > 1 ? ` e ${enemies[1].name}` : ''}!`);
    }
  } else if (tier === 'distortion') {
    sfx.bossRoar();
    setLog(`◈ SALA DISTORCIDA! Anomalia dimensional detectada: ${enemies.map((x) => x.name).join(' + ')}! Garante Pedra de Encantamento e loot raro!`);
  } else if (r.isRareEncounter) {
    sfx.bossRoar();
    setLog(`★ ENCONTRO ESPECIAL RARO [${enemies[0].rareTag || 'RARO'}]: ${enemies[0].name} surgiu! Recompensas especiais garantidas!`);
  } else if (tier === 'ambush') {
    sfx.bossRoar();
    const esc = (r.floorLongRests || 0) >= 2;
    setLog(esc
      ? `PERSEGUIDORES FURIOSOS! Descansos repetidos atrairam ${enemies.map((x) => x.name).join(' + ')} (sem recompensas)!`
      : `EMBOSCADA! Recuperou 100% HP/MP, mas ${enemies[0].name} atacou ao sair do descanso (sem recompensas)!`);
  } else if (tier === 'elite') {
    sfx.bossRoar();
    setLog(`ELITE: ${enemies.map((x) => x.name).join(' + ')}! Derruba Equipamento Incomum+ (e chance rara de Pedra)!`);
  } else if (enemies.length > 1) {
    setLog(`Grupo de ${enemies.length} inimigos surgiu! Toque no inimigo para escolher o alvo.`);
  } else {
    setLog(`${enemies[0].name} surgiu! Passe o mouse ou toque nos status e tipos para ver detalhes.`);
  }
  updateGameUI();
}

function getLivingEnemyIndices() {
  const r = state.run;
  if (!r || !r.enemies) return [];
  const out = [];
  r.enemies.forEach((e, idx) => { if (e && e.hp > 0) out.push(idx); });
  return out;
}

function ensureValidTarget() {
  const r = state.run;
  const living = getLivingEnemyIndices();
  if (living.length === 0) return -1;
  if (!r.enemies[r.selectedEnemyIdx] || r.enemies[r.selectedEnemyIdx].hp <= 0) {
    r.selectedEnemyIdx = living[0];
  }
  return r.selectedEnemyIdx;
}

function selectTarget(idx) {
  const r = state.run;
  if (!r || r.mode !== 'combat' || !r.enemies[idx] || r.enemies[idx].hp <= 0) return;
  if (r.selectedEnemyIdx !== idx) {
    r.selectedEnemyIdx = idx;
    sfx.click();
    updateGameUI();
  }
}

function getTargetEnemyIndices(targetMode) {
  const living = getLivingEnemyIndices();
  if (living.length === 0) return [];
  const primary = ensureValidTarget();
  if (targetMode === 'all') return living;
  if (targetMode === 'multi2') {
    const others = living.filter((i) => i !== primary);
    return others.length > 0 ? [primary, others[0]] : [primary];
  }
  return [primary];
}

function getEffectiveMpCost(skill) {
  if (!skill.mp) return 0;
  const fMod = (state.run && state.run.floorMod) || FLOOR_MODIFIERS[0];
  const base = Math.max(1, skill.mp - getEffectiveStats(state.run).mpDiscount);
  return Math.max(1, Math.round(base * (fMod.mpCostMult || 1)));
}

function getSkillCd(skill) {
  const r = state.run;
  if (!r || !r.skillCds || !skill || !skill.id) return 0;
  return r.skillCds[skill.id] || 0;
}

function getEffectiveTypeMatch(atkType, defTypes) {
  const raw = getTypeMultiplier(atkType, defTypes);
  const fm = (state.run && state.run.floorMod) || FLOOR_MODIFIERS[0];
  if (raw.relation === 'super') return { relation: 'super', mult: fm.superMult || 1.25 };
  if (raw.relation === 'resist') return { relation: 'resist', mult: fm.resistMult || 0.75 };
  return { relation: 'neutral', mult: 1.0 };
}

function formatTypeRelTag(tm) {
  if (!tm || tm.relation === 'neutral') return '';
  if (tm.relation === 'super') return ` ${tm.mult}x!`;
  return ` ${tm.mult}x`;
}

function tryApplyStun(e, baseChance) {
  if (!e || e.hp <= 0 || (e.stunImmune || 0) > 0) return false;
  const ch = baseChance * (e.isBoss ? 0.55 : 1.0);
  if (Math.random() < ch) {
    e.stun = 1;
    e.stunImmune = 2; // Protecao anti-stunlock (1 turno imune apos acordar)
    return true;
  }
  return false;
}

function getSkillAttackType(skill, eff) {
  if (skill.usesHunterAmmo && state.run && state.run.hunterAmmo) return normalizeType(state.run.hunterAmmo);
  if (!skill.attackType || skill.attackType === 'weapon') return eff.weaponType || 'neutral';
  return normalizeType(skill.attackType);
}

function getSkillDmgStyle(skill) {
  if (!skill) return 'physical';
  if (skill.category === 'magic') return 'magic';
  if (skill.category === 'defense') {
    if (['cleric_bless', 'priest_dome', 'priest_ult'].includes(skill.type)) return 'magic';
    return 'physical';
  }
  return 'physical';
}

function triggerBossPhase2(e, idx) {
  const r = state.run;
  e.phase = 2;
  e.sprite = e.phase2Sprite || e.sprite;
  e.name = `${e.name.replace(/ \(Forma 2\)$/i, '')} (Forma 2)`;
  const baseP1 = e.basePhase1MaxHp || e.maxHp;
  e.maxHp = Math.max(24, Math.round(baseP1 * 0.68));
  e.hp = e.maxHp;
  e.atk = Math.round(e.atk * 1.20);
  e.mag = Math.round((e.mag ?? e.atk) * 1.20);
  e.def += 1;
  e.mdef = (e.mdef ?? e.def) + 1;
  e.shield = Math.round(14 + r.floor * 3);
  e.poison = 0; e.burn = 0; e.bleed = 0; e.chill = 0; e.acid = 0; e.stun = 0;
  e.chargeStage = 0;
  e.maxSummons = (e.maxSummons || 3) + 1;
  e.healsUsed = 0;
  e.maxHeals = e.canHeal ? 1 : 0;
  e.lastHealTurn = e.turnCount;
  e.pattern = e.canHeal
    ? ['multi', 'summon_minion', 'heavy', 'debuff', 'attack', 'multi', 'heavy', 'charge_1']
    : ['multi', 'summon_minion', 'heavy', 'fury', 'debuff', 'multi'];
  e.turnCount = 0;
  e.intent = computeEnemyIntent(e);
  if (r.enemies.filter((x) => x && x.hp > 0).length < 3) {
    spawnBossMinion(e);
  }
  const ePt = getEnemyPoint(idx);
  playEnemyAnim(idx, 'cast', 30);
  vfx.flash('#ffae2b', 0.55);
  vfx.addTrauma(0.95);
  vfx.addHitStop(6);
  vfx.spawnEffect('boss_blast', ePt.x, ePt.y, ePt.x, ePt.y);
  sfx.bossRoar();
  addFloaterAt('FORMA 2 DESPERTA!', '#ffae2b', ePt.x, ePt.y - 18, true);
  setLog(`SEGUNDA FORMA! ${e.name} despertou com poder maximo, purificou debuffs e chamou reforco!`);
}

function checkBossPhaseTransitions() {
  const r = state.run;
  if (!r || !r.enemies) return false;
  let triggered = false;
  r.enemies.forEach((e, idx) => {
    if (e && e.isBoss && e.hasPhase2 && e.phase === 1 && e.hp <= 0) {
      triggerBossPhase2(e, idx);
      triggered = true;
    }
  });
  if (triggered) syncMusicTrack();
  return triggered;
}

function spawnBossMinion(boss) {
  const r = state.run;
  if (!r || !r.enemies) return null;
  if ((boss.summonsUsed || 0) >= (boss.maxSummons ?? 99)) return null;
  const alive = r.enemies.filter((x) => x && x.hp > 0).length;
  if (alive >= 3) return null;
  boss.summonsUsed = (boss.summonsUsed || 0) + 1;
  const poolNames = boss.minionPool || [];
  let base = MONSTERS.find((m) => poolNames.includes(m.name));
  if (poolNames.length > 0) {
    const matched = MONSTERS.filter((m) => poolNames.includes(m.name));
    if (matched.length > 0) base = matched[Math.floor(Math.random() * matched.length)];
  }
  if (!base) {
    const fallback = MONSTERS.filter((m) => m.minFloor <= r.floor);
    base = fallback[Math.floor(Math.random() * fallback.length)] || MONSTERS[0];
  }
  const minion = makeEnemyInstance(base, r.floor, 'normal', 2);
  minion.xp = Math.round(minion.xp * 0.35);
  minion.gold = Math.round(minion.gold * 0.35);
  minion.souls = 0;
  // Reaproveita slot morto se ja houver 3 slots no array, ou empurra novo
  const deadSlot = r.enemies.findIndex((x) => !x || x.hp <= 0);
  if (deadSlot >= 0) {
    r.enemies[deadSlot] = minion;
    state.enemyAnims[deadSlot] = makeAnimState();
    playEnemyAnim(deadSlot, 'cast', 22);
    const mPt = getEnemyPoint(deadSlot);
    vfx.spawnEffect('summon', mPt.x, mPt.y, mPt.x, mPt.y);
  } else if (r.enemies.length < 3) {
    r.enemies.push(minion);
    state.enemyAnims.push(makeAnimState());
    const idx = r.enemies.length - 1;
    playEnemyAnim(idx, 'cast', 22);
    const mPt = getEnemyPoint(idx);
    vfx.spawnEffect('summon', mPt.x, mPt.y, mPt.x, mPt.y);
  }
  return minion;
}

function dealDamageToEnemy(e, rawDmg) {
  let dmg = rawDmg;
  if (e.shield > 0) {
    const abs = Math.min(e.shield, dmg);
    e.shield -= abs;
    dmg -= abs;
  }
  e.hp = Math.max(0, e.hp - dmg);
  return dmg;
}

// ==========================================
// EVOCACOES INDEPENDENTES (ATE 2 COM BARRA DE VIDA)
// ==========================================
function triggerCorpseExplosion(r, sm) {
  if (!r || !sm || !r.flags.has('nc_corpse_explosion') || sm.isTotem) return;
  const liv = getLivingEnemyIndices();
  if (liv.length === 0) return;
  const eff = getEffectiveStats(r);
  const tIdx = liv[0];
  const e = r.enemies[tIdx];
  const mult = r.flags.has('nc_start_army') ? 1.25 : 0.90;
  const tm = getEffectiveTypeMatch('cursed', e.types);
  const burst = dealDamageToEnemy(e, Math.max(4, Math.round(eff.mag * mult * tm.mult)));
  const ePt = getEnemyPoint(tIdx);
  vfx.spawnEffect('shadow_combo', ePt.x, ePt.y, ePt.x, ePt.y);
  addFloaterAt(`CADAVER -${burst}`, '#c77dff', ePt.x, ePt.y - 14);
  checkBossPhaseTransitions();
}

function summonElementalFor(element, forceAvatar = false, secondaryElement = null) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  const offPower = Math.max(eff.atk, eff.mag);
  const el = normalizeType(element || 'fire');
  const lateHpMult = Math.pow(1.055, Math.max(0, (r.floor || 1) - 12));
  const latePowMult = Math.pow(1.028, Math.max(0, (r.floor || 1) - 14));
  const hpMult = (1 + (r.passives.summonHpPct || 0)) * lateHpMult;
  const earlyAtkMult = r.floor === 1 ? 0.80 : (r.floor === 2 ? 0.90 : 1.0);
  const powMult = (1 + (r.passives.summonPower || 0)) * earlyAtkMult * latePowMult;

  let sm;
  if (forceAvatar) {
    const mHp = Math.round((26 + r.floor * 14) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Avatar Elemental',
      sprite: 'elem_avatar',
      element: 'lightning',
      dmgStyle: 'magic',
      hp: mHp,
      maxHp: mHp,
      atk: Math.max(4, Math.round(offPower * 0.92 * powMult)),
      tauntChance: 0.36,
      shieldPerTurn: 8,
    };
  } else if (el === 'fire') {
    const mHp = Math.round((12 + r.floor * 9) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Fogo',
      sprite: 'elem_fire',
      element: 'fire',
      dmgStyle: 'magic',
      hp: mHp,
      maxHp: mHp,
      atk: Math.max(3, Math.round(offPower * 0.60 * powMult)),
      tauntChance: 0.28,
      shieldPerTurn: 2,
    };
  } else if (el === 'water') {
    const mHp = Math.round((14 + r.floor * 10) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Gelo',
      sprite: 'elem_ice',
      element: 'water',
      dmgStyle: 'magic',
      hp: mHp,
      maxHp: mHp,
      atk: Math.max(3, Math.round(offPower * 0.52 * powMult)),
      tauntChance: 0.30,
      shieldPerTurn: 5,
    };
  } else if (el === 'lightning') {
    const mHp = Math.round((11 + r.floor * 9) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Raio',
      sprite: 'elem_lightning',
      element: 'lightning',
      dmgStyle: 'magic',
      hp: mHp,
      maxHp: mHp,
      atk: Math.max(3, Math.round(offPower * 0.64 * powMult)),
      tauntChance: 0.25,
      shieldPerTurn: 2,
    };
  } else if (el === 'cursed') {
    const mHp = Math.round((14 + r.floor * 10) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Sombrio',
      sprite: 'elem_cursed',
      element: 'cursed',
      secondaryElement: secondaryElement || 'fire',
      dmgStyle: 'magic',
      hp: mHp, maxHp: mHp,
      atk: Math.max(4, Math.round(offPower * 0.64 * powMult)),
      tauntChance: 0.30, shieldPerTurn: 3,
    };
  } else if (el === 'holy') {
    const mHp = Math.round((16 + r.floor * 11) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Serafim',
      sprite: 'elem_holy',
      element: 'holy',
      secondaryElement: secondaryElement || 'lightning',
      dmgStyle: 'magic',
      hp: mHp, maxHp: mHp,
      atk: Math.max(4, Math.round(offPower * 0.60 * powMult)),
      tauntChance: 0.34, shieldPerTurn: 6,
    };
  } else if (el === 'poison') {
    const mHp = Math.round((15 + r.floor * 10) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Elemental Veneno',
      sprite: 'elem_poison',
      element: 'poison',
      secondaryElement: secondaryElement || 'water',
      dmgStyle: 'magic',
      hp: mHp, maxHp: mHp,
      atk: Math.max(4, Math.round(offPower * 0.62 * powMult)),
      tauntChance: 0.30, shieldPerTurn: 3,
    };
  } else {
    const mHp = Math.round((18 + r.floor * 12) * hpMult);
    sm = {
      id: `sm_${Date.now()}_${Math.random()}`,
      name: 'Golem de Terra',
      sprite: 'elem_earth',
      element: 'earth',
      dmgStyle: 'physical',
      hp: mHp,
      maxHp: mHp,
      atk: Math.max(3, Math.round(offPower * 0.48 * powMult)),
      tauntChance: 0.48,
      shieldPerTurn: 8,
    };
  }
  if (secondaryElement && !sm.secondaryElement) sm.secondaryElement = secondaryElement;

  if (r.summons.length >= MAX_SUMMONS) {
    const oldSm = r.summons.shift();
    triggerCorpseExplosion(r, oldSm);
  }
  r.summons.push(sm);
  const idx = r.summons.length - 1;
  playSummonAnim(idx, 'cast', 24);
  const sPt = getSummonPoint(idx);
  const hPt = getHeroPoint();
  vfx.spawnEffect('summon', hPt.x, hPt.y, sPt.x, sPt.y);
  return sm;
}

const CUSTOM_SUMMON_SPRITES = {
  imp: 'summon_imp',
  skeleton: 'summon_skeleton',
  zombie: 'summon_zombie',
  wolf: 'pet_wolf',
  spirit: 'pet_spirit',
  dog: 'pet_dog',
  cat: 'pet_cat',
  steam_bot: 'pet_steam_bot',
  med_bot: 'pet_med_bot',
  totem_animal: 'totem_animal',
  totem_war: 'totem_war',
};

function findAliveCustomSummon(r, kind) {
  if (!r || !kind) return null;
  const spriteKey = CUSTOM_SUMMON_SPRITES[kind];
  return (r.summons || []).find((s) => s && s.hp > 0 && (s.kind === kind || (spriteKey && s.sprite === spriteKey))) || null;
}

function getSummonLockReason(r, skill) {
  if (!r || !skill || r.prestigeId === 'evoker') return null;
  if (skill.type === 'summon_custom') {
    const kind = skill.summonKind || 'wolf';
    if (r.flags.has('nc_endless_undead') && (kind === 'skeleton' || kind === 'zombie')) return null;
    const alive = findAliveCustomSummon(r, kind);
    if (alive) return `${alive.name} ja esta em campo!`;
  }
  return null;
}

// Evocacoes tematicas (Diabrete, Esqueleto, Zumbi, Lobo, Espirito, Cao Caramelo, Gato, Robo de Vapor)
function summonCustomCreature(kind) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  const offPower = Math.max(eff.atk, eff.mag);
  const lateHpMult = Math.pow(1.055, Math.max(0, (r.floor || 1) - 12));
  const latePowMult = Math.pow(1.028, Math.max(0, (r.floor || 1) - 14));
  const hpMult = (1 + (r.passives.summonHpPct || 0)) * lateHpMult;
  const earlyAtkMult = r.floor === 1 ? 0.80 : (r.floor === 2 ? 0.90 : 1.0);
  const powMult = (1 + (r.passives.summonPower || 0)) * earlyAtkMult * latePowMult;
  const specs = {
    imp: { name: 'Diabrete', sprite: 'summon_imp', element: 'fire', dmgStyle: 'magic', hpBase: 10, hpFloor: 8, atkMult: 0.56, taunt: 0.26, sh: 0 },
    skeleton: { name: 'Esqueleto', sprite: 'summon_skeleton', element: 'cursed', dmgStyle: 'physical', hpBase: 14, hpFloor: 11, atkMult: 0.52, taunt: 0.44, sh: 3 },
    zombie: { name: 'Zumbi', sprite: 'summon_zombie', element: 'cursed', dmgStyle: 'physical', hpBase: 18, hpFloor: 12, atkMult: 0.48, taunt: 0.50, sh: 4 },
    wolf: { name: 'Lobo Aliado', sprite: 'pet_wolf', element: 'earth', dmgStyle: 'physical', hpBase: 18, hpFloor: 11, atkMult: 0.62, taunt: 0.32, sh: 3 },
    spirit: { name: 'Espirito Guardiao', sprite: 'pet_spirit', element: 'water', dmgStyle: 'magic', hpBase: 20, hpFloor: 12, atkMult: 0.72, taunt: 0.36, sh: 7 },
    dog: { name: 'Cao Caramelo', sprite: 'pet_dog', element: 'earth', dmgStyle: 'physical', hpBase: 18, hpFloor: 11, atkMult: 0.50, taunt: 0.52, sh: 4 },
    cat: { name: 'Gato Laranja', sprite: 'pet_cat', element: 'lightning', dmgStyle: 'physical', hpBase: 12, hpFloor: 9, atkMult: 0.66, taunt: 0.24, sh: 0 },
    steam_bot: { name: 'Robo Belico', sprite: 'pet_steam_bot', element: 'lightning', dmgStyle: 'physical', hpBase: 18, hpFloor: 11, atkMult: 0.62, taunt: 0.44, sh: 3 },
    med_bot: { name: 'Robo Medico', sprite: 'pet_med_bot', element: 'water', dmgStyle: 'magic', hpBase: 22, hpFloor: 13, atkMult: 0.34, taunt: 0.42, sh: 10, isMedBot: true },
    totem_animal: { name: 'Totem Animal', sprite: 'totem_animal', element: 'earth', dmgStyle: 'physical', hpBase: 28, hpFloor: 16, atkMult: 0, taunt: 0.45, sh: 0, isTotem: true },
    totem_war: { name: 'Totem de Guerra', sprite: 'totem_war', element: 'fire', dmgStyle: 'physical', hpBase: 14, hpFloor: 9, atkMult: 0, taunt: 0.30, sh: 0, isTotem: true },
  };
  const sp = specs[kind] || specs.wolf;
  const mHp = Math.round((sp.hpBase + r.floor * sp.hpFloor) * hpMult);
  const sm = {
    id: `sm_${Date.now()}_${Math.random()}`,
    kind,
    name: sp.name,
    sprite: sp.sprite,
    element: sp.element,
    dmgStyle: sp.dmgStyle || 'physical',
    hp: mHp,
    maxHp: mHp,
    atk: sp.isTotem ? 0 : Math.max(3, Math.round(offPower * sp.atkMult * powMult)),
    tauntChance: sp.taunt,
    shieldPerTurn: sp.sh,
    isTotem: Boolean(sp.isTotem),
    isMedBot: Boolean(sp.isMedBot),
  };
  if (r.summons.length >= MAX_SUMMONS) {
    const oldSm = r.summons.shift();
    triggerCorpseExplosion(r, oldSm);
  }
  syncHeroCaps(r);
  r.summons.push(sm);
  const idx = r.summons.length - 1;
  playSummonAnim(idx, 'cast', 24);
  const sPt = getSummonPoint(idx);
  const hPt = getHeroPoint();
  vfx.spawnEffect('summon', hPt.x, hPt.y, sPt.x, sPt.y);
  return sm;
}

function healHero(amount) {
  const r = state.run;
  const gained = Math.max(1, Math.round(amount));
  r.hp = Math.min(r.maxHp, r.hp + gained);
  if (r.flags.has('nc_overheal_shield')) r.shield += Math.max(1, Math.round(gained * 0.5));
  return gained;
}

function computeDamageHit(skill, enemyIdx, multOverride = null, forceCrit = false, fullPierce = false) {
  const r = state.run;
  const e = r.enemies[enemyIdx];
  if (!e || e.hp <= 0) return { dmg: 0, isCrit: false, relation: 'neutral' };
  const eff = getEffectiveStats(r);
  const mult = multOverride !== null ? multOverride : (skill.mult || 1);
  let atkType = getSkillAttackType(skill, eff);
  if (r.flags.has('ht_ammo_imbue') && skill.category === 'physical') atkType = r.hunterAmmo || atkType;
  else if (r.flags.has('pal_holy_strikes') && (skill.attackType === 'weapon' || skill.category === 'physical')) atkType = 'holy';
  const dmgStyle = getSkillDmgStyle(skill);
  const hasLinkPact = skill.id === 'bx_base' && r.flags.has('bx_link') && (r.summons || []).some((s) => s && s.hp > 0);
  const baseOff = (skill.adaptiveOff ? Math.max(eff.atk, eff.mag) : (dmgStyle === 'magic' ? eff.mag : eff.atk))
    + Math.round(eff.def * (skill.defScaling || 0))
    + (hasLinkPact ? Math.round(eff.mag * 0.38) : 0);
  const targetDefStat = dmgStyle === 'magic' ? (e.mdef ?? e.def) : e.def;

  // 1. Estagios de Acerto Critico da Bulbapedia (Gen VI+: 1.50x base + ignora debuff de ataque e bonus de defesa!)
  let extraCritStat = 0;
  if ((r.flags.has('merc_bleed_crit') || r.flags.has('merc_serrated_poison')) && (e.bleed > 0 || e.poison > 0)) extraCritStat += 0.18;
  const critChance = calcBulbapediaCritChance(eff.crit + extraCritStat, skill.bonusCrit || 0);
  const isCrit = forceCrit || r.nextCritGuaranteed || Math.random() < critChance;
  if (r.nextCritGuaranteed) r.nextCritGuaranteed = false;
  const warDrumsBonus = (r.flags.has('tot_war_drums') && (r.summons || []).some((s) => s && s.hp > 0 && s.kind === 'totem_war')) ? 0.40 : 0;
  const critMult = isCrit ? (1.50 + (r.passives.critMultBonus || 0) + (eff.critMultAdd || 0) + warDrumsBonus) : 1.0;

  // 2. Multiplicadores situacionais e de passivas
  let otherMult = 1 + eff.skillDmgPct;
  if (r.dodgeFury > 0) otherMult *= 1.25;
  if (skill.category === 'magic' && r.flags.has('am_resonance') && r.magicCastCount > 0 && r.magicCastCount % 2 === 0) otherMult *= 1.32;
  if (r.flags.has('mg_control_amp') && (e.chill > 0 || e.stun > 0)) otherMult *= 1.30;

  // Penalidade de Status no Atacante (Burn corta Fisico; Chill/Frostbite corta Magico; Critico e Berzerker Imortal ignoram!)
  let statusAtkMult = 1.0;
  if (!isCrit && !r.flags.has('bz_undying_rage')) {
    if ((r.heroDebuffs.burn || 0) > 0 && dmgStyle === 'physical') statusAtkMult *= 0.78;
    if ((r.heroDebuffs.chill || 0) > 0) statusAtkMult *= (dmgStyle === 'magic' ? 0.78 : 0.90);
  }

  // Vantagem de Tipos (1.25x / 0.75x, acumulativa em tipos duplos) + STAB de Afinidade Elemental
  const typeMatch = getEffectiveTypeMatch(atkType, e.types);
  if (r.prestigeId === 'hunter' && typeMatch.relation === 'super') otherMult *= 1.20;
  const stabMult = getHeroStabMult(atkType, eff);

  const isHoly = atkType === 'holy' || skill.holy || eff.weaponEffect === 'holy' || eff.enchantEffects.has('holy');
  if (isHoly && e.evil && r.passives.holyVsEvil > 0) {
    otherMult *= (1 + r.passives.holyVsEvil);
  }
  if (eff.weaponEffect === 'holy' && e.evil) otherMult *= 1.15;
  if (eff.weaponEffect === 'stun' && (e.stunImmune || 0) > 0) otherMult *= 1.16;

  const negCount = (e.poison > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
  const totComboBonus = (r.passives.comboBonus || 0) + (eff.comboAdd || 0);
  if (negCount > 0 && totComboBonus > 0) otherMult *= (1 + totComboBonus);
  if (negCount > 0 && r.flags.has('as_opportunist')) otherMult *= (1 + negCount * 0.22);
  if (negCount >= 2 && r.flags.has('bx_torment')) otherMult *= 1.25;
  if (skill.id === 'dr_base' && r.flags.has('dr_pack_whip') && (r.summons || []).some((s) => s && s.hp > 0)) {
    otherMult *= 1.35;
  }
  const missingPct = 1 - (r.hp / Math.max(1, r.maxHp));
  if (r.flags.has('wl_blood_pact')) otherMult *= (1.22 + missingPct * 0.34);
  if (r.flags.has('bb_missing_hp_rage')) otherMult *= (1 + missingPct * 0.28);
  if (r.flags.has('bz_low_hp_vamp') && missingPct >= 0.50) {
    const selfDebs = Object.values(r.heroDebuffs || {}).filter((v) => v > 0).length;
    otherMult *= (1 + selfDebs * 0.25);
  }
  if (skill.elementalImbue || r.flags.has('tr_elem_imbue') || r.passives.elementalBonus > 0) {
    otherMult *= (1 + (r.passives.elementalBonus || 0.24));
  }

  // 3. Defesa Efetiva do Alvo (Critico ignora bonus defensivo da variante Blindado, conforme Bulbapedia!)
  const extraSkillPierce = (skill.type === 'curse_detonate' || skill.type === 'warlock_explode') ? 0.55 : 0;
  let pierce = fullPierce ? 1 : Math.min(0.95, eff.armorPierce + (skill.pierceBonus || 0) + extraSkillPierce + (hasLinkPact ? 0.25 : 0));
  if (eff.weaponEffect === 'lightning') pierce = Math.min(0.95, pierce + 0.25);
  if (isCrit && r.flags.has('rg_crit_pierce')) pierce = Math.min(0.95, pierce + 0.35);
  const rawEnemyDef = (isCrit && e.visualVariant === 2) ? Math.max(0, targetDefStat - 2) : targetDefStat;
  let effDef = rawEnemyDef * (1 - pierce);
  if (e.poison > 0 && r.flags.has('rg_corrosive')) effDef *= 0.65;
  if ((e.acid || 0) > 0) effDef *= 0.74;
  if (e.chill > 0 && eff.weaponEffect === 'chill') effDef *= 0.90;

  // 4. Redutor de Multiplos Alvos (Spread Move factor da Bulbapedia) quando atinge 2+ inimigos vivos ao mesmo tempo
  const tMode = skill.targetMode || 'single';
  const livingCnt = getLivingEnemyIndices().length;
  const hitTargets = tMode === 'all' ? livingCnt : (tMode === 'multi2' ? Math.min(2, livingCnt) : 1);
  const targetsMult = hitTargets >= 3 ? 0.84 : (hitTargets === 2 ? 0.92 : 1.0);

  // 5. Equacao Central da Bulbapedia + Rolagem Discreta 0.85..1.00 (16 passos)
  const power = Math.max(20, Math.round(65 * mult));
  let dmg = calcBulbapediaDamage({
    attackerLevel: 12 + (r.level || 0),
    power,
    atkStat: baseOff,
    defStat: effDef,
    targetsMult,
    stabMult,
    typeMult: typeMatch.mult,
    critMult,
    statusAtkMult,
    otherMult: otherMult * getCombatOvertimeMult(r),
    randomMult: rollBulbapediaRandom(),
  });

  const hpLost = dealDamageToEnemy(e, dmg);
  const ePt = getEnemyPoint(enemyIdx);
  playEnemyAnim(enemyIdx, 'hurt', isCrit ? 26 : 18);
  pulseUi(`enemy-card-${enemyIdx}`, 'ui-hit-pulse');
  if (isCrit || typeMatch.relation === 'super') { vfx.addTrauma(0.48); vfx.addHitStop(3); }
  else vfx.addTrauma(0.22);

  const dmgColor = typeMatch.relation === 'super' ? '#7dff9b' : (typeMatch.relation === 'resist' ? '#8fa6cc' : (isCrit ? '#f7d547' : '#ff6b7a'));
  const tag = formatTypeRelTag(typeMatch);
  addFloaterAt(hpLost === 0 ? 'BLOQ!' : `${isCrit ? 'CRIT ' : ''}-${hpLost}${tag}`, dmgColor, ePt.x, ePt.y, isCrit || typeMatch.relation === 'super');

  if (eff.weaponEffect === 'stun' && tryApplyStun(e, 0.28)) { addFloaterAt('STUN!', '#f7d547', ePt.x, ePt.y - 14); }
  if ((eff.weaponEffect === 'bleed' && Math.random() < 0.50) || eff.enchantEffects.has('bleed')) e.bleed = Math.max(e.bleed, 2);
  if ((eff.weaponEffect === 'burn' && Math.random() < 0.50) || (eff.phoenixBurn && Math.random() < 0.55) || eff.enchantEffects.has('burn')) e.burn = Math.max(e.burn, 2);
  if ((eff.weaponEffect === 'poison' && Math.random() < 0.50) || eff.enchantEffects.has('poison')) e.poison = Math.max(e.poison, 2);
  if (eff.weaponEffect === 'chill' && Math.random() < 0.5) e.chill = Math.max(e.chill, 2);
  if (eff.weaponEffect === 'earth') r.shield += 6;

  const totalHealPct = eff.lifesteal + (skill.minorHealPct || 0) + (hasLinkPact ? 0.12 : 0) + (r.beastTurns > 0 && r.flags.has('sh_beast_fury') ? 0.15 : 0);
  if (totalHealPct > 0 && hpLost > 0) {
    healHero(hpLost * totalHealPct * (1 + eff.healPower));
  }

  if (isCrit && (r.flags.has('mg_crit_mp') || r.flags.has('rg_crit_mp')) && !(r.turnMpFlags && r.turnMpFlags.crit)) {
    if (!r.turnMpFlags) r.turnMpFlags = { crit: false, combo: false, illus: false };
    r.turnMpFlags.crit = true;
    const hPt = getHeroPoint();
    r.mp = Math.min(r.maxMp, r.mp + 4);
    addFloaterAt('+4 MP', '#4fd1e8', hPt.x, hPt.y);
  }

  return { dmg: hpLost, isCrit, relation: typeMatch.relation };
}

function getVfxForType(atkType, fallback = 'slash') {
  const map = { fire: 'fire', water: 'ice', earth: 'earth', lightning: 'lightning', poison: 'poison', holy: 'holy', cursed: 'shadow_combo' };
  return map[normalizeType(atkType)] || fallback;
}

function executeSkill(skill, isUltimate = false) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  if (!r || r.mode !== 'combat' || r.turnLock) return;

  const cost = isUltimate ? 0 : getEffectiveMpCost(skill);
  if (!isUltimate && r.mp < cost) {
    return;
  }
  if (isUltimate && (r.ultCharge || 0) < MAX_ULT_CHARGE) return;
  if (!isUltimate && getSkillCd(skill) > 0) return;

  // Trava anti-spam de invocacoes: falha se a mesma invocacao ja estiver viva em campo (exceto Evocador!)
  const summonLock = getSummonLockReason(r, skill);
  if (summonLock) {
    const hPtFail = getHeroPoint();
    sfx.defeat();
    addFloaterAt('JA EM CAMPO!', '#ff7d95', hPtFail.x, hPtFail.y - 10, false);
    setLog(`Invocacao falhou: ${summonLock} (apenas o Evocador pode renovar/acumular evocacoes).`);
    return;
  }

  const targetMode = skill.targetMode || 'single';
  const targets = targetMode === 'self' ? [] : getTargetEnemyIndices(targetMode);
  if (targetMode !== 'self' && targets.length === 0) return;

  r.turnLock = true;
  r.turnMpFlags = { crit: false, combo: false, illus: false };
  hideTooltip();
  r.mp -= cost;
  if (isUltimate) r.ultCharge = 0;
  else if (skill.cd > 0) {
    r.skillCds = r.skillCds || {};
    r.skillCds[skill.id] = skill.cd + 1;
  }
  if (skill.category === 'magic') r.magicCastCount += 1;

  const hPt = getHeroPoint();
  const atkType = getSkillAttackType(skill, eff);
  const heroPres = resolveHeroSkillPresentation(skill, atkType, r);
  playHeroAnim(heroPres.actorAnim, isUltimate ? 32 : 26);
  sfx.playSkillSound(skill.id || skill.name, heroPres.spriteKey);
  if (targets.length === 0) {
    vfx.spawnSkillSprite(heroPres.spriteKey, heroPres.motion, hPt.x, hPt.y, hPt.x, hPt.y - 24, heroPres.accent, isUltimate ? 58 : 46);
  } else {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      vfx.spawnSkillSprite(heroPres.spriteKey, heroPres.motion, hPt.x, hPt.y - 18, ePt.x, ePt.y - 16, heroPres.accent, isUltimate ? 58 : 46);
    });
  }
  let notes = [];
  let totalDmgAll = 0;
  let grantedDodgeFury = false;

  if (skill.type === 'attack') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const res = computeDamageHit(skill, tIdx);
      totalDmgAll += res.dmg;
      const fxKind = getVfxForType(atkType, (skill.applyBleed || eff.weaponEffect === 'bleed') ? 'pierce_blood' : (skill.elementalImbue ? 'prismatic' : 'slash'));
      vfx.spawnEffect(fxKind, hPt.x, hPt.y, ePt.x, ePt.y);
      res.isCrit ? sfx.crit() : (fxKind === 'holy' ? sfx.holy() : (fxKind === 'pierce_blood' ? sfx.pierce() : sfx.slash()));
    });
    notes.push(`${skill.name} (${totalDmgAll} dano em ${targets.length})`);
  } else if (skill.type === 'attack_regen') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      const res = computeDamageHit(skill, tIdx);
      totalDmgAll += res.dmg;
      vfx.spawnEffect(getVfxForType(atkType, 'lightning'), hPt.x, hPt.y, ePt.x, ePt.y);
    });
    r.mp = Math.min(r.maxMp, r.mp + (skill.mpGain || 10));
    vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.magic();
    addFloaterAt(`+${skill.mpGain || 10} MP`, '#4fd1e8', hPt.x, hPt.y);
    notes.push(`${skill.name} (${totalDmgAll} dano, +${skill.mpGain || 10} MP)`);
  } else if (skill.type === 'multi') {
    const hitCount = skill.hits || 2;
    if (targets.length === 1 || skill.targetMode === 'all') {
      targets.forEach((tIdx) => {
        const ePt = getEnemyPoint(tIdx);
        for (let i = 0; i < hitCount; i++) totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, hitCount);
      });
    } else {
      targets.forEach((tIdx) => {
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, hitCount);
      });
    }
    sfx.multiHit(hitCount);
    notes.push(`${skill.name} em ${targets.length} alvo(s) (${totalDmgAll} dano)`);
  } else if (skill.type === 'attack_shield') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const sh = Math.round(skill.shieldBase * (1 + eff.healPower));
    r.shield += sh;
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.heavySlash(); setTimeout(() => sfx.shield(), 90);
    addFloaterAt(`+${sh} ESC`, '#4fd1e8', hPt.x, hPt.y);
    notes.push(`${skill.name} (${totalDmgAll} dano, +${sh} ESC)`);
  } else if (skill.type === 'shield_heal') {
    const mult = 1 + eff.healPower;
    const sh = Math.round(skill.shieldBase * mult);
    const hl = Math.round(skill.healBase * mult);
    r.shield += sh; r.hp = Math.min(r.maxHp, r.hp + hl);
    targets.forEach((tIdx) => {
      if ((skill.mult || 0) > 0) {
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnEffect(getVfxForType(atkType, 'holy'), hPt.x, hPt.y, ePt.x, ePt.y);
      }
    });
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    pulseUi('pkmn-hero-plate', 'ui-heal-pulse');
    sfx.shield(); setTimeout(() => sfx.heal(), 100);
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    notes.push(`${skill.name}: +${hl} HP, +${sh} Barreira${totalDmgAll > 0 ? ` e ${totalDmgAll} dano` : ''}`);
  } else if (skill.type === 'starter_defend' || skill.type === 'starter_evade') {
    const mult = 1 + eff.healPower;
    const parts = [];
    if (skill.shieldBase) {
      const sh = Math.round(skill.shieldBase * mult);
      r.shield += sh;
      vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
      parts.push(`+${sh} ESC`);
    }
    if (skill.guardPct) {
      r.guardDmgReduction = Math.max(r.guardDmgReduction || 0, skill.guardPct);
      parts.push(`-${Math.round(skill.guardPct * 100)}% dano (1t)`);
    }
    if (skill.dodgeBonus) {
      r.evadeBonusTurn = Math.max(r.evadeBonusTurn || 0, skill.dodgeBonus);
      vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
      parts.push(`+${Math.round(skill.dodgeBonus * 100)}% ESQ (1t)`);
    }
    if (skill.healBase) {
      const hl = healHero(skill.healBase * mult);
      vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
      pulseUi('pkmn-hero-plate', 'ui-heal-pulse');
      parts.push(`+${hl} HP`);
    }
    if (skill.mpGain) {
      r.mp = Math.min(r.maxMp, r.mp + skill.mpGain);
      vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
      parts.push(`+${skill.mpGain} MP`);
    }
    if (skill.type === 'starter_evade') sfx.dodge();
    else sfx.shield();
    addFloaterAt(skill.type === 'starter_evade' ? 'EVASAO!' : 'GUARDA!', '#8ae8ff', hPt.x, hPt.y, true);
    notes.push(`${skill.name}: ${parts.join(', ')}`);
  } else if (skill.type === 'holy_cleanse') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = Math.round(skill.healBase * (1 + eff.healPower));
    r.hp = Math.min(r.maxHp, r.hp + hl);
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    pulseUi('pkmn-hero-plate', 'ui-heal-pulse');
    sfx.holy();
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    notes.push(`${skill.name} (${totalDmgAll} Sagrado, +${hl} HP)`);
  } else if (skill.type === 'pierce_bleed') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const extraMult = e.bleed > 0 ? skill.mult * 1.35 : skill.mult;
      totalDmgAll += computeDamageHit(skill, tIdx, extraMult, false, true).dmg;
      e.bleed = Math.max(e.bleed, skill.applyBleed || 3);
      vfx.spawnEffect('pierce_blood', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.pierce();
    if (r.flags.has('merc_evasive')) r.evasiveTurn = 1;
    notes.push(`${skill.name} perfurou (${totalDmgAll}) + Sangramento`);
  } else if (skill.type === 'burn') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.burn = Math.max(e.burn, 3);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.fire();
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} Fogo) + Queimadura`);
  } else if (skill.type === 'pierce') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, false, true).dmg;
      vfx.spawnEffect(getVfxForType(atkType, 'lightning'), hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.lightning();
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} perfurante)`);
  } else if (skill.type === 'chill') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.chill = Math.max(e.chill, 2);
      vfx.spawnEffect('ice', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.ice();
    notes.push(`${skill.name} (${totalDmgAll} Agua) + Congelamento`);
  } else if (skill.type === 'heavy_stun') {
    let stunned = 0;
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
      if (tryApplyStun(e, skill.stunChance || 0.55)) {
        stunned += 1;
        addFloaterAt('STUN!', '#f7d547', ePt.x, ePt.y - 16, true);
      }
    });
    sfx.earth(); if (stunned > 0) setTimeout(() => sfx.stun(), 120);
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} Terra${stunned > 0 ? `, ${stunned} STUN` : ''})`);
  } else if (skill.type === 'summon_golem') {
    const sh = Math.round(skill.shieldBase * (1 + eff.healPower));
    r.shield += sh;
    const sm = summonElementalFor('earth');
    targets.forEach((tIdx) => {
      if ((skill.mult || 0) > 0) {
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
      }
    });
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.summon();
    addFloaterAt('GOLEM!', '#deb887', hPt.x, hPt.y, true);
    notes.push(`${sm.name} invocado (${sm.hp} HP, +${sh} ESC${totalDmgAll > 0 ? `, ${totalDmgAll} Terra` : ''})`);
  } else if (skill.type === 'poison' || skill.type === 'poison_chill') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.poison = Math.max(e.poison, skill.applyPoison || 3);
      if (skill.type === 'poison_chill') e.chill = Math.max(e.chill, 2);
      vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.poison();
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} Veneno)`);
  } else if (skill.type === 'ambush') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    r.evasiveTurn = 1;
    sfx.crit();
    notes.push(`Emboscada CRITICA em ${targets.length} (${totalDmgAll} Maldito)!`);
  } else if (skill.type === 'assassin_combo') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
      if (e.stun > 0) {
        totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * 1.9, false, true).dmg;
        e.bleed = Math.max(e.bleed, 3);
        vfx.spawnEffect('pierce_blood', hPt.x, hPt.y, ePt.x, ePt.y);
        if (r.flags.has('as_death_mark')) r.nextCritGuaranteed = true;
        if (r.flags.has('as_combo_mp') && !r.turnMpFlags.combo) { r.turnMpFlags.combo = true; r.mp = Math.min(r.maxMp, r.mp + 4); }
      } else if (e.poison > 0) {
        totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * 1.2).dmg;
        if (tryApplyStun(e, 0.85)) {
          addFloaterAt('STUN!', '#f7d547', ePt.x, ePt.y - 16, true);
        }
        if (r.flags.has('as_death_mark')) r.nextCritGuaranteed = true;
        if (r.flags.has('as_combo_mp') && !r.turnMpFlags.combo) { r.turnMpFlags.combo = true; r.mp = Math.min(r.maxMp, r.mp + 4); }
      } else if (e.bleed > 0) {
        totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * 1.4, true, true).dmg;
      } else {
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        e.poison = Math.max(e.poison, 3);
        vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
      }
    });
    sfx.crit();
    notes.push(`Golpe do Gatilho em ${targets.length} (${totalDmgAll} dano)`);
  } else if (skill.type === 'illusion_mirror') {
    r.illusions = Math.min(3, r.illusions + (skill.illusionGain || 2));
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.illusion();
    addFloaterAt(`+${skill.illusionGain} ILUS`, '#9c4ce8', hPt.x, hPt.y, true);
    notes.push(`Espelho das Sombras: ${r.illusions} Ilusoes ativas`);
  } else if (skill.type === 'paladin_ult') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = Math.round(r.maxHp * 0.38); r.hp = Math.min(r.maxHp, r.hp + hl);
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.addTrauma(0.85); vfx.addHitStop(6); pulseUi('pkmn-hero-plate', 'ui-heal-pulse');
    sfx.ultimate(); addFloaterAt(`+${hl} HP`, '#f7d547', hPt.x, hPt.y, true);
    notes.push(`ULT JULGAMENTO CELESTIAL (${totalDmgAll} em todos, +${hl} HP)!`);
  } else if (skill.type === 'merc_ult') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const hits = skill.hits || 2;
      for (let i = 0; i < hits; i++) totalDmgAll += computeDamageHit(skill, tIdx, skill.mult, true, true).dmg;
      vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, hits);
      if (e.bleed > 0 && e.hp > 0) {
        const burst = Math.round(e.bleed * (14 + r.floor * 5));
        dealDamageToEnemy(e, burst); e.bleed = 0; totalDmgAll += burst;
        addFloaterAt(`DETONA -${burst}!`, '#ff2e50', ePt.x, ePt.y - 16, true);
      }
    });
    vfx.addTrauma(0.85); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT EXECUCAO SANGUINARIA (${totalDmgAll} dano)!`);
  } else if (skill.type === 'archmage_ult') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      e.burn = Math.max(e.burn, 4);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT CATACLISMO METEORICO (${totalDmgAll} Fogo em todos)!`);
  } else if (skill.type === 'evoker_ult') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, false, true).dmg;
      vfx.spawnEffect('prismatic', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    r.shield += 36;
    summonElementalFor('lightning', true);
    vfx.addTrauma(0.8); vfx.addHitStop(5); sfx.ultimate();
    addFloaterAt('AVATAR!', '#4fd1e8', hPt.x, hPt.y, true);
    notes.push(`ULT AVATAR ELEMENTAL (${totalDmgAll} Raio, +36 ESC)!`);
  } else if (skill.type === 'assassin_ult') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, 0.75).dmg; e.poison = Math.max(e.poison, 3);
      if (e.hp > 0) { totalDmgAll += computeDamageHit(skill, tIdx, 0.85).dmg; e.stun = 1; e.stunImmune = 2; }
      if (e.hp > 0) { totalDmgAll += computeDamageHit(skill, tIdx, 0.95, true, true).dmg; e.bleed = Math.max(e.bleed, 3); }
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.85); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT SINFONIA DAS SOMBRAS (${totalDmgAll} em todos)!`);
  } else if (skill.type === 'trickster_ult') {
    r.illusions = Math.min(3, r.illusions + 2);
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      e.burn = Math.max(e.burn, 3); e.chill = Math.max(e.chill, 2);
      vfx.spawnEffect('prismatic', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.addTrauma(0.85); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT TEMPESTADE FANTASMA (${totalDmgAll}, +2 Ilusoes)!`);
  } else if (skill.type === 'summon_custom') {
    const sm = summonCustomCreature(skill.summonKind || 'wolf');
    if (skill.shieldBase) {
      const sh = Math.round(skill.shieldBase * (1 + eff.healPower));
      r.shield += sh;
      vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    }
    if (skill.strikeMult && getLivingEnemyIndices().length > 0) {
      const sTarget = ensureValidTarget();
      if (sTarget >= 0) {
        const ePt = getEnemyPoint(sTarget);
        totalDmgAll += computeDamageHit(skill, sTarget, skill.strikeMult).dmg;
        vfx.spawnEffect(getVfxForType(atkType, 'shadow_combo'), hPt.x, hPt.y, ePt.x, ePt.y);
      }
    }
    sfx.summon();
    addFloaterAt(`${sm.name}!`, '#8ae8ff', hPt.x, hPt.y, true);
    notes.push(`Evocou ${sm.name} (${sm.hp} HP${totalDmgAll > 0 ? `, ${totalDmgAll} dano` : ''})`);
  } else if (skill.type === 'curse_wave') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.poison = Math.max(e.poison, 3); e.chill = Math.max(e.chill, 2);
      vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.poison();
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} Maldito + Veneno/Gelo)`);
  } else if (skill.type === 'curse_detonate') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const deb = (e.poison > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
      totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * (1 + deb * 0.32), false, false).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.magic();
    notes.push(`${skill.name} (${totalDmgAll} dano em todos)!`);
  } else if (skill.type === 'necro_siphon') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = healHero(totalDmgAll * 0.25 * (1 + eff.healPower));
    const sm = r.summons.length < MAX_SUMMONS ? summonCustomCreature('zombie') : null;
    if (!sm && r.summons.length > 0) {
      const injured = [...r.summons].sort((a, b) => a.hp - b.hp)[0];
      injured.hp = Math.min(injured.maxHp, injured.hp + Math.round(injured.maxHp * 0.25));
    }
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.summon();
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    notes.push(`Sifao Necrotico (${totalDmgAll}, +${hl} HP${sm ? `, +${sm.name}` : ', curou aliado'})`);
  } else if (skill.type === 'necro_ult') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, false, true).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = healHero(totalDmgAll * 0.35);
    summonCustomCreature('skeleton');
    summonCustomCreature('zombie');
    vfx.addTrauma(0.85); vfx.addHitStop(5); sfx.ultimate();
    notes.push(`ULT EXERCITO DOS MORTOS (${totalDmgAll}, +${hl} HP, +2 Mortos-Vivos)!`);
  } else if (skill.type === 'warlock_explode') {
    if (r.summons.length > 0) {
      const sac = r.summons.pop();
      targets.forEach((tIdx) => {
        const e = r.enemies[tIdx];
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * 1.20, true, false).dmg;
        e.burn = Math.max(e.burn, 3);
        vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
      });
      vfx.addTrauma(0.8); vfx.addHitStop(5); sfx.fire();
      notes.push(`Sacrificou ${sac.name} em explosao (${totalDmgAll} Fogo em TODOS)!`);
    } else {
      const paid = Math.max(1, Math.round(r.hp * 0.08));
      r.hp = Math.max(1, r.hp - paid);
      targets.forEach((tIdx) => {
        const e = r.enemies[tIdx];
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx, null, true, false).dmg;
        if (e.hp > 0) e.burn = Math.max(e.burn, 3);
        vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
      });
      sfx.fire();
      notes.push(`Sacrificio de Sangue (-${paid} HP, ${totalDmgAll} Fogo em TODOS)!`);
    }
  } else if (skill.type === 'warlock_consume') {
    if (r.summons.length > 0) {
      const sac = r.summons.pop();
      const hl = healHero(r.maxHp * 0.45);
      r.mp = Math.min(r.maxMp, r.mp + 20);
      r.dodgeFury = 1;
      grantedDodgeFury = true;
      vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
      sfx.heal();
      addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y, true);
      notes.push(`Devorou ${sac.name}: +${hl} HP, +20 MP e +25% ATQ!`);
    } else {
      const sm = summonCustomCreature('imp');
      sfx.summon();
      notes.push(`Sem evocacao p/ devorar: invocou ${sm.name}!`);
    }
  } else if (skill.type === 'warlock_ult') {
    const bloodCost = Math.max(1, Math.round(r.hp * 0.2));
    r.hp = Math.max(1, r.hp - bloodCost);
    const sacBonus = 1 + r.summons.length * 0.35;
    r.summons = [];
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, skill.mult * sacBonus, true, true).dmg;
      e.burn = Math.max(e.burn, 4);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT APOCALIPSE DE SANGUE (-${bloodCost} HP proprio, ${totalDmgAll} em TODOS)!`);
  } else if (skill.type === 'hunter_cycle_ammo') {
    const cycle = ['fire', 'water', 'lightning', 'poison'];
    const nextIdx = (cycle.indexOf(r.hunterAmmo || 'fire') + 1) % cycle.length;
    r.hunterAmmo = cycle[nextIdx];
    const ammoSk = { ...skill, attackType: r.hunterAmmo };
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(ammoSk, tIdx).dmg;
      vfx.spawnEffect(getVfxForType(r.hunterAmmo, 'slash'), hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.pierce();
    notes.push(`Municao -> ${COMBAT_TYPES[r.hunterAmmo].name} (${totalDmgAll} dano)!`);
  } else if (skill.type === 'hunter_ult') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      e.burn = Math.max(e.burn, 3); e.chill = Math.max(e.chill, 2); e.poison = Math.max(e.poison, 3);
      vfx.spawnEffect('prismatic', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.85); vfx.addHitStop(5); sfx.ultimate();
    notes.push(`ULT CACADA ELEMENTAL (${totalDmgAll} em TODOS)!`);
  } else if (skill.type === 'warden_ult') {
    summonCustomCreature('wolf');
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      for (let i = 0; i < 3; i++) totalDmgAll += computeDamageHit(skill, tIdx, skill.mult, true, true).dmg;
      vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, 3);
    });
    vfx.addTrauma(0.85); vfx.addHitStop(5); sfx.ultimate();
    notes.push(`ULT FURIA DA MATILHA (+Lobo, ${totalDmgAll} dano critico)!`);
  } else if (skill.type === 'nature_strike') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = healHero((skill.healBase || 10) * (1 + eff.healPower));
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.earth();
    notes.push(`${skill.name} (${totalDmgAll} Terra, +${hl} HP)`);
  } else if (skill.type === 'shaman_beast') {
    r.beastTurns = (skill.beastDuration || 3) + (r.flags.has('sh_longer_beast') ? 1 : 0);
    if ((r.branchChoices && r.branchChoices[17] === 'A') && r.prestigeId === 'shaman') {
      r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    }
    const sh = Math.round((skill.shieldBase || 24) * (1 + eff.healPower));
    r.shield += sh;
    vfx.spawnEffect('fury', hPt.x, hPt.y, hPt.x, hPt.y);
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.bossRoar();
    addFloaterAt('FORMA FERA!', '#ffb26b', hPt.x, hPt.y, true);
    notes.push(`Forma de Fera (${totalDmgAll} Terra, 4t: +45% ATQ, +4 DEF, +${sh} ESC)!`);
  } else if (skill.type === 'shaman_ult') {
    r.beastTurns = 4;
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
      vfx.spawnEffect('lightning', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT CATACLISMO PRIMAL (Forma Fera + ${totalDmgAll} em TODOS)!`);
  } else if (skill.type === 'spirit_heal_all') {
    const hl = healHero(r.maxHp * 0.35 * (1 + eff.healPower));
    const sh = Math.round((skill.shieldBase || 22) * (1 + eff.healPower));
    r.shield += sh;
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    r.summons.forEach((sm) => { sm.hp = Math.min(sm.maxHp, sm.hp + Math.round(sm.maxHp * 0.55)); });
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.heal();
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y, true);
    notes.push(`${skill.name}: +${hl} HP, +${sh} ESC e evocacoes curadas!`);
  } else if (skill.type === 'spirit_ult') {
    summonCustomCreature('spirit');
    summonCustomCreature('wolf');
    const hl = healHero(r.maxHp * 0.5);
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, false, true).dmg;
      vfx.spawnEffect('ice', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.8); vfx.addHitStop(5); sfx.ultimate();
    notes.push(`ULT DESPERTAR DA FLORESTA (+2 Evocacoes, +${hl} HP, ${totalDmgAll} dano)!`);
  } else if (skill.type === 'cleric_bless') {
    const hl = healHero((skill.healBase || 20) * (1 + eff.healPower));
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    r.dodgeFury = 1;
    grantedDodgeFury = true;
    sfx.holy();
    notes.push(`Bencao de Coragem (${totalDmgAll} Sagrado, +${hl} HP, +25% ATQ no prox. turno)!`);
  } else if (skill.type === 'priest_dome') {
    const sh = Math.round((skill.shieldBase || 28) * (1 + eff.healPower));
    const hl = healHero((skill.healBase || 20) * (1 + eff.healPower));
    r.shield += sh;
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    const shieldPulse = Math.round(r.shield * 0.22);
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      let hit = computeDamageHit(skill, tIdx).dmg;
      if (e.hp > 0 && shieldPulse > 0) {
        const tm = getEffectiveTypeMatch('holy', e.types);
        const bonus = dealDamageToEnemy(e, Math.round(shieldPulse * tm.mult));
        hit += bonus;
        if (bonus > 0) addFloaterAt(`LUZ -${bonus}`, '#fff099', ePt.x, ePt.y - 16);
      }
      totalDmgAll += hit;
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    pulseUi('pkmn-hero-plate', 'ui-heal-pulse');
    sfx.holy();
    addFloaterAt(`+${hl} HP / +${sh} ESC`, '#f7d547', hPt.x, hPt.y, true);
    notes.push(`Cupula Sagrada (+${sh} ESC, +${hl} HP, ${totalDmgAll} Sagrado em TODOS)!`);
  } else if (skill.type === 'priest_ult') {
    const hl = healHero(r.maxHp * 0.50);
    r.shield += 40;
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.85); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT MILAGRE SOLAR (+${hl} HP, +40 ESC, ${totalDmgAll} Sagrado)!`);
  } else if (skill.type === 'peasant_cauldron') {
    if (skill.shieldBase) r.shield += Math.round(skill.shieldBase * (1 + eff.healPower));
    const hl = healHero(r.maxHp * (skill.id === 'ps_ult' ? 0.35 : 0.30));
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      e.burn = Math.max(e.burn, 3);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.8); sfx.fire();
    notes.push(`CALDEIRAO SUPREMO (${totalDmgAll} Fogo em TODOS, +${hl} HP)!`);
  } else if (skill.type === 'acid_splash') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.acid = Math.max(e.acid || 0, skill.applyAcid || 3);
      if (skill.applyPoison) e.poison = Math.max(e.poison, skill.applyPoison);
      vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
      addFloaterAt('ACIDO -30% DEF', '#a6ff4d', ePt.x, ePt.y - 16);
    });
    sfx.poison();
    notes.push(`${skill.name} (${totalDmgAll} MAG + Acido/Veneno)`);
  } else if (skill.type === 'alch_bomb') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.acid = Math.max(e.acid || 0, skill.applyAcid || 2);
      e.poison = Math.max(e.poison, 3);
      e.burn = Math.max(e.burn, 3);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
      vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.fire();
    notes.push(`${skill.name} em ${targets.length} (${totalDmgAll} MAG + Acido/Veneno/Queim)`);
  } else if (skill.type === 'alchemist_ult') {
    const hl = healHero(r.maxHp * 0.35);
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      e.acid = Math.max(e.acid || 0, 4);
      e.poison = Math.max(e.poison, 4);
      e.burn = Math.max(e.burn, 4);
      vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT GRANDE OBRA ALQUIMICA (${totalDmgAll} em TODOS, +${hl} HP)!`);
  } else if (skill.type === 'mechanic_ult') {
    summonCustomCreature('steam_bot');
    summonCustomCreature('med_bot');
    r.shield += 35;
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, 3);
      vfx.spawnEffect('lightning', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    addFloaterAt('2 ROBOS VAPOR!', '#f7d547', hPt.x, hPt.y, true);
    notes.push(`ULT PROTOCOLO TITA A VAPOR (+2 Robos, +35 ESC, ${totalDmgAll} dano)!`);
  } else if (skill.type === 'paladin_aegis') {
    const hl = healHero(r.maxHp * (skill.healPct || 0.28) * (1 + eff.healPower));
    const sh = Math.round((skill.shieldBase || 26) * (1 + eff.healPower));
    r.shield += sh;
    r.dodgeFury = 1; grantedDodgeFury = true;
    targets.forEach((tIdx) => {
      if ((skill.mult || 0) > 0) {
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
      }
    });
    vfx.spawnEffect('holy', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.holy();
    addFloaterAt(`+${hl} HP / +${sh} ESC`, '#f7d547', hPt.x, hPt.y, true);
    notes.push(`${skill.name}: +${hl} HP, +${sh} ESC e +25% ATQ!`);
  } else if (skill.type === 'holy_purge') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      e.burn = Math.max(e.burn, 3);
      e.chill = Math.max(e.chill, 2);
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.holy();
    notes.push(`${skill.name} (${totalDmgAll} Sagrado + Queima/Gelo)!`);
  } else if (skill.type === 'merc_riposte' || skill.type === 'dodge_strike') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      if (skill.applyPoison) { e.poison = Math.max(e.poison, skill.applyPoison); e.chill = Math.max(e.chill, 2); }
      vfx.spawnEffect(getVfxForType(atkType, 'slash'), hPt.x, hPt.y, ePt.x, ePt.y);
    });
    if (skill.dodgeBonus) r.evadeBonusTurn = Math.max(r.evadeBonusTurn || 0, skill.dodgeBonus);
    if (skill.shieldBase) r.shield += Math.round(skill.shieldBase * (1 + eff.healPower));
    if (skill.type === 'merc_riposte') r.retaliateMult = Math.max(r.retaliateMult || 0, 1.25);
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.slash();
    notes.push(`${skill.name} (${totalDmgAll} dano, +${Math.round((skill.dodgeBonus || 0) * 100)}% ESQ)!`);
  } else if (skill.type === 'trickster_clone_strike') {
    const multB = (skill.mult || 1.32) * (1 + (r.illusions || 0) * 0.30);
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, multB).dmg;
      vfx.spawnEffect('lightning', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    r.illusions = Math.min(3, (r.illusions || 0) + 1);
    sfx.illusion();
    notes.push(`${skill.name} (${totalDmgAll} dano, +1 Ilusao)!`);
  } else if (skill.type === 'evoker_occult_summon' || skill.type === 'evoker_planar_pulse') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect(skill.type === 'evoker_planar_pulse' ? 'holy' : 'shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const occ = skill.type === 'evoker_planar_pulse'
      ? ['holy', 'lightning']
      : [['cursed', 'fire'], ['holy', 'lightning'], ['poison', 'water']][Math.floor(Math.random() * 3)];
    const sm = summonElementalFor(occ[0], false, occ[1]);
    sfx.summon();
    notes.push(`${skill.name} (${totalDmgAll} dano + ${sm.name})!`);
  } else if (skill.type === 'summon_command_strike') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      if (skill.applyBleed && e.hp > 0) e.bleed = Math.max(e.bleed, skill.applyBleed);
      vfx.spawnEffect(getVfxForType(atkType, 'slash'), hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const cmdTarget = ensureValidTarget();
    let cmdDmg = 0;
    if (cmdTarget >= 0) {
      const te = r.enemies[cmdTarget];
      const ePt = getEnemyPoint(cmdTarget);
      (r.summons || []).forEach((sm, sIdx) => {
        if (!sm || sm.hp <= 0 || sm.isTotem || te.hp <= 0) return;
        const tm = getEffectiveTypeMatch(sm.element, te.types);
        const bonusLone = (r.flags.has('ht_lone_companion') && r.summons.filter((x) => x && x.hp > 0).length === 1) ? 1.55 : 1.0;
        const hit = dealDamageToEnemy(te, Math.max(3, Math.round(sm.atk * bonusLone * tm.mult)));
        cmdDmg += hit;
        playSummonAnim(sIdx, 'attack', 18);
      });
      if (cmdDmg > 0) addFloaterAt(`ALIADOS -${cmdDmg}`, '#4fd1e8', ePt.x, ePt.y - 16);
    }
    sfx.multiHit(2);
    notes.push(`${skill.name} (${totalDmgAll} + ${cmdDmg} dos aliados)!`);
  } else if (skill.type === 'necro_drain_curse') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      if (e.hp > 0) { e.poison = Math.max(e.poison, 3); e.bleed = Math.max(e.bleed, 3); }
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = healHero(totalDmgAll * 0.35 * (1 + eff.healPower));
    sfx.magic();
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    notes.push(`${skill.name} (${totalDmgAll} dano, +${hl} HP, Veneno/Sangra)!`);
  } else if (skill.type === 'necro_horde') {
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    summonCustomCreature('skeleton');
    summonCustomCreature('zombie');
    sfx.summon();
    notes.push(`${skill.name} (${totalDmgAll} dano + Esqueleto e Zumbi)!`);
  } else if (skill.type === 'warden_pack_call') {
    summonCustomCreature('wolf');
    summonCustomCreature('cat');
    if (skill.shieldBase) r.shield += Math.round(skill.shieldBase * (1 + eff.healPower));
    sfx.summon();
    notes.push(`${skill.name}: Lobo + Lince em campo!`);
  } else if (skill.type === 'feral_pounce') {
    const pMult = (skill.mult || 1.38) * (r.beastTurns > 0 ? 1.40 : 1.0);
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, pMult).dmg;
      if (e.hp > 0 && skill.applyBleed) e.bleed = Math.max(e.bleed, skill.applyBleed);
      vfx.spawnMultiHit(hPt.x, hPt.y, ePt.x, ePt.y, 2);
    });
    sfx.heavySlash();
    notes.push(`${skill.name} (${totalDmgAll} dano${r.beastTurns > 0 ? ' FERAL' : ''})!`);
  } else if (skill.type === 'inquisitor_accuse') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      if (e.hp > 0) { e.acid = Math.max(e.acid || 0, 3); e.chill = Math.max(e.chill, 3); }
      vfx.spawnEffect('holy', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.holy();
    notes.push(`${skill.name} (${totalDmgAll} Sagrado + Exposicao/Gelo)!`);
  } else if (skill.type === 'barb_brace' || skill.type === 'barb_retaliate') {
    if (skill.type === 'barb_retaliate') {
      targets.forEach((tIdx) => {
        const ePt = getEnemyPoint(tIdx);
        totalDmgAll += computeDamageHit(skill, tIdx).dmg;
        vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
      });
    }
    const hl = healHero(r.maxHp * (skill.healPct || 0.14) * (1 + eff.healPower));
    r.guardDmgReduction = Math.max(r.guardDmgReduction || 0, skill.guardPct || 0.25);
    r.retaliateMult = Math.max(r.retaliateMult || 0, skill.type === 'barb_retaliate' ? 1.50 : 0.85);
    vfx.spawnEffect('fury', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.bossRoar();
    addFloaterAt(`+${hl} HP / REVIDE!`, '#ff944d', hPt.x, hPt.y, true);
    notes.push(`${skill.name} (+${hl} HP${totalDmgAll > 0 ? `, ${totalDmgAll} dano` : ''}, Contra-Ataque ativo)!`);
  } else if (skill.type === 'berzerk_rampage') {
    let hitCount = (skill.hits || 3) + (r.flags.has('bz_extra_hit_low') && r.hp <= r.maxHp * 0.55 ? 1 : 0);
    for (let i = 0; i < hitCount; i++) {
      const livNow = getLivingEnemyIndices();
      if (livNow.length === 0) break;
      const rIdx = livNow[Math.floor(Math.random() * livNow.length)];
      const e = r.enemies[rIdx];
      const ePt = getEnemyPoint(rIdx);
      totalDmgAll += computeDamageHit(skill, rIdx).dmg;
      if (e.hp > 0 && skill.applyBleed) { e.bleed = Math.max(e.bleed, skill.applyBleed); e.burn = Math.max(e.burn, 2); }
      vfx.spawnEffect(skill.attackType === 'fire' ? 'fire' : 'pierce_blood', hPt.x, hPt.y, ePt.x, ePt.y);
    }
    r.exposedTurns = 1;
    vfx.addTrauma(0.55); sfx.multiHit(hitCount);
    addFloaterAt('EXPOSTO (1t)!', '#ff5978', hPt.x, hPt.y - 14);
    notes.push(`${skill.name} (${hitCount} golpes aleatorios: ${totalDmgAll} dano; Exposto 1t)!`);
  } else if (skill.type === 'berzerk_undying_strike') {
    const missMult = (skill.mult || 1.48) * (1 + (1 - r.hp / Math.max(1, r.maxHp)) * 0.90);
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, missMult).dmg;
      vfx.spawnEffect('pierce_blood', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    const hl = healHero(totalDmgAll * 0.25);
    sfx.heavySlash();
    addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    notes.push(`${skill.name} (${totalDmgAll} dano, +${hl} HP)!`);
  } else if (skill.type === 'berzerk_scourge') {
    const selfDebs = Object.values(r.heroDebuffs || {}).filter((v) => v > 0).length;
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const enDebs = (e.poison > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
      const scMult = (skill.mult || 1.35) * (1 + (selfDebs + enDebs) * 0.35);
      totalDmgAll += computeDamageHit(skill, tIdx, scMult).dmg;
      vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.heavySlash();
    notes.push(`${skill.name} (${totalDmgAll} dano amplificado por penalidades)!`);
  } else if (skill.type === 'berzerker_ult') {
    const uMult = (skill.mult || 2.55) * (1 + (1 - r.hp / Math.max(1, r.maxHp)) * 0.60);
    r.undyingUsed = false;
    const hl = healHero(r.maxHp * 0.35);
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, uMult, true, true).dmg;
      if (e.hp > 0) { e.bleed = Math.max(e.bleed, 3); e.burn = Math.max(e.burn, 3); }
      vfx.spawnEffect('fire', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT RAGNAROK SANGRENTO (${totalDmgAll} dano, +${hl} HP, Recusa renovada)!`);
  } else if (skill.type === 'totem_slam') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx).dmg;
      if (e.hp > 0 && skill.applyBleed) e.bleed = Math.max(e.bleed, skill.applyBleed);
      vfx.spawnEffect(skill.attackType === 'fire' ? 'fire' : 'earth', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    let pulseNotes = '';
    if ((r.summons || []).some((s) => s && s.hp > 0 && s.kind === 'totem_animal')) {
      const hl = healHero(r.maxHp * 0.15);
      addFloaterAt(`TOTEM +${hl} HP`, '#66e693', hPt.x, hPt.y - 14);
      pulseNotes += ` +${hl} HP Animal`;
    }
    if ((r.summons || []).some((s) => s && s.hp > 0 && s.kind === 'totem_war')) {
      let warBlast = 0;
      getLivingEnemyIndices().forEach((eIdx) => {
        const te = r.enemies[eIdx];
        warBlast += dealDamageToEnemy(te, Math.max(3, Math.round(eff.atk * 0.85)));
      });
      pulseNotes += ` +${warBlast} Explosao Guerra`;
    }
    sfx.earth();
    notes.push(`${skill.name} (${totalDmgAll} dano${pulseNotes})!`);
  } else if (skill.type === 'totemic_ult') {
    summonCustomCreature('totem_animal');
    summonCustomCreature('totem_war');
    const hl = healHero(r.maxHp * 0.35);
    targets.forEach((tIdx) => {
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, true, true).dmg;
      vfx.spawnEffect('earth', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    vfx.addTrauma(0.9); vfx.addHitStop(6); sfx.ultimate();
    notes.push(`ULT SANTUARIO DOS ANCESTRAIS (2 Totens + +${hl} HP + ${totalDmgAll} dano)!`);
  } else if (skill.type === 'peasant_steal') {
    let stolen = 0;
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      totalDmgAll += computeDamageHit(skill, tIdx, null, false, true).dmg;
      const g = 8 + r.floor * 4;
      r.gold += g; stolen += g;
      if (tryApplyStun(e, skill.stunChance || 0.5)) { addFloaterAt('STUN!', '#f7d547', ePt.x, ePt.y - 16); }
      vfx.spawnEffect('coin_burst', hPt.x, hPt.y, ePt.x, ePt.y);
    });
    sfx.treasure();
    notes.push(`Chave Mestra (${totalDmgAll} dano, roubou +${stolen}g)!`);
  }

  // Passivas modulares dos Ramos de Prestigio
  if (r.flags.has('wl_blood_pact') && targets.length > 0 && (skill.mp || 0) > 0 && r.hp > 2) {
    const hpPaid = Math.max(1, Math.round(r.hp * 0.04));
    r.hp = Math.max(1, r.hp - hpPaid);
    if (r.flags.has('wl_pain_power')) { r.dodgeFury = 1; grantedDodgeFury = true; }
    notes.push(`[-${hpPaid} HP Pacto]`);
  }
  if (r.flags.has('nc_corpse_explosion') && skill.category === 'magic' && (skill.mp || 0) > 0 && Math.random() < 0.40) {
    summonCustomCreature('zombie');
    notes.push('[Ergueu Zumbi]');
  }
  if (skill.healSummons && r.summons.length > 0) {
    r.summons.forEach((sm) => { sm.hp = Math.min(sm.maxHp, sm.hp + skill.healSummons); });
  }
  if ((r.flags.has('ar_repair_on_skill') || r.flags.has('sg_start_spirit') || r.flags.has('mech_med_protocol') || r.flags.has('ht_lone_companion')) && r.summons.length > 0) {
    const rep = r.flags.has('mech_med_protocol') ? 14 : 12;
    r.summons.forEach((sm) => { sm.hp = Math.min(sm.maxHp, sm.hp + rep); });
    if (r.flags.has('mech_med_protocol') && (skill.mp || 0) > 0) r.shield += 10;
  }
  if (r.flags.has('am_mana_ward') && skill.category === 'magic' && (skill.mp || 0) > 0) {
    r.shield += 12;
  }
  if (r.flags.has('pr_redeem_buff') && (skill.healBase || skill.healPct || skill.shieldBase)) {
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    r.dodgeFury = 1; grantedDodgeFury = true;
  }
  if ((skill.applyAcid || r.flags.has('al_acid_coating')) && skill.type !== 'acid_splash' && skill.type !== 'alch_bomb') {
    const acTurns = skill.applyAcid || 2;
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e && e.hp > 0) e.acid = Math.max(e.acid || 0, acTurns); });
  }
  if (r.flags.has('merc_serrated_poison') && skill.category === 'physical') {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e && e.hp > 0) { e.bleed = Math.max(e.bleed, 2); e.poison = Math.max(e.poison, 2); } });
  }
  if (r.flags.has('pal_holy_burn') && (atkType === 'holy' || skill.holy || r.flags.has('pal_holy_strikes'))) {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e && e.hp > 0) e.burn = Math.max(e.burn, 2); });
  }
  if (r.flags.has('am_elem_catalyst') && skill.category === 'magic' && targets.length > 0) {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      if (e && e.hp > 0) {
        if (Math.random() < 0.5) e.burn = Math.max(e.burn, 2);
        else e.chill = Math.max(e.chill, 2);
      }
    });
  }
  if (skill.id === 'cl_base' && r.flags.has('iq_basic_accuse')) {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e && e.hp > 0) { e.burn = Math.max(e.burn, 2); e.chill = Math.max(e.chill, 2); } });
  }
  if (skill.id === 'rg_base' && r.flags.has('rg_basic_poison')) {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      if (e && e.hp > 0 && Math.random() < 0.7) {
        e.poison = Math.max(e.poison, 3);
        const ePt = getEnemyPoint(tIdx);
        vfx.spawnEffect('poison', hPt.x, hPt.y, ePt.x, ePt.y);
      }
    });
  }
  if (skill.id === 'bx_base' && r.flags.has('bx_basic_curse')) {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e.hp > 0) { e.poison = Math.max(e.poison, 2); e.burn = Math.max(e.burn, 2); } });
  }
  if (r.flags.has('rn_trap_chill') && skill.mp > 0) {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e.hp > 0) e.chill = Math.max(e.chill, 2); });
  }
  if ((r.flags.has('ht_trap_master') || r.flags.has('ht_ammo_imbue')) && skill.mp > 0) {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e && e.hp > 0) tryApplyStun(e, 0.18); });
  }

  // Modificacoes de Prestigio e Sets
  if (skill.cleanse || eff.seraphPurify) {
    const hadDebuff = Object.values(r.heroDebuffs).some((v) => v > 0);
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    if (hadDebuff) { vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y); notes.push('purificou'); }
  }
  if (r.flags.has('paladin_grace') && (skill.holy || skill.cleanse || skill.type === 'shield_heal')) { r.mp = Math.min(r.maxMp, r.mp + 4); r.shield += 8; }
  if (skill.applyBleed && skill.type !== 'pierce_bleed') {
    targets.forEach((tIdx) => { const e = r.enemies[tIdx]; if (e.hp > 0) e.bleed = Math.max(e.bleed, skill.applyBleed); });
  }
  if (r.flags.has('mg_rock_shield') && (skill.element === 'water' || skill.element === 'earth')) {
    r.shield += 10; vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
  }
  if ((skill.summonsElemental || (r.flags.has('ev_spell_summon') && skill.category === 'magic')) && (skill.mp || 0) > 0 && !['summon_golem', 'evoker_occult_summon', 'evoker_planar_pulse'].includes(skill.type)) {
    if (r.summons.length < MAX_SUMMONS) {
      const sm = summonElementalFor(skill.element || atkType || 'fire');
      notes.push(`[Evocou ${sm.name}]`);
    } else {
      const injured = [...r.summons].sort((a, b) => a.hp - b.hp)[0];
      if (injured) injured.hp = Math.min(injured.maxHp, injured.hp + Math.round(injured.maxHp * 0.15));
    }
  }
  if (skill.comboChain && skill.type !== 'assassin_combo') {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      if (!e || e.hp <= 0) return;
      if (e.stun > 0) {
        e.bleed = Math.max(e.bleed, 3); dealDamageToEnemy(e, Math.round(eff.atk * 0.55));
        if (r.flags.has('as_death_mark')) r.nextCritGuaranteed = true;
        if (r.flags.has('as_combo_mp') && !r.turnMpFlags.combo) { r.turnMpFlags.combo = true; r.mp = Math.min(r.maxMp, r.mp + 4); }
      } else if (e.poison > 0 && tryApplyStun(e, 0.65)) {
        if (r.flags.has('as_death_mark')) r.nextCritGuaranteed = true;
        if (r.flags.has('as_combo_mp') && !r.turnMpFlags.combo) { r.turnMpFlags.combo = true; r.mp = Math.min(r.maxMp, r.mp + 4); }
      }
    });
  }
  if (skill.elementalImbue || r.flags.has('tr_elem_imbue')) {
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      if (!e || e.hp <= 0) return;
      const roll = Math.random();
      if (roll < 0.34) e.burn = Math.max(e.burn, 2);
      else if (roll < 0.67) e.chill = Math.max(e.chill, 2);
      else dealDamageToEnemy(e, Math.round(eff.atk * 0.35));
    });
  }

  if (skill.id === 'dr_base' && r.flags.has('dr_pack_whip') && r.summons.length > 0) {
    r.summons.forEach((sm) => { if (sm && sm.hp > 0) sm.hp = Math.min(sm.maxHp, sm.hp + Math.max(2, Math.round(sm.maxHp * 0.15))); });
  }
  if (!grantedDodgeFury) r.dodgeFury = 0;
  r.pkmnSubmenu = 'moves';
  const transformed = checkBossPhaseTransitions();
  ensureValidTarget();
  const actionSummary = notes.join(' | ') || `${skill.name} executada!`;
  if (!transformed) setLog(actionSummary);
  showCombatActionBanner(heroPres.emoji, getHeroDisplayName(), skill.name, actionSummary, 'hero', isUltimate ? 1850 : 1500);
  updateGameUI();

  const seq = combatSeq;
  if (getLivingEnemyIndices().length === 0) {
    setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, 520);
    return;
  }

  // Ritmo mobile legivel e agil: tempo exato do impacto e animacao antes das Evocacoes/Monstros agirem
  const heroPauseMs = combatMs((transformed || isUltimate) ? 840 : 620);
  setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) runSummonsAttackPhase(); }, heroPauseMs);
}

// Fase automatica das Evocacoes: cada evocacao viva ataca com golpe basico do seu elemento!
function runSummonsAttackPhase() {
  const r = state.run;
  if (!r || r.mode !== 'combat') return;
  const seq = combatSeq;
  const livingSummons = r.summons.filter((s) => s && s.hp > 0);
  if (livingSummons.length === 0) {
    enemyTurnPhase();
    return;
  }

  let delay = 0;
  livingSummons.forEach((sm, sIdx) => {
    setTimeout(() => {
      if (!state.run || state.run.mode !== 'combat' || combatSeq !== seq || sm.hp <= 0) return;
      const sPt = getSummonPoint(sIdx);
      const hPt = getHeroPoint();
      if (sm.isTotem) {
        playSummonAnim(sIdx, 'roar', 22);
        vfx.spawnSkillSprite('totem', 'rising', sPt.x, sPt.y, hPt.x, hPt.y - 18, '#ffd166', 42);
        sfx.playSkillSound(`totem_${sm.kind}`, 'totem');
        if (sm.kind === 'totem_animal') {
          const hl = healHero(r.maxHp * 0.10);
          let curedNote = '';
          if (r.flags.has('tot_bear_ward')) {
            const dk = ['poison', 'burn', 'bleed', 'chill'].find((k) => (r.heroDebuffs[k] || 0) > 0);
            if (dk) { r.heroDebuffs[dk] = 0; curedNote = ' e purificou 1 penalidade'; }
          }
          vfx.spawnEffect('heal', sPt.x, sPt.y, hPt.x, hPt.y);
          addFloaterAt(`TOTEM +${hl} HP`, '#66e693', hPt.x, hPt.y - 12);
          const msg = `${sm.name} emanou Pulso Vital (+${hl} HP${curedNote})!`;
          setLog(msg);
          showCombatActionBanner('🗿', sm.name, 'Pulso Vital', `+${hl} HP${curedNote}`, 'summon', 1200);
        } else if (sm.kind === 'totem_war') {
          vfx.spawnEffect('fury', sPt.x, sPt.y, hPt.x, hPt.y);
          addFloaterAt('TOTEM +ATQ/CRIT', '#ff944d', sPt.x, sPt.y - 10);
          const msg = `${sm.name} irradiou Aura de Guerra (+32% ATQ, +15% Critico)!`;
          setLog(msg);
          showCombatActionBanner('🗿', sm.name, 'Aura de Guerra', 'Mantem bonus ofensivo ativo', 'summon', 1200);
        }
        updateGameUI();
        return;
      }
      if (sm.isMedBot) {
        const medMult = (r.branchChoices && r.branchChoices[19] === 'B' && r.prestigeId === 'mechanic') ? 2 : 1;
        const hl = healHero((8 + r.floor * 2) * medMult * (1 + eff.healPower));
        r.shield += sm.shieldPerTurn || 10;
        addFloaterAt(`MED +${hl} HP`, '#4fd1e8', hPt.x, hPt.y - 12);
      }
      const targetIdx = ensureValidTarget();
      if (targetIdx < 0) return;
      const e = state.run.enemies[targetIdx];
      const ePt = getEnemyPoint(targetIdx);

      const hasDoubleFlag = r.flags.has('ev_double_strike') || r.flags.has('ev_symbiotic_double') || r.flags.has('peasant_pack_love');
      const hits = (hasDoubleFlag && (e.burn > 0 || e.chill > 0 || e.stun > 0 || e.poison > 0 || (e.acid || 0) > 0)) ? 2 : 1;
      let tm = getEffectiveTypeMatch(sm.element, e.types);
      if (sm.secondaryElement || r.flags.has('ev_prismatic_summons')) {
        const tm2 = getEffectiveTypeMatch(sm.secondaryElement || 'lightning', e.types);
        if (tm2.mult > tm.mult) tm = tm2;
        if (r.flags.has('ev_prismatic_summons')) {
          if (sm.element === 'fire' || sm.element === 'cursed') e.burn = Math.max(e.burn, 2);
          else if (sm.element === 'water') e.chill = Math.max(e.chill, 2);
          else if (sm.element === 'poison') e.poison = Math.max(e.poison, 2);
        }
      }
      const loneMult = (r.flags.has('ht_lone_companion') && livingSummons.length === 1) ? 1.55 : 1.0;
      let smDef = (sm.dmgStyle === 'magic' ? (e.mdef ?? e.def) : e.def);
      if ((e.acid || 0) > 0) smDef *= 0.74;
      const raw = calcBulbapediaDamage({
        attackerLevel: 11 + Math.max(r.level || 0, r.floor || 1),
        power: 56 * hits,
        atkStat: sm.atk * loneMult,
        defStat: smDef,
        stabMult: 1.08,
        typeMult: tm.mult,
        otherMult: getCombatOvertimeMult(r),
        randomMult: rollBulbapediaRandom(),
      });
      const dealt = dealDamageToEnemy(e, raw);
      if (!sm.isMedBot && sm.shieldPerTurn > 0) r.shield += sm.shieldPerTurn;
      if ((r.flags.has('bx_summon_leech') || r.flags.has('wl_start_imp')) && dealt > 0) healHero(Math.max(1, Math.round(dealt * 0.12)));

      const smSpriteMap = {
        fire: 'fireball',
        water: 'ice_shard',
        earth: 'boulder',
        lightning: 'thunder',
        poison: 'flask_acid',
        holy: 'cross',
        cursed: 'skull',
      };
      const smSprKey = sm.isMedBot || String(sm.sprite).includes('bot')
        ? 'gear'
        : (String(sm.sprite).includes('pet_') ? 'paw' : (smSpriteMap[sm.element] || 'claw'));
      playSummonAnim(sIdx, sm.dmgStyle === 'magic' ? 'shoot' : 'attack', 24);
      playEnemyAnim(targetIdx, 'hurt', 20);
      vfx.spawnSkillSprite(smSprKey, sm.dmgStyle === 'magic' ? 'projectile' : 'thrust', sPt.x, sPt.y - 10, ePt.x, ePt.y - 14, '#7ce8ff', 42);
      vfx.spawnEffect(getVfxForType(sm.element, 'fire'), sPt.x, sPt.y, ePt.x, ePt.y);
      sfx.playSkillSound(`summon_${sm.sprite}`, smSprKey);
      const tag = formatTypeRelTag(tm);
      addFloaterAt(`${sm.name.split(' ')[0]} -${dealt}${tag}`, '#4fd1e8', ePt.x, ePt.y);
      const tr = checkBossPhaseTransitions();
      const smMoveName = sm.isMedBot ? 'Protocolo Medico e Disparo' : `Investida de ${COMBAT_TYPES[sm.element].name}`;
      const smMsg = `${sm.name} usou ${smMoveName} em ${e.name} (-${dealt} ${COMBAT_TYPES[sm.element].name}${tag})!`;
      if (!tr) setLog(smMsg);
      showCombatActionBanner('🐾', sm.name, smMoveName, `-${dealt} HP em ${e.name}${tag}`, 'summon', 1250);
      ensureValidTarget();
      updateGameUI();
    }, delay);
    delay += combatMs(540);
  });

  setTimeout(() => {
    if (!state.run || state.run.mode !== 'combat' || combatSeq !== seq) return;
    if (getLivingEnemyIndices().length === 0) {
      winCombat();
    } else {
      enemyTurnPhase();
    }
  }, delay + combatMs(110));
}

// Fase dos Inimigos: DOTs + cada inimigo vivo age em sequencia (com chance de atingir Evocacoes!)
function enemyTurnPhase() {
  const r = state.run;
  if (!r || r.mode !== 'combat') return;
  const seq = combatSeq;
  const hPt = getHeroPoint();

  // 1. DOTs proporcionais ao HP Maximo (Bulbapedia: 1/16 Queima, 1/12 Veneno, N/16 Sangramento progressivo)
  const dotEvents = [];
  r.enemies.forEach((e, idx) => {
    if (!e || e.hp <= 0) return;
    let dot = 0;
    if (e.poison > 0) { dot += calcEnemyDotTick(e, 'poison', r); e.poison -= 1; }
    if (e.burn > 0) { dot += calcEnemyDotTick(e, 'burn', r); e.burn -= 1; }
    if (e.bleed > 0) {
      e.bleedTicks = Math.min(3, (e.bleedTicks || 0) + 1);
      dot += calcEnemyDotTick(e, 'bleed', r, e.bleedTicks);
      e.bleed -= 1;
      if (e.bleed <= 0) e.bleedTicks = 0;
    } else {
      e.bleedTicks = 0;
    }
    if ((e.acid || 0) > 0) { dot += calcEnemyDotTick(e, 'acid', r); e.acid -= 1; }
    e.intent = computeEnemyIntent(e);
    if (dot > 0) {
      const ePt = getEnemyPoint(idx);
      e.hp = Math.max(0, e.hp - dot);
      if (r.flags.has('nc_dot_leech')) healHero(Math.max(1, Math.round(dot * 0.28)));
      playEnemyAnim(idx, 'hurt', 18);
      vfx.spawnSkillSprite('flask_acid', 'rising', ePt.x, ePt.y, ePt.x, ePt.y - 12, '#72ef8a', 36);
      vfx.spawnParticles(ePt.x, ePt.y, '#f08c2e', 10, 2.5, -0.05, 3);
      sfx.dotTick();
      addFloaterAt(`-${dot} DOT`, '#f08c2e', ePt.x, ePt.y);
      dotEvents.push(`${e.name} -${dot} HP`);
    }
    e.shield = 0;
  });
  checkBossPhaseTransitions();

  if (getLivingEnemyIndices().length === 0) {
    if (dotEvents.length > 0) {
      const dMsg = `Dano continuo derrotou o oponente (${dotEvents.join(', ')})!`;
      setLog(dMsg);
      showCombatActionBanner('☠️', 'Penalidades', 'Dano Continuo', dotEvents.join(', '), 'status', 1100);
    }
    updateGameUI();
    setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, 500);
    return;
  }

  // 2. DOTs proporcionais a Vida Maxima no Heroi (com progressao Toxic no Sangramento)
  let heroDot = 0;
  if (r.heroDebuffs.poison > 0) { heroDot += calcHeroDotTick(r, 'poison'); r.heroDebuffs.poison -= 1; }
  if (r.heroDebuffs.burn > 0) { heroDot += calcHeroDotTick(r, 'burn'); r.heroDebuffs.burn -= 1; }
  if (r.heroDebuffs.bleed > 0) {
    r.heroBleedTicks = Math.min(3, (r.heroBleedTicks || 0) + 1);
    heroDot += calcHeroDotTick(r, 'bleed', r.heroBleedTicks);
    r.heroDebuffs.bleed -= 1;
    if (r.heroDebuffs.bleed <= 0) r.heroBleedTicks = 0;
  } else {
    r.heroBleedTicks = 0;
  }
  if (r.heroDebuffs.chill > 0) r.heroDebuffs.chill -= 1;
  if (heroDot > 0) {
    if (r.shield > 0) {
      const shAbs = Math.min(r.shield, Math.floor(heroDot * 0.50));
      r.shield -= shAbs;
      heroDot -= shAbs;
    }
    r.hp = Math.max(0, r.hp - heroDot);
    playHeroAnim('hurt', 18);
    vfx.spawnSkillSprite('skull', 'rising', hPt.x, hPt.y, hPt.x, hPt.y - 16, '#e84c88', 36);
    pulseUi('pkmn-hero-plate', 'ui-hit-pulse');
    sfx.dotTick();
    addFloaterAt(`-${heroDot} PEN`, '#e84c88', hPt.x, hPt.y);
    dotEvents.push(`${getHeroDisplayName()} -${heroDot} HP`);
    if (r.hp <= 0) {
      const revivedSync = handleHeroDeath(true);
      if (!revivedSync) return;
    }
  }

  if (dotEvents.length > 0) {
    const dotTxt = `Penalidades ativas: ${dotEvents.join(' | ')}.`;
    setLog(dotTxt);
    showCombatActionBanner('☠️', 'Penalidades Ativas', 'Efeito por Turno', dotEvents.join(' | '), 'status', 1100);
    updateGameUI();
  }

  // 3. Execucao sequencial e contemplativa de cada monstro vivo
  const actors = getLivingEnemyIndices();
  let step = 0;

  const runNextActor = () => {
    if (!state.run || state.run.mode !== 'combat' || combatSeq !== seq || state.run.hp <= 0) return;
    if (getLivingEnemyIndices().length === 0) {
      updateGameUI();
      setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, combatMs(760));
      return;
    }
    if (step >= actors.length) {
      finishTurnCycle();
      return;
    }

    const idx = actors[step++];
    const e = r.enemies[idx];
    if (!e || e.hp <= 0) {
      runNextActor();
      return;
    }

    executeSingleEnemyAction(idx);
    updateGameUI();
    if (!state.run || state.run.mode !== 'combat' || combatSeq !== seq || r.hp <= 0) return;
    if (getLivingEnemyIndices().length === 0) {
      setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, combatMs(520));
      return;
    }
    const actorPause = combatMs(actors.length >= 3 ? 560 : 650);
    setTimeout(runNextActor, actorPause);
  };

  if (dotEvents.length > 0) {
    setTimeout(runNextActor, combatMs(460));
  } else {
    runNextActor();
  }
}

function executeSingleEnemyAction(idx) {
  const r = state.run;
  const e = r.enemies[idx];
  const eff = getEffectiveStats(r);
  const hPt = getHeroPoint();
  const ePt = getEnemyPoint(idx);

  if (e.stun > 0) {
    const brokeCharge = (e.chargeStage || 0) > 0;
    e.stun -= 1;
    e.chargeStage = 0;
    e.turnCount += 1;
    e.intent = computeEnemyIntent(e);
    playEnemyAnim(idx, 'hurt', 18);
    sfx.stun();
    addFloaterAt(brokeCharge ? 'CARGA QUEBRADA!' : 'ATORDOADO', '#f7d547', ePt.x, ePt.y, brokeCharge);
    const stMsg = `${e.name} estava atordoado${brokeCharge ? ' e teve a carga interrompida' : ''} e perdeu o turno!`;
    setLog(stMsg);
    showCombatActionBanner('💫', e.name, 'Atordoado', brokeCharge ? 'Carga interrompida! Perdeu a acao.' : 'Perdeu a acao neste turno.', 'enemy', 1350);
    return;
  }
  if (e.stunImmune > 0) e.stunImmune -= 1;

  // Chefes crescem gradativamente ao longo dos turnos (+4% nos Andares 1..5; +5% a partir do Andar 6)
  if (e.isBoss && e.turnCount > 0 && e.turnCount % 2 === 0) {
    const bsRate = r.floor <= 5 ? 0.04 : 0.05;
    const atkStep = Math.max(1, Math.round(e.atk * bsRate));
    const magStep = Math.max(1, Math.round((e.mag ?? e.atk) * bsRate));
    e.atk += atkStep;
    e.mag = (e.mag ?? e.atk) + magStep;
    e.bossScaleStacks = (e.bossScaleStacks || 0) + atkStep;
    addFloaterAt(`+${atkStep} PODER`, '#ff944d', ePt.x, ePt.y - 20);
  }

  const intent = e.intent || computeEnemyIntent(e);
  const mMoveName = getMonsterMoveName(e, intent);
  const mPres = resolveMonsterPresentation(e, intent);
  e.turnCount += 1;

  if (intent.type === 'charge_1') {
    e.chargeStage = 1;
    if (intent.shield) e.shield += intent.shield;
    playEnemyAnim(idx, 'cast', 26);
    vfx.spawnSkillSprite('hourglass', 'rising', ePt.x, ePt.y, ePt.x, ePt.y - 22, '#ffcf4d', 46);
    vfx.spawnEffect('fury', ePt.x, ePt.y, ePt.x, ePt.y);
    sfx.playSkillSound(`${e.sprite}_charge1`, 'hourglass');
    addFloaterAt('CARGA 1/2', '#ffcf4d', ePt.x, ePt.y, true);
    const msg = `${e.name} usou ${mMoveName}: concentrou energia (1/2) e ganhou +${intent.shield || 0} Barreira!`;
    setLog(msg);
    showCombatActionBanner('⏳', e.name, mMoveName, `Carregando (1/2) +${intent.shield || 0} ESC`, 'enemy', 1450);
    e.intent = computeEnemyIntent(e);
    return;
  }

  if (intent.type === 'charge_2') {
    e.chargeStage = 2;
    playEnemyAnim(idx, 'roar', 28);
    vfx.spawnSkillSprite('hourglass', 'orbit', ePt.x, ePt.y, ePt.x, ePt.y - 18, '#ff5978', 50);
    vfx.spawnEffect('fury', ePt.x, ePt.y, ePt.x, ePt.y);
    vfx.addTrauma(0.35);
    sfx.bossRoar();
    addFloaterAt('CARGA 2/2!', '#ff5978', ePt.x, ePt.y, true);
    const msg = `${e.name} usou ${mMoveName} (2/2)! Proximo turno: ataque regenerativo!`;
    setLog(msg);
    showCombatActionBanner('⏳', e.name, mMoveName, 'Carga completa! Ataque + cura no proximo turno!', 'enemy', 1450);
    e.intent = computeEnemyIntent(e);
    return;
  }

  if (intent.type === 'summon_minion') {
    const m = spawnBossMinion(e);
    playEnemyAnim(idx, 'cast', 26);
    vfx.spawnSkillSprite('horn', 'rising', ePt.x, ePt.y, ePt.x, ePt.y - 24, '#c77dff', 48);
    sfx.playSkillSound(`${e.sprite}_summon`, 'horn');
    if (m) {
      addFloaterAt(`+${m.name.split(' ')[0]}!`, '#ff944d', ePt.x, ePt.y, true);
      setLog(`${e.name} usou ${mMoveName} e invocou ${m.name} para a batalha!`);
      showCombatActionBanner('🌀', e.name, mMoveName, `Invocou ${m.name}!`, 'enemy', 1450);
    } else {
      e.shield += 18;
      setLog(`${e.name} ergueu +18 Barreira!`);
      showCombatActionBanner('🛡️', e.name, 'Barreira Sombria', '+18 Barreira!', 'enemy', 1450);
    }
    e.intent = computeEnemyIntent(e);
    return;
  }

  if (intent.type === 'fury') {
    e.atk += intent.atkGain;
    e.mag = (e.mag ?? e.atk) + intent.atkGain;
    e.furyStacks = (e.furyStacks || 0) + intent.atkGain;
    e.furyCount = (e.furyCount || 0) + 1;
    playEnemyAnim(idx, 'roar', 26);
    vfx.spawnSkillSprite('axe', 'rising', ePt.x, ePt.y, ePt.x, ePt.y - 22, '#ff9f1c', 46);
    vfx.spawnEffect('fury', ePt.x, ePt.y, ePt.x, ePt.y);
    vfx.addTrauma(0.28);
    sfx.playSkillSound(`${e.sprite}_fury`, 'totem');
    addFloaterAt(`+${intent.atkGain} PODER!`, '#c280ff', ePt.x, ePt.y, true);
    setLog(`${e.name} usou ${mMoveName} (+${intent.atkGain} ATQ/MAG)!`);
    showCombatActionBanner('🔥', e.name, mMoveName, `+${intent.atkGain} ATQ e MAG!`, 'enemy', 1450);
    e.intent = computeEnemyIntent(e);
    return;
  }

  if (intent.type === 'regen_blast') {
    e.chargeStage = 0;
    if (e.canHeal && ((r.combatRound || 1) < 30)) {
      e.healsUsed = (e.healsUsed || 0) + 1;
      e.lastHealTurn = e.turnCount;
      const bossHeal = Math.max(8, Math.round(e.maxHp * (intent.healPct || 0.08)));
      e.hp = Math.min(e.maxHp, e.hp + bossHeal);
      vfx.spawnEffect('heal', ePt.x, ePt.y, ePt.x, ePt.y);
      addFloaterAt(`+${bossHeal} HP`, '#66e693', ePt.x, ePt.y - 14, true);
    }
  }

  if (intent.type === 'defend') {
    e.shield += intent.shield;
    vfx.spawnEffect('shield', ePt.x, ePt.y, ePt.x, ePt.y);
    sfx.shield();
    addFloaterAt(`+${intent.shield} ESC`, '#59a6ff', ePt.x, ePt.y);
  }

  // Sorteio uniforme entre o Jogador e todas as evocacoes vivas (mesma chance para cada alvo em campo!)
  const livingSummons = r.summons.map((s, i) => ({ s, i })).filter((x) => x.s && x.s.hp > 0);
  if (livingSummons.length > 0) {
    const targetPick = Math.floor(Math.random() * (livingSummons.length + 1)); // 0 = Jogador, 1..N = Evocacao
    if (targetPick > 0) {
      const chosen = livingSummons[targetPick - 1];
      const sm = chosen.s;
      const sPt = getSummonPoint(chosen.i);
      const hits = intent.hits || 1;
      const tm = getEffectiveTypeMatch(e.attackType, [sm.element]);
      const eLvSm = 10 + (e.level || getFloorExpectedLevel(r.floor));
      const rawOffSm = intent.style === 'magic' ? (e.mag ?? e.atk) : e.atk;
      const smDefEq = Math.round(2 + r.floor * 0.9 + (sm.isTotem ? 3 : 0));
      const stabSm = (e.attackType && normalizeType(e.attackType) !== 'neutral' && (e.types || []).includes(normalizeType(e.attackType))) ? 1.08 : 1.0;
      let totalSmDmg = 0;
      for (let h = 0; h < hits; h++) {
        totalSmDmg += calcBulbapediaDamage({
          attackerLevel: eLvSm,
          power: intent.power || 58,
          atkStat: rawOffSm,
          defStat: smDefEq,
          stabMult: stabSm,
          typeMult: tm.mult,
          statusAtkMult: getEnemyMoveStatusMult(e, intent.style),
          otherMult: getCombatOvertimeMult(r),
          randomMult: rollBulbapediaRandom(),
        });
      }
      sm.hp = Math.max(0, sm.hp - totalSmDmg);
      playEnemyAnim(idx, mPres.actorAnim, 24);
      playSummonAnim(chosen.i, 'hurt', 22);
      vfx.spawnSkillSprite(mPres.spriteKey, mPres.motion, ePt.x, ePt.y - 16, sPt.x, sPt.y - 12, mPres.accent, 44);
      vfx.spawnEffect(getVfxForType(e.attackType, 'slash'), ePt.x, ePt.y, sPt.x, sPt.y);
      sfx.playSkillSound(`${e.sprite}_${intent.type}`, mPres.spriteKey);
      const tag = formatTypeRelTag(tm);
      addFloaterAt(`-${totalSmDmg}${tag}`, '#ffb26b', sPt.x, sPt.y);
      if (sm.isTotem && r.flags.has('tot_splinter_revenge') && e.hp > 0) {
        const spl = dealDamageToEnemy(e, Math.max(3, Math.round(eff.atk * 1.10)));
        addFloaterAt(`FARPAS -${spl}`, '#ff944d', ePt.x, ePt.y - 14);
        checkBossPhaseTransitions();
      }
      if (sm.hp <= 0) {
        triggerCorpseExplosion(r, sm);
        r.summons = r.summons.filter((x) => x.hp > 0);
        syncHeroCaps(r);
        vfx.spawnParticles(sPt.x, sPt.y, '#4fd1e8', 18, 3.6, 0.05, 4);
        setLog(`${e.name} usou ${mMoveName} e destruiu ${sm.name} (-${totalSmDmg} HP) no seu lugar!`);
        showCombatActionBanner(mPres.emoji, e.name, mMoveName, `Destruiu ${sm.name} (-${totalSmDmg} HP)!`, 'enemy', 1450);
      } else {
        setLog(`${e.name} usou ${mMoveName} em ${sm.name} (-${totalSmDmg} HP, restam ${sm.hp}/${sm.maxHp})!`);
        showCombatActionBanner(mPres.emoji, e.name, mMoveName, `${sm.name} sofreu -${totalSmDmg} HP`, 'enemy', 1450);
      }
      if (e.chill > 0) e.chill -= 1;
      e.intent = computeEnemyIntent(e);
      return;
    }
  }

  // Esquiva Ilusoria
  if (r.illusions > 0) {
    r.illusions -= 1;
    playEnemyAnim(idx, 'attack', 20); playHeroAnim('dodge', 24);
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('lightning', hPt.x, hPt.y, ePt.x, ePt.y);
    sfx.illusion(); setTimeout(() => sfx.lightning(), 90);
    addFloaterAt('ILUSAO!', '#9c4ce8', hPt.x, hPt.y, true);
    const tm = getEffectiveTypeMatch('lightning', e.types);
    const ilMult = r.flags.has('tr_strong_illusion') ? 1.10 : 0.75;
    const counter = dealDamageToEnemy(e, Math.round(Math.max(eff.atk, eff.mag) * ilMult * tm.mult));
    if (r.flags.has('tr_illusion_counter')) r.shield += 10;
    playEnemyAnim(idx, 'hurt', 18);
    addFloaterAt(`-${counter} RAIO`, '#4fd1e8', ePt.x, ePt.y);
    if (r.flags.has('tr_illusion_counter') && !(r.turnMpFlags && r.turnMpFlags.illus)) {
      if (!r.turnMpFlags) r.turnMpFlags = { crit: false, combo: false, illus: false };
      r.turnMpFlags.illus = true;
      r.mp = Math.min(r.maxMp, r.mp + 4);
    }
    vfx.spawnSkillSprite(mPres.spriteKey, mPres.motion, ePt.x, ePt.y - 16, hPt.x, hPt.y - 18, mPres.accent, 42);
    checkBossPhaseTransitions();
    setLog(`Clone Ilusorio anulou ${mMoveName} de ${e.name} e contra-atacou (-${counter})!`);
    showCombatActionBanner('🪞', getHeroDisplayName(), 'Clone Ilusorio', `Anulou ${mMoveName} e devolveu -${counter}!`, 'hero', 1450);
    e.intent = computeEnemyIntent(e);
    return;
  }

  // Precisao da Habilidade x Estagios Liquidos de Precisao/Esquiva da Bulbapedia (3 / (3 + estagio), teto 70% esquiva!)
  let evaStages = 0;
  if (r.evasiveTurn > 0) evaStages += 1;
  if ((r.evadeBonusTurn || 0) >= 0.28) evaStages += 2;
  else if ((r.evadeBonusTurn || 0) > 0) evaStages += 1;
  const moveAcc = (r.exposedTurns || 0) > 0 ? 1.0 : (intent.acc || 1.0);
  const stageHitMult = (r.exposedTurns || 0) > 0 ? 1.0 : getBulbapediaAccEvaMult(-evaStages);
  const hitProb = (r.exposedTurns || 0) > 0
    ? 1.0
    : Math.max(0.30, Math.min(1.0, moveAcc * stageHitMult * (1 - eff.dodge)));
  if (Math.random() >= hitProb) {
    playEnemyAnim(idx, 'attack', 20); playHeroAnim('dodge', 24);
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y); sfx.dodge();
    addFloaterAt('ESQUIVA!', '#4fd1e8', hPt.x, hPt.y, true);
    let extra = '';
    if (r.flags.has('w_dodge_fury')) { r.dodgeFury = 1; extra += ' (+25% ATQ!)'; }
    if (r.flags.has('as_dodge_crit')) {
      r.nextCritGuaranteed = true;
      r.mp = Math.min(r.maxMp, r.mp + 4);
      extra += ' (Critico pronto!)';
    }
    if (eff.weaponEffect === 'dodge' || r.flags.has('w_dodge_counter') || r.flags.has('tr_illusion_counter') || r.flags.has('as_dodge_shield_counter') || r.flags.has('merc_vengeful_counter') || (r.retaliateMult || 0) > 0) {
      const hasSkillCounter = r.flags.has('w_dodge_counter') || r.flags.has('tr_illusion_counter') || r.flags.has('as_dodge_shield_counter') || r.flags.has('merc_vengeful_counter') || (r.retaliateMult || 0) > 0;
      const cMult = r.flags.has('as_dodge_shield_counter') ? 1.10 : (r.flags.has('merc_vengeful_counter') ? 0.95 : (hasSkillCounter ? Math.max(0.85, r.retaliateMult || 0) : 0.55));
      const cDmg = dealDamageToEnemy(e, Math.round(Math.max(eff.atk, eff.mag) * cMult));
      if (r.flags.has('as_dodge_shield_counter')) r.shield += 14;
      if (r.flags.has('bb_counter_bleed_heal') && e.hp > 0) { e.bleed = Math.max(e.bleed, 2); healHero(7); }
      vfx.spawnEffect('slash', hPt.x, hPt.y, ePt.x, ePt.y); playEnemyAnim(idx, 'hurt', 18); sfx.slash();
      addFloaterAt(`CONTRA -${cDmg}`, '#f7d547', ePt.x, ePt.y);
      if (r.flags.has('tr_illusion_counter') && !(r.turnMpFlags && r.turnMpFlags.illus)) {
        if (!r.turnMpFlags) r.turnMpFlags = { crit: false, combo: false, illus: false };
        r.turnMpFlags.illus = true;
        r.mp = Math.min(r.maxMp, r.mp + 5);
        r.shield += 10;
      }
      extra += ` Contra (-${cDmg})!`;
    }
    vfx.spawnSkillSprite(mPres.spriteKey, mPres.motion, ePt.x, ePt.y - 16, hPt.x, hPt.y - 18, mPres.accent, 42);
    checkBossPhaseTransitions();
    setLog(`${getHeroDisplayName()} esquivou de ${mMoveName} (${e.name})!${extra}`);
    showCombatActionBanner('💨', getHeroDisplayName(), 'Esquiva!', `Evitou ${mMoveName} de ${e.name}!${extra}`, 'hero', 1450);
    e.intent = computeEnemyIntent(e);
    return;
  }

  // Ataque direto no Heroi (DEF Fisica vs DEF Magica + tipos defensivos do Capacete + Armadura!)
  playEnemyAnim(idx, mPres.actorAnim, 26);
  playHeroAnim('hurt', (intent.type === 'heavy' || intent.type === 'regen_blast') ? 26 : 20);
  pulseUi('pkmn-hero-plate', 'ui-hit-pulse');

  const isMagicMove = intent.style === 'magic';
  const heroDefStat = isMagicMove ? eff.mdef : eff.def;
  const tmHero = getEffectiveTypeMatch(e.attackType, eff.playerTypes);
  const hits = intent.hits || 1;
  const eLvHero = 10 + (e.level || getFloorExpectedLevel(r.floor));
  const rawEnemyOff = isMagicMove ? (e.mag ?? e.atk) : e.atk;
  const enemyStab = (e.attackType && normalizeType(e.attackType) !== 'neutral' && (e.types || []).includes(normalizeType(e.attackType))) ? 1.08 : 1.0;
  const enemyStatusMult = getEnemyMoveStatusMult(e, intent.style);
  let totalTaken = 0;
  let totalReflected = 0;
  for (let h = 0; h < hits; h++) {
    let dmg = calcBulbapediaDamage({
      attackerLevel: eLvHero,
      power: intent.power || 58,
      atkStat: rawEnemyOff,
      defStat: heroDefStat,
      stabMult: enemyStab,
      typeMult: tmHero.mult,
      statusAtkMult: enemyStatusMult,
      otherMult: getCombatOvertimeMult(r),
      randomMult: rollBulbapediaRandom(),
    });
    let passiveRed = eff.dmgReduction;
    const hasAliveSummon = r.summons.some((s) => s && s.hp > 0);
    if ((r.flags.has('peasant_pack_love') || r.flags.has('ev_symbiotic') || r.flags.has('ev_symbiotic_double') || r.flags.has('bx_link')) && hasAliveSummon) {
      passiveRed += r.flags.has('peasant_pack_love') ? 0.25 : ((r.flags.has('ev_symbiotic') || r.flags.has('ev_symbiotic_double')) ? 0.18 : 0.12);
    }
    if (r.flags.has('tot_bear_ward') && r.summons.some((s) => s && s.hp > 0 && s.kind === 'totem_animal')) {
      passiveRed += 0.20;
    }
    const cappedRed = Math.min(0.52, passiveRed) + (r.guardDmgReduction || 0);
    dmg = Math.max(1, Math.round(dmg * (1 - Math.min(0.70, cappedRed))));
    if ((r.exposedTurns || 0) > 0) dmg = Math.round(dmg * 1.20);
    if (eff.reflectPct > 0) totalReflected += Math.max(1, Math.round(dmg * eff.reflectPct));
    if (r.shield > 0) { const abs = Math.min(r.shield, dmg); r.shield -= abs; dmg -= abs; }
    r.hp = Math.max(0, r.hp - dmg);
    totalTaken += dmg;
  }

  let mpDrainMsg = '';
  if (intent.type === 'drain_mp' && intent.mpDrain > 0) {
    const drained = Math.min(r.mp, intent.mpDrain);
    r.mp = Math.max(0, r.mp - drained);
    if (drained > 0) {
      addFloaterAt(`-${drained} MP`, '#8a9eff', hPt.x, hPt.y - 16, true);
      mpDrainMsg = ` Drenou ${drained} MP!`;
    }
  }

  if (totalTaken > 0) {
    if (r.flags.has('bb_rage_on_hit')) r.barbRageStacks = Math.min(5, (r.barbRageStacks || 0) + 1);
    const hasDirectCounter = r.flags.has('bb_thorns_counter') || r.flags.has('merc_vengeful_counter') || (r.retaliateMult || 0) > 0;
    if (hasDirectCounter && e.hp > 0) {
      let retMult = r.flags.has('merc_vengeful_counter') ? 0.95 : (r.flags.has('bb_thorns_counter') ? 0.80 : 0);
      if ((r.retaliateMult || 0) > 0) retMult = Math.max(retMult * (r.retaliateMult >= 1.4 ? 1.8 : 1.15), r.retaliateMult);
      if (r.flags.has('bb_counter_bleed_heal')) retMult *= 1.25;
      const retDmg = dealDamageToEnemy(e, Math.max(3, Math.round(eff.atk * retMult)));
      if (r.flags.has('bb_counter_bleed_heal')) { if (e.hp > 0) e.bleed = Math.max(e.bleed, 2); if (r.hp > 0) healHero(7); }
      vfx.spawnEffect('slash', hPt.x, hPt.y, ePt.x, ePt.y);
      addFloaterAt(`REVIDE -${retDmg}!`, '#ffae2b', ePt.x, ePt.y - 12);
      checkBossPhaseTransitions();
    }
  }
  if (totalReflected > 0) {
    dealDamageToEnemy(e, totalReflected);
    addFloaterAt(`REFLETE -${totalReflected}`, '#deb887', ePt.x, ePt.y);
    checkBossPhaseTransitions();
  }
  if (eff.glacierChill) e.chill = Math.max(e.chill, 2);

  if (intent.type === 'multi') {
    vfx.spawnMultiHit(ePt.x, ePt.y, hPt.x, hPt.y, hits, mPres.spriteKey);
    vfx.addTrauma(0.34);
    sfx.playSkillSound(`${e.sprite}_multi`, mPres.spriteKey);
  } else {
    const fxKind = (intent.type === 'heavy' || intent.type === 'regen_blast')
      ? (e.isBoss ? 'boss_blast' : 'pierce_blood')
      : (intent.type === 'drain_mp' ? 'shadow_combo' : getVfxForType(e.attackType, 'slash'));
    vfx.spawnSkillSprite(mPres.spriteKey, mPres.motion, ePt.x, ePt.y - 16, hPt.x, hPt.y - 18, mPres.accent, (intent.type === 'heavy' || intent.type === 'regen_blast') ? 54 : 44);
    vfx.spawnEffect(fxKind, ePt.x, ePt.y, hPt.x, hPt.y);
    vfx.addTrauma((intent.type === 'heavy' || intent.type === 'regen_blast') ? 0.6 : 0.28);
    sfx.playSkillSound(`${e.sprite}_${intent.type}`, mPres.spriteKey);
  }

  const tag = formatTypeRelTag(tmHero);
  const col = totalTaken === 0 ? '#4fd1e8' : (tmHero.relation === 'super' ? '#ff3b52' : (tmHero.relation === 'resist' ? '#8ae8ff' : '#e33b4f'));
  addFloaterAt(totalTaken > 0 ? `-${totalTaken}${tag}` : 'BLOQ!', col, hPt.x, hPt.y, intent.type === 'heavy' || intent.type === 'regen_blast' || tmHero.relation === 'super');

  let debuffMsg = '';
  const debuffExtra = (r.floorMod && r.floorMod.debuffBonus) || 0;
  if (intent.type === 'debuff' || (totalTaken > 0 && e.trait && Math.random() < 0.3 + debuffExtra)) {
    const t = e.trait || 'chill';
    r.heroDebuffs[t] = 2;
    if (r.flags.has('wl_pain_power')) r.dodgeFury = 1;
    const names = { poison: 'Veneno', burn: 'Queimadura', bleed: 'Sangramento', chill: 'Congelamento' };
    debuffMsg = ` Aplicou ${names[t]}!`;
  }

  const atkTypeName = COMBAT_TYPES[normalizeType(e.attackType)].name;
  const styleLbl = isMagicMove ? 'MAG' : 'FIS';
  const blastNote = intent.type === 'regen_blast' ? ' + regenerou HP!' : '!';
  const fullEnemyMsg = `${e.name} usou ${mMoveName} [${styleLbl} ${atkTypeName}] (-${totalTaken} HP${tag})${blastNote}${mpDrainMsg}${debuffMsg}`;
  setLog(fullEnemyMsg);
  showCombatActionBanner(mPres.emoji, e.name, mMoveName, `-${totalTaken} HP (${styleLbl} ${atkTypeName}${tag})${mpDrainMsg}${debuffMsg}`, 'enemy', 1500);

  if (e.chill > 0) e.chill -= 1;
  e.intent = computeEnemyIntent(e);
  if (r.hp <= 0) {
    handleHeroDeath(true);
    return;
  }
}

function finishTurnCycle() {
  const r = state.run;
  const eff = getEffectiveStats(r);
  r.evasiveTurn = 0;
  r.guardDmgReduction = 0;
  r.evadeBonusTurn = 0;
  r.retaliateMult = 0;
  if ((r.exposedTurns || 0) > 0) r.exposedTurns -= 1;
  if ((r.undyingVampTurns || 0) > 0) r.undyingVampTurns -= 1;
  // Barreira nao utilizada se deteriora ao fim do turno: perde 50% + 5
  if (r.shield > 0) {
    const prevSh = r.shield;
    const decay = Math.ceil(prevSh * 0.5) + 5;
    r.shield = Math.max(0, prevSh - decay);
    const lost = prevSh - r.shield;
    if (lost > 0) {
      const hPt = getHeroPoint();
      addFloaterAt(`-${lost} ESC`, '#8ea6d9', hPt.x, hPt.y - 18, false);
    }
  }
  if (r.beastTurns > 0) r.beastTurns -= 1;
  if (r.ultimate && (r.ultCharge || 0) < MAX_ULT_CHARGE) {
    r.ultCharge = Math.min(MAX_ULT_CHARGE, (r.ultCharge || 0) + 1);
    if (r.ultCharge === MAX_ULT_CHARGE) {
      const hPt = getHeroPoint();
      vfx.spawnEffect('holy', hPt.x, hPt.y, hPt.x, hPt.y);
      sfx.levelUp();
      addFloaterAt('★ ULT PRONTA!', '#f7d547', hPt.x, hPt.y - 12, true);
    }
  }
  if (r.skillCds) {
    Object.keys(r.skillCds).forEach((k) => {
      r.skillCds[k] = Math.max(0, r.skillCds[k] - 1);
      if (r.skillCds[k] === 0) delete r.skillCds[k];
    });
  }
  r.turnMpFlags = { crit: false, combo: false, illus: false };
  if (eff.turnMpRegen > 0) r.mp = Math.min(r.maxMp, r.mp + eff.turnMpRegen);
  if ((r.combatRound || 1) >= MAX_COMBAT_TURNS && getLivingEnemyIndices().length > 0 && r.hp > 0) {
    const heroRatio = r.hp / Math.max(1, r.maxHp);
    const livingEnemies = r.enemies.filter((x) => x && x.hp > 0);
    const enemyRatio = livingEnemies.reduce((acc, x) => acc + (x.hp / Math.max(1, x.maxHp)), 0) / Math.max(1, livingEnemies.length);
    r.turnLock = false;
    r.usedItemThisTurn = false;
    hideCombatActionBanner();
    if (heroRatio >= enemyRatio) {
      r.enemies.forEach((x) => { if (x) x.hp = 0; });
      vfx.flash('#ffd166', 0.55);
      vfx.addTrauma(0.9);
      setLog('COLAPSO DO 40o TURNO! A abobada ruiu sobre os inimigos exaustos!');
      updateGameUI();
      winCombat();
    } else {
      r.undyingUsed = true;
      r.martyrUsed = true;
      r.floorSkeletonReviveUsed = true;
      r.hp = 0;
      vfx.flash('#e33b4f', 0.65);
      vfx.addTrauma(0.95);
      setLog('COLAPSO DO 40o TURNO! A masmorra desabou apos 40 turnos de batalha!');
      updateGameUI();
      handleHeroDeath(false);
    }
    return;
  }
  r.combatRound = (r.combatRound || 1) + 1;
  if (r.combatRound === 25) {
    setLog('Turno 25/40: A pressao da Cripta cresce! Golpes ficam mais letais a cada turno!');
  } else if (r.combatRound === 35) {
    setLog('ALERTA (Turno 35/40): Colapso iminente da Cripta! Resolva o combate ate o 40o turno!');
  }
  r.turnLock = false;
  r.usedItemThisTurn = false;
  hideCombatActionBanner();
  ensureValidTarget();
  updateGameUI();
}

// Botao FUGIR no combate: sucesso limpo, fuga ferida ou falha perdendo o turno!
function attemptFlee() {
  const r = state.run;
  if (!r || r.mode !== 'combat' || r.turnLock) return;
  if (r.isBoss) {
    sfx.defeat();
    setLog('Nao e possivel fugir de um Chefe de Andar!');
    return;
  }

  const eff = getEffectiveStats(r);
  r.turnLock = true;
  hideTooltip();
  const hPt = getHeroPoint();
  const roll = Math.random();
  const cleanChance = Math.min(0.68, 0.42 + eff.dodge * 0.5);

  const escapeToSafeRoom = () => {
    const fallbackKey = r.lastRoomKey && r.maze.rooms.has(r.lastRoomKey) ? r.lastRoomKey : r.maze.startKey;
    r.maze.currentKey = fallbackKey;
    r.mode = 'explore';
    r.enemies = [];
    r.summons = [];
    r.beastTurns = 0;
    r.combatArmorBonus = 0;
    r.guardDmgReduction = 0;
    r.evadeBonusTurn = 0;
    r.illusions = 0;
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    r.turnLock = false;
    r.usedItemThisTurn = false;
    r.isAmbush = false;
    r.entitySprite = null;
    updateGameUI();
  };

  const seq = combatSeq;
  if (roll < cleanChance) {
    playHeroAnim('dodge', 24);
    vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.dodge();
    addFloaterAt('FUGIU!', '#8ae8ff', hPt.x, hPt.y, true);
    setLog('Voce escapou do combate sem sofrer dano e recuou para a sala anterior!');
    setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) escapeToSafeRoom(); }, 380);
  } else if (roll < cleanChance + 0.30) {
    const living = getLivingEnemyIndices();
    const attacker = r.enemies[living[0] || 0];
    const hitDmg = Math.max(4, Math.round((attacker ? attacker.atk : 10) * 0.7 - eff.def * 0.4));
    r.hp = Math.max(0, r.hp - hitDmg);
    playHeroAnim('hurt', 22);
    pulseUi('pkmn-hero-plate', 'ui-hit-pulse');
    sfx.hurt();
    addFloaterAt(`FUGA -${hitDmg}!`, '#f08c2e', hPt.x, hPt.y, true);
    if (r.hp <= 0) {
      setLog(`Voce tentou fugir mas levou ${hitDmg} de dano fatal!`);
      return handleHeroDeath(false);
    }
    setLog(`Voce conseguiu fugir para a sala anterior, mas levou ${hitDmg} de dano na saida!`);
    setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) escapeToSafeRoom(); }, 420);
  } else {
    sfx.defeat();
    addFloaterAt('BLOQUEADO!', '#ff5978', hPt.x, hPt.y, true);
    setLog('Falha ao fugir! Os inimigos cercaram voce e voce perdeu o turno!');
    updateGameUI();
    setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) enemyTurnPhase(); }, 520);
  }
}

function winCombat() {
  const r = state.run;
  if (!r || !r.maze) return;
  combatSeq += 1;
  const eff = getEffectiveStats(r);
  const room = r.maze.rooms.get(r.maze.currentKey);
  room.cleared = true;

  const sumGold = r.enemies.reduce((acc, e) => acc + e.gold, 0);
  const sumXp = r.enemies.reduce(
    (acc, e) => acc + calcBulbapediaScaledXp(e.xp, e.level || getFloorExpectedLevel(r.floor), r.level),
    0
  );

  const wasAmbush = Boolean(r.isAmbush);
  const wasBoss = !wasAmbush && room.type === ROOM_TYPES.BOSS;
  const wasSecretBoss = wasBoss && Boolean(r.isSecretBoss);
  const wasDistortion = !wasAmbush && room.type === ROOM_TYPES.DISTORTION;
  const wasRare = !wasAmbush && (Boolean(r.isRareEncounter) || wasDistortion);
  const wasElite = !wasAmbush && room.type === ROOM_TYPES.ELITE;

  const gold = Math.round(sumGold * (1 + r.bonus.goldPct + (r.passives.goldPct || 0)));
  const xp = Math.round(sumXp * (1 + r.bonus.xpPct + (r.passives.xpPct || 0)));
  const fMod = r.floorMod || FLOOR_MODIFIERS[0];
  const floorCap = getFloorSoulCap(r.floor);
  const baseTierSouls = wasAmbush
    ? 0
    : (wasBoss
      ? Math.max(2, Math.round(floorCap * (wasSecretBoss ? 0.58 : 0.45)))
      : ((wasElite || wasRare) ? Math.max(1, Math.round(floorCap * 0.28)) : Math.max(1, Math.round(floorCap * 0.16))));
  const souls = wasAmbush
    ? 0
    : grantRunSouls(Math.round(baseTierSouls * (1 + r.bonus.goldPct * 0.5) * (fMod.goldMult || 1)));

  r.gold += gold;
  if (r.passives.postCombatHeal > 0) r.hp = Math.min(r.maxHp, r.hp + r.passives.postCombatHeal);
  if (eff.postCombatHealPct > 0) r.hp = Math.min(r.maxHp, r.hp + Math.round(r.maxHp * eff.postCombatHealPct));

  r.isAmbush = false;
  r.isDistorted = false;
  r.isRareEncounter = false;
  r.isSecretBoss = false;
  r.usedItemThisTurn = false;
  r.enemies = [];
  r.summons = [];
  r.beastTurns = 0;
  r.combatArmorBonus = 0;
  r.guardDmgReduction = 0;
  r.evadeBonusTurn = 0;
  r.illusions = 0;
  r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
  r.heroBleedTicks = 0;
  r.turnLock = false;
  hideTooltip();
  hideCombatActionBanner();

  sfx.treasure();

  if (wasBoss) {
    r.maze.bossDefeated = true;
    r.isBoss = false;
    r.hp = Math.min(r.maxHp, r.hp + Math.round(r.maxHp * 0.22));
    r.mp = Math.min(r.maxMp, r.mp + Math.round(r.maxMp * 0.20));
    // Inicializa imediatamente o painel do Portal para nunca vazar a Fogueira Especial por tras do modal!
    openPortalEvent();
    let clearMsg = '';
    let metaDirty = false;
    const prevHighest = state.meta.highestClearedFloor || 0;
    if (r.floor > prevHighest) {
      state.meta.highestClearedFloor = r.floor;
      metaDirty = true;
      const newlyUnlocked = PERMANENT_RELICS.filter((rel) => (rel.unlockFloor || 0) > prevHighest && (rel.unlockFloor || 0) <= r.floor);
      if (newlyUnlocked.length > 0) {
        clearMsg += ` Compra liberada na Forja: ${newlyUnlocked.map((x) => x.name).join(', ')}!`;
      }
    }
    if (r.floor >= 10 && !r.cls.isPeasant) {
      const prevCleared10 = state.meta.clearedFloor10Classes || [];
      if (!prevCleared10.includes(r.cls.id)) {
        state.meta.clearedFloor10Classes = [...prevCleared10, r.cls.id];
        metaDirty = true;
        clearMsg += ` Marco 10o Andar concluido com ${r.cls.name}!`;
      }
    }
    if (r.floor >= 30) {
      const prevConq = state.meta.conqueredFloor30Classes || [];
      if (!prevConq.includes(r.cls.id)) {
        state.meta.conqueredFloor30Classes = [...prevConq, r.cls.id];
        metaDirty = true;
        clearMsg += ` ★ SELO DE CONQUISTA DO ANDAR 30 desbloqueado para ${r.cls.name}!`;
        if (hasMasterCrown()) {
          clearMsg += ` COROA SOBERANA DESBLOQUEADA NO TOPO DO MENU (todos os ${HERO_CLASSES.length} selos conquistados)!`;
        }
      }
    }
    if (metaDirty) writeSave(state.meta);
    if (wasSecretBoss) {
      const crys = rollRandomCrystal();
      const addedCrys = addToBackpack(r, crys);
      // Chefe Especial/Secreto: 10% de chance rara de derrubar Equipamento Cosmico exclusivo!
      const isCosDrop = Math.random() < 0.10;
      const leg = isCosDrop
        ? generateCosmicEquipment(r.floor + 1)
        : generateEquipment(r.floor + 1, 3, null, r.cls.id);
      const dropLbl = isCosDrop ? 'CHEFE SECRETO (COSMICO)' : 'CHEFE SECRETO (LENDARIO)';
      r.pendingReward = { kind: 'secret_boss_loot', leg, crys, addedCrys };
      const secSummary = `+${gold} Ouro | +${xp} XP | +${souls} Almas`;
      setLog(`★ CHEFE SECRETO DERROTADO! +${gold} Ouro, +${souls} Almas, +${xp} XP${addedCrys ? ` + ${crys.name}` : ''}${isCosDrop ? ' + RELIQUIA COSMICA!' : ''}!${clearMsg}`);
      gainXp(xp, () => {
        r.pendingReward = null;
        offerEquipmentDrop(leg, dropLbl, () => {
          if (!addedCrys && crys) openBackpackFullSwapModal(crys, 'Pedra do Chefe Secreto', () => openPortalEvent());
          else openPortalEvent();
        }, { rewardSummary: secSummary, extraItem: crys, extraAdded: addedCrys });
      });
      return;
    }
    r.pendingReward = { kind: 'boss_chest', souls, gold, xp };
    setLog(`CHEFE DERROTADO! +${gold} Ouro, +${souls} Almas e +${xp} XP!${clearMsg}`);
    gainXp(xp, () => {
      r.pendingReward = null;
      openBossChestModal(souls, `+${gold} Ouro | +${xp} XP | +${souls} Almas`);
    });
    return;
  }

  r.mode = 'explore';
  r.entitySprite = null;
  const postMp = Math.round(r.maxMp * 0.10);
  r.mp = Math.min(r.maxMp, r.mp + postMp);

  if (wasAmbush) {
    setLog('Emboscada repelida! Monstros de emboscada nao concedem XP, Ouro, Almas ou Itens.');
    updateGameUI();
    return;
  }

  let droppedEquip = null;
  let extraItem = null;
  let extraNote = '';
  const dropBonus = (r.floorMod && r.floorMod.dropBonus) || 0;
  const stoneMult = r.flags.has('peasant_stone_find') ? 2 : 1;
  if (wasRare) {
    if (wasDistortion) r.distortionsCleared = (r.distortionsCleared || 0) + 1;
    r.rareDefeatedCount = (r.rareDefeatedCount || 0) + 1;
    extraItem = rollRandomCrystal();
    if (Math.random() < (wasDistortion ? 0.72 : 0.65)) {
      droppedEquip = generateEquipment(r.floor, 2, null, r.cls.id);
    }
  } else if (wasElite) {
    droppedEquip = generateEquipment(r.floor, 1, null, r.cls.id);
    if (Math.random() < (0.15 + dropBonus * 0.5) * stoneMult) extraItem = rollRandomCrystal();
    else if (Math.random() < 0.22 + dropBonus) extraItem = rollRandomConsumable(r.floor, true);
  } else {
    const lootRoll = Math.random();
    if (lootRoll < 0.22 + dropBonus * 0.5) droppedEquip = generateEquipment(r.floor, 0, null, r.cls.id);
    else if (lootRoll < 0.22 + dropBonus * 0.5 + (0.035 + dropBonus * 0.1) * stoneMult) extraItem = rollRandomCrystal();
    else if (lootRoll < 0.45 + dropBonus) extraItem = rollRandomConsumable(r.floor, false);
  }

  let pendingSwapItem = null;
  let addedExtraItem = null;
  if (extraItem) {
    if (addToBackpack(r, extraItem)) {
      extraNote = ` + ${extraItem.name}!`;
      addedExtraItem = extraItem;
    } else {
      pendingSwapItem = extraItem;
    }
  }

  const srcLbl = wasDistortion ? 'Sala Distorcida' : (wasRare ? 'Encontro Raro' : (wasElite ? 'Elite' : 'Combate'));
  const rewardSummary = `+${gold} Ouro | +${xp} XP | +${souls} Almas`;
  setLog(`${wasDistortion ? '◈ Fenda Estabilizada! ' : (wasRare ? '★ Encontro Raro vencido! ' : 'Vitoria! ')}+${gold} Ouro, +${souls} Almas e +${xp} XP.${extraNote}`);
  gainXp(xp, () => {
    if (droppedEquip) {
      offerEquipmentDrop(
        droppedEquip,
        srcLbl,
        () => {
          if (pendingSwapItem) openBackpackFullSwapModal(pendingSwapItem, `Encontrou ${pendingSwapItem.name} (${srcLbl})`);
        },
        {
          rewardSummary,
          extraItem: addedExtraItem || pendingSwapItem || null,
          extraAdded: Boolean(addedExtraItem),
        }
      );
      return;
    }
    if (addedExtraItem) {
      if (addedExtraItem.itemKind === 'crystal') showItemReceivedModal(addedExtraItem, srcLbl);
      else showItemToast(addedExtraItem, srcLbl);
    } else if (pendingSwapItem) {
      openBackpackFullSwapModal(pendingSwapItem, `Encontrou ${pendingSwapItem.name} (${srcLbl})`);
    }
  });
}

function openBossChestModal(bossSouls, rewardSummary = '') {
  const r = state.run;
  const runLeft = Math.max(0, MAX_RUN_SOULS - (r.soulsEarned || 0));
  const bonusSouls = Math.min(runLeft, Math.max(1, Math.round(Math.max(2, bossSouls) * 0.5)));
  const bonusTxt = bonusSouls > 0 ? ` e +${bonusSouls} Almas` : '';
  const norm = generateEquipment(r.floor, 1, null, r.cls.id);
  offerEquipmentDrop(norm, `Bau do Chefe (Andar ${r.floor})`, () => openPortalEvent(), {
    modalTitle: `Recompensa do Chefe (Andar ${r.floor})`,
    rewardSummary: rewardSummary || `Bau do Chefe (ou aprimore via Mega Bau)`,
    topActions: [
      {
        label: `★ Aprimorar p/ Mega Bau (Ad: Raro/Lendario${bonusTxt})`,
        cls: 'btn-gold',
        onClick: async () => {
          closeModal();
          const ok = await ads.showRewarded(`Mega Bau do Chefe: Equip Raro/Lendario${bonusTxt}`);
          if (ok) {
            if (bonusSouls > 0) grantRunSouls(bonusSouls, { ignoreFloorCap: true });
            const minRar = Math.random() < 0.6 ? 3 : 2;
            const leg = generateEquipment(r.floor, minRar, null, r.cls.id);
            sfx.levelUp();
            offerEquipmentDrop(leg, 'MEGA BAU DO CHEFE', () => openPortalEvent(), {
              rewardSummary: bonusSouls > 0 ? `Mega Bau Desbloqueado! +${bonusSouls} Almas extras` : 'Mega Bau Desbloqueado!',
            });
          } else {
            offerEquipmentDrop(norm, `Bau do Chefe (Andar ${r.floor})`, () => openPortalEvent());
          }
        },
      },
    ],
  });
}

// ==========================================
// SALAS ESPECIAIS
// ==========================================
function setEventUI(sprite, title, desc, choices, logOverride = null) {
  const r = state.run;
  r.mode = 'event';
  r.entitySprite = sprite;
  r.isBoss = false;
  $('event-title').textContent = title;
  $('event-desc').textContent = desc;
  setLog(logOverride || `${title}: ${desc}`);
  const box = $('event-choices');
  box.classList.remove('merchant-layout');
  box.innerHTML = '';
  choices.forEach((c) => {
    const btn = document.createElement('button');
    btn.className = `btn ${c.cls || 'btn-secondary'}`;
    btn.textContent = c.label;
    if (c.disabled) btn.disabled = true;
    btn.addEventListener('click', () => { sfx.click(); c.onClick(); });
    box.appendChild(btn);
  });
  updateGameUI();
}

function finishEvent(room, msg) {
  if (room) room.cleared = true;
  state.run.mode = 'explore';
  state.run.entitySprite = (room && room.isBossAntechamber) ? 'campfire' : null;
  setLog(msg);
  updateGameUI();
}

function triggerBlacksmithEvent(room) {
  room.cleared = true;
  setEventUI('blacksmith', 'Sala do Ferreiro', 'A bigorna arde em brasas. Equipamentos comuns a lendarios refinam ate +3; Equipamentos Cosmicos refinam ate +5.', [
    { label: 'Abrir Bigorna do Ferreiro', cls: 'btn-gold', onClick: () => openBlacksmithModal(() => triggerBlacksmithEvent(room)) },
    { label: 'Sair da Forjaria', cls: 'btn-secondary', onClick: () => finishEvent(room, 'Voce saiu da sala do Ferreiro.') },
  ]);
}

function removePassiveBonusFromRun(r, pb) {
  if (!r || !pb) return;
  if (pb.maxHp) r.baseMaxHp = Math.max(12, r.baseMaxHp - pb.maxHp);
  if (pb.maxMp) r.baseMaxMp = Math.max(6, r.baseMaxMp - pb.maxMp);
  if (pb.atk) r.baseAtk = Math.max(1, r.baseAtk - pb.atk);
  if (pb.mag) r.baseMag = Math.max(1, (r.baseMag ?? r.baseAtk) - pb.mag);
  if (pb.def) r.baseDef = Math.max(0, r.baseDef - pb.def);
  if (pb.mdef) r.baseMdef = Math.max(0, (r.baseMdef ?? r.baseDef) - pb.mdef);
  if (pb.crit) r.baseCrit = Math.max(0, Number((r.baseCrit - pb.crit).toFixed(4)));
  if (pb.dodge) r.baseDodge = Math.max(0, Number((r.baseDodge - pb.dodge).toFixed(4)));
  for (const [k, v] of Object.entries(pb)) {
    if (k in r.passives) {
      r.passives[k] = Math.max(0, Number(((r.passives[k] || 0) - v).toFixed(4)));
    }
  }
}

function resetRunSkillsOnly(r, onComplete = null) {
  if (!r || r.level < 1) return;
  const hpRatio = r.hp / Math.max(1, r.maxHp);
  const mpRatio = r.mp / Math.max(1, r.maxMp);

  if (r.cls.isPeasant) {
    Object.values(r.cls.crafts || {}).forEach((cr) => {
      const cur = (r.peasantCrafts && r.peasantCrafts[cr.id]) || 0;
      for (let stepIdx = 1; stepIdx <= cur; stepIdx++) {
        const st = cr.steps && cr.steps[stepIdx];
        if (!st) continue;
        if (st.passiveBonus) removePassiveBonusFromRun(r, st.passiveBonus);
        if (st.flag) r.flags.delete(st.flag);
      }
    });
    r.peasantCrafts = { cook: 0, smith: 0, locksmith: 0, petdad: 0, teacher: 0 };
    r.skills = r.cls.baseDefenseSkill
      ? [{ ...r.cls.baseSkill }, { ...r.cls.baseDefenseSkill }]
      : [{ ...r.cls.baseSkill }];
    r.pendingSkills = [];
    r.unlockedNodes = [];
    syncHeroCaps(r);
    r.hp = Math.max(1, Math.min(r.maxHp, Math.round(r.maxHp * hpRatio)));
    r.mp = Math.max(0, Math.min(r.maxMp, Math.round(r.maxMp * mpRatio)));

    r.levelQueue = [];
    const capLv = Math.min(20, r.level);
    for (let lv = 1; lv <= capLv; lv++) r.levelQueue.push(lv);
    r.postLevelCallback = () => {
      saveActiveRun();
      if (onComplete) onComplete();
    };
    processNextLevelUp();
    return;
  }

  // Classes normais: mantem a Classe de Prestigio escolhida (e sua Ultimate/passiva base Nv.10) INTACTA!
  // Reseta todas as escolhas modulares dos ramos da Classe Base (Nv.1..9) e do Prestigio (Nv.11..19)!
  const prest = (r.prestigeId && r.cls.prestiges) ? r.cls.prestiges[r.prestigeId] : null;
  Object.entries(r.branchChoices || {}).forEach(([lvlStr, pick]) => {
    const lvNum = Number(lvlStr);
    const branchesSrc = (lvNum >= 11 && prest && prest.branches) ? prest.branches : r.cls.branches;
    const br = branchesSrc && branchesSrc[pick];
    const nd = br && br.nodes && br.nodes[lvNum];
    if (!nd) return;
    if (nd.passiveBonus) removePassiveBonusFromRun(r, nd.passiveBonus);
    if (nd.flag) r.flags.delete(nd.flag);
  });
  if (prest && prest.flag) r.flags.add(prest.flag);
  r.branchChoices = {};
  r.unlockedNodes = (r.unlockedNodes || []).filter((n) => ![1, 3, 5, 7, 9, 11, 13, 15, 17, 19].includes(n.lvl));

  r.skills = r.cls.baseDefenseSkill
    ? [{ ...r.cls.baseSkill }, { ...r.cls.baseDefenseSkill }]
    : [{ ...r.cls.baseSkill }];
  r.pendingSkills = [];

  syncHeroCaps(r);
  r.hp = Math.max(1, Math.min(r.maxHp, Math.round(r.maxHp * hpRatio)));
  r.mp = Math.max(0, Math.min(r.maxMp, Math.round(r.maxMp * mpRatio)));

  const selectableLevels = prest ? [1, 3, 5, 7, 9, 11, 13, 15, 17, 19] : [1, 3, 5, 7, 9];
  r.levelQueue = selectableLevels.filter((lv) => r.level >= lv);
  r.postLevelCallback = () => {
    saveActiveRun();
    if (onComplete) onComplete();
  };
  processNextLevelUp();
}

function getRespecCost(r) {
  return Math.round((950 + (r.floor || 15) * 45) * (1 + (r.respecCount || 0) * 0.85));
}

function triggerRespecEvent(room) {
  const r = state.run;
  room.cleared = true;
  const cost = getRespecCost(r);
  const canAfford = r.gold >= cost && r.level >= 1;
  const prestLockNote = (!r.cls.isPeasant && r.prestigeId && r.cls.prestiges && r.cls.prestiges[r.prestigeId])
    ? ` Sua Classe de Prestigio (${r.cls.prestiges[r.prestigeId].name}) permanece fixa.`
    : '';
  const desc = `A Ampulheta Astral permite reescolher apenas suas Habilidades na mesma run (mantendo Nivel ${r.level}, Atributos, Equipamentos e Mochila).${prestLockNote} Custo: ${cost}g (Ouro: ${r.gold}g).`;

  setEventUI('respec_master', 'Camara do Resetador Astral', desc, [
    {
      label: `Resetar Habilidades (${cost}g)`,
      cls: 'btn-gold',
      disabled: !canAfford,
      onClick: () => {
        if (r.gold < cost || r.level < 1) return;
        r.gold -= cost;
        r.respecCount = (r.respecCount || 0) + 1;
        const hPt = getHeroPoint();
        playHeroAnim('cast', 26);
        vfx.flash('#d870ff', 0.28);
        vfx.spawnEffect('summon', hPt.x, hPt.y, hPt.x, hPt.y);
        sfx.portal();
        setLog(`Ampulheta Astral ativada (-${cost}g)! Escolha novamente suas habilidades!`);
        updateGameUI();
        resetRunSkillsOnly(r, () => triggerRespecEvent(room));
      },
    },
    {
      label: 'Sair da Camara',
      cls: 'btn-secondary',
      onClick: () => finishEvent(room, 'Voce deixou a Camara do Resetador Astral.'),
    },
  ]);
}

function triggerEnchanterEvent(room) {
  room.cleared = true;
  const crysCount = countBackpackKind(state.run, 'crystal');
  setEventUI('altar', 'Sala do Encantador', `Pedras de Encantamento na mochila: ${crysCount}. Comum/Incomum/Raro aceitam 1 encantamento; Lendarios aceitam 2.`, [
    { label: `Encantar Equipamento (${crysCount} pedras)`, cls: 'btn-primary', onClick: () => openEnchanterModal(() => triggerEnchanterEvent(room)) },
    { label: 'Sair do Encantador', cls: 'btn-secondary', onClick: () => finishEvent(room, 'Voce deixou o Encantador.') },
  ]);
}

function triggerRestEvent(room) {
  const r = state.run;
  const lightHp = Math.round(r.maxHp * 0.25);
  const lightMp = Math.round(r.maxMp * 0.30);
  const fullHp = Math.round(r.maxHp * 0.50);
  const fullMp = Math.round(r.maxMp * 0.60);
  const lightXp = Math.round(r.xpNext * 0.28);
  const fullXp = Math.round(r.xpNext * 0.50);
  const dirNames = { N: 'Norte (▲)', S: 'Sul (▼)', E: 'Leste (▶)', W: 'Oeste (◀)' };
  const title = room.isBossAntechamber ? 'Fogueira Especial (Antecamara do Chefe)' : 'Fogueira Unica do Andar';
  const desc = room.isBossAntechamber
    ? `Porta rubra ao ${dirNames[room.bossDir] || 'lado'} leva ao CHEFE! Escolha uma acao na fogueira:`
    : 'Escolha uma acao na fogueira:';

  setEventUI('campfire', title, desc, [
    {
      label: `Descanso (+${lightHp} HP, +${lightMp} MP)`,
      cls: 'btn-hp',
      onClick: () => {
        r.hp = Math.min(r.maxHp, r.hp + lightHp); r.mp = Math.min(r.maxMp, r.mp + lightMp);
        const hPt = getHeroPoint(); playHeroAnim('cast', 22);
        vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y); sfx.heal();
        addFloaterAt(`+${lightHp} HP`, '#47b865', hPt.x, hPt.y);
        finishEvent(room, `Descanso curto na fogueira (+${lightHp} HP, +${lightMp} MP).`);
      },
    },
    {
      label: `Treino (+1 ATQ/MAG, +1 DEF/DEFM, +${lightXp} XP)`,
      cls: 'btn-primary',
      onClick: () => {
        r.baseAtk += 1; r.baseMag = (r.baseMag ?? r.baseAtk) + 1; r.baseDef += 1; r.baseMdef = (r.baseMdef ?? r.baseDef) + 1;
        const hPt = getHeroPoint();
        playHeroAnim('heavy', 24);
        vfx.spawnSkillSprite('sword', 'rising', hPt.x, hPt.y, hPt.x, hPt.y - 20, '#ffd166', 44);
        vfx.spawnEffect('fury', hPt.x, hPt.y, hPt.x, hPt.y);
        sfx.upgrade();
        addFloaterAt('+1 ATQ/MAG/DEF', '#f7d547', hPt.x, hPt.y, true);
        finishEvent(room, `Treino leve concluido (+1 ATQ/MAG, +1 DEF/DEFM, +${lightXp} XP)!`);
        gainXp(lightXp);
      },
    },
    {
      label: (r.adCampfireUsed || 0) >= MAX_CAMPFIRE_ADS_PER_RUN
        ? `Fogueira Completa (Ad 0/${MAX_CAMPFIRE_ADS_PER_RUN} restantes na run)`
        : `Completo (+${fullHp} HP, +${fullMp} MP, +2 ATQ/MAG, +1 DEF, +${fullXp} XP) [Ad ${MAX_CAMPFIRE_ADS_PER_RUN - (r.adCampfireUsed || 0)}/${MAX_CAMPFIRE_ADS_PER_RUN}]`,
      cls: 'btn-gold',
      disabled: (r.adCampfireUsed || 0) >= MAX_CAMPFIRE_ADS_PER_RUN,
      onClick: async () => {
        if ((r.adCampfireUsed || 0) >= MAX_CAMPFIRE_ADS_PER_RUN) return;
        const ok = await ads.showRewarded(`Fogueira Completa: +${fullHp} HP, +${fullMp} MP, +2 ATQ/MAG, +1 DEF/DEFM e +${fullXp} XP`);
        if (ok) {
          r.adCampfireUsed = (r.adCampfireUsed || 0) + 1;
          r.hp = Math.min(r.maxHp, r.hp + fullHp); r.mp = Math.min(r.maxMp, r.mp + fullMp);
          r.baseAtk += 2; r.baseMag = (r.baseMag ?? r.baseAtk) + 2; r.baseDef += 1; r.baseMdef = (r.baseMdef ?? r.baseDef) + 1;
          const hPt = getHeroPoint(); playHeroAnim('cast', 26);
          vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y); vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
          sfx.levelUp();
          finishEvent(room, `Fogueira Completa (${r.adCampfireUsed}/${MAX_CAMPFIRE_ADS_PER_RUN} na run)! +${fullHp} HP, +${fullMp} MP, +2 ATQ/MAG, +1 DEF/DEFM e +${fullXp} XP!`);
          gainXp(fullXp);
        }
      },
    },
    {
      label: 'Ferreiro de Campanha',
      cls: 'btn-secondary',
      onClick: () => openBlacksmithModal(() => triggerRestEvent(room)),
    },
  ]);
}

function triggerMerchantEvent(room) {
  const r = state.run;
  const fullBag = r.backpack.length >= MAX_BACKPACK;

  // Precos do Mercador escalam progressivamente no Early, Mid e Late Game!
  const shopFloorMult = 1 + (r.floor - 1) * 0.15 + Math.max(0, r.floor - 8) * 0.10;
  const shelfSlots = [];
  (r.merchantConsumables || []).forEach((it, idx) => {
    if (!it) {
      shelfSlots.push({ sold: true });
      return;
    }
    const price = Math.round((it.price || 34) * 1.18 * shopFloorMult);
    const fitsDirectly = canFitInBackpack(r, it);
    shelfSlots.push({
      sold: false,
      name: it.name,
      sub: fitsDirectly ? it.desc : `(Mochila 10/10: trocar) ${it.desc}`,
      icon: it.icon,
      price,
      borderColor: 'var(--border)',
      nameColor: '#fff8e6',
      typeHtml: it.attackType ? renderTypeBadge(it.attackType) : '',
      disabled: r.gold < price,
      onBuy: () => {
        if (canFitInBackpack(r, it)) {
          r.gold -= price;
          r.merchantConsumables[idx] = null;
          addToBackpack(r, it);
          showItemToast(it, 'Compra no Mercador');
          triggerMerchantEvent(room);
        } else {
          openBackpackFullSwapModal(it, `Comprar ${it.name} (${price}g) com mochila 10/10`, () => triggerMerchantEvent(room), {
            cancelLabel: 'Cancelar Compra',
            cancelLog: `Compra de ${it.name} cancelada (mochila 10/10).`,
            onSwapConfirmed: () => {
              if (r.gold < price) return false;
              r.gold -= price;
              r.merchantConsumables[idx] = null;
              return true;
            },
          });
        }
      },
    });
  });

  if (r.merchantHasCrystal !== undefined && shelfSlots.length < 4) {
    if (r.merchantHasCrystal) {
      const crysPrice = Math.round(85 * shopFloorMult);
      shelfSlots.push({
        sold: false,
        name: 'Pedra Encant.',
        sub: fullBag ? '(Mochila 10/10: trocar) Encantamento' : 'Encantamento raro',
        icon: 'crystal_arcane',
        price: crysPrice,
        borderColor: '#c77dff',
        nameColor: '#e0b8ff',
        typeHtml: '',
        disabled: r.gold < crysPrice,
        onBuy: () => {
          const boughtCrys = rollRandomCrystal();
          if (!fullBag) {
            r.gold -= crysPrice;
            r.merchantHasCrystal = false;
            addToBackpack(r, boughtCrys);
            showItemToast(boughtCrys, 'Compra no Mercador');
            triggerMerchantEvent(room);
          } else {
            openBackpackFullSwapModal(boughtCrys, `Comprar ${boughtCrys.name} (${crysPrice}g) com mochila 10/10`, () => triggerMerchantEvent(room), {
              cancelLabel: 'Cancelar Compra',
              cancelLog: 'Compra da Pedra de Encantamento cancelada.',
              onSwapConfirmed: () => {
                if (r.gold < crysPrice) return false;
                r.gold -= crysPrice;
                r.merchantHasCrystal = false;
                return true;
              },
            });
          }
        },
      });
    } else {
      shelfSlots.push({ sold: true });
    }
  }

  (r.merchantStock || []).forEach((item, idx) => {
    if (!item) {
      shelfSlots.push({ sold: true });
      return;
    }
    const isCos = isCosmicEquip(item);
    const price = item.buyPrice || Math.round(item.sell * (isCos ? 12.0 : 4.6));
    const rar = EQUIP_RARITIES[item.rarity || 0] || EQUIP_RARITIES[0];
    const setLbl = item.setId && ARMOR_SETS[item.setId] ? `Set ${ARMOR_SETS[item.setId].name} | ` : '';
    shelfSlots.push({
      sold: false,
      isCosmic: isCos,
      name: `${item.name}${item.upgradeLvl ? ` +${item.upgradeLvl}` : ''}`,
      sub: `${setLbl}${formatEquipStats(getItemScaledStats(item))}`,
      icon: getEquipIconKey(item),
      price,
      borderColor: rar.color,
      nameColor: rar.color,
      typeHtml: getEquipTypeTagHtml(item),
      disabled: r.gold < price,
      onBuy: () => {
        r.gold -= price;
        r.merchantStock[idx] = null;
        offerEquipmentDrop(item, 'Mercador', () => triggerMerchantEvent(room));
      },
    });
  });

  const remCount = shelfSlots.filter((s) => !s.sold).length;
  r.mode = 'event';
  r.entitySprite = 'merchant';
  r.isBoss = false;
  $('event-title').textContent = 'Mercador Errante';
  $('event-desc').textContent = `Ouro: ${r.gold}g | Estoque: ${remCount}/6 | Mochila: ${r.backpack.length}/${MAX_BACKPACK}`;
  setLog(`Mercador Errante: compre itens ou venda equipamentos (Ouro: ${r.gold}g | Mochila: ${r.backpack.length}/${MAX_BACKPACK}).`);

  const box = $('event-choices');
  box.classList.add('merchant-layout');
  box.innerHTML = '';

  // 1. Botao VENDER em cima (largura total)
  const sellBtn = document.createElement('button');
  sellBtn.className = 'btn btn-gold';
  sellBtn.textContent = `VENDER (${r.backpack.length} itens na mochila)`;
  sellBtn.disabled = r.backpack.length === 0;
  sellBtn.addEventListener('click', () => {
    sfx.click();
    openMerchantSellModal(() => triggerMerchantEvent(room));
  });
  box.appendChild(sellBtn);

  // 2. Botao SAIR logo abaixo da opcao de vender!
  const exitBtn = document.createElement('button');
  exitBtn.className = 'btn btn-secondary';
  exitBtn.textContent = 'SAIR DO MERCADOR';
  exitBtn.addEventListener('click', () => {
    sfx.click();
    finishEvent(room, 'Boas aventuras!');
  });
  box.appendChild(exitBtn);

  // 3. Grade 2 colunas x 3 linhas dos 6 itens
  const grid = document.createElement('div');
  grid.className = 'merchant-grid';
  shelfSlots.slice(0, 6).forEach((slot) => {
    if (slot.sold) {
      const div = document.createElement('div');
      div.className = 'shop-card sold';
      div.textContent = 'VENDIDO';
      grid.appendChild(div);
      return;
    }
    const card = document.createElement('button');
    card.className = `shop-card${slot.isCosmic ? ' cosmic-aura-card' : ''}`;
    card.style.borderColor = slot.borderColor;
    card.disabled = slot.disabled;
    card.innerHTML = `
      <div class="shop-card-top">
        ${itemIconImg(slot.icon)}
        <div class="shop-card-info">
          <div class="shop-card-name" style="color:${slot.nameColor}">${slot.name}</div>
          <div class="shop-card-sub" title="${slot.sub}">${slot.sub}</div>
        </div>
      </div>
      <div class="shop-card-foot">
        <span>${slot.typeHtml}</span>
        <span class="shop-price">${slot.price}g</span>
      </div>
    `;
    card.addEventListener('click', () => {
      sfx.click();
      slot.onBuy();
    });
    grid.appendChild(card);
  });
  box.appendChild(grid);

  updateGameUI();
}

const CLASS_TRAP_ODDS = {
  artificer: { disarm: 0.85, jumpBase: 0.36, bracePct: 0.45 },
  rogue:     { disarm: 0.82, jumpBase: 0.50, bracePct: 0.55 },
  ranger:    { disarm: 0.76, jumpBase: 0.48, bracePct: 0.52 },
  mage:      { disarm: 0.62, jumpBase: 0.32, bracePct: 0.55 },
  druid:     { disarm: 0.58, jumpBase: 0.40, bracePct: 0.46 },
  bruxo:     { disarm: 0.54, jumpBase: 0.34, bracePct: 0.54 },
  cleric:    { disarm: 0.50, jumpBase: 0.30, bracePct: 0.42 },
  warrior:   { disarm: 0.44, jumpBase: 0.32, bracePct: 0.36 },
  barbarian: { disarm: 0.36, jumpBase: 0.44, bracePct: 0.28 },
  peasant:   { disarm: 0.38, jumpBase: 0.34, bracePct: 0.52 },
};

function triggerTrapEvent(room) {
  const r = state.run;
  const eff = getEffectiveStats(r);
  const trap = TRAPS[Math.floor(Math.random() * TRAPS.length)];
  const dmg = Math.round(16 + r.floor * 6);
  const hPt = getHeroPoint();
  const isLocksmith = r.flags.has('peasant_trap_immune');
  const odds = CLASS_TRAP_ODDS[r.cls.id] || { disarm: 0.55, jumpBase: 0.35, bracePct: 0.48 };
  const disarmChance = isLocksmith ? 1.0 : odds.disarm;
  const jumpChance = isLocksmith ? 1.0 : Math.min(0.95, odds.jumpBase + eff.dodge);
  const disarmPct = Math.round(disarmChance * 100);
  const jumpPct = Math.round(jumpChance * 100);
  const braceDmg = Math.round(dmg * odds.bracePct);
  setEventUI('trap', `Armadilha: ${trap.name}`, trap.desc, [
    {
      label: `Desarmar com cuidado (${disarmPct}% sucesso)`, cls: 'btn-primary',
      onClick: () => {
        if (Math.random() < disarmChance) {
          vfx.spawnEffect('coin_burst', hPt.x, hPt.y, hPt.x, hPt.y);
          sfx.equip();
          finishEvent(room, 'Armadilha desarmada em seguranca!');
        } else {
          r.hp = Math.max(0, r.hp - dmg);
          playHeroAnim('hurt', 22);
          vfx.spawnEffect('trap_spikes', hPt.x, hPt.y, hPt.x, hPt.y);
          vfx.addTrauma(0.5);
          sfx.trapSpring();
          addFloaterAt(`-${dmg}`, '#e33b4f', hPt.x, hPt.y, true);
          if (r.hp <= 0) return handleHeroDeath();
          finishEvent(room, `Falha! Sofreu ${dmg} de dano.`);
        }
      },
    },
    {
      label: `Saltar rapido (${jumpPct}% chance)`, cls: 'btn-secondary',
      onClick: () => {
        if (Math.random() < jumpChance) {
          r.gold += 10;
          playHeroAnim('dodge', 22);
          vfx.spawnEffect('dodge_trail', hPt.x, hPt.y, hPt.x, hPt.y);
          sfx.dodge();
          addFloaterAt('+10 OURO', '#f7d547', hPt.x, hPt.y);
          finishEvent(room, 'Salto agil! Escapou ileso (+10 Ouro).');
        } else {
          const half = Math.round(dmg * 0.75);
          r.hp = Math.max(0, r.hp - half);
          playHeroAnim('hurt', 20);
          vfx.spawnEffect('trap_spikes', hPt.x, hPt.y, hPt.x, hPt.y);
          vfx.addTrauma(0.4);
          sfx.trapSpring();
          addFloaterAt(`-${half}`, '#e33b4f', hPt.x, hPt.y);
          if (r.hp <= 0) return handleHeroDeath();
          finishEvent(room, `Levou ${half} de dano.`);
        }
      },
    },
    {
      label: `Segurar impacto (-${braceDmg} HP)`, cls: 'btn-gold',
      onClick: () => {
        r.hp = Math.max(1, r.hp - braceDmg);
        playHeroAnim('hurt', 16);
        vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
        sfx.shield();
        addFloaterAt(`-${braceDmg}`, '#f08c2e', hPt.x, hPt.y);
        finishEvent(room, `Dano reduzido para ${braceDmg} HP.`);
      },
    },
  ]);
}

function triggerTreasureEvent(room) {
  const r = state.run;
  const gold = Math.round((17 + r.floor * 5.0) * (1 + r.bonus.goldPct + (r.passives.goldPct || 0)));
  const rawSouls = Math.max(1, Math.round(getFloorSoulCap(r.floor) * 0.18 * (1 + r.bonus.goldPct * 0.5)));
  setEventUI('chest_closed', 'Bau do Tesouro', 'Um bau trancado repousa na camara.', [
    {
      label: 'Abrir Bau', cls: 'btn-gold',
      onClick: () => {
        r.gold += gold;
        const souls = grantRunSouls(rawSouls);
        const hPt = getHeroPoint(); playHeroAnim('cast', 20);
        vfx.spawnEffect('coin_burst', hPt.x, hPt.y, hPt.x, hPt.y); sfx.treasure();
        let extra = '';
        let pendingExtra = null;
        let addedExtra = null;
        const stoneChance = (r.flags.has('peasant_chest_stone') ? 0.36 : 0.14) * (r.flags.has('peasant_stone_find') ? 2 : 1);
        if (Math.random() < stoneChance) {
          const c = rollRandomCrystal();
          if (addToBackpack(r, c)) { extra = ` + RARO: ${c.name}!`; addedExtra = c; }
          else pendingExtra = c;
        } else if (Math.random() < 0.32) {
          const cons = rollRandomConsumable(r.floor, true);
          if (addToBackpack(r, cons)) { extra = ` + ${cons.name}!`; addedExtra = cons; }
          else pendingExtra = cons;
        }
        const minRar = (Math.random() < 0.45 ? 1 : 0) + (r.flags.has('peasant_chest_luck') ? 1 : 0);
        const drop = generateEquipment(r.floor, Math.min(3, minRar), null, r.cls.id);
        finishEvent(room, `Bau aberto! Saque: +${gold} Ouro, +${souls} Almas${extra}`);
        r.entitySprite = 'chest';
        updateGameUI();
        offerEquipmentDrop(
          drop,
          'Bau do Tesouro',
          () => {
            if (pendingExtra) openBackpackFullSwapModal(pendingExtra, `Encontrou ${pendingExtra.name} (Bau do Tesouro)`);
          },
          {
            rewardSummary: `Bau Aberto! +${gold} Ouro | +${souls} Almas`,
            extraItem: addedExtra || pendingExtra || null,
            extraAdded: Boolean(addedExtra),
          }
        );
      },
    },
  ], 'Bau do Tesouro encontrado! Toque em Abrir Bau para destrancar.');
}

function triggerRiddleEvent(room) {
  const r = state.run;
  if (!room.eventData) {
    room.eventData = RIDDLES[Math.floor(Math.random() * RIDDLES.length)];
  }
  const rd = room.eventData;
  const goldPrize = 22 + r.floor * 6;
  const xpPrize = 34 + r.floor * 10;
  const failDmg = Math.round(10 + r.floor * 3.5);
  const hPt = getHeroPoint();
  const choices = rd.options.map((opt, idx) => ({
    label: `Responder: "${opt}"`,
    cls: 'btn-primary',
    onClick: () => {
      if (idx === rd.answer) {
        r.gold += goldPrize;
        r.mp = Math.min(r.maxMp, r.mp + Math.round(r.maxMp * 0.5));
        const crys = rollRandomCrystal();
        const added = addToBackpack(r, crys);
        playHeroAnim('cast', 24);
        vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
        vfx.spawnEffect('coin_burst', hPt.x, hPt.y, hPt.x, hPt.y);
        sfx.treasure();
        if (!added) {
          finishEvent(room, `Enigma decifrado! +${goldPrize}g, +${xpPrize} XP e ${crys.name}!`);
          gainXp(xpPrize);
          openBackpackFullSwapModal(crys, 'Premio da Esfinge');
          return;
        }
        showLootToast(crys, `Enigma Decifrado (+${goldPrize}g)`);
        finishEvent(room, `Enigma decifrado! Ganhou +${goldPrize}g, +50% MP, +${xpPrize} XP e ${crys.name}!`);
        gainXp(xpPrize);
      } else {
        r.hp = Math.max(1, r.hp - failDmg);
        playHeroAnim('hurt', 22);
        vfx.spawnEffect('lightning', 352, 170, hPt.x, hPt.y);
        vfx.addTrauma(0.45);
        sfx.lightning();
        addFloaterAt(`-${failDmg} HP`, '#ff5c72', hPt.x, hPt.y, true);
        finishEvent(room, `Resposta incorreta! A maldicao da Estatua tirou ${failDmg} HP.`);
      }
    },
  }));
  choices.push({
    label: 'Recuar em Seguranca (Sem Risco)',
    cls: 'btn-secondary',
    onClick: () => finishEvent(room, 'Voce respeitou o silencio da Estatua do Enigma e seguiu adiante.'),
  });
  setEventUI(
    'riddle',
    'Estatua do Enigma',
    `"${rd.q}" (Acerto: +${goldPrize}g, +50% MP, +${xpPrize} XP e 1 Pedra de Encantamento | Erro: -${failDmg} HP)`,
    choices
  );
}

function triggerAltarEvent(room) {
  const r = state.run;
  const costHp = Math.round(r.maxHp * 0.28);
  const hPt = getHeroPoint();
  setEventUI('altar', 'Altar Sombrio', 'O altar exige sangue em troca de poder permanente ou equipamento raro.', [
    {
      label: `Sacrificar ${costHp} HP por +4 ATQ/MAG`,
      cls: 'btn-hp',
      disabled: r.hp <= costHp,
      onClick: () => {
        r.hp -= costHp;
        r.baseAtk += 4;
        r.baseMag = (r.baseMag ?? r.baseAtk) + 4;
        playHeroAnim('roar', 24);
        vfx.spawnSkillSprite('fang', 'rising', hPt.x, hPt.y, hPt.x, hPt.y - 20, '#ff3b52', 46);
        vfx.spawnEffect('fury', hPt.x, hPt.y, hPt.x, hPt.y);
        vfx.flash('#8f1d2c', 0.28);
        sfx.playSkillSound('altar_pact', 'fang');
        addFloaterAt(`-${costHp} HP / +4 PODER!`, '#ff5c72', hPt.x, hPt.y, true);
        finishEvent(room, 'Pacto selado! +4 ATQ/MAG.');
      },
    },
    {
      label: `Sacrificar ${costHp} HP por Equipamento Raro`,
      cls: 'btn-gold',
      disabled: r.hp <= costHp,
      onClick: () => {
        r.hp -= costHp;
        playHeroAnim('cast', 22);
        vfx.spawnEffect('shadow_combo', hPt.x, hPt.y, hPt.x, hPt.y);
        addFloaterAt(`-${costHp} HP`, '#ff5c72', hPt.x, hPt.y);
        const item = generateEquipment(r.floor, 2, null, r.cls.id);
        finishEvent(room, 'O altar materializou um equipamento raro!');
        offerEquipmentDrop(item, 'Altar Sombrio');
      },
    },
    {
      label: 'Ignorar Altar',
      cls: 'btn-secondary',
      onClick: () => {
        sfx.step();
        finishEvent(room, 'Voce deixou o altar.');
      },
    },
  ]);
}

function triggerFountainEvent(room) {
  const r = state.run;
  const toxDmg = 12 + r.floor * 4;
  setEventUI(
    'fountain',
    'Fonte Arcana',
    `Agua luminosa instavel: 45% Cura (+45% HP e 100% MP) | 33% Bencao (+12 HP Max e +2 ATQ/MAG) | 22% Agua Toxica (-${toxDmg} HP).`,
    [
    {
      label: 'Beber da Fonte (45% Cura | 33% Buff | 22% Dano)', cls: 'btn-primary',
      onClick: () => {
        const roll = Math.random();
        const hPt = getHeroPoint();
        if (roll < 0.45) { r.hp = Math.min(r.maxHp, r.hp + Math.round(r.maxHp * 0.45)); r.mp = r.maxMp; playHeroAnim('cast', 22); vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y); sfx.heal(); finishEvent(room, 'Bencao! +45% HP e Mana cheia!'); }
        else if (roll < 0.78) { r.baseMaxHp += 12; syncHeroCaps(r); r.hp += 12; r.baseAtk += 2; r.baseMag = (r.baseMag ?? r.baseAtk) + 2; playHeroAnim('cast', 22); vfx.spawnEffect('fury', hPt.x, hPt.y, hPt.x, hPt.y); sfx.levelUp(); finishEvent(room, 'Energia arcana! +12 HP Max e +2 ATQ/MAG!'); }
        else { const dmg = 12 + r.floor * 4; r.hp = Math.max(1, r.hp - dmg); playHeroAnim('hurt', 22); vfx.spawnEffect('poison', hPt.x, hPt.y, hPt.x, hPt.y); vfx.addTrauma(0.35); sfx.poison(); finishEvent(room, `Agua amaldicoada! -${dmg} HP.`); }
      },
    },
    { label: 'Seguir adiante', cls: 'btn-secondary', onClick: () => finishEvent(room, 'Voce nao arriscou beber.') },
  ]);
}

function openFloor30VictoryModal() {
  const r = state.run;
  if (!r) return;
  sfx.levelUp();
  openModal(
    '★ CRIPTA CONQUISTADA! (Andar 30) ★',
    `<div class="choice-card" style="border-color:var(--border-gold)">
       <strong>${getHeroDisplayName()} (Nv.${r.level})</strong>
       <p>Voce derrotou o Soberano do Andar 30 e gravou o <strong>Selo de Conquista ★</strong> permanentemente na classe ${r.cls.name}!</p>
       <p>Almas Eternas desta partida: <strong>+${r.soulsEarned}/${MAX_RUN_SOULS}</strong></p>
     </div>`,
    [
      {
        label: `Encerrar com Vitoria (+${r.soulsEarned} Almas)`,
        cls: 'btn-gold',
        onClick: () => {
          closeModal();
          finishRun(r.soulsEarned);
        },
      },
      {
        label: 'Continuar no Modo Infinito (Andar 31+)',
        cls: 'btn-primary',
        onClick: () => {
          closeModal();
          r.infiniteMode = true;
          sfx.portal();
          vfx.flash('#9c4ce8', 0.55);
          loadFloor(31);
        },
      },
    ]
  );
}

function openPortalEvent() {
  const r = state.run;
  if (r.floor === 30 && !r.infiniteMode) {
    setEventUI(
      'portal',
      '★ Trono do Andar 30 Conquistado! ★',
      'Voce superou todos os 30 andares e garantiu o Selo de Conquista desta classe! Deseja finalizar a partida com vitoria ou entrar no Modo Infinito 100% randomizado (Andar 31+)?',
      [
        { label: 'Finalizar Partida (Vitoria da Cripta)', cls: 'btn-gold', onClick: () => openFloor30VictoryModal() },
        {
          label: 'Continuar no Modo Infinito (Andar 31+)',
          cls: 'btn-primary',
          onClick: () => {
            r.infiniteMode = true;
            sfx.portal();
            vfx.flash('#9c4ce8', 0.55);
            loadFloor(31);
          },
        },
        { label: 'Continuar explorando o Andar 30', cls: 'btn-secondary', onClick: () => { r.mode = 'explore'; updateGameUI(); } },
      ]
    );
    return;
  }
  const infTag = r.floor >= 30 ? ' [MODO INFINITO]' : '';
  setEventUI('portal', `Portal para o Andar ${r.floor + 1}${infTag}`, 'O Chefe caiu! Avance para o proximo andar ou termine de explorar.', [
    { label: `Avancar para o Andar ${r.floor + 1}`, cls: 'btn-primary', onClick: () => { sfx.portal(); vfx.flash('#9c4ce8', 0.45); loadFloor(r.floor + 1); } },
    { label: 'Continuar neste andar', cls: 'btn-secondary', onClick: () => { r.mode = 'explore'; updateGameUI(); } },
  ]);
}

// ==========================================
// DESCANSO LONGO EM SALAS VISITADAS (100% HP/MP, ZERO FARM E RISCO CRESCENTE)
// ==========================================
function getLongRestAmbushChance(floor, restCount = 0) {
  const base = Math.min(0.45, 0.30 + floor * 0.05);
  return Math.min(1.0, base + restCount * 0.25);
}

function openLongRestModal() {
  const r = state.run;
  if (!r || r.mode !== 'explore') return;
  const currRoom = r.maze.rooms.get(r.maze.currentKey);
  if (!currRoom || !currRoom.visited || !currRoom.cleared) return;
  if (r.hp >= r.maxHp && r.mp >= r.maxMp) {
    setLog('Sua Vida e Mana ja estao 100% cheias!');
    return;
  }

  const restCount = r.floorLongRests || 0;
  const chance = getLongRestAmbushChance(r.floor, restCount);
  const pct = Math.round(chance * 100);
  const roomName = currRoom.isBossAntechamber ? 'Fogueira do Chefe' : ROOM_META[currRoom.type].label;
  const dangerWarn = restCount >= 1
    ? `<p style="color:#ff94a8"><strong>Tensao Alta (${restCount + 1}o descanso neste andar):</strong> se emboscado, Perseguidores Furiosos (+20% a +25% ATQ${r.floor >= 2 ? ' em dupla' : ''}) atacam voce!</p>`
    : '';

  openModal(
    `Descanso Longo #${restCount + 1} (${roomName})`,
    `<p>Restaura <strong>100% HP (${r.maxHp})</strong> e <strong>100% MP (${r.maxMp})</strong>.</p>
     <div class="choice-card" style="border-color:#f06e82">
       <strong>Risco de Emboscada: ${pct}%</strong>
       <p>Emboscadas nao dao XP, Ouro ou Itens.</p>
       ${dangerWarn}
     </div>`,
    [
      {
        label: `Descansar (${pct}% Emboscada)`,
        cls: restCount >= 1 ? 'btn-primary' : 'btn-hp',
        onClick: () => executeLongRest(currRoom, chance),
      },
      { label: 'Cancelar', cls: 'btn-secondary', onClick: closeModal },
    ]
  );
}

function executeLongRest(room, ambushChance) {
  const r = state.run;
  closeModal();
  r.floorLongRests = (r.floorLongRests || 0) + 1;
  r.hp = r.maxHp;
  r.mp = r.maxMp;
  const hPt = getHeroPoint();
  playHeroAnim('cast', 22);
  vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
  vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
  addFloaterAt('100% HP/MP', '#66e693', hPt.x, hPt.y, true);

  if (Math.random() < ambushChance) {
    startCombat(room, 'ambush');
  } else {
    sfx.heal();
    const nextPct = Math.round(getLongRestAmbushChance(r.floor, r.floorLongRests) * 100);
    setLog(`Descanso longo #${r.floorLongRests} concluido! 100% HP/MP restaurados (proximo risco neste andar: ${nextPct}%).`);
    updateGameUI();
  }
}

// ==========================================
// CONSUMIVEIS UNIFICADOS (1 POR TURNO EM COMBATE COMO ACAO LIVRE) E REVIVE
// ==========================================
function useConsumableByIndex(idx, inCombat = false) {
  const r = state.run;
  if (!r || !r.backpack[idx]) return;
  if (inCombat && (r.mode !== 'combat' || r.turnLock || r.usedItemThisTurn)) return;

  const item = r.backpack[idx];
  const k = item.itemKind;
  if (!inCombat && !OUT_OF_COMBAT_USABLE.has(k)) return;
  if ((k === 'potion_hp' || k === 'potion_hp_major') && r.hp >= r.maxHp) return;
  if (k === 'potion_mp' && r.mp >= r.maxMp) return;
  if (k === 'potion_elixir' && r.hp >= r.maxHp && r.mp >= r.maxMp && !Object.values(r.heroDebuffs).some((v) => v > 0)) return;
  if (k === 'creature_scroll' && r.prestigeId !== 'evoker') {
    const alive = findAliveCustomSummon(r, item.creatureKind || 'wolf');
    if (alive) {
      sfx.defeat();
      setLog(`Pergaminho falhou: ${alive.name} ja esta em campo!`);
      return;
    }
  }

  const eff = getEffectiveStats(r);
  const isPotionKind = k.startsWith('potion_') || k === 'bomb';
  const potMult = isPotionKind ? (1 + (eff.potionPower || 0)) : 1;
  const savedFlask = isPotionKind && (eff.potionSaveChance || 0) > 0 && Math.random() < eff.potionSaveChance;
  if (!savedFlask) removeOneFromBackpack(r, idx);

  const hPt = getHeroPoint();
  let surgeNote = '';
  if (inCombat && isPotionKind && r.flags.has('ar_potion_surge')) {
    r.dodgeFury = 1;
    r.mp = Math.min(r.maxMp, r.mp + 8);
    surgeNote = ' [Elixir: +25% ATQ/MAG e +8 MP!]';
  }
  const savedNote = savedFlask ? ' [Frasco preservado!]' : '';
  const freeSuffix = (inCombat ? ' Acao livre (1/turno): voce ainda pode atacar!' : '') + savedNote + surgeNote;

  if (inCombat) {
    r.usedItemThisTurn = true;
    r.pkmnSubmenu = 'root';
  }

  // 1. Pocoes de Cura e Mana (amplificadas pelo Artifice/Alquimista!)
  if (k === 'potion_hp' || k === 'potion_hp_major') {
    const pct = (k === 'potion_hp_major' ? 0.65 : 0.35) * potMult;
    const heal = Math.round(r.maxHp * pct);
    r.hp = Math.min(r.maxHp, r.hp + heal);
    playHeroAnim('cast', 18); vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    pulseUi('pkmn-hero-plate', 'ui-heal-pulse'); sfx.heal();
    addFloaterAt(`+${heal} HP`, '#47b865', hPt.x, hPt.y, k === 'potion_hp_major' || potMult > 1);
    setLog(`Usou ${item.name} (+${heal} HP)!${freeSuffix}`);
    updateGameUI();
    return;
  }

  if (k === 'potion_elixir') {
    const heal = r.maxHp - r.hp;
    const mpGain = Math.round(r.maxMp * 0.5 * potMult);
    r.hp = r.maxHp;
    r.mp = Math.min(r.maxMp, r.mp + mpGain);
    r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    playHeroAnim('cast', 24);
    vfx.spawnEffect('heal', hPt.x, hPt.y, hPt.x, hPt.y);
    vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y);
    pulseUi('pkmn-hero-plate', 'ui-heal-pulse'); sfx.holy();
    addFloaterAt('ELIXIR 100%!', '#f7d547', hPt.x, hPt.y, true);
    setLog(`Usou Elixir Supremo (+${heal} HP, +${mpGain} MP e purificou)!${freeSuffix}`);
    updateGameUI();
    return;
  }

  if (k === 'potion_mp') {
    const gain = Math.round(r.maxMp * 0.5 * potMult);
    r.mp = Math.min(r.maxMp, r.mp + gain);
    playHeroAnim('cast', 18); vfx.spawnEffect('mana', hPt.x, hPt.y, hPt.x, hPt.y); sfx.mana();
    addFloaterAt(`+${gain} MP`, '#4fd1e8', hPt.x, hPt.y);
    setLog(`Usou Pocao de Mana (+${gain} MP)!${freeSuffix}`);
    updateGameUI();
    return;
  }

  // 2. Pocao de Armadura (Barreira forte + DEF/DEFM extra ate o fim da luta)
  if (k === 'potion_armor') {
    const sh = Math.round((22 + r.floor * 8) * (1 + eff.healPower) * potMult);
    const defGain = Math.round((3 + r.floor) * potMult);
    r.shield += sh;
    r.combatArmorBonus = (r.combatArmorBonus || 0) + defGain;
    playHeroAnim('cast', 20);
    vfx.spawnEffect('shield', hPt.x, hPt.y, hPt.x, hPt.y);
    sfx.shield();
    addFloaterAt(`+${sh} ESC / +${defGain} DEF`, '#a9bede', hPt.x, hPt.y, true);
    setLog(`Usou Pocao de Armadura (+${sh} Barreira e +${defGain} DEF/DEFM nesta luta)!${freeSuffix}`);
    updateGameUI();
    return;
  }

  // 3. Pocoes Ofensivas (Fogo, Agua, Veneno, Maldito, Bomba)
  if (['potion_fire', 'potion_water', 'potion_poison', 'potion_cursed', 'bomb'].includes(k)) {
    const cfgMap = {
      potion_fire: { atkType: 'fire', targetMode: 'multi2', base: Math.round((24 + r.floor * 11) * potMult), vfx: 'fire', sfx: () => sfx.fire(), deb: (e) => { e.burn = Math.max(e.burn, 3); }, tag: 'Queimadura' },
      potion_water: { atkType: 'water', targetMode: 'multi2', base: Math.round((22 + r.floor * 10) * potMult), vfx: 'ice', sfx: () => sfx.ice(), deb: (e) => { e.chill = Math.max(e.chill, 2); }, tag: 'Congelamento' },
      potion_poison: { atkType: 'poison', targetMode: 'all', base: Math.round((18 + r.floor * 9) * potMult), vfx: 'poison', sfx: () => sfx.poison(), deb: (e) => { e.poison = Math.max(e.poison, 3); }, tag: 'Veneno' },
      potion_cursed: { atkType: 'cursed', targetMode: 'multi2', base: Math.round((23 + r.floor * 11) * potMult), vfx: 'shadow_combo', sfx: () => sfx.magic(), deb: (e) => { e.poison = Math.max(e.poison, 2); e.bleed = Math.max(e.bleed, 2); e.chill = Math.max(e.chill, 2); }, tag: 'Ven/Sang/Gelo' },
      bomb: { atkType: 'fire', targetMode: 'all', base: Math.round((28 + r.floor * 12) * potMult), vfx: 'fire', sfx: () => sfx.fire(), deb: (e) => { e.burn = Math.max(e.burn, 2); }, tag: 'Queimadura' },
    };
    const cfg = cfgMap[k];
    const targets = getTargetEnemyIndices(cfg.targetMode);
    playHeroAnim('attack', 20);
    let total = 0;
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const tm = getEffectiveTypeMatch(cfg.atkType, e.types);
      const dmg = dealDamageToEnemy(e, Math.round(cfg.base * tm.mult));
      total += dmg;
      if (e.hp > 0) cfg.deb(e);
      playEnemyAnim(tIdx, 'hurt', 22);
      vfx.spawnEffect(cfg.vfx, hPt.x, hPt.y, ePt.x, ePt.y);
      pulseUi(`enemy-card-${tIdx}`, 'ui-hit-pulse');
      const rel = formatTypeRelTag(tm);
      addFloaterAt(`-${dmg}${rel}`, tm.relation === 'super' ? '#7dff9b' : '#f08c2e', ePt.x, ePt.y, true);
    });
    vfx.addTrauma(0.5); vfx.addHitStop(3); cfg.sfx();
    const tr = checkBossPhaseTransitions();
    ensureValidTarget();
    showCombatActionBanner(k === 'bomb' ? '💣' : '🧪', getHeroDisplayName(), item.name, `${total} dano + ${cfg.tag}`, 'hero', 1400);
    if (getLivingEnemyIndices().length === 0) {
      r.turnLock = true;
      const seq = combatSeq;
      setLog(`${item.name} derrotou os inimigos (${total} dano)!`);
      updateGameUI();
      setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, 760);
    } else {
      if (!tr) setLog(`${item.name} atingiu ${targets.length} alvo(s) (${total} dano + ${cfg.tag})!${freeSuffix}`);
      updateGameUI();
    }
    return;
  }

  // 4. Pergaminho de Magia de Qualquer Classe (0 MP, acao livre)
  if (k === 'spell_scroll') {
    const sp = item.scrollSpell || SCROLL_SPELL_POOL[0];
    const targets = getTargetEnemyIndices(sp.targetMode || 'all');
    const spellPower = Math.max(eff.mag, eff.atk, 10 + r.floor * 5);
    playHeroAnim('cast', 24);
    let total = 0;
    let stunned = 0;
    targets.forEach((tIdx) => {
      const e = r.enemies[tIdx];
      const ePt = getEnemyPoint(tIdx);
      const tm = getEffectiveTypeMatch(sp.attackType, e.types);
      const defCut = sp.fullPierce ? 0 : (e.mdef ?? e.def) * 0.5;
      const raw = Math.max(4, Math.round(spellPower * sp.mult * tm.mult - defCut));
      const dmg = dealDamageToEnemy(e, raw);
      total += dmg;
      if (e.hp > 0) {
        if (sp.burn) e.burn = Math.max(e.burn, sp.burn);
        if (sp.chill) e.chill = Math.max(e.chill, sp.chill);
        if (sp.poison) e.poison = Math.max(e.poison, sp.poison);
        if (sp.stunChance && tryApplyStun(e, sp.stunChance)) { stunned += 1; addFloaterAt('STUN!', '#f7d547', ePt.x, ePt.y - 16, true); }
      }
      playEnemyAnim(tIdx, 'hurt', 22);
      vfx.spawnEffect(getVfxForType(sp.attackType, 'prismatic'), hPt.x, hPt.y, ePt.x, ePt.y);
      pulseUi(`enemy-card-${tIdx}`, 'ui-hit-pulse');
      const rel = formatTypeRelTag(tm);
      addFloaterAt(`-${dmg}${rel}`, '#8ae8ff', ePt.x, ePt.y, true);
    });
    if (sp.healPct) {
      const hl = healHero(r.maxHp * sp.healPct);
      addFloaterAt(`+${hl} HP`, '#47b865', hPt.x, hPt.y);
    }
    if (sp.cleanse) r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
    vfx.addTrauma(0.55); vfx.addHitStop(4); sfx.magic();
    const tr = checkBossPhaseTransitions();
    ensureValidTarget();
    if (getLivingEnemyIndices().length === 0) {
      r.turnLock = true;
      const seq = combatSeq;
      setLog(`Pergaminho [${sp.name}] derrotou os inimigos (${total} dano)!`);
      updateGameUI();
      setTimeout(() => { if (state.run && state.run.mode === 'combat' && combatSeq === seq) winCombat(); }, 400);
    } else {
      if (!tr) setLog(`Pergaminho [${sp.name} (${sp.className})]: ${total} dano em ${targets.length}${stunned > 0 ? `, ${stunned} STUN` : ''}!${freeSuffix}`);
      showCombatActionBanner('📜', getHeroDisplayName(), sp.name, `${total} dano em ${targets.length} alvo(s)`, 'hero', 1400);
      updateGameUI();
    }
    return;
  }

  // 5. Pergaminho de Invocacao de Criatura (otimo para classes nao invocadoras!)
  if (k === 'creature_scroll') {
    playHeroAnim('cast', 22);
    const sm = summonCustomCreature(item.creatureKind || 'wolf');
    sfx.summon();
    addFloaterAt(`${sm.name}!`, '#7dff9b', hPt.x, hPt.y, true);
    setLog(`Pergaminho invocou ${sm.name} (${sm.hp} HP, ${COMBAT_TYPES[sm.element].name})!${freeSuffix}`);
    updateGameUI();
    return;
  }

  // 6. Pergaminho Elemental
  if (k === 'summon_scroll') {
    const elements = ['fire', 'water', 'earth', 'lightning'];
    const el = elements[Math.floor(Math.random() * elements.length)];
    playHeroAnim('cast', 22);
    const sm = summonElementalFor(el);
    sfx.summon();
    addFloaterAt(`${sm.name}!`, '#4fd1e8', hPt.x, hPt.y, true);
    setLog(`Pergaminho Elemental invocou ${sm.name} (${sm.hp} HP)!${freeSuffix}`);
    updateGameUI();
  }
}

function handleHeroDeath(fromEnemyTurn = false) {
  const r = state.run;
  if (!r) return false;
  const eff = getEffectiveStats(r);
  const hPt = getHeroPoint();
  const currRoom = r.maze && r.maze.rooms ? r.maze.rooms.get(r.maze.currentKey) : null;

  const finalizeReviveState = (msg, isSync) => {
    if (r.mode === 'event' && currRoom && !currRoom.cleared) {
      finishEvent(currRoom, msg);
    } else if (r.mode === 'combat') {
      if (!isSync) {
        setLog(msg);
        finishTurnCycle();
      } else if (!fromEnemyTurn) {
        r.turnLock = false;
        setLog(msg);
        updateGameUI();
      } else {
        setLog(msg);
        updateGameUI();
      }
    } else {
      r.turnLock = false;
      setLog(msg);
      updateGameUI();
    }
    saveActiveRun();
  };

  if (r.mode === 'combat' && r.flags.has('bz_undying_rage') && !r.floorUndyingUsed) {
    r.floorUndyingUsed = true;
    r.undyingUsed = true;
    r.hp = r.flags.has('bz_undying_master') ? Math.max(1, Math.round(r.maxHp * 0.20)) : 1;
    r.undyingVampTurns = 1;
    if (r.flags.has('bz_undying_master')) r.nextCritGuaranteed = true;
    sfx.bossRoar(); addFloaterAt('IMORTAL (1 HP)!', '#ff3b52', hPt.x, hPt.y, true);
    finalizeReviveState('RECUSA EM CAIR! O Berzerker permaneceu de pe com furia vampirica!', true);
    return true;
  }

  if (r.mode === 'combat' && r.flags.has('pal_martyr_save') && !r.martyrUsed) {
    r.martyrUsed = true;
    r.hp = Math.max(1, Math.round(r.maxHp * 0.25));
    sfx.holy(); addFloaterAt('MARTIR!', '#fff099', hPt.x, hPt.y, true);
    finalizeReviveState('Martir Imortal! A luz divina manteve voce de pe com 25% de Vida!', true);
    return true;
  }

  if (eff.skeletonRevive && !r.skeletonReviveUsed) {
    r.skeletonReviveUsed = true;
    r.hp = Math.round(r.maxHp * 0.40);
    sfx.levelUp(); addFloaterAt('ESQUELETO!', '#d4c4ff', hPt.x, hPt.y, true);
    finalizeReviveState('Conjunto Esqueleto ativou! Voce reviveu com 40% de Vida!', true);
    return true;
  }

  if (r.autoRevivesLeft > 0) {
    r.autoRevivesLeft -= 1;
    r.hp = Math.round(r.maxHp * 0.50); r.mp = Math.round(r.maxMp * 0.50);
    sfx.levelUp(); addFloaterAt('FENIX!', '#f7d547', hPt.x, hPt.y, true);
    finalizeReviveState('Coracao de Fenix reviveu voce com 45% HP!', true);
    return true;
  }

  sfx.defeat();
  const actions = [];
  if (!r.adReviveUsedInRun) {
    actions.push({
      label: 'Reviver 1/3 HP (Ad 1x/Run)',
      cls: 'btn-primary',
      onClick: async () => {
        closeModal();
        const ok = await ads.showRewarded('Reviver com 1/3 da Vida (33% HP, unico da run)');
        if (!state.run) return;
        if (ok) {
          r.adReviveUsedInRun = true;
          r.hp = Math.max(1, Math.round(r.maxHp / 3));
          r.mp = Math.round(r.maxMp * 0.4);
          sfx.heal();
          finalizeReviveState('Voce reviveu com 1/3 da Vida (ressurreicao unica da run utilizada)!', false);
        } else {
          handleHeroDeath(false);
        }
      },
    });
    actions.push({
      label: 'Reviver 2/3 HP + Purifica (Mega Ad 1x/Run)',
      cls: 'btn-gold',
      onClick: async () => {
        closeModal();
        const ok = await ads.showMegaRewarded('Reviver com 2/3 da Vida (67% HP) + Purificar (unico da run)');
        if (!state.run) return;
        if (ok) {
          r.adReviveUsedInRun = true;
          r.hp = Math.max(1, Math.round((r.maxHp * 2) / 3));
          r.mp = Math.round(r.maxMp * 0.7);
          r.heroDebuffs = { poison: 0, burn: 0, bleed: 0, chill: 0 };
          sfx.holy();
          finalizeReviveState('Mega Propaganda! Voce voltou com 2/3 da Vida e purificado (ressurreicao unica da run utilizada)!', false);
        } else {
          handleHeroDeath(false);
        }
      },
    });
  }
  const d1Bonus = !state.meta.firstRunBonusClaimed ? FIRST_RUN_SOUL_BONUS : 0;
  const baseTotalSouls = r.soulsEarned + d1Bonus;
  const doubledSouls = Math.min(MAX_RUN_SOULS, r.soulsEarned * 2) + d1Bonus;
  if (doubledSouls > baseTotalSouls) {
    actions.push({
      label: `Dobrar Almas (+${doubledSouls} total) (Ad)`,
      cls: 'btn-secondary',
      onClick: async () => {
        closeModal();
        const ok = await ads.showRewarded(`Dobrar Almas (+${doubledSouls})`);
        finishRun(ok ? Math.min(MAX_RUN_SOULS, r.soulsEarned * 2) : r.soulsEarned);
      },
    });
  }
  actions.push({
    label: `Voltar a Taverna (+${baseTotalSouls} Almas)`,
    cls: 'btn-secondary',
    onClick: async () => {
      closeModal();
      await ads.maybeShowInterstitial();
      finishRun(r.soulsEarned);
    },
  });

  openModal(
    'Voce Caiu na Masmorra',
    `<p>Classe: <strong>${getHeroDisplayName()} (Nv.${r.level})</strong> | Andar ${r.floor}</p>
     <p>Almas Eternas coletadas: <strong>+${r.soulsEarned}/${MAX_RUN_SOULS}</strong></p>
     ${d1Bonus > 0 ? `<div class="choice-mod"><strong>Bonus Unico de 1a Incursao: +${d1Bonus} Almas!</strong> (Total garantido: +${baseTotalSouls} Almas p/ forjar sua 1a reliquia!)</div>` : ''}
     <p class="muted-note">${r.adReviveUsedInRun ? 'Ressurreicao por anuncio ja utilizada nesta partida (limite: 1 por run).' : 'Voce pode ressuscitar assistindo anuncio apenas 1 vez por run.'}</p>`,
    actions
  );
  return false;
}

function finishRun(soulsGain) {
  combatSeq += 1;
  vfx.clear();
  clearSavedRun();
  const d1Bonus = !state.meta.firstRunBonusClaimed ? FIRST_RUN_SOUL_BONUS : 0;
  if (d1Bonus > 0) state.meta.firstRunBonusClaimed = true;
  const capped = Math.min(MAX_RUN_SOULS, Math.max(0, Math.round(soulsGain || 0))) + d1Bonus;
  state.meta.souls += capped;
  writeSave(state.meta);
  state.run = null;
  showScreen('menu');
  renderMenu();
}

// ==========================================
// ATUALIZACAO DE HUD, MULTI-PLACAS, EVOCACOES E TOOLTIPS
// ==========================================
function getBarClass(pct) {
  if (pct <= 25) return 'low';
  if (pct <= 55) return 'mid';
  return '';
}

function setPkmnBar(el, pct) {
  el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  el.classList.remove('mid', 'low');
  const cls = getBarClass(pct);
  if (cls) el.classList.add(cls);
}

// Estimativa fiel do dano de habilidades ofensivas contra o inimigo atualmente selecionado
function estimateSkillDamage(skill, isUltimate = false) {
  const r = state.run;
  if (!r || !r.enemies || r.enemies.length === 0) return null;
  if (skill.targetMode === 'self') return null;
  const nonDmgTypes = new Set(['shield_heal', 'starter_defend', 'starter_evade', 'summon_golem', 'summon_custom', 'illusion_mirror', 'spirit_heal_all', 'warlock_consume', 'paladin_aegis', 'barb_brace', 'warden_pack_call']);
  if (nonDmgTypes.has(skill.type)) return null;

  const tIdx = ensureValidTarget();
  const e = r.enemies[tIdx];
  if (!e || e.hp <= 0) return null;

  const eff = getEffectiveStats(r);
  const dmgStyle = getSkillDmgStyle(skill);
  const hasLinkPact = skill.id === 'bx_base' && r.flags.has('bx_link') && (r.summons || []).some((s) => s && s.hp > 0);
  const baseOff = (skill.adaptiveOff ? Math.max(eff.atk, eff.mag) : (dmgStyle === 'magic' ? eff.mag : eff.atk))
    + Math.round(eff.def * (skill.defScaling || 0))
    + (hasLinkPact ? Math.round(eff.mag * 0.38) : 0);
  const targetDefStat = dmgStyle === 'magic' ? (e.mdef ?? e.def) : e.def;
  let mult = skill.mult || 1;
  let atkType = getSkillAttackType(skill, eff);
  let fullPierce = ['pierce', 'pierce_bleed', 'paladin_ult', 'merc_ult', 'archmage_ult', 'evoker_ult', 'trickster_ult', 'necro_ult', 'warlock_ult', 'hunter_ult', 'warden_ult', 'shaman_ult', 'spirit_ult', 'priest_ult', 'alchemist_ult', 'mechanic_ult', 'peasant_cauldron', 'peasant_steal', 'berzerker_ult', 'totemic_ult'].includes(skill.type);
  let forceCrit = ['ambush', 'paladin_ult', 'merc_ult', 'archmage_ult', 'trickster_ult', 'warlock_explode', 'warlock_ult', 'hunter_ult', 'warden_ult', 'shaman_ult', 'priest_ult', 'alchemist_ult', 'mechanic_ult', 'peasant_cauldron', 'berzerker_ult', 'totemic_ult'].includes(skill.type) || r.nextCritGuaranteed;

  let hits = 1;
  const livingCount = getLivingEnemyIndices().length;
  if (skill.type === 'multi') {
    hits = (livingCount === 1 || skill.targetMode === 'all') ? (skill.hits || 2) : 1;
  } else if (skill.type === 'berzerk_rampage') {
    hits = (skill.hits || 3) + (r.flags.has('bz_extra_hit_low') && r.hp <= r.maxHp * 0.55 ? 1 : 0);
  } else if (skill.type === 'feral_pounce' && r.beastTurns > 0) {
    mult *= 1.40;
  } else if (skill.type === 'trickster_clone_strike') {
    mult *= (1 + (r.illusions || 0) * 0.30);
  } else if (skill.type === 'berzerk_undying_strike') {
    mult *= (1 + (1 - r.hp / Math.max(1, r.maxHp)) * 0.90);
  } else if (skill.type === 'berzerker_ult') {
    mult *= (1 + (1 - r.hp / Math.max(1, r.maxHp)) * 0.60);
  } else if (skill.type === 'berzerk_scourge') {
    const sDeb = Object.values(r.heroDebuffs || {}).filter((v) => v > 0).length;
    const eDeb = (e.poison > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
    mult *= (1 + (sDeb + eDeb) * 0.35);
  } else if (skill.type === 'merc_ult') {
    hits = skill.hits || 2;
  } else if (skill.type === 'warden_ult') {
    hits = 3;
  } else if (skill.type === 'assassin_ult') {
    mult = 0.75 + 0.85 + 0.95;
  } else if (skill.type === 'pierce_bleed' && e.bleed > 0) {
    mult *= 1.35;
  } else if (skill.type === 'curse_detonate') {
    const deb = (e.poison > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
    mult *= (1 + deb * 0.32);
  } else if (skill.type === 'assassin_combo') {
    if (e.stun > 0) { mult *= 1.9; fullPierce = true; }
    else if (e.poison > 0) { mult *= 1.2; }
    else if (e.bleed > 0) { mult *= 1.4; forceCrit = true; fullPierce = true; }
  } else if (skill.type === 'warlock_explode') {
    if (r.summons.length > 0) mult *= 1.20;
  } else if (skill.type === 'warlock_ult') {
    mult *= (1 + r.summons.length * 0.35);
  } else if (skill.type === 'hunter_cycle_ammo') {
    const cycle = ['fire', 'water', 'lightning', 'poison'];
    atkType = cycle[(cycle.indexOf(r.hunterAmmo || 'fire') + 1) % cycle.length];
  }

  let estOff = baseOff;
  if (skill.type === 'shaman_beast' && r.beastTurns <= 0) {
    const beastPct = dmgStyle === 'magic' ? 0.35 : 0.45;
    estOff = baseOff + Math.round(baseOff * beastPct);
  }
  if (r.flags.has('ht_ammo_imbue') && skill.category === 'physical') atkType = r.hunterAmmo || atkType;
  else if (r.flags.has('pal_holy_strikes') && (skill.attackType === 'weapon' || skill.category === 'physical')) atkType = 'holy';

  let otherMult = 1 + eff.skillDmgPct;
  if (r.dodgeFury > 0) otherMult *= 1.25;
  if (skill.category === 'magic' && r.flags.has('am_resonance') && ((r.magicCastCount + 1) % 2 === 0)) otherMult *= 1.32;
  if (r.flags.has('mg_control_amp') && (e.chill > 0 || e.stun > 0)) otherMult *= 1.30;

  let statusAtkMult = 1.0;
  if (!forceCrit && !r.flags.has('bz_undying_rage')) {
    if ((r.heroDebuffs.burn || 0) > 0 && dmgStyle === 'physical') statusAtkMult *= 0.78;
    if ((r.heroDebuffs.chill || 0) > 0) statusAtkMult *= (dmgStyle === 'magic' ? 0.78 : 0.90);
  }

  const typeMatch = getEffectiveTypeMatch(atkType, e.types);
  if (r.prestigeId === 'hunter' && typeMatch.relation === 'super') otherMult *= 1.20;
  const stabMult = getHeroStabMult(atkType, eff);
  const isHoly = atkType === 'holy' || skill.holy || eff.weaponEffect === 'holy' || eff.enchantEffects.has('holy');
  if (isHoly && e.evil && r.passives.holyVsEvil > 0) otherMult *= (1 + r.passives.holyVsEvil);
  if (eff.weaponEffect === 'holy' && e.evil) otherMult *= 1.15;
  if (eff.weaponEffect === 'stun' && (e.stunImmune || 0) > 0) otherMult *= 1.16;

  const negCount = (e.poison > 0 ? 1 : 0) + (e.stun > 0 ? 1 : 0) + (e.bleed > 0 ? 1 : 0) + (e.burn > 0 ? 1 : 0) + (e.chill > 0 ? 1 : 0) + ((e.acid || 0) > 0 ? 1 : 0);
  const totEstCombo = (r.passives.comboBonus || 0) + (eff.comboAdd || 0);
  if (negCount > 0 && totEstCombo > 0) otherMult *= (1 + totEstCombo);
  if (negCount > 0 && r.flags.has('as_opportunist')) otherMult *= (1 + negCount * 0.22);
  if (negCount >= 2 && r.flags.has('bx_torment')) otherMult *= 1.25;
  if (skill.id === 'dr_base' && r.flags.has('dr_pack_whip') && (r.summons || []).some((s) => s && s.hp > 0)) {
    otherMult *= 1.35;
  }
  const missEst = 1 - (r.hp / Math.max(1, r.maxHp));
  if (r.flags.has('wl_blood_pact')) otherMult *= (1.22 + missEst * 0.34);
  if (r.flags.has('bb_missing_hp_rage')) otherMult *= (1 + missEst * 0.28);
  if (r.flags.has('bz_low_hp_vamp') && missEst >= 0.50) {
    const sDeb = Object.values(r.heroDebuffs || {}).filter((v) => v > 0).length;
    otherMult *= (1 + sDeb * 0.25);
  }
  if (skill.elementalImbue || r.flags.has('tr_elem_imbue') || r.passives.elementalBonus > 0) {
    otherMult *= (1 + (r.passives.elementalBonus || 0.24));
  }

  const warDrumsEst = (r.flags.has('tot_war_drums') && (r.summons || []).some((s) => s && s.hp > 0 && s.kind === 'totem_war')) ? 0.40 : 0;
  const critMult = forceCrit ? (1.50 + (r.passives.critMultBonus || 0) + (eff.critMultAdd || 0) + warDrumsEst) : 1.0;
  const extraEstPierce = (skill.type === 'curse_detonate' || skill.type === 'warlock_explode') ? 0.55 : 0;
  let pierce = fullPierce ? 1 : Math.min(0.95, eff.armorPierce + (skill.pierceBonus || 0) + extraEstPierce + (hasLinkPact ? 0.25 : 0));
  if (eff.weaponEffect === 'lightning') pierce = Math.min(0.95, pierce + 0.25);
  if (forceCrit && r.flags.has('rg_crit_pierce')) pierce = Math.min(0.95, pierce + 0.35);
  const rawEnemyDef = (forceCrit && e.visualVariant === 2) ? Math.max(0, targetDefStat - 2) : targetDefStat;
  let effDef = rawEnemyDef * (1 - pierce);
  if (e.poison > 0 && r.flags.has('rg_corrosive')) effDef *= 0.65;
  if ((e.acid || 0) > 0) effDef *= 0.74;
  if (e.chill > 0 && eff.weaponEffect === 'chill') effDef *= 0.90;

  const tMode = skill.targetMode || 'single';
  const hitTargets = tMode === 'all' ? livingCount : (tMode === 'multi2' ? Math.min(2, livingCount) : 1);
  const targetsMult = hitTargets >= 3 ? 0.84 : (hitTargets === 2 ? 0.92 : 1.0);
  const power = Math.max(20, Math.round(65 * mult));

  let perHit = calcBulbapediaDamage({
    attackerLevel: 12 + (r.level || 0),
    power,
    atkStat: estOff,
    defStat: effDef,
    targetsMult,
    stabMult,
    typeMult: typeMatch.mult,
    critMult,
    statusAtkMult,
    otherMult: otherMult * getCombatOvertimeMult(r),
    randomMult: 0.925,
  });
  if (skill.type === 'priest_dome') {
    const sh = Math.round((skill.shieldBase || 28) * (1 + eff.healPower));
    perHit += Math.round((r.shield + sh) * 0.22 * typeMatch.mult);
  }

  const label = hits > 1 ? `~${perHit}x${hits}` : `~${perHit}`;
  return { dmg: perHit * hits, label, power, relation: typeMatch.relation, mult: typeMatch.mult };
}

function estimateConsumableDamage(item) {
  const r = state.run;
  if (!r || !r.enemies || r.enemies.length === 0) return null;
  const tIdx = ensureValidTarget();
  const e = r.enemies[tIdx];
  if (!e || e.hp <= 0) return null;
  const k = item.itemKind;
  const eff = getEffectiveStats(r);
  const potMult = 1 + (eff.potionPower || 0);
  const flaskMap = {
    potion_fire: { t: 'fire', base: Math.round((24 + r.floor * 11) * potMult) },
    potion_water: { t: 'water', base: Math.round((22 + r.floor * 10) * potMult) },
    potion_poison: { t: 'poison', base: Math.round((18 + r.floor * 9) * potMult) },
    potion_cursed: { t: 'cursed', base: Math.round((23 + r.floor * 11) * potMult) },
    bomb: { t: 'fire', base: Math.round((28 + r.floor * 12) * potMult) },
  };
  if (flaskMap[k]) {
    const cfg = flaskMap[k];
    const tm = getEffectiveTypeMatch(cfg.t, e.types);
    return { dmg: Math.round(cfg.base * tm.mult), relation: tm.relation, mult: tm.mult };
  }
  if (k === 'spell_scroll') {
    const sp = item.scrollSpell || SCROLL_SPELL_POOL[0];
    const spellPower = Math.max(eff.mag, eff.atk, 10 + r.floor * 5);
    const tm = getEffectiveTypeMatch(sp.attackType, e.types);
    const defCut = sp.fullPierce ? 0 : (e.mdef ?? e.def) * 0.5;
    return { dmg: Math.max(4, Math.round(spellPower * sp.mult * tm.mult - defCut)), relation: tm.relation, mult: tm.mult };
  }
  return null;
}

function updateGameUI() {
  const r = state.run;
  if (!r) return;
  const eff = getEffectiveStats(r);

  const activeHeroSprite = resolveHeroArtKey(r.beastTurns > 0 ? 'beast_form' : r.heroSprite, r.gender || 'm');
  const pCtx = $('hud-portrait').getContext('2d');
  pCtx.imageSmoothingEnabled = false;
  pCtx.clearRect(0, 0, 64, 64);
  pCtx.drawImage(getPortraitCanvas(activeHeroSprite), 0, 0);

  $('hud-class').textContent = getHeroDisplayName();
  const branchTag = r.cls.isPeasant
    ? `Oficios ${r.level}/20`
    : (r.prestigeId ? 'Prestigio' : (Object.keys(r.branchChoices || {}).length > 0 ? 'Trilha Livre' : 'Base'));
  $('hud-branch').textContent = branchTag;
  $('hud-lvl').textContent = `Nv.${r.level}`;
  $('hud-floor').textContent = `Andar ${r.floor}`;
  $('hud-gold').textContent = r.gold;
  if ($('btn-sound-game')) $('btn-sound-game').textContent = sfx.enabled ? 'SOM' : 'MUDO';
  if ($('cnt-bag-main')) $('cnt-bag-main').textContent = `${r.backpack.length}/${MAX_BACKPACK}`;

  $('bar-hp').style.width = `${Math.max(0, (r.hp / r.maxHp) * 100)}%`;
  $('txt-hp').textContent = `${r.hp}/${r.maxHp}`;
  $('bar-mp').style.width = `${Math.max(0, (r.mp / r.maxMp) * 100)}%`;
  $('txt-mp').textContent = `${r.mp}/${r.maxMp}`;
  $('bar-xp').style.width = `${Math.max(0, (r.xp / r.xpNext) * 100)}%`;
  $('txt-xp').textContent = `${r.xp}/${r.xpNext}`;

  const isCombat = r.mode === 'combat';
  if ($('game-top-hud')) $('game-top-hud').classList.toggle('in-combat-slim', isCombat);
  if ($('btn-open-tree')) $('btn-open-tree').innerHTML = `${pxIconHtml('tree_icon')} ARVORE`;
  if ($('btn-open-equip')) $('btn-open-equip').innerHTML = `${pxIconHtml('bag_icon')} MOCHILA`;
  if ($('btn-open-types')) $('btn-open-types').innerHTML = `${pxIconHtml('book_icon')} TIPOS`;
  if ($('btn-combat-speed')) {
    const sp2 = state.meta && state.meta.combatSpeed === 2;
    $('btn-combat-speed').classList.toggle('fast-2x', Boolean(sp2));
    $('btn-combat-speed').innerHTML = `${pxIconHtml('speed_icon')} ${sp2 ? '2x' : '1x'}`;
  }
  $('room-banner').classList.toggle('hidden', isCombat);
  $('enemy-plates-wrap').classList.toggle('hidden', !isCombat);
  $('pkmn-hero-plate').classList.toggle('hidden', !isCombat);
  if (!isCombat || !r.enemies || r.enemies.length === 0) {
    $('enemy-plates-wrap').innerHTML = '';
  }

  $('panel-explore').classList.toggle('hidden', r.mode !== 'explore');
  $('panel-combat').classList.toggle('hidden', !isCombat);
  $('panel-combat').classList.toggle('turn-locked', Boolean(isCombat && r.turnLock));
  if ($('combat-turn-lock-banner')) {
    $('combat-turn-lock-banner').classList.toggle('hidden', !(isCombat && r.turnLock));
  }
  $('panel-event').classList.toggle('hidden', r.mode !== 'event');

  const currRoom = r.maze.rooms.get(r.maze.currentKey);
  saveActiveRun();
  syncMusicTrack();
  if (!isCombat) {
    const meta = ROOM_META[currRoom.type];
    const lbl = currRoom.isBossAntechamber ? 'Fogueira do Chefe' : meta.label;
    $('room-banner').textContent = `${lbl} (${currRoom.x + 1},${currRoom.y + 1})`;
    $('floor-theme-name').textContent = `${getTheme(r.floor).name} (${r.maze.size}x${r.maze.size})`;
    const modEl = $('floor-mod-badge');
    if (modEl) {
      const fm = r.floorMod || FLOOR_MODIFIERS[0];
      if (fm.id !== 'stable') {
        modEl.classList.remove('hidden');
        modEl.textContent = fm.name;
        modEl.style.color = fm.color;
        modEl.style.borderColor = fm.color;
        modEl.dataset.ttKind = 'summon';
        modEl.dataset.ttTitle = `${fm.name} (Andar ${r.floor})`;
        modEl.dataset.ttDetail = fm.desc;
      } else {
        modEl.classList.add('hidden');
      }
    }
  }

  if (r.mode === 'explore') {
    $('enemy-plates-wrap').innerHTML = '';
    renderMinimap();
    document.querySelectorAll('.dpad-btn').forEach((btn) => {
      btn.disabled = !currRoom.exits[btn.dataset.dir];
    });
    const lrBtn = $('btn-long-rest');
    if (lrBtn) {
      const canRest = Boolean(currRoom && currRoom.visited && currRoom.cleared);
      const needsRest = r.hp < r.maxHp || r.mp < r.maxMp;
      const riskPct = Math.round(getLongRestAmbushChance(r.floor, r.floorLongRests || 0) * 100);
      lrBtn.disabled = !canRest || !needsRest;
      lrBtn.textContent = needsRest ? `Descanso (100% HP | Risco ${riskPct}%)` : 'HP e MP Cheios';
    }
  } else if (isCombat && r.enemies.length > 0) {
    ensureValidTarget();

    // Determina habilidade de referencia para Previa de Dano ao vivo na barra de HP do alvo selecionado!
    let previewSk = null;
    if (hoveredPreviewSkillId) {
      previewSk = r.skills.find((s) => s.id === hoveredPreviewSkillId) || (r.ultimate && r.ultimate.id === hoveredPreviewSkillId ? r.ultimate : null);
    }
    if (!previewSk) {
      previewSk = r.skills.find((s) => s.id !== r.cls.baseSkill.id && r.mp >= getEffectiveMpCost(s) && getSkillCd(s) <= 0 && !getSummonLockReason(r, s) && s.targetMode !== 'self') || r.skills[0];
    }
    const previewEst = previewSk ? estimateSkillDamage(previewSk, Boolean(r.ultimate && previewSk.id === r.ultimate.id)) : null;

    // Placas clicaveis dos 1 a 3 inimigos (sem barra triplicada de intencao; com Previa de Dano & Letalidade!)
    const wrap = $('enemy-plates-wrap');
    wrap.classList.remove('multi-2', 'multi-3');
    if (r.enemies.length === 2) wrap.classList.add('multi-2');
    else if (r.enemies.length >= 3) wrap.classList.add('multi-3');
    const compactCls = r.enemies.length > 1 ? 'compact' : '';
    wrap.innerHTML = r.enemies.map((e, idx) => {
      const dead = e.hp <= 0;
      const selected = !dead && idx === r.selectedEnemyIdx;
      const pct = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100));
      const hitsThisEnemy = !dead && previewEst && (
        previewSk.targetMode === 'all'
        || selected
        || (previewSk.targetMode === 'multi2' && getTargetEnemyIndices('multi2').includes(idx))
      );
      const netHpDmg = hitsThisEnemy ? Math.max(0, previewEst.dmg - (e.shield || 0)) : 0;
      const afterPct = Math.max(0, Math.min(pct, ((e.hp - netHpDmg) / e.maxHp) * 100));
      const sliceWidth = Math.max(0, pct - afterPct);
      const isLethal = hitsThisEnemy && netHpDmg >= e.hp;

      const typesHtml = (e.types || ['neutral']).map((t) => renderTypeBadge(t)).join('');
      const ePoisonDmg = calcEnemyDotTick(e, 'poison', r);
      const eBurnDmg = calcEnemyDotTick(e, 'burn', r);
      const eBleedDmg = calcEnemyDotTick(e, 'bleed', r);
      const st = [];
      if (e.shield > 0) st.push(renderStatusBadge('shield', `ESC ${e.shield}`, `Absorve ate ${e.shield} de dano direto.`));
      if (e.poison > 0) st.push(renderStatusBadge('poison', `VEN ${e.poison}`, `Tira ${ePoisonDmg} HP/turno (1/12 HP) por ${e.poison}t${r.flags.has('rg_corrosive') ? ' e -35% DEF' : ''}.`));
      if (e.bleed > 0) st.push(renderStatusBadge('bleed', `SANG ${e.bleed}`, `Dano progressivo N/16: tira ${eBleedDmg} HP no proximo turno (${e.bleed}t).`));
      if (e.burn > 0) st.push(renderStatusBadge('burn', `QUEIM ${e.burn}`, `Tira ${eBurnDmg} HP/turno (1/16 HP) e reduz 22% do dano Fisico por ${e.burn}t.`));
      if (e.chill > 0) st.push(renderStatusBadge('chill', `GELO ${e.chill}`, `Reduz 22% do dano Magico e 12% do Fisico inimigo por ${e.chill}t.`));
      if ((e.acid || 0) > 0) st.push(renderStatusBadge('acid', `ACIDO ${e.acid}`, `Reduz 26% da DEF Fisica e Magica por ${e.acid}t.`));
      if (e.stun > 0) st.push(renderStatusBadge('stun', 'STUN', 'Bloqueia 100% da acao no proximo turno.'));
      if ((e.chargeStage || 0) > 0) st.push(renderStatusBadge('charge', `CARGA ${e.chargeStage}/2`, 'Chefe carregando explosao regenerativa!'));
      if (e.furyStacks > 0 || (e.bossScaleStacks || 0) > 0) {
        const totF = (e.furyStacks || 0) + (e.bossScaleStacks || 0);
        st.push(renderStatusBadge('fury', `POD +${totF}`, `Buff acumulado de +${totF} ATQ/MAG nesta luta.`));
      }

      return `
        <div id="enemy-card-${idx}" class="pkmn-plate enemy-card ${compactCls} ${selected ? 'selected-target' : ''} ${dead ? 'dead' : ''}" data-enemy-idx="${idx}">
          <div class="pkmn-row">
            <span class="pkmn-name">${selected ? '▶ ' : ''}${e.name} <span style="color:#ffd166;font-size:10px">Nv.${e.level || 1}</span></span>
            <div class="type-pills">
              ${isLethal ? '<span class="lethal-pill">LETAL</span>' : ''}
              ${typesHtml}
              ${e.isSecretBoss ? '<span class="rare-tag">★ SECRETO</span>' : (e.isRare ? '<span class="rare-tag">◈ RARO</span>' : '')}
              ${e.isElite ? '<span class="elite-tag tt-trigger" data-tt-kind="status" data-tt-key="elite">EL</span>' : ''}
            </div>
          </div>
          <div class="pkmn-hp-wrap">
            <span class="pkmn-hp-lbl">HP</span>
            <div class="pkmn-track">
              <div class="pkmn-fill ${getBarClass(pct)}" style="width:${pct}%"></div>
              ${sliceWidth > 0 ? `<div class="pkmn-preview-slice" style="left:${afterPct}%;width:${sliceWidth}%"></div>` : ''}
            </div>
          </div>
          <div class="pkmn-meta-row">
            <span class="pkmn-sub">${dead ? 'DERROTADO' : `${e.hp}/${e.maxHp}${hitsThisEnemy && netHpDmg > 0 ? ` (-${netHpDmg})` : ''}`}</span>
            <div class="status-pills">${st.join('')}</div>
          </div>
        </div>
      `;
    }).join('');

    wrap.querySelectorAll('.enemy-card').forEach((card) => {
      card.addEventListener('click', (ev) => {
        if (ev.target.closest('.tt-trigger')) return;
        if (ev.target.closest('[data-open-intent]')) {
          ev.stopPropagation();
          selectTarget(Number(card.dataset.enemyIdx));
          openEnemyIntentModal();
          return;
        }
        selectTarget(Number(card.dataset.enemyIdx));
      });
    });

    const intentBox = $('enemy-intent-panel');
    if (intentBox) {
      const rowsHtml = r.enemies.map((e, idx) => {
        if (!e || e.hp <= 0) return '';
        const info = describeEnemyIntentPlain(e);
        const bInfo = getEnemyIntentBubbleInfo(e);
        const selCls = idx === r.selectedEnemyIdx ? ' selected' : '';
        return `<div class="eiw-row${selCls}">
          <span class="eiw-bubble-chip" style="background:${bInfo.bg};border-color:${bInfo.border}">${pxIconHtml(bInfo.spriteKey || 'sword')}</span>
          <span class="eiw-text"><strong>${e.name}:</strong> ${info.shortDesc}</span>
        </div>`;
      }).filter(Boolean).join('');
      intentBox.innerHTML = `
        <div class="eiw-head">
          <span>${pxIconHtml('eye_curse')} Intencao dos Monstros</span>
          <span class="eiw-hint">Toque p/ inspecionar</span>
        </div>
        <div class="eiw-list">${rowsHtml}</div>
      `;
    }

    // Placa do Heroi + Tipos Defensivos + Status + Ate 2 Evocacoes com barra de vida
    $('pkmn-h-name').textContent = getHeroDisplayName();
    $('pkmn-h-types').innerHTML = eff.playerTypes.map((t) => renderTypeBadge(t)).join('');
    $('pkmn-h-lvl').textContent = `Nv.${r.level}`;
    setPkmnBar($('pkmn-h-hpbar'), (r.hp / r.maxHp) * 100);
    if ($('pkmn-h-mpbar')) {
      const mpPct = r.maxMp > 0 ? Math.max(0, Math.min(100, (r.mp / r.maxMp) * 100)) : 0;
      $('pkmn-h-mpbar').style.width = `${mpPct}%`;
    }
    $('pkmn-h-hptxt').textContent = `${r.hp}/${r.maxHp}`;
    $('pkmn-h-mptxt').textContent = `MP ${r.mp}/${r.maxMp}`;

    const hStatus = [];
    const hCounterDmg = Math.round(Math.max(eff.atk, eff.mag) * 0.75);
    if (r.ultimate) {
      const ch = r.ultCharge || 0;
      if (ch >= MAX_ULT_CHARGE) {
        hStatus.push(renderStatusBadge('ultReady', '★ ULT PRONTA', `Toque no Heroi na arena para disparar ${r.ultimate.name} (Sem custo de MP)!`));
      } else {
        hStatus.push(renderStatusBadge('ultProg', `ULT ${ch}/${MAX_ULT_CHARGE}`, `Carrega ${ch}/${MAX_ULT_CHARGE} turnos (persiste entre combates).`));
      }
    }
    if (r.shield > 0) hStatus.push(renderStatusBadge('shield', `ESC ${r.shield}`, `Absorve ate ${r.shield} de dano antes da Vida. Barreira nao usada perde 50% + 5 ao fim do turno.`));
    if (r.guardDmgReduction > 0) hStatus.push(renderStatusBadge('guard', `GUARDA -${Math.round(r.guardDmgReduction * 100)}%`, `Reduz ${Math.round(r.guardDmgReduction * 100)}% do dano recebido neste turno.`));
    if (r.evadeBonusTurn > 0) hStatus.push(renderStatusBadge('evade', `EVASAO +${Math.round(r.evadeBonusTurn * 100)}%`, `Aumenta sua Esquiva em +${Math.round(r.evadeBonusTurn * 100)}% neste turno.`));
    if (r.combatArmorBonus > 0) hStatus.push(renderStatusBadge('armorBuff', `ARM +${r.combatArmorBonus}`, `Buff de Pocao de Armadura: +${r.combatArmorBonus} DEF ate o fim da luta.`));
    if (r.illusions > 0) hStatus.push(renderStatusBadge('illusion', `ILUS x${r.illusions}`, `Anula 100% do proximo golpe e devolve ~${hCounterDmg} dano de Raio (${r.illusions} carga(s)).`));
    if (r.beastTurns > 0) hStatus.push(renderStatusBadge('beast', `FERA ${r.beastTurns}t`, `Buff: +45% ATQ e +4 DEF fixa por ${r.beastTurns}t.`));
    if (r.prestigeId === 'hunter') hStatus.push(renderStatusBadge('ammo', `MUN ${COMBAT_TYPES[r.hunterAmmo || 'fire'].short}`, `Disparos convertidos para ${COMBAT_TYPES[r.hunterAmmo || 'fire'].name} (1,25x/0,75x).`));
    if (r.heroDebuffs.poison > 0) hStatus.push(renderStatusBadge('poison', `VEN ${r.heroDebuffs.poison}`, `Tira ${calcHeroDotTick(r, 'poison')} HP/turno (~1/13 HP) por ${r.heroDebuffs.poison}t.`));
    if (r.heroDebuffs.burn > 0) hStatus.push(renderStatusBadge('burn', `QUEIM ${r.heroDebuffs.burn}`, `Tira ${calcHeroDotTick(r, 'burn')} HP/turno (1/16 HP) e reduz 22% do seu dano Fisico por ${r.heroDebuffs.burn}t.`));
    if (r.heroDebuffs.bleed > 0) hStatus.push(renderStatusBadge('bleed', `SANG ${r.heroDebuffs.bleed}`, `Dano progressivo: tira ${calcHeroDotTick(r, 'bleed')} HP no proximo turno (${r.heroDebuffs.bleed}t).`));
    if (r.heroDebuffs.chill > 0) hStatus.push(renderStatusBadge('chill', `GELO ${r.heroDebuffs.chill}`, `Reduz 22% do seu dano Magico e 10% do Fisico por ${r.heroDebuffs.chill}t.`));
    if ((r.barbRageStacks || 0) > 0) hStatus.push(renderStatusBadge('fury', `FURIA +${Math.min(5, r.barbRageStacks) * 6}%`, 'Bonus acumulado de Ataque ao perder Vida nesta batalha.'));
    if ((r.exposedTurns || 0) > 0) hStatus.push(renderStatusBadge('acid', 'EXPOSTO', 'Frenesi Descontrolado: sofre +20% dano e 0% Esquiva neste turno.'));
    $('pkmn-h-status').innerHTML = hStatus.join('');

    const smBar = $('pkmn-summons-bar');
    if (r.summons.length > 0) {
      smBar.classList.remove('hidden');
      smBar.innerHTML = r.summons.map((sm) => {
        const pct = Math.max(0, Math.min(100, (sm.hp / sm.maxHp) * 100));
        const tName = COMBAT_TYPES[sm.element].name;
        const shortName = sm.isTotem
          ? (sm.kind === 'totem_war' ? 'T.Guerra' : 'T.Animal')
          : (sm.isMedBot ? 'R.Medico' : sm.name.split(' ')[0]);
        const detail = sm.isTotem
          ? (sm.kind === 'totem_war'
            ? `Totem Inerte (${tName}) | HP ${sm.hp}/${sm.maxHp} | Nao ataca; concede +32% ATQ, +15% Critico e +25% Perfuracao enquanto vivo.`
            : `Totem Inerte (${tName}) | HP ${sm.hp}/${sm.maxHp} | Nao ataca; regenera 10% HP/turno e concede +4 DEF/DEFM enquanto vivo.`)
          : (sm.isMedBot
            ? `Tipo ${tName} | ATQ ${sm.atk} | HP ${sm.hp}/${sm.maxHp} | Cura sua Vida, ergue Barreira e dispara todo turno.`
            : `Tipo ${tName} | ATQ ${sm.atk} | HP ${sm.hp}/${sm.maxHp} | Ataca automaticamente todo turno e divide os ataques inimigos.`);
        return `<div class="summon-chip tt-trigger" data-tt-kind="summon" data-tt-title="${sm.name}" data-tt-detail="${detail}">
          <div class="summon-chip-top">
            <span class="summon-chip-name">${shortName}</span>
            <span class="summon-chip-hp">${sm.hp}/${sm.maxHp}</span>
          </div>
          <div class="summon-hp-track"><div class="summon-hp-fill" style="width:${pct}%"></div></div>
        </div>`;
      }).join('');
    } else {
      smBar.classList.add('hidden');
      smBar.innerHTML = '';
    }

    if (r.pkmnSubmenu === 'root') r.pkmnSubmenu = 'moves';
    $('pkmn-root-menu').classList.remove('hidden');
    $('pkmn-moves-menu').classList.toggle('hidden', r.pkmnSubmenu !== 'moves');
    $('pkmn-bag-menu').classList.toggle('hidden', r.pkmnSubmenu !== 'bag');

    // Atualiza Dock Inferior na Zona do Polegar (1 toque para Habilidades, Itens, Alvo, Mochila, Fugir)
    const usableItemsCount = r.backpack.reduce((acc, it) => (it && it.itemKind && it.itemKind !== 'equip' && it.itemKind !== 'crystal' ? acc + getItemQty(it) : acc), 0);
    const livEnemies = getLivingEnemyIndices();
    const selOrder = Math.max(1, livEnemies.indexOf(r.selectedEnemyIdx) + 1);
    if ($('cmd-fight')) {
      $('cmd-fight').classList.toggle('active', r.pkmnSubmenu === 'moves');
      $('cmd-fight').innerHTML = `${pxIconHtml('sword')} HAB.`;
    }
    if ($('cmd-bag')) {
      $('cmd-bag').classList.toggle('active', r.pkmnSubmenu === 'bag');
      $('cmd-bag').innerHTML = `${pxIconHtml('potion')} ITENS${usableItemsCount > 0 ? ` (${usableItemsCount})` : ''}`;
    }
    if ($('btn-cycle-target')) {
      $('btn-cycle-target').classList.toggle('hidden', livEnemies.length <= 1);
      $('btn-cycle-target').innerHTML = `${pxIconHtml('target_icon')} ALVO ${selOrder}/${livEnemies.length}`;
    }
    if ($('cmd-status')) {
      $('cmd-status').innerHTML = `${pxIconHtml('bag_icon')} MOCHILA (${r.backpack.length}/${MAX_BACKPACK})`;
    }
    if ($('cmd-flee')) {
      $('cmd-flee').disabled = Boolean(r.isBoss || r.turnLock);
      $('cmd-flee').innerHTML = `${pxIconHtml('flee_icon')} FUGIR`;
    }

    const hintEl = $('bag-turn-hint');
    if (hintEl) {
      hintEl.classList.toggle('used', r.usedItemThisTurn);
      hintEl.textContent = r.usedItemThisTurn
        ? 'Item ja usado neste turno.'
        : '1 item por turno (acao livre)';
    }

    if (r.pkmnSubmenu === 'bag') {
      const bagGrid = $('combat-bag-grid');
      bagGrid.innerHTML = '';
      const groups = new Map();
      r.backpack.forEach((it, idx) => {
        if (!it || it.itemKind === 'equip' || it.itemKind === 'crystal') return;
        const gKey = getConsumableStackKey(it);
        const q = getItemQty(it);
        if (!groups.has(gKey)) groups.set(gKey, { item: it, idx, count: q });
        else groups.get(gKey).count += q;
      });

      if (groups.size === 0) {
        bagGrid.innerHTML = '<div class="bag-empty">Sem pocoes ou pergaminhos na mochila.</div>';
      } else {
        const itemBlocked = r.turnLock || r.usedItemThisTurn;
        const btnClsMap = {
          potion_hp: 'btn-hp',
          potion_hp_major: 'btn-hp',
          potion_elixir: 'btn-hp',
          potion_mp: 'btn-mp',
          potion_armor: 'btn-armor',
          potion_fire: 'btn-gold',
          potion_water: 'btn-mp',
          potion_poison: 'btn-hp',
          potion_cursed: 'btn-primary',
          bomb: 'btn-gold',
          spell_scroll: 'btn-primary',
          creature_scroll: 'btn-primary',
          summon_scroll: 'btn-primary',
        };
        groups.forEach(({ item, idx, count }) => {
          const k = item.itemKind;
          const uselessNow = ((k === 'potion_hp' || k === 'potion_hp_major') && r.hp >= r.maxHp)
            || (k === 'potion_mp' && r.mp >= r.maxMp)
            || (k === 'potion_elixir' && r.hp >= r.maxHp && r.mp >= r.maxMp && !Object.values(r.heroDebuffs).some((v) => v > 0))
            || (k === 'creature_scroll' && r.prestigeId !== 'evoker' && Boolean(findAliveCustomSummon(r, item.creatureKind || 'wolf')));
          const btn = document.createElement('button');
          btn.className = `btn bag-item-btn ${btnClsMap[k] || 'btn-secondary'}`;
          btn.disabled = itemBlocked || uselessNow;
          const estC = estimateConsumableDamage(item);
          const dmgTag = estC
            ? `<span class="skill-dmg-tag ${estC.relation !== 'neutral' ? estC.relation : ''}">Dano ${estC.dmg}${formatTypeRelTag(estC)}</span> `
            : '';
          btn.innerHTML = `
            ${itemIconImg(item.icon)}
            <div class="bag-item-meta">
              <div class="bag-item-title"><span>${item.name}</span><span class="bag-item-cnt">x${count}</span></div>
              <div class="bag-item-sub">${item.attackType ? `${renderTypeBadge(item.attackType)} ` : ''}${dmgTag}${item.desc}</div>
            </div>
          `;
          btn.addEventListener('click', () => useConsumableByIndex(idx, true));
          bagGrid.appendChild(btn);
        });
      }
    }

    if (r.pkmnSubmenu === 'moves') {
      const filterBar = $('skills-filter-bar');
      if (filterBar) {
        const showFilter = r.skills.length >= 6;
        filterBar.classList.toggle('hidden', !showFilter);
        if (!showFilter) activeSkillFilter = 'all';
        filterBar.querySelectorAll('.skill-filter-pill').forEach((pill) => {
          pill.classList.toggle('active', pill.dataset.skillFilter === activeSkillFilter);
        });
      }
      const isSupportOrSummon = (sk) => sk.category === 'defense'
        || sk.targetMode === 'self'
        || ['summon_custom', 'summon_golem', 'warden_pack_call', 'evoker_occult_summon', 'necro_horde', 'shield_heal', 'paladin_aegis', 'priest_dome', 'cleric_bless', 'spirit_heal_all'].includes(sk.type);

      const visibleSkills = r.skills.filter((sk) => {
        if (activeSkillFilter === 'offense') return !isSupportOrSummon(sk);
        if (activeSkillFilter === 'support') return isSupportOrSummon(sk);
        return true;
      });
      const listToRender = visibleSkills.length > 0 ? visibleSkills : r.skills;

      const grid = $('skills-grid');
      grid.classList.toggle('cols-3', listToRender.length >= 5);
      grid.classList.toggle('rows-3', listToRender.length >= 7);
      grid.innerHTML = '';
      listToRender.forEach((sk) => {
        const cost = getEffectiveMpCost(sk);
        const cdRem = getSkillCd(sk);
        const summonLock = getSummonLockReason(r, sk);
        const skType = getSkillAttackType(sk, eff);
        const pres = resolveHeroSkillPresentation(sk, skType, r);
        const tMode = sk.targetMode || 'single';
        const isAoe = tMode === 'multi2' || tMode === 'all';
        const est = estimateSkillDamage(sk, false);
        const dStyle = getSkillDmgStyle(sk);
        const styleBadge = est
          ? `<span class="dmg-style-tag ${dStyle === 'magic' ? 'mag' : 'phys'}">${dStyle === 'magic' ? 'MAG' : 'FIS'}</span>`
          : '';
        const dmgBadge = est
          ? `<span class="skill-dmg-tag ${est.relation !== 'neutral' ? est.relation : ''}">Dano ${est.label}${formatTypeRelTag(est)}</span>`
          : '';
        const cdBadge = summonLock
          ? '<span class="skill-cd-tag active">EM CAMPO</span>'
          : (cdRem > 0
            ? `<span class="skill-cd-tag active">Recarga ${cdRem}t</span>`
            : (sk.cd ? `<span class="skill-cd-tag">CD ${sk.cd}t</span>` : ''));
        const btn = document.createElement('button');
        btn.className = 'skill-btn';
        btn.style.borderLeftColor = pres.accent || '#d9a53b';
        btn.disabled = r.turnLock || r.mp < cost || cdRem > 0 || Boolean(summonLock);
        btn.innerHTML = `
          <div class="skill-head">
            <span class="skill-title-wrap">${pxIconHtml(pres.spriteKey)} <span>${sk.name}</span></span>
            <span class="skill-mp">${summonLock ? 'EM CAMPO' : (cdRem > 0 ? `CD ${cdRem}t` : (cost > 0 ? `${cost} MP` : '0 MP'))}</span>
          </div>
          <div class="skill-tags-row">
            ${styleBadge}
            ${renderTypeBadge(skType)}
            ${dmgBadge}
            ${cdBadge}
            <span class="skill-target-tag ${isAoe ? 'aoe' : ''}">${TARGET_LABELS[tMode] || '1 Alvo'}</span>
            ${sk.isStarterDefense ? '<span class="skill-mod-tag">[Inicial]</span>' : ''}
          </div>
          <div class="skill-sub">${sk.desc}</div>
        `;
        btn.addEventListener('pointerenter', () => {
          if (hoveredPreviewSkillId !== sk.id) {
            hoveredPreviewSkillId = sk.id;
            updateGameUI();
          }
        });
        btn.addEventListener('click', () => executeSkill(sk, false));
        grid.appendChild(btn);
      });

      const ultBtn = $('btn-ultimate');
      if (r.ultimate) {
        const ch = r.ultCharge || 0;
        const ultReady = ch >= MAX_ULT_CHARGE;
        const estUlt = estimateSkillDamage(r.ultimate, true);
        const ultDmgTxt = estUlt ? ` | Dano ${estUlt.label}` : '';
        ultBtn.classList.remove('hidden');
        ultBtn.disabled = r.turnLock || !ultReady;
        ultBtn.textContent = ultReady
          ? `★ ULT (Toque no Heroi): ${r.ultimate.name} (Sem MP${ultDmgTxt})`
          : `ULT: ${r.ultimate.name} (Carga ${ch}/${MAX_ULT_CHARGE} turnos | Sem MP)`;
      } else {
        ultBtn.classList.add('hidden');
      }
    }
  }
}

// Icones pixel-art estilo The Binding of Isaac para o minimapa
const ISAAC_ICON_PALETTE = {
  K: '#09090c',
  W: '#f0ecec',
  L: '#b8b4bc',
  Y: '#f7d547',
  G: '#c98a18',
  O: '#ff8c24',
  R: '#e0313d',
  D: '#666b7a',
  S: '#adb4c4',
  P: '#cf7dff',
  M: '#7a35ad',
  C: '#5ce1ff',
  B: '#266cc4',
  U: '#7a4b24',
};

const ISAAC_ROOM_ICONS = {
  boss: [
    '..KKKKK..',
    '.KWWWWWK.',
    'KWKWKWKWK',
    'KWWWWWWWK',
    '.KWWWWWK.',
    '..KWKWK..',
    '..KKKKK..',
  ],
  treasure: [
    '.K..K..K.',
    'KYKKYKKYK',
    'KYYGYYGYK',
    'KYYYYYYYK',
    '.KGGGGGK.',
    '..KKKKK..',
  ],
  merchant: [
    '..KKK..',
    '.KYYYK.',
    'KYGYGYK',
    'KYGYGYK',
    'KYGYGYK',
    '.KGGGK.',
    '..KKK..',
  ],
  riddle: [
    '.KKKKK.',
    'KWWWWWK',
    'KWKKKWW',
    '.KKKWWK',
    '..KWWK.',
    '..KKKK.',
    '..KWWK.',
    '..KKKK.',
  ],
  rest: [
    '...K...',
    '..KOK..',
    '.KOYOK.',
    'KROYYOK',
    'KROYYRK',
    '.KRORK.',
    '.KUUUK.',
    '..KKK..',
  ],
  blacksmith: [
    '.KKKKKKK.',
    'KSSSSSSSK',
    'KKSSSSSKK',
    '..KSSSK..',
    '.KDDDDDK.',
    'KDDDDDDDK',
    'KKKKKKKKK',
  ],
  enchanter: [
    '...K...',
    '..KPK..',
    '.KPWPK.',
    'KPPWPPK',
    'KPPMPPK',
    '.KPMMK.',
    '..KMK..',
    '...K...',
  ],
  distortion: [
    '...K...',
    '..KPK..',
    '.KPCKP.',
    'KPCWCPK',
    '.KPMKP.',
    '..KMK..',
    '...K...',
  ],
  respec: [
    'KYYYYYK',
    '.KPPPK.',
    '..KPK..',
    '...K...',
    '..KPK..',
    '.KPMMK.',
    'KYYYYYK',
  ],
  elite: [
    'K.KKKKK.K',
    'KKRRRRRKK',
    'KRKRKRKRK',
    'KRRRRRRRK',
    '.KRRRRRK.',
    '..KRKRK..',
    '..KKKKK..',
  ],
  altar: [
    '.KKK.KKK.',
    'KRWRKRRRK',
    'KRRRRRRRK',
    '.KRRRRRK.',
    '..KRRRK..',
    '...KRK...',
    '....K....',
  ],
  trap: [
    '.K..K..K.',
    'KRKKRKKRK',
    'KSSKSSKSK',
    'KDDDDDDDK',
    'KKKKKKKKK',
  ],
  fountain: [
    '...K...',
    '..KCK..',
    '.KCWCK.',
    'KCCWCCK',
    'KCCBCCK',
    '.KBBBK.',
    '..KKK..',
  ],
};

function drawIsaacIcon(ctx, iconKey, cx, cy, px = 2) {
  const mat = ISAAC_ROOM_ICONS[iconKey];
  if (!mat) return;
  const h = mat.length;
  const w = mat[0].length;
  const x0 = Math.round(cx - (w * px) / 2);
  const y0 = Math.round(cy - (h * px) / 2);
  for (let r = 0; r < h; r++) {
    const row = mat[r];
    for (let c = 0; c < w; c++) {
      const ch = row[c];
      const col = ISAAC_ICON_PALETTE[ch];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x0 + c * px, y0 + r * px, px, px);
    }
  }
}

const minimapLayout = { ox: 7, oy: 7, tileW: 28, tileH: 24 };
const minimapView = {
  zoom: 1,
  panX: 0,
  panY: 0,
  dragging: false,
  moved: false,
  suppressClick: false,
  startX: 0,
  startY: 0,
  origPanX: 0,
  origPanY: 0,
  pinching: false,
  pinchDist: 0,
  pinchZoom: 1,
  pinchWorldX: 0,
  pinchWorldY: 0,
};

function resetMinimapView() {
  minimapView.zoom = 1;
  minimapView.panX = 0;
  minimapView.panY = 0;
  minimapView.dragging = false;
  minimapView.pinching = false;
}

function clampMinimapPan(canvas) {
  if (!canvas) return;
  if (minimapView.zoom <= 1.001) {
    minimapView.zoom = 1;
    minimapView.panX = 0;
    minimapView.panY = 0;
    return;
  }
  const minX = canvas.width * (1 - minimapView.zoom);
  const minY = canvas.height * (1 - minimapView.zoom);
  minimapView.panX = Math.max(minX, Math.min(0, minimapView.panX));
  minimapView.panY = Math.max(minY, Math.min(0, minimapView.panY));
}

function applyMinimapZoomAt(canvas, newZoom, anchorX, anchorY) {
  const clamped = Math.max(1, Math.min(3.2, newZoom));
  const worldX = (anchorX - minimapView.panX) / minimapView.zoom;
  const worldY = (anchorY - minimapView.panY) / minimapView.zoom;
  minimapView.zoom = clamped;
  minimapView.panX = anchorX - worldX * clamped;
  minimapView.panY = anchorY - worldY * clamped;
  clampMinimapPan(canvas);
  renderMinimap();
}

function renderMinimap() {
  const r = state.run;
  const canvas = $('minimap');
  if (!canvas || !r || !r.maze) return;
  clampMinimapPan(canvas);

  const zoomBar = $('minimap-zoom-bar');
  const zoomBtn = $('btn-map-zoom-reset');
  if (zoomBar && zoomBtn) {
    const zoomed = minimapView.zoom > 1.02;
    zoomBar.classList.toggle('hidden', !zoomed);
    if (zoomed) zoomBtn.textContent = `${minimapView.zoom.toFixed(1)}x ↺`;
  }

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Ajusta dinamicamente o tamanho das celulas para mapas 5x5, 6x6, 7x7 e 8x8!
  const gridN = r.maze.size || 5;
  const pad = 6;
  const tileW = Math.floor((canvas.width - pad * 2) / gridN);
  const tileH = Math.floor((canvas.height - pad * 2) / gridN);
  const ox = Math.floor((canvas.width - tileW * gridN) / 2);
  const oy = Math.floor((canvas.height - tileH * gridN) / 2);
  minimapLayout.ox = ox;
  minimapLayout.oy = oy;
  minimapLayout.tileW = tileW;
  minimapLayout.tileH = tileH;
  const effTileW = tileW * minimapView.zoom;
  const iconPx = (gridN <= 5 || effTileW >= 24) ? 2 : 1;

  const curr = r.maze.rooms.get(r.maze.currentKey);
  const fullMapVision = Boolean(r.flags && r.flags.has('peasant_map_vision'));
  const canScout = r.floorRevealMap || fullMapVision || getEffectiveStats(r).revealAdjacent > 0;

  const discovered = [];
  for (let y = 0; y < r.maze.size; y++) {
    for (let x = 0; x < r.maze.size; x++) {
      const room = r.maze.rooms.get(`${x},${y}`);
      if (room && (room.discovered || fullMapVision)) discovered.push(room);
    }
  }

  ctx.save();
  ctx.translate(Math.round(minimapView.panX), Math.round(minimapView.panY));
  ctx.scale(minimapView.zoom, minimapView.zoom);

  // Passo 1: Contorno preto grosso estilo The Binding of Isaac envolvendo o bloco descoberto
  ctx.fillStyle = '#050508';
  discovered.forEach((room) => {
    const rx = ox + room.x * tileW;
    const ry = oy + room.y * tileH;
    ctx.fillRect(rx - 3, ry - 3, tileW + 6, tileH + 6);
  });

  // Passo 2: Preenchimento dos 3 tons classicos de Isaac + chanfro interno 1px
  discovered.forEach((room) => {
    const rx = ox + room.x * tileW;
    const ry = oy + room.y * tileH;
    const isCurrent = room.key === curr.key;
    const isBossNextToCamp = curr.isBossAntechamber && room.type === ROOM_TYPES.BOSS;
    const showBossDark = (room.type === ROOM_TYPES.BOSS) && (room.visited || canScout || isBossNextToCamp);

    let fill = '#363438';
    let hi = '#48454b';
    let lo = '#242226';
    if (isCurrent) {
      fill = '#d6d0d0';
      hi = '#f0ecec';
      lo = '#a8a2a4';
    } else if (room.visited) {
      fill = '#6a686d';
      hi = '#807e84';
      lo = '#504e53';
    } else if (showBossDark) {
      fill = '#2a2629';
      hi = '#3c363b';
      lo = '#1a1719';
    }

    // Divisor preto 1px entre salas adjacentes
    ctx.fillStyle = '#09090d';
    ctx.fillRect(rx, ry, tileW, tileH);

    // Miolo da sala
    ctx.fillStyle = fill;
    ctx.fillRect(rx + 1, ry + 1, tileW - 2, tileH - 2);

    // Chanfro pixel 1px (topo/esq claro, baixo/dir escuro)
    ctx.fillStyle = hi;
    ctx.fillRect(rx + 1, ry + 1, tileW - 2, 1);
    ctx.fillRect(rx + 1, ry + 1, 1, tileH - 2);
    ctx.fillStyle = lo;
    ctx.fillRect(rx + 1, ry + tileH - 2, tileW - 2, 1);
    ctx.fillRect(rx + tileW - 2, ry + 1, 1, tileH - 2);

    // Destaque sutil na Antecamara do Chefe
    if (room.isBossAntechamber && room.visited && !isCurrent) {
      ctx.strokeStyle = '#cf3448';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 1.5, ry + 1.5, tileW - 3, tileH - 3);
    }

    // Passo 3: Icone pixel-art Isaac apenas em salas reveladas (sem revelar salas adjacentes desconhecidas!)
    const showContent = room.visited || canScout || isBossNextToCamp;
    if (showContent && ISAAC_ROOM_ICONS[room.type]) {
      drawIsaacIcon(ctx, room.type, rx + tileW / 2, ry + tileH / 2, iconPx);
    }
  });

  ctx.restore();
}

const modalStack = [];
let currentModalDismissible = false;
let currentModalIsPeek = false;

function isModalPeekActive() {
  return currentModalIsPeek;
}

function shouldOfferBuildPeekBar(title, opts = {}) {
  if (opts.isPeek) return false;
  if (typeof opts.showPeekBar === 'boolean') return opts.showPeekBar;
  if (!state || !state.run) return false;
  const t = String(title || '');
  return (
    t.startsWith('Nivel ') ||
    t.startsWith('NIVEL 20') ||
    t.startsWith('Campones Nv.') ||
    t.startsWith('Limite de ') ||
    t.startsWith('Item Encontrado') ||
    t.startsWith('Recompensa do Chefe') ||
    t.startsWith('MEGA BAU') ||
    t.startsWith('CHEFE SECRETO') ||
    t.startsWith('Mochila Cheia') ||
    t.startsWith('Ferreiro') ||
    t.startsWith('Aplicar Encantamento')
  );
}

function pushCurrentModalAndPeek(openPeekFn) {
  if (!state || !state.run) return;
  const secCard = $('modal-secondary-card');
  const secBody = $('modal-sec-body');
  const bodyEl = $('modal-body');
  const actEl = $('modal-actions');

  const bodyFrag = document.createDocumentFragment();
  while (bodyEl.firstChild) bodyFrag.appendChild(bodyEl.firstChild);

  const actFrag = document.createDocumentFragment();
  while (actEl.firstChild) actFrag.appendChild(actEl.firstChild);

  const secFrag = document.createDocumentFragment();
  const hadSec = Boolean(secCard && !secCard.classList.contains('hidden'));
  if (hadSec && secBody) {
    while (secBody.firstChild) secFrag.appendChild(secBody.firstChild);
  }

  modalStack.push({
    title: $('modal-title').textContent,
    secTitle: $('modal-sec-title') ? $('modal-sec-title').textContent : '',
    hadSec,
    bodyFrag,
    actFrag,
    secFrag,
    dismissible: currentModalDismissible,
    showPeekBar: Boolean($('modal-peek-bar') && !$('modal-peek-bar').classList.contains('hidden')),
  });

  currentModalIsPeek = true;
  openPeekFn();
}

function renderModalPeekBar(show) {
  const bar = $('modal-peek-bar');
  if (!bar) return;
  if (!show) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }
  bar.classList.remove('hidden');
  bar.innerHTML = `
    <span class="modal-peek-lbl">Consultar:</span>
    <button type="button" class="modal-peek-btn" data-peek="tree">${pxIconHtml('tree_icon')} Arvore</button>
    <button type="button" class="modal-peek-btn" data-peek="bag">${pxIconHtml('bag_icon')} Mochila</button>
    <button type="button" class="modal-peek-btn" data-peek="types">${pxIconHtml('book_icon')} Tipos</button>
  `;
  bar.querySelector('[data-peek="tree"]').addEventListener('click', () => {
    sfx.click();
    pushCurrentModalAndPeek(() => openTreeModal());
  });
  bar.querySelector('[data-peek="bag"]').addEventListener('click', () => {
    sfx.click();
    pushCurrentModalAndPeek(() => openEquipModal());
  });
  bar.querySelector('[data-peek="types"]').addEventListener('click', () => {
    sfx.click();
    pushCurrentModalAndPeek(() => openTypeChartModal());
  });
}

function openModal(title, htmlBody, actions, opts = {}) {
  hideTooltip();
  if (!currentModalIsPeek && !opts.preserveStack) {
    modalStack.length = 0;
  }
  const isPeekNow = Boolean(currentModalIsPeek || opts.isPeek);
  currentModalIsPeek = isPeekNow;
  const infoTitles = [
    'Arvore de Habilidades',
    'Oficios do Campones',
    'Arvore da Classe',
    'Tabela de Tipos',
    'Intencoes e Detalhes',
    'Equipamentos e Mochila',
    'Configuracoes',
    'Pausar Partida',
  ];
  currentModalDismissible = Boolean(
    isPeekNow ||
    opts.isDismissible ||
    infoTitles.some((prefix) => String(title || '').startsWith(prefix))
  );

  const secCard = $('modal-secondary-card');
  if (secCard) secCard.classList.add('hidden');
  $('modal-title').textContent = title;
  renderModalPeekBar(shouldOfferBuildPeekBar(title, { ...opts, isPeek: isPeekNow }));
  const peekNote = isPeekNow
    ? '<div class="choice-mod" style="margin-bottom:4px"><strong>Modo Consulta Rapida:</strong> sua escolha anterior esta salva abaixo. Toque em Voltar para retomar.</div>'
    : '';
  $('modal-body').innerHTML = peekNote + htmlBody;
  const actEl = $('modal-actions');
  actEl.innerHTML = '';
  const finalActions = isPeekNow
    ? [{ label: 'Voltar para Escolha Anterior', cls: 'btn-gold', onClick: closeModal }]
    : actions;
  finalActions.forEach((a) => {
    const btn = document.createElement('button');
    btn.className = `btn ${a.cls || 'btn-secondary'}`;
    btn.textContent = a.label;
    if (a.disabled) btn.disabled = true;
    btn.addEventListener('click', a.onClick);
    actEl.appendChild(btn);
  });
  $('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  if (modalStack.length > 0) {
    const prev = modalStack.pop();
    currentModalIsPeek = modalStack.length > 0;
    currentModalDismissible = prev.dismissible;
    $('modal-title').textContent = prev.title;
    const bodyEl = $('modal-body');
    bodyEl.innerHTML = '';
    bodyEl.appendChild(prev.bodyFrag);
    const actEl = $('modal-actions');
    actEl.innerHTML = '';
    actEl.appendChild(prev.actFrag);
    const secCard = $('modal-secondary-card');
    const secBody = $('modal-sec-body');
    if (secCard) {
      if (prev.hadSec && secBody) {
        if ($('modal-sec-title')) $('modal-sec-title').textContent = prev.secTitle;
        secBody.innerHTML = '';
        secBody.appendChild(prev.secFrag);
        secCard.classList.remove('hidden');
      } else {
        secCard.classList.add('hidden');
      }
    }
    renderModalPeekBar(prev.showPeekBar);
    $('modal-overlay').classList.remove('hidden');
    return;
  }
  currentModalIsPeek = false;
  currentModalDismissible = false;
  renderModalPeekBar(false);
  const secCard = $('modal-secondary-card');
  if (secCard) secCard.classList.add('hidden');
  $('modal-overlay').classList.add('hidden');
}

// ==========================================
// LOOP DE RENDERIZACAO 60FPS
// ==========================================
function tickActorAnim(anim) {
  if (anim && anim.timer > 0) {
    anim.timer -= 1;
    if (anim.timer <= 0) anim.state = 'idle';
  }
}

function animationLoop() {
  if (state.run && screens.game.classList.contains('active')) {
    const stepped = vfx.update();
    if (stepped) {
      state.animTick += 1;
      tickActorAnim(state.heroAnim);
      state.enemyAnims.forEach(tickActorAnim);
      state.summonAnims.forEach(tickActorAnim);
    }

    const canvas = $('scene-canvas');
    const currRoom = state.run.maze.rooms.get(state.run.maze.currentKey);
    const payload = {
      theme: getTheme(state.run.floor),
      room: currRoom,
      heroSprite: resolveHeroArtKey(state.run.beastTurns > 0 ? 'beast_form' : state.run.heroSprite, state.run.gender || 'm'),
      entitySprite: state.run.entitySprite,
      isBoss: state.run.isBoss,
      isDistorted: Boolean(state.run.isDistorted || (currRoom && currRoom.type === ROOM_TYPES.DISTORTION)),
      enemies: state.run.enemies,
      selectedEnemyIdx: state.run.selectedEnemyIdx,
      summons: state.run.summons,
      illusions: state.run.illusions,
      ultReady: Boolean(state.run.ultimate && (state.run.ultCharge || 0) >= MAX_ULT_CHARGE),
      heroAnim: state.heroAnim,
      enemyAnims: state.enemyAnims,
      summonAnims: state.summonAnims,
      vfx,
      lowHp: state.run.hp / state.run.maxHp <= 0.25,
      reducedMotion: Boolean(state.meta && state.meta.reducedMotion),
    };
    if (state.run.mode === 'combat') drawBattleScene(canvas, payload, state.animTick);
    else drawExploreScene(canvas, payload, state.animTick);
  }
  requestAnimationFrame(animationLoop);
}

// ==========================================
// EVENTOS DOM, CLIQUE NO CANVAS (ALVO + ATIVAR ULTIMATE NO HEROI) E TOOLTIPS (HOVER + TOQUE)
// ==========================================
$('scene-canvas').addEventListener('click', (ev) => {
  const r = state.run;
  if (!r) return;
  const canvas = $('scene-canvas');
  const rect = canvas.getBoundingClientRect();
  const cx = ((ev.clientX - rect.left) / rect.width) * canvas.width;
  const cy = ((ev.clientY - rect.top) / rect.height) * canvas.height;

  // Clique nos botoes de seta uniformes (38x38) para mudar de sala durante a exploracao
  if (r.mode === 'explore') {
    const currRoom = r.maze && r.maze.rooms.get(r.maze.currentKey);
    if (!currRoom) return;
    for (const btn of getExploreExitButtons(canvas.width, canvas.height)) {
      if (!currRoom.exits[btn.dir]) continue;
      if (cx >= btn.x - 4 && cx <= btn.x + btn.w + 4 && cy >= btn.y - 4 && cy <= btn.y + btn.h + 4) {
        moveDir(btn.dir);
        return;
      }
    }
    return;
  }

  if (r.mode !== 'combat') return;

  // Clique nos baloes de pensamento dos monstros abre a Janela Detalhada de Intencoes!
  for (const bRect of getEnemyBubbleRects(r.enemies)) {
    if (cx >= bRect.x - 4 && cx <= bRect.x + bRect.w + 4 && cy >= bRect.y - 4 && cy <= bRect.y + bRect.h + 4) {
      selectTarget(bRect.idx);
      openEnemyIntentModal();
      return;
    }
  }

  // Clique direto no Heroi ativa a Ultimate quando carregada (10/10 + aura dourada)!
  if (cx >= 24 && cx <= 166 && cy >= 136 && cy <= 296) {
    if (r.ultimate && (r.ultCharge || 0) >= MAX_ULT_CHARGE && !r.turnLock) {
      executeSkill(r.ultimate, true);
      return;
    }
    if (r.ultimate && (r.ultCharge || 0) < MAX_ULT_CHARGE) {
      setLog(`Ultimate ${r.ultimate.name}: carga ${r.ultCharge || 0}/${MAX_ULT_CHARGE} turnos.`);
      return;
    }
  }

  if (r.enemies.length <= 1) return;
  for (let i = r.enemies.length - 1; i >= 0; i--) {
    const e = r.enemies[i];
    if (!e || e.hp <= 0) continue;
    const slot = getEnemySlotCoords(r.enemies.length, i);
    const half = slot.size * 0.5;
    if (cx >= slot.x - half && cx <= slot.x + half && cy >= slot.y - slot.size && cy <= slot.y + 12) {
      selectTarget(i);
      return;
    }
  }
});

// Delegacao global para hover (mouse) e toque/pressionar (mobile) em status, tipos e evocacoes
const appShell = $('app');
appShell.addEventListener('pointerover', (ev) => {
  if (ev.pointerType === 'touch') return;
  const trigger = ev.target.closest('.tt-trigger');
  if (trigger) showTooltipFor(trigger);
});
appShell.addEventListener('pointerout', (ev) => {
  if (ev.pointerType === 'touch') return;
  const trigger = ev.target.closest('.tt-trigger');
  if (trigger && state.pinnedTooltipEl !== trigger) hideTooltip();
});
appShell.addEventListener('click', (ev) => {
  const trigger = ev.target.closest('.tt-trigger');
  if (trigger) {
    ev.stopPropagation();
    if (state.pinnedTooltipEl === trigger) {
      hideTooltip();
    } else {
      state.pinnedTooltipEl = trigger;
      showTooltipFor(trigger);
    }
    return;
  }
  if (state.pinnedTooltipEl) hideTooltip();
});

async function launchAdEquipRun() {
  const ok = await ads.showRewarded('Iniciar com Equipamento Aleatorio (Incomum/Raro)');
  if (ok) {
    const clsId = state.meta.selectedClassId || 'warrior';
    const bonusItem = generateEquipment(1, 1, null, clsId);
    startRun(bonusItem);
  }
}

async function confirmStartNewRun({ withAdEquip = false } = {}) {
  sfx.click();
  const saved = loadSavedRunRaw();
  if (!saved) {
    if (withAdEquip) {
      await launchAdEquipRun();
    } else {
      startRun(null);
    }
    return;
  }
  const p = saved.parsed;
  const heroLabel = p.prestigeId && saved.cls.prestiges && saved.cls.prestiges[p.prestigeId]
    ? saved.cls.prestiges[p.prestigeId].name
    : saved.cls.name;
  openModal(
    'Partida Salva Encontrada',
    `<p>Voce tem uma partida em andamento: <strong>${heroLabel} Nv.${p.level} (Andar ${p.floor})</strong>.</p>
     <p>Iniciar uma nova masmorra vai sobrescrever esse progresso. O que deseja fazer?</p>`,
    [
      { label: 'Retomar Partida Salva', cls: 'btn-hp', onClick: () => { closeModal(); resumeSavedRun(); } },
      withAdEquip
        ? { label: 'Assistir Ad e Iniciar Nova Partida', cls: 'btn-gold', onClick: async () => { closeModal(); await launchAdEquipRun(); } }
        : { label: 'Iniciar Nova Partida', cls: 'btn-primary', onClick: () => { closeModal(); startRun(null); } },
      { label: 'Cancelar', cls: 'btn-secondary', onClick: closeModal },
    ]
  );
}

$('btn-resume-run').addEventListener('click', () => { sfx.click(); resumeSavedRun(); });
$('btn-start-run').addEventListener('click', () => confirmStartNewRun({ withAdEquip: false }));
$('btn-start-ad-equip').addEventListener('click', () => confirmStartNewRun({ withAdEquip: true }));

function openFeedbackModal() {
  const cls = HERO_CLASSES.find((c) => c.id === state.meta.selectedClassId) || HERO_CLASSES[0];
  const headerInfo = `[Cripta Infinita ${GAME_VERSION} | Recorde: Andar ${state.meta.bestFloor} | Classe: ${cls.name}]`;

  const getBodyText = () => {
    const raw = ($('fb-text') && $('fb-text').value || '').trim();
    return `${headerInfo}\n\n${raw || '(Escreva aqui seu comentario, sugestao ou bug encontrado)'}`;
  };

  openModal(
    `Enviar Feedback (${GAME_VERSION})`,
    `<p>Obrigado por testar o Beta de <strong>Cripta Infinita</strong>! Conte o que achou, ideias de balanceamento ou qualquer bug encontrado:</p>
     <textarea id="fb-text" class="feedback-textarea" placeholder="Ex.: Achei o andar 2 bem equilibrado, mas senti falta de..."></textarea>
     <div id="fb-status" class="feedback-status"></div>`,
    [
      {
        label: 'Copiar Feedback (p/ WhatsApp)',
        cls: 'btn-gold',
        onClick: async () => {
          const txt = getBodyText();
          try {
            await navigator.clipboard.writeText(txt);
          } catch (_) {
            const ta = $('fb-text');
            if (ta) { ta.value = txt; ta.select(); document.execCommand('copy'); }
          }
          sfx.treasure();
          if ($('fb-status')) $('fb-status').textContent = 'Feedback copiado! Agora e so colar no WhatsApp.';
        },
      },
      {
        label: 'Enviar por E-mail',
        cls: 'btn-primary',
        onClick: () => {
          const subj = encodeURIComponent(`Feedback Cripta Infinita ${GAME_VERSION}`);
          const body = encodeURIComponent(getBodyText());
          window.open(`mailto:${FEEDBACK_EMAIL}?subject=${subj}&body=${body}`, '_blank');
        },
      },
      {
        label: 'Abrir Sugestao no GitHub',
        cls: 'btn-secondary',
        onClick: () => {
          const title = encodeURIComponent(`Feedback Beta ${GAME_VERSION}`);
          const body = encodeURIComponent(getBodyText());
          window.open(`${FEEDBACK_REPO}/issues/new?title=${title}&body=${body}`, '_blank', 'noopener');
        },
      },
      { label: 'Fechar', cls: 'btn-secondary', onClick: closeModal },
    ]
  );
}

$('btn-open-forge').addEventListener('click', () => { sfx.click(); showScreen('forge'); renderForge(); });
if ($('menu-relics-bar')) {
  $('menu-relics-bar').addEventListener('click', () => { sfx.click(); showScreen('forge'); renderForge(); });
  $('menu-relics-bar').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      sfx.click();
      showScreen('forge');
      renderForge();
    }
  });
}
$('btn-feedback').addEventListener('click', () => { sfx.click(); openFeedbackModal(); });
$('btn-forge-back').addEventListener('click', () => { sfx.click(); showScreen('menu'); renderMenu(); });
$('btn-ad-chest').addEventListener('click', async () => {
  sfx.click();
  if (getDailySoulAdsRemaining() <= 0) {
    renderMenu();
    return;
  }
  const ok = await ads.showRewarded('Bau Dourado: +35 Almas Eternas (limite 3/dia)');
  if (ok) {
    state.meta.adSoulDate = getLocalDateKey();
    state.meta.adSoulCount = (state.meta.adSoulCount || 0) + 1;
    state.meta.souls += 35;
    writeSave(state.meta);
    sfx.treasure();
    renderMenu();
  }
});

function openLegalModal(tab = 'privacy') {
  if (tab === 'terms') {
    openModal(
      'Termos de Uso e Aviso Legal',
      `<div class="settings-group">
         <div class="settings-group-title">Sobre esta versao (${GAME_VERSION})</div>
         <p class="legal-meta"><strong>Cripta Infinita</strong> esta em fase Beta de testes. Balanceamento, classes, mecanicas e salvamentos podem sofrer ajustes entre atualizacoes.</p>
         <div class="settings-group-title">Armazenamento e Progresso</div>
         <p class="legal-meta">Todo o progresso (Reliquias Eternas, classes desbloqueadas, recordes e partida atual) fica salvo localmente no seu navegador/dispositivo via LocalStorage.</p>
         <div class="settings-group-title">Anuncios e Compras</div>
         <p class="legal-meta">Na versao Web Beta, anuncios premiados e compras de classes sao simulados apenas para testes de fluxo. Na versao Google Play, anuncios serao veiculados via Google AdMob.</p>
         <div class="settings-group-title">Propriedade Intelectual</div>
         <p class="legal-meta">© 2026 Cripta Infinita. Todos os direitos reservados.</p>
       </div>`,
      [{ label: 'Voltar para Configuracoes', cls: 'btn-primary', onClick: () => openSettingsModal() }]
    );
    return;
  }
  openModal(
    'Politica de Privacidade',
    `<div class="settings-group">
       <div class="settings-group-title">1. Dados Locais</div>
       <p class="legal-meta">O progresso do jogo (Almas, Reliquias, recordes, preferencias de audio e partida em andamento) fica salvo exclusivamente no dispositivo do jogador. Nenhum dado pessoal e coletado pelo jogo.</p>
       <div class="settings-group-title">2. Anuncios (Google AdMob)</div>
       <p class="legal-meta">Na versao publicada na Google Play Store, o SDK Google AdMob pode tratar identificadores de publicidade e dados tecnicos conforme a politica do Google, LGPD e GDPR.</p>
       <div class="settings-group-title">3. Contato</div>
       <p class="legal-meta">Duvidas sobre privacidade ou suporte: <strong>${FEEDBACK_EMAIL}</strong>.</p>
     </div>`,
    [
      { label: 'Abrir Documento Completo', cls: 'btn-secondary', onClick: () => window.open('privacy.html', '_blank', 'noopener') },
      { label: 'Voltar para Configuracoes', cls: 'btn-primary', onClick: () => openSettingsModal() },
    ]
  );
}

function syncMotionAndSpeedPrefs() {
  const sp = state.meta && state.meta.combatSpeed === 2 ? 2 : 1;
  const rm = Boolean(state.meta && state.meta.reducedMotion);
  vfx.speedMult = sp;
  vfx.reducedMotion = rm;
  document.body.classList.toggle('reduced-motion', rm);
  if ($('btn-combat-speed')) {
    $('btn-combat-speed').classList.toggle('fast-2x', sp === 2);
    $('btn-combat-speed').innerHTML = `${pxIconHtml('speed_icon')} ${sp === 2 ? '2x' : '1x'}`;
  }
}

function toggleCombatSpeed() {
  state.meta.combatSpeed = state.meta.combatSpeed === 2 ? 1 : 2;
  writeSave(state.meta);
  syncMotionAndSpeedPrefs();
  sfx.click();
  if (state.run) updateGameUI();
}

function openSettingsModal() {
  const isFast = state.meta.combatSpeed === 2;
  const isRed = Boolean(state.meta.reducedMotion);
  const bodyHtml = `
    <div class="settings-group">
      <div class="settings-group-title">Ergonomia, Ritmo e Conforto Visual</div>
      <div class="settings-row">
        <span>Velocidade de Combate</span>
        <button id="set-combat-speed" class="btn btn-sm settings-toggle ${isFast ? 'btn-gold' : 'btn-secondary'}">${isFast ? '2x RAPIDO' : '1x NORMAL'}</button>
      </div>
      <div class="settings-row">
        <span>Tremor de Tela e Flashes</span>
        <button id="set-reduced-motion" class="btn btn-sm settings-toggle ${isRed ? 'btn-mp' : 'btn-hp'}">${isRed ? 'REDUZIDOS' : 'NORMAIS'}</button>
      </div>
    </div>

    <div class="settings-group">
      <div class="settings-group-title">Audio</div>
      <div class="settings-row">
        <span>Som Geral</span>
        <button id="set-audio-master" class="btn btn-sm settings-toggle ${sfx.enabled ? 'btn-hp' : 'btn-secondary'}">${sfx.enabled ? 'LIGADO' : 'MUDO'}</button>
      </div>
      <div class="settings-row">
        <span>Musica Ambiente</span>
        <button id="set-audio-bgm" class="btn btn-sm settings-toggle ${sfx.enabled && sfx.musicEnabled ? 'btn-hp' : 'btn-secondary'}" ${sfx.enabled ? '' : 'disabled'}>${sfx.musicEnabled ? 'LIGADA' : 'DESLIG.'}</button>
      </div>
      <div class="settings-row">
        <span>Efeitos Sonoros</span>
        <button id="set-audio-sfx" class="btn btn-sm settings-toggle ${sfx.enabled && sfx.sfxEnabled ? 'btn-hp' : 'btn-secondary'}" ${sfx.enabled ? '' : 'disabled'}>${sfx.sfxEnabled ? 'LIGADOS' : 'DESLIG.'}</button>
      </div>
    </div>

    <div class="settings-group">
      <div class="settings-group-title">Informacoes Legais e Suporte</div>
      <div class="legal-meta">Cripta Infinita <strong>${GAME_VERSION}</strong> | Idioma ativo: Portugues (BR) | Progresso salvo neste dispositivo.</div>
      <div class="menu-row">
        <button id="set-open-privacy" class="btn btn-sm btn-secondary">Privacidade</button>
        <button id="set-open-terms" class="btn btn-sm btn-secondary">Termos / Legal</button>
      </div>
      <button id="set-open-feedback" class="btn btn-sm btn-gold">Enviar Feedback</button>
    </div>
  `;

  openModal('Configuracoes', bodyHtml, [
    { label: 'Fechar', cls: 'btn-primary', onClick: closeModal },
  ], { isDismissible: true });

  $('set-combat-speed').addEventListener('click', () => {
    toggleCombatSpeed();
    openSettingsModal();
  });
  $('set-reduced-motion').addEventListener('click', () => {
    state.meta.reducedMotion = !state.meta.reducedMotion;
    writeSave(state.meta);
    syncMotionAndSpeedPrefs();
    sfx.click();
    openSettingsModal();
  });
  $('set-audio-master').addEventListener('click', () => {
    sfx.toggle();
    if (sfx.enabled) sfx.click();
    openSettingsModal();
  });
  $('set-audio-bgm').addEventListener('click', () => {
    sfx.setMusicEnabled(!sfx.musicEnabled);
    sfx.click();
    openSettingsModal();
  });
  $('set-audio-sfx').addEventListener('click', () => {
    sfx.setSfxEnabled(!sfx.sfxEnabled);
    if (sfx.sfxEnabled) sfx.click();
    openSettingsModal();
  });
  $('set-open-privacy').addEventListener('click', () => { sfx.click(); openLegalModal('privacy'); });
  $('set-open-terms').addEventListener('click', () => { sfx.click(); openLegalModal('terms'); });
  $('set-open-feedback').addEventListener('click', () => { sfx.click(); openFeedbackModal(); });
}

document.querySelectorAll('[data-open-settings]').forEach((btn) => {
  btn.addEventListener('click', () => { sfx.click(); openSettingsModal(); });
});

if ($('btn-sound-menu')) $('btn-sound-menu').addEventListener('click', () => { sfx.toggle(); renderMenu(); });
if ($('btn-sound-game')) $('btn-sound-game').addEventListener('click', () => { sfx.toggle(); updateGameUI(); });
if ($('btn-open-tree')) $('btn-open-tree').addEventListener('click', () => { sfx.click(); openTreeModal(); });
if ($('hud-portrait-box')) {
  $('hud-portrait-box').addEventListener('click', () => { sfx.click(); openTreeModal(); });
  $('hud-portrait-box').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      sfx.click();
      openTreeModal();
    }
  });
}
if ($('btn-open-equip')) $('btn-open-equip').addEventListener('click', () => { sfx.click(); openEquipModal(); });
if ($('btn-combat-speed')) $('btn-combat-speed').addEventListener('click', () => toggleCombatSpeed());
$('btn-open-types').addEventListener('click', () => { sfx.click(); openTypeChartModal(); });
$('btn-bag').addEventListener('click', () => { sfx.click(); openEquipModal(); });

if ($('modal-overlay')) {
  $('modal-overlay').addEventListener('click', (ev) => {
    if (ev.target === $('modal-overlay') && currentModalDismissible) {
      sfx.click();
      closeModal();
    }
  });
}

// Interacoes do minimapa: Zoom (scroll do mouse / pinca touch), arraste (pan) e clique/toque para andar/teleportar
const minimapEl = $('minimap');
const toMinimapCoords = (clientX, clientY) => {
  const rect = minimapEl.getBoundingClientRect();
  return {
    cx: ((clientX - rect.left) / Math.max(1, rect.width)) * minimapEl.width,
    cy: ((clientY - rect.top) / Math.max(1, rect.height)) * minimapEl.height,
  };
};

if ($('btn-map-zoom-reset')) {
  $('btn-map-zoom-reset').addEventListener('click', () => {
    sfx.click();
    resetMinimapView();
    renderMinimap();
  });
}

minimapEl.addEventListener('wheel', (ev) => {
  if (!state.run || state.run.mode !== 'explore' || !state.run.maze) return;
  ev.preventDefault();
  const { cx, cy } = toMinimapCoords(ev.clientX, ev.clientY);
  const factor = ev.deltaY < 0 ? 1.22 : (1 / 1.22);
  applyMinimapZoomAt(minimapEl, minimapView.zoom * factor, cx, cy);
}, { passive: false });

minimapEl.addEventListener('dblclick', (ev) => {
  if (!state.run || state.run.mode !== 'explore') return;
  ev.preventDefault();
  resetMinimapView();
  renderMinimap();
});

minimapEl.addEventListener('mousedown', (ev) => {
  if (!state.run || state.run.mode !== 'explore' || ev.button !== 0) return;
  if (minimapView.zoom <= 1.01) return;
  const { cx, cy } = toMinimapCoords(ev.clientX, ev.clientY);
  minimapView.dragging = true;
  minimapView.moved = false;
  minimapView.startX = cx;
  minimapView.startY = cy;
  minimapView.origPanX = minimapView.panX;
  minimapView.origPanY = minimapView.panY;
  minimapEl.classList.add('dragging');
});

window.addEventListener('mousemove', (ev) => {
  if (!minimapView.dragging) return;
  const { cx, cy } = toMinimapCoords(ev.clientX, ev.clientY);
  const dx = cx - minimapView.startX;
  const dy = cy - minimapView.startY;
  if (Math.hypot(dx, dy) > 4) minimapView.moved = true;
  minimapView.panX = minimapView.origPanX + dx;
  minimapView.panY = minimapView.origPanY + dy;
  clampMinimapPan(minimapEl);
  renderMinimap();
});

window.addEventListener('mouseup', () => {
  if (!minimapView.dragging) return;
  minimapView.dragging = false;
  minimapEl.classList.remove('dragging');
  if (minimapView.moved) {
    minimapView.suppressClick = true;
    setTimeout(() => { minimapView.suppressClick = false; }, 60);
  }
});

minimapEl.addEventListener('touchstart', (ev) => {
  if (!state.run || state.run.mode !== 'explore' || !state.run.maze) return;
  if (ev.touches.length === 2) {
    ev.preventDefault();
    const t0 = ev.touches[0];
    const t1 = ev.touches[1];
    const p0 = toMinimapCoords(t0.clientX, t0.clientY);
    const p1 = toMinimapCoords(t1.clientX, t1.clientY);
    const midX = (p0.cx + p1.cx) / 2;
    const midY = (p0.cy + p1.cy) / 2;
    minimapView.pinching = true;
    minimapView.dragging = false;
    minimapView.moved = true;
    minimapView.pinchDist = Math.max(8, Math.hypot(p1.cx - p0.cx, p1.cy - p0.cy));
    minimapView.pinchZoom = minimapView.zoom;
    minimapView.pinchWorldX = (midX - minimapView.panX) / minimapView.zoom;
    minimapView.pinchWorldY = (midY - minimapView.panY) / minimapView.zoom;
  } else if (ev.touches.length === 1 && minimapView.zoom > 1.01) {
    const p = toMinimapCoords(ev.touches[0].clientX, ev.touches[0].clientY);
    minimapView.dragging = true;
    minimapView.moved = false;
    minimapView.startX = p.cx;
    minimapView.startY = p.cy;
    minimapView.origPanX = minimapView.panX;
    minimapView.origPanY = minimapView.panY;
  }
}, { passive: false });

minimapEl.addEventListener('touchmove', (ev) => {
  if (!state.run || state.run.mode !== 'explore') return;
  if (minimapView.pinching && ev.touches.length === 2) {
    ev.preventDefault();
    const p0 = toMinimapCoords(ev.touches[0].clientX, ev.touches[0].clientY);
    const p1 = toMinimapCoords(ev.touches[1].clientX, ev.touches[1].clientY);
    const midX = (p0.cx + p1.cx) / 2;
    const midY = (p0.cy + p1.cy) / 2;
    const dist = Math.max(8, Math.hypot(p1.cx - p0.cx, p1.cy - p0.cy));
    const nextZoom = Math.max(1, Math.min(3.2, minimapView.pinchZoom * (dist / minimapView.pinchDist)));
    minimapView.zoom = nextZoom;
    minimapView.panX = midX - minimapView.pinchWorldX * nextZoom;
    minimapView.panY = midY - minimapView.pinchWorldY * nextZoom;
    clampMinimapPan(minimapEl);
    renderMinimap();
  } else if (minimapView.dragging && ev.touches.length === 1) {
    ev.preventDefault();
    const p = toMinimapCoords(ev.touches[0].clientX, ev.touches[0].clientY);
    const dx = p.cx - minimapView.startX;
    const dy = p.cy - minimapView.startY;
    if (Math.hypot(dx, dy) > 5) minimapView.moved = true;
    minimapView.panX = minimapView.origPanX + dx;
    minimapView.panY = minimapView.origPanY + dy;
    clampMinimapPan(minimapEl);
    renderMinimap();
  }
}, { passive: false });

minimapEl.addEventListener('touchend', (ev) => {
  if (minimapView.pinching && ev.touches.length < 2) {
    minimapView.pinching = false;
    minimapView.suppressClick = true;
    setTimeout(() => { minimapView.suppressClick = false; }, 120);
  }
  if (minimapView.dragging && ev.touches.length === 0) {
    minimapView.dragging = false;
    if (minimapView.moved) {
      minimapView.suppressClick = true;
      setTimeout(() => { minimapView.suppressClick = false; }, 120);
    }
  }
});

minimapEl.addEventListener('click', (ev) => {
  if (minimapView.suppressClick) return;
  const r = state.run;
  if (!r || r.mode !== 'explore' || !r.maze) return;
  const { cx, cy } = toMinimapCoords(ev.clientX, ev.clientY);
  const wx = (cx - minimapView.panX) / minimapView.zoom;
  const wy = (cy - minimapView.panY) / minimapView.zoom;
  const gx = Math.floor((wx - minimapLayout.ox) / minimapLayout.tileW);
  const gy = Math.floor((wy - minimapLayout.oy) / minimapLayout.tileH);
  if (gx < 0 || gy < 0 || gx >= r.maze.size || gy >= r.maze.size) return;
  const curr = r.maze.rooms.get(r.maze.currentKey);
  const target = r.maze.rooms.get(`${gx},${gy}`);
  if (!target || target.key === curr.key) return;
  const dx = gx - curr.x;
  const dy = gy - curr.y;
  if (Math.abs(dx) + Math.abs(dy) === 1) {
    const dir = dy === -1 ? 'N' : dy === 1 ? 'S' : dx === 1 ? 'E' : 'W';
    if (curr.exits[dir]) {
      moveDir(dir);
      return;
    }
  }
  // Teleporte direto para qualquer sala ja visitada e resolvida (sem farm de MP)
  if (target.visited && target.cleared) {
    enterRoom(target, { isTeleport: true });
    return;
  }
  // Atalho mobile sem backtracking: tocar numa sala descoberta na fronteira de qualquer sala resolvida entra nela em 1 toque!
  if (target.discovered && !target.visited) {
    const dirMap = [
      { k: 'N', dx: 0, dy: -1 },
      { k: 'S', dx: 0, dy: 1 },
      { k: 'E', dx: 1, dy: 0 },
      { k: 'W', dx: -1, dy: 0 },
    ];
    const clearedNeighbor = dirMap
      .map((d) => (target.exits[d.k] ? r.maze.rooms.get(`${target.x + d.dx},${target.y + d.dy}`) : null))
      .find((nb) => nb && nb.visited && nb.cleared);
    if (clearedNeighbor) {
      r.maze.currentKey = clearedNeighbor.key;
      enterRoom(target);
    }
  }
});

$('btn-menu-exit').addEventListener('click', () => {
  openModal('Pausar Partida', '<p>O que deseja fazer?</p>', [
    {
      label: 'Salvar e Voltar ao Menu',
      cls: 'btn-gold',
      onClick: () => {
        combatSeq += 1;
        vfx.clear();
        saveActiveRun();
        closeModal();
        state.run = null;
        showScreen('menu');
        renderMenu();
      },
    },
    { label: 'Abandonar Partida', cls: 'btn-hp', onClick: () => { closeModal(); finishRun(state.run.soulsEarned); } },
    { label: 'Continuar', cls: 'btn-secondary', onClick: closeModal },
  ]);
});

document.querySelectorAll('.dpad-btn').forEach((btn) => {
  btn.addEventListener('click', () => moveDir(btn.dataset.dir));
});
$('btn-long-rest').addEventListener('click', () => { sfx.click(); openLongRestModal(); });

const intentPanelEl = $('enemy-intent-panel');
if (intentPanelEl) {
  intentPanelEl.addEventListener('click', () => openEnemyIntentModal());
  intentPanelEl.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      openEnemyIntentModal();
    }
  });
}
$('cmd-fight').addEventListener('click', () => { if (!state.run) return; sfx.click(); state.run.pkmnSubmenu = 'moves'; updateGameUI(); });
$('cmd-bag').addEventListener('click', () => { if (!state.run) return; sfx.click(); state.run.pkmnSubmenu = state.run.pkmnSubmenu === 'bag' ? 'moves' : 'bag'; updateGameUI(); });
$('cmd-flee').addEventListener('click', () => { sfx.click(); attemptFlee(); });
$('cmd-status').addEventListener('click', () => { sfx.click(); openEquipModal(); });
$('btn-moves-back').addEventListener('click', () => { if (!state.run) return; sfx.click(); state.run.pkmnSubmenu = 'moves'; updateGameUI(); });
$('btn-bag-back').addEventListener('click', () => { if (!state.run) return; sfx.click(); state.run.pkmnSubmenu = 'moves'; updateGameUI(); });
if ($('btn-cycle-target')) {
  $('btn-cycle-target').addEventListener('click', () => {
    const r = state.run;
    if (!r || r.mode !== 'combat') return;
    const liv = getLivingEnemyIndices();
    if (liv.length <= 1) return;
    const curPos = liv.indexOf(r.selectedEnemyIdx);
    const nextIdx = liv[(curPos + 1) % liv.length];
    selectTarget(nextIdx);
  });
}
if ($('skills-filter-bar')) {
  $('skills-filter-bar').querySelectorAll('.skill-filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      sfx.click();
      activeSkillFilter = pill.dataset.skillFilter || 'all';
      updateGameUI();
    });
  });
}
$('btn-ultimate').addEventListener('click', () => { if (state.run && state.run.ultimate) executeSkill(state.run.ultimate, true); });

window.addEventListener('keydown', (ev) => {
  if (!$('modal-overlay').classList.contains('hidden')) {
    if (ev.key === 'Escape' && currentModalDismissible) {
      ev.preventDefault();
      sfx.click();
      closeModal();
    }
    return;
  }
  if (!state.run || !screens.game.classList.contains('active')) return;
  const k = ev.key.toLowerCase();
  if (state.run.mode === 'explore') {
    if (k === 'arrowup' || k === 'w') moveDir('N');
    if (k === 'arrowdown' || k === 's') moveDir('S');
    if (k === 'arrowleft' || k === 'a') moveDir('W');
    if (k === 'arrowright' || k === 'd') moveDir('E');
  } else if (state.run.mode === 'combat' && state.run.pkmnSubmenu === 'moves') {
    const idx = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].indexOf(k);
    if (idx >= 0 && state.run.skills[idx]) executeSkill(state.run.skills[idx], false);
    if ((k === '0' || k === 'u') && state.run.ultimate) executeSkill(state.run.ultimate, true);
  }
});

function hydrateStaticPixelIcons() {
  document.querySelectorAll('.gear-btn').forEach((b) => { b.innerHTML = pxIconHtml('gear', 'lg'); });
  const dirIcons = { N: 'arrow_up', S: 'arrow_down', W: 'arrow_left', E: 'arrow_right' };
  document.querySelectorAll('.dpad-btn').forEach((b) => {
    const ic = dirIcons[b.dataset.dir];
    if (ic) b.innerHTML = pxIconHtml(ic, 'lg');
  });
  document.querySelectorAll('.dpad-center-stone').forEach((el) => { el.innerHTML = pxIconHtml('diamond_gem'); });
}

async function boot() {
  hydrateStaticPixelIcons();
  syncMotionAndSpeedPrefs();
  await preloadAllSprites();
  ads.init();
  renderMenu();
  requestAnimationFrame(animationLoop);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js?v=143').catch(() => {});
  }

  // Inicia musica ambiente/bioma no primeiro toque/clique (regra de autoplay iOS/mobile + desktop)
  const unlockAudio = () => {
    if (sfx.enabled) {
      sfx.init();
      syncMusicTrack();
    }
    if (sfx.ctx && sfx.ctx.state === 'running') {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchend', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    }
  };
  window.addEventListener('pointerdown', unlockAudio);
  window.addEventListener('touchend', unlockAudio);
  window.addEventListener('click', unlockAudio);
  window.addEventListener('keydown', unlockAudio);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.run) saveActiveRun();
    sfx.setBackgroundPaused(document.hidden);
  });
  window.addEventListener('pagehide', () => {
    if (state.run) saveActiveRun();
  });
}
boot();

// Gerador de mapas inspirado em The Binding of Isaac:
// Hub central (Entrada) com corredores de combate ramificando para salas especiais em pontas
// (Chefe na ponta mais distante, Ferreiro dedicado, Fogueira unica, Mercador, Tesouro, Elite e Eventos).

export const ROOM_TYPES = {
  START: 'start',
  COMBAT: 'combat',
  ELITE: 'elite',
  DISTORTION: 'distortion',
  BLACKSMITH: 'blacksmith',
  ENCHANTER: 'enchanter',
  TRAP: 'trap',
  TREASURE: 'treasure',
  RIDDLE: 'riddle',
  REST: 'rest',
  ALTAR: 'altar',
  MERCHANT: 'merchant',
  FOUNTAIN: 'fountain',
  RESPEC: 'respec',
  BOSS: 'boss',
};

export const ROOM_META = {
  start: { icon: 'H', label: 'Hub', color: '#4fd1e8' },
  combat: { icon: '!', label: 'Combate', color: '#e33b4f' },
  elite: { icon: 'E', label: 'Elite', color: '#ff9f1c' },
  distortion: { icon: '◈', label: 'Sala Distorcida', color: '#d870ff' },
  blacksmith: { icon: 'F', label: 'Ferreiro', color: '#ff9f43' },
  enchanter: { icon: 'C', label: 'Encantador', color: '#c77dff' },
  trap: { icon: '^', label: 'Armadilha', color: '#f08c2e' },
  treasure: { icon: '$', label: 'Tesouro', color: '#f7d547' },
  riddle: { icon: '?', label: 'Enigma', color: '#9c4ce8' },
  rest: { icon: '+', label: 'Fogueira', color: '#47b865' },
  altar: { icon: '*', label: 'Altar', color: '#e84c88' },
  merchant: { icon: 'M', label: 'Mercador', color: '#3d6ae8' },
  fountain: { icon: '~', label: 'Fonte', color: '#4fd1e8' },
  respec: { icon: 'R', label: 'Resetador', color: '#c77dff' },
  boss: { icon: 'B', label: 'Chefe', color: '#ff2e63' },
};

const DIRS = [
  { key: 'N', dx: 0, dy: -1, opp: 'S' },
  { key: 'S', dx: 0, dy: 1, opp: 'N' },
  { key: 'E', dx: 1, dy: 0, opp: 'W' },
  { key: 'W', dx: -1, dy: 0, opp: 'E' },
];

export function generateFloorMaze(floorNum, extraTreasure = false, infiniteMode = false, playerLevel = 0) {
  const isInfinite = Boolean(infiniteMode || floorNum > 30);
  // Mantem o numero inicial nos primeiros andares (11, 13, 15, 17, 18) e reduz o teto nos andares altos ate ~26 salas (max 27 em 7x7)!
  const size = isInfinite
    ? 7
    : (floorNum <= 2 ? 5 : (floorNum <= 8 ? 6 : 7));
  let baseRooms;
  if (isInfinite) {
    baseRooms = 20 + Math.floor(Math.random() * 9); // 20 a 28 salas livremente randomizadas no Modo Infinito
  } else if (floorNum === 1) baseRooms = 11;
  else if (floorNum === 2) baseRooms = 13;
  else if (floorNum === 3) baseRooms = 15;
  else if (floorNum === 4) baseRooms = 17;
  else if (floorNum === 5) baseRooms = 18;
  else if (floorNum <= 10) baseRooms = 19 + Math.floor((floorNum - 6) * 0.4); // 19 a 20 salas (Ato 2)
  else if (floorNum <= 15) baseRooms = 21 + Math.floor((floorNum - 11) * 0.35); // 21 a 22 salas (Ato 3)
  else if (floorNum <= 20) baseRooms = 22 + Math.floor((floorNum - 16) * 0.35); // 22 a 23 salas (Ato 4)
  else if (floorNum <= 25) baseRooms = 24 + Math.floor((floorNum - 21) * 0.35); // 24 a 25 salas (Ato 5)
  else baseRooms = 26; // Teto enxuto de 25 a 27 salas no Ato 6 (Andares 26 a 30)

  const rngVar = isInfinite ? 0 : (Math.floor(Math.random() * 3) - 1); // -1, 0 ou +1 sala
  const maxCap = isInfinite ? 28 : 27;
  const targetRooms = Math.max(10, Math.min(maxCap, size * size - 4, baseRooms + rngVar));
  const rooms = new Map();

  const keyOf = (x, y) => `${x},${y}`;
  const startX = Math.floor(size / 2);
  const startY = Math.floor(size / 2);

  const createRoom = (x, y, dist) => ({
    x,
    y,
    key: keyOf(x, y),
    dist,
    type: ROOM_TYPES.COMBAT,
    visited: false,
    discovered: false,
    cleared: false,
    exits: { N: false, S: false, E: false, W: false },
    eventData: null,
  });

  const countNeighbors = (x, y) => {
    let n = 0;
    for (const d of DIRS) {
      if (rooms.has(keyOf(x + d.dx, y + d.dy))) n += 1;
    }
    return n;
  };

  // Hub Central (estilo The Binding of Isaac)
  const startRoom = createRoom(startX, startY, 0);
  startRoom.type = ROOM_TYPES.START;
  startRoom.visited = true;
  startRoom.discovered = true;
  startRoom.cleared = true;
  rooms.set(startRoom.key, startRoom);

  // Expansao estilo Isaac: evita aglomerar salas em blocos 2x2 para formar corredores e pontas nitidas!
  const queue = [startRoom];
  let safety = 0;
  const maxSafety = size * size * 14;
  while (rooms.size < targetRooms && safety < maxSafety) {
    safety += 1;
    const base = queue.length > 0
      ? queue[Math.floor(Math.random() * queue.length)]
      : [...rooms.values()][Math.floor(Math.random() * rooms.size)];

    const shuffled = [...DIRS].sort(() => Math.random() - 0.5);
    let expanded = false;
    for (const d of shuffled) {
      const nx = base.x + d.dx;
      const ny = base.y + d.dy;
      if (nx < 0 || nx >= size || ny < 0 || ny >= size) continue;
      const nKey = keyOf(nx, ny);
      if (rooms.has(nKey)) continue;
      // Regra classica de Binding of Isaac: nao criar loops fechados 2x2 (max 1 vizinho preenchido)
      if (countNeighbors(nx, ny) > 1 && safety < maxSafety * 0.65) continue;

      const nr = createRoom(nx, ny, base.dist + 1);
      base.exits[d.key] = true;
      nr.exits[d.opp] = true;
      rooms.set(nKey, nr);
      queue.push(nr);
      expanded = true;
      if (rooms.size >= targetRooms) break;
    }
    if (!expanded && queue.length > 1) {
      const i = queue.indexOf(base);
      if (i >= 0) queue.splice(i, 1);
    }
  }

  // Separa pontas (dead-ends: apenas 1 porta) e corredores (2+ portas)
  const nonStart = [...rooms.values()].filter((r) => r.key !== startRoom.key);
  const exitCount = (r) => Object.values(r.exits).filter(Boolean).length;
  const deadEnds = nonStart.filter((r) => exitCount(r) === 1).sort((a, b) => b.dist - a.dist);
  const corridors = nonStart.filter((r) => exitCount(r) > 1).sort((a, b) => b.dist - a.dist);

  // Ponta mais distante = Sala do Chefe!
  const bossRoom = deadEnds.shift() || corridors.shift();
  bossRoom.type = ROOM_TYPES.BOSS;

  // Encontra a sala que leva diretamente a Boss Fight -> SEMPRE sera a Fogueira Especial (Antecamara do Chefe)!
  let bossParent = null;
  for (const d of DIRS) {
    if (bossRoom.exits[d.key]) {
      const nb = rooms.get(keyOf(bossRoom.x + d.dx, bossRoom.y + d.dy));
      if (nb && nb.key !== startRoom.key) {
        bossParent = nb;
        bossParent.type = ROOM_TYPES.REST;
        bossParent.isBossAntechamber = true;
        bossParent.bossDir = d.opp; // direcao saindo da antecamara para o Chefe!
        break;
      }
    }
  }

  // Reserva 1 sala adjacente ao Hub para combate ANTES de distribuir salas especiais (evita sobrescrever Ferreiro/Mercador/Bau!)
  const hubAdj = nonStart.filter((r) => r.dist === 1 && (!bossParent || r.key !== bossParent.key));
  const reservedCombat = hubAdj.length > 0 ? hubAdj[0] : null;
  if (reservedCombat) reservedCombat.type = ROOM_TYPES.COMBAT;

  // Salas especiais preferem pontas distantes; salas coladas ao Hub (dist === 1) ficam por ultimo para nao jogar Elite na 1a porta!
  const farDeadEnds = deadEnds.filter((r) => r.dist > 1);
  const nearDeadEnds = deadEnds.filter((r) => r.dist <= 1);
  const shuffledCorridors = corridors.sort(() => Math.random() - 0.5);
  const farCorridors = shuffledCorridors.filter((r) => r.dist > 1);
  const nearCorridors = shuffledCorridors.filter((r) => r.dist <= 1);
  const specialSlots = [...farDeadEnds, ...farCorridors, ...nearDeadEnds, ...nearCorridors]
    .filter((r) => (!bossParent || r.key !== bossParent.key) && (!reservedCombat || r.key !== reservedCombat.key));

  // Distribuicao semiscriptada calibrada para o teto enxuto de ate 27 salas (mantem corredores de combate equilibrados!)
  let eliteCount;
  if (isInfinite) {
    eliteCount = 2 + Math.floor(Math.random() * 3); // 2 a 4 Elites aleatorios no Modo Infinito
  } else if (floorNum === 1) eliteCount = Math.random() < 0.05 ? 1 : 0;
  else if (floorNum === 2) eliteCount = 1;
  else if (floorNum <= 12) eliteCount = 2;
  else eliteCount = 3;

  const specialTypes = [
    ROOM_TYPES.TREASURE,
    ROOM_TYPES.BLACKSMITH, // Ferreiro dedicado!
    ROOM_TYPES.MERCHANT,
  ];
  if (extraTreasure || (isInfinite ? Math.random() < 0.75 : floorNum >= 5)) specialTypes.push(ROOM_TYPES.TREASURE);
  if (!bossParent) specialTypes.push(ROOM_TYPES.REST);

  // Salas Distorcidas (Andares 6+): 1a fenda garantida no Andar 7 e garantida nos Andares 28 e 29
  let hasDistortion = false;
  if (isInfinite) {
    hasDistortion = Math.random() < 0.75;
  } else if (floorNum === 7 || floorNum === 28 || floorNum === 29) {
    hasDistortion = true;
  } else if (floorNum >= 6) {
    const distChance = floorNum <= 10 ? 0.38 : (floorNum <= 15 ? 0.55 : (floorNum <= 22 ? 0.65 : 0.80));
    hasDistortion = Math.random() < distChance;
  }
  if (hasDistortion) specialTypes.push(ROOM_TYPES.DISTORTION);

  // Sala Especial do Resetador em andares avancados (foco quando o jogador ja alcancou ou esta perto do nivel maximo Nv.20!)
  let hasRespec = false;
  if (isInfinite) {
    hasRespec = Math.random() < 0.45;
  } else if (floorNum >= 14) {
    if (floorNum === 16 || floorNum === 21 || floorNum === 26 || floorNum === 29) {
      hasRespec = true;
    } else {
      const respecChance = playerLevel >= 19 ? 0.50 : 0.30;
      hasRespec = Math.random() < respecChance;
    }
  }
  if (hasRespec) specialTypes.push(ROOM_TYPES.RESPEC);
  for (let i = 0; i < eliteCount; i++) specialTypes.push(ROOM_TYPES.ELITE);

  const eventPool = [ROOM_TYPES.TRAP, ROOM_TYPES.ALTAR, ROOM_TYPES.FOUNTAIN];
  const eventSlots = isInfinite
    ? (2 + Math.floor(Math.random() * 2))
    : (floorNum >= 10 ? 3 : 2);

  specialSlots.forEach((room, idx) => {
    if (idx < specialTypes.length) {
      room.type = specialTypes[idx];
    } else if (idx < specialTypes.length + eventSlots) {
      room.type = eventPool[Math.floor(Math.random() * eventPool.length)];
    } else {
      room.type = ROOM_TYPES.COMBAT;
    }
  });

  revealNeighbors(rooms, startRoom);

  return {
    floorNum,
    size,
    rooms,
    startKey: startRoom.key,
    currentKey: startRoom.key,
    bossKey: bossRoom.key,
    bossDefeated: false,
  };
}

export function revealNeighbors(rooms, room) {
  room.visited = true;
  room.discovered = true;
  for (const d of DIRS) {
    if (room.exits[d.key]) {
      const nb = rooms.get(`${room.x + d.dx},${room.y + d.dy}`);
      if (nb) nb.discovered = true;
    }
  }
}

export function getAdjacentRoom(maze, dirKey) {
  const curr = maze.rooms.get(maze.currentKey);
  if (!curr || !curr.exits[dirKey]) return null;
  const d = DIRS.find((item) => item.key === dirKey);
  if (!d) return null;
  return maze.rooms.get(`${curr.x + d.dx},${curr.y + d.dy}`) || null;
}

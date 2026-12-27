// Gerador de mapas inspirado em The Binding of Isaac:
// Hub central (Entrada) com corredores de combate ramificando para salas especiais em pontas
// (Chefe na ponta mais distante, Ferreiro dedicado, Fogueira unica, Mercador, Tesouro, Elite e Eventos).

export const ROOM_TYPES = {
  START: 'start',
  COMBAT: 'combat',
  ELITE: 'elite',
  BLACKSMITH: 'blacksmith',
  ENCHANTER: 'enchanter',
  TRAP: 'trap',
  TREASURE: 'treasure',
  RIDDLE: 'riddle',
  REST: 'rest',
  ALTAR: 'altar',
  MERCHANT: 'merchant',
  FOUNTAIN: 'fountain',
  BOSS: 'boss',
};

export const ROOM_META = {
  start: { icon: 'H', label: 'Hub', color: '#4fd1e8' },
  combat: { icon: '!', label: 'Combate', color: '#e33b4f' },
  elite: { icon: 'E', label: 'Elite', color: '#ff9f1c' },
  blacksmith: { icon: 'F', label: 'Ferreiro', color: '#ff9f43' },
  enchanter: { icon: 'C', label: 'Encantador', color: '#c77dff' },
  trap: { icon: '^', label: 'Armadilha', color: '#f08c2e' },
  treasure: { icon: '$', label: 'Tesouro', color: '#f7d547' },
  riddle: { icon: '?', label: 'Enigma', color: '#9c4ce8' },
  rest: { icon: '+', label: 'Fogueira', color: '#47b865' },
  altar: { icon: '*', label: 'Altar', color: '#e84c88' },
  merchant: { icon: 'M', label: 'Mercador', color: '#3d6ae8' },
  fountain: { icon: '~', label: 'Fonte', color: '#4fd1e8' },
  boss: { icon: 'B', label: 'Chefe', color: '#ff2e63' },
};

const DIRS = [
  { key: 'N', dx: 0, dy: -1, opp: 'S' },
  { key: 'S', dx: 0, dy: 1, opp: 'N' },
  { key: 'E', dx: 1, dy: 0, opp: 'W' },
  { key: 'W', dx: -1, dy: 0, opp: 'E' },
];

export function generateFloorMaze(floorNum) {
  const size = 5;
  const targetRooms = Math.min(18, 13 + Math.floor(floorNum * 0.7));
  const rooms = new Map();

  const keyOf = (x, y) => `${x},${y}`;
  const startX = 2;
  const startY = 2;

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
  while (rooms.size < targetRooms && safety < 220) {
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
      if (countNeighbors(nx, ny) > 1 && safety < 140) continue;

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

  // Salas especiais preferem pontas (sem sobrescrever a Fogueira Especial da antecamara!)
  const specialSlots = [...deadEnds, ...corridors.sort(() => Math.random() - 0.5)]
    .filter((r) => !bossParent || r.key !== bossParent.key);

  // Sem Elites no 1o andar! Elites comecam a partir do 2o andar.
  const eliteCount = floorNum >= 3 ? 2 : (floorNum === 2 ? 1 : 0);
  const specialTypes = [
    ROOM_TYPES.TREASURE,
    ROOM_TYPES.BLACKSMITH, // Ferreiro dedicado!
    ROOM_TYPES.ENCHANTER,  // Encantador dedicado!
    ROOM_TYPES.MERCHANT,
  ];
  if (!bossParent) specialTypes.push(ROOM_TYPES.REST);
  for (let i = 0; i < eliteCount; i++) specialTypes.push(ROOM_TYPES.ELITE);

  const eventPool = [ROOM_TYPES.TRAP, ROOM_TYPES.RIDDLE, ROOM_TYPES.ALTAR, ROOM_TYPES.FOUNTAIN];

  specialSlots.forEach((room, idx) => {
    if (idx < specialTypes.length) {
      room.type = specialTypes[idx];
    } else if (idx < specialTypes.length + 2) {
      room.type = eventPool[Math.floor(Math.random() * eventPool.length)];
    } else {
      room.type = ROOM_TYPES.COMBAT;
    }
  });

  // Garante pelo menos 1 combate logo na saida do Hub (sem mexer na Antecamara do Chefe)
  const hubAdj = nonStart.filter((r) => r.dist === 1 && !r.isBossAntechamber);
  if (hubAdj.length > 0 && !hubAdj.some((r) => r.type === ROOM_TYPES.COMBAT)) {
    hubAdj[0].type = ROOM_TYPES.COMBAT;
  }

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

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

export function generateFloorMaze(floorNum, extraTreasure = false, infiniteMode = false, forceRespecRoom = false) {
  const isInfinite = Boolean(infiniteMode || floorNum > 30);
  // Ritmo Mobile Enxuto e Denso: grade compacta 5x5 com 8 a 13 salas em todos os andares (mesmo nos profundos)!
  const size = 5;
  let baseRooms;
  if (isInfinite) {
    baseRooms = 10 + Math.floor(Math.random() * 4); // 10 a 13 salas no Modo Infinito
  } else if (floorNum === 1) baseRooms = 8;
  else if (floorNum === 2) baseRooms = 9;
  else if (floorNum <= 4) baseRooms = 10;
  else if (floorNum <= 8) baseRooms = 11;
  else if (floorNum <= 20) baseRooms = 12;
  else baseRooms = 13; // Teto maximo absoluto de 13 salas nos Andares 21 a 30

  const rngVar = isInfinite ? 0 : (floorNum <= 2 ? (Math.random() < 0.35 ? 1 : 0) : (Math.floor(Math.random() * 3) - 1));
  const targetRooms = Math.max(8, Math.min(13, baseRooms + rngVar));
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

  // Salas especiais preferem pontas distantes; salas perigosas (Elite/Distorcao) NUNCA caem coladas ao Hub (dist === 1)!
  const farDeadEnds = deadEnds.filter((r) => r.dist > 1);
  const nearDeadEnds = deadEnds.filter((r) => r.dist <= 1);
  const shuffledCorridors = corridors.sort(() => Math.random() - 0.5);
  const farCorridors = shuffledCorridors.filter((r) => r.dist > 1);
  const nearCorridors = shuffledCorridors.filter((r) => r.dist <= 1);
  const isAvailableSlot = (r) => (!bossParent || r.key !== bossParent.key) && (!reservedCombat || r.key !== reservedCombat.key);

  // No Andar 1, prioriza pontas longe da Antecamara do Chefe para que o Elite raro (5%) fique sempre atras de combate normal
  const isBehindOnlyAntechamber = (r) => {
    if (!bossParent || bossParent.dist !== 1 || r.dist !== 2) return false;
    for (const d of DIRS) {
      if (!r.exits[d.key]) continue;
      const nbKey = keyOf(r.x + d.dx, r.y + d.dy);
      if (nbKey !== bossParent.key) return false;
    }
    return true;
  };

  const farSlots = [...farDeadEnds, ...farCorridors]
    .filter(isAvailableSlot)
    .sort((a, b) => Number(isBehindOnlyAntechamber(a)) - Number(isBehindOnlyAntechamber(b)));
  const nearSlots = [...nearDeadEnds, ...nearCorridors].filter(isAvailableSlot);

  // Distribuicao semiscriptada calibrada para o teto enxuto e denso de 8 a 13 salas por andar!
  let eliteCount;
  if (isInfinite) {
    eliteCount = 1 + (Math.random() < 0.55 ? 1 : 0); // 1 a 2 Elites no Modo Infinito
  } else if (floorNum === 1) eliteCount = Math.random() < 0.05 ? 1 : 0;
  else if (floorNum <= 14) eliteCount = 1;
  else eliteCount = Math.random() < 0.45 ? 2 : 1;

  // Salas Distorcidas (Andares 6+): 1a fenda garantida no Andar 7 e garantida nos Andares 28 e 29
  let hasDistortion = false;
  if (isInfinite) {
    hasDistortion = Math.random() < 0.70;
  } else if (floorNum === 7 || floorNum === 28 || floorNum === 29) {
    hasDistortion = true;
  } else if (floorNum >= 6) {
    const distChance = floorNum <= 10 ? 0.38 : (floorNum <= 15 ? 0.52 : (floorNum <= 22 ? 0.62 : 0.78));
    hasDistortion = Math.random() < distChance;
  }

  // 1) Salas de combate especial (Distorcao e Elite) usam EXCLUSIVAMENTE salas distantes (dist >= 2), nunca adjacentes ao Hub!
  const dangerTypes = [];
  if (hasDistortion) dangerTypes.push(ROOM_TYPES.DISTORTION);
  for (let i = 0; i < eliteCount; i++) dangerTypes.push(ROOM_TYPES.ELITE);

  const usedDangerKeys = new Set();
  for (const dType of dangerTypes) {
    const slot = farSlots.find((r) => !usedDangerKeys.has(r.key));
    if (slot) {
      slot.type = dType;
      usedDangerKeys.add(slot.key);
    }
  }

  // 2) Salas utilitarias seguras e eventos respeitam piso minimo de combates comuns para progressao densa!
  const utilityTypes = [];
  if (forceRespecRoom) utilityTypes.push(ROOM_TYPES.RESPEC);
  if (!bossParent) utilityTypes.push(ROOM_TYPES.REST);
  utilityTypes.push(ROOM_TYPES.TREASURE);
  if (floorNum === 1) {
    utilityTypes.push(Math.random() < 0.55 ? ROOM_TYPES.MERCHANT : ROOM_TYPES.BLACKSMITH);
  } else if (floorNum === 2) {
    utilityTypes.push(Math.random() < 0.50 ? ROOM_TYPES.BLACKSMITH : ROOM_TYPES.MERCHANT);
    if (targetRooms >= 10) utilityTypes.push(utilityTypes.includes(ROOM_TYPES.MERCHANT) ? ROOM_TYPES.BLACKSMITH : ROOM_TYPES.MERCHANT);
  } else {
    utilityTypes.push(ROOM_TYPES.BLACKSMITH, ROOM_TYPES.MERCHANT);
  }
  if (extraTreasure) utilityTypes.push(ROOM_TYPES.TREASURE);

  const eventPool = [ROOM_TYPES.TRAP, ROOM_TYPES.ALTAR, ROOM_TYPES.FOUNTAIN, ROOM_TYPES.RIDDLE];
  const eventSlots = floorNum <= 3 ? 0 : (floorNum >= 10 && targetRooms >= 12 ? 2 : 1);

  const remainingSlots = [
    ...farSlots.filter((r) => !usedDangerKeys.has(r.key)),
    ...nearSlots,
  ];
  // Garante sempre pelo menos 2 a 3 salas de Combate comum no andar (alem de reservedCombat adjacente ao Hub!)
  const minExtraCombats = reservedCombat ? 2 : 3;
  const maxNonCombat = Math.max(forceRespecRoom ? 2 : 1, remainingSlots.length - minExtraCombats);
  const cappedUtility = utilityTypes.slice(0, maxNonCombat);
  const cappedEvents = Math.max(0, Math.min(eventSlots, maxNonCombat - cappedUtility.length));

  remainingSlots.forEach((room, idx) => {
    if (idx < cappedUtility.length) {
      room.type = cappedUtility[idx];
    } else if (idx < cappedUtility.length + cappedEvents) {
      room.type = eventPool[Math.floor(Math.random() * eventPool.length)];
    } else {
      room.type = ROOM_TYPES.COMBAT;
    }
  });

  // 3) Trava topologica do Andar 1: todo caminho do Hub ate um Elite DEVE passar por pelo menos 1 sala de Combate comum!
  if (floorNum === 1) {
    const findCombatFreePath = (targetKey) => {
      const prev = new Map([[startRoom.key, null]]);
      const bfs = [startRoom];
      while (bfs.length > 0) {
        const cur = bfs.shift();
        for (const d of DIRS) {
          if (!cur.exits[d.key]) continue;
          const nbKey = keyOf(cur.x + d.dx, cur.y + d.dy);
          if (prev.has(nbKey)) continue;
          const nb = rooms.get(nbKey);
          if (!nb) continue;
          if (nbKey === targetKey) {
            const path = [nb];
            let pKey = cur.key;
            while (pKey !== null) {
              path.unshift(rooms.get(pKey));
              pKey = prev.get(pKey);
            }
            return path;
          }
          if (
            nb.type === ROOM_TYPES.COMBAT ||
            nb.type === ROOM_TYPES.ELITE ||
            nb.type === ROOM_TYPES.DISTORTION ||
            nb.type === ROOM_TYPES.BOSS
          ) {
            continue;
          }
          prev.set(nbKey, cur.key);
          bfs.push(nb);
        }
      }
      return null;
    };

    const f1Elites = nonStart.filter((r) => r.type === ROOM_TYPES.ELITE);
    for (const eRoom of f1Elites) {
      let activeElite = eRoom;
      let freePath = findCombatFreePath(activeElite.key);
      if (freePath) {
        // Primeiro tenta trocar com uma sala de combate em dist >= 2 que ja esteja bloqueada por outro combate
        const gatedCombat = nonStart.find(
          (cand) => cand.type === ROOM_TYPES.COMBAT && cand.dist >= 2 && !findCombatFreePath(cand.key)
        );
        if (gatedCombat) {
          activeElite.type = ROOM_TYPES.COMBAT;
          gatedCombat.type = ROOM_TYPES.ELITE;
          activeElite = gatedCombat;
          freePath = findCombatFreePath(activeElite.key);
        }
      }
      // Se o Elite caiu num ramo cuja unica entrada e a Antecamara do Chefe, tenta muda-lo para outro ramo dist >= 2
      if (freePath && freePath.slice(1, -1).every((mid) => mid.isBossAntechamber)) {
        const altFar = nonStart.find(
          (cand) => cand.dist >= 2 && cand.key !== bossRoom.key && !cand.isBossAntechamber && !isBehindOnlyAntechamber(cand)
        );
        if (altFar) {
          const prevType = altFar.type;
          altFar.type = ROOM_TYPES.ELITE;
          activeElite.type = prevType;
          activeElite = altFar;
          freePath = findCombatFreePath(activeElite.key);
        }
      }
      // Bloqueia qualquer caminho livre trocando uma sala intermediaria (nao-Antecamara) com uma sala de Combate
      let guard = 0;
      while (freePath && guard < 8) {
        guard += 1;
        const pathSet = new Set(freePath.map((rm) => rm.key));
        const gate = freePath.slice(1, -1).find((mid) => !mid.isBossAntechamber);
        const donor = nonStart.find((cand) => cand.type === ROOM_TYPES.COMBAT && !pathSet.has(cand.key));
        if (!gate || !donor) break;
        const oldGateType = gate.type;
        gate.type = ROOM_TYPES.COMBAT;
        donor.type = oldGateType;
        freePath = findCombatFreePath(activeElite.key);
      }
      // Fallback absoluto: se a topologia inteira do mapa nao permitir portao de combate, converte para combate normal
      if (findCombatFreePath(activeElite.key)) {
        activeElite.type = ROOM_TYPES.COMBAT;
      }
    }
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

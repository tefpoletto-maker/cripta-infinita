// Motor sonoro procedural 8-bit/16-bit (Web Audio API) com:
// - Trilha sonora unica e procedural para o Menu, cada um dos 12 Biomas e batalhas de Chefe (Fase 1 e Fase 2/Secreto)
// - Efeitos exclusivos para cada tipo de golpe, magia, esquiva, status, equipamento e evento.

const AUDIO_PREF_KEY = 'cripta_infinita_audio_v1';

function m2f(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Catalogo completo de trilhas procedurais (Menu + 12 Biomas + Boss Fase 1 + Boss Fase 2/Secreto)
// Notas em numero MIDI (60 = C4, 69 = A4 = 440Hz); null = pausa.
const BGM_TRACKS = {
  // Taverna / Menu: Re Dorico medieval tranquilo (harpa + flauta suave)
  menu: {
    stepMs: 540, filterHz: 1150, gain: 0.52,
    padWave: 'sine', arpWave: 'triangle', melWave: 'sine', bassWave: 'sine',
    padVol: 0.036, arpVol: 0.030, melVol: 0.025, bassVol: 0.032,
    chords: [
      { bass: 50, pad: [50, 57, 64], arp: [62, 65, 69, 72, 69, 65, 64, 69], mel: [74, null, null, 76, 74, null, 72, null] },
      { bass: 46, pad: [46, 53, 62], arp: [58, 62, 65, 69, 65, 62, 65, 69], mel: [72, null, 69, null, 74, null, null, null] },
      { bass: 48, pad: [48, 55, 62], arp: [60, 64, 67, 71, 67, 64, 62, 67], mel: [76, null, 74, null, 72, null, 67, null] },
      { bass: 45, pad: [45, 52, 60], arp: [57, 60, 64, 67, 64, 60, 64, 69], mel: [69, null, null, 72, 69, null, 64, null] },
    ],
  },

  // 1. Catacumbas de Pedra: La Menor sombrio e cavernoso com ecos suaves
  biome_stone: {
    stepMs: 510, filterHz: 980, gain: 0.50,
    padWave: 'sine', arpWave: 'triangle', melWave: 'triangle', bassWave: 'sine',
    padVol: 0.038, arpVol: 0.028, melVol: 0.024, bassVol: 0.038,
    perc: [null, null, null, null, 'drip', null, null, null],
    chords: [
      { bass: 45, pad: [45, 52, 57], arp: [57, 60, 64, 60, 57, 64, 60, 55], mel: [69, null, 67, null, 64, null, null, null] },
      { bass: 41, pad: [41, 48, 57], arp: [53, 57, 60, 57, 53, 60, 57, 52], mel: [65, null, null, 64, 60, null, null, null] },
      { bass: 43, pad: [43, 50, 55], arp: [55, 59, 62, 59, 55, 62, 59, 55], mel: [67, null, 69, null, 67, null, 62, null] },
      { bass: 40, pad: [40, 47, 56], arp: [52, 56, 59, 64, 59, 56, 52, 59], mel: [64, null, null, 68, 64, null, null, null] },
    ],
  },

  // 2. Tumba do Deserto: Re Frigio Dominante (Hijaz arabe: D Eb F# G A Bb C) + percussao suave
  biome_desert: {
    stepMs: 410, filterHz: 1450, gain: 0.50,
    padWave: 'triangle', arpWave: 'triangle', melWave: 'sine', bassWave: 'triangle',
    padVol: 0.028, arpVol: 0.032, melVol: 0.030, bassVol: 0.036,
    perc: ['tom', null, 'hat', 'tom', null, 'hat', 'tom', null],
    chords: [
      { bass: 50, pad: [50, 57, 66], arp: [62, 63, 66, 69, 66, 63, 62, 69], mel: [74, null, 75, 78, 74, null, 70, null] },
      { bass: 51, pad: [51, 58, 67], arp: [63, 67, 70, 67, 63, 66, 63, 62], mel: [75, null, 74, null, 70, 69, null, null] },
      { bass: 48, pad: [48, 55, 63], arp: [60, 63, 67, 70, 67, 63, 60, 67], mel: [72, null, 70, 69, 66, null, 69, null] },
      { bass: 50, pad: [50, 57, 62], arp: [62, 66, 69, 70, 69, 66, 63, 62], mel: [74, 75, 74, null, 69, null, null, null] },
    ],
  },

  // 3. Templo da Selva: Sol Pentatonico / Mixolidio tribal com kalimba e tambores de madeira
  biome_jungle: {
    stepMs: 360, filterHz: 1500, gain: 0.50,
    padWave: 'sine', arpWave: 'triangle', melWave: 'sine', bassWave: 'triangle',
    padVol: 0.026, arpVol: 0.034, melVol: 0.028, bassVol: 0.038,
    perc: ['tom', null, 'hat', 'tom', 'kick', null, 'tom', 'hat'],
    chords: [
      { bass: 43, pad: [43, 50, 55], arp: [67, 71, 74, 71, 67, 69, 71, 74], mel: [79, null, 76, 74, null, 71, null, null] },
      { bass: 41, pad: [41, 48, 53], arp: [65, 69, 72, 69, 65, 67, 69, 72], mel: [77, null, 74, 72, null, 69, null, null] },
      { bass: 48, pad: [48, 55, 60], arp: [60, 64, 67, 72, 67, 64, 67, 69], mel: [76, null, 74, null, 72, 74, 76, null] },
      { bass: 45, pad: [45, 50, 55], arp: [62, 67, 69, 74, 69, 67, 62, 67], mel: [74, null, null, 71, 67, null, null, null] },
    ],
  },

  // 4. Forja Infernal: Mi Frigio industrial quente com bigorna ritmica e baixo pulsante
  biome_lava: {
    stepMs: 330, filterHz: 1200, gain: 0.52,
    padWave: 'sawtooth', arpWave: 'triangle', melWave: 'sawtooth', bassWave: 'sawtooth',
    padVol: 0.016, arpVol: 0.028, melVol: 0.022, bassVol: 0.030,
    bassPulse: [0, 2, 4, 6],
    perc: ['kick', null, 'anvil', null, 'kick', null, 'anvil', 'hat'],
    chords: [
      { bass: 40, pad: [40, 47, 52], arp: [52, 53, 59, 52, 55, 53, 52, 47], mel: [64, null, 65, null, 64, 62, 59, null] },
      { bass: 41, pad: [41, 48, 53], arp: [53, 57, 60, 53, 57, 55, 53, 48], mel: [65, null, null, 67, 65, null, 64, null] },
      { bass: 43, pad: [43, 50, 55], arp: [55, 59, 62, 59, 55, 57, 59, 55], mel: [67, null, 65, 64, 62, null, null, null] },
      { bass: 40, pad: [40, 47, 53], arp: [52, 53, 57, 59, 57, 53, 52, 47], mel: [64, null, 59, null, 60, 59, null, null] },
    ],
  },

  // 5. Esgotos Subterraneos: Do Menor sorrateiro com gotas e linha furtiva
  biome_sewers: {
    stepMs: 460, filterHz: 940, gain: 0.50,
    padWave: 'sine', arpWave: 'triangle', melWave: 'triangle', bassWave: 'triangle',
    padVol: 0.030, arpVol: 0.028, melVol: 0.024, bassVol: 0.038,
    perc: [null, null, 'drip', null, null, 'hat', null, 'drip'],
    chords: [
      { bass: 36, pad: [36, 43, 51], arp: [48, 51, 55, 54, 51, 48, 55, 51], mel: [63, null, null, 62, 60, null, null, null] },
      { bass: 41, pad: [41, 48, 53], arp: [53, 56, 60, 56, 53, 56, 55, 53], mel: [65, null, 63, null, 60, null, 56, null] },
      { bass: 42, pad: [42, 48, 54], arp: [54, 57, 60, 57, 54, 51, 54, 57], mel: [66, null, 63, null, 60, null, null, null] },
      { bass: 43, pad: [43, 50, 55], arp: [55, 59, 62, 59, 55, 53, 51, 50], mel: [67, null, 62, null, 63, 62, null, null] },
    ],
  },

  // 6. Cripta Congelada: Fa# Menor etereo com sinos cristalinos lentos
  biome_frozen_crypt: {
    stepMs: 580, filterHz: 1850, gain: 0.48,
    padWave: 'sine', arpWave: 'sine', melWave: 'sine', bassWave: 'sine',
    padVol: 0.034, arpVol: 0.026, melVol: 0.026, bassVol: 0.030,
    chords: [
      { bass: 42, pad: [54, 61, 69], arp: [73, 76, 81, 76, 73, 69, 73, 76], mel: [85, null, null, 81, null, 78, null, null] },
      { bass: 47, pad: [59, 66, 71], arp: [71, 74, 78, 74, 71, 74, 78, 83], mel: [83, null, 81, null, 78, null, null, null] },
      { bass: 45, pad: [57, 64, 69], arp: [69, 73, 76, 81, 76, 73, 69, 76], mel: [81, null, null, 76, 73, null, null, null] },
      { bass: 49, pad: [61, 68, 73], arp: [73, 76, 80, 76, 73, 68, 73, 76], mel: [80, null, 76, null, 73, null, null, null] },
    ],
  },

  // 7. Floresta de Cogumelos: La Lidio sonhador e psicodelico (A B C# D# E F# G#)
  biome_mushroom_forest: {
    stepMs: 420, filterHz: 1650, gain: 0.50,
    padWave: 'sine', arpWave: 'sine', melWave: 'triangle', bassWave: 'sine',
    padVol: 0.032, arpVol: 0.030, melVol: 0.026, bassVol: 0.034,
    chords: [
      { bass: 45, pad: [57, 61, 64], arp: [69, 73, 75, 76, 80, 76, 75, 73], mel: [81, null, 75, null, 76, null, 73, null] },
      { bass: 47, pad: [59, 63, 66], arp: [71, 75, 78, 80, 78, 75, 71, 75], mel: [83, null, 80, null, 78, null, null, null] },
      { bass: 42, pad: [54, 57, 61], arp: [66, 69, 73, 75, 73, 69, 66, 73], mel: [78, null, 76, 75, 73, null, null, null] },
      { bass: 44, pad: [56, 59, 64], arp: [68, 71, 76, 80, 76, 71, 68, 71], mel: [76, null, null, 75, 73, null, 69, null] },
    ],
  },

  // 8. Mina de Cristais: Re Lidio/Maior luminoso com carrilhoes cintilantes
  biome_crystal_mine: {
    stepMs: 390, filterHz: 2100, gain: 0.48,
    padWave: 'sine', arpWave: 'sine', melWave: 'sine', bassWave: 'triangle',
    padVol: 0.028, arpVol: 0.028, melVol: 0.028, bassVol: 0.030,
    perc: [null, null, null, 'drip', null, null, null, 'drip'],
    chords: [
      { bass: 50, pad: [62, 66, 69], arp: [74, 78, 81, 86, 81, 78, 74, 81], mel: [86, null, 81, null, 78, 80, 81, null] },
      { bass: 52, pad: [64, 68, 71], arp: [76, 80, 83, 88, 83, 80, 76, 83], mel: [88, null, 83, null, 80, null, null, null] },
      { bass: 47, pad: [59, 62, 66], arp: [71, 74, 78, 83, 78, 74, 71, 78], mel: [83, null, 81, null, 78, null, 74, null] },
      { bass: 45, pad: [57, 61, 64], arp: [69, 73, 76, 81, 76, 73, 69, 76], mel: [81, null, null, 76, 73, null, null, null] },
    ],
  },

  // 9. Cemiterio Maldito: Do# Menor Harmonico gotico (orgao sombrio + cravo)
  biome_cemetery: {
    stepMs: 490, filterHz: 1120, gain: 0.50,
    padWave: 'sawtooth', arpWave: 'triangle', melWave: 'triangle', bassWave: 'triangle',
    padVol: 0.014, arpVol: 0.030, melVol: 0.028, bassVol: 0.036,
    chords: [
      { bass: 37, pad: [49, 52, 56], arp: [61, 64, 68, 64, 61, 60, 61, 68], mel: [73, null, 72, null, 68, null, null, null] },
      { bass: 45, pad: [45, 52, 57], arp: [57, 61, 64, 69, 64, 61, 57, 64], mel: [69, null, 68, 64, null, null, null, null] },
      { bass: 42, pad: [42, 49, 54], arp: [54, 57, 61, 66, 61, 57, 54, 61], mel: [66, null, 69, null, 68, null, 64, null] },
      { bass: 44, pad: [44, 51, 56], arp: [56, 60, 63, 68, 63, 60, 56, 60], mel: [68, null, 72, null, 73, null, null, null] },
    ],
  },

  // 10. Biblioteca Arcana: Si Menor barroco (cravo/celesta elegante e misteriosa)
  biome_arcane_library: {
    stepMs: 375, filterHz: 1600, gain: 0.48,
    padWave: 'sine', arpWave: 'triangle', melWave: 'sine', bassWave: 'triangle',
    padVol: 0.028, arpVol: 0.030, melVol: 0.026, bassVol: 0.032,
    chords: [
      { bass: 47, pad: [59, 62, 66], arp: [71, 66, 74, 66, 78, 74, 71, 66], mel: [83, null, 81, 78, 74, null, 78, null] },
      { bass: 43, pad: [55, 59, 62], arp: [67, 62, 71, 62, 74, 71, 67, 62], mel: [79, null, 78, null, 74, null, null, null] },
      { bass: 40, pad: [52, 55, 59], arp: [64, 59, 67, 59, 71, 67, 64, 59], mel: [76, null, 74, 71, 73, null, null, null] },
      { bass: 42, pad: [54, 58, 61], arp: [66, 61, 70, 61, 73, 70, 66, 61], mel: [78, null, 73, null, 70, 73, null, null] },
    ],
  },

  // 11. Templo Submerso: Sol Dorico subaquatico bem aveludado e ondulante
  biome_sunken_temple: {
    stepMs: 560, filterHz: 840, gain: 0.52,
    padWave: 'sine', arpWave: 'sine', melWave: 'sine', bassWave: 'sine',
    padVol: 0.042, arpVol: 0.028, melVol: 0.026, bassVol: 0.036,
    perc: [null, null, null, 'drip', null, null, null, null],
    chords: [
      { bass: 43, pad: [43, 50, 58], arp: [55, 58, 62, 65, 67, 65, 62, 58], mel: [74, null, null, 70, 72, null, null, null] },
      { bass: 48, pad: [48, 55, 64], arp: [60, 64, 67, 70, 67, 64, 60, 64], mel: [76, null, 74, null, 72, null, null, null] },
      { bass: 46, pad: [46, 53, 62], arp: [58, 62, 65, 69, 65, 62, 58, 62], mel: [74, null, null, 72, 69, null, null, null] },
      { bass: 45, pad: [45, 52, 60], arp: [57, 60, 62, 67, 62, 60, 57, 60], mel: [72, null, 69, null, 67, null, null, null] },
    ],
  },

  // 12. Torre do Relogio: La Menor mecanico com tique-taque ritmico e engrenagens staccato
  biome_clock_tower: {
    stepMs: 295, filterHz: 1750, gain: 0.48,
    padWave: 'triangle', arpWave: 'square', melWave: 'triangle', bassWave: 'triangle',
    padVol: 0.022, arpVol: 0.017, melVol: 0.028, bassVol: 0.034,
    arpStaccato: true,
    perc: ['tick', null, 'tock', null, 'tick', null, 'tock', 'hat'],
    chords: [
      { bass: 45, pad: [57, 60, 64], arp: [69, 64, 72, 64, 76, 64, 72, 64], mel: [81, null, 76, null, 79, 76, 72, null] },
      { bass: 43, pad: [55, 59, 62], arp: [67, 62, 71, 62, 74, 62, 71, 62], mel: [79, null, 74, null, 76, 74, 71, null] },
      { bass: 41, pad: [53, 57, 60], arp: [65, 60, 69, 60, 72, 60, 69, 60], mel: [77, null, 72, null, 74, 72, 69, null] },
      { bass: 40, pad: [52, 56, 59], arp: [64, 59, 68, 59, 71, 59, 68, 59], mel: [76, null, 71, null, 76, 79, 80, null] },
    ],
  },

  // BATALHA CONTRA CHEFE (Fase 1): Re Menor Harmonico/Frigio tenso, rapido e epico!
  boss: {
    stepMs: 185, filterHz: 1950, gain: 0.56,
    padWave: 'sawtooth', arpWave: 'square', melWave: 'sawtooth', bassWave: 'sawtooth',
    padVol: 0.018, arpVol: 0.020, melVol: 0.030, bassVol: 0.040,
    arpStaccato: true,
    bassPulse: [0, 1, 2, 3, 4, 5, 6, 7],
    perc: ['kick', 'hat', 'snare', 'hat', 'kick', 'kick', 'snare', 'hat'],
    chords: [
      { bass: 38, pad: [50, 57, 62], arp: [62, 65, 69, 65, 62, 68, 69, 65], mel: [74, null, 74, 75, 74, null, 69, 70] },
      { bass: 39, pad: [51, 58, 63], arp: [63, 67, 70, 67, 63, 67, 70, 67], mel: [75, null, 74, null, 70, null, 69, null] },
      { bass: 34, pad: [46, 53, 58], arp: [58, 62, 65, 62, 58, 62, 65, 69], mel: [70, null, 74, null, 77, null, 76, 74] },
      { bass: 33, pad: [45, 52, 61], arp: [57, 61, 64, 69, 64, 61, 57, 64], mel: [73, null, 69, 73, 76, null, 73, null] },
    ],
  },

  // BATALHA CONTRA CHEFE FASE 2 / CHEFE SECRETO: Fa Menor frenetico e dramatico!
  boss_phase2: {
    stepMs: 158, filterHz: 2300, gain: 0.58,
    padWave: 'sawtooth', arpWave: 'square', melWave: 'square', bassWave: 'sawtooth',
    padVol: 0.020, arpVol: 0.022, melVol: 0.032, bassVol: 0.042,
    arpStaccato: true,
    bassPulse: [0, 1, 2, 3, 4, 5, 6, 7],
    perc: ['kick', 'hat', 'snare', 'kick', 'kick', 'hat', 'snare', 'anvil'],
    chords: [
      { bass: 41, pad: [53, 60, 65], arp: [65, 68, 72, 77, 72, 68, 65, 72], mel: [77, 77, null, 78, 77, null, 72, 75] },
      { bass: 42, pad: [54, 61, 66], arp: [66, 70, 73, 78, 73, 70, 66, 73], mel: [78, null, 77, 75, 73, null, 72, null] },
      { bass: 39, pad: [51, 58, 63], arp: [63, 67, 70, 75, 70, 67, 63, 70], mel: [75, null, 77, null, 80, null, 79, 77] },
      { bass: 36, pad: [48, 55, 64], arp: [60, 64, 67, 72, 76, 72, 67, 64], mel: [76, null, 72, 76, 79, null, 84, null] },
    ],
  },
};

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.noiseBuffer = null;
    this.bgmGain = null;
    this.bgmFilter = null;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmRunning = false;
    this.currentTrack = 'menu';
    this._loadPrefs();
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_PREF_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.enabled === 'boolean') this.enabled = p.enabled;
      if (typeof p.musicEnabled === 'boolean') this.musicEnabled = p.musicEnabled;
      if (typeof p.sfxEnabled === 'boolean') this.sfxEnabled = p.sfxEnabled;
    } catch (_) {}
  }

  _savePrefs() {
    try {
      localStorage.setItem(AUDIO_PREF_KEY, JSON.stringify({
        enabled: this.enabled,
        musicEnabled: this.musicEnabled,
        sfxEnabled: this.sfxEnabled,
      }));
    } catch (_) {}
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this._buildNoise();
        this._setupBgmBus();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.enabled && this.musicEnabled && !this.bgmRunning) {
      this.startMusic();
    }
  }

  _setupBgmBus() {
    if (!this.ctx || this.bgmGain) return;
    this.bgmFilter = this.ctx.createBiquadFilter();
    this.bgmFilter.type = 'lowpass';
    this.bgmFilter.frequency.setValueAtTime(1150, this.ctx.currentTime);
    this.bgmFilter.Q.setValueAtTime(0.65, this.ctx.currentTime);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(this.enabled ? 0.52 : 0.0001, this.ctx.currentTime);

    this.bgmFilter.connect(this.bgmGain);
    this.bgmGain.connect(this.ctx.destination);
  }

  _playBgmNote(freq, duration, type = 'triangle', volume = 0.04, attack = 0.03) {
    if (!this.ctx || !this.bgmFilter || !this.enabled || !this.musicEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freq), now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(attack + 0.03, duration));
    osc.connect(g);
    g.connect(this.bgmFilter);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  _playBgmPerc(kind) {
    if (!this.ctx || !this.bgmGain || !this.enabled || !this.musicEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (kind === 'kick' || kind === 'tom') {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      const startHz = kind === 'kick' ? 128 : 165;
      const endHz = kind === 'kick' ? 42 : 74;
      osc.frequency.setValueAtTime(startHz, now);
      osc.frequency.exponentialRampToValueAtTime(endHz, now + 0.11);
      g.gain.setValueAtTime(kind === 'kick' ? 0.11 : 0.065, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(g); g.connect(this.bgmGain);
      osc.start(now); osc.stop(now + 0.16);
    } else if (kind === 'snare' || kind === 'hat' || kind === 'tick' || kind === 'tock') {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter();
      flt.type = kind === 'snare' ? 'bandpass' : 'highpass';
      flt.frequency.setValueAtTime(
        kind === 'snare' ? 1400 : (kind === 'tick' ? 3200 : (kind === 'tock' ? 2100 : 4200)),
        now
      );
      const g = this.ctx.createGain();
      const dur = kind === 'snare' ? 0.11 : (kind === 'hat' ? 0.045 : 0.032);
      const vol = kind === 'snare' ? 0.055 : (kind === 'hat' ? 0.022 : 0.034);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(flt); flt.connect(g); g.connect(this.bgmGain);
      src.start(now); src.stop(now + dur + 0.02);
    } else if (kind === 'anvil') {
      this._playBgmNote(880, 0.22, 'square', 0.018, 0.004);
      this._playBgmNote(1318.5, 0.18, 'triangle', 0.020, 0.004);
    } else if (kind === 'drip') {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(1260, now + 0.09);
      g.gain.setValueAtTime(0.022, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      osc.connect(g); g.connect(this.bgmFilter || this.bgmGain);
      osc.start(now); osc.stop(now + 0.15);
    }
  }

  getTrackId() {
    return this.currentTrack;
  }

  setMusicTrack(trackId) {
    const resolved = BGM_TRACKS[trackId] ? trackId : 'menu';
    if (this.currentTrack === resolved && this.bgmRunning && this.bgmTimer) return;
    this.currentTrack = resolved;
    if (!this.enabled || !this.musicEnabled || !this.ctx) return;

    // Transicao suave entre biomas e batalha de chefe
    const now = this.ctx.currentTime;
    if (this.bgmGain) {
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(0.0001, now, 0.06);
    }
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.bgmRunning = false;
    this.bgmStep = 0;
    this.startMusic();
  }

  startMusic() {
    if (!this.enabled || !this.musicEnabled) return;
    if (!this.ctx) return;
    this._setupBgmBus();
    if (this.bgmRunning && this.bgmTimer) return;
    this.bgmRunning = true;

    const track = BGM_TRACKS[this.currentTrack] || BGM_TRACKS.menu;
    const now = this.ctx.currentTime;
    this.bgmFilter.frequency.cancelScheduledValues(now);
    this.bgmFilter.frequency.setTargetAtTime(track.filterHz || 1200, now, 0.15);
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setTargetAtTime(track.gain || 0.52, now, 0.22);

    const stepSec = track.stepMs / 1000;
    const isBossTrack = this.currentTrack === 'boss' || this.currentTrack === 'boss_phase2';

    const tick = () => {
      if (!this.bgmRunning || !this.enabled || !this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const bar = Math.floor(this.bgmStep / 8) % track.chords.length;
      const phrase = Math.floor(this.bgmStep / (track.chords.length * 8)) % 2;
      const beat = this.bgmStep % 8;
      const ch = track.chords[bar];

      // 1. Pad harmonico no inicio de cada compasso
      if (beat === 0 && ch.pad) {
        const padDur = stepSec * 8.2;
        ch.pad.forEach((midi, idx) => {
          this._playBgmNote(
            m2f(midi),
            padDur,
            idx === 0 ? 'sine' : (track.padWave || 'triangle'),
            idx === 0 ? track.padVol : track.padVol * 0.62,
            isBossTrack ? 0.06 : 0.42
          );
        });
      }

      // 2. Baixo (pulso ritmico tenso no boss/forja ou nota sustentada nos biomas calmos)
      if (ch.bass !== undefined && ch.bass !== null) {
        const pulse = track.bassPulse;
        if (pulse) {
          if (pulse.includes(beat)) {
            const octShift = (isBossTrack && beat % 2 === 1) ? 12 : 0;
            this._playBgmNote(m2f(ch.bass + octShift), stepSec * 0.88, track.bassWave || 'sawtooth', track.bassVol || 0.036, 0.01);
          }
        } else if (beat === 0 || beat === 4) {
          const bMidi = beat === 4 ? ch.bass + 7 : ch.bass;
          this._playBgmNote(m2f(bMidi), stepSec * 3.6, track.bassWave || 'sine', track.bassVol || 0.032, 0.08);
        }
      }

      // 3. Arpejo caracteristico do bioma
      const arpMidi = ch.arp && ch.arp[beat];
      if (arpMidi !== null && arpMidi !== undefined) {
        const arpDur = track.arpStaccato ? stepSec * 0.62 : stepSec * 1.65;
        this._playBgmNote(m2f(arpMidi), arpDur, track.arpWave || 'triangle', track.arpVol || 0.028, 0.014);
      }

      // 4. Melodia tematica (varia oitava/frase na segunda volta para nao ficar repetitiva)
      const melMidi = ch.mel && ch.mel[beat];
      if (melMidi !== null && melMidi !== undefined) {
        if (isBossTrack) {
          const shift = phrase === 1 && beat >= 4 ? 12 : 0;
          this._playBgmNote(m2f(melMidi + shift), stepSec * 1.75, track.melWave || 'sawtooth', track.melVol || 0.030, 0.015);
        } else if (phrase === 0 || beat % 4 === 0) {
          const shift = phrase === 1 ? -12 : 0;
          this._playBgmNote(m2f(melMidi + shift), stepSec * 2.4, track.melWave || 'sine', track.melVol || 0.025, 0.06);
        }
      }

      // 5. Percussao procedural (tambores, tique-taque, bigorna, gotas ou bateria de chefe)
      if (track.perc && track.perc[beat]) {
        this._playBgmPerc(track.perc[beat]);
      }

      this.bgmStep += 1;
    };

    tick();
    this.bgmTimer = setInterval(tick, track.stepMs);
  }

  stopMusic() {
    this.bgmRunning = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.ctx && this.bgmGain) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }
  }

  setBackgroundPaused(paused) {
    if (!this.ctx) return;
    if (paused) {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.ctx.suspend().catch(() => {});
    } else if (this.enabled) {
      this.ctx.resume().catch(() => {});
      if (this.bgmRunning && this.musicEnabled && !this.bgmTimer) {
        this.bgmRunning = false;
        this.startMusic();
      }
    }
  }

  _buildNoise() {
    if (!this.ctx) return;
    const len = this.ctx.sampleRate * 0.5;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    this._savePrefs();
    if (this.enabled && this.musicEnabled) {
      this.init();
      this.startMusic();
    } else {
      this.stopMusic();
    }
    return this.enabled;
  }

  setMusicEnabled(val) {
    this.musicEnabled = Boolean(val);
    this._savePrefs();
    if (this.enabled && this.musicEnabled) {
      this.init();
      this.startMusic();
    } else {
      this.stopMusic();
    }
    return this.musicEnabled;
  }

  setSfxEnabled(val) {
    this.sfxEnabled = Boolean(val);
    this._savePrefs();
    return this.sfxEnabled;
  }

  toggle() {
    return this.setEnabled(!this.enabled);
  }

  playTone(freq, duration = 0.08, type = 'square', volume = 0.11, slideTo = null, delay = 0) {
    if (!this.enabled || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(25, freq), now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playNoise(duration = 0.12, volume = 0.12, filterFreq = 1200, filterType = 'bandpass', delay = 0) {
    if (!this.enabled || !this.sfxEnabled) return;
    this.init();
    if (!this.ctx || !this.noiseBuffer || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + duration);
  }

  // Navegacao e UI
  step() { this.playTone(125, 0.045, 'triangle', 0.08, 80); }
  click() { this.playTone(540, 0.035, 'square', 0.06, 680); }
  equip() {
    this.playTone(420, 0.06, 'square', 0.09, 560, 0);
    this.playTone(680, 0.1, 'triangle', 0.11, 880, 0.06);
  }
  upgrade() {
    this.playTone(330, 0.07, 'sawtooth', 0.09, 440, 0);
    this.playNoise(0.06, 0.08, 2400, 'highpass', 0.05);
    this.playTone(660, 0.12, 'square', 0.1, 990, 0.1);
  }
  portal() {
    [260, 390, 520, 780].forEach((f, i) => this.playTone(f, 0.16, 'sine', 0.1, f * 1.25, i * 0.07));
  }

  // Ataques fisicos
  hit() { this.slash(); }
  slash() {
    this.playNoise(0.08, 0.13, 1800, 'highpass', 0);
    this.playTone(230, 0.08, 'sawtooth', 0.12, 75, 0.02);
  }
  heavySlash() {
    this.playNoise(0.14, 0.18, 900, 'lowpass', 0);
    this.playTone(170, 0.16, 'sawtooth', 0.16, 48, 0);
    this.playTone(320, 0.09, 'square', 0.1, 110, 0.04);
  }
  pierce() {
    this.playNoise(0.09, 0.14, 2800, 'bandpass', 0);
    this.playTone(520, 0.1, 'sawtooth', 0.12, 160, 0);
  }
  multiHit(hits = 2) {
    for (let i = 0; i < hits; i++) {
      this.playNoise(0.06, 0.11, 2100 + i * 300, 'highpass', i * 0.09);
      this.playTone(260 + i * 50, 0.06, 'square', 0.1, 110, i * 0.09);
    }
  }
  crit() {
    this.playNoise(0.12, 0.17, 2200, 'bandpass', 0);
    this.playTone(440, 0.07, 'square', 0.14, 880, 0);
    this.playTone(880, 0.14, 'sawtooth', 0.14, 220, 0.06);
  }

  // Magias e Elementos
  magic() {
    this.playTone(460, 0.12, 'sine', 0.11, 860, 0);
    this.playTone(690, 0.12, 'triangle', 0.09, 1020, 0.05);
  }
  fire() {
    this.playNoise(0.24, 0.19, 650, 'lowpass', 0);
    this.playTone(180, 0.2, 'sawtooth', 0.11, 60, 0.02);
  }
  lightning() {
    this.playNoise(0.14, 0.18, 3400, 'highpass', 0);
    this.playTone(980, 0.05, 'sawtooth', 0.13, 320, 0);
    this.playTone(1240, 0.07, 'square', 0.12, 220, 0.05);
  }
  ice() {
    this.playTone(920, 0.07, 'triangle', 0.11, 1480, 0);
    this.playTone(1320, 0.1, 'sine', 0.1, 620, 0.05);
    this.playNoise(0.09, 0.09, 4000, 'highpass', 0.06);
  }
  earth() {
    this.playNoise(0.22, 0.2, 320, 'lowpass', 0);
    this.playTone(95, 0.22, 'sawtooth', 0.16, 38, 0);
  }
  poison() {
    this.playTone(300, 0.08, 'sine', 0.1, 460, 0);
    this.playTone(420, 0.09, 'sine', 0.1, 210, 0.07);
    this.playTone(280, 0.09, 'triangle', 0.09, 500, 0.13);
  }
  holy() {
    [523, 659, 784, 1046].forEach((f, i) => this.playTone(f, 0.18, 'triangle', 0.1, f * 1.02, i * 0.05));
  }
  summon() {
    [220, 330, 440, 660].forEach((f, i) => this.playTone(f, 0.14, 'sawtooth', 0.08, f * 1.15, i * 0.06));
  }
  ultimate() {
    this.playNoise(0.28, 0.2, 800, 'bandpass', 0);
    [220, 330, 440, 660, 880].forEach((f, i) => this.playTone(f, 0.18, 'sawtooth', 0.12, f * 0.85, i * 0.055));
  }

  // Defesa, Esquiva, Buffs, Status e Eventos
  shield() {
    this.playTone(320, 0.08, 'triangle', 0.12, 480, 0);
    this.playTone(620, 0.12, 'sine', 0.1, 520, 0.05);
  }
  buffFury() {
    this.playTone(150, 0.16, 'sawtooth', 0.13, 380, 0);
    this.playTone(240, 0.16, 'square', 0.1, 520, 0.08);
  }
  dodge() {
    this.playNoise(0.08, 0.1, 2600, 'highpass', 0);
    this.playTone(420, 0.08, 'sine', 0.09, 780, 0);
  }
  illusion() {
    this.playTone(680, 0.09, 'sine', 0.1, 1120, 0);
    this.playTone(940, 0.11, 'triangle', 0.09, 480, 0.06);
  }
  stun() {
    this.playTone(540, 0.07, 'square', 0.11, 320, 0);
    this.playTone(380, 0.09, 'square', 0.1, 260, 0.08);
  }
  dotTick() {
    this.playTone(210, 0.07, 'triangle', 0.09, 130, 0);
  }
  hurt() {
    this.playNoise(0.11, 0.15, 700, 'lowpass', 0);
    this.playTone(150, 0.15, 'sawtooth', 0.15, 52, 0);
  }
  heal() {
    this.playTone(392, 0.09, 'triangle', 0.12, 523, 0);
    this.playTone(523, 0.14, 'triangle', 0.12, 784, 0.08);
  }
  mana() {
    this.playTone(520, 0.09, 'sine', 0.11, 780, 0);
    this.playTone(780, 0.12, 'sine', 0.1, 1040, 0.07);
  }
  treasure() {
    [523, 659, 784, 1046].forEach((n, i) => this.playTone(n, 0.11, 'square', 0.1, null, i * 0.065));
  }
  trapSpring() {
    this.playNoise(0.14, 0.18, 1600, 'bandpass', 0);
    this.playTone(310, 0.12, 'sawtooth', 0.14, 90, 0);
  }
  levelUp() {
    [440, 554, 659, 880, 1108].forEach((n, i) => this.playTone(n, 0.13, 'square', 0.11, null, i * 0.075));
  }
  bossRoar() {
    this.playNoise(0.28, 0.18, 420, 'lowpass', 0);
    this.playTone(115, 0.34, 'sawtooth', 0.17, 42, 0);
    this.playTone(86, 0.26, 'square', 0.13, 36, 0.12);
  }
  defeat() {
    [330, 294, 247, 196, 146].forEach((n, i) => this.playTone(n, 0.18, 'sawtooth', 0.12, null, i * 0.13));
  }
}

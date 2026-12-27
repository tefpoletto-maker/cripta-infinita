// Motor sonoro procedural 8-bit/16-bit (Web Audio API) com efeitos exclusivos
// para cada tipo de golpe, magia, esquiva, status, equipamento e evento.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noiseBuffer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this._buildNoise();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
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

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(freq, duration = 0.08, type = 'square', volume = 0.11, slideTo = null, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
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
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.noiseBuffer) return;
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

// Motor sonoro procedural 8-bit/16-bit (Web Audio API) com efeitos exclusivos
// para cada tipo de golpe, magia, esquiva, status, equipamento e evento.

const AUDIO_PREF_KEY = 'cripta_infinita_audio_v1';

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
    this.bgmFilter.Q.setValueAtTime(0.6, this.ctx.currentTime);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(this.enabled ? 0.52 : 0.0001, this.ctx.currentTime);

    this.bgmFilter.connect(this.bgmGain);
    this.bgmGain.connect(this.ctx.destination);
  }

  _playBgmNote(freq, duration, type = 'triangle', volume = 0.04, attack = 0.03) {
    if (!this.ctx || !this.bgmFilter || !this.enabled || !this.musicEnabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(this.bgmFilter);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  startMusic() {
    if (!this.enabled || !this.musicEnabled) return;
    if (!this.ctx) return;
    this._setupBgmBus();
    if (this.bgmRunning) return;
    this.bgmRunning = true;

    const now = this.ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setTargetAtTime(0.52, now, 0.25);

    // Progressao medieval tranquila em Re Dorico / Menor (Dm9 -> Bbmaj7 -> Csus2 -> Am7)
    const chords = [
      { pad: [146.83, 220.00, 329.63], arp: [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 329.63, 440.00], mel: [587.33, null, null, 659.25, 587.33, null, 523.25, null] },
      { pad: [116.54, 174.61, 293.66], arp: [233.08, 293.66, 349.23, 440.00, 349.23, 293.66, 349.23, 440.00], mel: [523.25, null, 440.00, null, 587.33, null, null, null] },
      { pad: [130.81, 196.00, 293.66], arp: [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 392.00], mel: [659.25, null, 587.33, null, 523.25, null, 392.00, null] },
      { pad: [110.00, 164.81, 261.63], arp: [220.00, 261.63, 329.63, 392.00, 329.63, 261.63, 329.63, 440.00], mel: [440.00, null, null, 523.25, 440.00, null, 329.63, null] },
    ];

    const tick = () => {
      if (!this.bgmRunning || !this.enabled || !this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const bar = Math.floor(this.bgmStep / 8) % chords.length;
      const phrase = Math.floor(this.bgmStep / 32) % 2;
      const beat = this.bgmStep % 8;
      const ch = chords[bar];

      // Pad quente e suave no inicio de cada compasso
      if (beat === 0) {
        ch.pad.forEach((f, idx) => {
          this._playBgmNote(f, 4.4, idx === 0 ? 'sine' : 'triangle', idx === 0 ? 0.042 : 0.022, 0.55);
        });
      }

      // Arpejo tranquilo de alaúde/harpa
      const arpFreq = ch.arp[beat];
      if (arpFreq) {
        this._playBgmNote(arpFreq, 0.95, 'triangle', 0.032, 0.02);
      }

      // Melodia suave de flauta/sineta (alterna entre frases para nao cansar)
      const melFreq = ch.mel[beat];
      if (melFreq && (phrase === 0 || beat % 4 === 0)) {
        const noteF = phrase === 1 ? melFreq * 0.5 : melFreq;
        this._playBgmNote(noteF, 1.45, 'sine', 0.026, 0.08);
      }

      this.bgmStep += 1;
    };

    tick();
    this.bgmTimer = setInterval(tick, 540);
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

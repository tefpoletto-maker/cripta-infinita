// Motor de VFX Pixel Art, Particulas, Trauma Camera Shake e Hit Stop
// Garante que TODO ataque, magia, esquiva, cura, status e evento tenha animacao propria.

export class VfxEngine {
  constructor() {
    this.effects = [];
    this.particles = [];
    this.floaters = [];
    this.trauma = 0;      // 0..1 -> shake proporcional a trauma^2
    this.hitStop = 0;     // frames congelados em criticos/ultimates
    this.flashColor = null;
    this.flashAlpha = 0;
    this._timers = new Set();
  }

  clear() {
    this._timers.forEach((id) => clearTimeout(id));
    this._timers.clear();
    this.effects = [];
    this.particles = [];
    this.floaters = [];
    this.trauma = 0;
    this.hitStop = 0;
    this.flashAlpha = 0;
  }

  addTrauma(amount) {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  addHitStop(frames) {
    this.hitStop = Math.max(this.hitStop, frames);
  }

  flash(color, alpha = 0.45) {
    this.flashColor = color;
    this.flashAlpha = alpha;
  }

  addFloater(text, color, x, y, big = false) {
    this.floaters.push({
      text,
      color,
      x: x + (Math.random() * 18 - 9),
      y,
      vy: big ? -1.4 : -1.0,
      life: big ? 54 : 44,
      maxLife: big ? 54 : 44,
      big,
    });
  }

  spawnParticles(x, y, color, count = 12, speed = 3.2, gravity = 0.08, size = 4) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.85) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - (gravity > 0 ? 1.2 : 0),
        gravity,
        color,
        size: size + (Math.random() > 0.6 ? 2 : 0),
        life: 18 + Math.floor(Math.random() * 16),
        maxLife: 34,
      });
    }
  }

  // Dispara multiplos rasgos sequenciais e cruzados na tela para ataques duplos/triplos
  spawnMultiHit(sx, sy, tx, ty, hits = 2) {
    const count = Math.max(2, Math.min(4, hits));
    for (let i = 0; i < count; i++) {
      const tid = setTimeout(() => {
        this._timers.delete(tid);
        const ox = (i - (count - 1) / 2) * 14;
        const oy = (i % 2 === 0 ? -9 : 9);
        this.effects.push({
          kind: 'slash_arc',
          sx, sy,
          tx: tx + ox,
          ty: ty + oy,
          angleIdx: i,
          t: 0,
          maxLife: 18,
        });
        this.spawnParticles(tx + ox, ty + oy, i % 2 === 0 ? '#fff5a8' : '#ff6b7a', 11, 4.2, 0.05, 3);
        this.addTrauma(0.24);
      }, i * 105);
      this._timers.add(tid);
    }
  }

  // Dispara uma animacao dedicada de golpe/magia/buff entre origem (sx, sy) e alvo (tx, ty)
  spawnEffect(kind, sx, sy, tx, ty) {
    if (kind === 'multi_slash') {
      this.spawnMultiHit(sx, sy, tx, ty, 2);
      return;
    }
    const durMap = {
      slash: 18,
      multi_slash: 26,
      pierce_blood: 22,
      holy: 30,
      fire: 28,
      lightning: 22,
      ice: 26,
      earth: 28,
      poison: 26,
      shadow_combo: 26,
      prismatic: 30,
      shield: 26,
      heal: 28,
      mana: 26,
      fury: 28,
      summon: 30,
      dodge_trail: 20,
      boss_blast: 30,
      trap_spikes: 24,
      coin_burst: 26,
    };
    const maxLife = durMap[kind] || 22;
    this.effects.push({ kind, sx, sy, tx, ty, t: 0, maxLife });

    // Particulas imediatas / explosao tematica
    if (kind === 'slash') this.spawnParticles(tx, ty, '#ffffff', 10, 3.4, 0.04, 3);
    else if (kind === 'multi_slash') this.spawnParticles(tx, ty, '#f7d547', 16, 4.0, 0.05, 3);
    else if (kind === 'pierce_blood') this.spawnParticles(tx, ty, '#ff2e4c', 18, 3.8, 0.14, 4);
    else if (kind === 'holy') { this.spawnParticles(tx, ty, '#fff5a8', 20, 3.2, -0.05, 4); this.flash('#fff5a8', 0.32); }
    else if (kind === 'fire') { this.spawnParticles(tx, ty, '#f08c2e', 20, 3.8, -0.04, 5); this.spawnParticles(tx, ty, '#f7d547', 10, 2.5, -0.06, 3); }
    else if (kind === 'lightning') { this.spawnParticles(tx, ty, '#4fd1e8', 18, 4.6, 0, 3); this.flash('#c4f7ff', 0.35); }
    else if (kind === 'ice') this.spawnParticles(tx, ty, '#99f3ff', 18, 3.4, 0.09, 4);
    else if (kind === 'earth') this.spawnParticles(tx, ty + 20, '#8c6b4d', 20, 4.0, 0.2, 5);
    else if (kind === 'poison') this.spawnParticles(tx, ty, '#59ff7d', 18, 2.6, -0.07, 4);
    else if (kind === 'shadow_combo') { this.spawnParticles(tx, ty, '#9c4ce8', 22, 4.2, 0, 4); this.flash('#522285', 0.28); }
    else if (kind === 'prismatic') {
      this.spawnParticles(tx, ty, '#f08c2e', 10, 4.0, 0, 4);
      this.spawnParticles(tx, ty, '#4fd1e8', 10, 4.0, 0, 4);
      this.spawnParticles(tx, ty, '#e84c88', 10, 4.0, 0, 4);
      this.flash('#ffffff', 0.3);
    } else if (kind === 'shield') this.spawnParticles(tx, ty, '#4fd1e8', 14, 2.4, -0.04, 3);
    else if (kind === 'heal') this.spawnParticles(tx, ty, '#47b865', 16, 2.2, -0.09, 4);
    else if (kind === 'mana') this.spawnParticles(tx, ty, '#59a6ff', 16, 2.4, -0.08, 4);
    else if (kind === 'fury') this.spawnParticles(tx, ty, '#ff3b52', 18, 2.8, -0.1, 4);
    else if (kind === 'summon') { this.spawnParticles(tx, ty, '#4fd1e8', 22, 3.4, -0.06, 4); this.flash('#4fd1e8', 0.25); }
    else if (kind === 'dodge_trail') this.spawnParticles(tx, ty, '#c9b3ff', 12, 2.6, 0, 3);
    else if (kind === 'boss_blast') { this.spawnParticles(tx, ty, '#ff2e63', 26, 4.8, 0.05, 5); this.flash('#ff2e63', 0.35); }
    else if (kind === 'trap_spikes') this.spawnParticles(tx, ty, '#cfd8e8', 16, 3.6, 0.16, 4);
    else if (kind === 'coin_burst') this.spawnParticles(tx, ty, '#f7d547', 20, 3.6, 0.12, 4);
  }

  getShakeOffset() {
    if (this.trauma <= 0.01) return { x: 0, y: 0 };
    const mag = this.trauma * this.trauma * 14;
    return {
      x: Math.round((Math.random() * 2 - 1) * mag),
      y: Math.round((Math.random() * 2 - 1) * mag),
    };
  }

  update() {
    if (this.hitStop > 0) {
      this.hitStop -= 1;
      return false; // congela animacoes principais durante hit stop
    }
    this.trauma = Math.max(0, this.trauma - 0.045);
    if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - 0.045);

    this.effects.forEach((ef) => { ef.t += 1; });
    this.effects = this.effects.filter((ef) => ef.t < ef.maxLife);

    this.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life -= 1;
    });
    this.particles = this.particles.filter((p) => p.life > 0);

    this.floaters.forEach((f) => {
      f.y += f.vy;
      f.vy *= 0.96;
      f.life -= 1;
    });
    this.floaters = this.floaters.filter((f) => f.life > 0);
    return true;
  }

  draw(ctx, W, H) {
    // 1. Efeitos principais pixel art
    this.effects.forEach((ef) => {
      const p = ef.t / ef.maxLife;
      const { sx, sy, tx, ty, kind } = ef;
      ctx.save();

      if (kind === 'slash') {
        ctx.strokeStyle = p < 0.4 ? '#ffffff' : '#cfd8e8';
        ctx.lineWidth = Math.max(2, Math.round(7 * (1 - p)));
        ctx.beginPath();
        ctx.moveTo(tx - 38, ty - 34);
        ctx.quadraticCurveTo(tx + 8, ty - 14, tx + 38, ty + 34);
        ctx.stroke();
      } else if (kind === 'slash_arc') {
        const idx = ef.angleIdx || 0;
        const sweep = Math.min(1, p * 1.55);
        const dirs = [
          [-48, -36, 48, 36],
          [48, -36, -48, 36],
          [-52, 4, 52, -4],
          [0, -48, 0, 48],
        ];
        const [x0, y0, x1, y1] = dirs[idx % dirs.length];
        const cx = tx + x0 + (x1 - x0) * sweep;
        const cy = ty + y0 + (y1 - y0) * sweep;
        const alpha = Math.max(0, 1 - p * 0.85);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = idx % 2 === 0 ? '#fff5a8' : '#ff6b7a';
        ctx.lineWidth = Math.max(2, Math.round(9 * (1 - p * 0.55)));
        ctx.beginPath();
        ctx.moveTo(tx + x0, ty + y0);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, Math.round(3.5 * (1 - p * 0.6)));
        ctx.beginPath();
        ctx.moveTo(tx + x0 * 0.72, ty + y0 * 0.72);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (kind === 'multi_slash') {
        ctx.strokeStyle = '#fff5a8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tx - 36, ty - 30); ctx.lineTo(tx + 36, ty + 30);
        ctx.stroke();
        if (p > 0.25) {
          ctx.strokeStyle = '#ff6b7a';
          ctx.beginPath();
          ctx.moveTo(tx + 36, ty - 30); ctx.lineTo(tx - 36, ty + 30);
          ctx.stroke();
        }
      } else if (kind === 'pierce_blood') {
        const cx = sx + (tx - sx) * Math.min(1, p * 1.6);
        const cy = sy + (ty - sy) * Math.min(1, p * 1.6);
        ctx.strokeStyle = '#ff2e4c';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(sx, sy); ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - 6, ty - 6, 12, 12);
      } else if (kind === 'holy') {
        const bw = Math.round(54 * Math.sin(p * Math.PI));
        ctx.fillStyle = 'rgba(255, 245, 168, 0.72)';
        ctx.fillRect(tx - bw / 2, 0, bw, ty + 36);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - bw / 4, 0, bw / 2, ty + 36);
      } else if (kind === 'fire') {
        if (p < 0.5) {
          const k = p * 2;
          const fx = sx + (tx - sx) * k;
          const fy = sy + (ty - sy) * k - Math.sin(k * Math.PI) * 32;
          ctx.fillStyle = '#d93848'; ctx.fillRect(fx - 14, fy - 14, 28, 28);
          ctx.fillStyle = '#f08c2e'; ctx.fillRect(fx - 10, fy - 10, 20, 20);
          ctx.fillStyle = '#fff5a8'; ctx.fillRect(fx - 5, fy - 5, 10, 10);
        } else {
          const r = 18 + (p - 0.5) * 90;
          ctx.fillStyle = 'rgba(240, 140, 46, 0.75)';
          ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255, 245, 168, 0.85)';
          ctx.beginPath(); ctx.arc(tx, ty, r * 0.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (kind === 'lightning') {
        ctx.strokeStyle = p < 0.5 ? '#ffffff' : '#4fd1e8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(tx - 12, 0);
        ctx.lineTo(tx + 16, ty * 0.35);
        ctx.lineTo(tx - 14, ty * 0.65);
        ctx.lineTo(tx + 6, ty + 16);
        ctx.stroke();
      } else if (kind === 'ice') {
        const k = Math.min(1, p * 1.6);
        const ix = sx + (tx - sx) * k;
        const iy = sy + (ty - sy) * k;
        ctx.fillStyle = '#4fd1e8';
        ctx.fillRect(ix - 14, iy - 6, 28, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ix - 8, iy - 3, 16, 6);
        if (p > 0.5) {
          ctx.strokeStyle = '#99f3ff';
          ctx.lineWidth = 4;
          ctx.strokeRect(tx - 26, ty - 26, 52, 52);
        }
      } else if (kind === 'earth') {
        const h = Math.round(58 * Math.sin(p * Math.PI));
        ctx.fillStyle = '#6e5239';
        ctx.fillRect(tx - 32, ty + 32 - h, 18, h);
        ctx.fillRect(tx - 8, ty + 36 - h * 1.2, 20, h * 1.2);
        ctx.fillRect(tx + 16, ty + 32 - h * 0.9, 16, h * 0.9);
      } else if (kind === 'poison') {
        const r = 14 + p * 44;
        ctx.fillStyle = `rgba(71, 184, 101, ${0.7 * (1 - p)})`;
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#b5ffc7';
        ctx.fillRect(tx - 14, ty - p * 34, 8, 8);
        ctx.fillRect(tx + 10, ty - p * 26, 6, 6);
      } else if (kind === 'shadow_combo') {
        ctx.strokeStyle = '#c48aff';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(tx - 44, ty); ctx.lineTo(tx + 44, ty);
        ctx.moveTo(tx, ty - 44); ctx.lineTo(tx, ty + 44);
        ctx.stroke();
        ctx.strokeStyle = '#ff2e63';
        ctx.lineWidth = 4;
        ctx.strokeRect(tx - 24 * p, ty - 24 * p, 48 * p, 48 * p);
      } else if (kind === 'prismatic') {
        ['#f08c2e', '#4fd1e8', '#e84c88'].forEach((col, i) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(tx, ty, 16 + i * 12 + p * 26, 0, Math.PI * 2);
          ctx.stroke();
        });
      } else if (kind === 'shield') {
        ctx.strokeStyle = '#4fd1e8';
        ctx.lineWidth = 5;
        ctx.globalAlpha = 1 - p * 0.7;
        ctx.beginPath(); ctx.arc(tx, ty, 24 + p * 28, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(79, 209, 232, 0.22)';
        ctx.fill();
      } else if (kind === 'heal') {
        ctx.fillStyle = '#47b865';
        const lift = p * 38;
        [-22, 0, 22].forEach((ox, i) => {
          const oy = lift + i * 8;
          ctx.fillRect(tx + ox - 2, ty + 14 - oy, 4, 12);
          ctx.fillRect(tx + ox - 6, ty + 18 - oy, 12, 4);
        });
      } else if (kind === 'mana') {
        ctx.strokeStyle = '#59a6ff';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(tx, ty, 44 * (1 - p) + 8, 0, Math.PI * 2); ctx.stroke();
      } else if (kind === 'fury') {
        ctx.strokeStyle = '#ff3b52';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(tx, ty, 22 + p * 34, 0, Math.PI * 2); ctx.stroke();
      } else if (kind === 'summon') {
        ctx.strokeStyle = '#f7d547';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(tx, ty + 24, 34 * (1 - p * 0.2), 12, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(79, 209, 232, ${0.65 * (1 - p)})`;
        ctx.fillRect(tx - 16, ty - 50, 32, 76);
      } else if (kind === 'boss_blast') {
        const r = 20 + p * 66;
        ctx.fillStyle = `rgba(255, 46, 99, ${0.65 * (1 - p)})`;
        ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'trap_spikes') {
        const h = Math.round(44 * Math.sin(p * Math.PI));
        ctx.fillStyle = '#cfd8e8';
        [-24, -8, 8, 24].forEach((ox) => ctx.fillRect(tx + ox - 3, ty + 28 - h, 6, h));
      }
      ctx.restore();
    });

    // 2. Particulas pixel art
    this.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });
    ctx.globalAlpha = 1;

    // 3. Flash de tela em impactos fortes
    if (this.flashAlpha > 0.01 && this.flashColor) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    // 4. Numeros flutuantes com escala elastica (Scale Punch)
    this.floaters.forEach((f) => {
      const progress = 1 - f.life / f.maxLife;
      const scale = progress < 0.18 ? (1.45 - progress * 2.2) : 1.0;
      ctx.save();
      ctx.translate(Math.round(f.x), Math.round(f.y));
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.min(1, (f.life / f.maxLife) * 1.4);
      ctx.font = f.big ? 'bold 21px monospace' : 'bold 17px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#120e1a';
      ctx.fillText(f.text, 2, 2);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  }
}

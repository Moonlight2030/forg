/* castle.js — moon castle, landing and crash landing for AIR CLAYS CASTLE */
import { TAU, clamp, mixHex } from './frog.js';

export function createCastle(core) {
  const { tools, tier, rng, noise } = core;
  const { clayOval, clayRoundRect, clayPath } = tools;

  const STONE = '#E8CFA8';
  const STONE_DARK = '#C4A07A';
  const ROOF = '#C45A5A';
  const ROOF_DEEP = '#8A3038';
  const WINDOW = '#FFE27A';

  function drawNightSky(g, w, h, clock, opts) {
    const o = opts || {};
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0B1A3A');
    bg.addColorStop(0.45, '#1A2A58');
    bg.addColorStop(0.75, '#3A2A58');
    bg.addColorStop(1, '#4A3A48');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    if (tier.aurora > 0.2) {
      g.save();
      g.globalAlpha = 0.18 * tier.aurora;
      const ag = g.createLinearGradient(0, h * 0.15, w, h * 0.5);
      ag.addColorStop(0, 'rgba(80,180,160,0)');
      ag.addColorStop(0.4, 'rgba(80,200,170,1)');
      ag.addColorStop(1, 'rgba(80,180,160,0)');
      g.fillStyle = ag;
      g.beginPath();
      g.moveTo(0, h * 0.2);
      g.quadraticCurveTo(w * 0.4, h * 0.08 + Math.sin(clock * 0.4) * 10, w, h * 0.28);
      g.lineTo(w, h * 0.45);
      g.quadraticCurveTo(w * 0.4, h * 0.3, 0, h * 0.4);
      g.fill();
      g.restore();
    }
    // stars
    g.save();
    for (let i = 0; i < 40; i++) {
      const sx = (hash(i, 1) * w);
      const sy = (hash(i, 2) * h * 0.62);
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(clock * (1.2 + hash(i, 3)) + i));
      g.globalAlpha = tw * 0.9 * (tier.sparkle * 0.5 + 0.5);
      g.fillStyle = '#fff8e0';
      g.beginPath();
      g.arc(sx, sy, 0.8 + hash(i, 4) * 1.6, 0, TAU);
      g.fill();
    }
    g.restore();
    if (o.moon !== false) {
      const mx = o.moonX ?? w * 0.62, my = o.moonY ?? h * 0.22, mr = o.moonR ?? Math.min(w, h) * 0.16;
      g.save();
      g.fillStyle = 'rgba(255,244,200,0.16)';
      g.beginPath(); g.arc(mx, my, mr * 1.8, 0, TAU); g.fill();
      clayOval(g, mx, my, mr, mr, '#F4E8C0', 0, 0.35);
      clayOval(g, mx + mr * 0.2, my - mr * 0.1, mr * 0.22, mr * 0.18, '#E8D4A0', 0, 0.05);
      clayOval(g, mx - mr * 0.28, my + mr * 0.2, mr * 0.14, mr * 0.12, '#E8D4A0', 0, 0.05);
      g.restore();
    }
  }

  function hash(i, k) {
    const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }

  function drawTower(g, x, y, w, h, roofH, lit) {
    clayRoundRect(g, x, y, w, h, 4, STONE, 0, 0.12);
    // merlons
    const n = Math.max(3, Math.round(w / 14));
    for (let i = 0; i < n; i++) {
      if (i % 2 === 0) clayRoundRect(g, x - w / 2 + (i + 0.5) * (w / n), y - h / 2 - 5, w / n * 0.8, 10, 1, STONE, 0, 0.08);
    }
    clayPath(g, c => {
      c.moveTo(0, -roofH);
      c.lineTo(w * 0.62, 6);
      c.lineTo(-w * 0.62, 6);
      c.closePath();
    }, x, y - h / 2 - 4, ROOF, w * 0.62, roofH, 0, 0.2);
    clayOval(g, x, y - h / 2 - roofH, 4, 4, '#E0A020', 0, 0.4);
    const glow = lit * (0.65 + 0.35 * Math.sin(core.clock * 3 + x));
    const win = mixHex(WINDOW, '#C47A20', 1 - glow);
    clayRoundRect(g, x, y - h * 0.08, w * 0.28, w * 0.34, 3, win, 0, 0.5 * glow);
    clayRoundRect(g, x, y + h * 0.22, w * 0.28, w * 0.34, 3, win, 0, 0.4 * glow);
  }

  function drawCastle(g, x, y, scale, clock) {
    const s = scale;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    // hill and fall
    clayPath(g, c => {
      c.moveTo(-180, 80);
      c.quadraticCurveTo(-40, 10, 40, 30);
      c.quadraticCurveTo(140, 50, 200, 90);
      c.lineTo(200, 140); c.lineTo(-180, 140); c.closePath();
    }, 0, 40, '#2F6A38', 200, 80, 0, 0.08);
    clayPath(g, c => {
      c.moveTo(-8, 0);
      c.lineTo(8, 0);
      c.lineTo(16, 90);
      c.lineTo(-16, 90);
      c.closePath();
    }, 70, 30, '#7EC8E0', 16, 50, 0, 0.25);
    // keep
    clayRoundRect(g, 0, 10, 120, 110, 6, STONE, 0, 0.1);
    clayRoundRect(g, 0, -40, 70, 36, 4, STONE_DARK, 0, 0.12);
    // gate
    clayPath(g, c => {
      c.moveTo(-16, 20);
      c.lineTo(-16, -8);
      c.quadraticCurveTo(0, -24, 16, -8);
      c.lineTo(16, 20);
      c.closePath();
    }, 0, 48, '#3A2A18', 16, 22, 0, 0.1);
    const lit = tier.lights;
    drawTower(g, -78, 8, 36, 100, 36, lit);
    drawTower(g, 78, 16, 32, 90, 32, lit);
    drawTower(g, -30, -36, 28, 70, 28, lit);
    drawTower(g, 36, -28, 26, 64, 26, lit);
    drawTower(g, 0, -62, 24, 54, 34, lit);
    // glow windows on keep
    if (lit) {
      for (let i = 0; i < 6; i++) {
        const wx = -30 + (i % 3) * 30, wy = -6 + Math.floor(i / 3) * 28;
        const tw = 0.7 + 0.3 * Math.sin(clock * 2.5 + i);
        clayRoundRect(g, wx, wy, 10, 14, 2, mixHex(WINDOW, '#C47A20', 1 - tw), 0, 0.45);
      }
    }
    g.restore();
  }

  function drawHills(g, w, h) {
    clayPath(g, c => {
      c.moveTo(0, 40);
      c.quadraticCurveTo(w * 0.3, -30, w * 0.6, 10);
      c.quadraticCurveTo(w * 0.8, 30, w, 0);
      c.lineTo(w, 80); c.lineTo(0, 80); c.closePath();
    }, 0, h * 0.78, '#24522C', w, 80, 0, 0.05);
    clayPath(g, c => {
      c.moveTo(0, 30);
      c.quadraticCurveTo(w * 0.4, -10, w, 40);
      c.lineTo(w, 90); c.lineTo(0, 90); c.closePath();
    }, 0, h * 0.88, '#2F6A38', w, 70, 0, 0.06);
  }

  function drawLandingGround(g, w, h) {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#8BB8D0');
    bg.addColorStop(0.45, '#C8D8C0');
    bg.addColorStop(1, '#6AA05A');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    clayPath(g, c => {
      c.moveTo(0, 20);
      c.quadraticCurveTo(w * 0.4, -8, w, 16);
      c.lineTo(w, 80); c.lineTo(0, 80); c.closePath();
    }, 0, h * 0.72, '#7A6A58', w, 50, 0, 0.05);
    // flowers
    for (let i = 0; i < 8; i++) {
      const fx = w * (0.08 + (i * 0.11) % 0.9), fy = h * (0.78 + hash(i, 8) * 0.14);
      clayOval(g, fx, fy, 5, 4, i % 2 ? '#D86AA0' : '#E0A020', 0, 0.3);
    }
  }

  function drawCrashGround(g, w, h) {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#B8C8A8');
    bg.addColorStop(1, '#5A9A48');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 0.12;
    g.drawImage(noise, 0, 0, w, h);
    g.globalAlpha = 1;
    for (let i = 0; i < 12; i++) {
      clayOval(g, w * hash(i, 9), h * (0.55 + hash(i, 10) * 0.4), 4 + hash(i, 11) * 6, 3, i % 3 ? '#D86AA0' : '#E8D080', 0, 0.25);
    }
  }

  function drawSpray(g, x, y, clock) {
    for (let i = 0; i < 10; i++) {
      const a = -1.2 + i * 0.25;
      const len = 16 + (i % 3) * 8 + Math.sin(clock * 10 + i) * 4;
      g.strokeStyle = 'rgba(180,220,230,0.7)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y - len * 0.4, x + Math.cos(a) * len, y - len * 0.15);
      g.stroke();
    }
  }

  return {
    drawNightSky, drawCastle, drawHills, drawLandingGround, drawCrashGround, drawSpray, STONE, ROOF
  };
}

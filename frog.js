/* frog.js — clay generator and core for FORG / $mani #1 */
export const ART_W = 1600;
export const ART_H = 1000;
export const TAU = Math.PI * 2;

export function hash32(str) {
  let h = 2166136261;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }

export function hexToRgb(h) {
  h = h.replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

export function rgbStr(r, g, b, a) {
  return a == null
    ? 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')'
    : 'rgba(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ',' + a + ')';
}

export function shade(hex, k) {
  const [r, g, b] = hexToRgb(hex);
  return rgbStr(clamp(r * k, 0, 255), clamp(g * k, 0, 255), clamp(b * k, 0, 255));
}

export function mixHex(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b);
  return rgbStr(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t));
}

export function hueShift(hex, deg) {
  const [r, g, b] = hexToRgb(hex);
  const m = Math.min(r, g, b) / 255, M = Math.max(r, g, b) / 255;
  const d = M - m;
  let h = 0, s = M === 0 ? 0 : d / M, l = (M + m) / 2;
  if (d) {
    const rr = r / 255, gg = g / 255, bb = b / 255;
    h = M === rr ? ((gg - bb) / d) % 6 : M === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
    h *= 60;
  }
  h = (h + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m2 = l - c / 2;
  let R = 0, G = 0, B = 0;
  if (h < 60) { R = c; G = x; }
  else if (h < 120) { R = x; G = c; }
  else if (h < 180) { G = c; B = x; }
  else if (h < 240) { G = x; B = c; }
  else if (h < 300) { R = x; B = c; }
  else { R = c; B = x; }
  return rgbStr((R + m2) * 255, (G + m2) * 255, (B + m2) * 255);
}

export function shadeColor(color, k) {
  if (color[0] === '#') return shade(color, k);
  const m = color.match(/[\d.]+/g);
  if (!m) return color;
  return rgbStr(clamp(+m[0] * k, 0, 255), clamp(+m[1] * k, 0, 255), clamp(+m[2] * k, 0, 255), m[3] != null ? +m[3] : undefined);
}

const ALIAS = {
  epic: 'gold',
  easter: 'legendary',
  legen: 'legendary',
  common: 'common',
  rare: 'rare',
  gold: 'gold',
  legendary: 'legendary'
};

export const TIERS = {
  common: {
    label: 'Common', sub: 'Workshop Flight',
    gold: 0, lights: 0.6, sparkle: 0.2, aurora: 0.15, cameo: 0, shine: 1, kick: 1
  },
  rare: {
    label: 'Rare', sub: 'Night Flight',
    gold: 0, lights: 1, sparkle: 0.55, aurora: 0.45, cameo: 0, shine: 1.1, kick: 1.15
  },
  gold: {
    label: 'Gold', sub: 'Golden Fittings',
    gold: 1, lights: 1, sparkle: 1, aurora: 0.75, cameo: 0, shine: 1.25, kick: 1.25
  },
  legendary: {
    label: 'Legendary', sub: 'Easter Egg',
    gold: 1, lights: 1, sparkle: 1, aurora: 1, cameo: 1, shine: 1.35, kick: 1.35
  }
};

export function rollTrait(r) {
  if (r < 0.01) return 'legendary';
  if (r < 0.08) return 'gold';
  if (r < 0.30) return 'rare';
  return 'common';
}

export function readTrait(search) {
  const params = new URLSearchParams(search);
  const rawSeed = params.get('seed') ?? '20261201';
  const seedVal = hash32(rawSeed);
  const roll = (seedVal % 10000) / 10000;
  const traitParam = (params.get('trait') || '').toLowerCase();
  const hasTrait = traitParam in ALIAS;
  const trait = hasTrait ? ALIAS[traitParam] : (params.has('seed') ? rollTrait(roll) : 'rare');
  return { params, rawSeed, seedVal, trait, capture: params.has('capture') };
}

export function makeNoise(seedVal) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  const im = g.createImageData(256, 256);
  const r = mulberry(seedVal ^ 0xC1A4);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const i = (y * 256 + x) * 4;
      const swirl = Math.sin((x - 128) * 0.11 + Math.sin((y - 128) * 0.08) * 3) * 18;
      const n = 128 + (r() - 0.5) * 90 + swirl;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = clamp(n, 0, 255);
      im.data[i + 3] = 48;
    }
  }
  g.putImageData(im, 0, 0);
  return cv;
}

export function createClayTools(noise) {
  function clayPath(g, build, x, y, color, rx, ry, rot, shine) {
    g.save();
    g.translate(x, y);
    g.rotate(rot || 0);
    g.beginPath();
    build(g);
    const R = Math.max(rx, ry);
    const grd = g.createRadialGradient(-R * 0.35, -R * 0.42, R * 0.06, 0, R * 0.1, R * 1.08);
    grd.addColorStop(0, shadeColor(color, 1.42));
    grd.addColorStop(0.4, color);
    grd.addColorStop(1, shadeColor(color, 0.48));
    g.fillStyle = grd;
    g.fill();
    g.save();
    g.clip();
    g.globalCompositeOperation = 'multiply';
    g.globalAlpha = 0.38;
    g.rotate(0.55);
    g.drawImage(noise, -rx * 1.5, -ry * 1.5, rx * 3, ry * 3);
    g.globalCompositeOperation = 'overlay';
    g.globalAlpha = 0.22;
    g.drawImage(noise, -rx * 0.9, -ry * 1.1, rx * 2.4, ry * 2.4);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 0.12;
    g.strokeStyle = shadeColor(color, 0.7);
    g.lineWidth = 1.1;
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.arc(-rx * 0.15, -ry * 0.1, rx * (0.35 + i * 0.16), 0.2, 2.4);
      g.stroke();
    }
    g.restore();
    g.beginPath();
    build(g);
    g.strokeStyle = 'rgba(20,16,10,0.42)';
    g.lineWidth = Math.max(1.6, Math.min(rx, ry) * 0.06);
    g.stroke();
    if (shine !== 0) {
      g.globalAlpha = shine == null ? 0.38 : shine;
      g.fillStyle = 'rgba(255,250,230,0.9)';
      g.beginPath();
      g.ellipse(-rx * 0.28, -ry * 0.38, rx * 0.34, ry * 0.18, -0.4, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
    }
    g.restore();
  }
  function clayOval(g, x, y, rx, ry, color, rot, shine) {
    clayPath(g, c => {
      const lumps = (x * 0.13 + y * 0.07);
      c.moveTo(rx, 0);
      const n = 18;
      for (let i = 1; i <= n; i++) {
        const a = i / n * TAU;
        const wob = 1 + 0.055 * Math.sin(a * 3 + lumps) + 0.03 * Math.sin(a * 5 + lumps * 1.7);
        c.lineTo(Math.cos(a) * rx * wob, Math.sin(a) * ry * wob);
      }
      c.closePath();
    }, x, y, color, rx, ry, rot, shine);
  }
  function clayRoundRect(g, x, y, w, h, r, color, rot, shine) {
    clayPath(g, c => {
      const hw = w / 2, hh = h / 2;
      if (c.roundRect) c.roundRect(-hw, -hh, w, h, r);
      else c.rect(-hw, -hh, w, h);
    }, x, y, color, w / 2, h / 2, rot, shine);
  }
  return { clayPath, clayOval, clayRoundRect };
}

export function drawFrog(g, tools, x, y, scale, pal, pose) {
  const { clayOval } = tools;
  const s = scale;
  const squash = pose.squash || 0;
  const blink = pose.blink || 0;
  g.save();
  g.translate(x, y);
  g.scale(s * (1 + squash * 0.35), s * (1 - squash * 0.4));
  g.rotate(pose.rot || 0);
  clayOval(g, -28, 42, 18, 10, pal.foot, -0.2, 0.15);
  clayOval(g, 28, 42, 18, 10, pal.foot, 0.2, 0.15);
  clayOval(g, 0, 8, 48, 42, pal.body, 0, 0.35);
  clayOval(g, 0, 16, 28, 22, pal.belly, 0, 0.25);
  clayOval(g, 0, -36, 36, 32, pal.body, 0, 0.4);
  clayOval(g, -18, -28, 8, 6, pal.cheek, 0, 0.2);
  clayOval(g, 18, -28, 8, 6, pal.cheek, 0, 0.2);
  clayOval(g, -14, -42, 11, 11, '#f7f4ea', 0, 0.5);
  clayOval(g, 14, -42, 11, 11, '#f7f4ea', 0, 0.5);
  const eyeH = lerp(5.5, 0.8, blink);
  clayOval(g, -14, -41, 4.2, eyeH, '#1a120c', 0, 0);
  clayOval(g, 14, -41, 4.2, eyeH, '#1a120c', 0, 0);
  if (pose.crown) {
    clayOval(g, 0, -62, 16, 6, '#E0A020', 0, 0.5);
  }
  g.restore();
}

const FROG_PAL = {
  body: '#5B8F2E', dark: '#2E5514', mid: '#6FA33A', light: '#B6DB74',
  belly: '#F0E7B0', cheek: '#E07A5A', foot: '#4A7A24'
};

export function createCore(canvas, hintEl) {
  const info = readTrait(location.search);
  const { seedVal, trait, capture } = info;
  const tier = TIERS[trait];
  const rng = mulberry(seedVal ^ 0xF0A9C3);
  const noise = makeNoise(seedVal);
  const tools = createClayTools(noise);
  const ctx = canvas.getContext('2d');
  let clock = capture ? 1.35 : 0;
  let last = 0;
  let actx = null, muted = true, audioStarted = false;

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const vw = window.innerWidth, vh = window.innerHeight;
    const scale = Math.min(vw / ART_W, vh / ART_H);
    const cssW = ART_W * scale, cssH = ART_H * scale;
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    canvas.width = Math.round(ART_W * dpr);
    canvas.height = Math.round(ART_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureAudio() {
    if (actx) return actx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    return actx;
  }

  function beep(freq, t, dur, type, gain, slide) {
    if (!actx || muted || actx.state !== 'running') return;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), t + dur * 0.9);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function boing() {
    if (!actx || muted || actx.state !== 'running') return;
    const t = actx.currentTime;
    beep(420, t, 0.18, 'sine', 0.09, 180);
  }

  function pop() {
    if (!actx || muted || actx.state !== 'running') return;
    const t = actx.currentTime;
    beep(880, t, 0.08, 'triangle', 0.06, 400);
  }

  function unmute() {
    const ac = ensureAudio();
    if (!ac) { audioStarted = true; muted = true; if (hintEl) hintEl.classList.add('hide'); return; }
    ac.resume().then(() => {
      muted = false;
      audioStarted = true;
      if (hintEl) hintEl.classList.add('hide');
    });
  }

  if (capture && hintEl) hintEl.classList.add('hide');

  function startLoop(update, draw, onPointer) {
    fit();
    window.addEventListener('resize', fit);
    canvas.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      if (!audioStarted) unmute();
      if (onPointer) onPointer(ev);
      pop();
    });
    function frame(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      if (!capture) clock += dt;
      update(dt, clock);
      ctx.clearRect(0, 0, ART_W, ART_H);
      draw(ctx, clock);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  return {
    canvas, ctx, hintEl, rng, tools, noise, trait, tier, info, capture,
    get clock() { return clock; },
    palFrog: FROG_PAL,
    fit, startLoop, unmute, boing, pop, drawFrog,
    ART_W, ART_H, TAU
  };
}

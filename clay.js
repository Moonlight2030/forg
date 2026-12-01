/* clay.js — figures, workshop, parts and rarities for AIR CLAYS CASTLE */
import { TAU, shade, mixHex } from './frog.js';

export function createClay(core) {
  const { tools, tier, rng } = core;
  const { clayOval, clayRoundRect, clayPath } = tools;

  const SKIN = '#E8B894';
  const SKIN_DARK = '#C88962';
  const HAIR = '#8A3A18';
  const HAIR_LIGHT = '#C45A22';
  const DRESS = '#3E8A4A';
  const DRESS_DARK = '#246030';
  const FLOWER = '#3A7CC0';
  const CROWN = '#E0A020';
  const ROBE = '#4A443C';
  const ROBE_LIGHT = '#6A6258';
  const HAT = '#3A342E';
  const BEARD = '#D8D0C4';
  const WOOD = '#C9843A';
  const WOOD_LIGHT = '#E8C07A';
  const WOOD_DARK = '#7A4A18';
  const STRIPE = '#C45A2A';
  const BRASS = '#C9A227';
  const TABLE = '#6B3E22';

  function rarity() {
    return {
      gold: !!tier.gold,
      lights: tier.lights,
      sparkle: tier.sparkle,
      aurora: tier.aurora,
      cameo: !!tier.cameo,
      shine: tier.shine,
      label: tier.label,
      sub: tier.sub
    };
  }

  function drawHair(g, x, y, s, wind) {
    const w = wind || 0;
    for (let i = 0; i < 9; i++) {
      const a = -2.5 + i * 0.62;
      const len = (14 + (i % 3) * 5) * s;
      const ox = Math.cos(a) * 20 * s + w * (5 * s);
      const oy = Math.sin(a) * 10 * s - 8 * s;
      clayOval(g, x + ox, y + oy, 8 * s, len * 0.5, i % 2 ? HAIR_LIGHT : HAIR, a * 0.4 + w * 0.05, 0.15);
    }
    clayOval(g, x, y - 8 * s, 20 * s, 12 * s, HAIR, 0, 0.2);
  }

  function drawGirl(g, x, y, s, pose) {
    const fly = pose && pose.fly;
    const laugh = pose && pose.laugh;
    const sit = pose && pose.sit;
    const lean = (pose && pose.lean) || (fly ? 0.12 : 0);
    g.save();
    g.translate(x, y);
    g.rotate(lean);
    g.scale(s, s);
    // legs / dress
    if (sit) {
      clayOval(g, -18, 36, 16, 8, SKIN, 0.4, 0.1);
      clayOval(g, 22, 34, 16, 8, SKIN, -0.15, 0.1);
      clayOval(g, 0, 18, 28, 22, DRESS, 0, 0.25);
    } else {
      clayOval(g, -10, 38, 8, 16, SKIN, 0.15, 0.1);
      clayOval(g, 12, 38, 8, 16, SKIN, -0.1, 0.1);
      clayOval(g, 0, 16, 24, 24, DRESS, 0, 0.28);
    }
    clayOval(g, 0, 8, 16, 12, DRESS_DARK, 0, 0.1);
    // arms
    const armR = fly ? -0.9 : sit ? 0.6 : -0.2;
    const armL = fly ? 0.4 : sit ? 0.9 : 0.3;
    clayOval(g, -22, 4, 7, 16, SKIN, armL, 0.15);
    clayOval(g, 22, 2, 7, 16, SKIN, armR, 0.15);
    // torso / head
    clayOval(g, 0, -6, 16, 18, SKIN, 0, 0.25);
    clayOval(g, 0, -28, 18, 20, SKIN, 0, 0.4);
    clayOval(g, -11, -24, 5, 4, '#E07A5A', 0, 0.2);
    clayOval(g, 11, -24, 5, 4, '#E07A5A', 0, 0.2);
    drawHair(g, 0, -30, 1, fly ? 0.8 : sit ? -0.2 : 0.15);
    // face
    clayOval(g, -6, -30, 3.4, laugh ? 2.2 : 3.6, '#1a120c', 0, 0);
    clayOval(g, 6, -30, 3.4, laugh ? 2.2 : 3.6, '#1a120c', 0, 0);
    clayOval(g, -5.2, -31.2, 1.2, 1, '#fff', 0, 0.6);
    clayOval(g, 6.8, -31.2, 1.2, 1, '#fff', 0, 0.6);
    if (laugh) {
      clayPath(g, c => {
        c.moveTo(-6, -18);
        c.quadraticCurveTo(0, -10, 6, -18);
        c.quadraticCurveTo(0, -14, -6, -18);
        c.closePath();
      }, 0, 0, '#5a2030', 8, 6, 0, 0.1);
    } else {
      g.beginPath();
      g.strokeStyle = '#5a2030';
      g.lineWidth = 1.6;
      g.arc(0, -20, 5, 0.15, Math.PI - 0.15);
      g.stroke();
    }
    // flower and crown
    clayOval(g, -16, -36, 5, 5, FLOWER, 0, 0.35);
    clayOval(g, -16, -36, 2, 2, '#FFE27A', 0, 0.4);
    clayRoundRect(g, 0, -46, 22, 6, 2, CROWN, 0, 0.5);
    clayOval(g, -7, -52, 3.5, 5, CROWN, 0, 0.45);
    clayOval(g, 0, -54, 4, 6, CROWN, 0, 0.55);
    clayOval(g, 7, -52, 3.5, 5, CROWN, 0, 0.45);
    g.restore();
  }

  function drawWizard(g, x, y, s, pose) {
    const fly = pose && pose.fly;
    const laugh = pose && pose.laugh;
    g.save();
    g.translate(x, y);
    g.rotate((pose && pose.rot) || (fly ? -0.25 : 0));
    g.scale(s, s);
    clayOval(g, -8, 40, 8, 14, '#3A342E', 0.15, 0.1);
    clayOval(g, 10, 40, 8, 14, '#3A342E', -0.1, 0.1);
    clayOval(g, 0, 18, 22, 28, ROBE, 0, 0.22);
    clayOval(g, 0, 8, 16, 16, ROBE_LIGHT, 0, 0.12);
    const arm = fly ? -1.1 : laugh ? 0.5 : 0.2;
    clayOval(g, -20, 4, 7, 16, SKIN, 0.5, 0.15);
    clayOval(g, 22, 0, 7, 16, SKIN, arm, 0.15);
    clayOval(g, 0, -10, 16, 16, SKIN, 0, 0.3);
    // beard
    clayPath(g, c => {
      c.moveTo(-12, -6);
      c.quadraticCurveTo(0, 28, 12, -6);
      c.quadraticCurveTo(0, 8, -12, -6);
      c.closePath();
    }, 0, 0, BEARD, 14, 18, 0, 0.2);
    clayOval(g, 0, -22, 14, 14, SKIN, 0, 0.35);
    clayOval(g, -8, -20, 3.2, laugh ? 2 : 3.4, '#1a120c', 0, 0);
    clayOval(g, 6, -20, 3.2, laugh ? 2 : 3.4, '#1a120c', 0, 0);
    if (laugh) {
      g.beginPath();
      g.strokeStyle = '#5a2030';
      g.lineWidth = 1.5;
      g.arc(0, -12, 5, 0.1, Math.PI - 0.1);
      g.stroke();
    }
    // hat
    clayPath(g, c => {
      c.moveTo(0, -70);
      c.lineTo(16, -28);
      c.lineTo(-18, -30);
      c.closePath();
    }, 0, 0, HAT, 18, 24, 0.05, 0.2);
    clayOval(g, 0, -30, 22, 6, HAT, 0.05, 0.15);
    clayOval(g, 2, -58, 5, 4, '#6A9A4A', 0, 0.25);
    g.restore();
  }

  function drawWorkshop(g, x, y, w, h, clock) {
    g.save();
    g.translate(x, y);
    // warm stone room
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#2A2018');
    bg.addColorStop(1, '#4A3424');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    // shelves
    clayRoundRect(g, w * 0.82, h * 0.22, w * 0.28, h * 0.5, 6, '#5A3A22', 0, 0.08);
    for (let i = 0; i < 3; i++) {
      clayRoundRect(g, w * 0.82, h * 0.1 + i * h * 0.14, w * 0.24, 6, 2, '#3A2414', 0, 0.05);
      clayOval(g, w * 0.74 + (i % 2) * 18, h * 0.16 + i * h * 0.14, 7, 9, i % 2 ? '#6A8A4A' : '#C9A227', 0, 0.2);
    }
    // candles
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.16 + i * 0.28), cy = h * 0.22;
      clayRoundRect(g, cx, cy, 5, 16, 2, '#F4E8C4', 0, 0.3);
      const flick = 0.8 + Math.sin(clock * 8 + i) * 0.2;
      clayOval(g, cx, cy - 14, 4 * flick, 7 * flick, '#FFE27A', 0, 0.7);
    }
    // table and frame
    clayRoundRect(g, w * 0.46, h * 0.78, w * 0.7, 22, 6, TABLE, 0, 0.1);
    const bob = Math.sin(clock * 2) * 2;
    clayPath(g, c => {
      c.moveTo(-40, 10);
      c.lineTo(40, 10);
      c.lineTo(28, -8);
      c.lineTo(-20, -8);
      c.closePath();
    }, w * 0.42, h * 0.62 + bob, WOOD_LIGHT, 40, 14, -0.15, 0.2);
    clayOval(g, w * 0.62, h * 0.58 + bob, 8, 8, WOOD_DARK, 0, 0.15);
    clayRoundRect(g, w * 0.3, h * 0.66 + bob, 50, 6, 2, WOOD, -0.4, 0.15);
    drawGirl(g, w * 0.28, h * 0.58, 0.92, { lean: -0.08 });
    drawWizard(g, w * 0.72, h * 0.56, 0.95, { lean: 0.05 });
    g.restore();
  }

  function drawParts(g, x, y, w, h, clock) {
    g.save();
    g.translate(x, y);
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#5A3A22');
    bg.addColorStop(1, '#3A2414');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    // wood grain table
    g.globalAlpha = 0.15;
    g.drawImage(core.noise, 0, 0, w, h);
    g.globalAlpha = 1;
    const brass = tier.gold ? '#E0A020' : BRASS;
    const bounce = (i) => Math.sin(clock * 3 + i) * 2;
    // wings
    drawWingPart(g, w * 0.28, h * 0.32 + bounce(0), 1, 0);
    drawWingPart(g, w * 0.28, h * 0.52 + bounce(1), 1, 0.08);
    // propeller
    const pa = clock * 0.4;
    drawPropeller(g, w * 0.68, h * 0.28 + bounce(2), 28, pa, brass);
    // springs
    drawSpring(g, w * 0.62, h * 0.52 + bounce(3), 8, 22, brass);
    drawSpring(g, w * 0.74, h * 0.52 + bounce(4), 8, 22, brass);
    // wheels
    drawWheel(g, w * 0.28, h * 0.8, 22, 0, WOOD_DARK);
    drawWheel(g, w * 0.46, h * 0.8, 22, 0.2, WOOD_DARK);
    // fittings
    for (let i = 0; i < 4; i++) {
      clayRoundRect(g, w * (0.62 + (i % 2) * 0.14), h * (0.74 + Math.floor(i / 2) * 0.12) + bounce(5 + i), 22, 8, 2, brass, i * 0.3, 0.35);
    }
    g.restore();
  }

  function drawWingPart(g, x, y, s, rot) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.scale(s, s);
    clayPath(g, c => {
      c.moveTo(-70, 0);
      c.quadraticCurveTo(-10, -28, 70, -8);
      c.quadraticCurveTo(20, 18, -70, 8);
      c.closePath();
    }, 0, 0, WOOD_LIGHT, 70, 22, 0, 0.25);
    clayRoundRect(g, -10, 0, 90, 10, 3, STRIPE, 0, 0.15);
    clayOval(g, -40, 0, 6, 6, WOOD_DARK, 0, 0.2);
    clayOval(g, 10, -2, 6, 6, WOOD_DARK, 0, 0.2);
    clayOval(g, 48, -4, 6, 6, WOOD_DARK, 0, 0.2);
    g.restore();
  }

  function drawPropeller(g, x, y, r, a, hub) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    for (let i = 0; i < 2; i++) {
      g.rotate(i * Math.PI);
      clayPath(g, c => {
        c.moveTo(0, -6);
        c.quadraticCurveTo(r * 0.5, -14, r, 0);
        c.quadraticCurveTo(r * 0.5, 10, 0, 6);
        c.closePath();
      }, 0, 0, WOOD, r, 12, 0, 0.2);
    }
    clayOval(g, 0, 0, 8, 8, hub, 0, 0.45);
    g.restore();
  }

  function drawSpring(g, x, y, w, h, color) {
    g.save();
    g.strokeStyle = color;
    g.lineWidth = 3;
    g.lineCap = 'round';
    g.beginPath();
    for (let i = 0; i <= 8; i++) {
      const px = x + ((i % 2) ? w : -w);
      const py = y - h / 2 + (i / 8) * h;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    g.restore();
  }

  function drawWheel(g, x, y, r, rot, color) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    clayOval(g, 0, 0, r, r, color, 0, 0.15);
    clayOval(g, 0, 0, r * 0.62, r * 0.62, '#C8B8A0', 0, 0.2);
    clayOval(g, 0, 0, r * 0.18, r * 0.18, '#3A2A18', 0, 0.1);
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6;
      g.strokeStyle = 'rgba(40,24,10,0.45)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2);
      g.lineTo(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58);
      g.stroke();
    }
    g.restore();
  }

  return {
    rarity, drawGirl, drawWizard, drawWorkshop, drawParts,
    drawWingPart, drawPropeller, drawSpring, drawWheel,
    colors: { WOOD, WOOD_LIGHT, WOOD_DARK, STRIPE, BRASS, SKIN, CROWN }
  };
}

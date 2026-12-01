/* air.js — flight, propeller and jetpack for AIR CLAYS CASTLE */
import { TAU } from './frog.js';

export function createAir(core, clay) {
  const { tools, tier } = core;
  const { clayOval, clayRoundRect, clayPath } = tools;
  const { drawGirl, drawWizard, drawPropeller, drawSpring, drawWheel, colors } = clay;
  const { WOOD, WOOD_LIGHT, WOOD_DARK, STRIPE, BRASS } = colors;
  const hub = tier.gold ? '#E0A020' : BRASS;

  function drawFuselage(g, scale) {
    clayPath(g, c => {
      c.moveTo(-70, 0);
      c.quadraticCurveTo(-20, -22, 50, -14);
      c.quadraticCurveTo(78, -4, 86, 0);
      c.quadraticCurveTo(78, 8, 50, 14);
      c.quadraticCurveTo(-20, 22, -70, 6);
      c.closePath();
    }, 0, 0, WOOD, 86 * scale, 22 * scale, 0, 0.28);
  }

  function drawPlane(g, x, y, scale, pose) {
    const s = scale || 1;
    const tilt = (pose && pose.tilt) || 0;
    const prop = (pose && pose.prop) || 0;
    const gear = pose && pose.gear;
    const compress = (pose && pose.compress) || 0;
    g.save();
    g.translate(x, y);
    g.rotate(tilt);
    g.scale(s, s);
    // far wing
    clayPath(g, c => {
      c.moveTo(-30, 6);
      c.quadraticCurveTo(10, -18, 70, 2);
      c.quadraticCurveTo(10, 16, -30, 14);
      c.closePath();
    }, 0, 8, WOOD_LIGHT, 70, 16, 0.02, 0.2);
    clayRoundRect(g, 16, 8, 70, 8, 3, STRIPE, 0.02, 0.12);
    // gear
    if (gear) {
      const drop = 28 + compress * 10;
      clayRoundRect(g, -8, 16 + drop * 0.35, 4, drop, 2, WOOD_DARK, 0.08, 0.1);
      clayRoundRect(g, 24, 16 + drop * 0.35, 4, drop, 2, WOOD_DARK, -0.04, 0.1);
      drawSpring(g, -8, 22 + drop * 0.2, 5, 16 - compress * 6, hub);
      drawSpring(g, 24, 22 + drop * 0.2, 5, 16 - compress * 6, hub);
      drawWheel(g, -8, 16 + drop, 14, prop * 0.3, WOOD_DARK);
      drawWheel(g, 24, 16 + drop, 14, prop * 0.3, WOOD_DARK);
    }
    drawFuselage(g, 1);
    // near wing
    clayPath(g, c => {
      c.moveTo(-80, 4);
      c.quadraticCurveTo(-10, -30, 80, -6);
      c.quadraticCurveTo(10, 22, -80, 14);
      c.closePath();
    }, 0, 2, WOOD_LIGHT, 80, 22, -0.04, 0.25);
    clayRoundRect(g, 4, 2, 90, 10, 3, STRIPE, -0.04, 0.15);
    clayOval(g, -36, 2, 5, 5, WOOD_DARK, 0, 0.15);
    clayOval(g, 8, 0, 5, 5, WOOD_DARK, 0, 0.15);
    clayOval(g, 48, -2, 5, 5, WOOD_DARK, 0, 0.15);
    // tail
    clayPath(g, c => {
      c.moveTo(0, 0);
      c.lineTo(28, -24);
      c.lineTo(22, 2);
      c.closePath();
    }, -68, -8, STRIPE, 20, 16, 0, 0.2);
    clayRoundRect(g, -66, 6, 28, 8, 3, WOOD_LIGHT, 0.1, 0.15);
    // nose and prop
    clayOval(g, 78, 0, 10, 8, WOOD_DARK, 0, 0.2);
    drawPropeller(g, 92, 0, 36, prop, hub);
    if (pose && pose.pilot) {
      drawGirl(g, 18, -22, 0.55, { fly: true, lean: -0.05 });
    }
    g.restore();
  }

  function drawJetpack(g, x, y, s, clock, rot) {
    g.save();
    g.translate(x, y);
    g.rotate(rot || 0);
    g.scale(s, s);
    clayRoundRect(g, -12, 8, 16, 28, 5, '#6A6A70', 0.1, 0.2);
    clayRoundRect(g, 12, 8, 16, 28, 5, '#6A6A70', -0.1, 0.2);
    clayRoundRect(g, 0, 0, 36, 12, 4, '#8A8A90', 0, 0.25);
    // flames
    for (let i = 0; i < 2; i++) {
      const sx = i ? 12 : -12;
      const flick = 1 + Math.sin(clock * 14 + i) * 0.25;
      clayPath(g, c => {
        c.moveTo(-7, 0);
        c.quadraticCurveTo(0, 28 * flick, 7, 0);
        c.closePath();
      }, sx, 24, '#FF9A2A', 8, 16 * flick, 0, 0.5);
      clayPath(g, c => {
        c.moveTo(-4, 0);
        c.quadraticCurveTo(0, 16 * flick, 4, 0);
        c.closePath();
      }, sx, 24, '#FFE27A', 5, 10 * flick, 0, 0.7);
    }
    g.restore();
  }

  function drawWizardFlight(g, x, y, s, clock) {
    const rot = -0.35 + Math.sin(clock * 3) * 0.06;
    drawJetpack(g, x - 2 * s, y + 18 * s, s * 1.35, clock, rot);
    drawWizard(g, x, y, s, { fly: true, rot });
  }

  function flightPath(clock, cx, cy, rx, ry) {
    const a = clock * 0.55;
    return {
      x: cx + Math.cos(a) * rx,
      y: cy + Math.sin(a) * ry,
      tilt: a + Math.PI / 2,
      prop: clock * 10
    };
  }

  return { drawPlane, drawJetpack, drawWizardFlight, flightPath };
}

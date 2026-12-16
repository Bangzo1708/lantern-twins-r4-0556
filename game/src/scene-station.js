// Scene 4 — Autumn Station, Last Train. A sunset platform under copper
// trees: the little train waits, leaves pile up, somebody forgot a scarf,
// and the station cat has somewhere better to be on the twin.

import { seeded, rr, disc, ellipse, line, poly, star, glow, leaf, sittingCat, text } from './paint-kit.js';

const LEAF_COLOURS = ['#e86a2e', '#f29c38', '#c93b2e', '#ffb340', '#a83e5c'];

function skyAndTrees(ctx, twin) {
  const g = ctx.createLinearGradient(0, 0, 0, 488);
  g.addColorStop(0, '#7a3b69');
  g.addColorStop(0.45, '#d96a4a');
  g.addColorStop(0.72, '#f2a65a');
  g.addColorStop(1, '#8c4a34');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 590, 488);
  // Low sun and banded clouds.
  glow(ctx, 470, 150, 110, '#ffd76a', 0.65);
  disc(ctx, 470, 150, 34, '#ffe9a8');
  const rnd = seeded(606);
  for (let i = 0; i < 9; i++) {
    const y = 30 + rnd() * 130;
    const x = rnd() * 520;
    ellipse(ctx, x, y, 34 + rnd() * 30, 7 + rnd() * 5, i % 2 ? 'rgba(122,59,105,0.4)' : 'rgba(255,183,140,0.45)');
    ellipse(ctx, x + 26, y + 5, 24 + rnd() * 18, 6, 'rgba(255,214,170,0.35)');
  }
  // Distant hills and rooftops.
  poly(ctx, [[0, 252], [120, 196], [260, 244], [400, 200], [590, 248], [590, 330], [0, 330]], '#6e3350');
  // Clock tower on the left hill; its hands hurry on the twin.
  rr(ctx, 62, 104, 46, 150, 5);
  ctx.fillStyle = '#5c2a44';
  ctx.fill();
  poly(ctx, [[54, 106], [85, 58], [116, 106]], '#3c1a30');
  line(ctx, 85, 58, 85, 40, '#3c1a30', 4);
  poly(ctx, [[85, 40], [106, 46], [85, 54]], '#ffb340');
  disc(ctx, 85, 84, 21, '#fff3d6');
  ctx.strokeStyle = '#8c4a34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(85, 84, 21, 0, Math.PI * 2);
  ctx.stroke();
  const hourA = (twin ? 6 : 5) / 12 * Math.PI * 2 - Math.PI / 2;
  line(ctx, 85, 84, 85 + Math.cos(hourA) * 11, 84 + Math.sin(hourA) * 11, '#33241a', 4);
  line(ctx, 85, 84, 85, 84 - 15, '#33241a', 3);
  for (const wy of [136, 172, 208]) {
    rr(ctx, 76, wy, 18, 24, 7);
    ctx.fillStyle = '#ffd76a';
    ctx.fill();
  }
  // Copper trees framing the platform.
  for (const [tx, s] of [[150, 1], [520, 1.15], [330, 0.8]]) {
    line(ctx, tx, 356, tx - 6, 252 * s + 40, '#4a2418', 13);
    line(ctx, tx - 4, 300, tx - 44 * s, 238, '#4a2418', 7);
    line(ctx, tx - 2, 292, tx + 42 * s, 230, '#4a2418', 7);
    const trnd = seeded(tx * 3);
    for (let i = 0; i < 46; i++) {
      const a = trnd() * Math.PI * 2;
      const rad = trnd() * 62 * s;
      const x = tx + Math.cos(a) * rad;
      const y = 182 + Math.sin(a) * rad * 0.72;
      disc(ctx, x, y, 13 + trnd() * 15, LEAF_COLOURS[Math.floor(trnd() * LEAF_COLOURS.length)]);
    }
    for (let i = 0; i < 22; i++) {
      leaf(ctx, tx + (trnd() - 0.5) * 130 * s, 170 + trnd() * 90, 7 + trnd() * 5,
        LEAF_COLOURS[Math.floor(trnd() * LEAF_COLOURS.length)], trnd() * 3);
    }
  }
  // Birds on the telegraph wire; one leaves on the twin.
  ctx.strokeStyle = 'rgba(40,16,32,0.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(150, 58);
  ctx.quadraticCurveTo(330, 96, 590, 52);
  ctx.stroke();
  const birds = [238, 282, 326, 368];
  birds.forEach((x, i) => {
    if (twin && i === 2) return;
    const y = 76 + Math.sin((x - 150) / 440 * Math.PI) * 12;
    ellipse(ctx, x, y, 11, 8, '#2a1430', -0.2);
    disc(ctx, x + 10, y - 6, 6, '#2a1430');
    poly(ctx, [[x + 15, y - 7], [x + 23, y - 4], [x + 15, y - 2]], '#ffb340');
    poly(ctx, [[x - 10, y], [x - 24, y + 8], [x - 8, y + 7]], '#2a1430');
    disc(ctx, x + 11, y - 7, 1.6, '#fff3d6');
  });
}

function train(ctx, twin) {
  // Rails and sleepers.
  ctx.fillStyle = '#5c4632';
  ctx.fillRect(0, 352, 590, 26);
  for (let x = 4; x < 590; x += 34) ctx.fillRect(x, 356, 20, 16);
  line(ctx, 0, 356, 590, 356, '#c7d6e6', 3.4);
  line(ctx, 0, 372, 590, 372, '#9fb4c8', 3);
  // Two carriages in teal and cream.
  for (const cx of [36, 252]) {
    rr(ctx, cx, 196, 204, 118, 14);
    ctx.fillStyle = '#17616e';
    ctx.fill();
    rr(ctx, cx, 196, 204, 34, 14);
    ctx.fillStyle = '#f3ddba';
    ctx.fill();
    rr(ctx, cx - 4, 186, 212, 16, 8);
    ctx.fillStyle = '#8c3b2e';
    ctx.fill();
    rr(ctx, cx, 292, 204, 22, 8);
    ctx.fillStyle = '#0f4550';
    ctx.fill();
    // Windows with passengers silhouetted inside.
    for (let i = 0; i < 4; i++) {
      const wx = cx + 18 + i * 48;
      const hero = cx === 36 && i === 3;
      rr(ctx, wx, 208, 36, 52, 7);
      ctx.fillStyle = hero && twin ? '#ffd76a' : '#bfe6f2';
      ctx.fill();
      if (hero && twin) glow(ctx, wx + 18, 234, 40, '#ffd76a', 0.6);
      if (!hero || !twin) {
        disc(ctx, wx + 18, 238, 10, '#33566b');
        ellipse(ctx, wx + 18, 258, 13, 9, '#33566b');
      } else {
        // Lit window: a reader with a book appears.
        disc(ctx, wx + 18, 234, 9, '#7a4a24');
        poly(ctx, [[wx + 6, 252], [wx + 18, 246], [wx + 30, 252], [wx + 30, 262], [wx + 18, 256], [wx + 6, 262]], '#fff6e8');
      }
      line(ctx, wx + 18, 208, wx + 18, 260, 'rgba(23,97,110,0.5)', 3);
    }
    // Door, stripe, wheels.
    rr(ctx, cx + 168, 238, 28, 76, 6);
    ctx.fillStyle = '#0f4550';
    ctx.fill();
    disc(ctx, cx + 188, 278, 3.4, '#ffd76a');
    ctx.fillStyle = '#ffb340';
    ctx.fillRect(cx, 272, 204, 7);
    for (const wx of [cx + 36, cx + 84, cx + 140, cx + 180]) {
      disc(ctx, wx, 330, 17, '#222a34');
      disc(ctx, wx, 330, 7, '#8fa3b8');
    }
  }
  // Locomotive nose peeking at the right edge with a headlamp.
  rr(ctx, 478, 216, 112, 98, 16);
  ctx.fillStyle = '#8c3b2e';
  ctx.fill();
  rr(ctx, 500, 182, 56, 44, 8);
  ctx.fillStyle = '#6e2a20';
  ctx.fill();
  rr(ctx, 510, 192, 36, 26, 5);
  ctx.fillStyle = '#bfe6f2';
  ctx.fill();
  disc(ctx, 572, 262, 13, '#ffe9a8');
  glow(ctx, 572, 262, 44, '#ffe9a8', 0.65);
  for (const wx of [508, 556]) {
    disc(ctx, wx, 330, 19, '#222a34');
    disc(ctx, wx, 330, 8, '#8fa3b8');
  }
  // Steam curls from the stack.
  ctx.fillStyle = 'rgba(255,246,232,0.85)';
  for (const [x, y, r] of [[528, 162, 15], [544, 138, 20], [566, 112, 26]]) disc(ctx, x, y, r, 'rgba(255,246,232,0.8)');
}

function platform(ctx, twin, t) {
  // Platform slab and painted edge line.
  ctx.fillStyle = '#7a5a48';
  ctx.fillRect(0, 378, 590, 110);
  ctx.fillStyle = '#8f6d56';
  ctx.fillRect(0, 378, 590, 14);
  for (let x = 0; x < 590; x += 74) line(ctx, x, 392, x - 18, 488, 'rgba(70,44,30,0.4)', 2.4);
  ctx.fillStyle = '#ffd76a';
  for (let x = 8; x < 590; x += 44) ctx.fillRect(x, 384, 26, 5);
  // Departure sign; its arrow flips on the twin.
  line(ctx, 452, 196, 452, 128, '#3c2a1e', 6);
  rr(ctx, 392, 104, 122, 48, 8);
  ctx.fillStyle = '#274b73';
  ctx.fill();
  ctx.strokeStyle = '#fff3d6';
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, 'PLATFORM 2', 453, 120, 15, '#fff3d6');
  const dir = twin ? -1 : 1;
  line(ctx, 453 - 30 * dir, 140, 453 + 22 * dir, 140, '#ffd76a', 5);
  poly(ctx, [[453 + 34 * dir, 140], [453 + 18 * dir, 131], [453 + 18 * dir, 149]], '#ffd76a');
  // Lamp post: unlit against the sunset here, glowing on the twin.
  line(ctx, 540, 392, 540, 246, '#2e2a34', 6);
  poly(ctx, [[524, 238], [540, 218], [556, 238]], '#2e2a34');
  rr(ctx, 528, 238, 24, 28, 5);
  ctx.fillStyle = twin ? '#ffd76a' : '#8fa3b8';
  ctx.fill();
  if (twin) glow(ctx, 540, 252, 58, '#ffd76a', 0.75);
  line(ctx, 540, 238, 540, 266, '#2e2a34', 2.4);
  // Bench with the forgotten scarf.
  for (const bx of [288, 372]) ctx.fillRect(bx, 352, 8, 44);
  for (let i = 0; i < 3; i++) {
    rr(ctx, 278, 322 + i * 13, 118, 9, 4);
    ctx.fillStyle = '#7a4a24';
    ctx.fill();
  }
  rr(ctx, 274, 356, 126, 11, 4);
  ctx.fillStyle = '#8a5a30';
  ctx.fill();
  const scarf = twin ? '#17b8a6' : '#d93a2b';
  ctx.strokeStyle = scarf;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(306, 330);
  ctx.bezierCurveTo(330, 318, 348, 344, 366, 334);
  ctx.stroke();
  line(ctx, 366, 334, 372, 366, scarf, 10);
  for (let i = 0; i < 4; i++) line(ctx, 366 + i * 4, 368, 366 + i * 4, 378, scarf, 2.6);
  for (const fx of [318, 342]) line(ctx, fx, 326, fx + 4, 340, 'rgba(255,255,255,0.65)', 3.4);
  // Suitcase with travel stickers; the stickers swap on the twin.
  rr(ctx, 76, 376, 84, 58, 10);
  ctx.fillStyle = '#a83e5c';
  ctx.fill();
  rr(ctx, 76, 376, 84, 14, 7);
  ctx.fillStyle = '#8c2f4a';
  ctx.fill();
  line(ctx, 118, 376, 118, 434, '#5c1f30', 5);
  ctx.strokeStyle = '#5c1f30';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(118, 376, 17, Math.PI, 0);
  ctx.stroke();
  if (!twin) {
    star(ctx, 98, 408, 11, '#ffd76a');
    disc(ctx, 140, 414, 10, '#3fd9c0');
    text(ctx, 'A', 140, 415, 12, '#0f4550');
  } else {
    disc(ctx, 98, 408, 11, '#3fd9c0');
    text(ctx, 'B', 98, 409, 12, '#0f4550');
    star(ctx, 140, 414, 10, '#ffd76a');
  }
  rr(ctx, 170, 398, 52, 38, 8);
  ctx.fillStyle = '#274b73';
  ctx.fill();
  line(ctx, 196, 398, 196, 436, '#16283e', 4);
  // Leaf pile with (on the twin) a pumpkin.
  const rnd = seeded(2468);
  for (let i = 0; i < 42; i++) {
    leaf(ctx, 218 + rnd() * 92, 424 + rnd() * 26, 8 + rnd() * 6,
      LEAF_COLOURS[Math.floor(rnd() * LEAF_COLOURS.length)], rnd() * 3);
  }
  if (twin) {
    ellipse(ctx, 262, 428, 21, 17, '#e86a2e');
    for (const dx of [-11, 0, 11]) {
      ctx.strokeStyle = 'rgba(140,60,16,0.7)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(262 + dx, 428, 8, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    rr(ctx, 258, 404, 8, 10, 3);
    ctx.fillStyle = '#2e7d32';
    ctx.fill();
  }
  // Bicycle leaning by the fence; its basket flowers vanish on the twin.
  ctx.strokeStyle = '#222a34';
  ctx.lineWidth = 4.4;
  for (const wx of [488, 544]) {
    ctx.beginPath();
    ctx.arc(wx, 424, 21, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, wx, 424, 3.6, '#8fa3b8');
  }
  line(ctx, 488, 424, 514, 392, '#c93b2e', 5);
  line(ctx, 514, 392, 544, 424, '#c93b2e', 5);
  line(ctx, 514, 392, 506, 424, '#c93b2e', 5);
  line(ctx, 506, 424, 488, 424, '#c93b2e', 4);
  line(ctx, 506, 388, 522, 388, '#222a34', 5);
  line(ctx, 540, 386, 552, 380, '#222a34', 5);
  poly(ctx, [[532, 392], [562, 392], [556, 414], [538, 414]], '#b9823e');
  if (!twin) {
    for (const [x, y, c] of [[540, 386, '#ff7ab6'], [550, 382, '#ffd76a'], [558, 388, '#ff5a8c']]) {
      disc(ctx, x, y, 6.5, c);
      disc(ctx, x, y, 2.4, '#fff3d6');
    }
  }
  // Station cat on a crate; moved on, on the twin.
  rr(ctx, 404, 436, 64, 34, 4);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  line(ctx, 406, 452, 466, 452, '#5c3618', 2.6);
  if (!twin) sittingCat(ctx, 436, 412, 32, '#33241f');
  else ellipse(ctx, 436, 432, 19, 6, '#5c3618');
  // Puddle reflecting the moon; the reflection is forgotten on the twin.
  ellipse(ctx, 368, 458, 52, 13, '#5c7fa8');
  ellipse(ctx, 368, 456, 44, 10, '#7fa8cc');
  if (!twin) {
    disc(ctx, 352, 456, 7, '#ffe9a8');
    line(ctx, 332, 462, 398, 462, 'rgba(255,233,168,0.7)', 2.4);
  }
  line(ctx, 338, 450, 384, 450, 'rgba(255,255,255,0.55)', 2.2);
  // Falling leaves drifting across the platform.
  const frnd = seeded(1357);
  for (let i = 0; i < 30; i++) {
    const x = (frnd() * 590 + t * (6 + i % 5)) % 590;
    const y = 120 + frnd() * 330 + Math.sin(t * 1.6 + i) * 6;
    leaf(ctx, x, y, 6 + frnd() * 5, LEAF_COLOURS[i % LEAF_COLOURS.length], frnd() * 3 + t * 0.4);
  }
}

export function paintAutumnStation(ctx, side, t) {
  const twin = side === 'right';
  skyAndTrees(ctx, twin);
  train(ctx, twin);
  platform(ctx, twin, t);
}

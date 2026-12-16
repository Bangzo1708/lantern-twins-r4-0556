// Scene 2 — The Glass Reef Aquarium. Sun shafts through teal water,
// a turtle with a bow, a diver with a lamp, coral gardens and one very
// suspicious treasure chest. The right-hand twin hides twelve changes.

import { seeded, rr, disc, ellipse, line, poly, star, glow, fish, bubble, text } from './paint-kit.js';

function water(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 488);
  g.addColorStop(0, '#0b5e7a');
  g.addColorStop(0.55, '#0a7d8c');
  g.addColorStop(1, '#063f5e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 590, 488);
  // God-rays slanting from the surface.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#c9f7ff';
  for (const x of [40, 170, 320, 470]) {
    poly(ctx, [[x, 0], [x + 54, 0], [x + 150, 488], [x + 40, 488]], '#c9f7ff');
  }
  ctx.restore();
  // Plankton sparkle and rising bubble columns.
  const rnd = seeded(3307);
  for (let i = 0; i < 90; i++) {
    disc(ctx, rnd() * 590, rnd() * 488, rnd() * 1.8 + 0.4, 'rgba(220,250,255,0.5)');
  }
  for (const bx of [70, 300, 548]) {
    for (let i = 0; i < 7; i++) bubble(ctx, bx + Math.sin(i * 1.7) * 7, 452 - i * 34, 3 + (i % 3) * 2);
  }
  // Sandy floor with ripples and shells.
  ctx.fillStyle = '#e8d29a';
  ctx.beginPath();
  ctx.moveTo(0, 446);
  for (let x = 0; x <= 590; x += 30) ctx.lineTo(x, 446 + Math.sin(x * 0.05) * 7);
  ctx.lineTo(590, 488);
  ctx.lineTo(0, 488);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 580;
    const y = 456 + rnd() * 26;
    ellipse(ctx, x, y, 6, 3.4, ['#fff3d6', '#ffb7c9', '#c9b8ff'][i % 3]);
  }
}

function jellyfish(ctx, x, y, colour, size) {
  glow(ctx, x, y, size * 1.6, colour, 0.35);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, size, Math.PI, 0);
  ctx.quadraticCurveTo(x + size * 0.5, y + size * 0.34, x, y + size * 0.2);
  ctx.quadraticCurveTo(x - size * 0.5, y + size * 0.34, x - size, y);
  ctx.fill();
  ellipse(ctx, x - size * 0.34, y - size * 0.42, size * 0.3, size * 0.2, 'rgba(255,255,255,0.5)', -0.5);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * size * 0.34, y + size * 0.22);
    ctx.bezierCurveTo(x + i * size * 0.5, y + size * 0.9, x + i * size * 0.16, y + size * 1.3, x + i * size * 0.4, y + size * 1.9);
    ctx.stroke();
  }
  disc(ctx, x - size * 0.3, y - size * 0.18, 2.6, '#20303e');
  disc(ctx, x + size * 0.3, y - size * 0.18, 2.6, '#20303e');
}

function turtle(ctx, twin) {
  const x = 452;
  const y = 104;
  // Flippers and head.
  ellipse(ctx, x - 44, y + 22, 20, 10, '#5da85f', 0.7);
  ellipse(ctx, x + 40, y + 26, 18, 9, '#5da85f', -0.6);
  ellipse(ctx, x - 30, y - 30, 17, 8, '#6fbc70', -0.7);
  disc(ctx, x + 58, y - 8, 15, '#79c47c');
  disc(ctx, x + 63, y - 12, 3, '#10222e');
  ellipse(ctx, x + 66, y + 2, 5, 3, '#ffb7c9');
  // Domed shell with hex plates.
  ellipse(ctx, x, y, 52, 38, '#2e7d4f');
  ellipse(ctx, x, y - 4, 42, 29, '#3f9e63');
  for (const [dx, dy, r] of [[0, -8, 15], [-24, 4, 11], [24, 4, 11], [-12, -20, 9], [14, -20, 9]]) {
    ctx.strokeStyle = 'rgba(16,60,36,0.65)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Her bow, missing on the twin.
  if (!twin) {
    poly(ctx, [[x + 52, y - 26], [x + 34, y - 38], [x + 36, y - 16]], '#ff5a8c');
    poly(ctx, [[x + 52, y - 26], [x + 70, y - 38], [x + 68, y - 16]], '#ff5a8c');
    disc(ctx, x + 52, y - 26, 5, '#d6336c');
  }
}

function diver(ctx, twin) {
  const x = 150;
  const y = 262;
  // Lamp beam first, so it washes over the reef behind her.
  if (!twin) {
    ctx.save();
    ctx.globalAlpha = 0.28;
    poly(ctx, [[x + 34, y - 6], [x + 150, y - 52], [x + 150, y + 44]], '#fff3a8');
    ctx.restore();
    glow(ctx, x + 36, y - 6, 34, '#fff3a8', 0.7);
  }
  // Body, tank, fins.
  ellipse(ctx, x, y, 34, 15, '#274b73', -0.25);
  ctx.save();
  ctx.translate(x - 8, y - 17);
  ctx.rotate(-0.25);
  rr(ctx, -22, -7, 44, 14, 7);
  ctx.fillStyle = '#ffd76a';
  ctx.fill();
  rr(ctx, 16, -4, 8, 8, 2);
  ctx.fillStyle = '#8a5a1d';
  ctx.fill();
  ctx.restore();
  poly(ctx, [[x - 34, y + 6], [x - 62, y - 8], [x - 58, y + 12]], '#ffb340');
  poly(ctx, [[x - 32, y + 14], [x - 58, y + 26], [x - 40, y + 30]], '#ff8c42');
  line(ctx, x + 14, y + 10, x + 34, y - 2, '#274b73', 9);
  disc(ctx, x + 30, y - 14, 14, '#f2c49b');
  ctx.strokeStyle = '#10222e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 30, y - 14, 15, Math.PI * 0.9, Math.PI * 2.05);
  ctx.stroke();
  rr(ctx, x + 26, y - 20, 18, 10, 4);
  ctx.fillStyle = '#7df9ff';
  ctx.fill();
  // The lamp itself: lit gold, dark grey on the twin.
  rr(ctx, x + 30, y - 12, 13, 11, 3);
  ctx.fillStyle = twin ? '#5a6672' : '#ffe066';
  ctx.fill();
  for (let i = 0; i < 4; i++) bubble(ctx, x + 44 + i * 5, y - 34 - i * 15, 3.4 + i);
}

function reefGarden(ctx, twin) {
  // Rock arch and boulders.
  ellipse(ctx, 70, 452, 86, 42, '#4a5a6e');
  ellipse(ctx, 520, 458, 96, 44, '#43536a');
  ellipse(ctx, 300, 468, 120, 34, '#54657c');
  ellipse(ctx, 70, 438, 60, 26, '#5d7089');
  ellipse(ctx, 520, 444, 66, 28, '#5d7089');
  // Seaweed ribbons.
  const rnd = seeded(777);
  for (let i = 0; i < 16; i++) {
    const x = 16 + rnd() * 556;
    const h = 60 + rnd() * 110;
    ctx.strokeStyle = i % 2 ? '#1f9e6e' : '#27b37f';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 462);
    ctx.bezierCurveTo(x - 14, 462 - h * 0.4, x + 14, 462 - h * 0.7, x - 6, 462 - h);
    ctx.stroke();
  }
  // Branching corals in candy colours; the right one turns gold on the twin.
  const corals = [[60, 420, '#ff7ab6'], [168, 440, '#ff8c42'], [340, 444, '#b388ff'], [524, 392, twin ? '#ffd76a' : '#ff5a8c']];
  for (const [x, y, c] of corals) {
    ctx.strokeStyle = c;
    ctx.lineCap = 'round';
    for (const [dx, dy, w] of [[0, -52, 11], [-24, -38, 8], [24, -40, 8], [-38, -20, 6], [38, -22, 6]]) {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y + 26);
      ctx.quadraticCurveTo(x + dx * 0.4, y + 4, x + dx, y + dy + 26);
      ctx.stroke();
      disc(ctx, x + dx, y + dy + 26, w * 0.62, c);
    }
  }
  // Anemone puffs.
  for (const [x, y, c] of [[128, 448, '#ff9ecb'], [392, 452, '#7df9ff'], [470, 446, '#c9b8ff']]) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI - Math.PI;
      line(ctx, x, y, x + Math.cos(a) * 20, y + Math.sin(a) * 18, c, 4);
      disc(ctx, x + Math.cos(a) * 20, y + Math.sin(a) * 18, 3.4, c);
    }
  }
}

function reefProps(ctx, twin) {
  // Pearl shell: open with its pearl, shut on the twin.
  if (!twin) {
    ellipse(ctx, 104, 396, 30, 17, '#ffb7c9', -0.5);
    ellipse(ctx, 104, 416, 32, 15, '#ff8fab');
    glow(ctx, 104, 404, 26, '#ffffff', 0.65);
    disc(ctx, 104, 404, 10, '#ffffff');
    disc(ctx, 100, 400, 3.4, '#d9f4ff');
  } else {
    ellipse(ctx, 104, 408, 33, 18, '#ff8fab');
    ctx.strokeStyle = '#d96a8c';
    ctx.lineWidth = 2.4;
    for (const dx of [-18, -6, 6, 18]) {
      ctx.beginPath();
      ctx.arc(104 + dx, 408, 13, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  }
  // Starfish: coral pink here, grape purple on the twin.
  star(ctx, 252, 430, 24, twin ? '#8b5cf6' : '#ff7a59', -Math.PI / 2 + 0.3);
  for (const [dx, dy] of [[0, 0], [-9, 6], [9, 6], [0, -11]]) disc(ctx, 252 + dx, 430 + dy, 2.6, 'rgba(255,255,255,0.75)');
  star(ctx, 470, 462, 15, '#ffb340', 0.4);
  // Treasure chest: lid flung open spilling gold, snapped shut on the twin.
  rr(ctx, 392, 416, 72, 42, 6);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  for (const dx of [404, 428, 452]) {
    ctx.fillStyle = '#5c3618';
    ctx.fillRect(dx, 416, 5, 42);
  }
  if (!twin) {
    ctx.save();
    ctx.translate(392, 418);
    ctx.rotate(-0.85);
    rr(ctx, 0, -22, 72, 24, 10);
    ctx.fillStyle = '#8a5a30';
    ctx.fill();
    ctx.restore();
    for (let i = 0; i < 14; i++) {
      const rnd = seeded(60 + i);
      disc(ctx, 400 + rnd() * 56, 410 + rnd() * 10, 5.5, i % 2 ? '#ffd76a' : '#ffb340');
    }
    star(ctx, 428, 404, 8, '#7df9ff');
  } else {
    rr(ctx, 392, 396, 72, 24, 11);
    ctx.fillStyle = '#8a5a30';
    ctx.fill();
  }
  rr(ctx, 420, 412, 16, 18, 3);
  ctx.fillStyle = '#ffd76a';
  ctx.fill();
  disc(ctx, 428, 420, 3.4, '#7a4a24');
  // Wooden plaque with a painted arrow that flips on the twin.
  rr(ctx, 262, 306, 76, 34, 6);
  ctx.fillStyle = '#6e4a2a';
  ctx.fill();
  ctx.strokeStyle = '#4a2f16';
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, 'REEF', 300, 316, 13, '#ffe9c4');
  const dir = twin ? -1 : 1;
  line(ctx, 300 - 20 * dir, 331, 300 + 16 * dir, 331, '#ffe9c4', 4);
  poly(ctx, [[300 + 24 * dir, 331], [300 + 12 * dir, 324], [300 + 12 * dir, 338]], '#ffe9c4');
  line(ctx, 276, 340, 276, 372, '#4a2f16', 5);
  line(ctx, 324, 340, 324, 372, '#4a2f16', 5);
}

function seaLife(ctx, twin, t) {
  if (!twin) jellyfish(ctx, 96, 92, 'rgba(255,158,203,0.92)', 30);
  jellyfish(ctx, 300, 66, 'rgba(155,140,255,0.9)', 22);
  jellyfish(ctx, 548, 150, 'rgba(125,249,255,0.85)', 18);
  turtle(ctx, twin);
  // Hero clownfish: orange here, teal on the twin.
  fish(ctx, 238, 168, 46, twin ? '#17b8a6' : '#ff8c2e', '#ffffff', 1);
  fish(ctx, 120, 196, 30, '#ffd76a', '#274b73', 1);
  fish(ctx, 486, 286, 34, '#ff7ab6', '#ffffff', -1);
  fish(ctx, 66, 300, 26, '#7df9ff', '#0b5e7a', 1);
  fish(ctx, 420, 168, 24, '#b388ff', '#ffffff', -1);
  fish(ctx, 180, 96, 22, '#ff8c42', '#7a2d12', 1);
  fish(ctx, 520, 330, 22, '#ffd76a', '#d93a2b', -1);
  // A lazy ray gliding over the sand.
  ellipse(ctx, 330, 392, 44, 13, '#5b7fa6');
  poly(ctx, [[292, 392], [246, 404], [296, 402]], '#5b7fa6');
  line(ctx, 372, 394, 414, 408, '#5b7fa6', 3.4);
  disc(ctx, 356, 388, 3, '#10222e');
  // Silver school sweeping through the middle; one member leaves on the twin.
  const school = [[318, 222], [348, 210], [378, 224], [336, 244], [368, 250], [398, 240], [352, 238]];
  school.forEach(([x, y], i) => {
    if (twin && i === 6) return;
    fish(ctx, x, y, 21, '#d9f4ff', '#7fb8cc', 1);
  });
  // Seahorse curled on the right weed; gone on the twin.
  if (!twin) {
    const x = 540;
    const y = 226;
    ctx.strokeStyle = '#ffb340';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y + 16, 17, Math.PI * 0.2, Math.PI * 1.75);
    ctx.stroke();
    ellipse(ctx, x - 4, y - 12, 11, 17, '#ffb340', 0.3);
    disc(ctx, x + 2, y - 30, 9, '#ffb340');
    line(ctx, x + 8, y - 28, x + 22, y - 24, '#ffb340', 5);
    disc(ctx, x + 3, y - 32, 2.4, '#10222e');
    poly(ctx, [[x - 14, y - 16], [x - 30, y - 28], [x - 24, y - 4]], '#ff8c42');
    for (const dy of [-22, -8, 6]) line(ctx, x - 12, y + dy, x + 6, y + dy - 3, '#d97c1e', 2.4);
  }
  diver(ctx, twin);
  // The bubble ring by the plaque, popped on the twin.
  if (!twin) {
    ctx.strokeStyle = 'rgba(220,250,255,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(196, 330, 17, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, 186, 322, 2.6, '#ffffff');
  }
  // A few drifting motes of light for depth.
  const rnd = seeded(1212);
  for (let i = 0; i < 24; i++) {
    disc(ctx, rnd() * 590, (rnd() * 488 + Math.sin(t + i) * 3 + 488) % 488, 1.6, 'rgba(255,255,255,0.35)');
  }
}

export function paintGlassReef(ctx, side, t) {
  const twin = side === 'right';
  water(ctx);
  reefGarden(ctx, twin);
  reefProps(ctx, twin);
  seaLife(ctx, twin, t);
}

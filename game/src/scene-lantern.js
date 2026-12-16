// Scene 1 — Lantern Night Market. A festival street at full glow:
// three sagging strings of paper lanterns over striped food stalls,
// fireworks, a noodle sign, a cat supervising the dumplings.
// `side` is 'left' for the original picture, 'right' for the twin where
// the twelve differences live.

import { seeded, rr, disc, ellipse, line, poly, star, glow, lantern, sittingCat, text } from './paint-kit.js';

const SILKS = ['#ff5a3c', '#ffb340', '#ff7ab6', '#3fd9c0', '#ffe066', '#b388ff', '#ff8c42'];

function skyAndMoon(ctx, twin) {
  const g = ctx.createLinearGradient(0, 0, 0, 488);
  g.addColorStop(0, '#160b38');
  g.addColorStop(0.55, '#33135e');
  g.addColorStop(1, '#5c1a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 590, 488);
  const rnd = seeded(7101);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 590;
    const y = rnd() * 240;
    disc(ctx, x, y, rnd() * 1.6 + 0.5, rnd() > 0.25 ? 'rgba(255,244,214,0.85)' : 'rgba(170,220,255,0.8)');
  }
  // The moon: full and smiling on the left, a crescent on the twin.
  glow(ctx, 508, 52, 70, '#ffe9a8', 0.5);
  disc(ctx, 508, 52, 27, '#ffe9a8');
  disc(ctx, 498, 44, 5, '#f2d488');
  disc(ctx, 518, 62, 4, '#f2d488');
  if (twin) disc(ctx, 522, 44, 24, '#1d0e42');
}

function firework(ctx, twin) {
  const cx = 104;
  const cy = 66;
  const colours = twin ? ['#3fd9c0', '#7df9ff', '#b8fff2'] : ['#ff7ab6', '#ffb340', '#ffe066'];
  glow(ctx, cx, cy, 64, colours[0], 0.45);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const r1 = 12 + (i % 3) * 5;
    const r2 = 34 + ((i * 7) % 18);
    line(ctx, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1,
      cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, colours[i % 3], 2.6);
    disc(ctx, cx + Math.cos(a) * (r2 + 5), cy + Math.sin(a) * (r2 + 5), 2.4, colours[(i + 1) % 3]);
  }
  disc(ctx, cx, cy, 4, '#fff6d8');
  // A smaller cousin burst keeps the sky company.
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    line(ctx, 262 + Math.cos(a) * 6, 44 + Math.sin(a) * 6,
      262 + Math.cos(a) * 22, 44 + Math.sin(a) * 22, '#b388ff', 2);
  }
}

function rooftops(ctx, twin) {
  ctx.fillStyle = '#22104a';
  const roofs = [[-10, 218, 130], [110, 196, 150], [250, 222, 140], [380, 200, 130], [500, 216, 110]];
  for (const [x, y, w] of roofs) {
    ctx.fillRect(x, y, w, 150);
    poly(ctx, [[x - 8, y], [x + w / 2, y - 34], [x + w + 8, y]], '#2d1660');
  }
  // Lit windows sprinkled over the far houses.
  const rnd = seeded(4402);
  for (let i = 0; i < 46; i++) {
    const x = 8 + rnd() * 566;
    const y = 214 + rnd() * 96;
    rr(ctx, x, y, 9, 12, 2);
    ctx.fillStyle = rnd() > 0.3 ? 'rgba(255,196,86,0.9)' : 'rgba(120,90,180,0.55)';
    ctx.fill();
  }
  // The near tower window that sleeps on the twin.
  rr(ctx, 540, 196, 34, 84, 4);
  ctx.fillStyle = '#2a1456';
  ctx.fill();
  poly(ctx, [[534, 198], [557, 172], [580, 198]], '#3a1c74');
  rr(ctx, 548, 226, 17, 24, 3);
  ctx.fillStyle = twin ? '#241040' : '#ffd76a';
  ctx.fill();
  if (!twin) glow(ctx, 556, 238, 30, '#ffd76a', 0.5);
  line(ctx, 556, 226, 556, 250, '#2a1456', 2);
}

function lanternStrings(ctx, twin) {
  const rows = [
    { y: 96, sag: 34, n: 9, size: 30, seed: 11 },
    { y: 140, sag: 40, n: 8, size: 38, seed: 23 },
    { y: 192, sag: 30, n: 10, size: 26, seed: 37 },
  ];
  for (const row of rows) {
    const rnd = seeded(row.seed * 101);
    ctx.strokeStyle = 'rgba(20,8,40,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, row.y);
    ctx.quadraticCurveTo(295, row.y + row.sag * 2, 596, row.y);
    ctx.stroke();
    for (let i = 0; i < row.n; i++) {
      const t = (i + 0.5) / row.n;
      const x = -6 + t * 602;
      const y = row.y + Math.sin(t * Math.PI) * row.sag + 16;
      const colour = SILKS[Math.floor(rnd() * SILKS.length)];
      const glyph = ['福', '喜', '春', ''][Math.floor(rnd() * 4)];
      // The lantern that slips off its string on the twin.
      if (twin && Math.abs(x - 432) < 26 && row.y === 96) continue;
      if (row.y === 140 && Math.abs(x - 148) < 40) continue; // hero lantern below
      line(ctx, x, y - row.size * 0.62, x, y - row.size * 0.42, '#160a30', 2);
      lantern(ctx, x, y, row.size, colour, glyph);
    }
  }
  // Hero lantern, big enough to read its glyph: red silk, teal on the twin.
  line(ctx, 148, 96, 148, 118, '#160a30', 2.5);
  lantern(ctx, 148, 152, 74, twin ? '#17b8a6' : '#ff4b33', '福');
  // Its partner on the right keeps the composition honest.
  line(ctx, 452, 96, 452, 116, '#160a30', 2.5);
  lantern(ctx, 452, 148, 66, '#ffb340', '喜');
}

function flagPole(ctx, twin) {
  line(ctx, 352, 246, 352, 168, '#3a2410', 4);
  disc(ctx, 352, 166, 5, '#ffd76a');
  // Festival flag: red silk here, teal on the twin, same swallow-tail.
  poly(ctx, [[352, 172], [398, 184], [384, 196], [398, 208], [352, 220]], twin ? '#17b8a6' : '#ff5a3c');
  star(ctx, 366, 196, 9, twin ? '#123a5e' : '#ffe066');
}

function stall(ctx, x, w, awningA, awningB, sign, signColour) {
  // Counter and posts.
  ctx.fillStyle = '#4a2a18';
  ctx.fillRect(x + 6, 352, 8, 96);
  ctx.fillRect(x + w - 14, 352, 8, 96);
  rr(ctx, x, 392, w, 56, 5);
  ctx.fillStyle = '#6e3f22';
  ctx.fill();
  // Panelled counter front with a cloth runner.
  for (let i = 0; i < 4; i++) {
    rr(ctx, x + 10 + i * ((w - 16) / 4), 410, (w - 16) / 4 - 8, 30, 4);
    ctx.fillStyle = i % 2 ? '#7d4b28' : '#5f3719';
    ctx.fill();
  }
  rr(ctx, x, 392, w, 12, 5);
  ctx.fillStyle = '#a86a44';
  ctx.fill();
  ctx.fillStyle = signColour;
  ctx.fillRect(x + 8, 404, w - 16, 5);
  // Striped awning: a slanted canopy clipped to a trapezoid, scalloped hem.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 10, 334);
  ctx.lineTo(x + 8, 290);
  ctx.lineTo(x + w - 8, 290);
  ctx.lineTo(x + w + 10, 334);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? awningA : awningB;
    ctx.fillRect(x - 12 + (i * (w + 24)) / 9, 286, (w + 24) / 9 + 1, 52);
  }
  ctx.fillStyle = 'rgba(60,16,40,0.18)';
  ctx.fillRect(x - 12, 320, w + 24, 18);
  ctx.restore();
  for (let i = 0; i < 9; i++) {
    const sx = x - 10 + ((i + 0.5) * (w + 20)) / 9;
    ctx.fillStyle = i % 2 ? awningA : awningB;
    ctx.beginPath();
    ctx.arc(sx, 334, (w + 20) / 18, 0, Math.PI);
    ctx.fill();
  }
  // Warm bulb string glowing under the awning lip.
  for (let i = 0; i < 7; i++) {
    const bx = x + 14 + (i * (w - 28)) / 6;
    const by = 348 + Math.sin((i / 6) * Math.PI) * 7;
    glow(ctx, bx, by, 15, '#ffd76a', 0.55);
    disc(ctx, bx, by, 3.6, '#ffe9a8');
  }
  // Hanging sign board.
  rr(ctx, x + w / 2 - 34, 338, 68, 26, 5);
  ctx.fillStyle = signColour;
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, sign, x + w / 2, 352, 15, '#fff3d6');
}

function noodleSign(ctx, twin) {
  line(ctx, 92, 196, 92, 226, '#160a30', 3);
  rr(ctx, 58, 226, 68, 64, 9);
  ctx.fillStyle = '#b81f2d';
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 3;
  ctx.stroke();
  glow(ctx, 92, 258, 52, '#ff5a3c', 0.4);
  if (!twin) {
    star(ctx, 92, 252, 17, '#ffe066');
    text(ctx, 'NOODLE', 92, 278, 11, '#fff3d6');
  } else {
    disc(ctx, 92, 252, 15, '#ffe066');
    disc(ctx, 99, 246, 13, '#b81f2d');
    text(ctx, 'NOODLE', 92, 278, 11, '#fff3d6');
  }
}

function marketGoods(ctx, twin, t) {
  // Balloon bunch tied to the left stall.
  const balloons = twin
    ? [[40, 330, '#ff7ab6'], [64, 338, '#3fd9c0']]
    : [[40, 330, '#ff7ab6'], [64, 338, '#3fd9c0'], [52, 318, '#ffe066']];
  for (const [x, y, c] of balloons) {
    line(ctx, 52, 392, x, y + 18, 'rgba(255,240,210,0.7)', 1.4);
    ellipse(ctx, x, y, 15, 19, c);
    ellipse(ctx, x - 5, y - 7, 5, 8, 'rgba(255,255,255,0.45)');
  }
  // Fruit crate: oranges here, green apples on the twin.
  rr(ctx, 164, 416, 76, 34, 4);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  for (const yy of [424, 436]) line(ctx, 166, yy, 238, yy, '#5c3618', 2.5);
  const fruit = twin ? '#7ed957' : '#ff8c2e';
  const spots = [[182, 408], [202, 402], [222, 408], [192, 416], [212, 416], [202, 410]];
  for (const [x, y] of spots) {
    disc(ctx, x, y, 11, fruit);
    ellipse(ctx, x + 4, y - 11, 5, 3, '#3f9e4d', -0.6);
    disc(ctx, x - 4, y - 4, 3, 'rgba(255,255,255,0.5)');
  }
  // Candied-hawthorn skewers in a straw bundle.
  for (let i = 0; i < 5; i++) {
    const x = 262 + i * 13;
    line(ctx, x, 448, x - 6 + i * 3, 384, '#d9b380', 2);
    for (let j = 0; j < 4; j++) disc(ctx, x - 5 + i * 2.6, 392 + j * 13, 6.5, j % 2 ? '#ff4b33' : '#ff7a59');
  }
  // Steamer stack: four bamboo baskets, three on the twin, steam curls.
  const baskets = twin ? 3 : 4;
  for (let i = 0; i < baskets; i++) {
    const y = 402 - i * 17;
    rr(ctx, 432, y, 68, 16, 6);
    ctx.fillStyle = i % 2 ? '#d9a45c' : '#e8bc74';
    ctx.fill();
    line(ctx, 434, y + 8, 498, y + 8, '#b9823e', 2);
    for (let vx = 442; vx < 498; vx += 11) line(ctx, vx, y + 2, vx, y + 14, 'rgba(150,100,44,0.55)', 1.8);
  }
  const topY = 402 - baskets * 17;
  ellipse(ctx, 466, topY + 2, 30, 8, '#c98f45');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath();
    const wob = Math.sin(t * 2 + dx) * 4;
    ctx.moveTo(466 + dx, topY - 8);
    ctx.bezierCurveTo(466 + dx + wob, topY - 24, 466 + dx - wob, topY - 34, 466 + dx + wob, topY - 48);
    ctx.stroke();
  }
  // Bowls of noodles and sweets lined up on every counter.
  for (const bx of [44, 96, 140, 238, 330, 372, 428, 540]) {
    if (Math.abs(bx - 466) < 52) continue;
    ctx.fillStyle = ['#3f7fbf', '#d93a2b', '#17b8a6', '#b388ff'][bx % 4];
    ctx.beginPath();
    ctx.arc(bx, 388, 15, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, bx, 388, 15, 4.4, '#fff3d6');
    disc(ctx, bx - 5, 386, 3.6, '#7ed957');
    disc(ctx, bx + 5, 387, 3.2, '#ff8c42');
  }
  // Jars, bowls and bottles along the counters.
  const rnd = seeded(902);
  for (let i = 0; i < 22; i++) {
    const x = 24 + rnd() * 540;
    if (Math.abs(x - 466) < 46 || Math.abs(x - 202) < 48) continue;
    const c = SILKS[Math.floor(rnd() * SILKS.length)];
    rr(ctx, x, 374 + rnd() * 8, 11, 17, 3);
    ctx.fillStyle = c;
    ctx.fill();
    rr(ctx, x + 2, 370 + rnd() * 8, 7, 5, 2);
    ctx.fillStyle = '#3a2410';
    ctx.fill();
  }
  // The supervisor cat on its crate; absent on the twin.
  rr(ctx, 506, 438, 62, 30, 4);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  line(ctx, 508, 452, 566, 452, '#5c3618', 2.5);
  if (!twin) {
    sittingCat(ctx, 536, 416, 34, '#3a2158');
    // Her red festival scarf, so she reads against the night.
    ellipse(ctx, 536, 404, 13, 6, '#ff5a3c');
    line(ctx, 546, 406, 552, 424, '#ff5a3c', 6);
  } else ellipse(ctx, 536, 434, 20, 7, '#5c3618');
}

function crowd(ctx) {
  const rnd = seeded(5150);
  ctx.fillStyle = '#241040';
  ctx.fillRect(0, 452, 590, 36);
  for (let i = 0; i < 17; i++) {
    const x = 12 + i * 35 + rnd() * 10;
    const y = 466 + rnd() * 8;
    disc(ctx, x, y, 11 + rnd() * 3, '#3a2158');
    ellipse(ctx, x, y + 22, 17, 13, '#3a2158');
    ctx.strokeStyle = 'rgba(255,183,140,0.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x, y, 11, Math.PI * 1.15, Math.PI * 1.75);
    ctx.stroke();
    if (rnd() > 0.55) { // a held lantern bobbing in the crowd
      lantern(ctx, x + 15, y - 16, 17, SILKS[Math.floor(rnd() * SILKS.length)]);
    }
  }
  // Paper confetti drifting over the street.
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 590;
    const y = 240 + rnd() * 220;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * 3);
    ctx.fillStyle = SILKS[Math.floor(rnd() * SILKS.length)];
    ctx.globalAlpha = 0.75;
    ctx.fillRect(-3, -1.5, 6, 3);
    ctx.restore();
  }
}

export function paintLanternMarket(ctx, side, t) {
  const twin = side === 'right';
  skyAndMoon(ctx, twin);
  firework(ctx, twin);
  rooftops(ctx, twin);
  lanternStrings(ctx, twin);
  flagPole(ctx, twin);
  noodleSign(ctx, twin);
  stall(ctx, 18, 168, '#ff5a3c', '#fff3d6', 'SKEWERS', '#7a1f2b');
  stall(ctx, 212, 168, twin ? '#17b8a6' : '#b388ff', '#fff3d6', 'DUMPLINGS', '#3c1a6e');
  stall(ctx, 406, 168, '#ffb340', '#b81f2d', 'TEA · SWEETS', '#6e3410');
  marketGoods(ctx, twin, t);
  crowd(ctx);
}

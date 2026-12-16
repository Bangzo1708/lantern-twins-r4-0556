// Scene 3 — Midnight Ramen Kitchen. Steam over the broth pot, copper pans
// on a rail, shelves of chilli jars and a menu board that rewrites itself
// on the twin. Eleven differences, all of them delicious.

import { seeded, rr, disc, ellipse, line, poly, star, glow, text } from './paint-kit.js';

function walls(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 488);
  g.addColorStop(0, '#f7e3c2');
  g.addColorStop(1, '#eecfa4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 590, 488);
  // Cream wall tiles with grout lines.
  ctx.strokeStyle = 'rgba(180,140,95,0.35)';
  ctx.lineWidth = 1.6;
  for (let x = 0; x <= 590; x += 46) line(ctx, x, 0, x, 356, 'rgba(180,140,95,0.35)', 1.6);
  for (let y = 0; y <= 356; y += 46) line(ctx, 0, y, 590, y, 'rgba(180,140,95,0.35)', 1.6);
  // Checker floor.
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      ctx.fillStyle = (row + col) % 2 ? '#8c4a34' : '#f3ddba';
      const y = 440 + row * 13;
      ctx.fillRect(col * 50 - row * 8, y, 50, 13);
    }
  }
  ctx.fillStyle = '#a86a44';
  ctx.fillRect(0, 432, 590, 9);
}

function windowAndClock(ctx, twin) {
  // Arched window onto the night street, curtains either side.
  rr(ctx, 56, 44, 104, 128, 12);
  ctx.fillStyle = '#241448';
  ctx.fill();
  const rnd = seeded(818);
  for (let i = 0; i < 26; i++) disc(ctx, 62 + rnd() * 92, 50 + rnd() * 80, 1.5, '#fff3d6');
  disc(ctx, 132, 74, 13, '#ffe9a8');
  disc(ctx, 138, 69, 11, '#241448');
  poly(ctx, [[56, 172], [92, 132], [124, 160], [160, 128], [160, 172]], '#170a2e');
  for (let i = 0; i < 8; i++) {
    rr(ctx, 64 + rnd() * 84, 140 + rnd() * 22, 6, 8, 1);
    ctx.fillStyle = '#ffd76a';
    ctx.fill();
  }
  line(ctx, 108, 44, 108, 172, '#7a4a24', 5);
  line(ctx, 56, 108, 160, 108, '#7a4a24', 5);
  rr(ctx, 50, 38, 116, 140, 14);
  ctx.strokeStyle = '#7a4a24';
  ctx.lineWidth = 7;
  ctx.stroke();
  // Curtains: tomato red here, teal on the twin.
  const cloth = twin ? '#17b8a6' : '#d93a2b';
  for (const sx of [52, 140]) {
    ctx.fillStyle = cloth;
    ctx.beginPath();
    ctx.moveTo(sx, 40);
    ctx.quadraticCurveTo(sx + 26, 104, sx + 8, 176);
    ctx.lineTo(sx - 4, 176);
    ctx.quadraticCurveTo(sx - 8, 104, sx - 4, 40);
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 4; i++) disc(ctx, sx + 6, 66 + i * 30, 3.4, 'rgba(255,255,255,0.55)');
  }
  line(ctx, 42, 36, 174, 36, '#5c3618', 5);
  disc(ctx, 42, 36, 6, '#ffb340');
  disc(ctx, 174, 36, 6, '#ffb340');
  // Wall clock: hands at nine, jumping to ten on the twin.
  glow(ctx, 512, 74, 52, '#fff3d6', 0.5);
  disc(ctx, 512, 74, 34, '#fffaf0');
  ctx.strokeStyle = '#8c4a34';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(512, 74, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 512 + Math.cos(a) * 26, 74 + Math.sin(a) * 26, i % 3 === 0 ? 3 : 1.8, '#8c4a34');
  }
  const hourA = (twin ? 10 : 9) / 12 * Math.PI * 2 - Math.PI / 2;
  line(ctx, 512, 74, 512 + Math.cos(hourA) * 17, 74 + Math.sin(hourA) * 17, '#33241a', 5);
  line(ctx, 512, 74, 512, 74 - 24, '#33241a', 3.6);
  disc(ctx, 512, 74, 4, '#d93a2b');
}

function shelvesAndRail(ctx, twin) {
  // Pan rail across the middle wall.
  line(ctx, 216, 92, 470, 92, '#5c4632', 5);
  const pans = [
    { x: 244, r: 24, c: '#c97b4a' },
    { x: 300, r: 28, c: '#d98d55' },
    { x: 360, r: 22, c: '#b96a3c' },
    { x: 414, r: 25, c: '#c97b4a' },
  ];
  for (const pan of pans) {
    if (twin && pan.x === 300) {
      // Only its hook remains on the twin.
      ctx.strokeStyle = '#5c4632';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(300, 104, 7, Math.PI, Math.PI * 2.4);
      ctx.stroke();
      continue;
    }
    line(ctx, pan.x, 92, pan.x, 108, '#5c4632', 4);
    disc(ctx, pan.x, 108 + pan.r, pan.r, pan.c);
    disc(ctx, pan.x, 108 + pan.r, pan.r * 0.74, '#a85c30');
    ellipse(ctx, pan.x - pan.r * 0.3, 100 + pan.r, pan.r * 0.34, pan.r * 0.2, 'rgba(255,255,255,0.4)', -0.5);
  }
  // Spice shelf with jars; the big chilli jar turns pickle-green.
  rr(ctx, 392, 182, 168, 10, 3);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  const jars = [
    { x: 404, c: '#ffb340' }, { x: 434, c: '#ff7ab6' },
    { x: 464, c: twin ? '#7ed957' : '#e23b2e' }, { x: 498, c: '#b388ff' }, { x: 528, c: '#3fd9c0' },
  ];
  for (const jar of jars) {
    const big = jar.x === 464;
    const w = big ? 30 : 24;
    const h = big ? 46 : 36;
    rr(ctx, jar.x - w / 2, 182 - h, w, h, 6);
    ctx.fillStyle = jar.c;
    ctx.fill();
    rr(ctx, jar.x - w / 2 + 3, 182 - h - 8, w - 6, 9, 3);
    ctx.fillStyle = '#5c3618';
    ctx.fill();
    ellipse(ctx, jar.x - 5, 182 - h + 12, 4, 9, 'rgba(255,255,255,0.5)');
    if (big) {
      // Chilli or pickle drawn on the glass.
      ctx.strokeStyle = twin ? '#2e7d32' : '#8c1d12';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(jar.x - 6, 150);
      ctx.quadraticCurveTo(jar.x + 8, 158, jar.x - 2, 172);
      ctx.stroke();
    }
  }
  // Second shelf: stacked bowls and a teapot.
  rr(ctx, 36, 252, 108, 9, 3);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ['#3f7fbf', '#d93a2b', '#17b8a6'][i];
    ctx.beginPath();
    ctx.arc(66, 244 - i * 11, 22, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
  }
  ellipse(ctx, 118, 236, 22, 16, '#274b73');
  poly(ctx, [[136, 232], [152, 224], [138, 242]], '#274b73');
  ctx.strokeStyle = '#274b73';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(102, 234, 12, Math.PI * 0.6, Math.PI * 1.7);
  ctx.stroke();
  disc(ctx, 118, 218, 5, '#ffb340');
  // Decorative plates marching along the bare wall.
  for (const [px, pc] of [[286, '#3f7fbf'], [332, '#d93a2b'], [378, '#17b8a6'], [424, '#ffb340']]) {
    disc(ctx, px, 272, 19, '#fffaf0');
    ctx.strokeStyle = pc;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(px, 272, 14, 0, Math.PI * 2);
    ctx.stroke();
    star(ctx, px, 272, 7, pc);
  }
}

function menuAndHerbs(ctx, twin) {
  // Chalk menu board: tonight's special is a star, a moon on the twin.
  rr(ctx, 150, 182, 92, 76, 7);
  ctx.fillStyle = '#2e4038';
  ctx.fill();
  ctx.strokeStyle = '#7a4a24';
  ctx.lineWidth = 6;
  ctx.stroke();
  text(ctx, 'TONIGHT', 196, 198, 13, '#ffe9c4');
  if (!twin) star(ctx, 196, 224, 15, '#ffd76a');
  else {
    disc(ctx, 196, 224, 13, '#ffd76a');
    disc(ctx, 203, 218, 11, '#2e4038');
  }
  for (let i = 0; i < 3; i++) line(ctx, 168, 244 + i * 0, 224, 244, 'rgba(255,255,255,0.0)', 1);
  line(ctx, 170, 246, 222, 246, 'rgba(255,243,214,0.65)', 3);
  // Herb bunch on a string; its red ribbon is gone on the twin.
  line(ctx, 356, 196, 356, 214, '#5c4632', 3);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.15 + (i / 8) * 0.7);
    const x2 = 356 + Math.cos(a) * 26;
    const y2 = 214 + Math.sin(a) * 34;
    line(ctx, 356, 214, x2, y2, i % 2 ? '#2e9e57' : '#3fbf6e', 4.4);
    ellipse(ctx, x2, y2, 7, 4, i % 2 ? '#2e9e57' : '#57d977', a);
  }
  if (!twin) {
    poly(ctx, [[356, 216], [340, 206], [342, 224]], '#d93a2b');
    poly(ctx, [[356, 216], [372, 206], [370, 224]], '#d93a2b');
    disc(ctx, 356, 216, 4.4, '#a81f14');
  }
  // String of garlic and dried chillies by the door frame.
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 560, 150 + i * 24, 10, 13, '#fff6e8');
    poly(ctx, [[554, 140 + i * 24], [560, 130 + i * 24], [566, 140 + i * 24]], '#e8d9bd');
  }
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = '#d93a2b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(528, 146 + i * 22);
    ctx.quadraticCurveTo(540, 156 + i * 22, 530, 166 + i * 22);
    ctx.stroke();
  }
}

function counters(ctx, twin, t) {
  // Long counter with a tiled front.
  rr(ctx, 20, 384, 550, 58, 6);
  ctx.fillStyle = '#9c5a38';
  ctx.fill();
  for (let i = 0; i < 11; i++) {
    rr(ctx, 32 + i * 50, 398, 38, 32, 4);
    ctx.fillStyle = i % 2 ? '#b96a3c' : '#a85c30';
    ctx.fill();
  }
  rr(ctx, 14, 374, 562, 16, 6);
  ctx.fillStyle = '#6e3f22';
  ctx.fill();
  // Stove with the great broth pot; lid on here, lid off (and steaming) there.
  rr(ctx, 62, 330, 132, 48, 7);
  ctx.fillStyle = '#3c4654';
  ctx.fill();
  for (const dx of [88, 128, 168]) disc(ctx, dx, 362, 7, '#ffd76a');
  ellipse(ctx, 128, 330, 56, 13, '#222a34');
  glow(ctx, 128, 328, 52, '#ff8c42', 0.45);
  rr(ctx, 78, 292, 100, 42, 10);
  ctx.fillStyle = '#8fa3b8';
  ctx.fill();
  rr(ctx, 78, 292, 100, 12, 6);
  ctx.fillStyle = '#b8c9da';
  ctx.fill();
  line(ctx, 66, 308, 80, 308, '#5c6b7a', 7);
  line(ctx, 176, 308, 190, 308, '#5c6b7a', 7);
  if (!twin) {
    ellipse(ctx, 128, 290, 52, 12, '#c7d6e6');
    disc(ctx, 128, 278, 8, '#d93a2b');
  } else {
    ellipse(ctx, 128, 292, 48, 10, '#e8a33d');
    for (let i = 0; i < 7; i++) disc(ctx, 96 + i * 11, 290 + (i % 2) * 4, 4.6, '#7ed957');
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    for (const dx of [-26, 0, 26]) {
      ctx.beginPath();
      const wob = Math.sin(t * 2.4 + dx) * 5;
      ctx.moveTo(128 + dx, 282);
      ctx.bezierCurveTo(128 + dx + wob, 258, 128 + dx - wob, 244, 128 + dx + wob, 220);
      ctx.stroke();
    }
  }
  // Egg bowl: six eggs here, five on the twin.
  ctx.fillStyle = '#3f7fbf';
  ctx.beginPath();
  ctx.arc(272, 372, 38, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, 272, 372, 38, 9, '#6aa8dd');
  const eggs = [[248, 366], [272, 360], [296, 366], [260, 374], [284, 374], [272, 368]];
  eggs.forEach(([x, y], i) => {
    if (twin && i === 1) return;
    ellipse(ctx, x, y, 10, 13, '#fff6e8');
    ellipse(ctx, x - 3, y - 5, 3.4, 5, 'rgba(255,255,255,0.9)');
  });
  // Chopping board of tomatoes, lemons on the twin, knife beside.
  rr(ctx, 348, 368, 112, 16, 6);
  ctx.fillStyle = '#d9a45c';
  ctx.fill();
  const produce = twin ? '#ffd93b' : '#e23b2e';
  for (const [x, y] of [[372, 362], [398, 356], [424, 362], [386, 370], [412, 370]]) {
    disc(ctx, x, y, 13, produce);
    if (!twin) {
      star(ctx, x, y - 12, 6, '#2e9e57');
    } else {
      ellipse(ctx, x - 4, y - 5, 4, 3, 'rgba(255,255,255,0.65)');
    }
  }
  poly(ctx, [[440, 352], [466, 344], [448, 362]], '#c7d6e6');
  rr(ctx, 442, 358, 20, 7, 3);
  ctx.fillStyle = '#5c3618';
  ctx.fill();
  // Oven mitt on its hook: red here, teal on the twin.
  line(ctx, 520, 272, 520, 288, '#5c4632', 3.4);
  const mitt = twin ? '#17b8a6' : '#d93a2b';
  rr(ctx, 500, 288, 40, 52, 15);
  ctx.fillStyle = mitt;
  ctx.fill();
  ellipse(ctx, 502, 322, 12, 16, mitt, 0.5);
  for (let i = 0; i < 3; i++) line(ctx, 506, 302 + i * 12, 534, 302 + i * 12, 'rgba(255,255,255,0.5)', 3);
  rr(ctx, 500, 332, 40, 10, 4);
  ctx.fillStyle = '#fff3d6';
  ctx.fill();
  // Sauce bottle row at the counter's end; the tall one loses its star.
  const bottles = [[470, '#e23b2e', 44], [486, '#ffb340', 58], [504, '#7a2d8c', 40], [540, '#2e9e57', 48]];
  for (const [x, c, h] of bottles) {
    rr(ctx, x - 9, 374 - h, 18, h, 5);
    ctx.fillStyle = c;
    ctx.fill();
    rr(ctx, x - 4, 374 - h - 10, 8, 12, 2);
    ctx.fill();
    rr(ctx, x - 7, 374 - h * 0.62, 14, 20, 3);
    ctx.fillStyle = '#fff6e8';
    ctx.fill();
    if (x === 486 && !twin) star(ctx, x, 374 - h * 0.62 + 10, 6, '#d93a2b');
  }
  // Noodle bundles and spring onions in a crate.
  rr(ctx, 216, 402, 66, 34, 4);
  ctx.fillStyle = '#7a4a24';
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    rr(ctx, 224 + i * 15, 380, 11, 28, 5);
    ctx.fillStyle = '#f2d488';
    ctx.fill();
    line(ctx, 224 + i * 15, 390, 235 + i * 15, 390, '#d93a2b', 3);
  }
  for (let i = 0; i < 6; i++) {
    line(ctx, 318 + i * 7, 436, 312 + i * 9, 398, '#3fbf6e', 4.4);
    ellipse(ctx, 318 + i * 7, 438, 5, 7, '#fff6e8');
  }
  // Hanging paper lamp over the counter.
  line(ctx, 300, 0, 300, 30, '#5c4632', 3);
  glow(ctx, 300, 58, 66, '#ffb340', 0.5);
  ellipse(ctx, 300, 58, 34, 27, '#ffdf9e');
  for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.strokeStyle = 'rgba(180,110,40,0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(300, 58, Math.abs(f) * 17 + 2, 26, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  text(ctx, '麺', 300, 59, 24, '#b81f2d');
}

export function paintMidnightKitchen(ctx, side, t) {
  const twin = side === 'right';
  walls(ctx);
  windowAndClock(ctx, twin);
  shelvesAndRail(ctx, twin);
  menuAndHerbs(ctx, twin);
  counters(ctx, twin, t);
}

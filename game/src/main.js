// Lantern Twins — a spot-the-difference hunt across four hand-painted
// scenes. Click a difference in either picture (or steer the magnifier
// with the arrow keys and press Enter). Find them all before the clock
// and your three hearts run out; hints cost points, streaks pay bonus.

import { LEVELS, PANEL_W, PANEL_H, TOTAL_DIFFS } from './levels.js';
import { paintLanternMarket } from './scene-lantern.js';
import { paintGlassReef } from './scene-aquarium.js';
import { paintMidnightKitchen } from './scene-kitchen.js';
import { paintAutumnStation } from './scene-station.js';
import { rr, disc, ellipse, line, star, glow, text } from './paint-kit.js';
import { sfx } from './audio.js';

const W = 1280;
const H = 720;
const PAINTERS = [paintLanternMarket, paintGlassReef, paintMidnightKitchen, paintAutumnStation];
const PANELS = [
  { side: 'left', x: 28, y: 112 },
  { side: 'right', x: 662, y: 112 },
];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const game = {
  screen: 'menu', // menu | playing | paused | won | lost
  levelIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  lives: 3,
  hints: 3,
  timeLeft: 0,
  elapsed: 0,
  message: '',
  messageAt: -10,
  hintDiff: null,
  hintUntil: 0,
  cursor: { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  mouse: { x: -99, y: -99 },
  particles: [],
  floaters: [],
  wrongMarks: [],
  shakeUntil: 0,
  completed: new Set(),
  totalScore: 0,
  shotMode: false,
  now: 0,
};

const level = () => LEVELS[game.levelIndex];
const remaining = () => level().diffs.length - game.found.size;

function announce(msg) {
  statusEl.textContent = msg;
}

function say(msg) {
  game.message = msg;
  game.messageAt = game.now;
  announce(msg);
}

function startLevel(index, keepScore = false) {
  game.levelIndex = index;
  game.found = new Set();
  game.streak = 0;
  game.bestStreak = 0;
  game.lives = 3;
  game.hints = 3;
  game.timeLeft = level().seconds;
  game.elapsed = 0;
  game.hintDiff = null;
  game.particles = [];
  game.floaters = [];
  game.wrongMarks = [];
  if (!keepScore) game.score = 0;
  game.screen = 'playing';
  say(`${level().name}: find ${level().diffs.length} differences!`);
}

function burst(px, py, colour) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 170;
    game.particles.push({
      x: px, y: py,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40,
      born: game.now, life: 0.75 + Math.random() * 0.4,
      colour: i % 3 ? colour : '#ffffff',
      size: 2.5 + Math.random() * 3.5,
    });
  }
}

function guess(sideIndex, x, y) {
  if (game.screen !== 'playing') return;
  const panel = PANELS[sideIndex];
  const hit = level().diffs.find(
    (df) => !game.found.has(df.id) && Math.hypot(df.x - x, df.y - y) <= df.r + 8,
  );
  if (hit) {
    game.found.add(hit.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const points = 100 + (game.streak - 1) * 25;
    game.score += points;
    if (game.hintDiff === hit) game.hintDiff = null;
    sfx.found(game.streak);
    for (const p of PANELS) burst(p.x + hit.x, p.y + hit.y, level().accent);
    game.floaters.push({ x: panel.x + hit.x, y: panel.y + hit.y - 34, text: `+${points}`, born: game.now });
    if (remaining() === 0) {
      const timeBonus = Math.round(game.timeLeft) * 2;
      game.score += timeBonus;
      game.totalScore += game.score;
      game.completed.add(game.levelIndex);
      game.screen = 'won';
      sfx.win();
      say(`Scene complete! Time bonus +${timeBonus}.`);
    } else {
      say(`${hit.label}  +${points}   ·   ${remaining()} to go`);
    }
  } else {
    // Clicking an already-found ring is forgiven; anywhere else costs.
    const already = level().diffs.some(
      (df) => game.found.has(df.id) && Math.hypot(df.x - x, df.y - y) <= df.r + 8,
    );
    if (already) return;
    game.streak = 0;
    game.lives -= 1;
    game.score = Math.max(0, game.score - 50);
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.shakeUntil = game.now + 0.32;
    game.wrongMarks.push({ side: sideIndex, x, y, born: game.now });
    sfx.wrong();
    if (game.lives <= 0) {
      game.screen = 'lost';
      sfx.lose();
      say('Out of hearts! The twins keep their secrets… this time.');
    } else {
      say(`Not there — a heart and 5 seconds gone. ${game.lives} hearts left.`);
    }
  }
}

function useHint() {
  if (game.screen !== 'playing') return;
  if (game.hints <= 0) {
    say('No hints left in this scene.');
    return;
  }
  const open = level().diffs.filter((df) => !game.found.has(df.id));
  if (!open.length) return;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 100);
  game.hintDiff = open[Math.floor(Math.random() * open.length)];
  game.hintUntil = game.now + 3;
  sfx.hint();
  say('The lantern light circles one hiding place… (−100)');
}

// ---------- drawing ----------

function drawBackdrop() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1d0b3d');
  g.addColorStop(0.6, '#2b1150');
  g.addColorStop(1, '#170826');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Bokeh festival lights behind the frame.
  let seed = 42;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 42; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    glow(ctx, x, y, 18 + rnd() * 42, ['#ff5a3c', '#ffb340', '#3fd9c0', '#ff7ab6'][i % 4], 0.13);
  }
}

function pill(x, y, w, h, fill) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawHud() {
  const lv = level();
  // Title block.
  text(ctx, 'LANTERN TWINS', 34, 34, 30, '#ffe9c4', 900, 'left');
  text(ctx, `Level ${game.levelIndex + 1} · ${lv.name}`, 34, 68, 19, lv.accent, 700, 'left');
  text(ctx, lv.tagline, 34, 92, 14.5, 'rgba(255,240,214,0.66)', 600, 'left');
  // The big counter the whole game is about.
  pill(478, 16, 324, 78, 'rgba(18,8,38,0.82)');
  ctx.strokeStyle = lv.accent;
  ctx.lineWidth = 2.6;
  rr(ctx, 478, 16, 324, 78, 39);
  ctx.stroke();
  text(ctx, `${remaining()} LEFT`, 640, 46, 40, '#ffffff', 900);
  text(ctx, `FOUND ${game.found.size} / ${lv.diffs.length}`, 640, 78, 16, lv.accent, 800);
  // Timer, score, hearts, streak on the right.
  const mins = Math.floor(game.timeLeft / 60);
  const secs = Math.floor(game.timeLeft % 60);
  const urgent = game.timeLeft <= 30 && game.screen === 'playing';
  pill(1018, 16, 228, 46, urgent ? 'rgba(150,24,24,0.9)' : 'rgba(18,8,38,0.82)');
  text(ctx, 'TIME', 1052, 40, 14, urgent ? '#ffd7d7' : 'rgba(255,240,214,0.7)', 800);
  text(ctx, `${mins}:${String(secs).padStart(2, '0')}`, 1158, 40, 29, urgent ? '#ffe1e1' : '#ffffff', 900);
  text(ctx, `SCORE ${game.score}`, 1246, 82, 19, '#ffe9c4', 800, 'right');
  for (let i = 0; i < 3; i++) {
    const x = 1046 + i * 34;
    ctx.fillStyle = i < game.lives ? '#ff5a7a' : 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.moveTo(x, 88);
    ctx.bezierCurveTo(x - 13, 72, x - 4, 60, x, 70);
    ctx.bezierCurveTo(x + 4, 60, x + 13, 72, x, 88);
    ctx.fill();
  }
  if (game.streak >= 2) {
    text(ctx, `🔥 streak ×${game.streak}`, 1004, 82, 18, '#ffb340', 800, 'right');
  }
}

function drawPanel(panel, t) {
  const shake = game.now < game.shakeUntil
    ? Math.sin(game.now * 90) * 5 * (game.shakeUntil - game.now)
    : 0;
  ctx.save();
  ctx.translate(panel.x + shake, panel.y);
  // Golden frame with corner studs.
  rr(ctx, -7, -7, PANEL_W + 14, PANEL_H + 14, 20);
  const fg = ctx.createLinearGradient(0, -7, 0, PANEL_H + 7);
  fg.addColorStop(0, '#ffd76a');
  fg.addColorStop(0.5, '#b9823e');
  fg.addColorStop(1, '#8a5a1d');
  ctx.fillStyle = fg;
  ctx.fill();
  rr(ctx, -2, -2, PANEL_W + 4, PANEL_H + 4, 16);
  ctx.fillStyle = '#241040';
  ctx.fill();
  ctx.save();
  rr(ctx, 0, 0, PANEL_W, PANEL_H, 13);
  ctx.clip();
  PAINTERS[game.levelIndex](ctx, panel.side, t);
  // Soft vignette so the frame feels like a lit picture.
  const vg = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(10,4,24,0.28)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.restore();
  // Found markers: a glowing double ring and a tick, on BOTH pictures.
  for (const df of level().diffs) {
    if (!game.found.has(df.id)) continue;
    const pulse = 1 + Math.sin(t * 3 + df.x) * 0.05;
    glow(ctx, df.x, df.y, df.r * 1.5, '#ffd76a', 0.4);
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.arc(df.x, df.y, df.r * 0.86 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(df.x, df.y, df.r * 0.86 * pulse + 4, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, df.x + df.r * 0.62, df.y - df.r * 0.62, 11, '#2e9e57');
    line(ctx, df.x + df.r * 0.62 - 5, df.y - df.r * 0.62, df.x + df.r * 0.62 - 1, df.y - df.r * 0.62 + 4.4, '#ffffff', 3);
    line(ctx, df.x + df.r * 0.62 - 1, df.y - df.r * 0.62 + 4.4, df.x + df.r * 0.62 + 5.4, df.y - df.r * 0.62 - 4.4, '#ffffff', 3);
  }
  // Hint ring breathing around one hiding place.
  if (game.hintDiff && game.now < game.hintUntil && game.screen === 'playing') {
    const df = game.hintDiff;
    const r = df.r + 16 + Math.sin(t * 6) * 7;
    ctx.strokeStyle = 'rgba(125,249,255,0.95)';
    ctx.lineWidth = 3.6;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(df.x, df.y, r, t * 1.6, t * 1.6 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Wrong-click crosses fade out.
  for (const mark of game.wrongMarks) {
    if (PANELS[mark.side] !== panel) continue;
    const age = game.now - mark.born;
    if (age > 0.9) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 0.9;
    line(ctx, mark.x - 13, mark.y - 13, mark.x + 13, mark.y + 13, '#ff3b30', 5.4);
    line(ctx, mark.x + 13, mark.y - 13, mark.x - 13, mark.y + 13, '#ff3b30', 5.4);
    ctx.restore();
  }
  // Keyboard magnifier.
  if (game.cursor.visible && PANELS[game.cursor.side] === panel && game.screen === 'playing') {
    const { x, y } = game.cursor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, x + 19, y + 19, x + 36, y + 36, '#ffffff', 6);
    disc(ctx, x, y, 3, '#ffd76a');
  }
  ctx.restore();
  // Panel caption.
  pill(panel.x + PANEL_W / 2 - 74, panel.y + PANEL_H + 7, 148, 24, 'rgba(18,8,38,0.85)');
  text(ctx, panel.side === 'left' ? 'ORIGINAL' : 'THE TWIN', panel.x + PANEL_W / 2, panel.y + PANEL_H + 19, 13.5, '#ffe9c4', 800);
}

const buttons = [];
function drawButton(id, x, y, w, label, accent) {
  buttons.push({ id, x, y, w, h: 42 });
  const hover = game.mouse.x >= x && game.mouse.x <= x + w && game.mouse.y >= y && game.mouse.y <= y + 42;
  rr(ctx, x, y, w, 42, 12);
  ctx.fillStyle = hover ? accent : 'rgba(30,14,58,0.92)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + 22, 16.5, hover ? '#1d0b3d' : '#ffe9c4', 800);
}

function drawBottomBar() {
  const lv = level();
  // Progress track with a lantern bead per difference.
  pill(34, 658, 560, 16, 'rgba(18,8,38,0.85)');
  const frac = game.found.size / lv.diffs.length;
  if (frac > 0) pill(34, 658, Math.max(16, 560 * frac), 16, lv.accent);
  lv.diffs.forEach((df, i) => {
    const x = 34 + ((i + 0.5) / lv.diffs.length) * 560;
    disc(ctx, x, 666, 6.4, game.found.has(df.id) ? '#ffffff' : 'rgba(255,255,255,0.35)');
    if (game.found.has(df.id)) disc(ctx, x, 666, 3, '#2e9e57');
  });
  // Toast message.
  const age = game.now - game.messageAt;
  if (game.message && age < 4.5) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, (4.5 - age) / 0.8);
    text(ctx, game.message, 34, 644, 17.5, '#ffffff', 700, 'left');
    ctx.restore();
  } else {
    text(ctx, 'Click a difference in either picture · Arrows + Enter · H hint · P pause', 34, 644, 15, 'rgba(255,240,214,0.6)', 600, 'left');
  }
  text(ctx, `${TOTAL_DIFFS} differences across 4 scenes`, 34, 698, 14, 'rgba(255,240,214,0.5)', 600, 'left');
  buttons.length = 0;
  drawButton('hint', 830, 640, 150, `💡 HINT ×${game.hints}`, '#7df9ff');
  drawButton('levels', 992, 640, 118, '▦ LEVELS', '#ffb340');
  drawButton('pause', 1122, 640, 124, game.screen === 'paused' ? '▶ RESUME' : '❚❚ PAUSE', '#ff7ab6');
}

function drawParticles() {
  for (const p of game.particles) {
    const age = game.now - p.born;
    if (age > p.life) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / p.life;
    star(ctx, p.x + p.vx * age, p.y + p.vy * age + 130 * age * age, p.size, p.colour, age * 4);
    ctx.restore();
  }
  for (const f of game.floaters) {
    const age = game.now - f.born;
    if (age > 1.3) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age / 1.3;
    text(ctx, f.text, f.x, f.y - age * 44, 26, '#ffd76a', 900);
    ctx.restore();
  }
}

function overlayCard(w, h) {
  ctx.fillStyle = 'rgba(10,4,24,0.62)';
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  rr(ctx, x, y, w, h, 24);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#33135e');
  g.addColorStop(1, '#1d0b3d');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 3;
  ctx.stroke();
  return { x, y };
}

function drawMenu() {
  const { x, y } = overlayCard(880, 520);
  text(ctx, '🏮 LANTERN TWINS 🏮', W / 2, y + 58, 44, '#ffe9c4', 900);
  text(ctx, 'Two pictures. One is lying. Find every difference before time and hearts run out.', W / 2, y + 100, 17.5, 'rgba(255,240,214,0.85)', 600);
  buttons.length = 0;
  LEVELS.forEach((lv, i) => {
    const cx = x + 44 + (i % 2) * 408;
    const cy = y + 138 + Math.floor(i / 2) * 132;
    buttons.push({ id: `level-${i}`, x: cx, y: cy, w: 384, h: 116 });
    const hover = game.mouse.x >= cx && game.mouse.x <= cx + 384 && game.mouse.y >= cy && game.mouse.y <= cy + 116;
    rr(ctx, cx, cy, 384, 116, 16);
    ctx.fillStyle = hover ? 'rgba(255,215,106,0.22)' : 'rgba(18,8,38,0.75)';
    ctx.fill();
    ctx.strokeStyle = lv.accent;
    ctx.lineWidth = hover ? 3.4 : 2.2;
    ctx.stroke();
    disc(ctx, cx + 42, cy + 42, 24, lv.accent);
    text(ctx, `${i + 1}`, cx + 42, cy + 43, 26, '#1d0b3d', 900);
    text(ctx, lv.name, cx + 80, cy + 34, 20.5, '#ffffff', 800, 'left');
    text(ctx, lv.tagline, cx + 80, cy + 60, 14.5, 'rgba(255,240,214,0.72)', 600, 'left');
    text(ctx, `${lv.diffs.length} differences · ${Math.floor(lv.seconds / 60)}:${String(lv.seconds % 60).padStart(2, '0')}`, cx + 80, cy + 86, 15, lv.accent, 800, 'left');
    if (game.completed.has(i)) text(ctx, '✓ DONE', cx + 356, cy + 34, 15, '#7ed957', 900, 'right');
  });
  text(ctx, 'Mouse or arrow keys + Enter · H for a hint (−100) · Wrong clicks cost a heart and 5 seconds', W / 2, y + 478, 15.5, 'rgba(255,240,214,0.7)', 600);
}

function drawEndCard() {
  const won = game.screen === 'won';
  const { y } = overlayCard(620, 400);
  if (won) {
    for (let i = 0; i < 5; i++) {
      star(ctx, W / 2 - 110 + i * 55, y + 66, i === 2 ? 30 : 22, '#ffd76a', -Math.PI / 2 + Math.sin(game.now * 3 + i) * 0.16);
    }
    text(ctx, 'SCENE COMPLETE!', W / 2, y + 128, 42, '#ffffff', 900);
    text(ctx, `All ${level().diffs.length} differences found in ${level().name}`, W / 2, y + 166, 18, 'rgba(255,240,214,0.88)', 600);
  } else {
    text(ctx, game.lives <= 0 ? 'OUT OF HEARTS' : 'TIME UP!', W / 2, y + 96, 42, '#ffffff', 900);
    text(ctx, `${remaining()} differences stayed hidden in ${level().name}`, W / 2, y + 140, 18, 'rgba(255,240,214,0.88)', 600);
  }
  const stats = [
    ['Score', `${game.score}`],
    ['Best streak', `×${Math.max(game.bestStreak, 1)}`],
    ['Time left', `${Math.floor(game.timeLeft / 60)}:${String(Math.floor(game.timeLeft % 60)).padStart(2, '0')}`],
    ['Scenes done', `${game.completed.size} / ${LEVELS.length}`],
  ];
  stats.forEach(([k, v], i) => {
    const cx = W / 2 - 240 + (i % 2) * 250;
    const cy = y + 214 + Math.floor(i / 2) * 54;
    text(ctx, k.toUpperCase(), cx, cy, 13, 'rgba(255,240,214,0.6)', 800, 'left');
    text(ctx, v, cx + 150, cy, 24, '#ffd76a', 900, 'left');
  });
  buttons.length = 0;
  if (won && game.levelIndex < LEVELS.length - 1) {
    drawButton('next', W / 2 - 260, y + 330, 240, 'NEXT SCENE ▶', '#7ed957');
  } else if (won) {
    drawButton('levels', W / 2 - 260, y + 330, 240, '▦ ALL SCENES', '#7ed957');
  } else {
    drawButton('retry', W / 2 - 260, y + 330, 240, '↻ TRY AGAIN', '#7ed957');
  }
  drawButton('levels', W / 2 + 20, y + 330, 240, '▦ LEVEL SELECT', '#ffb340');
}

function drawPaused() {
  const { y } = overlayCard(480, 260);
  text(ctx, '❚❚ PAUSED', W / 2, y + 76, 40, '#ffffff', 900);
  text(ctx, 'The lanterns wait. So do the differences.', W / 2, y + 122, 17, 'rgba(255,240,214,0.85)', 600);
  buttons.length = 0;
  drawButton('pause', W / 2 - 120, y + 168, 240, '▶ RESUME', '#7ed957');
}

function draw(t) {
  drawBackdrop();
  drawHud();
  for (const panel of PANELS) drawPanel(panel, t);
  drawBottomBar();
  drawParticles();
  if (game.screen === 'menu') drawMenu();
  else if (game.screen === 'won' || game.screen === 'lost') drawEndCard();
  else if (game.screen === 'paused') drawPaused();
}

// ---------- input ----------

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function pressButton(id) {
  sfx.click();
  if (id === 'hint') useHint();
  else if (id === 'levels') game.screen = 'menu';
  else if (id === 'pause') {
    if (game.screen === 'playing') game.screen = 'paused';
    else if (game.screen === 'paused') game.screen = 'playing';
  } else if (id === 'next') startLevel(game.levelIndex + 1, true);
  else if (id === 'retry') startLevel(game.levelIndex);
  else if (id.startsWith('level-')) startLevel(Number(id.slice(6)));
}

canvas.addEventListener('pointermove', (event) => {
  game.mouse = toGameCoords(event);
});

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGameCoords(event);
  game.mouse = { x, y };
  for (const b of [...buttons]) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (game.screen !== 'playing') return;
  PANELS.forEach((panel, i) => {
    const lx = x - panel.x;
    const ly = y - panel.y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) guess(i, lx, ly);
  });
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
  if (game.screen === 'menu' && ['1', '2', '3', '4'].includes(key)) {
    startLevel(Number(key) - 1);
    return;
  }
  if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') pressButton('pause');
  else if (key === 'l') game.screen = 'menu';
  else if (key === 'm') say(sfx.toggleMute() ? 'Sound off.' : 'Sound on.');
  else if (key === 'r' && game.screen !== 'menu') startLevel(game.levelIndex);
  else if ((key === 'enter' || key === ' ') && game.screen === 'playing') {
    guess(game.cursor.side, game.cursor.x, game.cursor.y);
  } else if (key.startsWith('arrow')) {
    game.cursor.visible = true;
    const step = event.shiftKey ? 42 : 16;
    if (key === 'arrowleft') game.cursor.x -= step;
    if (key === 'arrowright') game.cursor.x += step;
    if (key === 'arrowup') game.cursor.y -= step;
    if (key === 'arrowdown') game.cursor.y += step;
    // Crossing the middle gutter hops the magnifier to the other picture.
    if (game.cursor.x < 0 && game.cursor.side === 1) { game.cursor.side = 0; game.cursor.x = PANEL_W - 4; }
    if (game.cursor.x > PANEL_W && game.cursor.side === 0) { game.cursor.side = 1; game.cursor.x = 4; }
    game.cursor.x = Math.max(0, Math.min(PANEL_W, game.cursor.x));
    game.cursor.y = Math.max(0, Math.min(PANEL_H, game.cursor.y));
  }
});

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

// ---------- screenshot poses (shots.json) ----------
// ?shot=cover|aquarium|kitchen|win freezes a mid-hunt moment so the
// dossier screenshots show markers, counters and HUD exactly as played.
function poseShot(name) {
  game.shotMode = true;
  const poses = {
    cover: { level: 0, found: ['moon', 'firework', 'big-lantern', 'awning', 'cat'], score: 1250, streak: 3, time: 167, hint: 'sign-glyph', msg: 'The big lantern swapped its silk  +150   ·   7 to go' },
    aquarium: { level: 1, found: ['jelly', 'turtle', 'clownfish', 'chest'], score: 980, streak: 2, time: 203, hint: null, msg: 'The clownfish changed costume  +125   ·   8 to go' },
    kitchen: { level: 2, found: ['clock', 'pan', 'menu', 'lid', 'tomatoes'], score: 1410, streak: 4, time: 188, hint: 'herbs', msg: 'The broth pot lost its lid  +175   ·   6 to go' },
    win: { level: 3, found: LEVELS[3].diffs.map((df) => df.id), score: 2360, streak: 6, time: 94, hint: null, msg: 'Scene complete!' },
  };
  const pose = poses[name] || poses.cover;
  game.levelIndex = pose.level;
  game.found = new Set(pose.found);
  game.score = pose.score;
  game.streak = pose.streak;
  game.bestStreak = pose.streak;
  game.lives = 3;
  game.hints = 2;
  game.timeLeft = pose.time;
  game.screen = name === 'win' ? 'won' : 'playing';
  if (name === 'win') game.completed = new Set([0, 1, 2, 3]);
  game.message = pose.msg;
  game.messageAt = 0;
  if (pose.hint) {
    game.hintDiff = level().diffs.find((df) => df.id === pose.hint);
    game.hintUntil = 9999;
  }
  game.cursor = { side: 1, x: 300, y: 250, visible: false };
}

const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) poseShot(shotParam);
else startLevel(0), game.screen = 'menu';

// ---------- main loop ----------

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!game.shotMode) game.now += dt;
  else game.now = 2.4; // frozen, flattering moment for screenshots
  if (game.screen === 'playing' && !game.shotMode) {
    const before = Math.ceil(game.timeLeft);
    game.timeLeft -= dt;
    game.elapsed += dt;
    if (Math.ceil(game.timeLeft) !== before && game.timeLeft <= 10 && game.timeLeft > 0) sfx.tick();
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      game.screen = 'lost';
      sfx.lose();
      say('Time up! The twins keep their secrets… this time.');
    }
  }
  game.particles = game.particles.filter((p) => game.now - p.born <= p.life);
  game.floaters = game.floaters.filter((f) => game.now - f.born <= 1.3);
  game.wrongMarks = game.wrongMarks.filter((m) => game.now - m.born <= 0.9);
  draw(game.now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

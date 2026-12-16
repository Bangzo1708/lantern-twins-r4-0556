// Shared brushes for every scene painter: seeded randomness so both panels
// grow the identical garden of detail, plus the little shapes (lanterns,
// fish, leaves, stars) the four scenes are built from.

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function disc(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function glow(ctx, x, y, r, colour, alpha = 0.35) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A paper lantern: ribbed silk body, gold caps, tassel, warm halo.
export function lantern(ctx, x, y, w, colour, glyph = '') {
  const h = w * 0.82;
  glow(ctx, x, y, w * 1.5, colour, 0.4);
  ellipse(ctx, x, y, w / 2, h / 2, colour);
  ctx.save();
  ctx.strokeStyle = 'rgba(90,20,10,0.35)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * w * 0.5 + 2, h / 2 - 1, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ellipse(ctx, x - w * 0.16, y - h * 0.18, w * 0.2, h * 0.16, 'rgba(255,255,255,0.35)');
  rr(ctx, x - w * 0.2, y - h / 2 - 5, w * 0.4, 7, 2);
  ctx.fillStyle = '#8a5a1d';
  ctx.fill();
  rr(ctx, x - w * 0.2, y + h / 2 - 2, w * 0.4, 7, 2);
  ctx.fill();
  line(ctx, x, y + h / 2 + 5, x, y + h / 2 + 18, '#e8b34b', 2.5);
  for (let i = -2; i <= 2; i++) {
    line(ctx, x + i * 3, y + h / 2 + 12, x + i * 4, y + h / 2 + 26, '#d94f30', 1.6);
  }
  if (glyph) {
    ctx.fillStyle = 'rgba(70,16,8,0.85)';
    ctx.font = `700 ${Math.round(w * 0.42)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(glyph, x, y + 1);
  }
}

// A side-profile fish with tail, fin, stripes and a bright eye.
export function fish(ctx, x, y, size, body, stripe, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  poly(ctx, [[-size * 0.45, 0], [-size * 0.95, -size * 0.42], [-size * 0.95, size * 0.42]], stripe);
  ellipse(ctx, 0, 0, size * 0.62, size * 0.4, body);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.62, size * 0.4, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = stripe;
  for (const f of [-0.25, 0.12]) ctx.fillRect(f * size - size * 0.09, -size * 0.45, size * 0.18, size * 0.9);
  ctx.restore();
  poly(ctx, [[-size * 0.05, -size * 0.32], [size * 0.22, -size * 0.62], [size * 0.3, -size * 0.28]], stripe);
  disc(ctx, size * 0.36, -size * 0.1, size * 0.09, '#ffffff');
  disc(ctx, size * 0.39, -size * 0.1, size * 0.05, '#10222e');
  ctx.restore();
}

// A plump cat silhouette sitting upright, tail curled round its paws.
export function sittingCat(ctx, x, y, size, colour) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 0, 0, size * 0.42, size * 0.5, colour);
  disc(ctx, 0, -size * 0.52, size * 0.34, colour);
  poly(ctx, [[-size * 0.3, -size * 0.72], [-size * 0.34, -size * 1.02], [-size * 0.05, -size * 0.8]], colour);
  poly(ctx, [[size * 0.3, -size * 0.72], [size * 0.34, -size * 1.02], [size * 0.05, -size * 0.8]], colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = size * 0.16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(size * 0.34, size * 0.3, size * 0.34, Math.PI * 0.15, Math.PI * 1.05);
  ctx.stroke();
  disc(ctx, -size * 0.13, -size * 0.54, size * 0.045, '#ffd76a');
  disc(ctx, size * 0.13, -size * 0.54, size * 0.045, '#ffd76a');
  ctx.restore();
}

// One autumn leaf: a pointed oval with a centre vein.
export function leaf(ctx, x, y, size, colour, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.7, -size * 0.2, 0, size);
  ctx.quadraticCurveTo(-size * 0.7, -size * 0.2, 0, -size);
  ctx.fill();
  line(ctx, 0, -size * 0.8, 0, size * 1.15, 'rgba(90,40,10,0.6)', 1.4);
  ctx.restore();
}

export function bubble(ctx, x, y, r) {
  ctx.save();
  ctx.strokeStyle = 'rgba(210,245,255,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  disc(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.85)');
  ctx.restore();
}

export function text(ctx, str, x, y, size, colour, weight = 700, align = 'center') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

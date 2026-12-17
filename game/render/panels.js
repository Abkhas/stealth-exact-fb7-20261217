import { C } from './palette.js';

export function roundRectPath(ctx, x, y, w, h, r = 4) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

export function drawPanel(ctx, x, y, w, h, opts = {}) {
  const {
    fill = C.panel,
    border = C.border,
    radius = 4,
    lineWidth = 1,
    highlight = true,
    shadow = true,
  } = opts;
  ctx.save();
  if (shadow) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    roundRectPath(ctx, x + 1, y + 2, w, h, radius);
    ctx.fill();
  }
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (highlight) {
    ctx.save();
    roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(1, radius - 1));
    ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + Math.min(14, h));
    g.addColorStop(0, 'rgba(255,232,184,0.10)');
    g.addColorStop(1, 'rgba(255,232,184,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x + 1, y + 1, w - 2, Math.min(14, h));
    ctx.restore();
  }
  roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, radius);
  ctx.strokeStyle = border;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

export function drawPlate(ctx, x, y, w, h, opts = {}) {
  drawPanel(ctx, x, y, w, h, { radius: 3, shadow: false, ...opts });
}

export function drawBar(ctx, x, y, w, h, value, opts = {}) {
  const {
    track = '#261d15',
    fill = C.green,
    border = '#3c2f20',
    radius = 2,
    segments = 0,
    gap = 1,
  } = opts;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = track;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.stroke();
  const v = Math.max(0, Math.min(1, value));
  if (segments > 0) {
    const segW = (w - 2 - gap * (segments - 1)) / segments;
    const lit = Math.round(v * segments);
    for (let i = 0; i < segments; i++) {
      const sx = x + 1 + i * (segW + gap);
      ctx.fillStyle = i < lit ? fill : 'rgba(255,255,255,0.045)';
      ctx.fillRect(sx, y + 1, segW, h - 2);
    }
  } else if (v > 0) {
    ctx.save();
    roundRectPath(ctx, x + 1, y + 1, Math.max(0, (w - 2) * v), h - 2, Math.max(0, radius - 1));
    ctx.clip();
    ctx.fillStyle = fill;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
  }
  ctx.restore();
}

export function drawDivider(ctx, x1, y, x2, color = 'rgba(122,98,56,0.35)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y + 0.5);
  ctx.lineTo(x2, y + 0.5);
  ctx.stroke();
  ctx.restore();
}

export function drawDiamond(ctx, cx, cy, r, color = C.gold) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

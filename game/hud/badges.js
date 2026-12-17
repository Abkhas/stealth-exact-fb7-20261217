import { TONE } from '../render/palette.js';
import { sans, fitText } from '../render/fonts.js';
import { roundRectPath } from '../render/panels.js';

export function drawBadge(ctx, x, y, text, tone = 'dark', opts = {}) {
  const { align = 'left', size = 9, h = 16, padX = 7, weight = 'bold', maxW = 0 } = opts;
  const t = TONE[tone] || TONE.dark;
  ctx.save();
  ctx.font = sans(size, weight);
  let label = String(text);
  if (maxW > 0) label = fitText(ctx, label, maxW - padX * 2);
  const tw = ctx.measureText(label).width;
  const w = tw + padX * 2;
  let bx = x;
  if (align === 'center') bx = x - w / 2;
  else if (align === 'right') bx = x - w;
  roundRectPath(ctx, bx, y, w, h, 3);
  ctx.fillStyle = t.fill;
  ctx.fill();
  ctx.strokeStyle = t.border;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = t.text;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + padX, y + h / 2 + 0.5);
  ctx.restore();
  return w;
}

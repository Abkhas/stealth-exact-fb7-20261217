import { PLAY } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, italic, fitText } from '../render/fonts.js';
import { roundRectPath, drawBar } from '../render/panels.js';

function keyChip(ctx, x, y, key, h) {
  ctx.save();
  ctx.font = sans(9.5, 'bold');
  const tw = Math.max(12, ctx.measureText(key).width) + 12;
  roundRectPath(ctx, x, y, tw, h, 3);
  ctx.fillStyle = '#2a2016';
  ctx.fill();
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = C.amberCore;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(key, x + tw / 2, y + h / 2 + 0.5);
  ctx.restore();
  return tw;
}

export function drawPrompt(ctx, game) {
  const p = game.prompt || (game.exitPrompt ? { key: '→', text: game.exitPrompt } : null);
  if (!p) return;
  const cx = PLAY.x + PLAY.w / 2;
  const hasProgress = p.progress != null;
  const h = hasProgress ? 40 : 30;
  const y = PLAY.y + PLAY.h - h - 10;

  ctx.save();
  ctx.font = sans(11, 'bold');
  const text = fitText(ctx, p.text, 420);
  const tw = ctx.measureText(text).width;
  ctx.font = sans(9.5, 'bold');
  const kw = Math.max(12, ctx.measureText(p.key).width) + 12;
  const w = Math.max(140, kw + 10 + tw + 28);
  const x = cx - w / 2;

  roundRectPath(ctx, x, y, w, h, 5);
  ctx.fillStyle = 'rgba(16,12,9,0.93)';
  ctx.fill();
  ctx.strokeStyle = C.borderBright;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  const chipH = 18;
  keyChip(ctx, x + 12, y + (hasProgress ? 6 : (h - chipH) / 2), p.key, chipH);
  ctx.font = sans(11, 'bold');
  ctx.fillStyle = C.pale;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 12 + kw + 10, y + (hasProgress ? 6 + chipH / 2 : h / 2) + 0.5);

  if (hasProgress) {
    drawBar(ctx, x + 12, y + h - 11, w - 24, 5, p.progress, { fill: C.amber, border: '#3c2f20' });
  }
  ctx.restore();
}

export function drawToast(ctx, game) {
  const toast = game.toast;
  if (!toast) return;
  const a = Math.max(0, Math.min(1, toast.t / 0.35));
  const cx = PLAY.x + PLAY.w / 2;
  const y = PLAY.y + 10;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = sans(11, 'bold');
  const text = fitText(ctx, toast.text, 520);
  const tw = ctx.measureText(text).width;
  const w = tw + 32;
  const h = 28;
  const x = cx - w / 2;
  roundRectPath(ctx, x, y, w, h, 5);
  ctx.fillStyle = 'rgba(20,14,10,0.94)';
  ctx.fill();
  ctx.strokeStyle = C.amber;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = C.amberCore;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + h / 2 + 0.5);
  ctx.restore();
}

import { withAlpha } from './glow.js';

function easeOut(t) {
  return 1 - (1 - t) * (1 - t);
}

export function drawNoises(ctx, game) {
  for (const n of game.noises) {
    const t = 1 - n.life / n.maxLife;
    if (t < 0 || t > 1) continue;
    const r = Math.max(2, n.radius * easeOut(t));
    const a = (1 - t) * 0.55;
    const color = n.kind === 'spool' ? '#ffd68c' : n.kind === 'snuff' ? '#e6ddc8' : '#e8d9ae';
    ctx.save();
    ctx.strokeStyle = withAlpha(color, a);
    ctx.lineWidth = n.kind === 'spool' ? 2 : 1.2;
    ctx.setLineDash(n.kind === 'step' ? [4, 5] : []);
    ctx.beginPath();
    ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
    ctx.stroke();
    if (n.kind === 'spool') {
      ctx.setLineDash([]);
      ctx.strokeStyle = withAlpha(color, a * 0.5);
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawFxRings(ctx, game) {
  for (const f of game.fx) {
    if (f.type !== 'ring') continue;
    const t = 1 - f.life / f.maxLife;
    if (t < 0 || t > 1) continue;
    const r = f.r0 + (f.r1 - f.r0) * easeOut(t);
    const a = (1 - t) * 0.85;
    ctx.save();
    ctx.strokeStyle = withAlpha(f.color || '#ffd68c', a);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

import { drawGlow, withAlpha } from './glow.js';

export function drawClouds(ctx, game) {
  for (const c of game.clouds) {
    const life = c.maxLife ? c.life / c.maxLife : 1;
    const a = Math.min(1, life * 2.2);
    ctx.save();
    drawGlow(ctx, c.x, c.y, c.r * 1.15, '#e6ddc8', 0.22 * a, 0.55);
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + c.x * 0.01;
      const rr = c.r * (0.34 + 0.16 * ((i * 37) % 5) / 5);
      const px = c.x + Math.cos(ang) * c.r * 0.42;
      const py = c.y + Math.sin(ang) * c.r * 0.42;
      ctx.fillStyle = withAlpha('#e6ddc8', 0.16 * a);
      ctx.beginPath();
      ctx.arc(px, py, rr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = withAlpha('#e6ddc8', 0.25 * a);
    ctx.setLineDash([3, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawProjectiles(ctx, game) {
  for (const pr of game.projectiles) {
    ctx.save();
    if (pr.kind === 'spool') {
      ctx.translate(pr.x, pr.y);
      ctx.rotate(Math.atan2(pr.vy, pr.vx) + (pr.life * 14));
      ctx.fillStyle = '#c9a24a';
      ctx.fillRect(-4, -3, 8, 6);
      ctx.fillStyle = '#8a5a2a';
      ctx.fillRect(-5, -4, 2, 8);
      ctx.fillRect(3, -4, 2, 8);
    } else {
      drawGlow(ctx, pr.x, pr.y, 12, '#e6ddc8', 0.5, 0.4);
      ctx.fillStyle = withAlpha('#e6ddc8', 0.7);
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

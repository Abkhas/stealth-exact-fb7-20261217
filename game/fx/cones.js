import { WARDEN_TUNE } from '../data/tuning.js';
import { raycast } from '../world/collision.js';
import { withAlpha } from './glow.js';

export function coneRange(game) {
  const lit = game.lamplight && game.lamplight.level >= 1;
  return WARDEN_TUNE.coneRange * (lit ? WARDEN_TUNE.litRangeMul : 1);
}

export function drawVisionCone(ctx, game, w, range) {
  const world = game.world;
  const half = WARDEN_TUNE.coneHalf;
  const steps = 14;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = w.angle - half + (half * 2 * i) / steps;
    const d = raycast(world, w.x, w.y, a, range);
    pts.push({ x: w.x + Math.cos(a) * d, y: w.y + Math.sin(a) * d });
  }
  const hot = w.seesPlayer;
  const searching = w.state === 'searching' || w.state === 'suspicious';
  const inner = hot ? '#ff5a6a' : searching ? '#ffb04a' : '#ffbe5a';
  const outer = hot ? '#ff2a3a' : searching ? '#ff8a2a' : '#ff9a3a';

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w.x, w.y);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.closePath();
  const g = ctx.createRadialGradient(w.x, w.y, 6, w.x, w.y, range);
  g.addColorStop(0, withAlpha(inner, hot ? 0.42 : 0.30));
  g.addColorStop(0.55, withAlpha(outer, hot ? 0.20 : 0.14));
  g.addColorStop(1, withAlpha(outer, 0));
  ctx.fillStyle = g;
  ctx.fill();

  ctx.strokeStyle = withAlpha(inner, hot ? 0.75 : 0.42);
  ctx.lineWidth = hot ? 1.6 : 1;
  ctx.beginPath();
  ctx.moveTo(w.x, w.y);
  ctx.lineTo(pts[0].x, pts[0].y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w.x, w.y);
  ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.strokeStyle = withAlpha(inner, hot ? 0.5 : 0.22);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

export function drawLantern(ctx, w, t = 0) {
  const flick = 0.92 + 0.08 * Math.sin(t * 9 + w.x * 0.05);
  const x = w.x + Math.cos(w.angle) * 9;
  const y = w.y + Math.sin(w.angle) * 9;
  ctx.save();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(w.x + Math.cos(w.angle) * 4, w.y + Math.sin(w.angle) * 4);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.fillStyle = w.seesPlayer ? '#ff6a6a' : '#ffd68c';
  ctx.beginPath();
  ctx.arc(x, y, 3.2 * flick, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a12';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

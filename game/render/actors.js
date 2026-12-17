import { C } from './palette.js';
import { sans } from './fonts.js';
import { wardenTone } from '../systems/suspicion.js';
import { withAlpha } from '../fx/glow.js';

export function drawPlayer(ctx, game, t = 0) {
  const p = game.player;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 7, 9, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (p.sneaking) {
    ctx.strokeStyle = 'rgba(126,231,135,0.5)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 12.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const hidden = game.clouds && game.clouds.some((c) => Math.hypot(c.x - p.x, c.y - p.y) < c.r);
  ctx.globalAlpha = hidden ? 0.6 : 1;

  const bob = p.moving ? Math.sin(t * 12) * 0.8 : 0;
  const x = p.x;
  const y = p.y + bob;
  ctx.fillStyle = '#22384a';
  ctx.strokeStyle = '#8fd0e6';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const fx = x + Math.cos(p.angle) * 3.4;
  const fy = y + Math.sin(p.angle) * 3.4;
  ctx.fillStyle = C.cream;
  ctx.beginPath();
  ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = C.pale;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(p.angle) * 10, y + Math.sin(p.angle) * 10);
  ctx.lineTo(x + Math.cos(p.angle) * 14.5, y + Math.sin(p.angle) * 14.5);
  ctx.stroke();
  ctx.restore();
}

export function drawWarden(ctx, w, t = 0) {
  const tone = wardenTone(w);
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(w.x, w.y + 8, 10, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (w.seesPlayer) {
    const pulse = 0.6 + 0.4 * Math.sin(t * 10);
    ctx.strokeStyle = withAlpha(C.red, 0.85 * pulse);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w.x, w.y, 14.5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (w.state === 'searching' || w.state === 'suspicious') {
    ctx.strokeStyle = 'rgba(255,190,90,0.65)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(w.x, w.y, 13.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = w.color || '#7a3a2e';
  ctx.strokeStyle = C.pale;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(w.x, w.y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const fx = w.x + Math.cos(w.angle) * 4;
  const fy = w.y + Math.sin(w.angle) * 4;
  ctx.fillStyle = '#1a1410';
  ctx.beginPath();
  ctx.arc(w.x, w.y, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.cream;
  ctx.beginPath();
  ctx.arc(fx, fy, 2.3, 0, Math.PI * 2);
  ctx.fill();

  if (w.state === 'searching' || w.state === 'suspicious') {
    ctx.font = sans(11, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1a1410';
    ctx.fillText('?', w.x + 11, w.y - 11);
    ctx.fillStyle = C.amber;
    ctx.fillText('?', w.x + 10, w.y - 12);
  }

  const label = w.seesPlayer ? '!' : w.name;
  ctx.font = sans(8, 'bold');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(8,5,4,0.85)';
  ctx.fillText(label, w.x + 1, w.y + 21);
  ctx.fillStyle = tone === 'red' ? '#ff9aa2' : tone === 'amber' ? C.amberCore : C.muted;
  ctx.fillText(label, w.x, w.y + 20);
  ctx.restore();
}

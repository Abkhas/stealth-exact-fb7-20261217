import { C } from './palette.js';

function line(ctx, x1, y1, x2, y2, color, lw = 1.4) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function circle(ctx, cx, cy, r, fill, stroke, lw = 1.2) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function drawIcon(ctx, name, cx, cy, size = 16, color = C.gold, accent = C.amber) {
  const s = size / 16;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  switch (name) {
    case 'lantern':
      line(ctx, 0, -8, 0, -5, color, 1.3);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-4, -5, 8, 10);
      line(ctx, -5, -5, 5, -5, color, 1.6);
      line(ctx, -4, 5, 4, 5, color, 1.6);
      circle(ctx, 0, 0, 2.2, accent, null);
      break;
    case 'warden':
      circle(ctx, -2.5, 0, 4.2, '#5a2a2a', color, 1.2);
      circle(ctx, 3.5, 0, 1.8, accent, null);
      line(ctx, -2.5, -4.2, -2.5, -6.5, color, 1.2);
      ctx.beginPath();
      ctx.moveTo(5.5, -4.5);
      ctx.lineTo(13, 0);
      ctx.lineTo(5.5, 4.5);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,190,90,0.32)';
      ctx.fill();
      break;
    case 'bale':
      ctx.fillStyle = C.baleA;
      ctx.fillRect(-7, -5, 14, 8);
      ctx.fillStyle = C.baleB;
      ctx.fillRect(-7, -7, 14, 3);
      ctx.strokeStyle = C.baleStrap;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-7, -7, 14, 10);
      line(ctx, -3, -7, -3, 3, C.baleStrap, 1.2);
      line(ctx, 3, -7, 3, 3, C.baleStrap, 1.2);
      break;
    case 'eye':
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.quadraticCurveTo(0, -7, 8, 0);
      ctx.quadraticCurveTo(0, 7, -8, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(216,184,120,0.18)';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      circle(ctx, 0, 0, 2.6, accent, C.ink, 1);
      break;
    case 'foot':
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(-3, 2, 2.4, 4.2, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(4, -2, 2.4, 4.2, 0.25, 0, Math.PI * 2);
      ctx.fill();
      circle(ctx, -4.5, -4.5, 1.2, color, null);
      circle(ctx, 5.5, -8, 1.2, color, null);
      break;
    case 'spool':
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-5, -6, 10, 12);
      line(ctx, -6.5, -6, 6.5, -6, color, 1.8);
      line(ctx, -6.5, 6, 6.5, 6, color, 1.8);
      line(ctx, -5, -2, 5, -2, accent, 1.1);
      line(ctx, -5, 1, 5, 1, accent, 1.1);
      line(ctx, -5, 4, 5, 4, accent, 1.1);
      break;
    case 'lint':
      ctx.fillStyle = 'rgba(230,221,200,0.28)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(-4, 2, 4, 0, Math.PI * 2);
      ctx.arc(1, -2, 5, 0, Math.PI * 2);
      ctx.arc(5, 2, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'pick':
      line(ctx, -6, 6, 4, -4, color, 1.8);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(4, -4, 4, -1.2, 1.7);
      ctx.stroke();
      line(ctx, -7, 7, -4, 7, accent, 1.4);
      line(ctx, -7, 7, -7, 4, accent, 1.4);
      break;
    case 'silk':
      ctx.fillStyle = C.baleA;
      ctx.fillRect(-6, -4, 12, 8);
      ctx.fillStyle = C.baleB;
      ctx.fillRect(-6, -6, 12, 3);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-6, -6, 12, 10);
      line(ctx, -2, -6, -2, 4, C.baleStrap, 1);
      line(ctx, 2, -6, 2, 4, C.baleStrap, 1);
      break;
    case 'bell':
      ctx.fillStyle = 'rgba(216,184,120,0.22)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.quadraticCurveTo(-5, -6, 0, -6);
      ctx.quadraticCurveTo(5, -6, 6, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      circle(ctx, 0, 6, 1.5, accent, null);
      break;
    case 'cart':
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-8, -4, 16, 8);
      circle(ctx, -4, 4.5, 2.2, C.ink, color, 1.2);
      circle(ctx, 4, 4.5, 2.2, C.ink, color, 1.2);
      line(ctx, -8, 0, 8, 0, accent, 1.1);
      break;
    case 'lock':
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-5, -1, 10, 8);
      ctx.beginPath();
      ctx.arc(0, -1, 4, Math.PI, 0);
      ctx.stroke();
      circle(ctx, 0, 3, 1.4, accent, null);
      break;
    case 'key':
      circle(ctx, -4, 0, 3, null, color, 1.5);
      line(ctx, -1, 0, 8, 0, color, 1.6);
      line(ctx, 5, 0, 5, 3, color, 1.4);
      line(ctx, 8, 0, 8, 3, color, 1.4);
      break;
    case 'check':
      line(ctx, -5, 0, -1, 4, color, 2);
      line(ctx, -1, 4, 6, -5, color, 2);
      break;
    case 'play':
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-3, -5);
      ctx.lineTo(5, 0);
      ctx.lineTo(-3, 5);
      ctx.closePath();
      ctx.fill();
      break;
    case 'triangle':
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -3.5);
      ctx.lineTo(3.5, 2.5);
      ctx.lineTo(-3.5, 2.5);
      ctx.closePath();
      ctx.fill();
      break;
    case 'diamond':
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 5);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      break;
    default:
      circle(ctx, 0, 0, 4, null, color, 1.4);
  }
  ctx.restore();
}

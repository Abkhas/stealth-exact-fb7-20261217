import { LAMP_TUNE } from '../data/tuning.js';
import { C } from './palette.js';
import { drawIcon } from './icons.js';
import { drawGlow, withAlpha } from '../fx/glow.js';
import { roundRectPath } from './panels.js';

function drawLamp(ctx, lamp, t) {
  const { x, y } = lamp;
  if (lamp.lit) {
    const flick = 0.94 + 0.06 * Math.sin(t * 5 + x * 0.03);
    drawGlow(ctx, x, y, LAMP_TUNE.radius * 1.45, '#ffbe5a', 0.07 * flick, 0.3);
    drawGlow(ctx, x, y, LAMP_TUNE.radius, '#ffbe5a', 0.15 * flick, 0.35);
    drawGlow(ctx, x, y, 30, '#ffd68c', 0.22 * flick, 0.4);
  }
  ctx.save();
  ctx.fillStyle = '#2a1d12';
  ctx.strokeStyle = '#5a4526';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x, y, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (lamp.lit) {
    ctx.fillStyle = C.amberCore;
    ctx.beginPath();
    ctx.arc(x, y, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    ctx.fillStyle = '#3a2c1c';
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBale(ctx, b) {
  const x = b.x - b.hw;
  const y = b.y - b.hh;
  const w = b.hw * 2;
  const h = b.hh * 2;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(b.x + 1, b.y + b.hh + 1, b.hw + 2, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  roundRectPath(ctx, x, y, w, h, 2.5);
  ctx.fillStyle = C.baleA;
  ctx.fill();
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 2.5);
  ctx.clip();
  ctx.fillStyle = C.baleB;
  ctx.fillRect(x, y, w, 6);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x, y + h - 4, w, 4);
  ctx.fillStyle = C.baleStrap;
  ctx.fillRect(b.x - 5.5, y, 2, h);
  ctx.fillRect(b.x + 3.5, y, 2, h);
  ctx.restore();
  roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 2.5);
  ctx.strokeStyle = 'rgba(20,14,10,0.75)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

function drawLoomProp(ctx, b, masking) {
  const x = b.x - b.hw;
  const y = b.y - b.hh;
  const w = b.hw * 2;
  const h = b.hh * 2;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(x - 1, y + h, w + 2, 4);
  ctx.fillStyle = C.wood;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.woodLight;
  ctx.fillRect(x, y, w, 2.5);
  ctx.fillRect(x, y + h - 2.5, w, 2.5);
  ctx.strokeStyle = masking ? withAlpha('#ffd68c', 0.8) : withAlpha(C.cream, 0.32);
  ctx.lineWidth = 1;
  for (let i = 1; i <= 6; i++) {
    const tx = x + (w * i) / 7;
    ctx.beginPath();
    ctx.moveTo(tx, y + 3);
    ctx.lineTo(tx, y + h - 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(15,10,8,0.8)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.restore();
}

function drawShelf(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(s.x - 15, s.y + 6, 30, 4);
  ctx.fillStyle = C.wood;
  ctx.fillRect(s.x - 15, s.y - 8, 30, 15);
  ctx.fillStyle = C.woodLight;
  ctx.fillRect(s.x - 15, s.y - 8, 30, 2.5);
  ctx.strokeStyle = 'rgba(15,10,8,0.8)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(s.x - 14.5, s.y - 7.5, 29, 14);
  drawIcon(ctx, 'spool', s.x - 8, s.y, 11, C.gold, C.amber);
  drawIcon(ctx, 'lint', s.x, s.y, 11, C.cream, C.amber);
  drawIcon(ctx, 'pick', s.x + 8, s.y, 11, C.gold, C.amber);
  ctx.restore();
}

function drawBellProp(ctx, bell, t) {
  const x = bell.x;
  const y = bell.y;
  ctx.save();
  ctx.strokeStyle = C.woodLight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 11, y + 8);
  ctx.lineTo(x - 11, y - 11);
  ctx.lineTo(x + 11, y - 11);
  ctx.lineTo(x + 11, y + 8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(15,10,8,0.7)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 12.5, y - 12.5, 25, 21);
  if (bell.pulse > 0) {
    drawGlow(ctx, x, y - 2, 34, '#ffd68c', 0.35 * bell.pulse, 0.4);
  }
  const swing = bell.pulse > 0 ? Math.sin(t * 22) * 0.25 * bell.pulse : 0;
  ctx.translate(x, y - 10);
  ctx.rotate(swing);
  drawIcon(ctx, 'bell', 0, 7, 16, bell.cooldown > 0 && bell.pulse <= 0 ? '#8a744a' : C.gold, bell.cooldown > 0 && bell.pulse <= 0 ? '#6b5a36' : C.amber);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(x - 12, y + 9, 24, 3);
  ctx.restore();
}

function drawSluiceProp(ctx, s, open, t) {
  const x = s.x;
  const y = s.y;
  ctx.save();
  ctx.fillStyle = C.water;
  ctx.fillRect(x - 13, y - 13, 26, 26);
  ctx.strokeStyle = C.waterLight;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x - 12.5, y - 12.5, 25, 25);
  ctx.strokeStyle = 'rgba(62,86,94,0.7)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 2; i++) {
    const yy = y + 3 + i * 6;
    ctx.beginPath();
    ctx.moveTo(x - 10, yy);
    ctx.quadraticCurveTo(x - 4, yy - 2, x + 1, yy);
    ctx.quadraticCurveTo(x + 6, yy + 2, x + 11, yy);
    ctx.stroke();
  }
  if (open) {
    drawGlow(ctx, x, y, 30, '#ff8fb5', 0.28, 0.4);
    ctx.fillStyle = C.baleA;
    ctx.fillRect(x - 8, y - 4, 16, 9);
    ctx.fillStyle = C.pinkSoft;
    ctx.fillRect(x - 8, y - 6, 16, 3);
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 8, y - 6, 16, 11);
    ctx.fillStyle = C.woodLight;
    ctx.fillRect(x - 13, y - 13, 26, 4);
  } else {
    ctx.fillStyle = C.wood;
    ctx.fillRect(x - 13, y - 13, 26, 3);
    ctx.fillStyle = C.woodLight;
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 10, y - 6 + i * 4, 20, 2);
    ctx.strokeStyle = 'rgba(15,10,8,0.8)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 12.5, y - 12.5, 25, 25);
    drawIcon(ctx, 'lock', x + 9, y + 8, 10, C.gold, C.amber);
  }
  ctx.restore();
}

function drawEyeProp(ctx, eye, t) {
  const x = eye.x;
  const y = eye.y;
  ctx.save();
  if (eye.pulse > 0) drawGlow(ctx, x, y, 40, '#ff5a6a', 0.4 * eye.pulse, 0.4);
  ctx.fillStyle = '#3a2c14';
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const hot = eye.cooldown > 0;
  ctx.fillStyle = hot ? C.red : C.amber;
  ctx.beginPath();
  ctx.arc(x, y, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.ink;
  ctx.beginPath();
  ctx.arc(x, y, 1.3, 0, Math.PI * 2);
  ctx.fill();
  if (eye.fill > 0.01) {
    ctx.strokeStyle = C.red;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, 11, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, eye.fill));
    ctx.stroke();
  }
  ctx.restore();
}

function drawCartProp(ctx, cart, t) {
  const x = cart.x;
  const y = cart.y;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath();
  ctx.ellipse(x + 1, y + 12, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (cart.moving) {
    ctx.strokeStyle = 'rgba(230,221,200,0.28)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x - 20 - i * 4, y - 6 + i * 6);
      ctx.lineTo(x - 14 - i * 4, y - 6 + i * 6);
      ctx.stroke();
    }
  }
  roundRectPath(ctx, x - 15, y - 10, 30, 20, 3);
  ctx.fillStyle = C.wood;
  ctx.fill();
  ctx.save();
  roundRectPath(ctx, x - 15, y - 10, 30, 20, 3);
  ctx.clip();
  ctx.fillStyle = C.woodLight;
  ctx.fillRect(x - 15, y - 10, 30, 4);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(x - 15, y + 6, 30, 4);
  ctx.restore();
  roundRectPath(ctx, x - 14.5, y - 9.5, 29, 19, 3);
  ctx.strokeStyle = 'rgba(15,10,8,0.85)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const bx = x - 8 + i * 8;
    ctx.fillStyle = i === 1 ? C.pinkSoft : C.baleA;
    ctx.beginPath();
    ctx.arc(bx, y - 1, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,10,8,0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    ctx.arc(bx, y - 1, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#241a12';
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1.2;
  for (const wx of [x - 10, x + 10]) {
    ctx.beginPath();
    ctx.arc(wx, y + 10, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawPickup(ctx, it, t) {
  const bob = Math.sin(t * 2.4 + it.x * 0.05) * 1.5;
  const x = it.x;
  const y = it.y + bob;
  ctx.save();
  if (it.kind === 'silk') {
    drawGlow(ctx, x, y, 20, '#ff8fb5', 0.22, 0.4);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, it.y + 7, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    roundRectPath(ctx, x - 8, y - 5, 16, 10, 2.5);
    ctx.fillStyle = C.baleA;
    ctx.fill();
    ctx.fillStyle = C.pinkSoft;
    ctx.fillRect(x - 8, y - 5, 16, 3);
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 1.1;
    roundRectPath(ctx, x - 7.5, y - 4.5, 15, 9, 2.5);
    ctx.stroke();
    ctx.fillStyle = C.baleStrap;
    ctx.fillRect(x - 1, y - 5, 2, 10);
  } else {
    drawGlow(ctx, x, y, 16, '#ffd68c', 0.24, 0.4);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, it.y + 6, 7, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.gold;
    ctx.strokeStyle = '#6b4a1e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6b4a1e';
    ctx.font = 'bold 8px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', x, y + 0.5);
  }
  ctx.restore();
}

export function drawProps(ctx, world, game, t = 0) {
  if (world.exit) {
    drawGlow(ctx, world.exit.x, world.exit.y, 52, '#39d5e8', 0.2, 0.35);
  }
  for (const lamp of world.lamps) {
    if (lamp.lit) {
      drawGlow(ctx, lamp.x, lamp.y, LAMP_TUNE.radius * 1.45, '#ffbe5a', 0.07, 0.3);
      drawGlow(ctx, lamp.x, lamp.y, LAMP_TUNE.radius, '#ffbe5a', 0.15, 0.35);
    }
  }
  for (const b of world.bales) drawBale(ctx, b);
  for (const b of world.blockers) {
    if (b.kind === 'loom') drawLoomProp(ctx, b, game.loom && game.loom.masking);
  }
  if (world.shelf) drawShelf(ctx, world.shelf);
  if (world.sluice) drawSluiceProp(ctx, world.sluice, world.sluice.open, t);
  if (world.bell) drawBellProp(ctx, world.bell, t);
  if (game.eye) drawEyeProp(ctx, game.eye, t);
  if (game.cart) drawCartProp(ctx, game.cart, t);
  for (const it of world.pickups) {
    if (!it.taken) drawPickup(ctx, it, t);
  }
  for (const lamp of world.lamps) drawLamp(ctx, lamp, t);
}

import { EYE_TUNE, ALARM_TUNE } from '../data/tuning.js';
import { hasLOS } from '../world/collision.js';
import { alertWarden } from '../actors/warden.js';

export function createEye(world) {
  if (!world.eye) return null;
  return { x: world.eye.x, y: world.eye.y, fill: 0, cooldown: 0, pulse: 0 };
}

export function updateEye(eye, game, dt) {
  if (!eye) return;
  if (eye.cooldown > 0) eye.cooldown = Math.max(0, eye.cooldown - dt);
  if (eye.pulse > 0) eye.pulse = Math.max(0, eye.pulse - dt * 1.4);
  if (eye.cooldown > 0) {
    eye.fill = Math.max(0, eye.fill - dt * 1.2);
    return;
  }
  const p = game.player;
  const d = Math.hypot(p.x - eye.x, p.y - eye.y);
  const hidden = game.clouds.some((c) => Math.hypot(c.x - p.x, c.y - p.y) < c.r);
  const sees = d <= EYE_TUNE.radius && !hidden && hasLOS(game.world, eye.x, eye.y, p.x, p.y);
  if (sees) {
    eye.fill += dt / EYE_TUNE.fill;
    if (eye.fill >= 1) triggerEye(eye, game);
  } else {
    eye.fill = Math.max(0, eye.fill - dt * 0.9);
  }
}

function triggerEye(eye, game) {
  eye.fill = 0;
  eye.cooldown = EYE_TUNE.cooldown;
  eye.pulse = 1;
  game.alarm.value = Math.min(1, game.alarm.value + ALARM_TUNE.eyeKick);
  const p = game.player;
  for (const w of game.wardens) {
    if (w.seesPlayer) continue;
    if (Math.hypot(w.x - eye.x, w.y - eye.y) > EYE_TUNE.callRadius) continue;
    w.lastKnown = { x: p.x, y: p.y };
    if (w.state === 'searching') {
      w.goal = { x: p.x, y: p.y };
      w.path = null;
    } else {
      alertWarden(game, w);
      w.search = 0.8;
    }
  }
  game.toast = { text: 'The brass eye wakes — wardens called.', t: 2.8 };
  game.fx.push({ type: 'ring', x: eye.x, y: eye.y, r0: 10, r1: 90, life: 0.7, maxLife: 0.7, color: '#ff5a6a' });
  if (game.hooks.onEye) game.hooks.onEye();
}

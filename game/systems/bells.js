import { BELL_TUNE } from '../data/tuning.js';
import { swapRoutes } from '../actors/warden.js';

export function nearestBell(game) {
  const b = game.world.bell;
  if (!b || b.cooldown > 0) return null;
  const p = game.player;
  if (Math.hypot(b.x - p.x, b.y - p.y) > BELL_TUNE.dist) return null;
  return b;
}

export function updateBell(bell, dt) {
  if (!bell) return;
  if (bell.cooldown > 0) bell.cooldown = Math.max(0, bell.cooldown - dt);
  if (bell.pulse > 0) bell.pulse = Math.max(0, bell.pulse - dt * 1.6);
}

export function ringBell(game) {
  const b = game.world.bell;
  const pair = game.round.bellPair;
  if (!b || !pair || b.cooldown > 0) return false;
  const a = game.wardens.find((w) => w.name === pair[0]);
  const c = game.wardens.find((w) => w.name === pair[1]);
  if (!a || !c) return false;
  swapRoutes(a, c);
  b.cooldown = BELL_TUNE.cooldown;
  b.pulse = 1;
  game.bellsRung++;
  game.toast = { text: `Bell rung — ${a.name} and ${c.name} trade rounds.`, t: 2.6 };
  game.fx.push({ type: 'ring', x: b.x, y: b.y, r0: 8, r1: 70, life: 0.7, maxLife: 0.7, color: '#ffd68c' });
  if (game.hooks.onBell) game.hooks.onBell();
  return true;
}

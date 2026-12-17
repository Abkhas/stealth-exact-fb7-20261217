import { PICK_TUNE } from '../data/tuning.js';
import { openDoorAt } from '../world/doors.js';

export function nearestLock(game) {
  const p = game.player;
  let best = null;
  let bd = PICK_TUNE.dist;
  for (const d of game.world.doors) {
    if (!d.locked || d.open) continue;
    const dist = Math.hypot(d.x - p.x, d.y - p.y);
    if (dist < bd) {
      bd = dist;
      best = d;
    }
  }
  return best;
}

export function updatePickLock(game, dt, holding) {
  const lock = nearestLock(game);
  if (!lock || game.tools.pick <= 0) {
    game.lockProgress = Math.max(0, game.lockProgress - dt * 2);
    return 0;
  }
  if (holding) {
    game.lockProgress += dt / PICK_TUNE.hold;
    if (game.lockProgress >= 1) {
      game.lockProgress = 0;
      lock.locked = false;
      openDoorAt(game.world, lock);
      game.tools.pick--;
      game.toast = { text: 'The lock gives. The way is open.', t: 2.2 };
      game.fx.push({ type: 'ring', x: lock.x, y: lock.y, r0: 4, r1: 30, life: 0.5, maxLife: 0.5, color: '#ffd68c' });
      if (game.hooks.onLock) game.hooks.onLock();
    }
  } else {
    game.lockProgress = Math.max(0, game.lockProgress - dt * 1.5);
  }
  return game.lockProgress;
}

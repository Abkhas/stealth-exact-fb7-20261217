import { alertWarden } from '../actors/warden.js';

export function emitNoise(game, x, y, radius, kind = 'step') {
  const n = { x, y, radius, kind, life: 0.55, maxLife: 0.55 };
  game.noises.push(n);
  for (const w of game.wardens) {
    if (w.seesPlayer) continue;
    const d = Math.hypot(w.x - x, w.y - y);
    if (d > radius) continue;
    w.lastKnown = { x, y };
    if (w.state === 'searching') {
      w.goal = { x, y };
      w.path = null;
      w.waitT = 0.8;
    } else if (w.state === 'rounds' || w.state === 'suspicious' || w.state === 'returning') {
      alertWarden(game, w);
      w.search = 0.7;
    }
  }
  if (game.hooks.onNoise) game.hooks.onNoise(n);
  return n;
}

export function updateNoises(game, dt) {
  if (!game.noises.length) return;
  for (const n of game.noises) n.life -= dt;
  game.noises = game.noises.filter((n) => n.life > 0);
}

import { TAKE_TUNE, COIN_VALUE } from '../data/tuning.js';

export function nearestPickup(game) {
  const p = game.player;
  let best = null;
  let bd = TAKE_TUNE.dist;
  for (const it of game.world.pickups) {
    if (it.taken) continue;
    const d = Math.hypot(it.x - p.x, it.y - p.y);
    if (d < bd) {
      bd = d;
      best = it;
    }
  }
  return best;
}

export function takePickup(game, it) {
  if (!it || it.taken) return false;
  it.taken = true;
  game.stats.pickups++;
  if (it.kind === 'silk') {
    game.silk++;
    game.toast = { text: `Silk bolt taken (${game.silk}/${game.silkTotal}).`, t: 1.8 };
  } else if (it.kind === 'coin') {
    game.money += COIN_VALUE;
    game.toast = { text: `Coin purse taken (+$${COIN_VALUE}).`, t: 1.8 };
  }
  game.fx.push({ type: 'ring', x: it.x, y: it.y, r0: 3, r1: 22, life: 0.4, maxLife: 0.4, color: '#ffd68c' });
  if (game.hooks.onPickup) game.hooks.onPickup(it);
  return true;
}

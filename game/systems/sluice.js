import { SLUICE_TUNE } from '../data/tuning.js';

export function nearestSluice(game) {
  const s = game.world.sluice;
  if (!s) return null;
  const p = game.player;
  if (Math.hypot(s.x - p.x, s.y - p.y) > SLUICE_TUNE.dist) return null;
  return s;
}

export function openSluice(game) {
  const s = game.world.sluice;
  if (!s || s.open) return false;
  s.open = true;
  game.hasPrize = true;
  game.prize = true;
  game.sluiceProgress = 0;
  game.toast = { text: 'The sluice lifts — Moonmoth Silk is yours.', t: 3.0 };
  game.fx.push({ type: 'ring', x: s.x, y: s.y, r0: 6, r1: 64, life: 0.8, maxLife: 0.8, color: '#39d5e8' });
  if (game.hooks.onSluice) game.hooks.onSluice();
  return true;
}

export function updateSluiceHold(game, dt, holding) {
  const s = game.world.sluice;
  if (!s || s.open || game.hasPrize) {
    game.sluiceProgress = 0;
    return 0;
  }
  const near = nearestSluice(game);
  if (holding && near) {
    game.sluiceProgress += dt / SLUICE_TUNE.hold;
    if (game.sluiceProgress >= 1) openSluice(game);
  } else {
    game.sluiceProgress = Math.max(0, game.sluiceProgress - dt * 1.5);
  }
  return game.sluiceProgress;
}

import { NOISE_TUNE } from '../data/tuning.js';
import { isRugAt } from '../world/rooms.js';
import { emitNoise } from './noise.js';

export function footfallInfo(game) {
  const p = game.player;
  if (!p.moving) return { label: 'SOFT', tone: 'green', radius: 0, masked: false };
  if (p.sneaking) return { label: 'SOFT', tone: 'green', radius: NOISE_TUNE.sneakRadius, masked: false };
  if (isRugAt(game.world, p.x, p.y)) return { label: 'SOFT', tone: 'green', radius: NOISE_TUNE.rugRadius, masked: false };
  return { label: 'CLATTER', tone: 'amber', radius: NOISE_TUNE.walkRadius, masked: false };
}

export function onPlayerStep(game) {
  game.stats.steps++;
  if (game.loom.masking) {
    game.footfall = { ...footfallInfo(game), label: game.player.sneaking ? 'SOFT' : 'CLATTER', masked: true };
    return null;
  }
  const info = footfallInfo(game);
  game.footfall = info;
  if (game.hooks.onStep) game.hooks.onStep(info);
  return emitNoise(game, game.player.x, game.player.y, info.radius, 'step');
}

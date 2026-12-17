import { LAMP_TUNE } from '../data/tuning.js';
import { lamplightAt, lamplightLabel, lamplightTone } from '../world/lightMap.js';

export function updateLamplight(game) {
  const info = lamplightAt(game.world, game.player.x, game.player.y);
  game.lamplight = {
    level: info.level,
    label: lamplightLabel(info.level),
    tone: lamplightTone(info.level),
    nearest: info.nearest,
    dist: info.dist,
  };
  return game.lamplight;
}

export function nearestSnuffable(world, x, y) {
  let best = null;
  let bd = LAMP_TUNE.snuffDist;
  for (const lamp of world.lamps) {
    if (!lamp.lit) continue;
    const d = Math.hypot(lamp.x - x, lamp.y - y);
    if (d < bd) {
      bd = d;
      best = lamp;
    }
  }
  return best;
}

export function snuffLamp(game, lamp) {
  if (!lamp.lit) return false;
  lamp.lit = false;
  game.stats.snuffed++;
  if (game.hooks.onSnuff) game.hooks.onSnuff(lamp);
  return true;
}

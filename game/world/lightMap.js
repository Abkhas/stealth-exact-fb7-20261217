import { LAMP_TUNE } from '../data/tuning.js';

export function lamplightAt(world, x, y) {
  let level = 0;
  let nearest = null;
  let best = Infinity;
  for (const lamp of world.lamps) {
    if (!lamp.lit) continue;
    const d = Math.hypot(lamp.x - x, lamp.y - y);
    if (d < best) {
      best = d;
      nearest = lamp;
    }
    if (d <= LAMP_TUNE.radius) level = Math.max(level, 2);
    else if (d <= LAMP_TUNE.radius * LAMP_TUNE.edge) level = Math.max(level, 1);
  }
  return { level, nearest, dist: best };
}

export function lamplightLabel(level) {
  if (level >= 2) return 'LIT';
  if (level === 1) return 'HALF-LIT';
  return 'IN THE HUSH';
}

export function lamplightTone(level) {
  if (level >= 2) return 'red';
  if (level === 1) return 'amber';
  return 'green';
}

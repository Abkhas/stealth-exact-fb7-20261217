import { TILE } from '../data/tuning.js';
import { T } from './tiles.js';
import { tileAt } from './grid.js';

export function regionAt(world, x, y) {
  const c = Math.floor(x / TILE);
  const r = Math.floor(y / TILE);
  const t = tileAt(world.grid, c, r);
  if (t === T.RUG) return 'rug';
  if (t === T.CORRIDOR || t === T.THRESHOLD || t === T.DOOR || t === T.LOCK) return 'corridor';
  return 'room';
}

export function isRugAt(world, x, y) {
  return regionAt(world, x, y) === 'rug';
}

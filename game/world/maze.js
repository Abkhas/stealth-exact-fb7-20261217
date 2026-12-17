import { TILE } from '../data/tuning.js';

export function walkable(world, c, r) {
  const cols = world.grid.cols;
  const rows = world.grid.rows;
  if (c < 0 || r < 0 || c >= cols || r >= rows) return false;
  return !world.solid[r * cols + c];
}

export function bfsPath(world, sc, sr, tc, tr) {
  const cols = world.grid.cols;
  const rows = world.grid.rows;
  if (!walkable(world, sc, sr) || !walkable(world, tc, tr)) return [];
  const prev = new Int32Array(cols * rows).fill(-1);
  const start = sr * cols + sc;
  const goal = tr * cols + tc;
  const q = [start];
  prev[start] = start;
  let head = 0;
  while (head < q.length) {
    const cur = q[head++];
    if (cur === goal) break;
    const c = cur % cols;
    const r = (cur - c) / cols;
    const nb = [
      [c + 1, r],
      [c - 1, r],
      [c, r + 1],
      [c, r - 1],
    ];
    for (const [nc, nr] of nb) {
      if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
      const ni = nr * cols + nc;
      if (prev[ni] !== -1 || world.solid[ni]) continue;
      prev[ni] = cur;
      q.push(ni);
    }
  }
  if (prev[goal] === -1) return [];
  const path = [];
  let cur = goal;
  while (cur !== prev[cur]) {
    const c = cur % cols;
    const r = (cur - c) / cols;
    path.push({ c, r, x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
    cur = prev[cur];
  }
  path.reverse();
  return path;
}

export function nearestWalkable(world, c, r, maxR = 6) {
  if (walkable(world, c, r)) return { c, r };
  for (let rad = 1; rad <= maxR; rad++) {
    for (let dr = -rad; dr <= rad; dr++) {
      for (let dc = -rad; dc <= rad; dc++) {
        if (Math.max(Math.abs(dc), Math.abs(dr)) !== rad) continue;
        if (walkable(world, c + dc, r + dr)) return { c: c + dc, r: r + dr };
      }
    }
  }
  return { c, r };
}

export function randomWalkableNear(world, c, r, radius, rng) {
  for (let tries = 0; tries < 24; tries++) {
    const dc = Math.round((rng() * 2 - 1) * radius);
    const dr = Math.round((rng() * 2 - 1) * radius);
    if (walkable(world, c + dc, r + dr)) return { c: c + dc, r: r + dr };
  }
  return { c, r };
}

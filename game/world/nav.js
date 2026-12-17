import { TILE, WARDEN_TUNE } from '../data/tuning.js';
import { bfsPath, nearestWalkable } from './maze.js';
import { moveCircle } from './collision.js';
import { pxToCell } from './grid.js';
import { approachAngle } from '../engine/math.js';

function planPath(w, tx, ty, world) {
  const gc = Math.floor(tx / TILE);
  const gr = Math.floor(ty / TILE);
  const sc = pxToCell(w.x, w.y);
  const start = nearestWalkable(world, sc.c, sc.r, 3);
  const goal = nearestWalkable(world, gc, gr, 4);
  w.path = bfsPath(world, start.c, start.r, goal.c, goal.r);
  w.pathI = 0;
  w.pathGoalC = gc;
  w.pathGoalR = gr;
}

export function followGoal(w, tx, ty, speed, world, dt, radius = WARDEN_TUNE.radius) {
  const gc = Math.floor(tx / TILE);
  const gr = Math.floor(ty / TILE);
  const stale = !w.path || w.pathGoalC !== gc || w.pathGoalR !== gr || w.pathI >= w.path.length;
  if (stale) {
    planPath(w, tx, ty, world);
    if (w.path.length === 0) return false;
  }
  let remaining = speed * dt;
  let moved = false;
  let guard = 0;
  while (remaining > 0 && w.pathI < w.path.length && guard++ < 6) {
    const node = w.path[w.pathI];
    const dx = node.x - w.x;
    const dy = node.y - w.y;
    const d = Math.hypot(dx, dy);
    if (d <= Math.max(2, remaining)) {
      moveCircle(world, w, dx, dy, radius);
      remaining -= d;
      w.pathI++;
      moved = true;
    } else {
      const step = remaining / d;
      const bx = w.x;
      const by = w.y;
      moveCircle(world, w, dx * step, dy * step, radius);
      const actual = Math.hypot(w.x - bx, w.y - by);
      if (actual < 0.05) {
        w.path = null;
        return moved;
      }
      w.angle = approachAngle(w.angle, Math.atan2(dy, dx), WARDEN_TUNE.turn * dt * 3);
      remaining = 0;
      moved = true;
    }
  }
  return moved;
}

export function nearestPointIndex(pts, x, y) {
  let bi = 0;
  let bd = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const d = Math.hypot(pts[i].x - x, pts[i].y - y);
    if (d < bd) {
      bd = d;
      bi = i;
    }
  }
  return bi;
}

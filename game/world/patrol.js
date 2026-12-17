import { cellCenter } from './grid.js';

export function routePoints(route) {
  return route.map(([c, r]) => cellCenter(c, r));
}

export function createPatrol(route) {
  const pts = routePoints(route);
  return { pts, i: 0, dir: 1, wait: 0 };
}

export function updatePatrol(patrol, ent, speed, dt) {
  if (patrol.pts.length === 0) return { moving: false };
  let remaining = speed * dt;
  let moving = false;
  let guard = 0;
  while (remaining > 0 && guard++ < 8) {
    const target = patrol.pts[patrol.i];
    const dx = target.x - ent.x;
    const dy = target.y - ent.y;
    const d = Math.hypot(dx, dy);
    if (d <= Math.max(1.5, remaining)) {
      ent.x = target.x;
      ent.y = target.y;
      remaining -= d;
      if (patrol.pts.length > 1) {
        if (patrol.i + patrol.dir >= patrol.pts.length || patrol.i + patrol.dir < 0) patrol.dir *= -1;
        patrol.i += patrol.dir;
      }
      moving = true;
    } else {
      const step = remaining / d;
      ent.x += dx * step;
      ent.y += dy * step;
      ent.angle = Math.atan2(dy, dx);
      remaining = 0;
      moving = true;
    }
  }
  return { moving };
}

import { TILE } from '../data/tuning.js';

function circleHitsRect(cx, cy, r, rx, ry, rw, rh) {
  const nx = Math.max(rx, Math.min(cx, rx + rw));
  const ny = Math.max(ry, Math.min(cy, ry + rh));
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

export function isBlocked(world, x, y, r) {
  const c0 = Math.floor((x - r) / TILE);
  const c1 = Math.floor((x + r) / TILE);
  const r0 = Math.floor((y - r) / TILE);
  const r1 = Math.floor((y + r) / TILE);
  const cols = world.grid.cols;
  const rows = world.grid.rows;
  for (let rr = r0; rr <= r1; rr++) {
    for (let cc = c0; cc <= c1; cc++) {
      if (cc < 0 || rr < 0 || cc >= cols || rr >= rows) return true;
      if (world.solid[rr * cols + cc] && circleHitsRect(x, y, r, cc * TILE, rr * TILE, TILE, TILE)) return true;
    }
  }
  for (const b of world.blockers) {
    if (!b.active) continue;
    if (b.shape === 'rect') {
      if (circleHitsRect(x, y, r, b.x - b.hw, b.y - b.hh, b.hw * 2, b.hh * 2)) return true;
    } else {
      const dx = x - b.x;
      const dy = y - b.y;
      const rr = r + b.r;
      if (dx * dx + dy * dy < rr * rr) return true;
    }
  }
  return false;
}

export function moveCircle(world, ent, dx, dy, r) {
  let moved = false;
  const stuck = isBlocked(world, ent.x, ent.y, r);
  if (dx !== 0) {
    const nx = ent.x + dx;
    if (stuck || !isBlocked(world, nx, ent.y, r)) {
      ent.x = nx;
      moved = true;
    }
  }
  if (dy !== 0) {
    const ny = ent.y + dy;
    if (stuck || !isBlocked(world, ent.x, ny, r)) {
      ent.y = ny;
      moved = true;
    }
  }
  return moved;
}

export function hasLOS(world, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(d / 6));
  const cols = world.grid.cols;
  const rows = world.grid.rows;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const c = Math.floor((x1 + dx * t) / TILE);
    const r = Math.floor((y1 + dy * t) / TILE);
    if (c < 0 || r < 0 || c >= cols || r >= rows) return false;
    if (world.solid[r * cols + c]) return false;
  }
  for (const b of world.blockers) {
    if (!b.active || !b.blocksSight) continue;
    if (b.shape === 'rect') {
      const t = Math.max(0, Math.min(1, ((b.x - x1) * dx + (b.y - y1) * dy) / (d * d || 1)));
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      if (px > b.x - b.hw && px < b.x + b.hw && py > b.y - b.hh && py < b.y + b.hh) return false;
    } else {
      const t = Math.max(0, Math.min(1, ((b.x - x1) * dx + (b.y - y1) * dy) / (d * d || 1)));
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      const rr = b.r * 0.9;
      if ((px - b.x) * (px - b.x) + (py - b.y) * (py - b.y) < rr * rr) return false;
    }
  }
  return true;
}

export function raycast(world, x, y, angle, maxDist) {
  const step = 4;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const cols = world.grid.cols;
  const rows = world.grid.rows;
  let d = 0;
  while (d < maxDist) {
    const nd = d + step;
    const nx = x + cos * nd;
    const ny = y + sin * nd;
    const c = Math.floor(nx / TILE);
    const r = Math.floor(ny / TILE);
    if (c < 0 || r < 0 || c >= cols || r >= rows) return d;
    if (world.solid[r * cols + c]) return d;
    let hit = false;
    for (const b of world.blockers) {
      if (!b.active || !b.blocksSight) continue;
      if (b.shape === 'rect') {
        if (nx > b.x - b.hw && nx < b.x + b.hw && ny > b.y - b.hh && ny < b.y + b.hh) {
          hit = true;
          break;
        }
      } else if ((nx - b.x) * (nx - b.x) + (ny - b.y) * (ny - b.y) < b.r * b.r) {
        hit = true;
        break;
      }
    }
    if (hit) return d + step * 0.5;
    d = nd;
  }
  return maxDist;
}

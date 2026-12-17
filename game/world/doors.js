export function openDoorAt(world, door) {
  if (door.open) return false;
  door.open = true;
  world.solid[door.r * world.grid.cols + door.c] = 0;
  return true;
}

export function nearestDoor(world, x, y, range) {
  let best = null;
  let bd = range;
  for (const d of world.doors) {
    if (d.open) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < bd) {
      bd = dist;
      best = d;
    }
  }
  return best;
}

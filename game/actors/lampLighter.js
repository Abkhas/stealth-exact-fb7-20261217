import { LAMP_TUNE, WARDEN_TUNE } from '../data/tuning.js';
import { followGoal } from '../world/nav.js';
import { approachAngle, angleTo } from '../engine/math.js';

export function nearestSnuffedLamp(world, x, y) {
  let best = null;
  let bd = Infinity;
  for (const lamp of world.lamps) {
    if (lamp.lit) continue;
    const d = Math.hypot(lamp.x - x, lamp.y - y);
    if (d < bd) {
      bd = d;
      best = lamp;
    }
  }
  return best;
}

export function updateLampLighter(w, world, dt) {
  if (!w.isLampLighter) return false;
  if (w.relight && w.relight.lit) {
    w.relight = null;
    w.relightT = 0;
    w.path = null;
  }
  if (!w.relight) {
    w.relight = nearestSnuffedLamp(world, w.x, w.y);
    w.relightT = 0;
    w.path = null;
  }
  if (!w.relight) return false;
  const lamp = w.relight;
  const d = Math.hypot(lamp.x - w.x, lamp.y - w.y);
  if (d < 20) {
    w.moving = false;
    w.angle = approachAngle(w.angle, angleTo(w.x, w.y, lamp.x, lamp.y), WARDEN_TUNE.turn * dt);
    w.relightT += dt;
    if (w.relightT >= LAMP_TUNE.relightHold) {
      lamp.lit = true;
      w.relight = null;
      w.relightT = 0;
      w.path = null;
    }
    return true;
  }
  w.moving = followGoal(w, lamp.x, lamp.y, WARDEN_TUNE.speed * 1.1, world, dt);
  return true;
}

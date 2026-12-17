import { PLAYER_TUNE } from '../data/tuning.js';
import { moveCircle } from '../world/collision.js';

export function createPlayer(x, y) {
  return {
    x,
    y,
    angle: -Math.PI / 2,
    vx: 0,
    vy: 0,
    radius: PLAYER_TUNE.radius,
    sneaking: false,
    moving: false,
    stepDist: 0,
    bob: 0,
  };
}

export function updatePlayer(player, input, world, dt, hooks = {}) {
  const ax = input.axis();
  const sneaking = input.isDown('ShiftLeft', 'ShiftRight');
  player.sneaking = sneaking;
  const speed = sneaking ? PLAYER_TUNE.sneak : PLAYER_TUNE.walk;
  const tx = ax.x * speed;
  const ty = ax.y * speed;
  const k = Math.min(1, (PLAYER_TUNE.accel * dt) / Math.max(1, speed));
  player.vx += (tx - player.vx) * k;
  player.vy += (ty - player.vy) * k;
  if (Math.abs(player.vx) < 1.5 && tx === 0) player.vx = 0;
  if (Math.abs(player.vy) < 1.5 && ty === 0) player.vy = 0;
  const dx = player.vx * dt;
  const dy = player.vy * dt;
  const moved = moveCircle(world, player, dx, dy, player.radius);
  const sp = Math.hypot(player.vx, player.vy);
  player.moving = sp > 10 && (Math.abs(dx) + Math.abs(dy) > 0.01);
  if (ax.x !== 0 || ax.y !== 0) player.angle = Math.atan2(ax.y, ax.x);
  if (player.moving && moved) {
    const step = Math.hypot(dx, dy);
    player.stepDist += step;
    player.bob += step;
    const stride = sneaking ? 30 : 38;
    if (player.stepDist >= stride) {
      player.stepDist -= stride;
      if (hooks.onStep) hooks.onStep();
    }
  }
  return { moving: player.moving, sneaking };
}

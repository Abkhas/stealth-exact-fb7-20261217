import { PLAY } from '../data/constants.js';
import { NOISE_TUNE } from '../data/tuning.js';
import { isBlocked } from '../world/collision.js';
import { emitNoise } from '../systems/noise.js';

const SPEED = 320;
const MAX_RANGE = 220;

export function tossSelected(game, mx, my) {
  const kind = game.selected;
  if (kind !== 'spool' && kind !== 'lint') return false;
  if (game.tools[kind] <= 0) {
    game.toast = { text: `No ${kind} left in hand.`, t: 1.6 };
    return false;
  }
  const wx = mx - PLAY.x;
  const wy = my - PLAY.y;
  const p = game.player;
  let dx = wx - p.x;
  let dy = wy - p.y;
  let d = Math.hypot(dx, dy);
  if (d < 6) return false;
  if (d > MAX_RANGE) {
    dx = (dx / d) * MAX_RANGE;
    dy = (dy / d) * MAX_RANGE;
    d = MAX_RANGE;
  }
  const tx = p.x + dx;
  const ty = p.y + dy;
  game.projectiles.push({
    kind,
    x: p.x,
    y: p.y,
    tx,
    ty,
    vx: (dx / d) * SPEED,
    vy: (dy / d) * SPEED,
    life: d / SPEED + 0.2,
  });
  game.tools[kind]--;
  game.stats.tossed++;
  if (game.hooks.onThrow) game.hooks.onThrow(kind);
  return true;
}

export function updateProjectiles(game, dt) {
  if (!game.projectiles.length) return;
  const keep = [];
  for (const pr of game.projectiles) {
    pr.life -= dt;
    const step = Math.hypot(pr.vx, pr.vy) * dt;
    const nx = pr.x + pr.vx * dt;
    const ny = pr.y + pr.vy * dt;
    const reached = Math.hypot(pr.tx - pr.x, pr.ty - pr.y) <= step + 2;
    if (reached || pr.life <= 0 || isBlocked(game.world, nx, ny, 3)) {
      landProjectile(game, pr);
    } else {
      pr.x = nx;
      pr.y = ny;
      keep.push(pr);
    }
  }
  game.projectiles = keep;
}

function landProjectile(game, pr) {
  if (pr.kind === 'spool') {
    emitNoise(game, pr.x, pr.y, NOISE_TUNE.spoolRadius, 'spool');
    game.fx.push({ type: 'ring', x: pr.x, y: pr.y, r0: 4, r1: NOISE_TUNE.spoolRadius, life: 0.6, maxLife: 0.6, color: '#ffd68c' });
    game.toast = { text: 'The spool clatters. A warden turns.', t: 2.0 };
  } else {
    game.clouds.push({ x: pr.x, y: pr.y, r: 46, life: 4.2, maxLife: 4.2 });
    game.fx.push({ type: 'ring', x: pr.x, y: pr.y, r0: 6, r1: 46, life: 0.5, maxLife: 0.5, color: '#e6ddc8' });
    game.toast = { text: 'Lint blooms in the lamplight.', t: 2.0 };
  }
}

export function updateClouds(game, dt) {
  if (!game.clouds.length) return;
  for (const c of game.clouds) c.life -= dt;
  game.clouds = game.clouds.filter((c) => c.life > 0);
}

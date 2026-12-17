import { WARDEN_TUNE, SUSPICION_TUNE } from '../data/tuning.js';
import { createPatrol, updatePatrol } from '../world/patrol.js';
import { randomWalkableNear } from '../world/maze.js';
import { pxToCell, cellCenter } from '../world/grid.js';
import { approachAngle, angleTo } from '../engine/math.js';
import { followGoal, nearestPointIndex } from '../world/nav.js';
import { updateLampLighter } from './lampLighter.js';

export const WARDEN_COLORS = ['#7a3a2e', '#8a5a24', '#5c4a7a', '#3f6a4e', '#7a5a2e', '#6e3a5a', '#4a5a2a'];

export function createWarden(def, route, rng) {
  const patrol = createPatrol(route);
  const start = patrol.pts[0] || { x: 48, y: 48 };
  return {
    id: def.name,
    name: def.name,
    x: start.x,
    y: start.y,
    angle: 0,
    state: 'rounds',
    suspicion: 0,
    search: 0,
    patrol,
    route: route.map((p) => [p[0], p[1]]),
    path: null,
    pathI: 0,
    pathGoalC: -1,
    pathGoalR: -1,
    goal: null,
    lastKnown: null,
    waitT: 0,
    sweepDir: rng && rng() < 0.5 ? -1 : 1,
    seesPlayer: false,
    moving: true,
    isLampLighter: false,
    relight: null,
    relightT: 0,
    color: '#7a3a2e',
    rng,
  };
}

function snapPatrol(w) {
  const pts = w.patrol.pts;
  if (!pts.length) return;
  const bi = nearestPointIndex(pts, w.x, w.y);
  w.patrol.i = bi;
  w.patrol.dir = bi + 1 < pts.length ? 1 : -1;
}

export function swapRoutes(a, b) {
  const pa = a.patrol;
  a.patrol = b.patrol;
  b.patrol = pa;
  const ra = a.route;
  a.route = b.route;
  b.route = ra;
  for (const w of [a, b]) {
    w.path = null;
    w.goal = null;
    w.lastKnown = null;
    w.suspicion = 0;
    w.search = 0;
    w.seen = false;
    w.seesPlayer = false;
    w.relight = null;
    w.relightT = 0;
    if (w.state !== 'rounds') w.state = 'rounds';
    snapPatrol(w);
  }
}

export function alertWarden(game, w) {
  w.state = 'searching';
  w.suspicion = 0;
  w.search = 1;
  w.goal = w.lastKnown ? { x: w.lastKnown.x, y: w.lastKnown.y } : { x: game.player.x, y: game.player.y };
  w.path = null;
  w.waitT = 0.7;
  w.sweepDir = game.rng() < 0.5 ? -1 : 1;
  w.relight = null;
  w.relightT = 0;
  if (game.hooks.onAlert) game.hooks.onAlert(w);
}

function pickSearchGoal(w, world, rng) {
  const lk = w.lastKnown || { x: w.x, y: w.y };
  const c = pxToCell(lk.x, lk.y);
  const cell = randomWalkableNear(world, c.c, c.r, 3, rng);
  const p = cellCenter(cell.c, cell.r);
  w.goal = { x: p.x, y: p.y };
  w.path = null;
  w.waitT = 0.9 + rng() * 0.8;
  w.sweepDir = rng() < 0.5 ? -1 : 1;
}

export function updateWarden(w, game, dt) {
  const { world, player, rng } = game;
  if (w.state === 'rounds') {
    if (w.isLampLighter && updateLampLighter(w, world, dt)) return;
    w.path = null;
    const res = updatePatrol(w.patrol, w, WARDEN_TUNE.speed, dt);
    w.moving = res.moving;
    w.suspicion = Math.max(0, w.suspicion - SUSPICION_TUNE.decay * dt);
    return;
  }
  if (w.state === 'suspicious') {
    w.moving = false;
    w.suspicion -= SUSPICION_TUNE.decay * dt;
    if (w.lastKnown) {
      w.angle = approachAngle(w.angle, angleTo(w.x, w.y, w.lastKnown.x, w.lastKnown.y), WARDEN_TUNE.turn * dt);
    }
    if (w.suspicion <= 0) {
      w.suspicion = 0;
      w.state = 'returning';
      w.path = null;
      w.goal = null;
    }
    return;
  }
  if (w.state === 'searching') {
    w.search -= SUSPICION_TUNE.searchDecay * dt;
    if (w.search <= 0) {
      w.search = 0;
      w.state = 'returning';
      w.path = null;
      w.goal = null;
      w.moving = false;
      return;
    }
    if (w.seesPlayer) {
      w.goal = { x: player.x, y: player.y };
      w.path = null;
      w.pathGoalC = -1;
    }
    if (!w.goal) pickSearchGoal(w, world, rng);
    const d = Math.hypot(w.goal.x - w.x, w.goal.y - w.y);
    if (d < 14) {
      w.moving = false;
      w.angle += WARDEN_TUNE.searchSweep * dt * w.sweepDir;
      w.waitT -= dt;
      if (w.waitT <= 0) pickSearchGoal(w, world, rng);
    } else {
      w.moving = followGoal(w, w.goal.x, w.goal.y, WARDEN_TUNE.chase, world, dt);
    }
    return;
  }
  if (w.state === 'returning') {
    const pts = w.patrol.pts;
    if (!pts.length) {
      w.state = 'rounds';
      return;
    }
    const bi = nearestPointIndex(pts, w.x, w.y);
    const target = pts[bi];
    const d = Math.hypot(target.x - w.x, target.y - w.y);
    if (d < 10) {
      w.state = 'rounds';
      w.suspicion = 0;
      w.search = 0;
      w.path = null;
      w.goal = null;
      snapPatrol(w);
      return;
    }
    w.moving = followGoal(w, target.x, target.y, WARDEN_TUNE.speed * 1.25, world, dt);
  }
}

import { createGame, refreshDerived } from './round.js';
import { cellCenter } from '../world/grid.js';
import { createLoomState } from '../systems/loomBeat.js';

function placeWarden(game, name, spec) {
  const w = game.wardens.find((x) => x.name === name);
  if (!w) return;
  if (spec.c !== undefined) {
    const p = cellCenter(spec.c, spec.r);
    w.x = p.x;
    w.y = p.y;
  }
  if (spec.x !== undefined) w.x = spec.x;
  if (spec.y !== undefined) w.y = spec.y;
  if (spec.angle !== undefined) w.angle = spec.angle;
  if (spec.state !== undefined) w.state = spec.state;
  if (spec.search !== undefined) w.search = spec.search;
  if (spec.suspicion !== undefined) w.suspicion = spec.suspicion;
  if (spec.seesPlayer !== undefined) w.seesPlayer = spec.seesPlayer;
  if (spec.moving !== undefined) w.moving = spec.moving;
  w.lastKnown = spec.lastKnown || null;
  w.goal = null;
  w.path = null;
  w.waitT = 0;
}

function placePlayer(game, spec) {
  const p = game.player;
  if (spec.c !== undefined) {
    const c = cellCenter(spec.c, spec.r);
    p.x = c.x;
    p.y = c.y;
  }
  if (spec.x !== undefined) p.x = spec.x;
  if (spec.y !== undefined) p.y = spec.y;
  if (spec.angle !== undefined) p.angle = spec.angle;
  if (spec.sneaking !== undefined) p.sneaking = spec.sneaking;
  if (spec.moving !== undefined) p.moving = spec.moving;
  p.vx = 0;
  p.vy = 0;
}

function takeSilk(game, n) {
  let left = n;
  for (const it of game.world.pickups) {
    if (left <= 0) break;
    if (it.kind === 'silk' && !it.taken) {
      it.taken = true;
      left--;
    }
  }
  game.silk = n;
}

export function createShotState(n) {
  if (n === 4) {
    const game = createGame(0, { seed: 1 });
    game.shot = 4;
    return { screen: 'title', game };
  }

  if (n === 1) {
    const game = createGame(3, { seed: 1 });
    game.shot = 1;
    placePlayer(game, { c: 17, r: 5, angle: 0, moving: true, sneaking: false });
    placeWarden(game, 'HASK', {
      c: 15, r: 5, angle: -0.62, state: 'searching', search: 0.45, suspicion: 0,
      seesPlayer: false, moving: false, lastKnown: { x: game.player.x, y: game.player.y },
    });
    placeWarden(game, 'LUNE', { c: 19, r: 13, angle: Math.PI, state: 'rounds', moving: true });
    placeWarden(game, 'FENN', { c: 5, r: 3, angle: 0, state: 'rounds', moving: true });
    placeWarden(game, 'ODO', { c: 9, r: 9, angle: 0, state: 'rounds', moving: true });
    game.elapsed = 42.8;
    game.money = 275;
    game.tools = { spool: 2, lint: 0, pick: 0 };
    game.selected = 'spool';
    takeSilk(game, 2);
    game.bellsRung = 0;
    if (game.bell) {
      game.bell.cooldown = 56;
      game.bell.pulse = 0;
    }
    game.loom = createLoomState(0);
    game.alarm.value = 0.08;
    game.alarm.seen = false;
    game.anySeen = false;
    refreshDerived(game);
    return { screen: 'play', game };
  }

  if (n === 2) {
    const game = createGame(2, { seed: 1 });
    game.shot = 2;
    placePlayer(game, { c: 13, r: 10, angle: 0, moving: false, sneaking: true });
    placeWarden(game, 'HOLLIS', {
      c: 10, r: 10, angle: 0, state: 'searching', search: 0.23, suspicion: 0,
      seesPlayer: true, moving: false, lastKnown: { x: game.player.x, y: game.player.y },
    });
    placeWarden(game, 'WREN', {
      c: 12, r: 11, angle: -Math.PI / 4, state: 'searching', search: 0.23, suspicion: 0,
      seesPlayer: true, moving: false, lastKnown: { x: game.player.x, y: game.player.y },
    });
    placeWarden(game, 'ANSEL', { c: 19, r: 4, angle: Math.PI / 2, state: 'rounds', moving: true });
    game.elapsed = 6.0;
    game.bellsRung = 1;
    if (game.bell) {
      game.bell.cooldown = 55;
      game.bell.pulse = 0.35;
    }
    game.alarm.value = 0.20;
    game.alarm.seen = true;
    game.anySeen = true;
    game.tools = { spool: 2, lint: 1, pick: 1 };
    game.selected = 'spool';
    game.silk = 0;
    refreshDerived(game);
    return { screen: 'play', game };
  }

  if (n === 3) {
    const game = createGame(5, { seed: 1 });
    game.shot = 3;
    placePlayer(game, { c: 8, r: 12, angle: Math.PI / 2, moving: true, sneaking: true });
    placeWarden(game, 'TAMSIN', { c: 20, r: 10, angle: Math.PI / 2, state: 'rounds', moving: true });
    placeWarden(game, 'PELL', { c: 15, r: 11, angle: Math.PI, state: 'rounds', moving: true });
    placeWarden(game, 'WICK', { c: 5, r: 2, angle: 0, state: 'rounds', moving: true });
    placeWarden(game, 'GARNET', { c: 7, r: 6, angle: -Math.PI / 2, state: 'rounds', moving: true });
    if (game.cart) {
      game.cart.t = 0.4;
      game.cart.dir = 1;
      game.cart.moving = true;
      game.cart.wait = 0;
      game.cart.x = game.cart.sx + (game.cart.ex - game.cart.sx) * 0.4;
      game.cart.y = game.cart.sy + (game.cart.ey - game.cart.sy) * 0.4;
      if (game.cart.blocker) {
        game.cart.blocker.x = game.cart.x;
        game.cart.blocker.y = game.cart.y;
      }
    }
    game.loom = createLoomState(1.5);
    game.elapsed = 4.5;
    game.tools = { spool: 2, lint: 0, pick: 0 };
    game.selected = 'spool';
    game.silk = 0;
    game.bellsRung = 0;
    game.alarm.value = 0;
    game.alarm.seen = false;
    game.anySeen = false;
    refreshDerived(game);
    return { screen: 'play', game };
  }

  return null;
}

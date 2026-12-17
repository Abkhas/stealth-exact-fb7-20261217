import { parseGrid, cellCenter } from '../world/grid.js';
import { isSolidTile } from '../world/tiles.js';
import { CART_TUNE } from '../data/tuning.js';

export function buildWorld(levelDef, round) {
  const grid = parseGrid(levelDef.rows);
  const cols = grid.cols;
  const rows = grid.rows;
  const solid = new Uint8Array(cols * rows);
  for (let i = 0; i < solid.length; i++) solid[i] = isSolidTile(grid.tiles[i]) ? 1 : 0;

  const world = {
    roundIndex: round.index,
    grid,
    solid,
    blockers: [],
    bales: [],
    lamps: [],
    pickups: [],
    doors: [],
    spawn: { x: 48, y: 464 },
    exit: null,
    shelf: null,
    bell: null,
    sluice: null,
    eye: null,
    cartDef: null,
    loom: null,
    bellPair: round.bellPair,
  };

  for (const m of grid.markers) {
    const { x, y } = cellCenter(m.c, m.r);
    switch (m.ch) {
      case 'P':
        world.spawn = { x, y };
        break;
      case 'S':
        world.pickups.push({ kind: 'silk', x, y, taken: false, c: m.c, r: m.r });
        break;
      case '$':
        world.pickups.push({ kind: 'coin', x, y, taken: false, c: m.c, r: m.r });
        break;
      case 'L':
        world.lamps.push({ x, y, lit: true, c: m.c, r: m.r });
        break;
      case 'l':
        world.lamps.push({ x, y, lit: false, c: m.c, r: m.r });
        break;
      case 'B': {
        const b = { shape: 'rect', x, y, hw: 11, hh: 9, active: true, blocksSight: true, kind: 'bale' };
        world.blockers.push(b);
        world.bales.push(b);
        break;
      }
      case 'M': {
        const b = { shape: 'rect', x, y, hw: 13, hh: 8, active: true, blocksSight: true, kind: 'loom' };
        world.blockers.push(b);
        world.loom = { x, y, c: m.c, r: m.r, blocker: b };
        break;
      }
      case 'D':
        world.doors.push({ c: m.c, r: m.r, x, y, locked: false, open: false, kind: 'door' });
        break;
      case 'K':
        world.doors.push({ c: m.c, r: m.r, x, y, locked: true, open: false, kind: 'lock' });
        break;
      case '=':
        world.exit = { c: m.c, r: m.r, x, y };
        break;
      case 'T':
        world.shelf = { x, y };
        break;
      case 'G':
        world.bell = { x, y, cooldown: 0, pulse: 0 };
        break;
      case 'X':
        world.sluice = { x, y, open: false };
        break;
      case 'E':
        world.eye = { x, y };
        break;
      case 'C':
        world.cartDef = { x, y, end: { x, y } };
        break;
      default:
        break;
    }
  }

  if (world.cartDef && round.cartEnd) {
    const end = cellCenter(round.cartEnd[0], round.cartEnd[1]);
    world.cartDef.end = end;
    world.cartDef.blocker = {
      shape: 'circle',
      x: world.cartDef.x,
      y: world.cartDef.y,
      r: CART_TUNE.radius,
      active: true,
      blocksSight: true,
      kind: 'cart',
    };
    world.blockers.push(world.cartDef.blocker);
  }

  return world;
}

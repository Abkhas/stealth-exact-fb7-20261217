import { ROUNDS } from '../data/rounds.js';
import { START_TOOLS, SILK_TOTALS, SILK_VALUE, PRIZE_VALUE, NOISE_TUNE, BELL_TUNE } from '../data/tuning.js';
import { PLAY } from '../data/constants.js';
import { LEVELS } from '../levels/index.js';
import { buildWorld } from '../levels/build.js';
import { createPlayer, updatePlayer } from '../actors/player.js';
import { createWarden, WARDEN_COLORS } from '../actors/warden.js';
import { updateWardens, checkCatch } from '../systems/detection.js';
import { computeRail } from '../systems/suspicion.js';
import { updateNoises, emitNoise } from '../systems/noise.js';
import { onPlayerStep, footfallInfo } from '../systems/footfall.js';
import { updateBell, ringBell, nearestBell } from '../systems/bells.js';
import { updateSluiceHold, nearestSluice } from '../systems/sluice.js';
import { createEye, updateEye } from '../systems/brassEye.js';
import { createAlarm, updateAlarm } from '../systems/alarm.js';
import { updateLamplight, nearestSnuffable, snuffLamp } from '../systems/lamplight.js';
import { createLoomState, updateLoom } from '../systems/loomBeat.js';
import { createCart, updateCart } from '../systems/cart.js';
import { tossSelected, updateProjectiles, updateClouds } from '../items/throwables.js';
import { selectTool, cycleTool, nearestShelf, buyTool } from '../items/tools.js';
import { nearestPickup, takePickup } from '../items/loot.js';
import { nearestLock, updatePickLock } from '../items/locks.js';
import { openDoorAt, nearestDoor } from '../world/doors.js';
import { seededRandom, formatCountdown } from '../engine/math.js';

export function createGame(roundIndex, opts = {}) {
  const round = ROUNDS[roundIndex];
  const level = LEVELS[roundIndex];
  const world = buildWorld(level, round);
  const rng = seededRandom((opts.seed ?? 1) * 7919 + roundIndex * 131 + 17);
  const player = createPlayer(world.spawn.x, world.spawn.y);
  const startTools = round.kind === 'HEIST' ? START_TOOLS.heist : START_TOOLS.stealth;

  const game = {
    roundIndex,
    round,
    level,
    world,
    rng,
    state: 'playing',
    elapsed: 0,
    player,
    wardens: [],
    tools: { ...startTools },
    selected: 'spool',
    money: 0,
    silk: 0,
    silkTotal: round.silkTotal ?? SILK_TOTALS[roundIndex],
    hasPrize: false,
    prize: false,
    bellsRung: 0,
    alarm: createAlarm(),
    lamplight: { level: 0, label: 'IN THE HUSH', tone: 'green', nearest: null, dist: Infinity },
    footfall: { label: 'SOFT', tone: 'green', radius: 0, masked: false },
    loom: createLoomState(0),
    cart: createCart(world),
    eye: createEye(world),
    bell: world.bell,
    noises: [],
    clouds: [],
    projectiles: [],
    fx: [],
    toast: null,
    prompt: null,
    exitPrompt: null,
    lockProgress: 0,
    sluiceProgress: 0,
    anySeen: false,
    rail: null,
    stats: { steps: 0, tossed: 0, pickups: 0, snuffed: 0, alerts: 0 },
    hooks: {},
    overrides: opts.overrides || {},
    campaign: null,
    result: null,
    muted: false,
    shot: 0,
  };

  game.hooks = {
    onAlert: () => {
      game.stats.alerts++;
    },
  };

  round.wardens.forEach((name, i) => {
    const route = level.routes[name] || [[3, 3], [4, 3]];
    const w = createWarden({ name }, route, rng);
    w.color = WARDEN_COLORS[i % WARDEN_COLORS.length];
    w.isLampLighter = round.lampLighter === name;
    game.wardens.push(w);
  });

  refreshDerived(game);
  return game;
}

export function refreshDerived(game) {
  updateLamplight(game);
  game.footfall = { ...footfallInfo(game), masked: game.loom.masking };
  game.rail = computeRail(game);
  return game;
}

function updateFx(game, dt) {
  if (game.fx.length) {
    for (const f of game.fx) f.life -= dt;
    game.fx = game.fx.filter((f) => f.life > 0);
  }
  if (game.toast) {
    game.toast.t -= dt;
    if (game.toast.t <= 0) game.toast = null;
  }
}

function updateInteraction(game, dt, input) {
  const p = game.player;
  const eDown = input.isDown('KeyE');
  const ePress = input.wasPressed('KeyE');
  const pickup = nearestPickup(game);
  const door = nearestDoor(game.world, p.x, p.y, 34);
  const lock = nearestLock(game);
  const bell = nearestBell(game);
  const bellRest = game.bell && game.bell.cooldown > 0 && Math.hypot(game.bell.x - p.x, game.bell.y - p.y) <= BELL_TUNE.dist;
  const sluice = nearestSluice(game);
  const lamp = nearestSnuffable(game.world, p.x, p.y);
  const shelf = nearestShelf(game);

  const holdLock = eDown && !!lock && !pickup && !door && game.tools.pick > 0;
  const holdSluice = eDown && !!sluice && !holdLock && !pickup && !door;
  updatePickLock(game, dt, holdLock);
  updateSluiceHold(game, dt, holdSluice);

  if (ePress) {
    if (pickup) {
      takePickup(game, pickup);
    } else if (door) {
      openDoorAt(game.world, door);
      if (game.hooks.onDoor) game.hooks.onDoor();
    } else if (bell) {
      ringBell(game);
    } else if (lamp) {
      snuffLamp(game, lamp);
      emitNoise(game, lamp.x, lamp.y, NOISE_TUNE.snuffRadius, 'snuff');
      game.fx.push({ type: 'ring', x: lamp.x, y: lamp.y, r0: 6, r1: 36, life: 0.45, maxLife: 0.45, color: '#ffd68c' });
    }
  }

  let prompt = null;
  if (pickup) {
    prompt = { key: 'E', text: pickup.kind === 'silk' ? 'Take silk bolt' : 'Take coin purse' };
  } else if (door) {
    prompt = { key: 'E', text: 'Open door' };
  } else if (lock) {
    prompt = game.tools.pick > 0
      ? { key: 'E', text: 'Hold E: pick the lock', progress: game.lockProgress }
      : { key: '!', text: 'Locked — you need a pick' };
  } else if (bell) {
    prompt = { key: 'E', text: 'Ring the bell' };
  } else if (bellRest) {
    prompt = { key: '…', text: `Bell resting ${formatCountdown(game.bell.cooldown)}` };
  } else if (sluice) {
    prompt = { key: 'E', text: 'Hold E: lift the sluice', progress: game.sluiceProgress };
  } else if (lamp) {
    prompt = { key: 'E', text: 'Snuff the lamp' };
  } else if (shelf) {
    prompt = { key: '1-3', text: 'Click a footer slot to buy tools' };
  }
  game.prompt = prompt;
}

function checkExit(game) {
  const ex = game.world.exit;
  game.exitPrompt = null;
  if (!ex) return;
  const d = Math.hypot(game.player.x - ex.x, game.player.y - ex.y);
  if (d < 34) {
    if (game.round.kind === 'HEIST' && !game.hasPrize) {
      game.exitPrompt = 'The Moonmoth Silk is still in the sluice.';
    } else if (!game.prompt) {
      game.exitPrompt = 'The canal door: slip out unseen.';
    }
  }
  if (d < 20) {
    if (game.round.kind === 'HEIST' && !game.hasPrize) return;
    completeRound(game);
  }
}

export function completeRound(game) {
  if (game.state !== 'playing') return;
  game.state = 'complete';
  const round = game.round;
  const underPar = game.elapsed <= round.par;
  const silkMoney = game.silk * SILK_VALUE;
  const prizeMoney = game.hasPrize ? PRIZE_VALUE : 0;
  const parBonus = underPar ? 50 : 0;
  const money = game.money + silkMoney + prizeMoney + parBonus;
  game.result = {
    roundIndex: game.roundIndex,
    time: game.elapsed,
    par: round.par,
    underPar,
    money,
    collected: game.money,
    silk: game.silk,
    silkTotal: game.silkTotal,
    prize: game.hasPrize,
    bellsRung: game.bellsRung,
    snuffed: game.stats.snuffed,
    steps: game.stats.steps,
    alerts: game.stats.alerts,
  };
  if (game.hooks.onComplete) game.hooks.onComplete(game.result);
}

export function updateRound(game, dt, input) {
  if (game.state !== 'playing') return;
  game.elapsed += dt;

  updateLoom(game.loom, dt);
  updateBell(game.bell, dt);
  updateCart(game.cart, dt);
  updateEye(game.eye, game, dt);
  updateProjectiles(game, dt);
  updateClouds(game, dt);
  updateNoises(game, dt);
  updateFx(game, dt);

  if (input.wasPressed('Digit1')) selectTool(game, 'spool');
  if (input.wasPressed('Digit2')) selectTool(game, 'lint');
  if (input.wasPressed('Digit3')) selectTool(game, 'pick');
  if (input.wasPressed('Tab')) cycleTool(game, 1);
  if (input.mouse.rightClicked) cycleTool(game, 1);

  updatePlayer(game.player, input, game.world, dt, { onStep: () => onPlayerStep(game) });
  updateLamplight(game);
  game.footfall = { ...footfallInfo(game), masked: game.loom.masking };

  updateInteraction(game, dt, input);

  const m = input.mouse;
  if (m.clicked && m.x >= PLAY.x && m.x <= PLAY.x + PLAY.w && m.y >= PLAY.y && m.y <= PLAY.y + PLAY.h) {
    tossSelected(game, m.x, m.y);
  }

  updateWardens(game, dt);
  updateAlarm(game.alarm, game.anySeen, dt);
  if (checkCatch(game)) return;

  game.rail = computeRail(game);
  checkExit(game);
}

export function clickFooterSlot(game, x, y) {
  const slots = [4, 94, 184];
  const keys = ['spool', 'lint', 'pick'];
  for (let i = 0; i < slots.length; i++) {
    if (x >= slots[i] && x < slots[i] + 86 && y >= 590 && y < 636) {
      const key = keys[i];
      if (game.tools[key] > 0) {
        selectTool(game, key);
        return { key, action: 'select' };
      }
      buyTool(game, key);
      return { key, action: 'buy' };
    }
  }
  return null;
}

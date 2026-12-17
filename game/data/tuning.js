export const TILE = 32;
export const COLS = 26;
export const ROWS = 17;
export const WORLD_W = COLS * TILE;
export const WORLD_H = ROWS * TILE;

export const PLAYER_TUNE = { radius: 9, walk: 126, sneak: 64, accel: 1500 };

export const WARDEN_TUNE = {
  radius: 10,
  speed: 54,
  chase: 96,
  coneHalf: 0.5,
  coneRange: 164,
  litRangeMul: 1.22,
  turn: 3.4,
  catchDist: 19,
  searchSweep: 2.4,
};

export const SUSPICION_TUNE = {
  gainNear: 1.25,
  gainFar: 0.42,
  litMul: 1.65,
  sneakMul: 0.72,
  decay: 0.3,
  searchDecay: 0.055,
  suspiciousAt: 0.28,
  alertAt: 1,
};

export const NOISE_TUNE = {
  walkRadius: 116,
  rugRadius: 58,
  sneakRadius: 36,
  spoolRadius: 190,
  bellRadius: 96,
  snuffRadius: 26,
  stepWalk: 0.34,
  stepSneak: 0.56,
};

export const LAMP_TUNE = { radius: 92, edge: 1.45, snuffDist: 34, relightTime: 26, relightHold: 1.1 };
export const LOOM_TUNE = { cycle: 3.4, mask: 1.5 };
export const CART_TUNE = { speed: 48, radius: 15 };
export const EYE_TUNE = { radius: 118, fill: 1.05, cooldown: 4.5, callRadius: 280 };
export const SLUICE_TUNE = { hold: 1.4, dist: 38 };
export const PICK_TUNE = { hold: 1.6, dist: 34 };
export const BELL_TUNE = { cooldown: 60, dist: 32 };
export const BUY_TUNE = { dist: 38 };
export const TAKE_TUNE = { dist: 26 };
export const ALARM_TUNE = { rise: 0.3, decay: 0.035, searchKick: 0.1, eyeKick: 0.14 };

export const START_TOOLS = {
  stealth: { spool: 2, lint: 0, pick: 0 },
  heist: { spool: 2, lint: 1, pick: 1 },
};

export const SILK_TOTALS = [4, 4, 3, 4, 4, 3, 4];
export const SILK_VALUE = 40;
export const PRIZE_VALUE = 150;
export const COIN_VALUE = 25;

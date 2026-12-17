export const T = {
  VOID: 0,
  WALL: 1,
  FLOOR: 2,
  CORRIDOR: 3,
  RUG: 4,
  WATER: 5,
  DOOR: 6,
  LOCK: 7,
  EXIT: 8,
  THRESHOLD: 9,
};

export const CHAR_TILE = {
  ' ': T.VOID,
  '#': T.WALL,
  '.': T.FLOOR,
  ',': T.CORRIDOR,
  r: T.RUG,
  '~': T.WATER,
  D: T.DOOR,
  K: T.LOCK,
  '=': T.EXIT,
  d: T.THRESHOLD,
};

export const MARKERS = new Set(['P', 'S', '$', 'L', 'l', 'B', 'E', 'C', 'T', 'X', 'G', 'W', 'M']);

export function isFloorTile(t) {
  return t === T.FLOOR || t === T.CORRIDOR || t === T.RUG || t === T.THRESHOLD || t === T.EXIT;
}

export function isSolidTile(t) {
  return t === T.VOID || t === T.WALL || t === T.WATER || t === T.DOOR || t === T.LOCK;
}

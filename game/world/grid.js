import { COLS, ROWS, TILE } from '../data/tuning.js';
import { T, CHAR_TILE, MARKERS, isSolidTile, isFloorTile } from './tiles.js';

export function parseGrid(rows) {
  const tiles = new Uint8Array(COLS * ROWS);
  const markers = [];
  for (let r = 0; r < ROWS; r++) {
    const line = rows[r] ?? '';
    for (let c = 0; c < COLS; c++) {
      const ch = line[c] ?? ' ';
      let t = CHAR_TILE[ch];
      if (t === undefined) {
        if (MARKERS.has(ch)) {
          markers.push({ ch, c, r });
          t = T.FLOOR;
        } else {
          t = T.VOID;
        }
      }
      tiles[r * COLS + c] = t;
    }
  }
  return { cols: COLS, rows: ROWS, tiles, markers };
}

export function tileAt(grid, c, r) {
  if (c < 0 || r < 0 || c >= grid.cols || r >= grid.rows) return T.VOID;
  return grid.tiles[r * grid.cols + c];
}

export function tileAtPx(grid, x, y) {
  return tileAt(grid, Math.floor(x / TILE), Math.floor(y / TILE));
}

export function cellCenter(c, r) {
  return { x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 };
}

export function pxToCell(x, y) {
  return { c: Math.floor(x / TILE), r: Math.floor(y / TILE) };
}

export { isSolidTile, isFloorTile };

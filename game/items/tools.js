import { TOOL_DEFS, TOOL_ORDER } from '../data/constants.js';
import { BUY_TUNE } from '../data/tuning.js';

export function selectTool(game, key) {
  if (!TOOL_DEFS[key]) return false;
  if (game.tools[key] <= 0) {
    game.toast = { text: `No ${key} left in hand.`, t: 1.6 };
    return false;
  }
  game.selected = key;
  return true;
}

export function cycleTool(game, dir) {
  const n = TOOL_ORDER.length;
  const i = Math.max(0, TOOL_ORDER.indexOf(game.selected));
  for (let k = 1; k <= n; k++) {
    const key = TOOL_ORDER[(((i + dir * k) % n) + n) % n];
    if (game.tools[key] > 0) {
      game.selected = key;
      return key;
    }
  }
  return game.selected;
}

export function nearestShelf(game) {
  const s = game.world.shelf;
  if (!s) return null;
  const p = game.player;
  if (Math.hypot(s.x - p.x, s.y - p.y) > BUY_TUNE.dist) return null;
  return s;
}

export function buyTool(game, key) {
  const def = TOOL_DEFS[key];
  if (!def) return false;
  if (game.money < def.price) {
    game.toast = { text: `Not enough coin for ${def.name}.`, t: 1.8 };
    return false;
  }
  game.money -= def.price;
  game.tools[key]++;
  game.toast = { text: `Bought ${def.name} for $${def.price}.`, t: 2.0 };
  if (game.hooks.onBuy) game.hooks.onBuy(key);
  return true;
}

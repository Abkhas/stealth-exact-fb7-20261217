import { RAIL, LEGEND_ROWS, LEGEND_BASE, LEGEND_WITH_EYE } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, drawTracked, fitText } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { drawIcon } from '../render/icons.js';

export function drawLegend(ctx, game) {
  const r = RAIL.legend;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  ctx.font = sans(8.5, 'bold');
  drawTracked(ctx, 'LEGEND', r.x + 12, r.y + 14, 1.2, C.dim, 'left');

  const keys = game.world.eye ? LEGEND_WITH_EYE : LEGEND_BASE;
  const step = keys.length > 6 ? 15.4 : 17.5;
  const y0 = r.y + 31;
  for (let i = 0; i < keys.length; i++) {
    const row = LEGEND_ROWS[keys[i]];
    const y = y0 + i * step;
    drawIcon(ctx, row.icon, r.x + 19, y - 3, 13, C.gold, C.amber);
    ctx.font = sans(8.5);
    ctx.fillStyle = C.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(fitText(ctx, row.text, r.w - 42), r.x + 32, y);
  }
}

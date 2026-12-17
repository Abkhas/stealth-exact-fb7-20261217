import { RAIL } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, drawTracked, fitText, setFont } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { wardenStateText, wardenTone } from '../systems/suspicion.js';

export function drawRoster(ctx, game) {
  const r = RAIL.wardens;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  ctx.font = sans(8.5, 'bold');
  drawTracked(ctx, 'WARDENS', r.x + 12, r.y + 14, 1.2, C.dim, 'left');

  const list = game.wardens;
  const n = list.length;
  const step = n <= 4 ? 15 : 9.6;
  const y0 = r.y + (n <= 4 ? 29 : 25);
  for (let i = 0; i < n; i++) {
    const w = list[i];
    const tone = wardenTone(w);
    const y = y0 + i * step;
    const nameCol = tone === 'red' ? '#ff9aa2' : tone === 'amber' ? C.amberCore : C.pale;
    setFont(ctx, sans(8.5, 'bold'), nameCol, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, w.name, 56), r.x + 12, y);
    const state = w.seesPlayer ? 'SEES YOU' : wardenStateText(w);
    const stateCol = tone === 'red' ? '#ff9aa2' : tone === 'amber' ? C.amberCore : C.muted;
    setFont(ctx, sans(8.5, tone === 'muted' ? 'normal' : 'bold'), stateCol, 'right', 'alphabetic');
    ctx.fillText(fitText(ctx, state, 108), r.x + r.w - 12, y);
  }
}

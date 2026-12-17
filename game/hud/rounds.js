import { RAIL, ROUND_META } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, drawTracked, fitText, setFont } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { isUnlocked } from '../state/campaign.js';
import { formatTime } from '../engine/math.js';

function shortName(name) {
  return name.startsWith('The ') ? name.slice(4) : name;
}

export function drawRailRounds(ctx, game) {
  const r = RAIL.rounds;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  ctx.font = sans(8.5, 'bold');
  drawTracked(ctx, 'ROUNDS', r.x + 12, r.y + 14, 1.2, C.dim, 'left');

  const campaign = game.campaign;
  const cur = game.roundIndex;
  const step = 9.4;
  const y0 = r.y + 25;
  for (let i = 0; i < ROUND_META.length; i++) {
    const m = ROUND_META[i];
    const y = y0 + i * step;
    const unlocked = campaign ? isUnlocked(campaign, i) : true;
    const best = campaign && campaign.best ? campaign.best[i] : null;
    const isCur = i === cur;
    const col = isCur ? C.amberCore : unlocked ? C.pale : '#5a4c36';
    setFont(ctx, sans(8, 'bold'), isCur ? C.amber : unlocked ? C.gold : '#5a4c36', 'left', 'alphabetic');
    ctx.fillText(String(m.n), r.x + 12, y);
    setFont(ctx, sans(8.5, isCur ? 'bold' : 'normal'), col, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, shortName(m.name), 104), r.x + 24, y);
    if (best) {
      setFont(ctx, sans(8, 'bold'), C.green, 'right', 'alphabetic');
      ctx.fillText(formatTime(best.bestTime ?? best.time), r.x + r.w - 12, y);
    } else {
      setFont(ctx, sans(8), unlocked ? C.dim : '#5a4c36', 'right', 'alphabetic');
      ctx.fillText(unlocked ? '·' : '–', r.x + r.w - 12, y);
    }
  }
}

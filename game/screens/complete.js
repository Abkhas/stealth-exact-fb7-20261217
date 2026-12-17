import { VIEW } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, italic, sans, drawTracked, fitText, setFont } from '../render/fonts.js';
import { drawPanel, drawDivider } from '../render/panels.js';
import { SILK_VALUE, PRIZE_VALUE } from '../data/tuning.js';
import { formatTime, formatMoney } from '../engine/math.js';

export function drawComplete(ctx, game, campaign) {
  const res = game.result;
  if (!res) return;
  const last = res.roundIndex >= 6;
  ctx.save();
  ctx.fillStyle = 'rgba(6,4,3,0.74)';
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);

  const x = 252;
  const y = 84;
  const w = 520;
  const h = 472;
  drawPanel(ctx, x, y, w, h, { fill: C.panel, border: C.borderBright, lineWidth: 1.5 });

  ctx.font = sans(10, 'bold');
  drawTracked(ctx, `ROUND ${game.round.n} CLEAR`, 512, 122, 3, C.gold, 'center');
  setFont(ctx, display(28, 'bold'), C.pale, 'center', 'alphabetic');
  ctx.fillText(fitText(ctx, last ? 'THE WORKS ARE YOURS' : game.round.name, w - 60), 512, 160);
  setFont(ctx, italic(12.5), C.muted, 'center', 'alphabetic');
  ctx.fillText(
    last ? 'All seven rounds cleared. The canal keeps your secret.' : res.underPar ? 'Under par. The looms never noticed.' : 'Out by the canal door.',
    512,
    184,
  );
  drawDivider(ctx, x + 44, 198, x + w - 44);

  const rows = [
    ['TIME', formatTime(res.time), C.pale],
    ['PAR', `${game.round.parText}${res.underPar ? ' · UNDER PAR +$50' : ''}`, res.underPar ? C.green : C.muted],
    ['SILK', `${res.silk}/${res.silkTotal}  (+$${res.silk * SILK_VALUE})`, res.silk > 0 ? C.pinkSoft : C.muted],
  ];
  if (game.round.kind === 'HEIST') {
    rows.push(['MOONMOTH', res.prize ? `taken  (+$${PRIZE_VALUE})` : 'left in the sluice', res.prize ? C.cyan : C.amber]);
  }
  rows.push(['BELLS', `${res.bellsRung} rung`, C.muted]);
  rows.push(['LAMPS SNUFFED', `${res.snuffed}`, C.muted]);
  rows.push(['STEPS', `${res.steps}`, C.muted]);
  rows.push(['ALERTS', `${res.alerts}`, res.alerts > 0 ? C.amber : C.muted]);

  for (let i = 0; i < rows.length; i++) {
    const ry = 224 + i * 25;
    setFont(ctx, sans(10, 'bold'), C.dim, 'left', 'alphabetic');
    ctx.fillText(rows[i][0], x + 56, ry);
    setFont(ctx, sans(11, 'bold'), rows[i][2], 'right', 'alphabetic');
    ctx.fillText(rows[i][1], x + w - 56, ry);
  }

  drawDivider(ctx, x + 44, 224 + rows.length * 25 - 6, x + w - 44);
  setFont(ctx, sans(10, 'bold'), C.dim, 'left', 'alphabetic');
  ctx.fillText('PURSE', x + 56, 224 + rows.length * 25 + 22);
  setFont(ctx, display(22, 'bold'), C.gold, 'right', 'alphabetic');
  ctx.fillText(formatMoney(res.money), x + w - 56, 224 + rows.length * 25 + 24);

  const nextExists = res.roundIndex + 1 < 7;
  setFont(ctx, sans(11.5, 'bold'), C.amberCore, 'center', 'alphabetic');
  ctx.fillText(nextExists ? 'ENTER — next round' : 'ENTER — rounds list', 512, 492);
  setFont(ctx, sans(10.5), C.muted, 'center', 'alphabetic');
  ctx.fillText('R — replay round · ESC — rounds list', 512, 516);
  ctx.restore();
}

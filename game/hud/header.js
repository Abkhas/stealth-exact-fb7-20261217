import { HEADER } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, sans, drawTracked, fitText, setFont } from '../render/fonts.js';
import { drawPanel, drawBar } from '../render/panels.js';
import { alarmPct, alarmWord, alarmTone } from '../systems/alarm.js';
import { formatTime } from '../engine/math.js';

export function drawHeader(ctx, game) {
  const round = game.round;

  const lv = HEADER.level;
  drawPanel(ctx, lv.x, lv.y, lv.w, lv.h, { fill: C.panel });
  setFont(ctx, sans(8.5, 'bold'), C.gold, 'left', 'alphabetic');
  ctx.fillText(`ROUND ${round.n} / 7 · ${round.kind === 'HEIST' ? 'HEIST' : 'STEALTH'}`, lv.x + 10, lv.y + 14);
  setFont(ctx, display(15, 'bold'), C.pale, 'left', 'alphabetic');
  ctx.fillText(fitText(ctx, round.name.toUpperCase(), lv.w - 20), lv.x + 10, lv.y + 32);

  const br = HEADER.brand;
  drawPanel(ctx, br.x, br.y, br.w, br.h, { fill: C.panelDark, border: C.borderDim });
  ctx.font = display(11, 'bold');
  drawTracked(ctx, 'HUSHMILL', br.cx, br.cy + 3, 1.2, C.gold, 'center');

  const al = HEADER.alarm;
  drawPanel(ctx, al.x, al.y, al.w, al.h, { fill: C.panel });
  const value = game.alarm.value;
  const pct = alarmPct(game.alarm);
  const seen = game.alarm.seen;
  const word = seen ? 'SEEN' : alarmWord(value);
  const tone = seen ? 'red' : alarmTone(value);
  const col = tone === 'red' ? C.red : tone === 'amber' ? C.amber : C.green;
  setFont(ctx, sans(8.5, 'bold'), C.dim, 'left', 'alphabetic');
  ctx.fillText('ALARM', al.x + 12, al.y + 23);
  drawBar(ctx, al.x + 56, al.y + 15, 132, 10, value, { fill: col, border: '#3c2f20' });
  setFont(ctx, sans(10, 'bold'), col, 'right', 'alphabetic');
  ctx.fillText(`${word} ${pct}%`, al.x + al.w - 12, al.y + 24);

  const tm = HEADER.timer;
  drawPanel(ctx, tm.x, tm.y, tm.w, tm.h, { fill: C.panel });
  setFont(ctx, sans(8.5, 'bold'), C.dim, 'left', 'alphabetic');
  ctx.fillText('TIME', tm.x + 12, tm.y + 15);
  setFont(ctx, display(18, 'bold'), C.pale, 'left', 'alphabetic');
  ctx.fillText(formatTime(game.elapsed), tm.x + 12, tm.y + 34);
  const under = game.elapsed <= round.par;
  setFont(ctx, sans(9.5, 'bold'), under ? C.green : C.red, 'right', 'alphabetic');
  ctx.fillText(under ? 'UNDER PAR' : 'OVER PAR', tm.x + tm.w - 12, tm.y + 15);
  setFont(ctx, sans(9.5), C.muted, 'right', 'alphabetic');
  ctx.fillText(`PAR ${round.parText}`, tm.x + tm.w - 12, tm.y + 34);
}

import { VIEW } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, italic, sans, drawTracked, setFont } from '../render/fonts.js';
import { drawPanel, drawDivider } from '../render/panels.js';
import { formatTime } from '../engine/math.js';

export function drawCaught(ctx, game) {
  const res = game.result || {};
  const alarm = res.reason === 'alarm';
  ctx.save();
  ctx.fillStyle = 'rgba(26,4,6,0.74)';
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);

  const x = 282;
  const y = 170;
  const w = 460;
  const h = 300;
  drawPanel(ctx, x, y, w, h, { fill: '#1c0e0e', border: C.red, lineWidth: 1.6 });

  ctx.font = display(32, 'bold');
  drawTracked(ctx, alarm ? 'THE ALARM SOUNDS' : 'CAUGHT', 512, 228, 2, '#ff8a94', 'center');
  setFont(ctx, italic(13), C.cream, 'center', 'alphabetic');
  ctx.fillText(alarm ? 'The mill wakes. Every lantern turns.' : 'A lantern found you in the dark.', 512, 258);
  drawDivider(ctx, x + 40, 276, x + w - 40, 'rgba(255,90,106,0.35)');

  setFont(ctx, sans(10, 'bold'), C.dim, 'left', 'alphabetic');
  ctx.fillText('TIME', x + 60, 308);
  setFont(ctx, sans(11, 'bold'), C.pale, 'right', 'alphabetic');
  ctx.fillText(formatTime(res.time ?? game.elapsed), x + w - 60, 308);

  setFont(ctx, sans(10, 'bold'), C.dim, 'left', 'alphabetic');
  ctx.fillText('SILK', x + 60, 334);
  setFont(ctx, sans(11, 'bold'), C.pinkSoft, 'right', 'alphabetic');
  ctx.fillText(`${res.silk ?? game.silk}/${res.silkTotal ?? game.silkTotal}`, x + w - 60, 334);

  setFont(ctx, sans(11.5, 'bold'), C.amberCore, 'center', 'alphabetic');
  ctx.fillText('ENTER / R — try again', 512, 396);
  setFont(ctx, sans(10.5), C.muted, 'center', 'alphabetic');
  ctx.fillText('ESC — title', 512, 420);
  ctx.restore();
}

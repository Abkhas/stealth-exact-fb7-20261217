import { VIEW } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, sans, drawTracked, setFont } from '../render/fonts.js';
import { drawPanel, drawDivider } from '../render/panels.js';

export function drawPause(ctx, game) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,4,3,0.72)';
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);

  const x = 302;
  const y = 160;
  const w = 420;
  const h = 320;
  drawPanel(ctx, x, y, w, h, { fill: C.panel, border: C.borderBright, lineWidth: 1.4 });

  ctx.font = display(32, 'bold');
  drawTracked(ctx, 'PAUSED', 512, 212, 3, C.pale, 'center');
  setFont(ctx, sans(10, 'bold'), C.dim, 'center', 'alphabetic');
  ctx.fillText(`ROUND ${game.round.n} · ${game.round.name.toUpperCase()}`, 512, 238);
  drawDivider(ctx, x + 36, 254, x + w - 36);

  const lines = [
    ['WASD / arrows', 'move'],
    ['Shift', 'sneak: slow, quiet steps'],
    ['E', 'take · hold to pick or lift'],
    ['1 2 3', 'tools · click the yard to toss'],
    ['M', 'sound on / off'],
  ];
  for (let i = 0; i < lines.length; i++) {
    const ly = 282 + i * 22;
    setFont(ctx, sans(10.5, 'bold'), C.amberCore, 'left', 'alphabetic');
    ctx.fillText(lines[i][0], x + 44, ly);
    setFont(ctx, sans(10.5), C.muted, 'left', 'alphabetic');
    ctx.fillText(lines[i][1], x + 150, ly);
  }
  drawDivider(ctx, x + 36, 400, x + w - 36);

  setFont(ctx, sans(11, 'bold'), C.amberCore, 'center', 'alphabetic');
  ctx.fillText('P / ENTER — resume', 512, 426);
  setFont(ctx, sans(10.5), C.muted, 'center', 'alphabetic');
  ctx.fillText('R — restart round', 512, 446);
  ctx.fillText('ESC — quit to title', 512, 464);
  ctx.restore();
}

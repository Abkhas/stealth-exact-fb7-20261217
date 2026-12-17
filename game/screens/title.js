import { VIEW, ROUND_META, CONTROLS, FOOTER_COUNTS } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, italic, sans, drawTracked, trackedWidth, fitText, setFont } from '../render/fonts.js';
import { drawPanel, drawDivider, drawDiamond } from '../render/panels.js';
import { drawScene } from '../render/scene.js';
import { withAlpha } from '../fx/glow.js';

export function drawTitle(ctx, bgGame, t = 0) {
  drawScene(ctx, bgGame, {
    rect: { x: 0, y: 0, w: VIEW.W, h: VIEW.H },
    offX: 96,
    offY: 48,
    dim: 0.74,
    noFx: true,
    time: t,
  });

  const g = ctx.createLinearGradient(0, 0, 0, VIEW.H);
  g.addColorStop(0, 'rgba(6,4,3,0.60)');
  g.addColorStop(0.34, 'rgba(6,4,3,0.14)');
  g.addColorStop(0.72, 'rgba(6,4,3,0.20)');
  g.addColorStop(1, 'rgba(6,4,3,0.80)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);

  ctx.font = sans(11, 'bold');
  drawTracked(ctx, 'A STEALTH GAME IN SEVEN ROUNDS', 512, 98, 4, C.gold, 'center');

  ctx.font = display(118, 'bold');
  const word = 'HUSHMILL';
  const spacing = (835 - trackedWidth(ctx, word, 0)) / (word.length - 1);
  drawTracked(ctx, word, 97, 208, spacing, 'rgba(0,0,0,0.65)', 'left');
  drawTracked(ctx, word, 95, 205, spacing, C.pale, 'left');

  setFont(ctx, italic(18), C.cream, 'center', 'alphabetic');
  ctx.fillText('Seven rooms of looms, lanterns and quiet feet.', 512, 252);

  const py = 330;
  const ph = 196;

  const lx = 150;
  const lw = 330;
  drawPanel(ctx, lx, py, lw, ph, { fill: 'rgba(20,16,12,0.92)' });
  ctx.font = sans(10, 'bold');
  drawTracked(ctx, 'THE WORKS', lx + 20, py + 24, 2, C.gold, 'left');
  drawDivider(ctx, lx + 20, py + 32, lx + lw - 20);
  for (let i = 0; i < ROUND_META.length; i++) {
    const m = ROUND_META[i];
    const y = py + 53 + i * 19.5;
    setFont(ctx, sans(10, 'bold'), C.gold, 'left', 'alphabetic');
    ctx.fillText(String(m.n), lx + 20, y);
    setFont(ctx, display(12.5, 'bold'), C.pale, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, m.name, 190), lx + 38, y);
    if (m.kind === 'HEIST') {
      setFont(ctx, sans(8, 'bold'), C.amber, 'right', 'alphabetic');
      ctx.fillText('HEIST', lx + lw - 20, y);
    } else {
      setFont(ctx, sans(8.5), C.dim, 'right', 'alphabetic');
      ctx.fillText('stealth', lx + lw - 20, y);
    }
  }

  const rx = 495;
  const rw = 330;
  drawPanel(ctx, rx, py, rw, ph, { fill: 'rgba(20,16,12,0.92)' });
  ctx.font = sans(10, 'bold');
  drawTracked(ctx, 'HOW TO SLIP', rx + 20, py + 24, 2, C.gold, 'left');
  drawDivider(ctx, rx + 20, py + 32, rx + rw - 20);
  for (let i = 0; i < CONTROLS.length; i++) {
    const c = CONTROLS[i];
    const y = py + 51 + i * 19;
    setFont(ctx, sans(9, 'bold'), C.amberCore, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, c.keys.join(' / '), 92), rx + 20, y);
    setFont(ctx, sans(9.5), C.muted, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, c.text, rw - 138), rx + 118, y);
  }
  setFont(ctx, italic(11), C.dim, 'left', 'alphabetic');
  ctx.fillText('Reach the canal door unseen.', rx + 20, py + 180);

  const pulse = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(t * 3));
  ctx.font = sans(13, 'bold');
  const pw = trackedWidth(ctx, 'PRESS ENTER TO BEGIN', 3);
  drawTracked(ctx, 'PRESS ENTER TO BEGIN', 512, 566, 3, withAlpha(C.amberCore, pulse), 'center');
  drawDiamond(ctx, 512 - pw / 2 - 18, 561, 4, withAlpha(C.gold, pulse));
  drawDiamond(ctx, 512 + pw / 2 + 18, 561, 4, withAlpha(C.gold, pulse));

  setFont(ctx, sans(10), C.muted, 'center', 'alphabetic');
  ctx.fillText(FOOTER_COUNTS, 512, 600);
}

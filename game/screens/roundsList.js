import { VIEW, ROUND_META } from '../data/constants.js';
import { C } from '../render/palette.js';
import { display, italic, sans, drawTracked, fitText, wrapLines, setFont } from '../render/fonts.js';
import { drawPanel, drawDivider } from '../render/panels.js';
import { drawIcon } from '../render/icons.js';
import { ROUNDS } from '../data/rounds.js';
import { isUnlocked, clearedCount, totalEarned } from '../state/campaign.js';
import { formatTime, formatMoney } from '../engine/math.js';

const CARD_W = 220;
const CARD_H = 180;
const GAP = 16;

export function cardRect(i) {
  const col = i % 4;
  const row = Math.floor(i / 4);
  const x0 = (VIEW.W - (4 * CARD_W + 3 * GAP)) / 2;
  return { x: x0 + col * (CARD_W + GAP), y: 128 + row * (CARD_H + GAP), w: CARD_W, h: CARD_H };
}

export function cardAt(x, y) {
  for (let i = 0; i < ROUND_META.length; i++) {
    const r = cardRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return null;
}

export function drawRoundsList(ctx, campaign, selRound, t = 0) {
  ctx.save();
  ctx.fillStyle = C.page;
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);
  const g = ctx.createRadialGradient(512, 300, 80, 512, 300, 620);
  g.addColorStop(0, 'rgba(58,42,26,0.42)');
  g.addColorStop(1, 'rgba(6,4,3,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);

  ctx.font = sans(10, 'bold');
  drawTracked(ctx, 'HUSHMILL', 512, 32, 4, C.gold, 'center');
  setFont(ctx, display(36, 'bold'), C.pale, 'center', 'alphabetic');
  ctx.fillText('THE WORKS', 512, 76);
  setFont(ctx, italic(13), C.muted, 'center', 'alphabetic');
  ctx.fillText('Choose a round. Cleared rounds stay open.', 512, 100);

  for (let i = 0; i < ROUNDS.length; i++) {
    const round = ROUNDS[i];
    const m = ROUND_META[i];
    const r = cardRect(i);
    const unlocked = isUnlocked(campaign, i);
    const selected = i === selRound;
    const best = campaign.best ? campaign.best[i] : null;
    const cleared = !!(campaign.completed && campaign.completed[i]);

    if (!unlocked) {
      drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panelDark, border: C.borderDim });
      setFont(ctx, display(30, 'bold'), '#3a3024', 'left', 'alphabetic');
      ctx.fillText(String(m.n), r.x + 16, r.y + 48);
      drawIcon(ctx, 'lock', r.x + r.w - 28, r.y + 28, 16, '#6b5c44', '#4a3b25');
      setFont(ctx, display(16, 'bold'), '#6b5c44', 'left', 'alphabetic');
      ctx.fillText(fitText(ctx, m.name, r.w - 32), r.x + 16, r.y + 86);
      setFont(ctx, italic(10.5), '#5a4c36', 'left', 'alphabetic');
      ctx.fillText('Locked', r.x + 16, r.y + 110);
      ctx.fillText(`Clear round ${m.n - 1} to open it.`, r.x + 16, r.y + 126);
      if (selected) {
        drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: 'rgba(0,0,0,0)', border: C.borderBright, lineWidth: 1.6, shadow: false, highlight: false });
      }
      continue;
    }

    drawPanel(ctx, r.x, r.y, r.w, r.h, {
      fill: selected ? C.panelLift : C.panel,
      border: selected ? C.amberCore : C.border,
      lineWidth: selected ? 2 : 1,
    });

    setFont(ctx, display(30, 'bold'), selected ? C.amberCore : C.gold, 'left', 'alphabetic');
    ctx.fillText(String(m.n), r.x + 16, r.y + 46);

    if (m.kind === 'HEIST') {
      setFont(ctx, sans(8, 'bold'), C.amber, 'right', 'alphabetic');
      ctx.fillText('HEIST', r.x + r.w - 16, r.y + 24);
    } else {
      setFont(ctx, sans(8.5), C.dim, 'right', 'alphabetic');
      ctx.fillText('stealth', r.x + r.w - 16, r.y + 24);
    }

    setFont(ctx, display(16, 'bold'), C.pale, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, m.name, r.w - 32), r.x + 16, r.y + 72);

    setFont(ctx, italic(10.5), C.muted, 'left', 'alphabetic');
    const lines = wrapLines(ctx, round.brief, r.w - 32);
    const shown = lines.length > 2 ? [lines[0], fitText(ctx, lines.slice(1).join(' '), r.w - 32)] : lines;
    for (let k = 0; k < shown.length; k++) ctx.fillText(shown[k], r.x + 16, r.y + 91 + k * 13);

    drawDivider(ctx, r.x + 16, r.y + 116, r.x + r.w - 16);

    setFont(ctx, sans(9, 'bold'), C.dim, 'left', 'alphabetic');
    ctx.fillText('PAR', r.x + 16, r.y + 134);
    setFont(ctx, sans(9.5, 'bold'), C.pale, 'left', 'alphabetic');
    ctx.fillText(m.parText, r.x + 42, r.y + 134);
    setFont(ctx, sans(9, 'bold'), C.dim, 'right', 'alphabetic');
    ctx.fillText(best ? `BEST ${formatTime(best.bestTime ?? best.time)}` : 'BEST —', r.x + r.w - 16, r.y + 134);

    setFont(ctx, sans(9), C.muted, 'left', 'alphabetic');
    ctx.fillText(`Silk ×${round.silkTotal}${m.kind === 'HEIST' ? ' · Moonmoth' : ''}`, r.x + 16, r.y + 151);

    if (cleared) {
      drawIcon(ctx, 'check', r.x + 22, r.y + 165, 10, C.green, C.green);
      setFont(ctx, sans(9, 'bold'), C.green, 'left', 'alphabetic');
      ctx.fillText('CLEARED', r.x + 32, r.y + 168);
    } else {
      setFont(ctx, sans(9), C.dim, 'left', 'alphabetic');
      ctx.fillText('NOT YET CLEARED', r.x + 16, r.y + 168);
    }
    if (selected) {
      setFont(ctx, sans(8.5, 'bold'), C.amberCore, 'right', 'alphabetic');
      ctx.fillText('ENTER ▸', r.x + r.w - 16, r.y + 168);
    }
  }

  setFont(ctx, sans(10.5, 'bold'), C.muted, 'center', 'alphabetic');
  ctx.fillText('ARROWS select · ENTER play · ESC title', 512, 548);
  setFont(ctx, sans(10.5, 'bold'), C.gold, 'center', 'alphabetic');
  ctx.fillText(`Cleared ${clearedCount(campaign)}/7 · Purse ${formatMoney(totalEarned(campaign))}`, 512, 574);
  ctx.restore();
}

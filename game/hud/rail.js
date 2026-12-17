import { RAIL } from '../data/constants.js';
import { C, TONE } from '../render/palette.js';
import { sans, display, italic, drawTracked, fitText, setFont } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { drawBadge } from './badges.js';
import { drawRoster } from './roster.js';
import { drawLegend } from './legend.js';
import { drawOnSite } from './onSite.js';
import { drawRailRounds } from './rounds.js';
import { computeRail } from '../systems/suspicion.js';

const TONE_COLOR = {
  green: C.green,
  amber: C.amber,
  red: C.red,
  pink: C.pinkSoft,
  cyan: C.cyan,
  muted: C.muted,
};

function motionWord(player) {
  if (!player.moving) return 'STILL';
  return player.sneaking ? 'SNEAKING' : 'WALKING';
}

function drawState(ctx, game, rail) {
  const r = RAIL.state;
  const tone = TONE[rail.tone] || TONE.dark;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel, border: tone.border, lineWidth: 1.3 });
  setFont(ctx, display(12.5, 'bold'), tone.text, 'left', 'alphabetic');
  ctx.fillText(fitText(ctx, rail.title, r.w - 24), r.x + 12, r.y + 20);
  drawBadge(ctx, r.x + 12, r.y + 26, rail.badge, rail.tone, { size: 8.5, h: 16, padX: 6 });
  setFont(ctx, sans(8.5, 'bold'), C.muted, 'right', 'alphabetic');
  ctx.fillText(motionWord(game.player), r.x + r.w - 12, r.y + 38);
  setFont(ctx, italic(9.5), C.muted, 'left', 'alphabetic');
  ctx.fillText(fitText(ctx, rail.line, r.w - 18), r.x + 10, r.y + 56);
}

function drawMeters(ctx, game) {
  const r = RAIL.meters;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  const heist = game.round.kind === 'HEIST';
  const rows = [
    ['LAMPLIGHT', game.lamplight.label, game.lamplight.tone],
    ['FOOTFALL', game.footfall.label + (game.footfall.masked ? ' · MASKED' : ''), game.footfall.tone],
    ['SILK', `${game.silk}/${game.silkTotal}`, game.silk > 0 ? 'pink' : 'muted'],
    ['BELLS', `${game.bellsRung} rung`, game.bellsRung > 0 ? 'amber' : 'muted'],
    heist
      ? ['MOONMOTH', game.hasPrize ? 'TAKEN' : 'in the sluice', game.hasPrize ? 'cyan' : 'amber']
      : ['EXIT', 'canal door', 'muted'],
  ];
  for (let i = 0; i < rows.length; i++) {
    const y = r.y + 14 + i * 14.4;
    setFont(ctx, sans(8.5, 'bold'), C.dim, 'left', 'alphabetic');
    ctx.fillText(rows[i][0], r.x + 12, y);
    setFont(ctx, sans(9, 'bold'), TONE_COLOR[rows[i][2]] || C.muted, 'right', 'alphabetic');
    ctx.fillText(fitText(ctx, rows[i][1], 112), r.x + r.w - 12, y);
  }
}

function drawControls(ctx) {
  const r = RAIL.controls;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  ctx.font = sans(8.5, 'bold');
  drawTracked(ctx, 'CONTROLS', r.x + 12, r.y + 14, 1.2, C.dim, 'left');
  const lines = [
    'WASD move · Shift sneak',
    'E / hold E take · pick',
    '1-3 tools · click toss',
    'P pause · R restart · M mute',
  ];
  for (let i = 0; i < lines.length; i++) {
    setFont(ctx, sans(8.5), C.muted, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, lines[i], r.w - 24), r.x + 12, r.y + 28 + i * 13.5);
  }
}

export function drawRail(ctx, game, t = 0) {
  const rail = game.rail || computeRail(game);
  drawState(ctx, game, rail);
  drawMeters(ctx, game);
  drawRoster(ctx, game);
  drawLegend(ctx, game);
  drawOnSite(ctx, game);
  drawRailRounds(ctx, game);
  drawControls(ctx);
}

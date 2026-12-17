import { RAIL } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, drawTracked, fitText } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { loomOnSite } from '../systems/loomBeat.js';
import { cartOnSite } from '../systems/cart.js';
import { formatCountdown } from '../engine/math.js';

function titleCase(name) {
  return name ? name[0] + name.slice(1).toLowerCase() : '';
}

export function onSiteLines(game) {
  const lines = [];
  const round = game.round;
  if (round.features.loom) lines.push(`Loom beat ${loomOnSite(game.loom)}`);
  if (round.features.bell && round.bellPair && game.bell) {
    lines.push(`Bell ${titleCase(round.bellPair[0])}↔${titleCase(round.bellPair[1])} ${formatCountdown(game.bell.cooldown)}`);
  }
  if (round.features.cart && game.cart) lines.push(cartOnSite(game.cart));
  if (round.lampLighter) lines.push(`Lamp-lighter ${titleCase(round.lampLighter)} · E snuff`);
  if (round.features.sluice && game.world.sluice && !game.world.sluice.open) lines.push('Sluice lift prize');
  if (round.features.eye && game.eye) lines.push('Brass eye · calls wardens');
  return lines;
}

export function drawOnSite(ctx, game) {
  const r = RAIL.onsite;
  drawPanel(ctx, r.x, r.y, r.w, r.h, { fill: C.panel });
  ctx.font = sans(8.5, 'bold');
  drawTracked(ctx, 'ON SITE', r.x + 12, r.y + 14, 1.2, C.dim, 'left');

  const lines = onSiteLines(game);
  const step = lines.length > 4 ? 11 : 13.5;
  const y0 = r.y + 30;
  for (let i = 0; i < lines.length && i < 5; i++) {
    ctx.font = sans(8.5);
    ctx.fillStyle = i === 0 ? C.cream : C.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(fitText(ctx, lines[i], r.w - 24), r.x + 12, y0 + i * step);
  }
}

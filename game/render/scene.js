import { PLAY } from '../data/constants.js';
import { C } from './palette.js';
import { drawFloor } from './floorTexture.js';
import { drawProps } from './props.js';
import { drawPlayer, drawWarden } from './actors.js';
import { drawVisionCone, drawLantern, coneRange } from '../fx/cones.js';
import { drawNoises, drawFxRings } from '../fx/rings.js';
import { drawClouds, drawProjectiles } from '../fx/particles.js';
import { drawScreenFx } from '../fx/screenFx.js';

export function drawScene(ctx, game, opts = {}) {
  const rect = opts.rect || PLAY;
  const offX = opts.offX ?? 1;
  const offY = opts.offY ?? 44;
  const t = opts.time ?? game.elapsed ?? 0;
  const noFx = !!opts.noFx;

  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  ctx.fillStyle = C.bg;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

  ctx.save();
  ctx.translate(offX, offY);
  drawFloor(ctx, game.world);
  drawProps(ctx, game.world, game, t);
  if (!noFx) {
    const range = coneRange(game);
    for (const w of game.wardens) drawVisionCone(ctx, game, w, range);
    drawNoises(ctx, game);
    drawFxRings(ctx, game);
    drawProjectiles(ctx, game);
  }
  drawPlayer(ctx, game, t);
  for (const w of game.wardens) {
    drawWarden(ctx, w, t);
    if (!noFx) drawLantern(ctx, w, t);
  }
  if (!noFx) drawClouds(ctx, game);
  ctx.restore();

  if (opts.dim) {
    ctx.fillStyle = `rgba(6,4,3,${opts.dim})`;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  }
  if (!opts.noVignette) drawScreenFx(ctx, game, rect);
  ctx.restore();
}

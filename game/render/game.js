import { PLAY, VIEW } from '../data/constants.js';
import { C } from './palette.js';
import { drawScene } from './scene.js';
import { drawHeader } from '../hud/header.js';
import { drawRail } from '../hud/rail.js';
import { drawFooter } from '../hud/footer.js';
import { drawPrompt, drawToast } from '../hud/speech.js';

export function drawGame(ctx, game, t = 0) {
  ctx.save();
  ctx.fillStyle = C.page;
  ctx.fillRect(0, 0, VIEW.W, VIEW.H);
  drawScene(ctx, game, { rect: PLAY, offX: 1, offY: 44, time: t });
  drawHeader(ctx, game);
  drawRail(ctx, game, t);
  drawFooter(ctx, game);
  drawPrompt(ctx, game);
  drawToast(ctx, game);
  ctx.restore();
}

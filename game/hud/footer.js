import { FOOTER, TOOL_DEFS, TOOL_ORDER, HANDS_LINES } from '../data/constants.js';
import { C } from '../render/palette.js';
import { sans, display, fitText, setFont } from '../render/fonts.js';
import { drawPanel } from '../render/panels.js';
import { drawIcon } from '../render/icons.js';
import { formatMoney } from '../engine/math.js';

export function drawFooter(ctx, game) {
  for (let i = 0; i < TOOL_ORDER.length; i++) {
    const key = TOOL_ORDER[i];
    const def = TOOL_DEFS[key];
    const s = FOOTER.slots[i];
    const count = game.tools[key];
    const selected = game.selected === key && count > 0;
    drawPanel(ctx, s.x, s.y, s.w, s.h, {
      fill: selected ? C.panelLift : C.panel,
      border: selected ? C.amber : C.border,
      lineWidth: selected ? 1.6 : 1,
    });
    drawIcon(ctx, def.icon, s.x + 17, s.y + 23, 18, selected ? C.amberCore : C.gold, C.amber);
    setFont(ctx, sans(10, 'bold'), selected ? C.amberCore : C.pale, 'left', 'alphabetic');
    ctx.fillText(def.name, s.x + 32, s.y + 19);
    if (count > 0) {
      setFont(ctx, sans(8.5), C.muted, 'left', 'alphabetic');
      ctx.fillText(`×${count} · ${i + 1}`, s.x + 32, s.y + 34);
    } else {
      setFont(ctx, sans(8.5, 'bold'), C.amber, 'left', 'alphabetic');
      ctx.fillText(`$${def.price}`, s.x + 32, s.y + 34);
    }
  }

  const hs = FOOTER.hands;
  drawPanel(ctx, hs.x, hs.y, hs.w, hs.h, { fill: C.panelDark, border: C.borderDim });
  for (let i = 0; i < HANDS_LINES.length; i++) {
    setFont(ctx, sans(9), C.muted, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, HANDS_LINES[i], hs.w - 20), hs.x + 10, hs.y + 18 + i * 16);
  }

  const ac = FOOTER.active;
  drawPanel(ctx, ac.x, ac.y, ac.w, ac.h, { fill: C.panelDark, border: C.borderDim });
  const def = TOOL_DEFS[game.selected];
  const count = game.tools[game.selected];
  if (def && count > 0) {
    setFont(ctx, sans(10, 'bold'), C.amberCore, 'left', 'alphabetic');
    ctx.fillText(`${def.name} in hand`, ac.x + 12, ac.y + 18);
    setFont(ctx, sans(9), C.muted, 'left', 'alphabetic');
    ctx.fillText(fitText(ctx, def.functionLine, 232), ac.x + 12, ac.y + 34);
  } else {
    setFont(ctx, sans(10, 'bold'), C.dim, 'left', 'alphabetic');
    ctx.fillText('Hands empty', ac.x + 12, ac.y + 18);
    setFont(ctx, sans(9), C.muted, 'left', 'alphabetic');
    ctx.fillText('Click a footer slot to buy a tool.', ac.x + 12, ac.y + 34);
  }
  setFont(ctx, sans(7.5, 'bold'), C.dim, 'right', 'alphabetic');
  ctx.fillText('PURSE', ac.x + ac.w - 12, ac.y + 15);
  setFont(ctx, display(16, 'bold'), C.gold, 'right', 'alphabetic');
  ctx.fillText(formatMoney(game.money), ac.x + ac.w - 12, ac.y + 34);
}

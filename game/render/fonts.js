export const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";
export const FONT_SANS = "Arial, Helvetica, sans-serif";

export function display(size, weight = 'bold') {
  return `${weight} ${size}px ${FONT_DISPLAY}`;
}

export function italic(size, weight = 'normal') {
  return `italic ${weight} ${size}px ${FONT_DISPLAY}`;
}

export function sans(size, weight = 'normal') {
  return `${weight} ${size}px ${FONT_SANS}`;
}

export function setFont(ctx, font, color, align = 'left', baseline = 'alphabetic') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
}

export function trackedWidth(ctx, text, spacing) {
  let w = 0;
  for (const ch of String(text)) w += ctx.measureText(ch).width + spacing;
  return Math.max(0, w - spacing);
}

export function drawTracked(ctx, text, x, y, spacing, color, align = 'left') {
  const s = String(text);
  ctx.save();
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  const total = trackedWidth(ctx, s, spacing);
  let cx = x;
  if (align === 'center') cx = x - total / 2;
  else if (align === 'right') cx = x - total;
  for (const ch of s) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + spacing;
  }
  ctx.restore();
  return total;
}

export function fitText(ctx, text, maxWidth) {
  const s = String(text);
  if (ctx.measureText(s).width <= maxWidth) return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + '…').width > maxWidth) out = out.slice(0, -1);
  return out + '…';
}

export function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

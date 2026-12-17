export function wardenStateText(w) {
  if (w.state === 'searching') return `SEARCHING ${Math.round(w.search * 100)}%`;
  if (w.state === 'suspicious') return 'SUSPICIOUS';
  if (w.state === 'returning') return 'RETURNING';
  return 'ON ROUNDS';
}

export function wardenTone(w) {
  if (w.seesPlayer) return 'red';
  if (w.state === 'searching' || w.state === 'suspicious') return 'amber';
  return 'muted';
}

export function computeRail(game) {
  const seen = game.wardens.some((w) => w.seesPlayer);
  if (seen) {
    return {
      kind: 'seen',
      title: 'THE WARDENS',
      badge: '! SEEN',
      line: 'Seen! Break the line, find dark.',
      tone: 'red',
    };
  }
  let hunt = null;
  let best = Infinity;
  for (const w of game.wardens) {
    if (w.state !== 'searching' && w.state !== 'suspicious') continue;
    const d = Math.hypot(w.x - game.player.x, w.y - game.player.y);
    if (d < best) {
      best = d;
      hunt = w;
    }
  }
  if (hunt) {
    return {
      kind: 'hunting',
      title: `NEAR MISS · ${hunt.name}`,
      badge: '? HUNTING',
      line: "A lantern passed a hand's width away.",
      tone: 'amber',
      warden: hunt.name,
    };
  }
  return {
    kind: 'unheard',
    title: 'THE WARDENS',
    badge: 'UNHEARD',
    line: 'The looms hum. Nobody knows.',
    tone: 'green',
  };
}

export function createLoop(update, render) {
  let last = 0;
  let raf = 0;
  let running = false;
  let fps = 60;

  function frame(now) {
    if (!running) return;
    const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 1 / 60;
    last = now;
    fps = fps * 0.92 + (dt > 0 ? 1 / dt : 60) * 0.08;
    update(dt);
    render();
    raf = requestAnimationFrame(frame);
  }

  return {
    start() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    get fps() { return fps; },
  };
}

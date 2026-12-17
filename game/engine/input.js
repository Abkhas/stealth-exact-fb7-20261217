export function createInput(canvas) {
  const down = new Set();
  const pressed = new Set();
  const mouse = { x: 0, y: 0, down: false, clicked: false, rightClicked: false };
  const blocked = new Set([
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab',
  ]);

  function canvasPoint(ev) {
    const r = canvas.getBoundingClientRect();
    const sx = r.width ? canvas.width / r.width : 1;
    const sy = r.height ? canvas.height / r.height : 1;
    return { x: (ev.clientX - r.left) * sx, y: (ev.clientY - r.top) * sy };
  }

  function onKeyDown(ev) {
    if (blocked.has(ev.code)) ev.preventDefault();
    if (!down.has(ev.code)) pressed.add(ev.code);
    down.add(ev.code);
  }

  function onKeyUp(ev) {
    down.delete(ev.code);
  }

  function onMouseMove(ev) {
    const p = canvasPoint(ev);
    mouse.x = p.x;
    mouse.y = p.y;
  }

  function onMouseDown(ev) {
    const p = canvasPoint(ev);
    mouse.x = p.x;
    mouse.y = p.y;
    if (ev.button === 0) {
      mouse.down = true;
      mouse.clicked = true;
    } else if (ev.button === 2) {
      mouse.rightClicked = true;
    }
  }

  function onMouseUp(ev) {
    if (ev.button === 0) mouse.down = false;
  }

  function onContext(ev) {
    ev.preventDefault();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { down.clear(); mouse.down = false; });
  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  canvas.addEventListener('contextmenu', onContext);

  function isDown(...codes) {
    return codes.some((c) => down.has(c));
  }

  function wasPressed(...codes) {
    return codes.some((c) => pressed.has(c));
  }

  function endFrame() {
    pressed.clear();
    mouse.clicked = false;
    mouse.rightClicked = false;
  }

  function axis() {
    let x = 0;
    let y = 0;
    if (isDown('KeyA', 'ArrowLeft')) x -= 1;
    if (isDown('KeyD', 'ArrowRight')) x += 1;
    if (isDown('KeyW', 'ArrowUp')) y -= 1;
    if (isDown('KeyS', 'ArrowDown')) y += 1;
    const len = Math.hypot(x, y);
    if (len > 0) { x /= len; y /= len; }
    return { x, y };
  }

  function anyInput() {
    return down.size > 0 || mouse.clicked || mouse.rightClicked || mouse.down;
  }

  function destroy() {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    canvas.removeEventListener('mousemove', onMouseMove);
    canvas.removeEventListener('mousedown', onMouseDown);
    window.removeEventListener('mouseup', onMouseUp);
    canvas.removeEventListener('contextmenu', onContext);
  }

  return { down, pressed, mouse, isDown, wasPressed, axis, anyInput, endFrame, destroy };
}

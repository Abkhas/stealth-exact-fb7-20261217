import { CART_TUNE } from '../data/tuning.js';

export function createCart(world) {
  const d = world.cartDef;
  if (!d) return null;
  return {
    sx: d.x,
    sy: d.y,
    ex: d.end.x,
    ey: d.end.y,
    x: d.x,
    y: d.y,
    t: 0,
    dir: 1,
    moving: true,
    wait: 0,
    radius: CART_TUNE.radius,
    blocker: d.blocker || null,
  };
}

export function updateCart(cart, dt) {
  if (!cart) return;
  const total = Math.hypot(cart.ex - cart.sx, cart.ey - cart.sy) || 1;
  if (cart.wait > 0) {
    cart.wait -= dt;
    cart.moving = false;
  } else {
    cart.moving = true;
    cart.t += (cart.dir * CART_TUNE.speed * dt) / total;
    if (cart.t >= 1) {
      cart.t = 1;
      cart.dir = -1;
      cart.wait = 1.6;
    } else if (cart.t <= 0) {
      cart.t = 0;
      cart.dir = 1;
      cart.wait = 1.6;
    }
    cart.x = cart.sx + (cart.ex - cart.sx) * cart.t;
    cart.y = cart.sy + (cart.ey - cart.sy) * cart.t;
  }
  if (cart.blocker) {
    cart.blocker.x = cart.x;
    cart.blocker.y = cart.y;
  }
}

export function cartOnSite(cart) {
  if (!cart) return null;
  return `Bobbin cart ${cart.moving ? 'ROLLING' : 'STILL'}`;
}

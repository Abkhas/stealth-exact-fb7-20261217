import { TILE } from '../data/tuning.js';
import { T, isFloorTile } from '../world/tiles.js';
import { tileAt } from '../world/grid.js';
import { C } from './palette.js';
import { drawIcon } from './icons.js';

function drawWall(ctx, world, c, r, x, y) {
  ctx.fillStyle = C.wall;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(x, y + 15, TILE, 1);
  ctx.fillRect(x + ((c + r) % 2 ? 8 : 22), y, 1, 15);
  ctx.fillRect(x + ((c + r) % 2 ? 22 : 8), y + 16, 1, TILE - 16);
  const below = tileAt(world.grid, c, r + 1);
  if (isFloorTile(below) || below === T.DOOR || below === T.LOCK) {
    ctx.fillStyle = C.wallTop;
    ctx.fillRect(x, y + 21, TILE, 11);
    ctx.fillStyle = C.wallTopBright;
    ctx.fillRect(x, y + 21, TILE, 1.5);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(x, y + 29, TILE, 3);
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(x, y + TILE - 3, TILE, 3);
  }
}

function drawFloorTile(ctx, c, r, x, y, a, b) {
  ctx.fillStyle = (c + r) % 2 === 0 ? a : b;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(x + TILE - 1, y, 1, TILE);
  ctx.fillRect(x, y + TILE - 1, TILE, 1);
  ctx.fillStyle = 'rgba(255,235,200,0.022)';
  ctx.fillRect(x + 3, y + 6 + ((c * 5 + r * 7) % 14), 18, 1);
}

function drawRug(ctx, c, r, x, y) {
  ctx.fillStyle = C.rug;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = (c + r) % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.strokeStyle = 'rgba(106,77,128,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 3.5, y + 3.5, TILE - 7, TILE - 7);
  ctx.fillStyle = 'rgba(216,184,120,0.22)';
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 10);
  ctx.lineTo(x + 22, y + 16);
  ctx.lineTo(x + 16, y + 22);
  ctx.lineTo(x + 10, y + 16);
  ctx.closePath();
  ctx.fill();
}

function drawWater(ctx, c, r, x, y) {
  ctx.fillStyle = C.water;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.strokeStyle = C.waterLight;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 2; i++) {
    const yy = y + 9 + i * 12 + ((c + r) % 2) * 2;
    ctx.beginPath();
    ctx.moveTo(x + 2, yy);
    ctx.quadraticCurveTo(x + 9, yy - 3, x + 16, yy);
    ctx.quadraticCurveTo(x + 23, yy + 3, x + 30, yy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(x, y, TILE, 2);
}

function drawDoor(ctx, world, c, r, x, y, locked) {
  const open = world.solid[r * world.grid.cols + c] === 0;
  ctx.fillStyle = C.floorA;
  ctx.fillRect(x, y, TILE, TILE);
  if (open) {
    ctx.fillStyle = 'rgba(126,231,135,0.08)';
    ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
    ctx.strokeStyle = 'rgba(216,184,120,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 2.5, y + 2.5, TILE - 5, TILE - 5);
    return;
  }
  ctx.fillStyle = locked ? '#2f333a' : C.wood;
  ctx.fillRect(x + 3, y + 2, TILE - 6, TILE - 4);
  ctx.strokeStyle = locked ? '#8a94a3' : C.woodLight;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 3.5, y + 2.5, TILE - 7, TILE - 5);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(x + 11, y + 3, 1, TILE - 6);
  ctx.fillRect(x + 20, y + 3, 1, TILE - 6);
  if (locked) {
    drawIcon(ctx, 'lock', x + 16, y + 16, 14, C.gold, C.amber);
  } else {
    ctx.fillStyle = C.gold;
    ctx.beginPath();
    ctx.arc(x + 23, y + 16, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawExit(ctx, x, y) {
  const g = ctx.createRadialGradient(x + 16, y + 16, 2, x + 16, y + 16, 22);
  g.addColorStop(0, 'rgba(57,213,232,0.55)');
  g.addColorStop(1, 'rgba(57,213,232,0.05)');
  ctx.fillStyle = '#0c1f24';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.strokeStyle = C.cyan;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x + 3.5, y + 3.5, TILE - 7, TILE - 7);
  ctx.strokeStyle = 'rgba(242,234,214,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 9, y + 11);
  ctx.lineTo(x + 16, y + 16);
  ctx.lineTo(x + 9, y + 21);
  ctx.moveTo(x + 15, y + 11);
  ctx.lineTo(x + 22, y + 16);
  ctx.lineTo(x + 15, y + 21);
  ctx.stroke();
}

export function drawFloor(ctx, world) {
  const g = world.grid;
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const t = tileAt(g, c, r);
      const x = c * TILE;
      const y = r * TILE;
      switch (t) {
        case T.WALL:
          drawWall(ctx, world, c, r, x, y);
          break;
        case T.FLOOR:
          drawFloorTile(ctx, c, r, x, y, C.floorA, C.floorB);
          break;
        case T.CORRIDOR:
        case T.THRESHOLD:
          drawFloorTile(ctx, c, r, x, y, C.corridorA, C.corridorB);
          break;
        case T.RUG:
          drawRug(ctx, c, r, x, y);
          break;
        case T.WATER:
          drawWater(ctx, c, r, x, y);
          break;
        case T.DOOR:
          drawDoor(ctx, world, c, r, x, y, false);
          break;
        case T.LOCK:
          drawDoor(ctx, world, c, r, x, y, true);
          break;
        case T.EXIT:
          drawExit(ctx, x, y);
          break;
        default:
          ctx.fillStyle = C.wallDark;
          ctx.fillRect(x, y, TILE, TILE);
          break;
      }
    }
  }
}

import { WARDEN_TUNE, SUSPICION_TUNE, ALARM_TUNE } from '../data/tuning.js';
import { hasLOS } from '../world/collision.js';
import { angleDiff, angleTo } from '../engine/math.js';
import { alertWarden, updateWarden } from '../actors/warden.js';

export function inCloud(game, x, y) {
  for (const c of game.clouds) {
    if (Math.hypot(c.x - x, c.y - y) < c.r) return true;
  }
  return false;
}

export function canWardenSee(game, w) {
  const p = game.player;
  const dx = p.x - w.x;
  const dy = p.y - w.y;
  const d = Math.hypot(dx, dy);
  const maxRange = WARDEN_TUNE.coneRange * WARDEN_TUNE.litRangeMul;
  if (d > maxRange) return false;
  if (inCloud(game, p.x, p.y) && d > 28) return false;
  const lit = game.lamplight.level >= 1;
  const range = WARDEN_TUNE.coneRange * (lit ? WARDEN_TUNE.litRangeMul : 1);
  if (d > range) return false;
  if (d > 30) {
    const a = angleTo(w.x, w.y, p.x, p.y);
    if (Math.abs(angleDiff(w.angle, a)) > WARDEN_TUNE.coneHalf) return false;
  }
  return hasLOS(game.world, w.x, w.y, p.x, p.y);
}

export function updateWardens(game, dt) {
  const p = game.player;
  const lit = game.lamplight.level >= 2;
  let anySeen = false;
  for (const w of game.wardens) {
    const sees = canWardenSee(game, w);
    w.seesPlayer = sees;
    if (sees) {
      anySeen = true;
      w.lastKnown = { x: p.x, y: p.y };
      if (w.state === 'returning') {
        alertWarden(game, w);
        game.alarm.value = Math.min(1, game.alarm.value + ALARM_TUNE.searchKick);
      } else if (w.state === 'rounds' || w.state === 'suspicious') {
        const d = Math.hypot(p.x - w.x, p.y - w.y);
        let gain = d < WARDEN_TUNE.coneRange * 0.55 ? SUSPICION_TUNE.gainNear : SUSPICION_TUNE.gainFar;
        if (lit) gain *= SUSPICION_TUNE.litMul;
        if (p.sneaking) gain *= SUSPICION_TUNE.sneakMul;
        w.suspicion += gain * dt;
        if (w.suspicion >= SUSPICION_TUNE.alertAt) {
          alertWarden(game, w);
          game.alarm.value = Math.min(1, game.alarm.value + ALARM_TUNE.searchKick);
        } else if (w.suspicion >= SUSPICION_TUNE.suspiciousAt && w.state === 'rounds') {
          w.state = 'suspicious';
          w.moving = false;
        }
      }
    }
    updateWarden(w, game, dt);
  }
  game.anySeen = anySeen;
  return anySeen;
}

export function catchPlayer(game) {
  if (game.state !== 'playing') return false;
  game.state = 'caught';
  game.result = {
    roundIndex: game.roundIndex,
    reason: game.alarm.value >= 1 ? 'alarm' : 'caught',
    time: game.elapsed,
    money: game.money,
    silk: game.silk,
    silkTotal: game.silkTotal,
  };
  if (game.hooks.onCatch) game.hooks.onCatch(game.result);
  return true;
}

export function checkCatch(game) {
  const p = game.player;
  for (const w of game.wardens) {
    if (w.seesPlayer && Math.hypot(p.x - w.x, p.y - w.y) < WARDEN_TUNE.catchDist) return catchPlayer(game);
  }
  if (game.alarm.value >= 1) return catchPlayer(game);
  return false;
}

import { LOOM_TUNE } from '../data/tuning.js';

export function createLoomState(phase = 0) {
  const loom = { phase: phase % LOOM_TUNE.cycle, masking: false, remaining: 0, beat: 0 };
  refreshLoom(loom);
  return loom;
}

function refreshLoom(loom) {
  loom.masking = loom.phase < LOOM_TUNE.mask;
  loom.remaining = loom.masking ? LOOM_TUNE.mask - loom.phase : LOOM_TUNE.cycle - loom.phase;
}

export function updateLoom(loom, dt) {
  const was = loom.masking;
  loom.phase = (loom.phase + dt) % LOOM_TUNE.cycle;
  refreshLoom(loom);
  if (loom.masking && !was) loom.beat++;
  return { masking: loom.masking, started: loom.masking && !was };
}

export function loomOnSite(loom) {
  return loom.masking ? `MASKS ${loom.remaining.toFixed(1)}s` : `beats ${loom.remaining.toFixed(1)}s`;
}

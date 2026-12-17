import { ALARM_TUNE } from '../data/tuning.js';

export function createAlarm() {
  return { value: 0, seen: false };
}

export function updateAlarm(alarm, anySeen, dt) {
  if (anySeen) alarm.value = Math.min(1, alarm.value + ALARM_TUNE.rise * dt);
  else alarm.value = Math.max(0, alarm.value - ALARM_TUNE.decay * dt);
  alarm.seen = anySeen;
}

export function alarmPct(alarm) {
  return Math.round(alarm.value * 100);
}

export function alarmWord(value) {
  if (value < 0.05) return 'hushed';
  if (value < 0.35) return 'murmurs';
  if (value < 0.65) return 'uneasy';
  if (value < 0.9) return 'alarmed';
  return 'bell';
}

export function alarmTone(value) {
  if (value < 0.5) return 'green';
  if (value < 0.85) return 'amber';
  return 'red';
}

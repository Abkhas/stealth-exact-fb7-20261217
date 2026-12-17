import { ROUNDS } from '../data/rounds.js';
import { loadSave, writeSave } from './save.js';

export function createCampaign() {
  const save = loadSave();
  return {
    unlocked: save.unlocked,
    best: save.best,
    completed: save.completed,
    selRound: Math.min(ROUNDS.length - 1, Math.max(0, save.unlocked - 1)),
  };
}

export function isUnlocked(campaign, i) {
  return i < campaign.unlocked;
}

export function recordRound(campaign, result) {
  const i = result.roundIndex;
  campaign.completed[i] = true;
  const prev = campaign.best[i];
  const underPar = !!result.underPar;
  const entry = {
    time: result.time,
    par: result.par,
    underPar,
    money: result.money,
    silk: result.silk,
    silkTotal: result.silkTotal,
    prize: !!result.prize,
    plays: (prev?.plays ?? 0) + 1,
    firstClear: prev?.firstClear ?? !prev,
  };
  if (prev) {
    entry.bestTime = Math.min(prev.bestTime ?? prev.time, result.time);
    entry.bestMoney = Math.max(prev.bestMoney ?? prev.money, result.money);
    entry.underPar = prev.underPar || underPar;
    entry.prize = prev.prize || !!result.prize;
    entry.silk = Math.max(prev.silk ?? 0, result.silk);
  } else {
    entry.bestTime = result.time;
    entry.bestMoney = result.money;
  }
  campaign.best[i] = entry;
  if (i + 2 > campaign.unlocked) campaign.unlocked = Math.min(ROUNDS.length, i + 2);
  writeSave(campaign);
  return entry;
}

export function clearedCount(campaign) {
  let n = 0;
  for (let i = 0; i < ROUNDS.length; i++) if (campaign.completed[i]) n++;
  return n;
}

export function totalEarned(campaign) {
  let sum = 0;
  for (const k of Object.keys(campaign.best)) sum += campaign.best[k]?.bestMoney ?? 0;
  return sum;
}

export function resetCampaign(campaign) {
  campaign.unlocked = 1;
  campaign.best = {};
  campaign.completed = {};
  campaign.selRound = 0;
  writeSave(campaign);
}

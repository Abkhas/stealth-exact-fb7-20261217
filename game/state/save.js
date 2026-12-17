const KEY = 'hushmill.save.v1';

export function defaultSave() {
  return { unlocked: 1, best: {}, completed: {} };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    const data = JSON.parse(raw);
    return {
      unlocked: Math.max(1, Math.min(7, Number(data.unlocked) || 1)),
      best: data.best && typeof data.best === 'object' ? data.best : {},
      completed: data.completed && typeof data.completed === 'object' ? data.completed : {},
    };
  } catch (err) {
    return defaultSave();
  }
}

export function writeSave(save) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ unlocked: save.unlocked, best: save.best, completed: save.completed }));
  } catch (err) {
    // Storage can be unavailable (private mode, file://): the campaign still runs in memory.
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch (err) {
    // Nothing to clear.
  }
}

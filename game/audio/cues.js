export function wireHooks(audio) {
  return {
    onStep: (info) => audio.play(info && info.label === 'SOFT' ? 'stepSoft' : 'step'),
    onNoise: (n) => {
      if (n && n.kind === 'spool') audio.play('clatter');
    },
    onAlert: () => audio.play('alert'),
    onSnuff: () => audio.play('snuff'),
    onCatch: () => audio.play('caught'),
    onComplete: () => audio.play('complete'),
    onBell: () => audio.play('bell'),
    onPickup: (it) => audio.play(it && it.kind === 'coin' ? 'coin' : 'pickup'),
    onEye: () => audio.play('eye'),
    onThrow: (kind) => audio.play(kind === 'lint' ? 'lint' : 'toss'),
    onLock: () => audio.play('lock'),
    onDoor: () => audio.play('door'),
    onSluice: () => audio.play('sluice'),
    onBuy: () => audio.play('buy'),
  };
}

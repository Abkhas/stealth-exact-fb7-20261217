export const VIEW = { W: 1024, H: 640 };

export const PLAY = { x: 4, y: 46, w: 826, h: 540 };

export const HEADER = {
  level: { x: 4, y: 4, w: 232, h: 38 },
  brand: { x: 238, y: 4, w: 80, h: 38, cx: 278, cy: 27 },
  alarm: { x: 322, y: 4, w: 290, h: 38 },
  timer: { x: 616, y: 4, w: 214, h: 38 },
};

export const RAIL = {
  x: 836,
  y: 4,
  w: 184,
  h: 632,
  state: { x: 836, y: 4, w: 184, h: 64 },
  meters: { x: 836, y: 72, w: 184, h: 74 },
  wardens: { x: 836, y: 150, w: 184, h: 92 },
  legend: { x: 836, y: 246, w: 184, h: 132 },
  onsite: { x: 836, y: 382, w: 184, h: 78 },
  rounds: { x: 836, y: 464, w: 184, h: 84 },
  controls: { x: 836, y: 556, w: 184, h: 76 },
};

export const FOOTER = {
  x: 4,
  y: 590,
  w: 826,
  h: 46,
  slots: [
    { x: 4, y: 590, w: 86, h: 46 },
    { x: 94, y: 590, w: 86, h: 46 },
    { x: 184, y: 590, w: 86, h: 46 },
  ],
  hands: { x: 274, y: 590, w: 214, h: 46 },
  active: { x: 492, y: 590, w: 338, h: 46 },
};

export const ROUND_META = [
  { n: 1, name: 'The Dye Hall', kind: 'stealth', par: 70.0, parText: '1:10.0' },
  { n: 2, name: 'The Spinning Gallery', kind: 'stealth', par: 85.0, parText: '1:25.0' },
  { n: 3, name: 'The Counting House', kind: 'HEIST', par: 110.0, parText: '1:50.0' },
  { n: 4, name: 'The Reeling Loft', kind: 'stealth', par: 95.0, parText: '1:35.0' },
  { n: 5, name: 'The Pattern Loft', kind: 'HEIST', par: 115.0, parText: '1:55.0' },
  { n: 6, name: 'The Warping Shed', kind: 'stealth', par: 100.0, parText: '1:40.0' },
  { n: 7, name: 'The Boiler House', kind: 'HEIST', par: 120.0, parText: '2:00.0' },
];

export const OBJECTIVE_STEALTH = 'Slip out by the canal door unseen';
export const OBJECTIVE_HEIST = 'Steal the Moonmoth Silk';

export const TOOL_DEFS = {
  spool: {
    key: 'spool',
    slot: 1,
    name: 'Spool',
    price: 25,
    functionLine: 'Toss it: the clatter draws a warden.',
    icon: 'spool',
  },
  lint: {
    key: 'lint',
    slot: 2,
    name: 'Lint',
    price: 150,
    functionLine: 'Toss it: a soft cloud hides you from lanterns.',
    icon: 'lint',
  },
  pick: {
    key: 'pick',
    slot: 3,
    name: 'Pick',
    price: 75,
    functionLine: 'Hold E at a lock to pick it open.',
    icon: 'pick',
  },
};

export const TOOL_ORDER = ['spool', 'lint', 'pick'];

export const CONTROLS = [
  { keys: ['WASD/arrows'], text: 'move' },
  { keys: ['Shift'], text: 'sneak: slow, quiet steps' },
  { keys: ['E'], text: 'take · hold to pick a lock' },
  { keys: ['1', '2', '3'], text: 'spool · lint · pick' },
  { keys: ['Mouse + click'], text: 'aim and toss' },
  { keys: ['P/Esc', 'R'], text: 'pause restart' },
];

export const HANDS_LINES = [
  'WASD walk · Shift tiptoe · E take',
  '1-3 tools · click toss · E pinch lamp',
];

export const FOOTER_COUNTS = '7 rounds · 29 wardens · 6 mill systems · one way out, by the canal door';

export const LEGEND_ROWS = {
  warden: { icon: 'warden', text: 'warden + lantern cone' },
  bales: { icon: 'bale', text: 'silk bales: hide here' },
  lamplight: { icon: 'lantern', text: 'lamplight: you show' },
  step: { icon: 'foot', text: 'how far a step carries' },
  eye: { icon: 'eye', text: 'brass eye: calls wardens' },
  spool: { icon: 'spool', text: 'spool: toss to lure' },
  silk: { icon: 'silk', text: 'silk & prizes: take' },
};

export const LEGEND_BASE = ['warden', 'bales', 'lamplight', 'step', 'spool', 'silk'];
export const LEGEND_WITH_EYE = ['warden', 'bales', 'lamplight', 'step', 'eye', 'spool', 'silk'];

export const WARDEN_COUNTS = [3, 4, 3, 4, 4, 4, 7];
export const TOTAL_WARDENS = 29;

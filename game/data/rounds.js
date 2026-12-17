import { ROUND_META } from './constants.js';

const EXTRA = [
  {
    wardens: ['BRAM', 'OSRIC', 'MAUD'],
    lampLighter: 'OSRIC',
    bellPair: null,
    cartEnd: null,
    features: { loom: true, bell: false, cart: false, sluice: false, eye: false },
    silkTotal: 4,
    brief: 'Slip out by the canal door unseen.',
  },
  {
    wardens: ['CORWIN', 'TILDA', 'HEDGE', 'MABEL'],
    lampLighter: 'MABEL',
    bellPair: null,
    cartEnd: null,
    features: { loom: true, bell: false, cart: false, sluice: false, eye: false },
    silkTotal: 4,
    brief: 'Slip out by the canal door unseen.',
  },
  {
    wardens: ['HOLLIS', 'WREN', 'ANSEL'],
    lampLighter: 'ANSEL',
    bellPair: ['HOLLIS', 'ANSEL'],
    cartEnd: null,
    features: { loom: true, bell: true, cart: false, sluice: true, eye: false },
    silkTotal: 3,
    brief: 'Lift the Moonmoth Silk from the sluice, then take the canal door.',
  },
  {
    wardens: ['HASK', 'LUNE', 'FENN', 'ODO'],
    lampLighter: 'LUNE',
    bellPair: ['FENN', 'ODO'],
    cartEnd: null,
    features: { loom: true, bell: true, cart: false, sluice: false, eye: false },
    silkTotal: 4,
    brief: 'Slip out by the canal door unseen.',
  },
  {
    wardens: ['JOSS', 'MARLOW', 'PRUE', 'DAGON'],
    lampLighter: 'PRUE',
    bellPair: ['JOSS', 'MARLOW'],
    cartEnd: null,
    features: { loom: true, bell: true, cart: false, sluice: true, eye: true },
    silkTotal: 4,
    brief: 'Lift the Moonmoth Silk from the sluice, then take the canal door.',
  },
  {
    wardens: ['TAMSIN', 'PELL', 'WICK', 'GARNET'],
    lampLighter: null,
    bellPair: null,
    cartEnd: [24, 8],
    features: { loom: true, bell: false, cart: true, sluice: false, eye: false },
    silkTotal: 3,
    brief: 'Slip out by the canal door unseen.',
  },
  {
    wardens: ['AUGUST', 'NELL', 'SILAS', 'ROWAN', 'THEA', 'BRACK', 'IVY'],
    lampLighter: 'IVY',
    bellPair: ['AUGUST', 'NELL'],
    cartEnd: null,
    features: { loom: true, bell: true, cart: false, sluice: true, eye: true },
    silkTotal: 4,
    brief: 'Lift the Moonmoth Silk from the sluice, then take the canal door.',
  },
];

export const ROUNDS = ROUND_META.map((m, i) => ({ ...m, index: i, ...EXTRA[i] }));

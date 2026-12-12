// Formation presets for 7v7 flag. Offsets are yards from the center of the
// field (x) and from the line of scrimmage (y; negative = backfield).
// Everything is scaled down automatically when the field is narrow.

export const OFFENSE_LABELS = ['Q', 'C', 'X', 'Y', 'Z', 'H', 'F'];
// L / R corners, S safety, W Will, M Mike, N nickel (a second safety in two-deep looks), V viper (the rusher).
export const DEFENSE_LABELS = ['L', 'R', 'S', 'W', 'M', 'N', 'V'];

const r1 = (v) => {
  const x = Math.round(v * 10) / 10;
  return x === 0 ? 0 : x;
};

// [label, dx, y]
const OFFENSE = {
  '2x2': {
    name: '2x2 (two receivers each side)',
    p: [['Q', 0, -5], ['C', 0, 0], ['X', -14, 0], ['Y', -7, -1], ['H', 7, -1], ['Z', 14, 0], ['F', 3, -5]],
  },
  'trips-r': {
    name: 'Trips right (3x1)',
    p: [['Q', 0, -5], ['C', 0, 0], ['X', -14, 0], ['Y', 5, -1], ['H', 9.5, -1], ['Z', 14, 0], ['F', -3, -5]],
  },
  'bunch-r': {
    name: 'Bunch right',
    p: [['Q', 0, -5], ['C', 0, 0], ['X', -14, 0], ['Y', 10, 0], ['H', 12.2, -1.2], ['Z', 10, -2.4], ['F', -3, -5]],
  },
  empty: {
    name: 'Empty (3x2, no back)',
    p: [['Q', 0, -5], ['C', 0, 0], ['X', -14, 0], ['Y', -7, -1], ['H', 5.5, -1], ['F', 9.5, -1], ['Z', 14, 0]],
  },
};

const DEFENSE = {
  cover3: {
    name: 'Cover 3 look (3 deep, 4 under)',
    p: [['L', -11, 11], ['S', 0, 13], ['R', 11, 11], ['W', -12.5, 5], ['M', -4.5, 5], ['V', 4.5, 5], ['N', 12.5, 5]],
  },
  cover2: {
    name: 'Cover 2 look (2 deep, 5 under)',
    p: [['S', -8, 12], ['N', 8, 12], ['L', -14, 5], ['W', -7, 5], ['M', 0, 5], ['V', 7, 5], ['R', 14, 5]],
  },
  cover4: {
    name: 'Cover 4 look (4 deep, 3 under)',
    p: [['L', -13, 11], ['S', -4.5, 12], ['N', 4.5, 12], ['R', 13, 11], ['W', -8, 5], ['V', 0, 5], ['M', 8, 5]],
  },
  man: { name: 'Man (follows the receivers)', p: null },
};

export const OFFENSE_FORMATIONS = [
  { id: '2x2', name: OFFENSE['2x2'].name },
  { id: 'trips-r', name: OFFENSE['trips-r'].name },
  { id: 'trips-l', name: 'Trips left (3x1)' },
  { id: 'bunch-r', name: OFFENSE['bunch-r'].name },
  { id: 'bunch-l', name: 'Bunch left' },
  { id: 'empty', name: OFFENSE.empty.name },
];

export const DEFENSE_FORMATIONS = Object.entries(DEFENSE).map(([id, d]) => ({ id, name: d.name }));

function place(list, field, mirror) {
  const cx = field.width / 2;
  const maxDx = Math.max(1, ...list.map(([, dx]) => Math.abs(dx)));
  const k = Math.min(1, (field.width / 2 - 2) / maxDx);
  const yMax = field.length - field.backfield - 1;
  const yMin = -(field.backfield - 1.5);
  return list.map(([label, dx, y]) => ({
    label,
    x: r1(cx + (mirror ? -dx : dx) * k),
    y: r1(Math.max(yMin, Math.min(yMax, y))),
  }));
}

function manDefense(field, offense) {
  const cx = field.width / 2;
  const recv = offense
    .filter((p) => !(Math.abs(p.x - cx) < 1.5 && p.y < -3)) // everyone but the QB: the center is eligible too
    .sort((a, b) => a.x - b.x)
    .slice(0, DEFENSE_LABELS.length - 1);
  // S takes the center, M takes the back; the rest go left to right: L, W, (M), N, R
  const center = recv.find((p) => Math.abs(p.x - cx) < 1.5 && p.y > -1);
  const back = recv.find((p) => p !== center && p.y < -2);
  const pool = back ? ['L', 'W', 'N', 'R'] : ['L', 'W', 'M', 'N', 'R'];
  let k = 0;
  const out = recv.map((p) => {
    const label = p === center ? 'S' : p === back ? 'M' : pool[k++] || DEFENSE_LABELS[(recv.length + k) % DEFENSE_LABELS.length];
    return { label, x: r1(p.x), y: p.y < -2 ? 5.2 : 4.2 }; // off the receiver, so the letters do not overlap
  });
  out.push({ label: 'V', x: r1(cx - 3.2), y: 7.5 }); // the rusher starts as a robber
  // if the offense has fewer than six eligibles, the extra defenders sit deep and free
  const spare = [[0, 13], [-8, 11], [8, 11], [-4, 9], [4, 9]];
  for (const l of DEFENSE_LABELS) {
    if (out.length >= DEFENSE_LABELS.length) break;
    if (!out.some((p) => p.label === l)) out.push({ label: l, x: r1(cx + spare[out.length % spare.length][0]), y: spare[out.length % spare.length][1] });
  }
  const yMax = field.length - field.backfield - 1;
  return out.map((p) => ({ ...p, y: Math.min(p.y, yMax) }));
}

// Returns [{label, x, y}] for one side. `offense` (existing offense players)
// is only needed for the man-coverage preset.
export function formationPlayers(side, id, field, offense = []) {
  if (side === 'O') {
    let def = OFFENSE[id];
    let mirror = false;
    if (!def && id.endsWith('-l') && OFFENSE[id.slice(0, -2) + '-r']) {
      def = OFFENSE[id.slice(0, -2) + '-r'];
      mirror = true;
    }
    if (!def) def = OFFENSE['2x2'];
    return place(def.p, field, mirror);
  }
  if (id === 'man') return manDefense(field, offense);
  const def = DEFENSE[id] && DEFENSE[id].p ? DEFENSE[id] : DEFENSE.cover3;
  return place(def.p, field, false);
}

// Which zone each defender drops to for a given look (by label).
export const COVERAGE_ZONES = {
  cover3: { L: 'z-third', S: 'z-third', R: 'z-third', W: 'z-flat', N: 'z-flat', M: 'z-hook', V: 'z-hook' },
  cover2: { S: 'z-half', N: 'z-half', L: 'z-flat', R: 'z-flat', W: 'z-hook', M: 'z-hook', V: 'z-hook' },
  cover4: { L: 'z-quarter', S: 'z-quarter', N: 'z-quarter', R: 'z-quarter', W: 'z-flat', M: 'z-flat', V: 'z-hook' },
};

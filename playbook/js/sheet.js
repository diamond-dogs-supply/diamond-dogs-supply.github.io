// Print sheets: an ordered list of plays laid out on pages of a chosen size.
// Used for playbook pages and for small wristband cards. Everything is stored
// in inches (the dialog converts for display), so the maths stays in one unit.
// Pure functions: no DOM, so the layout can be tested in Node.

import { clamp, num, routeStart, uid } from './model.js';
import { esc, playToSVG, viewFor } from './render.js';

export const SHEET_SCHEMA = 1;
export const MAX_SHEET_PLAYS = 200;

export const PAGE_PRESETS = [
  { id: 'letter', name: 'Letter (8.5 × 11 in)', w: 8.5, h: 11 },
  { id: 'letter-l', name: 'Letter landscape (11 × 8.5 in)', w: 11, h: 8.5 },
  { id: 'a4', name: 'A4 (210 × 297 mm)', w: 210 / 25.4, h: 297 / 25.4 },
  { id: 'a4-l', name: 'A4 landscape (297 × 210 mm)', w: 297 / 25.4, h: 210 / 25.4 },
  { id: 'wristband', name: 'Wristband card (5 × 3 in)', w: 5, h: 3 },
  { id: 'index', name: 'Index card (6 × 4 in)', w: 6, h: 4 },
  { id: 'custom', name: 'Custom size', w: null, h: null },
];
export const PRESET_BY_ID = Object.fromEntries(PAGE_PRESETS.map((p) => [p.id, p]));

export const SHEET_DEFAULT = Object.freeze({
  unit: 'in',
  preset: 'letter',
  pageW: 8.5,
  pageH: 11,
  margin: 0.4,
  gap: 0.12,
  mode: 'grid', // 'grid' = fill the page with cols x rows, 'fixed' = every play is cellW x cellH,
  // 'cards' = as many cardW x cardH cards as fit, each holding a cols x rows grid of plays
  cols: 3,
  rows: 4,
  cardW: 5, // 'cards' mode: each card (a wristband, say) holds a small grid of plays
  cardH: 2.75,
  maxPer: 0, // 0 = as many as fit; otherwise stop after this many plays per page
  cellW: 2.4,
  cellH: 1.7,
  title: true,
  numbers: true,
  border: true,
  crop: true,
  order: true,
  labels: true, // zone names and rush tags (Hook, Bail, Push...)
  primary: false, // highlight read number 1
  hot: true, // show HOT tags
  fit: true, // trim the empty field past the deepest route (needs crop)
  startAt: 1, // the number printed on the first play
  repeat: false, // wristband cards: print the same card on every cut-out, so one sheet gives a card for each player
  legend: true, // full-page layouts end with a card that names the position letters (never on wristband cards)
  show: 'all',
});

const CARD_PAD = 0.06; // inside each card, around the plays
const CARD_GAP = 0.05; // between plays on a card
const round = (v, d = 3) => Math.round(v * 10 ** d) / 10 ** d;

export function normLayout(raw = {}) {
  const d = SHEET_DEFAULT;
  const preset = PRESET_BY_ID[raw.preset] ? raw.preset : raw.preset === undefined ? d.preset : 'custom';
  let pageW = clamp(num(raw.pageW, d.pageW), 2, 40);
  let pageH = clamp(num(raw.pageH, d.pageH), 2, 40);
  const pr = PRESET_BY_ID[preset];
  if (pr && pr.w) {
    pageW = pr.w;
    pageH = pr.h;
  }
  const margin = clamp(num(raw.margin, d.margin), 0, 3);
  const gap = clamp(num(raw.gap, d.gap), 0, 2);
  return {
    unit: raw.unit === 'cm' ? 'cm' : 'in',
    preset,
    pageW: round(pageW),
    pageH: round(pageH),
    margin: round(Math.min(margin, Math.min(pageW, pageH) / 3)),
    gap: round(gap),
    mode: raw.mode === 'fixed' ? 'fixed' : raw.mode === 'cards' ? 'cards' : 'grid',
    cols: Math.round(clamp(num(raw.cols, d.cols), 1, 8)),
    rows: Math.round(clamp(num(raw.rows, d.rows), 1, 10)),
    maxPer: Math.round(clamp(num(raw.maxPer, d.maxPer), 0, 80)),
    cardW: round(clamp(num(raw.cardW, d.cardW), 1.5, 40)),
    cardH: round(clamp(num(raw.cardH, d.cardH), 1, 40)),
    cellW: round(clamp(num(raw.cellW, d.cellW), 0.8, 40)),
    cellH: round(clamp(num(raw.cellH, d.cellH), 0.6, 40)),
    title: raw.title === undefined ? d.title : !!raw.title,
    numbers: raw.numbers === undefined ? d.numbers : !!raw.numbers,
    border: raw.border === undefined ? d.border : !!raw.border,
    crop: raw.crop === undefined ? d.crop : !!raw.crop,
    order: raw.order === undefined ? d.order : !!raw.order,
    labels: raw.labels === undefined ? d.labels : !!raw.labels,
    primary: raw.primary === undefined ? d.primary : !!raw.primary,
    hot: raw.hot === undefined ? d.hot : !!raw.hot,
    fit: raw.fit === undefined ? d.fit : !!raw.fit,
    legend: raw.legend === undefined ? d.legend : !!raw.legend,
    startAt: Math.round(clamp(num(raw.startAt, d.startAt), 1, 99)),
    repeat: raw.repeat === undefined ? d.repeat : !!raw.repeat,
    show: ['all', 'off', 'def'].includes(raw.show) ? raw.show : 'all',
  };
}

// Works out the grid for a layout: how many plays per page and how big each is.
export function layoutSheet(layoutIn) {
  const L = normLayout(layoutIn);
  const usableW = L.pageW - 2 * L.margin;
  const usableH = L.pageH - 2 * L.margin;
  let cols;
  let rows;
  let cellW;
  let cellH;
  if (L.mode === 'cards') {
    // cut-out cards on the page, each holding a small grid of plays
    const cardW = Math.min(L.cardW, usableW);
    const cardH = Math.min(L.cardH, usableH);
    const cardCols = Math.max(1, Math.floor((usableW + L.gap + 1e-6) / (cardW + L.gap)));
    const cardRows = Math.max(1, Math.floor((usableH + L.gap + 1e-6) / (cardH + L.gap)));
    cols = L.cols;
    rows = L.rows;
    cellW = (cardW - 2 * CARD_PAD - CARD_GAP * (cols - 1)) / cols;
    cellH = (cardH - 2 * CARD_PAD - CARD_GAP * (rows - 1)) / rows;
    const perCard = cols * rows;
    const ok = usableW > 0.5 && usableH > 0.5 && cellW >= 0.5 && cellH >= 0.4;
    return {
      layout: L, cols, rows, cellW: round(cellW), cellH: round(cellH), cardW: round(cardW), cardH: round(cardH), cardCols, cardRows,
      perCard, perPage: cardCols * cardRows * perCard, fit: cardCols * cardRows * perCard, usableW: round(usableW), usableH: round(usableH), ok,
    };
  }
  if (L.mode === 'fixed') {
    cellW = Math.min(L.cellW, usableW);
    cellH = Math.min(L.cellH, usableH);
    cols = Math.max(1, Math.floor((usableW + L.gap + 1e-6) / (cellW + L.gap)));
    rows = Math.max(1, Math.floor((usableH + L.gap + 1e-6) / (cellH + L.gap)));
  } else {
    cols = L.cols;
    rows = L.rows;
    cellW = (usableW - L.gap * (cols - 1)) / cols;
    cellH = (usableH - L.gap * (rows - 1)) / rows;
  }
  const ok = usableW > 0.5 && usableH > 0.5 && cellW >= 0.5 && cellH >= 0.4;
  return { layout: L, cols, rows, cellW: round(cellW), cellH: round(cellH), perPage: L.maxPer > 0 ? Math.min(L.maxPer, cols * rows) : cols * rows, fit: cols * rows, usableW: round(usableW), usableH: round(usableH), ok };
}

export function pageCount(nPlays, perPage) {
  return nPlays <= 0 ? 0 : Math.ceil(nPlays / Math.max(1, perPage));
}

// The @page rule that makes the browser print at exactly the sheet size.
export function pageStyle(layoutIn) {
  const L = normLayout(layoutIn);
  return `@page{size:${L.pageW}in ${L.pageH}in;margin:0}`;
}

// Finds the downfield scale that makes the cropped view's shape match the
// cell's, so the diagram fills a wide cell instead of leaving empty bands. The
// scale goes to the renderer (play._ky), which applies it to the yard lines,
// players, routes and zones together, so depths stay honest: a 10 yard route
// still ends on the 10 yard line, the lines are just closer together. Tall
// cells are left alone: the diagram simply gets more room downfield. Never
// squeezes the deep part below 30% or the near part below 65%.
// Spreads players and routes sideways (up to 35%, and never past the field) so
// a play fills a wide cell. Positions only: circles and letters keep their size.
export function stretchX(play, kx) {
  const q = JSON.parse(JSON.stringify(play));
  const cx = q.field.width / 2;
  for (const p of q.players) p.x = cx + (p.x - cx) * kx;
  for (const r of q.routes) {
    for (const pt of r.points) pt.x *= kx;
    if (r.zone) r.zone.rx *= kx;
  }
  return q;
}

// The biggest sideways stretch that keeps every player, route point and zone on the field.
function maxStretch(play) {
  const W = play.field.width;
  const cx = W / 2;
  let k = 1.35;
  const need = (dx) => {
    const d = Math.abs(dx);
    if (d > 0.01) k = Math.min(k, (cx - 0.8) / d);
  };
  const pl = new Map(play.players.map((p) => [p.id, p]));
  for (const p of play.players) need(p.x - cx);
  for (const r of play.routes) {
    const p = pl.get(r.playerId);
    if (!p) continue;
    if (r.kind === 'zone' && r.points.length) {
      need(p.x + r.points[0].x - cx);
      need(Math.abs(p.x + r.points[0].x - cx) + (r.zone ? r.zone.rx : 0));
    } else {
      const s = routeStart(play, r);
      for (const pt of r.points) need(s.x + pt.x - cx);
    }
  }
  return Math.max(1, k);
}

function fillWidth(play, L, aspect) {
  if (!L.fit || !L.crop) return play;
  const vopts = { show: L.show, title: L.title || L.numbers };
  const shape = (p) => {
    const v = viewFor(p, vopts);
    return v.w / v.h;
  };
  if (shape(play) >= aspect * 0.97) return play;
  const kmax = maxStretch(play);
  if (kmax <= 1.01) return play;
  let lo = 1;
  let hi = kmax;
  let best = play;
  for (let i = 0; i < 7; i++) {
    const mid = (lo + hi) / 2;
    const cand = stretchX(play, mid);
    if (shape(cand) < aspect) {
      best = cand;
      lo = mid;
    } else hi = mid;
  }
  return best;
}

function cellSVG(playIn, n, L, aspect, cellW) {
  const play = fillWidth(playIn, L, aspect);
  let titleText;
  if (L.title && L.numbers) titleText = `${n}. ${play.name || 'Untitled play'}`;
  else if (L.numbers) titleText = String(n);
  return playToSVG(play, {
    theme: 'print',
    show: L.show,
    order: L.order,
    labels: L.labels,
    primary: L.primary,
    hot: L.hot,
    crop: L.crop,
    trim: L.fit,
    aspect,
    title: L.title || L.numbers,
    titleText,
    cellWIn: cellW,
  });
}


// The position key: what each letter means, so subs and new players can learn them.
export const OFFENSE_KEY = [['Q', 'Quarterback'], ['C', 'Center'], ['X', 'Outside receiver, left'], ['Z', 'Outside receiver, right'], ['Y', 'Inside receiver, left'], ['H', 'Inside receiver, right'], ['F', 'Back']];
export const DEFENSE_KEY = [['L', 'Left corner'], ['R', 'Right corner'], ['S', 'Safety'], ['W', 'Will linebacker (left)'], ['M', 'Mike linebacker (middle)'], ['N', 'Nickel linebacker'], ['V', 'Viper (the rusher)']];

function legendCell(L, cellW, bordered) {
  const pt = Math.max(4.2, Math.min(9, cellW * 2.5));
  const col = (title, rows) => `<div><b>${title}</b>${rows.map(([k, v]) => `<div class="lg-row"><span class="lg-k">${esc(k)}</span> ${esc(v)}</div>`).join('')}</div>`;
  const parts = [];
  if (L.show !== 'def') parts.push(col('Offense', OFFENSE_KEY));
  if (L.show !== 'off') parts.push(col('Defense', DEFENSE_KEY));
  return `<div class="cell legend${bordered ? ' bordered' : ''}" role="group" aria-label="Position key" style="font-size:${round(pt, 2)}pt;grid-template-columns:repeat(${parts.length},1fr)">${parts.join('')}</div>`;
}

// Markup for the pages. `plays` are full play objects in print order.
export function sheetHTML(playsIn, layoutIn) {
  const g = layoutSheet(layoutIn);
  const L = g.layout;
  const plays = L.legend && L.mode !== 'cards' ? [...playsIn, { legend: true }] : playsIn; // the key is the last card of a full-page sheet
  const aspect = g.cellW / g.cellH;
  const pages = [];
  if (L.mode === 'cards') {
    const cellStyle = `grid-template-columns:repeat(${g.cols},${g.cellW}in);grid-auto-rows:${g.cellH}in;gap:${CARD_GAP}in;padding:${CARD_PAD}in`;
    const cell = (p, n) => p.legend ? legendCell(L, g.cellW, L.border) : `<div class="cell${L.border ? ' bordered' : ''}" role="group" aria-label="${esc(`Play ${n}: ${p.name || 'Untitled'}`)}">${cellSVG(p, n, L, aspect, g.cellW)}</div>`;
    const nCards = g.cardCols * g.cardRows;
    const step = L.repeat ? g.perCard : g.perPage; // repeating: each page is one card design, printed on every cut-out
    for (let i = 0; i < plays.length; i += step) {
      const cards = [];
      if (L.repeat) {
        const inner = plays.slice(i, i + g.perCard).map((p, k) => cell(p, L.startAt + i + k)).join('');
        for (let c = 0; c < nCards; c++) cards.push(`<div class="cut-card" style="width:${g.cardW}in;height:${g.cardH}in;${cellStyle}">${inner}</div>`);
      } else {
        for (let j = i; j < Math.min(plays.length, i + g.perPage); j += g.perCard) {
          const inner = plays.slice(j, Math.min(plays.length, j + g.perCard)).map((p, k) => cell(p, L.startAt + j + k)).join('');
          cards.push(`<div class="cut-card" style="width:${g.cardW}in;height:${g.cardH}in;${cellStyle}">${inner}</div>`);
        }
      }
      const style = `width:${L.pageW}in;height:${round(L.pageH - 0.02)}in;padding:${L.margin}in;gap:${L.gap}in;grid-template-columns:repeat(${g.cardCols},${g.cardW}in);grid-auto-rows:${g.cardH}in;justify-content:center;align-content:center`;
      pages.push(`<section class="sheet-page cards" style="${style}">${cards.join('')}</section>`);
    }
    return pages.join('');
  }
  for (let i = 0; i < plays.length; i += g.perPage) {
    const cells = plays
      .slice(i, i + g.perPage)
      .map((p, k) => p.legend ? legendCell(L, g.cellW, L.border) : `<div class="cell${L.border ? ' bordered' : ''}" role="group" aria-label="${esc(`Play ${L.startAt + i + k}: ${p.name || 'Untitled'}`)}">${cellSVG(p, L.startAt + i + k, L, aspect, g.cellW)}</div>`)
      .join('');
    // 0.02in shorter than the paper so rounding can never spill onto an extra page
    const style = `width:${L.pageW}in;height:${round(L.pageH - 0.02)}in;padding:${L.margin}in;gap:${L.gap}in;grid-template-columns:repeat(${g.cols},${g.cellW}in);grid-auto-rows:${g.cellH}in`;
    pages.push(`<section class="sheet-page" style="${style}">${cells}</section>`);
  }
  return pages.join('');
}

// ---- saved sheets ---------------------------------------------------------------
export function newSheet(name = 'Sheet 1', playIds = []) {
  return { v: SHEET_SCHEMA, id: uid(), name, plays: playIds.slice(0, MAX_SHEET_PLAYS), layout: normLayout({}) };
}

const str = (v, max) => (typeof v === 'string' ? v : '').slice(0, max);

export function validateSheet(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('Not a sheet');
  const ids = Array.isArray(raw.plays) ? raw.plays.filter((x) => typeof x === 'string').map((x) => x.slice(0, 24)) : [];
  return {
    v: SHEET_SCHEMA,
    id: str(raw.id, 24) || uid(),
    name: str(raw.name, 60) || 'Untitled sheet',
    plays: ids.slice(0, MAX_SHEET_PLAYS),
    layout: normLayout(raw.layout),
  };
}

// Unit helpers for the dialog (storage is always inches).
export const toUnit = (inches, unit) => round(unit === 'cm' ? inches * 2.54 : inches, 2);
export const fromUnit = (v, unit) => (unit === 'cm' ? v / 2.54 : v);

// Japan in Numbers -- rendering and interaction.
// Hash routes: #/ (overview), #/population, #/economy, #/prefectures, #/land.
// All charts are hand-built SVG; all data comes from data.js (no network).
import {
  HEADLINES, POPULATION_TREND, AGE_STRUCTURE, VITAL, FERTILITY, LONGEVITY,
  GDP_TREND, UNEMPLOYMENT, TRADE_2023, FACTS, CLIMATE, PREFECTURES, REGIONS, SOURCES,
} from './data.js';

const app = document.getElementById('app');
const fmt = (n) => n.toLocaleString('en-US');
const density = (p) => Math.round(p.pop / p.area);

/* ---------------- SVG chart helpers ---------------- */
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}
function text(parent, x, y, str, attrs = {}) {
  const t = el('text', { x, y, 'font-size': 11, fill: '#5b6675', ...attrs }, parent);
  t.textContent = str;
  return t;
}

// Line chart of {x, y} points with axis labels; returns an SVG element.
function lineChart(points, { w = 640, h = 240, color = '#1f5fa6', yLabel = '', xEvery = 1, yTicks = 4, formatY = (v) => v } = {}) {
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'chart', role: 'img' });
  const padL = 52, padR = 12, padT = 12, padB = 26;
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  const span = (yMax - yMin) || 1;
  yMin -= span * 0.12; yMax += span * 0.12;
  const X = (v) => padL + ((v - xMin) / (xMax - xMin)) * (w - padL - padR);
  const Y = (v) => padT + (1 - (v - yMin) / (yMax - yMin)) * (h - padT - padB);
  for (let i = 0; i <= yTicks; i++) {
    const v = yMin + ((yMax - yMin) * i) / yTicks;
    el('line', { x1: padL, x2: w - padR, y1: Y(v), y2: Y(v), stroke: '#e4e9ef', 'stroke-width': 1 }, svg);
    text(svg, padL - 7, Y(v) + 4, formatY(v), { 'text-anchor': 'end' });
  }
  points.forEach((p, i) => {
    if (i % xEvery === 0 || i === points.length - 1) text(svg, X(p.x), h - 8, String(p.x), { 'text-anchor': 'middle' });
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  el('path', { d: path, fill: 'none', stroke: color, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
  for (const p of points) el('circle', { cx: X(p.x), cy: Y(p.y), r: 3, fill: color }, svg);
  if (yLabel) text(svg, w - padR, 10, yLabel, { 'font-size': 10.5, 'text-anchor': 'end' });
  return svg;
}

// Vertical bars of {label, value}; returns an SVG element.
function barChart(items, { w = 640, h = 240, color = '#1f5fa6', formatY = (v) => v, formatV = (v) => v } = {}) {
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'chart', role: 'img' });
  const padL = 52, padR = 12, padT = 18, padB = 26;
  const max = Math.max(...items.map((d) => d.value)) * 1.08;
  const Y = (v) => padT + (1 - v / max) * (h - padT - padB);
  for (let i = 0; i <= 4; i++) {
    const v = (max * i) / 4;
    el('line', { x1: padL, x2: w - padR, y1: Y(v), y2: Y(v), stroke: '#e4e9ef' }, svg);
    text(svg, padL - 7, Y(v) + 4, formatY(v), { 'text-anchor': 'end' });
  }
  const slot = (w - padL - padR) / items.length;
  items.forEach((d, i) => {
    const bw = Math.min(54, slot * 0.62);
    const x = padL + slot * i + (slot - bw) / 2;
    el('rect', { x, y: Y(d.value), width: bw, height: Y(0) - Y(d.value), rx: 3, fill: d.color ?? color }, svg);
    text(svg, x + bw / 2, Y(d.value) - 5, formatV(d.value), { 'text-anchor': 'middle', 'font-weight': 600, fill: '#1c2430' });
    text(svg, x + bw / 2, h - 8, d.label, { 'text-anchor': 'middle' });
  });
  return svg;
}

// Two-series grouped bars (births vs deaths).
function groupedBars(items, { w = 640, h = 250 } = {}) {
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'chart', role: 'img' });
  const padL = 56, padR = 12, padT = 20, padB = 26;
  const max = Math.max(...items.flatMap((d) => [d.a, d.b])) * 1.08;
  const Y = (v) => padT + (1 - v / max) * (h - padT - padB);
  for (let i = 0; i <= 4; i++) {
    const v = (max * i) / 4;
    el('line', { x1: padL, x2: w - padR, y1: Y(v), y2: Y(v), stroke: '#e4e9ef' }, svg);
    text(svg, padL - 7, Y(v) + 4, (v / 1000).toFixed(0) + 'k', { 'text-anchor': 'end' });
  }
  const slot = (w - padL - padR) / items.length;
  items.forEach((d, i) => {
    const bw = Math.min(24, slot * 0.3);
    const x0 = padL + slot * i + slot / 2;
    el('rect', { x: x0 - bw - 2, y: Y(d.a), width: bw, height: Y(0) - Y(d.a), rx: 3, fill: '#2e7d5b' }, svg);
    el('rect', { x: x0 + 2, y: Y(d.b), width: bw, height: Y(0) - Y(d.b), rx: 3, fill: '#b03a2e' }, svg);
    text(svg, x0, h - 8, d.label, { 'text-anchor': 'middle' });
  });
  el('rect', { x: padL, y: 2, width: 10, height: 10, fill: '#2e7d5b' }, svg);
  text(svg, padL + 14, 11, 'Births', { fill: '#1c2430' });
  el('rect', { x: padL + 70, y: 2, width: 10, height: 10, fill: '#b03a2e' }, svg);
  text(svg, padL + 84, 11, 'Deaths', { fill: '#1c2430' });
  return svg;
}

// 100% stacked horizontal bars for the age structure.
function ageBars(rows, { w = 640, rowH = 34 } = {}) {
  const h = rows.length * rowH + 30;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'chart', role: 'img' });
  const padL = 46, padR = 10;
  const colors = ['#7fb069', '#1f5fa6', '#b03a2e'];
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    text(svg, padL - 8, y + 17, String(r.year), { 'text-anchor': 'end', 'font-weight': 600, fill: '#1c2430' });
    let x = padL;
    [r.young, r.working, r.aged].forEach((v, j) => {
      const bw = ((w - padL - padR) * v) / 100;
      el('rect', { x, y, width: bw, height: 22, fill: colors[j] }, svg);
      if (bw > 34) text(svg, x + bw / 2, y + 15, v.toFixed(1) + '%', { 'text-anchor': 'middle', fill: '#fff', 'font-weight': 600 });
      x += bw;
    });
  });
  const ly = h - 12;
  const labels = ['0–14', '15–64', '65 and over'];
  let lx = padL;
  labels.forEach((s, j) => {
    el('rect', { x: lx, y: ly - 9, width: 10, height: 10, fill: colors[j] }, svg);
    text(svg, lx + 14, ly, s, { fill: '#1c2430' });
    lx += 14 + s.length * 7 + 26;
  });
  return svg;
}

/* ---------------- shared fragments ---------------- */
function panel(title, sub, ...children) {
  const s = document.createElement('section');
  s.className = 'panel';
  const h = document.createElement('h3');
  h.textContent = title;
  s.appendChild(h);
  if (sub) {
    const p = document.createElement('p');
    p.className = 'panel-sub';
    p.textContent = sub;
    s.appendChild(p);
  }
  for (const c of children) s.appendChild(c);
  return s;
}
function srcLine(text) {
  const p = document.createElement('p');
  p.className = 'src';
  p.textContent = 'Source: ' + text;
  return p;
}
function hero(titleHtml, lede) {
  const d = document.createElement('div');
  d.className = 'hero';
  const h = document.createElement('h1');
  h.innerHTML = titleHtml;
  const p = document.createElement('p');
  p.textContent = lede;
  d.append(h, p);
  return d;
}

/* ---------------- routes ---------------- */
function viewHome() {
  const frag = document.createDocumentFragment();
  frag.appendChild(hero(
    'Japan, told by its <span class="accent">official numbers</span>',
    'A guided tour of the statistics Japan publishes about itself — how many people live here, how the country is ageing, what the economy produces, and how the 47 prefectures compare. Every figure names its source and year.',
  ));
  const cards = document.createElement('div');
  cards.className = 'cards';
  for (const c of HEADLINES) {
    const d = document.createElement('div');
    d.className = 'stat-card';
    d.innerHTML = `<div class="label"></div><div class="value"></div><div class="sub"></div><div class="note"></div>`;
    d.querySelector('.label').textContent = c.label;
    d.querySelector('.value').textContent = c.value;
    d.querySelector('.sub').textContent = c.sub;
    d.querySelector('.note').textContent = c.note;
    cards.appendChild(d);
  }
  frag.appendChild(cards);

  const trend = lineChart(POPULATION_TREND.map((d) => ({ x: d.year, y: d.total })), {
    color: '#b03a2e', yLabel: 'thousand people', xEvery: 1, formatY: (v) => fmt(Math.round(v)),
  });
  frag.appendChild(panel(
    'Population peaked in 2008 — and has fallen since',
    'Census counts and October 1 estimates, thousand people. The 2008 estimate of 128.08 million is the highest ever recorded.',
    trend, srcLine('Statistics Bureau of Japan, Population Census and Population Estimates'),
  ));

  const links = document.createElement('div');
  links.className = 'link-cards';
  for (const [href, title, desc] of [
    ['#/population', 'Population & society', 'Ageing, births and deaths, life expectancy, households.'],
    ['#/economy', 'Economy & work', 'GDP, jobs, prices and trade.'],
    ['#/prefectures', 'The 47 prefectures', 'A tile map, a searchable table and a comparison tool.'],
    ['#/land', 'Land & life', 'Mountains, forests, climate — and how long people live.'],
  ]) {
    const a = document.createElement('a');
    a.className = 'link-card';
    a.href = href;
    const b = document.createElement('b');
    b.textContent = title;
    const s = document.createElement('span');
    s.textContent = desc;
    const g = document.createElement('span');
    g.className = 'go';
    g.textContent = 'Explore →';
    a.append(b, s, g);
    links.appendChild(a);
  }
  frag.appendChild(links);

  const facts = document.createElement('ul');
  facts.className = 'fact-list';
  for (const [k, v] of FACTS) {
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = k;
    li.append(b, document.createTextNode(v));
    facts.appendChild(li);
  }
  frag.appendChild(panel('Japan at a glance', null, facts));
  return frag;
}

function viewPopulation() {
  const frag = document.createDocumentFragment();
  const t = document.createElement('h2');
  t.className = 'section-title';
  t.textContent = 'Population & society';
  const lede = document.createElement('p');
  lede.className = 'section-lede';
  lede.textContent = 'Japan is the world\'s most aged large society: nearly three in ten people are 65 or over, births have fallen below 700,000 a year, and the population has shrunk every year since 2011.';
  frag.append(t, lede);

  frag.appendChild(panel(
    'The ageing of Japan',
    'Share of the population by age group, %. In 1970 one person in fourteen was 65 or over; in 2024 it is nearly one in three.',
    ageBars(AGE_STRUCTURE), srcLine('Statistics Bureau of Japan, Population Census and Population Estimates'),
  ));

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  const vital = groupedBars(VITAL.map((d) => ({ label: String(d.year), a: d.births, b: d.deaths })));
  grid.appendChild(panel(
    'Births and deaths',
    'Deaths have outnumbered births since 2007; in 2024 the gap was about 919,000 people.',
    vital, srcLine('Ministry of Health, Labour and Welfare, Vital Statistics'),
  ));
  const fert = barChart(FERTILITY.map((d) => ({ label: String(d.year), value: d.rate })), {
    color: '#c9920e', formatY: (v) => v.toFixed(1), formatV: (v) => v.toFixed(2),
  });
  grid.appendChild(panel(
    'Total fertility rate',
    'Children per woman. The 2024 rate of 1.15 is the lowest on record; replacement level is about 2.07.',
    fert, srcLine('Ministry of Health, Labour and Welfare, Vital Statistics'),
  ));
  frag.appendChild(grid);

  const kv = document.createElement('div');
  kv.className = 'kv';
  for (const [k, v, d] of [
    ['Under 15', '13.83 M', '11.2% of the population, Oct 2024 — a record low share'],
    ['Working age 15–64', '73.73 M', '59.6% of the population, Oct 2024'],
    ['Aged 75 and over', '20.78 M', '16.8% of the population, Oct 2024 — a record high'],
    ['Foreign residents', '3.51 M', 'Record high, Oct 2024; Japanese nationals: 120.30 M'],
  ]) {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = '<div class="k"></div><div class="v"></div><div class="d"></div>';
    item.querySelector('.k').textContent = k;
    item.querySelector('.v').textContent = v;
    item.querySelector('.d').textContent = d;
    kv.appendChild(item);
  }
  frag.appendChild(panel('The population in 2024', 'October 1, 2024 estimates', kv,
    srcLine('Statistics Bureau of Japan, Population Estimates as of October 1, 2024')));
  return frag;
}

function viewEconomy() {
  const frag = document.createDocumentFragment();
  const t = document.createElement('h2');
  t.className = 'section-title';
  t.textContent = 'Economy & work';
  const lede = document.createElement('p');
  lede.className = 'section-lede';
  lede.textContent = 'The world\'s fourth-largest economy in 2023, with very low unemployment, two decades of near-zero inflation behind it — and prices rising again since 2022.';
  frag.append(t, lede);

  const gdp = lineChart(GDP_TREND.map((d) => ({ x: d.year, y: d.usd })), {
    color: '#1f5fa6', yLabel: 'trillion US$', xEvery: 1, formatY: (v) => v.toFixed(1),
  });
  frag.appendChild(panel(
    'Nominal GDP in dollars rises and falls with the yen',
    'Trillion US dollars. The 2012 peak reflects a strong yen; in yen terms GDP reached ¥591.9 trillion in 2023, its highest ever.',
    gdp, srcLine('World Bank national accounts; Cabinet Office SNA for the yen figure'),
  ));

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  const unemp = lineChart(UNEMPLOYMENT.map((d) => ({ x: d.year, y: d.rate })), {
    color: '#2e7d5b', yLabel: '% unemployed', xEvery: 2, formatY: (v) => v.toFixed(1),
  });
  grid.appendChild(panel(
    'Unemployment stays low',
    'Annual average unemployment rate, %. Even in 2020 it reached only 2.8%.',
    unemp, srcLine('Statistics Bureau of Japan, Labour Force Survey'),
  ));
  const trade = barChart([
    { label: 'Exports', value: TRADE_2023.exports, color: '#1f5fa6' },
    { label: 'Imports', value: TRADE_2023.imports, color: '#b03a2e' },
  ], { formatY: (v) => '¥' + v.toFixed(0) + 'T', formatV: (v) => '¥' + v.toFixed(1) + 'T' });
  grid.appendChild(panel(
    'Trade in 2023: exports pass ¥100 trillion',
    'Goods trade, trillion yen. Imports exceeded exports by ¥9.3 trillion, a third straight annual deficit.',
    trade, srcLine('Ministry of Finance, Trade Statistics of Japan, 2023'),
  ));
  frag.appendChild(grid);

  const kv = document.createElement('div');
  kv.className = 'kv';
  for (const [k, v, d] of [
    ['GDP per person', '$33,800', 'World Bank, 2023'],
    ['Labour force', '≈ 69.5 M', '2024 annual average, Labour Force Survey'],
    ['Consumer prices', '+2.7%', 'All-items CPI, 2024 annual average'],
    ['Trade balance', '−¥9.3 T', 'Goods, calendar 2023'],
  ]) {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = '<div class="k"></div><div class="v"></div><div class="d"></div>';
    item.querySelector('.k').textContent = k;
    item.querySelector('.v').textContent = v;
    item.querySelector('.d').textContent = d;
    kv.appendChild(item);
  }
  frag.appendChild(panel('Key indicators', null, kv));
  return frag;
}

/* Prefectures view keeps its own state across renders within the page. */
const prefState = { selected: 'Tokyo', region: 'All', query: '', sortKey: 'pop', sortDir: -1, compareA: 'Tokyo', compareB: 'Osaka' };

function viewPrefectures() {
  const frag = document.createDocumentFragment();
  const t = document.createElement('h2');
  t.className = 'section-title';
  t.textContent = 'The 47 prefectures';
  const lede = document.createElement('p');
  lede.className = 'section-lede';
  lede.textContent = 'Population from the 2020 Census and land area from the Geospatial Information Authority. Tokyo holds 14.0 million people on 0.6% of the land; Hokkaido holds 5.2 million on 22%.';
  frag.append(t, lede);

  /* Map + detail */
  const mapPanel = panel('Prefecture map', 'Each tile is one prefecture, shaded by population density (people per km²). Select a tile — or a table row — for its figures.');
  const wrap = document.createElement('div');
  wrap.className = 'map-wrap';
  const mapBox = document.createElement('div');
  const grid = document.createElement('div');
  grid.className = 'tile-map';
  const densities = PREFECTURES.map(density);
  const dMin = Math.min(...densities), dMax = Math.max(...densities);
  const shade = (d) => {
    const r = (Math.log(d) - Math.log(dMin)) / (Math.log(dMax) - Math.log(dMin));
    const l = 86 - r * 52; // lightness 86% -> 34%
    return `hsl(210 62% ${l}%)`;
  };
  for (const p of PREFECTURES) {
    const b = document.createElement('button');
    b.className = 'tile';
    b.style.gridColumn = String(p.tile[0] + 1);
    b.style.gridRow = String(p.tile[1] + 1);
    b.style.background = shade(density(p));
    b.setAttribute('aria-pressed', String(prefState.selected === p.name));
    b.setAttribute('aria-label', `${p.name}: population ${fmt(p.pop)}, density ${fmt(density(p))} per km²`);
    const bn = document.createElement('b');
    bn.textContent = p.name;
    const sn = document.createElement('span');
    sn.textContent = (p.pop / 1e6).toFixed(1) + 'M';
    b.append(bn, sn);
    b.addEventListener('click', () => { prefState.selected = p.name; render(); });
    grid.appendChild(b);
  }
  mapBox.appendChild(grid);
  const legend = document.createElement('div');
  legend.className = 'legend';
  legend.innerHTML = '<span>Sparser</span><div class="scale"></div><span>Denser</span>';
  mapBox.appendChild(legend);
  wrap.appendChild(mapBox);

  const detail = document.createElement('div');
  detail.className = 'detail-card';
  const sel = PREFECTURES.find((p) => p.name === prefState.selected) ?? PREFECTURES[12];
  const rank = [...PREFECTURES].sort((a, b) => b.pop - a.pop).findIndex((p) => p.name === sel.name) + 1;
  const dh = document.createElement('h4');
  dh.textContent = sel.name + ' — ' + sel.region;
  const dl = document.createElement('dl');
  for (const [k, v] of [
    ['Population (2020)', fmt(sel.pop)],
    ['Rank by population', '#' + rank + ' of 47'],
    ['Land area', fmt(sel.area) + ' km²'],
    ['Density', fmt(density(sel)) + ' people/km²'],
    ['Share of Japan', ((sel.pop / 126146099) * 100).toFixed(1) + '%'],
  ]) {
    const dt = document.createElement('dt');
    dt.textContent = k;
    const dd = document.createElement('dd');
    dd.textContent = v;
    dl.append(dt, dd);
  }
  detail.append(dh, dl);
  wrap.appendChild(detail);
  mapPanel.appendChild(wrap);
  frag.appendChild(mapPanel);

  /* Compare tool */
  const cmpPanel = panel('Compare two prefectures', 'Population, area and density side by side.');
  const controls = document.createElement('div');
  controls.className = 'controls';
  const mkSelect = (value, onChange) => {
    const s = document.createElement('select');
    for (const p of PREFECTURES) {
      const o = document.createElement('option');
      o.value = p.name;
      o.textContent = p.name;
      if (p.name === value) o.selected = true;
      s.appendChild(o);
    }
    s.addEventListener('change', () => onChange(s.value));
    return s;
  };
  controls.append(
    mkSelect(prefState.compareA, (v) => { prefState.compareA = v; render(); }),
    mkSelect(prefState.compareB, (v) => { prefState.compareB = v; render(); }),
  );
  cmpPanel.appendChild(controls);
  const pa = PREFECTURES.find((p) => p.name === prefState.compareA);
  const pb = PREFECTURES.find((p) => p.name === prefState.compareB);
  const bars = document.createElement('div');
  bars.className = 'compare-bars';
  for (const [label, va, vb, unit] of [
    ['Population', pa.pop, pb.pop, ''],
    ['Area km²', pa.area, pb.area, ''],
    ['Density /km²', density(pa), density(pb), ''],
  ]) {
    for (const [p, v, cls] of [[pa, va, ''], [pb, vb, 'b']]) {
      const row = document.createElement('div');
      row.className = 'compare-row';
      const name = document.createElement('span');
      name.textContent = (label === 'Population' ? p.name + ' · ' : '') + (label === 'Population' ? 'Population' : label);
      if (label !== 'Population') name.textContent = p.name + ' · ' + label;
      const barBox = document.createElement('div');
      const bar = document.createElement('div');
      bar.className = 'bar ' + cls;
      bar.style.width = Math.max(2, (v / Math.max(va, vb)) * 100) + '%';
      barBox.appendChild(bar);
      const val = document.createElement('span');
      val.className = 'val';
      val.textContent = fmt(v) + unit;
      row.append(name, barBox, val);
      bars.appendChild(row);
    }
  }
  cmpPanel.appendChild(bars);
  frag.appendChild(cmpPanel);

  /* Table */
  const tablePanel = panel('All 47 prefectures', 'Search, filter by region, and sort by any column. Select a row to see it on the map above.');
  const tc = document.createElement('div');
  tc.className = 'controls';
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Search prefectures…';
  search.value = prefState.query;
  search.setAttribute('aria-label', 'Search prefectures');
  search.addEventListener('input', () => {
    prefState.query = search.value;
    const pos = search.selectionStart;
    render();
    const again = document.querySelector('input[type="search"]');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
  tc.appendChild(search);
  for (const r of REGIONS) {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = r;
    chip.setAttribute('aria-pressed', String(prefState.region === r));
    chip.addEventListener('click', () => { prefState.region = r; render(); });
    tc.appendChild(chip);
  }
  tablePanel.appendChild(tc);

  const rows = PREFECTURES
    .filter((p) => (prefState.region === 'All' || p.region === prefState.region))
    .filter((p) => p.name.toLowerCase().includes(prefState.query.trim().toLowerCase()))
    .sort((a, b) => {
      const k = prefState.sortKey;
      const va = k === 'density' ? density(a) : k === 'name' ? a.name : a[k];
      const vb = k === 'density' ? density(b) : k === 'name' ? b.name : b[k];
      return (va < vb ? -1 : va > vb ? 1 : 0) * prefState.sortDir;
    });
  const tableWrap = document.createElement('div');
  tableWrap.className = 'table-wrap';
  const table = document.createElement('table');
  table.className = 'data';
  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  for (const [key, label] of [['name', 'Prefecture'], ['pop', 'Population 2020'], ['area', 'Area km²'], ['density', 'Density /km²']]) {
    const th = document.createElement('th');
    const btn = document.createElement('button');
    btn.textContent = label + (prefState.sortKey === key ? (prefState.sortDir === -1 ? ' ↓' : ' ↑') : '');
    btn.addEventListener('click', () => {
      if (prefState.sortKey === key) prefState.sortDir *= -1;
      else { prefState.sortKey = key; prefState.sortDir = key === 'name' ? 1 : -1; }
      render();
    });
    th.appendChild(btn);
    trh.appendChild(th);
  }
  thead.appendChild(trh);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  for (const p of rows) {
    const tr = document.createElement('tr');
    if (p.name === prefState.selected) tr.className = 'selected';
    for (const v of [p.name, fmt(p.pop), fmt(p.area), fmt(density(p))]) {
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(td);
    }
    tr.addEventListener('click', () => { prefState.selected = p.name; render(); });
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  tableWrap.appendChild(table);
  tablePanel.appendChild(tableWrap);
  const count = document.createElement('p');
  count.className = 'src';
  count.textContent = `Showing ${rows.length} of 47 prefectures. Source: Statistics Bureau of Japan, Population Census 2020; Geospatial Information Authority of Japan (areas).`;
  tablePanel.appendChild(count);
  frag.appendChild(tablePanel);
  return frag;
}

function viewLand() {
  const frag = document.createDocumentFragment();
  const t = document.createElement('h2');
  t.className = 'section-title';
  t.textContent = 'Land & life';
  const lede = document.createElement('p');
  lede.className = 'section-lede';
  lede.textContent = 'A mountainous island country stretching 3,000 km from Hokkaido to Okinawa — with the climate range to match, and the longest-lived people in the world.';
  frag.append(t, lede);

  const kv = document.createElement('div');
  kv.className = 'kv';
  for (const [k, v, d] of [
    ['Land area', '377,975 km²', 'About the size of Germany; 14,125 islands (2023 digital count)'],
    ['Forest', '≈ 67%', 'Of the land area — among the highest shares in the developed world'],
    ['Highest point', '3,776 m', 'Mt Fuji, last erupted 1707'],
    ['Largest lake', '670 km²', 'Lake Biwa, Shiga — about 4 million years old'],
  ]) {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = '<div class="k"></div><div class="v"></div><div class="d"></div>';
    item.querySelector('.k').textContent = k;
    item.querySelector('.v').textContent = v;
    item.querySelector('.d').textContent = d;
    kv.appendChild(item);
  }
  frag.appendChild(panel('The land', null, kv, srcLine('Geospatial Information Authority of Japan; Forestry Agency')));

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  const climateTable = document.createElement('table');
  climateTable.className = 'data';
  climateTable.innerHTML = '<thead><tr><th>City</th><th>Mean temp °C</th><th>Rainfall mm/yr</th></tr></thead>';
  const cbody = document.createElement('tbody');
  for (const c of CLIMATE) {
    const tr = document.createElement('tr');
    for (const v of [c.city, c.temp.toFixed(1), fmt(c.rain)]) {
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(td);
    }
    cbody.appendChild(tr);
  }
  climateTable.appendChild(cbody);
  const climateWrap = document.createElement('div');
  climateWrap.className = 'table-wrap';
  climateWrap.appendChild(climateTable);
  grid.appendChild(panel(
    'One country, several climates',
    '1991–2020 normals: subarctic Sapporo to subtropical Naha.',
    climateWrap, srcLine('Japan Meteorological Agency, climate normals 1991–2020'),
  ));
  const longe = lineChart(LONGEVITY.map((d) => ({ x: d.year, y: d.women })), {
    color: '#b03a2e', yLabel: 'years, women', xEvery: 1, formatY: (v) => v.toFixed(0),
  });
  grid.appendChild(panel(
    'Living longer',
    'Life expectancy at birth for women rose from 70.2 years in 1960 to 87.14 in 2023; men reached 81.09.',
    longe, srcLine('Ministry of Health, Labour and Welfare, Abridged Life Tables'),
  ));
  frag.appendChild(grid);

  const fertNote = document.createElement('p');
  fertNote.className = 'section-lede';
  fertNote.textContent = 'Longevity and low fertility together drive the ageing shown on the Population page: the total fertility rate was ' +
    FERTILITY.map((f) => `${f.rate.toFixed(2)} in ${f.year}`).join(', ') + '.';
  frag.appendChild(fertNote);
  return frag;
}

/* ---------------- router ---------------- */
const ROUTES = {
  '/': ['home', viewHome],
  '/population': ['population', viewPopulation],
  '/economy': ['economy', viewEconomy],
  '/prefectures': ['prefectures', viewPrefectures],
  '/land': ['land', viewLand],
};
function render() {
  const path = location.hash.replace(/^#/, '') || '/';
  const [nav, view] = ROUTES[path] ?? ROUTES['/'];
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === nav);
  });
  app.replaceChildren(view());
  if (document.activeElement === document.body) app.focus({ preventScroll: true });
}
window.addEventListener('hashchange', render);

const sourceList = document.getElementById('source-list');
for (const s of SOURCES) {
  const li = document.createElement('li');
  li.textContent = s;
  sourceList.appendChild(li);
}
render();
